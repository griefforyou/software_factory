import {NextRequest} from 'next/server';import {db} from '@/db';import {projects} from '@/db/schema';import {eq,and} from 'drizzle-orm';
export async function deployment(r:NextRequest,id:string){const [row]=await db.select().from(projects).where(and(eq(projects.owner,r.cookies.get('factoryOwner')?.value||''),eq(projects.id,id)));if(row?.data.status==='已部署')return row.data}
