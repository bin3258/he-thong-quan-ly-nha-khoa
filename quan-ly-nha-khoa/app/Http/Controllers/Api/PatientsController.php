<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Patient;

class PatientsController extends Controller
{
    /**
     * 📌 Danh sách bệnh nhân (kèm tên dịch vụ điều trị)
     */
    public function index()
    {
        $patients = Patient::with('service')
            ->whereNull('deleted_at')
            ->orderByDesc('id')
            ->paginate(5);

        return response()->json($patients, 200);
    }

    /**
     * 📌 Thêm bệnh nhân mới
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'       => 'required|string|max:255',
            'phone'      => 'required|string|max:20|unique:patients',
            'email'      => 'required|email|unique:patients',
            'status'     => 'required|in:Đang điều trị,Hoàn thành',
            'service_id' => 'nullable|exists:services,id',
        ]);

        $patient = Patient::create($validated);

        return response()->json([
            'status'  => true,
            'message' => 'Thêm bệnh nhân thành công',
            'data'    => $patient->load('service')
        ], 201);
    }

    /**
     * 📌 Xem chi tiết 1 bệnh nhân
     */
    public function show($id)
    {
        $patient = Patient::with('service')->find($id);

        if (!$patient) {
            return response()->json([
                'status'  => false,
                'message' => 'Không tìm thấy bệnh nhân'
            ], 404);
        }

        return response()->json([
            'status' => true,
            'data'   => $patient
        ], 200);
    }

    /**
     * 📌 Cập nhật bệnh nhân
     */
    public function update(Request $request, $id)
    {
        $patient = Patient::find($id);
        if (!$patient) {
            return response()->json([
                'status'  => false,
                'message' => 'Không tìm thấy bệnh nhân'
            ], 404);
        }

        $validated = $request->validate([
            'name'       => 'required|string|max:255',
            'phone'      => 'required|string|max:20|unique:patients,phone,' . $id,
            'email'      => 'required|email|unique:patients,email,' . $id,
            'status'     => 'required|in:Đang điều trị,Hoàn thành',
            'service_id' => 'nullable|exists:services,id',
        ]);

        $patient->update($validated);

        return response()->json([
            'status'  => true,
            'message' => 'Cập nhật thành công',
            'data'    => $patient->load('service')
        ], 200);
    }

    /**
     * 📌 Xoá mềm (đưa bệnh nhân vào thùng rác)
     */
    public function destroy($id)
    {
        $patient = Patient::find($id);
        if (!$patient) {
            return response()->json([
                'status'  => false,
                'message' => 'Không tìm thấy bệnh nhân'
            ], 404);
        }

        $patient->delete();

        return response()->json([
            'status'  => true,
            'message' => 'Đã đưa vào thùng rác'
        ], 200);
    }

    /**
     * 📌 Danh sách trong thùng rác
     */
    public function trash()
    {
        $patients = Patient::onlyTrashed()
            ->with('service')
            ->paginate(10);

        return response()->json($patients, 200);
    }

    /**
     * 📌 Khôi phục bệnh nhân từ thùng rác
     */
    public function restore($id)
    {
        $patient = Patient::onlyTrashed()->where('id', $id)->first();

        if (!$patient) {
            return response()->json([
                'status'  => false,
                'message' => 'Không tìm thấy trong thùng rác'
            ], 404);
        }

        $patient->restore();

        return response()->json([
            'status'  => true,
            'message' => 'Khôi phục thành công'
        ], 200);
    }

    /**
     * 📌 Xoá vĩnh viễn bệnh nhân
     */
    public function forceDelete($id)
    {
        $patient = Patient::onlyTrashed()->where('id', $id)->first();

        if (!$patient) {
            return response()->json([
                'status'  => false,
                'message' => 'Không tìm thấy trong thùng rác'
            ], 404);
        }

        $patient->forceDelete();

        return response()->json([
            'status'  => true,
            'message' => 'Đã xóa vĩnh viễn'
        ], 200);
    }
}
