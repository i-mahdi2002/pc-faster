<?php
namespace App\Http\Controllers\Api\V1\Admin;
use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\AuditLog;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
class CategoryController extends Controller
{
    public function index(){return Category::with(['children.children'])->whereNull('parent_id')->orderBy('position')->get();}
    public function store(Request $request){$data=$this->validated($request);$category=Category::create($data);$this->audit($request,'category.created',$category,null,$category->toArray());return response()->json($category,201);}
    public function update(Request $request,Category $category){$data=$this->validated($request,$category);if(!empty($data['parent_id'])){ $descendantIds=$this->descendantIds($category); abort_if((int)$data['parent_id']===(int)$category->id||in_array((int)$data['parent_id'],$descendantIds,true),422,'ساختار والد باعث ایجاد چرخه در دسته‌بندی می‌شود.'); }$before=$category->toArray();$category->update($data);$this->audit($request,'category.updated',$category,$before,$category->fresh()->toArray());return response()->json($category->fresh());}
    private function audit(Request $request,string $action,Category $category,?array $before,?array $after):void { AuditLog::create(['user_id'=>$request->user()->id,'action'=>$action,'subject_type'=>Category::class,'subject_id'=>$category->id,'before_data'=>$before,'after_data'=>$after,'ip_address'=>$request->ip(),'user_agent'=>substr((string)$request->userAgent(),0,1000)]); }
    private function descendantIds(Category $category): array { $ids=[]; foreach($category->children as $child){$ids[]=(int)$child->id;$ids=array_merge($ids,$this->descendantIds($child));} return $ids; }
    public function destroy(Request $request,Category $category){abort_if($category->children()->exists()||$category->products()->exists(),422,'ابتدا محصولات و زیردسته‌ها را منتقل کنید.');$before=$category->toArray();$category->delete();$this->audit($request,'category.deleted',$category,$before,null);return response()->noContent();}
    private function validated(Request $request,?Category $category=null):array
    {
        return $request->validate([
            'parent_id'=>['nullable','integer','exists:categories,id',Rule::notIn(array_filter([$category?->id]))],
            'name'=>['required','string','max:160'],
            'slug'=>['required','alpha_dash','max:180',Rule::unique('categories','slug')->ignore($category?->id)],
            'description'=>['nullable','string','max:5000'],'image_path'=>['nullable','string','max:500'],'icon'=>['nullable','string','max:80'],
            'position'=>['sometimes','integer','min:0','max:100000'],'is_active'=>['sometimes','boolean'],'show_in_menu'=>['sometimes','boolean'],
            'meta_title'=>['nullable','string','max:180'],'meta_description'=>['nullable','string','max:320']
        ]);
    }
}
