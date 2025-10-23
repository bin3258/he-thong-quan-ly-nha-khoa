<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ExportMaterial extends Model
{
    use HasFactory;

    protected $fillable = [
        'material_id',
        'patient_id',
        'quantity',
        'unit_price',
        'invoice_id',
        'export_date',
        'total_price',
        'reason',
        'note'
    ];

    public function material()
    {
        return $this->belongsTo(Material::class);
    }

    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }

    public function invoice()
    {
        return $this->belongsTo(Invoice::class);
    }
}
