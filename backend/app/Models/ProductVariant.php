<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class ProductVariant extends Model { protected $fillable=['product_id','sku','name','attributes','price_delta_toman','is_active']; protected function casts():array{return ['attributes'=>'array','price_delta_toman'=>'integer','is_active'=>'boolean'];} }
