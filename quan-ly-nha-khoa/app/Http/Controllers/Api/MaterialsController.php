<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Material;
use Illuminate\Http\Request;

class MaterialsController extends Controller
{
    /**
     * 📋 Lấy danh sách vật tư
     * - Nếu có ?all=true → trả toàn bộ (cho form dropdown)
     * - Nếu không → trả dạng phân trang (cho trang index)
     */
    public function index(Request $r)
    {
        $query = Material::query();

        // 🔍 Tìm kiếm theo tên (nếu có)
        if ($r->filled('q')) {
            $query->where('name', 'like', '%' . $r->q . '%');
        }

        // ⚙️ Nếu có tham số all=true → trả toàn bộ
        if ($r->boolean('all')) {
            return response()->json([
                'data' => $query->orderBy('id', 'asc')->get()
            ]);
        }

        // 📑 Mặc định: phân trang 10 dòng (cho trang index)
        $materials = $query->orderBy('id', 'asc')->paginate(10);
        return response()->json($materials);
    }

    /**
     * ➕ Tạo mới vật tư
     */
    public function store(Request $r)
    {
        $data = $r->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|in:thuoc,vat_tu,khac',
            'unit' => 'nullable|string|max:50',
            'stock' => 'integer|min:0|nullable',
            'quantity' => 'integer|min:0|nullable',
            'price' => 'numeric|min:0|nullable',
            'expiry_date' => 'nullable|date',
        ]);

        $material = Material::create($data);

        return response()->json([
            'message' => '✅ Thêm vật tư thành công!',
            'data' => $material
        ], 201);
    }

    /**
     * ✏️ Cập nhật vật tư
     */
    public function update(Request $r, $id)
    {
        $material = Material::findOrFail($id);

        $data = $r->validate([
            'name' => 'sometimes|required|string|max:255',
            'type' => 'sometimes|in:thuoc,vat_tu,khac',
            'unit' => 'nullable|string|max:50',
            'stock' => 'integer|min:0|nullable',
            'quantity' => 'integer|min:0|nullable',
            'price' => 'numeric|min:0|nullable',
            'expiry_date' => 'nullable|date',
        ]);

        $material->update($data);

        return response()->json([
            'message' => '✅ Cập nhật thành công!',
            'data' => $material
        ]);
    }

    /**
     * ❌ Xóa vật tư
     */
    public function destroy($id)
    {
        $material = Material::findOrFail($id);
        $material->delete();

        return response()->json([
            'message' => '🗑️ Đã xóa vật tư thành công!'
        ]);
    }
 
}


