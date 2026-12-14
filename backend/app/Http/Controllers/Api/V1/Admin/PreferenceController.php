<?php
namespace App\Http\Controllers\Api\V1\Admin;
use App\Http\Controllers\Controller;
use App\Models\AdminPreference;
use App\Models\AuditLog;
use App\Models\StoreSetting;
use Illuminate\Http\Request;
class PreferenceController extends Controller
{
    public function show(Request $request){$personal=AdminPreference::firstOrCreate(['user_id'=>$request->user()->id],['preferences'=>[]]);$global=StoreSetting::where('key','admin_ui_defaults')->first()?->value??[];return response()->json(['global'=>$global,'personal'=>$personal->preferences??[]]);}
    public function updatePersonal(Request $request){$data=$request->validate(['preferences'=>'required|array','preferences.theme'=>'sometimes|in:light,dark,system','preferences.font_scale'=>'sometimes|in:normal,large,largest','preferences.density'=>'sometimes|in:comfortable,compact','preferences.accent'=>'sometimes|string|regex:/^#[0-9A-Fa-f]{6}$/','preferences.sidebar'=>'sometimes|in:expanded,collapsed','preferences.widgets'=>'sometimes|array']);$row=AdminPreference::firstOrCreate(['user_id'=>$request->user()->id]);$before=$row->preferences;$row->preferences=$data['preferences'];$row->save();AuditLog::create(['user_id'=>$request->user()->id,'action'=>'admin.preferences.personal.updated','subject_type'=>AdminPreference::class,'subject_id'=>$row->id,'before_data'=>$before,'after_data'=>$row->preferences,'ip_address'=>$request->ip(),'user_agent'=>substr((string)$request->userAgent(),0,1000)]);return response()->json(['personal'=>$row->preferences]);}
    public function updateGlobal(Request $request){abort_unless($request->user()->hasPermission('settings.manage_global'),403);$data=$request->validate(['preferences'=>'required|array','preferences.theme'=>'sometimes|in:light,dark,system','preferences.font_scale'=>'sometimes|in:normal,large,largest','preferences.density'=>'sometimes|in:comfortable,compact','preferences.accent'=>'sometimes|string|regex:/^#[0-9A-Fa-f]{6}$/','preferences.sidebar'=>'sometimes|in:expanded,collapsed','preferences.widgets'=>'sometimes|array']);$setting=StoreSetting::updateOrCreate(['key'=>'admin_ui_defaults'],['value'=>$data['preferences'],'is_public'=>false]);AuditLog::create(['user_id'=>$request->user()->id,'action'=>'admin.preferences.global.updated','subject_type'=>StoreSetting::class,'subject_id'=>$setting->id,'after_data'=>$data['preferences'],'ip_address'=>$request->ip(),'user_agent'=>substr((string)$request->userAgent(),0,1000)]);return response()->json(['global'=>$data['preferences']]);}
}
