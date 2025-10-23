<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PrescriptionMedicine extends Model
{
    use HasFactory;

    protected $fillable = [
        'prescription_id',
        'material_id',
        'quantity',
        'dosage',
        'usage',
    ];

    // 🔗 Quan hệ ngược về đơn thuốc
    public function prescription()
    {
        return $this->belongsTo(Prescription::class);
    }

    // 🔗 Quan hệ tới thuốc (Material)
    public function material()
    {
        return $this->belongsTo(Material::class);
    }
}
