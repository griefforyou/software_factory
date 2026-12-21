import {pgTable,text,jsonb,integer} from 'drizzle-orm/pg-core';
import type {Project} from '@/app/shared';
export const projects=pgTable('factory_projects',{id:text().primaryKey(),owner:text().notNull(),data:jsonb().$type<Project>().notNull(),revision:integer().default(0).notNull()});
export const records=pgTable('factory_records',{id:text().primaryKey(),project:text().notNull(),data:jsonb().$type<string[]>().notNull()});
