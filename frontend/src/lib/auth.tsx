import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { adminApi, type BackendUser } from "@/lib/api/client";
export type Address = { id:string; title:string; receiver:string; phone:string; province:string; city:string; detail:string; postalCode:string; isDefault:boolean };
export type Notice = { id:string; title:string; body:string; date:string; unread:boolean; kind:"order"|"promo"|"system" };
export type DemoUser = { id:number; name:string; phone:string; email:string; role:"customer"|"admin"; roles?:BackendUser["roles"] };
interface AuthContextValue { user:DemoUser|null; addresses:Address[]; notices:Notice[]; login:(identity:string,password:string)=>Promise<boolean>; logout:()=>Promise<void>; register:(name:string,phone:string,password:string)=>boolean; addAddress:(a:Omit<Address,"id">)=>void; removeAddress:(id:string)=>void; setDefaultAddress:(id:string)=>void; markNoticeRead:(id:string)=>void; markAllRead:()=>void }
const Ctx=createContext<AuthContextValue>(null as unknown as AuthContextValue);
export function AuthProvider({children}:{children:ReactNode}) {
 const [user,setUser]=useState<DemoUser|null>(null); const [addresses,setAddresses]=useState<Address[]>([]); const [notices]=useState<Notice[]>([]);
 useEffect(()=>{let active=true;adminApi.me().then(({user:u})=>{if(active)setUser({id:u.id,name:u.name,email:u.email,phone:"",role:u.roles?.length?"admin":"customer",roles:u.roles})}).catch(()=>{if(active)setUser(null)});return()=>{active=false}},[]);
 const value=useMemo<AuthContextValue>(()=>({user,addresses,notices,
  login:async(identity,password)=>{try{const {user:u}=await adminApi.login(identity,password);setUser({id:u.id,name:u.name,email:u.email,phone:"",role:u.roles?.length?"admin":"customer",roles:u.roles});return true}catch{return false}},
  logout:async()=>{try{await adminApi.logout()}finally{setUser(null)}},
  register:()=>false,
  addAddress:a=>setAddresses(old=>[...old.map(x=>({...x,isDefault:a.isDefault?false:x.isDefault})),{...a,id:`session-${Date.now()}`}]),
  removeAddress:id=>setAddresses(old=>old.filter(x=>x.id!==id)),setDefaultAddress:id=>setAddresses(old=>old.map(x=>({...x,isDefault:x.id===id}))),
  markNoticeRead:()=>{},markAllRead:()=>{}
 }),[user,addresses,notices]);
 return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useAuth=()=>useContext(Ctx);
