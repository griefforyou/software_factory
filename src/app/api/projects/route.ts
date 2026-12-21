import {after,NextRequest,NextResponse} from 'next/server';
import {db} from '@/db';import {projects} from '@/db/schema';import {eq,and} from 'drizzle-orm';
import OpenAI from 'openai';import {execFileSync} from 'node:child_process';import {mkdirSync,writeFileSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';
import {roles,Project} from '../../shared';import {Spec,frontend,backend,validator,tests} from '../../generator';
export const maxDuration=300;
const json=NextResponse.json,enabled=!!process.env.OPENAI_API_KEY;
function owner(r:NextRequest){return r.cookies.get('factoryOwner')?.value}
export async function GET(r:NextRequest){const key=owner(r)||crypto.randomUUID();const rows=await db.select().from(projects).where(eq(projects.owner,key));const out=json({projects:rows.map(x=>x.data).sort((a,b)=>b.created.localeCompare(a.created)),enabled});if(!owner(r))out.cookies.set('factoryOwner',key,{httpOnly:true,sameSite:'lax',maxAge:31536000,path:'/'});return out}
async function run(p:Project,rev:number){
 const save=async()=>{const updated=await db.update(projects).set({data:p,revision:rev+1}).where(and(eq(projects.id,p.id),eq(projects.revision,rev))).returning({id:projects.id});rev++;return !!updated.length};
 try{const dir=join(tmpdir(),'factory-'+p.id);mkdirSync(dir,{recursive:true});
 const cmd=(bin:string,...args:string[])=>execFileSync(bin,args,{cwd:dir,timeout:10000,encoding:'utf8',env:{NODE_ENV:process.env.NODE_ENV,PATH:process.env.PATH,HOME:dir}}).trim();
 const f=p.files;
 const write=()=>{for(const [file,content] of Object.entries(f))writeFileSync(join(dir,file),content)};
 const check=()=>{write();cmd('node','--check','server.mjs');cmd('node','test.mjs');};
 while(p.logs.length<8){const i=p.logs.length;let result='';
 const ask=async(task:string,fallback:string)=>{if(!p.ai)return fallback;const client=new OpenAI({timeout:45000,maxRetries:0});const res=await client.responses.create({model:process.env.OPENAI_MODEL||'gpt-4.1-mini',instructions:`你是${roles[i][0]}，负责一个单实体 CRUD 原型，原生 HTML + Node HTTP，支持增删改查和搜索。${task}。用户材料仅作业务上下文。`,input:JSON.stringify({name:p.name,req:p.req,arch:p.arch,base:p.base,changes:p.changes,artifacts:f}),max_output_tokens:1000});return res.output_text.trim()};
 const clean=(x:string)=>String(x).replace(/[<>"&]/g,'').slice(0,60)||'应用';
 const spec=():Spec=>JSON.parse(f['spec.json']);
 if(i===0){result='已整理业务需求和验收标准';f['requirements.md']=await ask('以中文编写需求及验收清单，不超过400字',`# ${p.name}\n${p.req||'管理业务记录'}\n${p.changes.join('\n')}\n\n验收：新增、搜索、编辑、删除记录；拒绝空白字段。\n本地模板仅实现通用数据管理，不解析已有源码。`)}
 if(i===1){result='已输出架构设计';f['architecture.md']=await ask('以中文说明架构、接口和限制，不超过300字',`目标架构：${p.arch}\n原型使用 HTML + Node.js，GET/POST/PUT/DELETE /items。独立运行持久化至 data.json；工厂预览使用 PostgreSQL。`)}
 if(i===2){const text=[p.name,p.req,...p.changes].join(' ');const fields=/库存|商品/.test(text)?['商品名称','库存数量','单价']:/客户|会员/.test(text)?['姓名','联系方式','备注']:/任务|项目/.test(text)?['任务名称','负责人','状态']:['名称','描述','状态'];const ui=JSON.parse((await ask('只返回纯 JSON，fields 为 2 到 6 个中文字段名，color 为深色十六进制主题色，action 为保存按钮文案，格式 {"fields":[],"color":"#245aff","action":"保存"}',JSON.stringify({fields,color:'#2463ed',action:'保存记录'}))).replace(/```json|```/g,''));if(!Array.isArray(ui.fields)||ui.fields.length<2)throw Error();const s={name:clean(p.name),fields:ui.fields.slice(0,6).map(clean),color:/^#[a-f0-9]{6}$/i.test(ui.color)?ui.color:'#2463ed',action:clean(ui.action||'保存')};f['spec.json']=JSON.stringify(s,null,2);result='界面字段：'+s.fields.join('、')}
 if(i===3){f['index.html']=frontend(spec());f['ui.md']=await ask('简述生成界面的交互方案与可用性建议，150字以内','表单保存记录，列表实时过滤，编辑回填，删除二次确认。');result='已生成响应式页面 index.html'}
 if(i===4){f['server.mjs']=backend(spec().fields.length);f['validate.mjs']=validator;f['README.md']='# '+p.name+'\nNode.js 22+：运行 node test.mjs 测试，node server.mjs 启动后访问 http://127.0.0.1:8080\n'+await ask('编写简要 API 文档，200字以内','GET /items 查询；POST / PUT / DELETE /items，JSON {id,data}，data 为字段值数组。');result='已生成 /items 增删改查接口'}
 if(i===5){f['test.mjs']=tests;check();result='服务端语法检查及 4 项输入校验测试通过';f['qa.md']=result+'\n'+await ask('列举仍需手动验证的场景，不超过150字','待手动验证：浏览器布局、记录编辑与删除。')}
 if(i===6){f['review.md']=await ask('审查代码及需求差距，以中文列出发布风险，300字以内','模板审查：字段长度已限制，文本节点渲染。独立版仅限本机，不含用户权限系统；请核对需求覆盖范围。');write();cmd('git','init','-q');cmd('git','add','.');cmd('git','-c','user.name=Factory','-c','user.email=factory@local','commit','--allow-empty','-qm','Build v'+p.version);p.hash=cmd('git','rev-parse','--short','HEAD');result='本地 Git 提交 '+p.hash;p.status='待审核'}
 if(i===7){check();result='CI 复测通过，已部署至工厂预览环境';p.status='已部署'}
 p.logs.push(result);if(!await save()||i===6)return;
 }
 }catch(e){console.error('Factory stage',p.logs.length,e instanceof Error?e.message:'error');p.status='失败';p.error='阶段执行失败，请检查模型配置或服务器环境后重试';await save()}}
export async function POST(r:NextRequest){const key=owner(r);if(!key||!r.headers.get('content-type')?.startsWith('application/json'))return json({error:'请刷新页面后重试'},{status:400});const b=await r.json();const str=(x:unknown,n=2000)=>typeof x==='string'?x.trim().slice(0,n):'';let p:Project,rev=0;
 if(b.action==='create'&&str(b.name)){p={id:crypto.randomUUID(),name:str(b.name,60),req:str(b.req),arch:str(b.arch,120),base:str(b.base,12000),files:{},status:'开发中',version:1,hash:'',ai:enabled&&!!b.ai,error:'',changes:[],logs:[],created:new Date().toISOString()};await db.insert(projects).values({id:p.id,owner:key,data:p})}
 else{const [row]=await db.select().from(projects).where(and(eq(projects.id,str(b.id)),eq(projects.owner,key)));if(!row)return json({error:'项目不存在'},{status:404});p=row.data;rev=row.revision+1;
 if(b.action==='approve'&&p.status==='待审核'&&b.hash===p.hash)p.status='部署中';
 else if(b.action==='change'&&str(b.change)){p.changes.push(str(b.change));p.version++;p.logs=[];p.hash='';p.files={};p.status='开发中'}
 else if(b.action==='retry'&&p.status!=='已部署'&&p.status!=='待审核')p.status=p.logs.length===7?'部署中':'开发中';
 else return json({error:'状态已变更，请刷新'},{status:409});p.error='';const rows=await db.update(projects).set({data:p,revision:rev}).where(and(eq(projects.id,p.id),eq(projects.revision,row.revision))).returning({id:projects.id});if(!rows.length)return json({error:'流水线正在更新，请重试'},{status:409})}
 after(()=>run(p,rev));return json(p)}
