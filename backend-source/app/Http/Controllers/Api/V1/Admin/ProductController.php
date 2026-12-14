<?php
namespace App\Http\Controllers\Api\V1\Admin;
use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\AuditLog;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
class ProductController extends Controller
{
    public function index(Request $request){return Product::with(['category','images','variants'])->when($request->filled('q'),fn($q)=>$q->where(fn($x)=>$x->where('name','like','%'.$request->q.'%')->orWhere('sku','like','%'.$request->q.'%')))->orderByDesc('id')->paginate(min((int)$request->integer('per_page',20),100));}
    public function store(Request $request){$product=Product::create($this->validated($request));$this->audit($request,'product.created',$product,null,$product->toArray());return response()->json($product,201);}
    public function update(Request $request,Product $product){$before=$product->toArray();$product->update($this->validated($request,$product));$this->audit($request,'product.updated',$product,$before,$product->fresh()->toArray());return response()->json($product->fresh());}
    public function destroy(Request $request,Product $product){$before=$product->toArray();$product->update(['status'=>'archived']);$this->audit($request,'product.archived',$product,$before,$product->fresh()->toArray());return response()->noContent();}
    private function audit(Request $request,string $action,Product $product,?array $before,?array $after):void { AuditLog::create(['user_id'=>$request->user()->id,'action'=>$action,'subject_type'=>Product::class,'subject_id'=>$product->id,'before_data'=>$before,'after_data'=>$after,'ip_address'=>$request->ip(),'user_agent'=>substr((string)$request->userAgent(),0,1000)]); }
    private function validated(Request $request,?Product $product=null):array{return $request->validate(['category_id'=>['required','integer','exists:categories,id'],'brand_id'=>['nullable','integer','exists:brands,id'],'name'=>['required','string','max:220'],'slug'=>['required','alpha_dash','max:240',Rule::unique('products','slug')->ignore($product?->id)],'sku'=>['required','string','max:100',Rule::unique('products','sku')->ignore($product?->id)],'model'=>['nullable','string','max:180'],'short_description'=>['nullable','string','max:1000'],'description'=>['nullable','string'],'price_toman'=>['required','integer','min:0'],'compare_at_price_toman'=>['nullable','integer','min:0'],'status'=>['required','in:draft,active,archived'],'is_featured'=>['sometimes','boolean']]);}
}
