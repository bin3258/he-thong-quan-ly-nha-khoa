// src/app/pages/appointments/AppointmentTrash.tsx
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useEffect, useState } from "react";
import { AppointmentService } from "../../../services/appointment-service";

export default function AppointmentDelete() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [meta, setMeta] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // 🚀 Load danh sách lịch khám trong thùng rác
  const fetchAppointments = async (page = 1) => {
    try {
      setLoading(true);
      const res = await AppointmentService.trash(page);
      setAppointments(res.data.data || []);
      setMeta(res.data);
    } catch (err) {
      console.error("Lỗi load appointments (trash):", err);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments(1);
  }, []);

  // ♻️ Khôi phục
  const handleRestore = async (id: number) => {
    if (!window.confirm("Bạn có chắc muốn khôi phục lịch khám này?")) return;
    try {
      await AppointmentService.restore(id);
      fetchAppointments(meta?.current_page || 1);
    } catch (err) {
      console.error("Lỗi khi khôi phục:", err);
      alert("Không thể khôi phục lịch khám!");
    }
  };

  // ❌ Xoá vĩnh viễn
  const handleForceDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc muốn xoá vĩnh viễn lịch khám này?")) return;
    try {
      await AppointmentService.forceDelete(id);
      fetchAppointments(meta?.current_page || 1);
    } catch (err) {
      console.error("Lỗi khi xoá vĩnh viễn:", err);
      alert("Không thể xoá lịch khám!");
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />
        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            <h2 className="my-6 text-2xl font-semibold text-gray-200">
              🗑️ Thùng rác - Lịch khám
            </h2>

            {loading ? (
              <p className="text-gray-300">Đang tải...</p>
            ) : (
              <div className="w-full overflow-hidden rounded-lg shadow-xs">
                <div className="w-full overflow-x-auto">
                  <table className="w-full whitespace-no-wrap">
                    <thead>
                      <tr className="text-xs font-semibold tracking-wide text-left text-gray-500 uppercase border-b dark:border-gray-700 bg-gray-50 dark:text-gray-400 dark:bg-gray-800">
                        <th className="px-4 py-3">ID</th>
                        <th className="px-4 py-3">Bệnh nhân</th>
                        <th className="px-4 py-3">Ngày khám</th>
                        <th className="px-4 py-3">Giờ khám</th>
                        <th className="px-4 py-3">Lý do</th>
                        <th className="px-4 py-3">Hành động</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y dark:divide-gray-700 dark:bg-gray-800">
                      {appointments.map((a) => (
                        <tr
                          key={a.id}
                          className="text-gray-700 dark:text-gray-400 hover:bg-gray-700"
                        >
                          <td className="px-4 py-3">{a.id}</td>
                          <td className="px-4 py-3">
                            {a.patient?.name || `Mã: ${a.patient_id}`}
                          </td>
                          <td className="px-4 py-3">{a.date}</td>
                          <td className="px-4 py-3">{a.time}</td>
                          <td className="px-4 py-3">{a.reason}</td>
                          <td className="px-4 py-3 space-x-2">
                            <button
                              onClick={() => handleRestore(a.id)}
                              className="text-green-500 hover:text-green-400"
                            >
                              ♻️ Khôi phục
                            </button>
                            <button
                              onClick={() => handleForceDelete(a.id)}
                              className="text-red-500 hover:text-red-400"
                            >
                              ❌ Xoá vĩnh viễn
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 📌 Pagination */}
                <div className="flex justify-center items-center space-x-2 mt-4">
                  <button
                    disabled={!meta || meta.current_page === 1}
                    onClick={() => fetchAppointments(meta.current_page - 1)}
                    className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50"
                  >
                    Trước
                  </button>
                  {meta &&
                    Array.from({ length: meta.last_page }, (_, i) => (
                      <button
                        key={i}
                        onClick={() => fetchAppointments(i + 1)}
                        className={`px-3 py-1 rounded ${
                          meta.current_page === i + 1
                            ? "bg-purple-600 text-white"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  <button
                    disabled={!meta || meta.current_page === meta.last_page}
                    onClick={() => fetchAppointments(meta.current_page + 1)}
                    className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50"
                  >
                    Sau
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
