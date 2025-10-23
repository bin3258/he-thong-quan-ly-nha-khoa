import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { AppointmentService } from "../../../services/appointment-service";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AppointmentIndex() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [meta, setMeta] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // 🚀 Load danh sách lịch khám
  const fetchAppointments = async (page = 1) => {
    try {
      setLoading(true);
      const res = await AppointmentService.getAll(page);
      setAppointments(res.data.data || []);
      setMeta(res.data);
    } catch (err) {
      console.error("Lỗi load appointments:", err);
      toast.error("Không thể tải danh sách lịch khám!");
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments(1);
  }, []);

  // 🗑️ Xử lý xóa mềm
  const handleDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc muốn đưa lịch khám này vào thùng rác?")) return;

    try {
      await AppointmentService.delete(id);
      toast.success("Đã chuyển lịch khám vào thùng rác!");
      fetchAppointments(meta?.current_page || 1);
    } catch (err) {
      console.error("Lỗi khi xóa:", err);
      toast.error("Không thể xóa lịch khám!");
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
              Danh sách lịch khám
            </h2>

            {loading ? (
              <p className="text-gray-300">Đang tải dữ liệu...</p>
            ) : (
              <div className="w-full overflow-hidden rounded-lg shadow-lg">
                <div className="w-full overflow-x-auto">
                  <table className="w-full whitespace-no-wrap">
                    <thead>
                      <tr className="text-xs font-semibold tracking-wide text-left text-gray-500 uppercase border-b dark:border-gray-700 bg-gray-50 dark:text-gray-400 dark:bg-gray-800">
                        <th className="px-4 py-3">ID</th>
                        <th className="px-4 py-3">Bệnh nhân</th>
                        <th className="px-4 py-3">Dịch vụ</th>
                        <th className="px-4 py-3">Ngày khám</th>
                        <th className="px-4 py-3">Giờ khám</th>
                        <th className="px-4 py-3">Lý do</th>
                        <th className="px-4 py-3 text-center">Hành động</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y dark:divide-gray-700 dark:bg-gray-800">
                      {appointments.length > 0 ? (
                        appointments.map((a) => (
                          <tr
                            key={a.id}
                            className="text-gray-700 dark:text-gray-400 hover:bg-gray-700 transition"
                          >
                            <td className="px-4 py-3">{a.id}</td>
                            <td className="px-4 py-3">{a.patient?.name || `#${a.patient_id}`}</td>
                            <td className="px-4 py-3">
                              {a.service?.name || `#${a.service_id || "Chưa có"}`}
                            </td>
                            <td className="px-4 py-3">{a.date}</td>
                            <td className="px-4 py-3">{a.time}</td>
                            <td className="px-4 py-3">{a.reason}</td>
                            <td className="px-4 py-3 text-center space-x-3">
                              <Link
                                to={`/appointments/edit/${a.id}`}
                                className="text-blue-500 hover:text-blue-400 text-lg"
                              >
                                ✏️
                              </Link>
                              <button
                                onClick={() => handleDelete(a.id)}
                                className="text-red-500 hover:text-red-400 text-lg"
                              >
                                🗑️
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={7}
                            className="px-4 py-6 text-center text-gray-400 dark:text-gray-500"
                          >
                            Không có lịch khám nào.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* 📌 Pagination cải tiến */}
                {meta && (
                  <div className="flex justify-center items-center mt-6 mb-10 space-x-2 select-none">
                    {/* Nút trước */}
                    <button
                      onClick={() => fetchAppointments(meta.current_page - 1)}
                      disabled={meta.current_page === 1}
                      className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                      ← Trước
                    </button>

                    {/* Các số trang */}
                    <div className="flex items-center space-x-1 overflow-x-auto max-w-[60vw] px-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                      {Array.from({ length: meta.last_page }, (_, i) => (
                        <button
                          key={i}
                          onClick={() => fetchAppointments(i + 1)}
                          className={`px-3 py-2 min-w-[40px] text-sm rounded-lg font-medium transition 
                            ${
                              meta.current_page === i + 1
                                ? "bg-purple-600 text-white shadow-lg scale-105"
                                : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
                            }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>

                    {/* Nút sau */}
                    <button
                      onClick={() => fetchAppointments(meta.current_page + 1)}
                      disabled={meta.current_page === meta.last_page}
                      className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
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
      <ToastContainer position="top-right" autoClose={2500} />
    </div>
  );
}
