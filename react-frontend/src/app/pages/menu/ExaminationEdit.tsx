import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ServiceService } from "../../../services/service-service";
import type { Service } from "../../../entities/service";

export default function ExaminationEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState<Service | null>(null);
  const [loading, setLoading] = useState(false);

  // 🚀 Load dữ liệu dịch vụ theo ID
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await ServiceService.getById(Number(id));
        setForm(res.data);
      } catch (err) {
        console.error("❌ Lỗi load dịch vụ:", err);
        alert("Không tìm thấy dịch vụ!");
        navigate("/examinations");
      }
    };
    fetchData();
  }, [id, navigate]);

  // ✏️ Xử lý nhập liệu (input, textarea, select)
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    if (!form) return;
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 📤 Gửi form cập nhật
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;

    try {
      setLoading(true);
      await ServiceService.update(Number(id), {
        name: form.name,
        description: form.description,
        type: form.type, // 👈 gửi thêm loại dịch vụ
      });
      alert("✅ Cập nhật dịch vụ thành công!");
      navigate("/examinations");
    } catch (err) {
      console.error("❌ Lỗi khi cập nhật:", err);
      alert("Không thể cập nhật dịch vụ!");
    } finally {
      setLoading(false);
    }
  };

  if (!form) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        <LeftMenu />
        <div className="flex flex-col flex-1 w-full">
          <Header />
          <main className="h-full flex items-center justify-center text-gray-200">
            Đang tải dữ liệu...
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />
        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            <h2 className="my-6 text-2xl font-semibold text-gray-200">
              Chỉnh sửa dịch vụ nha khoa / tái khám
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 max-w-2xl bg-gray-800 p-6 rounded-lg shadow-md"
            >
              {/* 📋 Tên dịch vụ */}
              <div>
                <label className="block mb-2 text-gray-300 font-medium">
                  Tên dịch vụ
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  required
                />
              </div>

              {/* 📝 Mô tả */}
              <div>
                <label className="block mb-2 text-gray-300 font-medium">
                  Mô tả
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  rows={4}
                  required
                />
              </div>

              {/* 🏷️ Loại dịch vụ */}
              <div>
                <label className="block mb-2 text-gray-300 font-medium">
                  Loại dịch vụ
                </label>
                <select
                  name="type"
                  value={form.type || "Nha khoa"}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                >
                  <option value="Nha khoa">Dịch vụ nha khoa</option>
                  <option value="Tái khám">Dịch vụ tái khám</option>
                </select>
              </div>

              {/* ⚙️ Nút hành động */}
              <div className="space-x-3 mt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg font-medium transition disabled:opacity-50"
                >
                  {loading ? "Đang cập nhật..." : "💾 Cập nhật"}
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/examinations")}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded-lg font-medium transition"
                >
                  🔙 Quay lại
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
