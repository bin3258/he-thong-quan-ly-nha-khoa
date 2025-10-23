<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Invoice;
use App\Models\InvoiceDetail;
use App\Models\ExportMaterial;
use App\Models\Material;
use App\Models\Service;

class InvoicesController extends Controller
{
    /**
     * 📜 Danh sách hóa đơn
     */
    public function index()
    {
        $invoices = Invoice::with(['patient', 'details'])
            ->orderBy('date', 'desc')
            ->get();

        return response()->json($invoices, 200);
    }

    /**
     * ➕ Tạo mới hóa đơn thủ công
     */
    public function store(Request $request)
    {
        $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'appointment_id' => 'nullable|exists:appointments,id',
            'date' => 'required|date',
            'details' => 'required|array|min:1',
        ]);

        $invoice = DB::transaction(function () use ($request) {
            // 🔹 Tính tổng tiền từ chi tiết
            $total = collect($request->details)->sum(fn($d) => $d['quantity'] * $d['unit_price']);

            $invoice = Invoice::create([
                'patient_id' => $request->patient_id,
                'appointment_id' => $request->appointment_id,
                'date' => $request->date,
                'total_amount' => $total,
                'note' => $request->note,
            ]);

            foreach ($request->details as $detail) {
                // Nếu là thuốc thì lấy giá tự động từ bảng materials
                if ($detail['item_type'] === 'material') {
                    $material = Material::where('name', $detail['item_name'])->first();
                    $price = $material->price ?? $detail['unit_price'];
                } else {
                    $price = $detail['unit_price'];
                }

                InvoiceDetail::create([
                    'invoice_id' => $invoice->id,
                    'item_type' => $detail['item_type'],
                    'item_name' => $detail['item_name'],
                    'quantity' => $detail['quantity'],
                    'unit_price' => $price,
                    'subtotal' => $detail['quantity'] * $price,
                ]);
            }

            return $invoice->load('details');
        });

        return response()->json([
            'message' => '✅ Tạo hóa đơn thủ công thành công',
            'invoice' => $invoice,
        ], 201);
    }

    /**
     * 🧾 Tạo hóa đơn tự động từ xuất kho
     */
public function storeFromExport()
{
    // 🔹 Lấy tất cả vật tư chưa lập hóa đơn
    $exports = ExportMaterial::whereNull('invoice_id')
        ->whereNotNull('patient_id')
        ->with(['material', 'patient'])
        ->get();

    if ($exports->isEmpty()) {
        return response()->json([
            'message' => 'Không có vật tư xuất kho mới để tạo hóa đơn!'
        ], 200);
    }

    $createdInvoices = [];

    DB::transaction(function () use ($exports, &$createdInvoices) {
        // 🔹 Nhóm theo bệnh nhân
        $grouped = $exports->groupBy('patient_id');

        foreach ($grouped as $patientId => $items) {
            $total = $items->sum(fn($e) => $e->unit_price * $e->quantity);

            // Tạo hóa đơn cho mỗi bệnh nhân
            $invoice = Invoice::create([
                'patient_id' => $patientId,
                'appointment_id' => null,
                'date' => now(),
                'total_amount' => $total,
                'note' => 'Hóa đơn tự động từ xuất kho ngày ' . now()->format('d/m/Y'),
            ]);

            // Chi tiết hóa đơn
            foreach ($items as $e) {
                InvoiceDetail::create([
                    'invoice_id' => $invoice->id,
                    'item_type' => 'material',
                    'item_name' => $e->material->name ?? 'Vật tư chưa rõ',
                    'quantity' => $e->quantity,
                    'unit_price' => $e->unit_price,
                    'subtotal' => $e->unit_price * $e->quantity,
                ]);

                // Gắn invoice_id để tránh bị lập lại
                $e->update(['invoice_id' => $invoice->id]);
            }

            $createdInvoices[] = $invoice;
        }
    });

    return response()->json([
        'message' => '✅ Đã tạo ' . count($createdInvoices) . ' hóa đơn từ xuất kho!',
        'invoices' => $createdInvoices
    ], 201);
}
}
