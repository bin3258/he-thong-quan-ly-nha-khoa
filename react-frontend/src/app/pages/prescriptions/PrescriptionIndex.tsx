import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { PrescriptionService } from "../../../services/prescription-service";

export default function PrescriptionIndex() {
  const [groups, setGroups] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const ITEMS_PER_PAGE = 5;

  // 📦 Lấy danh sách đơn thuốc từ API
  const fetchPrescriptions = async () => {
    try {
      setLoading(true);
      const res = await PrescriptionService.getAll(1);
      const list = res.data?.data || [];

      // 🔹 Nhóm các đơn thuốc theo bệnh nhân
      const grouped: Record<number, any[]> = {};
      list.forEach((p: any) => {
        const pid = p.patient_id ?? 0;
        if (!grouped[pid]) grouped[pid] = [];
        grouped[pid].push(p);
      });

      // 🔹 Chuyển object grouped thành mảng
      const formatted = Object.keys(grouped).map((pid) => {
        const numericId = Number(pid);
        const items = grouped[numericId];
        const patient = items?.[0]?.patient || { name: "Không rõ", phone: "" };
        return { patient, prescriptions: items };
      });

      setGroups(formatted);
    } catch (err) {
      console.error("❌ Lỗi tải danh sách đơn thuốc:", err);
      setGroups([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  // 🔢 Phân trang
  const totalPages = Math.ceil(groups.length / ITEMS_PER_PAGE);
  const displayedGroups = groups.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // 🗑️ Xử lý xóa đơn thuốc
  const handleDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc muốn xoá đơn thuốc này?")) return;
    try {
      await PrescriptionService.delete(id);
      fetchPrescriptions();
    } catch (err) {
      console.error("❌ Lỗi khi xoá:", err);
      alert("Không thể xoá đơn thuốc!");
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />

        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            {/* Tiêu đề */}
            <div className="flex items-center justify-between my-6">
              <h2 className="text-2xl font-semibold text-gray-200">
                💊 Quản lý đơn thuốc
              </h2>
              <Link
                to="/prescriptions/create"
                className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 shadow"
              >
                ➕ Thêm đơn thuốc
              </Link>
            </div>

            {/* Trạng thái tải */}
            {loading ? (
              <p className="text-gray-300">⏳ Đang tải dữ liệu...</p>
            ) : displayedGroups.length === 0 ? (
              <p className="text-gray-400">Không có đơn thuốc nào.</p>
            ) : (
              <div className="space-y-8">
                {displayedGroups.map((group, gi) => (
                  <div
                    key={gi}
                    className="rounded-xl shadow-md bg-gray-800 border border-gray-700 overflow-hidden transition-all hover:shadow-purple-800/20"
                  >
                    {/* 👤 Header bệnh nhân */}
                    <div className="bg-gradient-to-r from-purple-700 to-indigo-700 px-6 py-4 flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {group.patient.name}
                        </h3>
                        <p className="text-sm text-gray-200">
                          📞 {group.patient.phone || "Không có số điện thoại"}
                        </p>
                      </div>
                      <span className="text-sm text-gray-200 bg-purple-600 px-3 py-1 rounded-full shadow">
                        {group.prescriptions.length} đơn thuốc
                      </span>
                    </div>

                    {/* 📋 Danh sách đơn thuốc */}
                    <div className="p-4 overflow-x-auto">
                      <table className="w-full text-sm text-left text-gray-300">
                        <thead className="bg-gray-700 text-gray-200 uppercase text-xs">
                          <tr>
                            <th className="px-4 py-3">#</th>
                            <th className="px-4 py-3">Dịch vụ</th>
                            <th className="px-4 py-3">Ngày cấp</th>
                            <th className="px-4 py-3">Tên thuốc</th>
                            <th className="px-4 py-3">Liều lượng</th>
                            <th className="px-4 py-3">Cách sử dụng</th>
                            <th className="px-4 py-3 text-center">Số lượng</th>
                            <th className="px-4 py-3 text-center">Hành động</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                          {group.prescriptions.map((p: any, idx: number) => {
                            // Nếu có nhiều thuốc, hiển thị tất cả thuốc
                            const meds = p.medicines || [];
                            if (meds.length === 0) {
                              return (
                                <tr key={p.id} className="hover:bg-gray-700">
                                  <td className="px-4 py-3">{idx + 1}</td>
                                  <td className="px-4 py-3">
                                    {p.service?.name || "—"}
                                  </td>
                                  <td className="px-4 py-3">
                                    {p.appointment?.date || "—"}
                                  </td>
                                  <td colSpan={4} className="text-center text-gray-400">
                                    (Không có thuốc)
                                  </td>
                                  <td className="px-4 py-3 text-center">
                                    <Link
                                      to={`/prescriptions/edit/${p.id}`}
                                      className="text-blue-400 hover:text-blue-300"
                                    >
                                      ✏️
                                    </Link>
                                    <button
                                      onClick={() => handleDelete(p.id)}
                                      className="ml-3 text-red-500 hover:text-red-400"
                                    >
                                      🗑️
                                    </button>
                                  </td>
                                </tr>
                              );
                            }

                            // Nếu có thuốc, render từng thuốc
                            return meds.map((med: any, mi: number) => (
                              <tr
                                key={`${p.id}-${mi}`}
                                className="hover:bg-gray-700 transition-colors"
                              >
                                {mi === 0 && (
                                  <>
                                    <td
                                      rowSpan={meds.length}
                                      className="px-4 py-3 align-top"
                                    >
                                      {idx + 1}
                                    </td>
                                    <td
                                      rowSpan={meds.length}
                                      className="px-4 py-3 align-top"
                                    >
                                      {p.service?.name || "—"}
                                    </td>
                                    <td
                                      rowSpan={meds.length}
                                      className="px-4 py-3 align-top"
                                    >
                                      {p.appointment?.date || "—"}
                                    </td>
                                  </>
                                )}

                                <td className="px-4 py-3">
                                  {med.material?.name || "—"}
                                </td>
                                <td className="px-4 py-3">{med.dosage}</td>
                                <td className="px-4 py-3">{med.usage}</td>
                                <td className="px-4 py-3 text-center">
                                  {med.quantity}
                                </td>
                                {mi === 0 && (
                                  <td
                                    rowSpan={meds.length}
                                    className="px-4 py-3 text-center align-top"
                                  >
                                    <Link
                                      to={`/prescriptions/edit/${p.id}`}
                                      className="text-blue-400 hover:text-blue-300"
                                    >
                                      ✏️
                                    </Link>
                                    <button
                                      onClick={() => handleDelete(p.id)}
                                      className="ml-3 text-red-500 hover:text-red-400"
                                    >
                                      🗑️
                                    </button>
                                  </td>
                                )}
                              </tr>
                            ));
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}

                {/* 🔹 Phân trang */}
                <div className="flex justify-center items-center space-x-2 mt-4">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => p - 1)}
                    className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50 hover:bg-gray-600"
                  >
                    ← Trước
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-3 py-1 rounded ${
                        currentPage === i + 1
                          ? "bg-purple-600 text-white shadow"
                          : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => p + 1)}
                    className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50 hover:bg-gray-600"
                  >
                    Sau →
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
