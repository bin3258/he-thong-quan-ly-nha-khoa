import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ServiceService } from "../../../services/service-service";
import type { Service } from "../../../entities/service";

export default function ExaminationIndex() {
  const [servicesNhaKhoa, setServicesNhaKhoa] = useState<Service[]>([]);
  const [servicesTaiKham, setServicesTaiKham] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);

  // 📌 Hàm load danh sách theo loại
  const fetchServices = async () => {
    try {
      setLoading(true);
      const [nhaKhoaRes, taiKhamRes] = await Promise.all([
        ServiceService.getByType("Nha khoa"),
        ServiceService.getByType("Tái khám"),
      ]);
      setServicesNhaKhoa(nhaKhoaRes.data);
      setServicesTaiKham(taiKhamRes.data);
    } catch (err) {
      console.error("❌ Lỗi khi load danh sách:", err);
      alert("Không thể tải danh sách dịch vụ!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // 🗑️ Xử lý xóa mềm
  const handleDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc muốn xoá dịch vụ này không?")) return;
    try {
      await ServiceService.delete(id);
      alert("✅ Đã đưa vào thùng rác!");
      fetchServices();
    } catch (err) {
      console.error("❌ Lỗi khi xoá:", err);
      alert("Không thể xoá dịch vụ!");
    }
  };

  // 📋 Component render bảng chung
  const renderTable = (title: string, data: Service[]) => (
    <div className="w-full overflow-hidden rounded-lg shadow-xs mb-10">
      <h3 className="text-xl font-semibold text-gray-200 mb-3">{title}</h3>
      <table className="w-full whitespace-no-wrap">
        <thead>
          <tr className="text-xs font-semibold tracking-wide text-left text-gray-500 uppercase border-b dark:border-gray-700 bg-gray-50 dark:text-gray-400 dark:bg-gray-800">
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">Tên dịch vụ</th>
            <th className="px-4 py-3">Mô tả</th>
            <th className="px-4 py-3">Hành động</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y dark:divide-gray-700 dark:bg-gray-800">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={4}
                className="px-4 py-3 text-center text-gray-400 italic"
              >
                Không có dữ liệu
              </td>
            </tr>
          ) : (
            data.map((e) => (
              <tr
                key={e.id}
                className="text-gray-700 dark:text-gray-300 hover:bg-gray-700"
              >
                <td className="px-4 py-3">{e.id}</td>
                <td className="px-4 py-3">{e.name}</td>
                <td className="px-4 py-3">{e.description}</td>
                <td className="px-4 py-3 space-x-2">
                  <Link
                    to={`/examinations/edit/${e.id}`}
                    className="text-blue-500 hover:text-blue-400"
                  >
                    ✏️
                  </Link>
                  <button
                    onClick={() => handleDelete(e.id!)}
                    className="text-red-500 hover:text-red-400"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />
        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            <h2 className="my-6 text-2xl font-semibold text-gray-200">
              Danh sách dịch vụ nha khoa & tái khám
            </h2>

            {loading ? (
              <p className="text-gray-300">Đang tải dữ liệu...</p>
            ) : (
              <>
                {renderTable("🦷 Dịch vụ nha khoa", servicesNhaKhoa)}
                {renderTable("🪥 Dịch vụ tái khám", servicesTaiKham)}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
