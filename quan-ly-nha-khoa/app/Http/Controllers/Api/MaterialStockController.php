<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use App\Models\Material;
use App\Models\ImportMaterial;
use App\Models\ExportMaterial;

class MaterialStockController extends Controller
{
    /**
     * 📦 Nhập kho vật tư
     */
    public function import(Request $request)
    {
        $data = $request->validate([
            'material_id' => 'required|exists:materials,id',
            'quantity' => 'required|integer|min:1',
            'price' => 'nullable|numeric|min:0',
            'supplier' => 'nullable|string|max:255',
            'note' => 'nullable|string|max:500',
        ]);

        $material = Material::findOrFail($data['material_id']);

        // 🔹 Cập nhật tồn kho & thông tin giá, nhà cung cấp
        $material->stock += $data['quantity'];
        if (isset($data['price'])) {
            $material->price = $data['price'];
        }
        if (!empty($data['supplier'])) {
            $material->supplier = $data['supplier'];
        }
        $material->save();

        // 🔹 Ghi lịch sử nhập kho
        ImportMaterial::create([
            'material_id' => $data['material_id'],
            'quantity' => $data['quantity'],
            'price' => $data['price'] ?? 0,
            'supplier' => $data['supplier'] ?? null,
            'note' => $data['note'] ?? null,
        ]);

        return response()->json([
            'message' => '✅ Nhập kho thành công!',
            'material' => $material,
        ]);
    }

    /**
     * 🚚 Xuất kho vật tư
     */
    public function export(Request $request)
    {
        $data = $request->validate([
            'material_id' => 'required|exists:materials,id',
            'quantity' => 'required|integer|min:1',
            'reason' => 'nullable|string|max:255',
            'note' => 'nullable|string|max:500',
        ]);

        $material = Material::findOrFail($data['material_id']);

        // Kiểm tra tồn kho
        if ($material->stock < $data['quantity']) {
            return response()->json([
                'message' => '❌ Không đủ tồn kho để xuất!',
            ], 400);
        }

        // 🧮 Lấy giá hiện tại từ bảng materials
        $unitPrice = $material->price ?? 0;

        // 🔻 Trừ tồn kho
        $material->decrement('stock', $data['quantity']);

        // 🧾 Ghi lịch sử xuất kho
        DB::table('export_materials')->insert([
            'material_id' => $data['material_id'],
            'quantity' => $data['quantity'],
            'unit_price' => $unitPrice,
            'reason' => $data['reason'] ?? null,
            'note' => $data['note'] ?? null,
            'used_by' => Auth::id() ?? null, // ✅ dùng Auth::id() cho an toàn
            'export_date' => now(),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'message' => '✅ Xuất kho thành công!',
            'material' => $material,
        ]);
    }
}
