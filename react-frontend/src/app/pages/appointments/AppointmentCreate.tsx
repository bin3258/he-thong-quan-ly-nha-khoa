import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function AppointmentCreate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ patientId: "", date: "", time: "", reason: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Tạo lịch khám:", form);
    navigate("/appointments");
  };

  return (
     <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        <LeftMenu />
        <div className="flex flex-col flex-1 w-full">
          <Header />
          <main className="h-full pb-16 overflow-y-auto">
            <div className="container grid px-6 mx-auto">
              <h2 className="my-6 text-2xl font-semibold text-gray-700 dark:text-gray-200">Thêm lịch khám</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="patientId"
                placeholder="Mã bệnh nhân"
                value={form.patientId}
                onChange={handleChange}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
              />
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
              />
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
              />
              <input
                name="reason"
                placeholder="Khám bệnh gì"
                value={form.reason}
                onChange={handleChange}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
              />
              <div className="space-x-2">
                <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded">
                  Lưu
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/appointments")}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
                >
                  Hủy
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
