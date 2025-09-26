import { useEffect, useState } from "react";
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { PatientService } from "../../../services/patient-service";

export default function PatientDelete() {
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // 🚀 Lấy danh sách trong thùng rác
  const fetchTrash = async () => {
    try {
      setLoading(true);
      const res = await PatientService.trash();

      // ⚡ Laravel paginate trả về { data: [], meta: {...}, links: {...} }
      if (Array.isArray(res.data)) {
        setPatients(res.data);
      } else if (res.data?.data) {
        setPatients(res.data.data);
      } else {
        setPatients([]);
      }
    } catch (err) {
      console.error("Lỗi load thùng rác:", err);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrash();
  }, []);

  // ♻️ Khôi phục bệnh nhân
  const handleRestore = async (id: number) => {
    if (!window.confirm("Bạn có chắc muốn khôi phục bệnh nhân này?")) return;

    try {
      await PatientService.restore(id);
      fetchTrash();
    } catch (err) {
      console.error("Lỗi khi khôi phục:", err);
      alert("Không thể khôi phục!");
    }
  };

  // ❌ Xóa vĩnh viễn
  const handleForceDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc muốn xóa vĩnh viễn bệnh nhân này?")) return;

    try {
      await PatientService.forceDelete(id);
      fetchTrash();
    } catch (err) {
      console.error("Lỗi khi xóa vĩnh viễn:", err);
      alert("Không thể xóa vĩnh viễn!");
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
              🗑️ Thùng rác bệnh nhân
            </h2>

            {loading ? (
              <p className="text-gray-300">Đang tải...</p>
            ) : patients.length === 0 ? (
              <p className="text-gray-400">Thùng rác trống</p>
            ) : (
              <div className="w-full overflow-hidden rounded-lg shadow-xs">
                <div className="w-full overflow-x-auto">
                  <table className="w-full whitespace-no-wrap">
                    <thead>
                      <tr className="text-xs font-semibold tracking-wide text-left text-gray-500 uppercase border-b dark:border-gray-700 bg-gray-50 dark:text-gray-400 dark:bg-gray-800">
                        <th className="px-4 py-3">ID</th>
                        <th className="px-4 py-3">Họ tên</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Điện thoại</th>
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
                          <td className="px-4 py-3">{p.email}</td>
                          <td className="px-4 py-3">{p.phone}</td>
                          <td className="px-4 py-3 space-x-2">
                            <button
                              onClick={() => handleRestore(p.id)}
                              className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                            >
                              ♻️ Khôi phục
                            </button>
                            <button
                              onClick={() => handleForceDelete(p.id)}
                              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                            >
                              ❌ Xóa vĩnh viễn
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
