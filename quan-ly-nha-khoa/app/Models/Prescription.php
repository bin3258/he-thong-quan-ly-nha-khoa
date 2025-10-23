<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Prescription extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'patient_id',
        'service_id',
        'appointment_id',
        'medicine_type',
        'dosage',
        'usage',
    ];

    // 🕒 Cho phép Laravel tự parse cột deleted_at như kiểu Carbon (ngày)
    protected $dates = ['deleted_at'];

    // 🧩 Quan hệ với bệnh nhân
    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }

    // 🧩 Quan hệ với dịch vụ
    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    // 🧩 Quan hệ với lịch hẹn
    public function appointment()
    {
        return $this->belongsTo(Appointment::class);
    }
        public function medicines()
    {
        return $this->hasMany(\App\Models\PrescriptionMedicine::class);
    }

}
