<?php
namespace Database\Seeders;
use App\Models\Permission;
use App\Models\Category;
use App\Models\Role;
use Illuminate\Database\Seeder;
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $permissions=[
            'dashboard.view'=>'مشاهده داشبورد','products.view'=>'مشاهده محصولات','products.create'=>'ایجاد محصول','products.update'=>'ویرایش محصول','products.delete'=>'بایگانی محصول',
            'categories.view'=>'مشاهده دسته‌بندی','categories.create'=>'ایجاد دسته‌بندی','categories.update'=>'ویرایش دسته‌بندی','categories.delete'=>'حذف دسته‌بندی',
            'orders.view'=>'مشاهده سفارش‌ها','orders.manage'=>'مدیریت سفارش‌ها','inventory.view'=>'مشاهده انبار','inventory.manage'=>'مدیریت انبار',
            'customers.view'=>'مشاهده مشتریان','reviews.manage'=>'مدیریت دیدگاه‌ها','discounts.manage'=>'مدیریت تخفیف‌ها','content.manage'=>'مدیریت محتوا',
            'analytics.view'=>'مشاهده گزارش‌ها','admins.manage'=>'مدیریت مدیران','settings.view'=>'مشاهده تنظیمات','settings.manage_global'=>'مدیریت تنظیمات سراسری'
        ];
        $models=[];foreach($permissions as $slug=>$name){$module=explode('.', $slug)[0];$models[] = Permission::firstOrCreate(['slug'=>$slug],['name'=>$name,'module'=>$module]);}
        $super=Role::firstOrCreate(['slug'=>'super-admin'],['name'=>'مدیر کل','description'=>'دسترسی کامل به همه بخش‌ها','is_system'=>true]);$super->permissions()->sync(collect($models)->pluck('id'));
        $catalog=Role::firstOrCreate(['slug'=>'catalog-manager'],['name'=>'مدیر کاتالوگ','description'=>'مدیریت محصولات و دسته‌بندی‌ها','is_system'=>true]);$catalog->permissions()->sync(collect($models)->filter(fn($p)=>str_starts_with($p->slug,'products.')||str_starts_with($p->slug,'categories.')||str_starts_with($p->slug,'inventory.'))->pluck('id'));
        $tree=[
            ['قطعات کامپیوتر','hardware',null,1],['پردازنده','cpu','hardware',1],['مادربرد','motherboard','hardware',2],['کارت گرافیک','gpu','hardware',3],['حافظه رم','ram','hardware',4],['حافظه و ذخیره‌سازی','storage','hardware',5],['حافظه SSD','ssd','storage',1],['هارد دیسک HDD','hdd','storage',2],['خنک‌کننده و تهویه','cooling','hardware',6],['خنک‌کننده بادی و مایع','cooler','cooling',1],['فن و تجهیزات تهویه','fans','cooling',2],['خمیر سیلیکون','thermal-paste','cooling',3],['کیس کامپیوتر','case','hardware',7],['منبع تغذیه و پاور','psu','hardware',8],['سیستم‌های آماده','systems',null,2],['سیستم گیمینگ','gaming-pc','systems',1],['ورک‌استیشن و رندر','workstation','systems',2],['کامپیوتر اداری','office-pc','systems',3],['لپ‌تاپ','laptop','systems',4],['مینی‌پی‌سی','mini-pc','systems',5],['کامپیوتر All-in-One','all-in-one','systems',6],['مانیتور و نمایشگر','monitor',null,3],['مانیتور گیمینگ','monitor-gaming','monitor',1],['مانیتور طراحی و ادیت','monitor-design','monitor',2],['مانیتور اداری','monitor-office','monitor',3],['مانیتور اولتراواید','monitor-ultrawide','monitor',4],['تجهیزات ذخیره‌سازی','storage-equipment','storage',3],['لپ‌تاپ گیمینگ','laptop-gaming','laptop',1],['لپ‌تاپ طراحی','laptop-design','laptop',2],['لوازم جانبی و گیمینگ','accessories',null,4],['ماوس','mouse','accessories',1],['کیبورد','keyboard','accessories',2],['هدست و هدفون','headset','accessories',3],['موس‌پد','mousepad','accessories',4],['تجهیزات استریم','streaming','accessories',5],['دسته بازی','controller','accessories',6],['میکروفون','microphone','accessories',7],['وب‌کم','webcam','accessories',8],['نورپردازی استریم','streaming-light','accessories',9],['کارت کپچر','capture-card','accessories',10],['هاب و داک USB','usb-hub','accessories',11],['کابل و تبدیل','cable','accessories',12],['اسپیکر','speaker','accessories',13],['شبکه و توسعه','network',null,5],['مودم و روتر','modem-router','network',1],['سوییچ شبکه','network-switch','network',2],['NAS و ذخیره‌ساز شبکه','nas','network',3],['UPS و محافظ برق','ups','network',4],['کارت شبکه و بلوتوث','network-bluetooth','network',5],['کارت صدا و کپچر','capture','network',6],['کارت توسعه و رایزر','expansion','network',7]
        ];
        foreach($tree as [$name,$slug,$parent,$position]) { $parentId=$parent?Category::where('slug',$parent)->value('id'):null; Category::firstOrCreate(['slug'=>$slug],['name'=>$name,'parent_id'=>$parentId,'position'=>$position,'is_active'=>true,'show_in_menu'=>true]); }
        $orders=Role::firstOrCreate(['slug'=>'order-manager'],['name'=>'مدیر سفارش‌ها','description'=>'مشاهده و پردازش سفارش‌ها','is_system'=>true]);$orders->permissions()->sync(collect($models)->filter(fn($p)=>str_starts_with($p->slug,'orders.')||$p->slug==='customers.view')->pluck('id'));
    }
}
