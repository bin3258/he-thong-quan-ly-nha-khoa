// src/app/pages/patients/PatientIndex.tsx
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { PatientService } from "../../../services/patient-service";

export default function PatientIndex() {
  const [patients, setPatients] = useState<any[]>([]);
  const [meta, setMeta] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // 🚀 Load danh sách bệnh nhân
  const fetchPatients = async (page = 1) => {
    try {
      setLoading(true);
      const res = await PatientService.getAll(page);
      setPatients(res.data.data || []);
      setMeta(res.data);
    } catch (err) {
      console.error("Lỗi load patients:", err);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients(1);
  }, []);

  // 🗑️ Xử lý xoá mềm
  const handleDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc muốn đưa bệnh nhân này vào thùng rác?"))
      return;
    try {
      await PatientService.delete(id);
      fetchPatients(meta?.current_page || 1);
    } catch (err) {
      console.error("Lỗi khi xoá:", err);
      alert("Không thể xoá!");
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
              Danh sách bệnh nhân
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
                        <th className="px-4 py-3">Họ tên</th>
                        <th className="px-4 py-3">SĐT</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Trạng thái</th>
                        <th className="px-4 py-3">Hành động</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y dark:divide-gray-700 dark:bg-gray-800">
                      {patients.map((p) => (
                        <tr
                          key={p.id}
                          className="text-gray-700 dark:text-gray-400 hover:bg-gray-700"
                        >
                          <td className="px-4 py-3">{p.id}</td>
                          <td className="px-4 py-3">{p.name}</td>
                          <td className="px-4 py-3">{p.phone}</td>
                          <td className="px-4 py-3">{p.email}</td>
                          <td className="px-4 py-3">{p.status}</td>
                          <td className="px-4 py-3 space-x-2">
                            <Link
                              to={`/patients/edit/${p.id}`}
                              className="text-blue-500 hover:text-blue-400"
                            >
                              ✏️
                            </Link>
                            <button
                              onClick={() => handleDelete(p.id)}
                              className="text-red-500 hover:text-red-400"
                            >
                              🗑️
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center space-x-2 mt-4">
                  <button
                    disabled={!meta || meta.current_page === 1}
                    onClick={() => fetchPatients(meta.current_page - 1)}
                    className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50"
                  >
                    Trước
                  </button>
                  {meta &&
                    Array.from({ length: meta.last_page }, (_, i) => (
                      <button
                        key={i}
                        onClick={() => fetchPatients(i + 1)}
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
                    onClick={() => fetchPatients(meta.current_page + 1)}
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
