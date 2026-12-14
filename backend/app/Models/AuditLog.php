<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class AuditLog extends Model
{
    protected $fillable=['user_id','action','subject_type','subject_id','before_data','after_data','ip_address','user_agent'];
    protected function casts():array{return ['before_data'=>'array','after_data'=>'array'];}
}
