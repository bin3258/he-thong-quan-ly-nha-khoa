import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { InvoiceService } from "../../../services/invoice-service";
import type { Invoice } from "../../../services/invoice-service";
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";

export default function InvoiceIndex() {
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({
    current_page: 1,
    last_page: 1,
    total: 0,
  });

  // 🔹 Tải dữ liệu khi đổi trang
  useEffect(() => {
    loadData(page);
  }, [page]);

  const loadData = async (page: number = 1) => {
    try {
      setLoading(true);
      const res = await InvoiceService.getAll(page);

      // ✅ Tự động xử lý 2 kiểu response: paginate hoặc mảng thuần
      let data: Invoice[] = [];

      if (Array.isArray((res.data as any).data)) {
        data = (res.data as any).data; // paginate
      } else if (Array.isArray(res.data)) {
        data = res.data; // mảng thuần
      }

      setInvoices(data);
      setMeta({
        current_page: (res.data as any).current_page ?? 1,
        last_page: (res.data as any).last_page ?? 1,
        total: (res.data as any).total ?? data.length,
      });
    } catch (error) {
      console.error("❌ Lỗi khi tải danh sách hóa đơn:", error);
      setInvoices([]);
    } finally {
      setLoading(false);
    }
  };

  // 🧩 Lấy tên dịch vụ từ details (vì backend không trả 'service')
  const getServiceName = (invoice: Invoice) => {
    const service = invoice.details?.find((d) => d.item_type === "service");
    return service?.item_name ?? "-";
  };

  return (
    <div className="flex min-h-screen bg-gray-900 text-gray-100">
      <LeftMenu />
      <div className="flex-1">
        <Header />

        <div className="p-6">
          {/* --- Header --- */}
          <div className="flex justify-between mb-6 items-center">
            <h1 className="text-xl font-semibold text-purple-400">
              💵 Danh sách hóa đơn
            </h1>

            <div className="space-x-2">
              <button
                onClick={() => navigate("/invoices/create")}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white"
              >
                ➕ Tạo hóa đơn
              </button>
              <button
                onClick={async () => {
                  if (!confirm("Tạo hóa đơn tự động từ xuất kho?")) return;
                  try {
                    const res = await InvoiceService.createFromExport();
                    alert(res.data.message);
                    loadData();
                  } catch (err) {
                    alert("❌ Không thể tạo hóa đơn tự động từ xuất kho.");
                    console.error(err);
                  }
                }}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white"
              >
                🧾 Xuất kho → Hóa đơn
              </button>
            </div>
          </div>

          {/* --- Nội dung --- */}
          {loading ? (
            <p className="text-center text-gray-400">⏳ Đang tải dữ liệu...</p>
          ) : invoices.length === 0 ? (
            <p className="text-center text-gray-400">
              Chưa có hóa đơn nào được tạo.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full bg-gray-800 rounded-lg text-sm">
                <thead className="bg-gray-700 text-gray-100">
                  <tr>
                    <th className="p-2 text-left">#</th>
                    <th className="p-2 text-left">Bệnh nhân</th>
                    <th className="p-2 text-left">Dịch vụ</th>
                    <th className="p-2 text-left">Ngày tạo</th>
                    <th className="p-2 text-left">Tổng tiền (VNĐ)</th>
                    <th className="p-2 text-center">Hành động</th>
                  </tr>
                </thead>

                <tbody>
                  {invoices.map((inv, i) => (
                    <tr
                      key={inv.id}
                      className="border-t border-gray-700 hover:bg-gray-700 transition"
                    >
                      <td className="p-2">{i + 1}</td>
                      <td className="p-2">{inv.patient?.name ?? "-"}</td>
                      <td className="p-2">{getServiceName(inv)}</td>
                      <td className="p-2">
                        {inv.date
                          ? new Date(inv.date).toLocaleDateString("vi-VN")
                          : "-"}
                      </td>
                      <td className="p-2 text-yellow-400 font-semibold">
                        {inv.total_amount?.toLocaleString()} đ
                      </td>
                      <td className="p-2 text-center space-x-2">
                        <button
                          onClick={() => navigate(`/invoices/edit/${inv.id}`)}
                          className="text-blue-400 hover:text-blue-300"
                        >
                          ✏️ Sửa
                        </button>
                        <button
                          onClick={() => navigate(`/invoices/delete/${inv.id}`)}
                          className="text-red-400 hover:text-red-300"
                        >
                          🗑️ Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* --- Pagination --- */}
              <div className="flex justify-center items-center mt-6 space-x-4">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={meta.current_page === 1}
                  className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
                >
                  ⬅ Trước
                </button>
                <span>
                  Trang {meta.current_page} / {meta.last_page}
                </span>
                <button
                  onClick={() =>
                    setPage((p) => Math.min(meta.last_page, p + 1))
                  }
                  disabled={meta.current_page === meta.last_page}
                  className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
                >
                  Sau ➡
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
