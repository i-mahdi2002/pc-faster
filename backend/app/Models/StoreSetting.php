<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class StoreSetting extends Model { protected $fillable=['key','value','is_public']; protected function casts():array{return ['value'=>'array','is_public'=>'boolean'];} }
