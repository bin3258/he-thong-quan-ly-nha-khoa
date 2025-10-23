<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Patient extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name',
        'phone',
        'email',
        'status',
        'service_id', // 👉 nhớ thêm cột này để có thể gán từ request
    ];

    protected $dates = ['deleted_at'];

    // Quan hệ: 1 bệnh nhân thuộc về 1 dịch vụ (bệnh điều trị)
    public function service()
    {
        return $this->belongsTo(Service::class, 'service_id');
    }
}
