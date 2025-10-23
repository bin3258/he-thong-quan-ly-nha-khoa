<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Prescription;
use App\Models\Patient;
use App\Models\Service;

class SearchController extends Controller
{
    public function index(Request $request)
    {
        $keyword = trim($request->keyword);
        $date = $request->date;

        // 🧩 Load các quan hệ cần thiết (bệnh nhân, dịch vụ, thuốc, lịch hẹn)
        $query = Prescription::with([
            'patient',
            'service',
            'appointment',
            'medicines.material',
        ]);

        // 🔹 1️⃣ Tìm theo NGÀY (lấy từ bảng appointments.date)
        if (!empty($date)) {
            $prescriptions = (clone $query)
                ->whereHas('appointment', function ($q) use ($date) {
                    $q->whereDate('date', $date);
                })
                ->get();

            return response()->json([
                'mode' => 'date',
                'prescriptions' => $prescriptions,
            ]);
        }

        // 🔹 2️⃣ Tìm theo TÊN THUỐC
        if (!empty($keyword)) {
            $medicineResults = (clone $query)
                ->whereHas('medicines.material', function ($q) use ($keyword) {
                    $q->where('name', 'like', "%$keyword%");
                })
                ->get();

            if ($medicineResults->count() > 0) {
                return response()->json([
                    'mode' => 'medicine',
                    'prescriptions' => $medicineResults,
                ]);
            }
        }

        // 🔹 3️⃣ Tìm theo DỊCH VỤ
        $serviceIds = Service::where('name', 'like', "%$keyword%")->pluck('id');
        if ($serviceIds->count() > 0) {
            $byService = (clone $query)
                ->whereIn('service_id', $serviceIds)
                ->get();

            if ($byService->count() > 0) {
                return response()->json([
                    'mode' => 'service',
                    'prescriptions' => $byService,
                ]);
            }
        }

        // 🔹 4️⃣ Tìm theo BỆNH NHÂN / SĐT
        $patientIds = Patient::where('name', 'like', "%$keyword%")
            ->orWhere('phone', 'like', "%$keyword%")
            ->pluck('id');

        if ($patientIds->count() > 0) {
            $byPatient = (clone $query)
                ->whereIn('patient_id', $patientIds)
                ->get();

            return response()->json([
                'mode' => 'patient',
                'prescriptions' => $byPatient,
            ]);
        }

        // 🔹 5️⃣ Không tìm thấy
        return response()->json([
            'mode' => 'empty',
            'prescriptions' => [],
        ]);
    }
}
