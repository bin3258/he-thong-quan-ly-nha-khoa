import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function AppointmentIndex() {
  // 🚀 giả lập nhiều dữ liệu để demo phân trang
  const allAppointments = Array.from({ length: 22 }, (_, i) => ({
    id: i + 1,
    patientId: (i % 5) + 1,
    date: "2025-11-10",
    time: `${(i % 10) + 8}:00`,
    reason: i % 2 === 0 ? "Khám răng sâu" : "Niềng răng",
  }));

  // state phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(allAppointments.length / itemsPerPage);

  const appointments = allAppointments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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
            <div className="w-full overflow-hidden rounded-lg shadow-xs">
              <table className="w-full whitespace-no-wrap">
                <thead>
                  <tr className="text-xs font-semibold tracking-wide text-left text-gray-500 uppercase border-b dark:border-gray-700 bg-gray-50 dark:text-gray-400 dark:bg-gray-800">
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Mã bệnh nhân</th>
                    <th className="px-4 py-3">Ngày khám</th>
                    <th className="px-4 py-3">Giờ khám</th>
                    <th className="px-4 py-3">Khám bệnh gì</th>
                    <th className="px-4 py-3">Hành động</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y dark:divide-gray-700 dark:bg-gray-800">
                  {appointments.map((a) => (
                    <tr
                      key={a.id}
                      className="text-gray-700 dark:text-gray-400 hover:bg-gray-700 group"
                    >
                      <td className="px-4 py-3">{a.id}</td>
                      <td className="px-4 py-3">{a.patientId}</td>
                      <td className="px-4 py-3">{a.date}</td>
                      <td className="px-4 py-3">{a.time}</td>
                      <td className="px-4 py-3">{a.reason}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center space-x-4 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link
                            to={`/appointments/edit/${a.id}`}
                            className="text-blue-500 hover:text-blue-400"
                          >
                            ✏️
                          </Link>
                          <Link
                            to={`/appointments/delete/${a.id}`}
                            className="text-red-500 hover:text-red-400"
                          >
                            🗑️
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* 📌 Pagination */}
              <div className="flex justify-center items-center space-x-2 mt-4">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50"
                >
                  Trước
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-3 py-1 rounded ${
                      currentPage === i + 1
                        ? "bg-purple-600 text-white"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50"
                >
                  Sau
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
