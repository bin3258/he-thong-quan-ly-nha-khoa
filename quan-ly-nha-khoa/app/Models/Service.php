<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Service extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name',
        'description',
        'type',
    ];

    // 🧩 Quan hệ: 1 dịch vụ có nhiều lịch hẹn
    public function appointments()
    {
        return $this->hasMany(Appointment::class, 'service_id');
    }

    // 🧩 Quan hệ: 1 dịch vụ có nhiều bệnh nhân
    public function patients()
    {
        return $this->hasMany(Patient::class, 'service_id');
    }

    // 🧩 (Tuỳ chọn) Nếu có bảng đơn thuốc
    public function prescriptions()
    {
        return $this->hasMany(Prescription::class, 'service_id');
    }
}
