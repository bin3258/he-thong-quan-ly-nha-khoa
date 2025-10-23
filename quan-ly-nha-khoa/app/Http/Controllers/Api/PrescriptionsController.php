<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Prescription;
use App\Models\Material;
use Illuminate\Http\Request;

class PrescriptionsController extends Controller
{
    /**
     * 📋 Danh sách đơn thuốc (kèm bệnh nhân + dịch vụ + thuốc)
     */
    public function index()
    {
        $list = Prescription::with(['patient', 'service', 'appointment', 'medicines.material'])
            ->orderByDesc('created_at')
            ->paginate(10);

        // ⚙️ Gắn thông tin thuốc đầu tiên của đơn vào cho tiện hiển thị
        $list->getCollection()->transform(function ($item) {
            $firstMedicine = $item->medicines->first();
            if ($firstMedicine) {
                $item->medicine_type = $firstMedicine->material->name ?? '---';
                $item->dosage = $firstMedicine->dosage ?? '---';
                $item->usage = $firstMedicine->usage ?? '---';
                $item->quantity = $firstMedicine->quantity ?? 0; // 👈 Thêm dòng này
            } else {
                $item->medicine_type = '---';
                $item->dosage = '---';
                $item->usage = '---';
                $item->quantity = 0;
            }
            return $item;
        });

        return response()->json($list, 200);
    }



    /**
     * 🧾 Lấy danh sách thuốc còn tồn (dropdown)
     */
    public function availableMaterials()
    {
        $materials = Material::where('stock', '>', 0)
            ->select('id', 'name', 'unit', 'stock', 'price', 'type')
            ->orderBy('name')
            ->get();

        return response()->json([
            'status' => true,
            'data' => $materials
        ], 200);
    }

    /**
     * ➕ Thêm đơn thuốc (một bệnh nhân có thể có nhiều thuốc)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'patient_id'     => 'required|exists:patients,id',
            'service_id'     => 'required|exists:services,id',
            'appointment_id' => 'nullable|exists:appointments,id',
            'medicines'      => 'required|array|min:1',
            'medicines.*.material_id' => 'required|exists:materials,id',
            'medicines.*.quantity'    => 'required|numeric|min:1',
            'medicines.*.dosage'      => 'required|string|max:255',
            'medicines.*.usage'       => 'required|string|max:255',
        ]);

        // ✅ Tạo đơn thuốc chính
        $prescription = Prescription::create([
            'patient_id'     => $validated['patient_id'],
            'service_id'     => $validated['service_id'],
            'appointment_id' => $validated['appointment_id'] ?? null,
        ]);

        // ✅ Lặp qua danh sách thuốc và thêm vào bảng con
        foreach ($validated['medicines'] as $med) {
            $material = Material::find($med['material_id']);

            if ($material->stock < $med['quantity']) {
                return response()->json([
                    'status' => false,
                    'message' => "Không đủ tồn kho cho '{$material->name}', còn {$material->stock} {$material->unit}."
                ], 400);
            }

            $prescription->medicines()->create([
                'material_id' => $med['material_id'],
                'quantity'    => $med['quantity'],
                'dosage'      => $med['dosage'],
                'usage'       => $med['usage'],
            ]);

            // 🔻 Trừ kho
            $material->decrement('stock', $med['quantity']);
        }

        return response()->json([
            'status' => true,
            'message' => 'Đã thêm đơn thuốc thành công.',
            'data' => $prescription->load('medicines.material')
        ], 201);
    }

    /**
     * 🔍 Xem chi tiết 1 đơn thuốc
     */
    public function show($id)
    {
        $item = Prescription::with(['patient', 'service', 'appointment', 'medicines.material'])->find($id);

        if (!$item) {
            return response()->json([
                'status' => false,
                'message' => 'Không tìm thấy đơn thuốc'
            ], 404);
        }

        return response()->json([
            'status' => true,
            'data' => $item
        ], 200);
    }

    /**
     * ✏️ Cập nhật đơn thuốc (gồm nhiều thuốc)
     */
    public function update(Request $request, $id)
    {
        $prescription = Prescription::find($id);

        if (!$prescription) {
            return response()->json([
                'status' => false,
                'message' => 'Không tìm thấy đơn thuốc'
            ], 404);
        }

        $validated = $request->validate([
            'patient_id'     => 'required|exists:patients,id',
            'service_id'     => 'required|exists:services,id',
            'appointment_id' => 'nullable|exists:appointments,id',
            'medicines'      => 'required|array|min:1',
            'medicines.*.material_id' => 'required|exists:materials,id',
            'medicines.*.quantity'    => 'required|numeric|min:1',
            'medicines.*.dosage'      => 'required|string|max:255',
            'medicines.*.usage'       => 'required|string|max:255',
        ]);

        // ✅ Cập nhật thông tin đơn thuốc chính
        $prescription->update([
            'patient_id'     => $validated['patient_id'],
            'service_id'     => $validated['service_id'],
            'appointment_id' => $validated['appointment_id'] ?? null,
        ]);

        // ✅ Xóa thuốc cũ rồi ghi lại thuốc mới
        $prescription->medicines()->delete();

        foreach ($validated['medicines'] as $med) {
            $material = Material::find($med['material_id']);

            if ($material->stock < $med['quantity']) {
                return response()->json([
                    'status' => false,
                    'message' => "Không đủ tồn kho cho '{$material->name}', còn {$material->stock} {$material->unit}."
                ], 400);
            }

            $prescription->medicines()->create([
                'material_id' => $med['material_id'],
                'quantity'    => $med['quantity'],
                'dosage'      => $med['dosage'],
                'usage'       => $med['usage'],
            ]);

            // 🔻 Trừ kho
            $material->decrement('stock', $med['quantity']);
        }

        return response()->json([
            'status' => true,
            'message' => 'Cập nhật đơn thuốc thành công.',
            'data' => $prescription->load('medicines.material')
        ], 200);
    }

    /**
     * 🗑️ Xóa mềm đơn thuốc
     */
    public function destroy($id)
    {
        $item = Prescription::find($id);

        if (!$item) {
            return response()->json([
                'status' => false,
                'message' => 'Không tìm thấy đơn thuốc'
            ], 404);
        }

        $item->delete();

        return response()->json([
            'status' => true,
            'message' => 'Đã xóa tạm thời đơn thuốc'
        ], 200);
    }

    /**
     * 🧺 Danh sách thùng rác
     */
    public function trash()
    {
        $list = Prescription::onlyTrashed()
            ->with(['patient', 'service', 'appointment'])
            ->paginate(10);

        return response()->json([
            'status' => true,
            'data' => $list
        ], 200);
    }

    /**
     * ♻️ Khôi phục đơn thuốc từ thùng rác
     */
    public function restore($id)
    {
        $item = Prescription::onlyTrashed()->where('id', $id)->first();

        if (!$item) {
            return response()->json([
                'status' => false,
                'message' => 'Không tìm thấy trong thùng rác'
            ], 404);
        }

        $item->restore();

        return response()->json([
            'status' => true,
            'message' => 'Khôi phục đơn thuốc thành công'
        ], 200);
    }

    /**
     * ❌ Xóa vĩnh viễn đơn thuốc
     */
    public function forceDelete($id)
    {
        $item = Prescription::onlyTrashed()->where('id', $id)->first();

        if (!$item) {
            return response()->json([
                'status' => false,
                'message' => 'Không tìm thấy trong thùng rác'
            ], 404);
        }

        $item->forceDelete();

        return response()->json([
            'status' => true,
            'message' => 'Đã xóa vĩnh viễn đơn thuốc'
        ], 200);
    }
}
