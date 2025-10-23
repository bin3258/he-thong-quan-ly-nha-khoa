<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Appointment extends Model
{
    use HasFactory, SoftDeletes;
    protected $fillable = [
        'patient_id',
        'service_id', // ✅ thêm dòng này
        'date',
        'time',
        'reason',
    ];

    public function service()
    {
        return $this->belongsTo(Service::class, 'service_id');
    }


    // 🧩 Quan hệ 1-n với bệnh nhân
    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }

    // 🧩 Quan hệ 1-n với đơn thuốc
    public function prescriptions()
    {
        return $this->hasMany(Prescription::class);
    }
    
}
