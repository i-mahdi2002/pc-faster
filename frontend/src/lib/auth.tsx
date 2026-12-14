import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Address = { id:string; title:string; receiver:string; phone:string; province:string; city:string; detail:string; postalCode:string; isDefault:boolean };
export type Notice = { id:string; title:string; body:string; date:string; unread:boolean; kind:'order'|'promo'|'system' };
export type DemoUser = { name:string; phone:string; email:string; role:'customer'|'admin' };
interface AuthContextValue { user:DemoUser|null; addresses:Address[]; notices:Notice[]; login:(identity:string,password:string)=>boolean; logout:()=>void; register:(name:string,phone:string,password:string)=>boolean; addAddress:(a:Omit<Address,'id'>)=>void; removeAddress:(id:string)=>void; setDefaultAddress:(id:string)=>void; markNoticeRead:(id:string)=>void; markAllRead:()=>void }
const Ctx=createContext<AuthContextValue>(null as unknown as AuthContextValue);
const seedAddresses:Address[]=[];
const seedNotices:Notice[]=[{id:'n-1',title:'به PC Faster خوش آمدید',body:'از این بخش می‌توانید وضعیت سفارش‌ها، پیشنهادهای ویژه و اطلاعیه‌های فروشگاه را دنبال کنید.',date:'۱۴۰۵/۰۹/۲۳',unread:true,kind:'system'},{id:'n-2',title:'راهنمای خرید قطعات',body:'برای انتخاب قطعات سازگار، از ابزار ساخت سیستم و مشاوره تخصصی استفاده کنید.',date:'۱۴۰۵/۰۹/۲۲',unread:true,kind:'promo'},{id:'n-3',title:'اطلاعیه خدمات',body:'درخواست اسمبل و ارتقای سیستم از بخش خدمات قابل پیگیری است.',date:'۱۴۰۵/۰۹/۲۰',unread:false,kind:'order'}];
function read<T>(key:string,fallback:T):T { try { const v=localStorage.getItem(key); return v?JSON.parse(v) as T:fallback; } catch { return fallback; } }
export function AuthProvider({children}:{children:ReactNode}) {
 const [user,setUser]=useState<DemoUser|null>(()=>{const saved=read<DemoUser|null>('pcf-user',null);return saved&&(saved.role==='admin'||saved.phone==='09123456789'||saved.phone==='09000000000')?null:saved;});
 const [addresses,setAddresses]=useState<Address[]>(()=>read<Address[]>('pcf-addresses',seedAddresses).filter(a=>a.id!=='addr-demo-1'));
 const [notices,setNotices]=useState<Notice[]>(()=>read('pcf-notices',seedNotices));
 useEffect(()=>{try{localStorage.setItem('pcf-user',JSON.stringify(user));}catch{}},[user]);
 useEffect(()=>{try{localStorage.setItem('pcf-addresses',JSON.stringify(addresses));}catch{}},[addresses]);
 useEffect(()=>{try{localStorage.setItem('pcf-notices',JSON.stringify(notices));}catch{}},[notices]);
 const value=useMemo<AuthContextValue>(()=>({user,addresses,notices,
  login:(identity,password)=>{const users=read<(DemoUser & {password?:string})[]>('pcf-registered-users',[]);const found=users.find(x=>(x.phone===identity||x.email===identity)&&(x as any).password===password);if(found){setUser({name:found.name,phone:found.phone,email:found.email,role:'customer'});return true;}return false;},
  logout:()=>setUser(null),
  register:(name,phone,password)=>{if(!/^09\d{9}$/.test(phone))return false;const users=read<any[]>('pcf-registered-users',[]);if(users.some(x=>x.phone===phone))return false;users.push({name,phone,password,email:''});try{localStorage.setItem('pcf-registered-users',JSON.stringify(users));}catch{}setUser({name,phone,email:'',role:'customer'});return true;},
  addAddress:a=>setAddresses(old=>[...old.map(x=>({...x,isDefault:a.isDefault?false:x.isDefault})),{...a,id:`addr-${Date.now()}`}]),
  removeAddress:id=>setAddresses(old=>old.filter(x=>x.id!==id)),
  setDefaultAddress:id=>setAddresses(old=>old.map(x=>({...x,isDefault:x.id===id}))),
  markNoticeRead:id=>setNotices(old=>old.map(x=>x.id===id?{...x,unread:false}:x)),
  markAllRead:()=>setNotices(old=>old.map(x=>({...x,unread:false})))
 }),[user,addresses,notices]);
 return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useAuth=()=>useContext(Ctx);
