import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

export default function ExaminationEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "Nha khoa tổng quát",
    description: "Khám, chẩn đoán và điều trị bệnh lý răng miệng cơ bản.",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Sửa bệnh ID:", id, form);
    navigate("/examinations");
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
         <LeftMenu />
         <div className="flex flex-col flex-1 w-full">
           <Header />
           <main className="h-full pb-16 overflow-y-auto">
             <div className="container grid px-6 mx-auto">
               <h2 className="my-6 text-2xl font-semibold text-gray-700 dark:text-gray-200">Sửa bệnh</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
              />
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
              />
              <div className="space-x-2">
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                >
                  Cập nhật
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/examinations")}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
                >
                  Quay lại
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
