import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ServiceService } from "../../../services/service-service";

export default function ExaminationCreate() {
  const navigate = useNavigate();

  // 🧩 Form dữ liệu
  const [form, setForm] = useState({
    name: "",
    description: "",
    type: "Nha khoa", // Giá trị mặc định
  });

  const [loading, setLoading] = useState(false);

  // 🖋️ Xử lý nhập liệu
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 📤 Gửi form tạo mới
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await ServiceService.create(form);
      alert("✅ Thêm dịch vụ thành công!");
      navigate("/examinations");
    } catch (err) {
      console.error("❌ Lỗi khi thêm dịch vụ:", err);
      alert("Không thể thêm dịch vụ!");
    } finally {
      setLoading(false);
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
              Thêm dịch vụ nha khoa / tái khám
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
                  placeholder="Nhập tên dịch vụ (VD: Niềng răng, Vệ sinh răng...)"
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
                  placeholder="Nhập mô tả chi tiết..."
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
                  value={form.type}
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
                  {loading ? "Đang lưu..." : "💾 Lưu"}
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/examinations")}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded-lg font-medium transition"
                >
                  ❌ Hủy
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
