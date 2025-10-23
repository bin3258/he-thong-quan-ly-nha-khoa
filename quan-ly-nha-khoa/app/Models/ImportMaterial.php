<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ImportMaterial extends Model
{
    protected $table = 'import_materials'; // tên bảng trong database

    protected $fillable = [
        'material_id',
        'quantity',
        'price',       // ✅ Đơn giá nhập
        'supplier',    // ✅ Nhà cung cấp
        'batch_no',
        'mfg_date',
        'exp_date',
        'note',
    ];

    protected $casts = [
        'quantity' => 'integer',
        'price'    => 'decimal:2',  // ép kiểu giá tiền 2 số lẻ
        'mfg_date' => 'date',
        'exp_date' => 'date',
    ];

    public function material()
    {
        return $this->belongsTo(Material::class);
    }
}
