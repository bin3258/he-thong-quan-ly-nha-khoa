import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Profile() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(true);

  // 🧩 Lấy token từ localStorage
  const token = localStorage.getItem("token");

  // 🧩 Lấy thông tin user khi vào trang
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFormData({
          name: response.data.name,
          email: response.data.email,
          password: "",
        });
      } catch (error) {
        console.error("Lỗi khi tải thông tin người dùng:", error);
        alert("Không thể tải thông tin người dùng!");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token]);

  // 🧩 Cập nhật state khi người dùng nhập
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🧩 Gửi cập nhật hồ sơ
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.put("http://localhost:8000/api/user/profile", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert(response.data.message || "Cập nhật thông tin thành công!");
    } catch (error) {
      console.error("Lỗi cập nhật:", error);
      alert("Cập nhật thất bại!");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-white bg-gray-900">
        Đang tải thông tin...
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />
        <main className="h-full pb-16 overflow-y-auto">
          <div className="container px-6 mx-auto">
            <h2 className="my-6 text-2xl font-semibold text-gray-700 dark:text-gray-200">
              Thông tin người dùng
            </h2>

            <form
              onSubmit={handleSubmit}
              className="max-w-lg mx-auto bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md"
            >
              <div className="space-y-4">
                {/* Họ tên */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">
                    Họ tên
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
                </div>

                {/* Password (tùy chọn) */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">
                    Mật khẩu mới (nếu muốn thay đổi)
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Tối thiểu 6 ký tự"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
              >
                Lưu thay đổi
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
