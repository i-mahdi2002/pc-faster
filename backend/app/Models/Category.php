<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
class Category extends Model
{
    protected $fillable=['parent_id','name','slug','description','image_path','icon','position','is_active','show_in_menu','meta_title','meta_description'];
    protected function casts(): array { return ['is_active'=>'boolean','show_in_menu'=>'boolean']; }
    public function parent(): BelongsTo { return $this->belongsTo(self::class,'parent_id'); }
    public function children(): HasMany { return $this->hasMany(self::class,'parent_id')->orderBy('position'); }
    public function products(): HasMany { return $this->hasMany(Product::class); }
}
