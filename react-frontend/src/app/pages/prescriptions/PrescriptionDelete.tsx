import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PrescriptionService } from "../../../services/prescription-service";
import type { Prescription } from "../../../entities/prescription";
import type { AxiosResponse } from "axios";
// 🧩 Định nghĩa kiểu dữ liệu phản hồi API
interface ApiResponse<T> {
  status?: boolean;
  data?: {
    current_page?: number;
    last_page?: number;
    data?: T[];
  } | T[];
}

export default function PrescriptionDelete() {
  const navigate = useNavigate();
  const [groups, setGroups] = useState<any[]>([]);
  const [meta, setMeta] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // 🧹 Lấy danh sách đơn thuốc đã bị xóa (thùng rác)
const fetchDeletedPrescriptions = async (page = 1) => {
  try {
    setLoading(true);

    // 🧠 Gọi API và để đúng kiểu AxiosResponse
    const res: AxiosResponse<any> = await PrescriptionService.trash(page);

    console.log("🧾 API trash result:", res.data);

    // ✅ Lấy đúng dữ liệu dù API trả về dạng mảng hoặc paginate object
    const body = res.data ?? {};
    let data: Prescription[] = [];

    if (Array.isArray(body.data)) {
      // API trả về mảng trực tiếp
      data = body.data;
    } else if (body.data && Array.isArray(body.data.data)) {
      // API trả về object có trường data.data (paginate của Laravel)
      data = body.data.data;
    }

    // 🔹 Nhóm các đơn thuốc theo bệnh nhân
    const grouped: Record<number, Prescription[]> = {};
    data.forEach((p) => {
      const pid = p.patient_id ?? 0;
      if (!grouped[pid]) grouped[pid] = [];
      grouped[pid].push(p);
    });

    // 🔹 Định dạng dữ liệu hiển thị
    const formatted = Object.keys(grouped).map((pid) => {
      const numericId = Number(pid);
      const items = grouped[numericId];
      const patient = items?.[0]?.patient || { name: "Không rõ", phone: "" };
      return { patient, prescriptions: items };
    });

    setGroups(formatted);
    setMeta(body.data || {});
  } catch (err) {
    console.error("❌ Lỗi khi tải thùng rác:", err);
    setGroups([]);
  } finally {
    setLoading(false);
  }
};
  useEffect(() => {
    fetchDeletedPrescriptions(1);
  }, []);

  // ♻️ Khôi phục đơn thuốc
  const handleRestore = async (id: number) => {
    if (!window.confirm("Bạn có chắc muốn khôi phục đơn thuốc này không?")) return;
    try {
      await PrescriptionService.restore(id);
      alert("✅ Đã khôi phục đơn thuốc!");
      fetchDeletedPrescriptions(meta?.current_page || 1);
    } catch (err) {
      console.error("❌ Lỗi khi khôi phục:", err);
      alert("Không thể khôi phục đơn thuốc!");
    }
  };

  // 🗑️ Xóa vĩnh viễn
  const handleForceDelete = async (id: number) => {
    if (!window.confirm("⚠️ Bạn có chắc muốn xóa VĨNH VIỄN đơn thuốc này không?")) return;
    try {
      await PrescriptionService.forceDelete(id);
      alert("🗑️ Đã xóa vĩnh viễn đơn thuốc!");
      fetchDeletedPrescriptions(meta?.current_page || 1);
    } catch (err) {
      console.error("❌ Lỗi khi xóa vĩnh viễn:", err);
      alert("Không thể xóa đơn thuốc!");
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />

        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            {/* 🔹 Tiêu đề */}
            <div className="flex items-center justify-between my-6">
              <h2 className="text-2xl font-semibold text-red-400 flex items-center gap-2">
                🗑️ Thùng rác - Đơn thuốc
              </h2>
              <button
                onClick={() => navigate("/prescriptions")}
                className="px-4 py-2 text-sm font-medium text-white bg-gray-700 rounded-lg hover:bg-gray-600 transition"
              >
                ⬅️ Quay lại danh sách
              </button>
            </div>

            {/* ⏳ Trạng thái tải */}
            {loading ? (
              <p className="text-gray-300">⏳ Đang tải dữ liệu...</p>
            ) : groups.length === 0 ? (
              <p className="text-gray-400">Không có đơn thuốc nào trong thùng rác.</p>
            ) : (
              <div className="space-y-8">
                {groups.map((group, gi) => (
                  <div
                    key={gi}
                    className="rounded-xl shadow-md bg-gray-800 border border-gray-700 overflow-hidden transition-all hover:shadow-red-800/20"
                  >
                    {/* 👤 Thông tin bệnh nhân */}
                    <div className="bg-gradient-to-r from-red-700 to-pink-700 px-6 py-4 flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {group.patient.name}
                        </h3>
                        <p className="text-sm text-gray-200">
                          📞 {group.patient.phone || "Không có số điện thoại"}
                        </p>
                      </div>
                      <span className="text-sm text-gray-200 bg-red-600 px-3 py-1 rounded-full shadow">
                        {group.prescriptions.length} đơn thuốc đã xóa
                      </span>
                    </div>

                    {/* 💊 Bảng đơn thuốc đã xóa */}
                    <div className="p-4 overflow-x-auto">
                      <table className="w-full text-sm text-left text-gray-300">
                        <thead className="bg-gray-700 text-gray-200 uppercase text-xs">
                          <tr>
                            <th className="px-4 py-3">#</th>
                            <th className="px-4 py-3">Dịch vụ</th>
                            <th className="px-4 py-3">Thuốc</th>
                            <th className="px-4 py-3">Liều lượng</th>
                            <th className="px-4 py-3">Cách sử dụng</th>
                            <th className="px-4 py-3 text-center">Hành động</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                          {group.prescriptions.map((p: Prescription, idx: number) => (
                            <tr key={p.id} className="hover:bg-gray-700 transition-colors">
                              <td className="px-4 py-3">{idx + 1}</td>
                              <td className="px-4 py-3">{p.service?.name || "—"}</td>
                              <td className="px-4 py-3">{p.medicine_type || "—"}</td>
                              <td className="px-4 py-3">{p.dosage || "—"}</td>
                              <td className="px-4 py-3">{p.usage || "—"}</td>
                              <td className="px-4 py-3 flex justify-center gap-2">
                                <button
                                  onClick={() => handleRestore(p.id!)}
                                  className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition"
                                >
                                  ♻️ Khôi phục
                                </button>
                                <button
                                  onClick={() => handleForceDelete(p.id!)}
                                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                                >
                                  🗑️ Xóa vĩnh viễn
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}

                {/* 📄 Phân trang */}
                {meta && (
                  <div className="flex justify-center items-center space-x-2 mt-6">
                    <button
                      disabled={meta.current_page === 1}
                      onClick={() => fetchDeletedPrescriptions(meta.current_page - 1)}
                      className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50 hover:bg-gray-600"
                    >
                      ← Trước
                    </button>

                    {Array.from({ length: meta.last_page || 1 }, (_, i) => (
                      <button
                        key={i}
                        onClick={() => fetchDeletedPrescriptions(i + 1)}
                        className={`px-3 py-1 rounded ${
                          meta.current_page === i + 1
                            ? "bg-red-600 text-white shadow"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}

                    <button
                      disabled={meta.current_page === meta.last_page}
                      onClick={() => fetchDeletedPrescriptions(meta.current_page + 1)}
                      className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50 hover:bg-gray-600"
                    >
                      Sau →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
