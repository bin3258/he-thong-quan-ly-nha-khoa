<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Patient;

class PatientsController extends Controller
{
    // 📌 Danh sách bệnh nhân (chưa bị xóa)
    public function index()
    {
        $patients = Patient::whereNull('deleted_at')->paginate(5); 
        return response()->json($patients, 200);
    }

    // 📌 Thêm bệnh nhân
    public function store(Request $request)
    {
        $request->validate([
            'name'   => 'required|string|max:255',
            'phone'  => 'required|string|max:20|unique:patients',
            'email'  => 'required|email|unique:patients',
            'status' => 'required|in:Đang điều trị,Hoàn thành',
        ]);

        $patient = Patient::create($request->all());

        return response()->json([
            'message' => 'Thêm bệnh nhân thành công',
            'data'    => $patient
        ], 201);
    }

    // 📌 Chi tiết 1 bệnh nhân
public function show($id)
{
    $patient = Patient::find($id);
    if (!$patient) {
        return response()->json(['message' => 'Không tìm thấy bệnh nhân'], 404);
    }
    return response()->json($patient, 200);
}

// 📌 Cập nhật bệnh nhân
public function update(Request $request, $id)
{
    $patient = Patient::find($id);
    if (!$patient) {
        return response()->json(['message' => 'Không tìm thấy bệnh nhân'], 404);
    }

    $request->validate([
        'name'   => 'required|string|max:255',
        'phone'  => 'required|string|max:20|unique:patients,phone,' . $id,
        'email'  => 'required|email|unique:patients,email,' . $id,
        'status' => 'required|in:Đang điều trị,Hoàn thành',
    ]);

    $patient->update($request->all());

    return response()->json([
        'message' => 'Cập nhật thành công',
        'data'    => $patient
    ], 200);
}


    // 📌 Đưa bệnh nhân vào thùng rác (Soft Delete)
    public function destroy($id)
    {
        $patient = Patient::find($id);
        if (!$patient) {
            return response()->json(['message' => 'Không tìm thấy bệnh nhân'], 404);
        }

        $patient->delete(); // update deleted_at
        return response()->json(['message' => 'Đã đưa vào thùng rác'], 200);
    }

    // 📌 Danh sách trong thùng rác
    public function trash()
    {
        $patients = Patient::onlyTrashed()->paginate(10);
        return response()->json($patients, 200);
    }

    // 📌 Khôi phục từ thùng rác
    public function restore($id)
    {
        $patient = Patient::onlyTrashed()->where('id', $id)->first();
        if (!$patient) {
            return response()->json(['message' => 'Không tìm thấy trong thùng rác'], 404);
        }

        $patient->restore();
        return response()->json(['message' => 'Khôi phục thành công'], 200);
    }

    // 📌 Xóa vĩnh viễn khỏi thùng rác
    public function forceDelete($id)
    {
        $patient = Patient::onlyTrashed()->where('id', $id)->first();
        if (!$patient) {
            return response()->json(['message' => 'Không tìm thấy trong thùng rác'], 404);
        }

        $patient->forceDelete();
        return response()->json(['message' => 'Đã xóa vĩnh viễn'], 200);
    }
}
