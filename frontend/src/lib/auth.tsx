import { createContext, useContext, useMemo, type ReactNode } from "react";
export type Address = { id:string; title:string; receiver:string; phone:string; province:string; city:string; detail:string; postalCode:string; isDefault:boolean };
export type Notice = { id:string; title:string; body:string; date:string; unread:boolean; kind:"order"|"promo"|"system" };
export type DemoUser = { id:number; name:string; phone:string; email:string; role:"customer"|"admin" };
interface AuthContextValue { user:DemoUser|null; addresses:Address[]; notices:Notice[]; login:(identity:string,password:string)=>Promise<boolean>; logout:()=>Promise<void>; register:(name:string,phone:string,password:string)=>boolean; addAddress:(a:Omit<Address,"id">)=>void; removeAddress:(id:string)=>void; setDefaultAddress:(id:string)=>void; markNoticeRead:(id:string)=>void; markAllRead:()=>void }
const Ctx=createContext<AuthContextValue>(null as unknown as AuthContextValue);
/** Customer identity is intentionally isolated: the current backend exposes only administrator Sanctum auth. */
export function AuthProvider({children}:{children:ReactNode}) {
 const value=useMemo<AuthContextValue>(()=>({user:null,addresses:[],notices:[],login:async()=>false,logout:async()=>{},register:()=>false,addAddress:()=>{},removeAddress:()=>{},setDefaultAddress:()=>{},markNoticeRead:()=>{},markAllRead:()=>{}}),[]);
 return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useAuth=()=>useContext(Ctx);
