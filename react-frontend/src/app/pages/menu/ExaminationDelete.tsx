import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useEffect, useState } from "react";
import { ServiceService } from "../../../services/service-service";
import type { Service } from "../../../entities/service";

export default function ExaminationDelete() {
  const [items, setItems] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);

  // 📦 Lấy danh sách dịch vụ trong thùng rác
  const fetchTrash = async () => {
    try {
      setLoading(true);
      const res = await ServiceService.trash();
      setItems(res.data.data || []);
    } catch (err) {
      console.error("❌ Lỗi load thùng rác:", err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  // ♻️ Khôi phục dịch vụ
  const handleRestore = async (id: number) => {
    try {
      await ServiceService.restore(id);
      alert("✅ Khôi phục thành công!");
      fetchTrash();
    } catch (err) {
      console.error("❌ Lỗi khôi phục:", err);
      alert("Không thể khôi phục dịch vụ!");
    }
  };

  // 🗑️ Xóa vĩnh viễn
const handleForceDelete = async (id: number) => {
  const confirmDelete = window.confirm(
    "⚠️ Bạn có chắc muốn xóa vĩnh viễn dịch vụ này không?\n\n" +
    "❗ Lưu ý: Tất cả dữ liệu liên quan (lịch hẹn, đơn thuốc, bệnh nhân...) cũng sẽ bị xóa!\n\n" +
    "Nhấn OK để tiếp tục, hoặc Cancel để hủy."
  );

  if (!confirmDelete) return;

  try {
    await ServiceService.forceDelete(id);
    alert("🗑️ Đã xóa vĩnh viễn cùng toàn bộ dữ liệu liên quan!");
    fetchTrash();
  } catch (err) {
    console.error("❌ Lỗi khi xóa vĩnh viễn:", err);
    alert("Không thể xóa dịch vụ!");
  }
};


  useEffect(() => {
    fetchTrash();
  }, []);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />

        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            <h2 className="my-6 text-2xl font-semibold text-gray-200">
              🗑️ Thùng rác - Dịch vụ nha khoa & tái khám
            </h2>

            {loading ? (
              <p className="text-gray-300">Đang tải dữ liệu...</p>
            ) : (
              <div className="w-full overflow-hidden rounded-lg shadow-lg">
                <table className="w-full whitespace-no-wrap">
                  <thead>
                    <tr className="text-xs font-semibold tracking-wide text-left text-gray-500 uppercase border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-800 dark:text-gray-400">
                      <th className="px-4 py-3">ID</th>
                      <th className="px-4 py-3">Tên dịch vụ</th>
                      <th className="px-4 py-3">Mô tả</th>
                      <th className="px-4 py-3">Loại dịch vụ</th>
                      <th className="px-4 py-3 text-center">Hành động</th>
                    </tr>
                  </thead>

                  <tbody className="bg-white divide-y dark:divide-gray-700 dark:bg-gray-800">
                    {items.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-4 py-6 text-center text-gray-400 italic"
                        >
                          Không có dịch vụ nào trong thùng rác 💤
                        </td>
                      </tr>
                    ) : (
                      items.map((e) => (
                        <tr
                          key={e.id}
                          className="text-gray-700 dark:text-gray-300 hover:bg-gray-700 transition"
                        >
                          <td className="px-4 py-3">{e.id}</td>
                          <td className="px-4 py-3">{e.name}</td>
                          <td className="px-4 py-3">{e.description}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                e.type === "Tái khám"
                                  ? "bg-blue-600 text-white"
                                  : "bg-green-600 text-white"
                              }`}
                            >
                              {e.type || "N/A"}
                            </span>
                          </td>
                          <td className="px-4 py-3 space-x-3 text-center">
                            <button
                              onClick={() => handleRestore(e.id!)}
                              className="text-green-400 hover:text-green-300 font-medium"
                            >
                              ♻️ Khôi phục
                            </button>
                            <button
                              onClick={() => handleForceDelete(e.id!)}
                              className="text-red-500 hover:text-red-400 font-medium"
                            >
                              ❌ Xóa vĩnh viễn
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
