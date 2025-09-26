import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { PatientService } from "../../../services/patient-service";
import type { Patient, PatientStatus } from "../../../entities/patient";

export default function PatientEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState<Patient>({
    id: 0,
    name: "",
    phone: "",
    email: "",
    status: "Đang điều trị" as PatientStatus,
  });

  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [loading, setLoading] = useState(true);

  // ✅ Lấy dữ liệu bệnh nhân theo id khi load trang
  useEffect(() => {
    if (id) {
      PatientService.getById(Number(id))
        .then((res) => {
          setForm(res.data);
        })
        .catch((err) => {
          console.error("Không lấy được bệnh nhân:", err);
          alert("Không thể tải thông tin bệnh nhân!");
          navigate("/patients");
        })
        .finally(() => setLoading(false));
    }
  }, [id, navigate]);

  // ✅ Cập nhật state form khi nhập
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  // ✅ Gửi dữ liệu cập nhật
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 🔎 Validate cơ bản
    const newErrors: { [k: string]: string } = {};
    if (!form.name.trim()) newErrors.name = "Họ tên không được để trống";
    if (!form.phone.trim()) newErrors.phone = "Số điện thoại không được để trống";
    if (!form.email.trim()) newErrors.email = "Email không được để trống";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await PatientService.update(Number(id), form);
      alert("✅ Cập nhật thành công!");
      navigate("/patients");
    } catch (err) {
      console.error("Lỗi khi cập nhật bệnh nhân:", err);
      alert("❌ Không thể cập nhật bệnh nhân!");
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-900 text-white">
        ⏳ Đang tải dữ liệu...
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
              ✏️ Sửa bệnh nhân
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 bg-gray-800 p-6 rounded-lg shadow-md"
            >
              {/* Họ tên */}
              <div>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Họ tên"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.name && (
                  <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* Điện thoại */}
              <div>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Điện thoại"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.phone && (
                  <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              {/* Tình trạng */}
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
              >
                <option value="Đang điều trị">Đang điều trị</option>
                <option value="Hoàn thành">Hoàn thành</option>
              </select>

              <div className="space-x-2">
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                >
                  💾 Cập nhật
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/patients")}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
                >
                  ⬅️ Quay lại
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
