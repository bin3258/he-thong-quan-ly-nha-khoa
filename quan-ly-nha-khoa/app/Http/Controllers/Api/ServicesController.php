<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Service;

class ServicesController extends Controller
{

    public function all()
    {
        return response()->json(\App\Models\Service::select('id','name')->get(), 200);
    }
    // 📌 Danh sách
   public function index(Request $request)
{
    $query = Service::query()->whereNull('deleted_at');

    if ($request->has('noPaginate')) {
        return response()->json($query->orderBy('id', 'asc')->get(), 200);
    }

    $services = $query->paginate(5);
    return response()->json($services, 200);
}


    // 📌 Thêm mới
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'type' => 'required|in:Nha khoa,Tái khám',
        ]);

        $service = Service::create($request->all());

        return response()->json([
            'message' => 'Thêm dịch vụ thành công',
            'data' => $service
        ], 201);
    }

// 📌 Chi tiết
    public function show($id)
    {
        $service = Service::find($id);
        if (!$service) {
            return response()->json(['message' => 'Không tìm thấy dịch vụ'], 404);
        }
        return response()->json($service, 200);
    }

    // 📌 Cập nhật
    public function update(Request $request, $id)
    {
        $service = Service::find($id);
        if (!$service) {
            return response()->json(['message' => 'Không tìm thấy dịch vụ'], 404);
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'type' => 'required|in:Nha khoa,Tái khám',
        ]);

        $service->update($request->all());

        return response()->json([
            'message' => 'Cập nhật thành công',
            'data' => $service
        ], 200);
    }

// 📌 Xóa mềm
    public function destroy($id)
    {
        $service = Service::find($id);
        if (!$service) {
            return response()->json(['message' => 'Không tìm thấy dịch vụ'], 404);
        }

        $service->delete();
        return response()->json(['message' => 'Đã xóa dịch vụ'], 200);
    }

    // 📌 Danh sách thùng rác
    public function trash()
    {
        return response()->json(Service::onlyTrashed()->paginate(5), 200);
    }

    // 📌 Khôi phục
    public function restore($id)
    {
        $service = Service::onlyTrashed()->where('id', $id)->first();
        if (!$service) {
            return response()->json(['message' => 'Không tìm thấy trong thùng rác'], 404);
        }

        $service->restore();
        return response()->json(['message' => 'Khôi phục thành công'], 200);
    }

    // 📌 Xóa vĩnh viễn
public function forceDelete($id)
{
    $service = \App\Models\Service::onlyTrashed()->where('id', $id)->first();

    if (!$service) {
        return response()->json(['message' => 'Không tìm thấy trong thùng rác'], 404);
    }

    try {
        // 🧩 Xóa dữ liệu liên quan (nếu có)
        $service->appointments()->forceDelete();
        $service->patients()->forceDelete();
        $service->prescriptions()->forceDelete(); // nếu có

        $service->forceDelete();

        return response()->json([
            'message' => '✅ Đã xóa vĩnh viễn dịch vụ và toàn bộ dữ liệu liên quan.'
        ], 200);
    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Lỗi khi xóa dữ liệu liên quan: ' . $e->getMessage()
        ], 500);
    }
}



    public function getByType($type)
    {
        if (!in_array($type, ['Nha khoa', 'Tái khám'])) {
            return response()->json(['message' => 'Loại dịch vụ không hợp lệ'], 400);
        }

        $services = Service::where('type', $type)
            ->whereNull('deleted_at')
            ->orderBy('id', 'asc')
            ->get();

        return response()->json($services, 200);
    }  

}
