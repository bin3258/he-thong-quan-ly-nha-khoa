<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Invoice extends Model
{
    protected $fillable = [
        'patient_id',
        'appointment_id',
        'date',
        'total_amount',
        'note',
    ];

    public function patient() {
        return $this->belongsTo(Patient::class);
    }

    public function appointment() {
        return $this->belongsTo(Appointment::class);
    }

    public function details() {
        return $this->hasMany(InvoiceDetail::class);
    }

}
