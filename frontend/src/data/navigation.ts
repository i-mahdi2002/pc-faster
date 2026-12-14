import type { NavItem } from "./types";
const shop=(category:string)=>`/shop?category=${category}`;
const links=(items:[string,string][])=>items.map(([label,href])=>({label,href}));
export const navigation:NavItem[]=[
 {id:'components',label:'دسته‌بندی کالاها',href:'/products',columns:[
  {title:'پردازنده و پلتفرم',href:shop('cpu'),links:links([['پردازنده Intel','/shop?category=cpu&brand=intel'],['پردازنده AMD','/shop?category=cpu&brand=amd'],['مادربرد Intel',shop('motherboard')],['مادربرد AMD',shop('motherboard')],['خمیر سیلیکون',shop('thermal-paste')]])},
  {title:'گرافیک و حافظه',href:shop('gpu'),links:links([['کارت گرافیک NVIDIA',shop('gpu')],['کارت گرافیک AMD',shop('gpu')],['حافظه رم DDR4',shop('ram')],['حافظه رم DDR5',shop('ram')],['SSD NVMe و SATA',shop('ssd')],['هارد دیسک HDD',shop('hdd')]])},
  {title:'کیس و خنک‌کاری',href:shop('case'),links:links([['کیس کامپیوتر',shop('case')],['منبع تغذیه پاور',shop('psu')],['خنک‌کننده بادی',shop('cooler')],['خنک‌کننده مایع AIO',shop('cooler')],['فن و تجهیزات تهویه',shop('fans')]])},
  {title:'تجهیزات و توسعه',href:shop('accessories'),links:links([['کارت صدا و کپچر',shop('capture')],['کارت شبکه و بلوتوث',shop('network')],['کارت توسعه و رایزر',shop('expansion')],['تجهیزات ذخیره‌سازی',shop('storage')],['همه قطعات کامپیوتر','/products']])}
 ],promo:{title:'سیستم بعدی‌ات را بساز',subtitle:'انتخاب قطعات سازگار با مشاوره تخصصی',image:'gaming-systems/gs-rgb-dark.jpg',href:'/build-your-pc'}},
 {id:'systems',label:'سیستم‌های آماده',href:'/gaming-pcs',columns:[
  {title:'بر اساس کاربری',links:links([['سیستم گیمینگ اقتصادی','/gaming-pcs'],['سیستم گیمینگ حرفه‌ای','/gaming-pcs'],['سیستم رندر و تدوین','/workstations'],['سیستم طراحی و معماری','/workstations'],['کامپیوتر اداری','/products']])},
  {title:'سفارش اختصاصی',links:links([['اسمبل سیستم دلخواه','/build-your-pc'],['سیستم‌های ویژه PC Faster','/special-editions'],['مشاوره انتخاب قطعات','/services'],['گالری اسمبل‌ها','/gallery/pc-builds']])},
  {title:'لپ‌تاپ و کامپیوتر',links:links([['لپ‌تاپ گیمینگ',shop('laptop')],['لپ‌تاپ طراحی',shop('laptop')],['مینی‌پی‌سی',shop('mini-pc')],['کامپیوتر All-in-One',shop('all-in-one')]])}
 ]},
 {id:'monitors',label:'مانیتور و تجهیزات گیمینگ',href:'/products',columns:[
  {title:'نمایشگر',links:links([['مانیتور گیمینگ','/shop?category=monitor'],['مانیتور طراحی و ادیت','/shop?category=monitor'],['مانیتور اداری','/shop?category=monitor'],['مانیتور اولتراواید','/shop?category=monitor']])},
  {title:'تجهیزات گیمینگ',links:links([['کیبورد مکانیکال',shop('keyboard')],['ماوس گیمینگ',shop('mouse')],['هدست و هدفون',shop('headset')],['دسته بازی',shop('controller')],['موس‌پد و استراحتگاه',shop('mousepad')]])},
  {title:'استریم و صدا',links:links([['میکروفون',shop('microphone')],['وب‌کم',shop('webcam')],['نورپردازی استریم',shop('streaming')],['کارت کپچر',shop('capture')]])}
 ]},
 {id:'accessories',label:'لوازم جانبی و شبکه',href:'/products',columns:[
  {title:'لوازم جانبی',links:links([['هاب و داک USB',shop('hub')],['کابل و تبدیل',shop('cable')],['اسپیکر',shop('speaker')],['وب‌کم و تجهیزات تماس',shop('webcam')]])},
  {title:'شبکه و ذخیره‌سازی',links:links([['مودم و روتر',shop('router')],['سوییچ شبکه',shop('switch')],['NAS و ذخیره‌ساز',shop('nas')],['UPS و محافظ برق',shop('ups')]])},
  {title:'برندهای محبوب',links:links([['ASUS','/products?brand=asus'],['MSI','/products?brand=msi'],['Gigabyte','/products?brand=gigabyte'],['Corsair','/products?brand=corsair'],['Kingston','/products?brand=kingston']])}
 ]},
 {id:'deals',label:'پیشنهادهای ویژه',href:'/special-editions',badge:'ویژه',children:links([['تخفیف‌های ویژه','/special-editions'],['پرفروش‌ترین‌ها','/products?sort=popular'],['تازه‌رسیده‌ها','/products?sort=new'],['سیستم‌های منتخب','/gaming-pcs']])},
 {id:'service',label:'خدمات و مجله',href:'/services',children:links([['اسمبل حرفه‌ای','/services/pc-assembly'],['ارتقای سخت‌افزار','/services/upgrade'],['سرویس و عیب‌یابی','/services/maintenance'],['مجله و راهنمای خرید','/magazine'],['تماس با کارشناسان','/contact']])}
];
export const mobileQuickNav=[{label:'گیمینگ',href:'/gaming-pcs'},{label:'کارت گرافیک',href:shop('gpu')},{label:'پردازنده',href:shop('cpu')},{label:'مانیتور',href:shop('monitor')},{label:'اسمبل سیستم',href:'/build-your-pc'},{label:'پیشنهاد ویژه',href:'/special-editions'}];
