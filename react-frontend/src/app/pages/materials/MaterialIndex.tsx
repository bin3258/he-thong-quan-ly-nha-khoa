import { useEffect, useState } from "react";
import { MaterialService } from "../../../services/material-service";
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";

export default function MaterialIndex() {
  const [materials, setMaterials] = useState<any[]>([]);
  const [meta, setMeta] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // 🔄 Lấy danh sách vật tư (có phân trang)
  const fetchMaterials = async (page = 1) => {
    try {
      setLoading(true);
      const res = await MaterialService.list(page);
      const data = (res as any).data?.data ?? [];
      setMaterials(Array.isArray(data) ? data : []);
      setMeta((res as any).data);
    } catch (err) {
      console.error("❌ Lỗi tải danh sách vật tư:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaterials(1);
  }, []);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />

        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            <h2 className="my-6 text-2xl font-semibold text-gray-200 flex items-center gap-2">
              📦 Quản lý kho vật tư & thuốc
            </h2>

            {loading ? (
              <p className="text-gray-400">Đang tải dữ liệu...</p>
            ) : (
              <div className="w-full overflow-hidden rounded-lg shadow-lg">
                <div className="w-full overflow-x-auto">
                  <table className="w-full text-sm text-left text-gray-300">
                    <thead>
                      <tr className="bg-gray-800 text-gray-300 uppercase text-xs">
                        <th className="px-4 py-3">#</th>
                        <th className="px-4 py-3">Tên vật tư</th>
                        <th className="px-4 py-3">Loại</th>
                        <th className="px-4 py-3">Đơn vị</th>
                        <th className="px-4 py-3">Nhà cung cấp</th>
                        <th className="px-4 py-3 text-right">Tồn kho</th>
                      </tr>
                    </thead>

                    <tbody className="bg-gray-800 divide-y divide-gray-700">
                      {materials.length > 0 ? (
                        materials.map((m, i) => (
                          <tr
                            key={m.id}
                            className="hover:bg-gray-700 transition-colors"
                          >
                            <td className="px-4 py-3 text-gray-400">
                              {i + 1 + ((meta?.current_page || 1) - 1) * 10}
                            </td>
                            <td className="px-4 py-3 font-medium text-white">
                              {m.name}
                            </td>
                            <td className="px-4 py-3">{m.type}</td>
                            <td className="px-4 py-3">{m.unit}</td>
                            <td className="px-4 py-3">{m.supplier || "—"}</td>
                            <td className="px-4 py-3 text-right text-yellow-400 font-semibold">
                              {m.stock}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={7}
                            className="px-4 py-4 text-center text-gray-400"
                          >
                            Không có dữ liệu vật tư.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* 📄 PHÂN TRANG */}
                {meta && (
                  <div className="flex justify-center items-center space-x-2 mt-4">
                    <button
                      disabled={meta.current_page === 1}
                      onClick={() => fetchMaterials(meta.current_page - 1)}
                      className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50 hover:bg-gray-600"
                    >
                      ← Trước
                    </button>

                    {Array.from({ length: meta.last_page || 1 }, (_, i) => (
                      <button
                        key={i}
                        onClick={() => fetchMaterials(i + 1)}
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
                      disabled={meta.current_page === meta.last_page}
                      onClick={() => fetchMaterials(meta.current_page + 1)}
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
