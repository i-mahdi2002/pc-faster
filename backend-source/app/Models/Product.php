<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Product extends Model
{
    protected $fillable=['category_id','brand_id','name','slug','sku','model','short_description','description','price_toman','compare_at_price_toman','status','is_featured'];
    protected function casts(): array { return ['price_toman'=>'integer','compare_at_price_toman'=>'integer','is_featured'=>'boolean']; }
    public function category(){return $this->belongsTo(Category::class);}
    public function images(){return $this->hasMany(ProductImage::class)->orderBy('position');}
    public function variants(){return $this->hasMany(ProductVariant::class);}
}
