<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Appointment;

class AppointmentsController extends Controller
{
    /**
     * 📋 Danh sách lịch khám (hiển thị kèm bệnh nhân + dịch vụ)
     */
    public function index(Request $request)
    {
        $query = Appointment::with(['patient', 'service'])
            ->whereNull('deleted_at');

        // ⚡ Nếu không phân trang, lấy toàn bộ, sắp xếp giảm dần
        if ($request->has('noPaginate')) {
            return response()->json(
                $query->orderByDesc('date')
                    ->orderBy('time', 'asc')
                    ->orderByDesc('id')
                    ->get(),
                200
            );
        }

        // 📅 Sắp xếp lịch mới nhất lên đầu danh sách
        $appointments = $query
            ->orderByDesc('date')
            ->orderBy('time', 'asc')
            ->orderByDesc('id')
            ->paginate(5);

        return response()->json($appointments, 200);
    }

    /**
     * 🔍 Xem chi tiết lịch khám
     */
    public function show($id)
    {
        $appointment = Appointment::with(['patient:id,name,phone', 'service:id,name'])->find($id);

        if (!$appointment) {
            return response()->json(['message' => 'Không tìm thấy lịch khám'], 404);
        }

        return response()->json($appointment, 200);
    }

    /**
     * ➕ Thêm mới lịch khám
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'service_id' => 'required|exists:services,id',
            'date'       => 'required|date',
            'time'       => 'required',
            'reason'     => 'required|string|max:255',
        ]);

        // ⚡ Kiểm tra trùng lịch
        $exists = Appointment::where('patient_id', $request->patient_id)
            ->where('date', $request->date)
            ->where('time', $request->time)
            ->exists();

        if ($exists) {
            return response()->json(['message' => '⛔ Bệnh nhân này đã có lịch khám vào thời gian này!'], 422);
        }

        $appointment = Appointment::create($validated);

        return response()->json([
            'message' => '✅ Tạo lịch khám thành công',
            'data'    => $appointment->load(['patient:id,name,phone', 'service:id,name'])
        ], 201);
    }

    /**
     * ✏️ Cập nhật lịch khám
     */
    public function update(Request $request, $id)
    {
        $appointment = Appointment::find($id);

        if (!$appointment) {
            return response()->json(['message' => 'Không tìm thấy lịch khám'], 404);
        }

        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'service_id' => 'required|exists:services,id',
            'date'       => 'required|date',
            'time'       => 'required',
            'reason'     => 'required|string|max:255',
        ]);

        // ⚡ Kiểm tra trùng lịch (ngoại trừ chính nó)
        $exists = Appointment::where('patient_id', $request->patient_id)
            ->where('date', $request->date)
            ->where('time', $request->time)
            ->where('id', '!=', $id)
            ->exists();

        if ($exists) {
            return response()->json(['message' => '⛔ Bệnh nhân này đã có lịch khám vào thời gian này!'], 422);
        }

        $appointment->update($validated);

        return response()->json([
            'message' => '✅ Cập nhật lịch khám thành công',
            'data'    => $appointment->load(['patient:id,name,phone', 'service:id,name'])
        ], 200);
    }

    /**
     * 🗑️ Xóa mềm (đưa lịch khám vào thùng rác)
     */
    public function destroy($id)
    {
        $appointment = Appointment::find($id);

        if (!$appointment) {
            return response()->json(['message' => 'Không tìm thấy lịch khám'], 404);
        }

        $appointment->delete();

        return response()->json(['message' => '🗑️ Đã đưa lịch khám vào thùng rác'], 200);
    }

    /**
     * ♻️ Danh sách trong thùng rác
     */
    public function trash()
    {
        $appointments = Appointment::onlyTrashed()
            ->with(['patient:id,name,phone', 'service:id,name'])
            ->orderByDesc('deleted_at')
            ->paginate(10);

        return response()->json($appointments, 200);
    }

    /**
     * 🔁 Khôi phục lịch khám
     */
    public function restore($id)
    {
        $appointment = Appointment::onlyTrashed()->where('id', $id)->first();

        if (!$appointment) {
            return response()->json(['message' => 'Không tìm thấy lịch khám trong thùng rác'], 404);
        }

        $appointment->restore();

        return response()->json(['message' => '✅ Khôi phục lịch khám thành công'], 200);
    }

    /**
     * ❌ Xóa vĩnh viễn lịch khám
     */
    public function forceDelete($id)
    {
        $appointment = Appointment::onlyTrashed()->where('id', $id)->first();

        if (!$appointment) {
            return response()->json(['message' => 'Không tìm thấy lịch khám trong thùng rác'], 404);
        }

        $appointment->forceDelete();

        return response()->json(['message' => '🧹 Đã xóa vĩnh viễn lịch khám'], 200);
    }
}
