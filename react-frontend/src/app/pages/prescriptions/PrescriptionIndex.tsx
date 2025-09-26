import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function PrescriptionIndex() {
  // 🚀 dữ liệu mẫu nhiều hơn để demo phân trang
  const allPrescriptions = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    patientId: i % 5 + 1,
    disease: i % 2 === 0 ? "Sâu răng" : "Viêm lợi",
    date: "2025-09-24",
    dosage: `${(i % 3) + 1} viên/ngày`,
    usage: "Uống sau ăn",
  }));

  // state phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(allPrescriptions.length / itemsPerPage);

  const prescriptions = allPrescriptions.slice(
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
              Danh sách đơn thuốc
            </h2>

            <div className="w-full overflow-hidden rounded-lg shadow-xs">
              <div className="w-full overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-400">
                  <thead className="text-xs uppercase bg-gray-700 text-gray-300">
                    <tr>
                      <th className="px-4 py-3">ID</th>
                      <th className="px-4 py-3">ID Bệnh nhân</th>
                      <th className="px-4 py-3">Loại bệnh</th>
                      <th className="px-4 py-3">Ngày uống</th>
                      <th className="px-4 py-3">Liều lượng</th>
                      <th className="px-4 py-3">Cách sử dụng</th>
                      <th className="px-4 py-3">Hành động</th>
                    </tr>
                  </thead>
                  <tbody className="bg-gray-800 divide-y divide-gray-700">
                    {prescriptions.map((p) => (
                      <tr key={p.id} className="hover:bg-gray-700">
                        <td className="px-4 py-3">{p.id}</td>
                        <td className="px-4 py-3">{p.patientId}</td>
                        <td className="px-4 py-3">{p.disease}</td>
                        <td className="px-4 py-3">{p.date}</td>
                        <td className="px-4 py-3">{p.dosage}</td>
                        <td className="px-4 py-3">{p.usage}</td>
                        <td className="px-4 py-3 flex space-x-2">
                          <Link
                            to={`/prescriptions/edit/${p.id}`}
                            className="text-blue-500"
                          >
                            ✏️
                          </Link>
                          <Link
                            to={`/prescriptions/delete/${p.id}`}
                            className="text-red-500"
                          >
                            🗑️
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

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
