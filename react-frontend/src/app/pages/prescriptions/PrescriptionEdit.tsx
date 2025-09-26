import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function PrescriptionEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    // 🚀 giả lập dữ liệu ban đầu
    const [formData, setFormData] = useState({
        patientId: "1",
        disease: "Sâu răng",
        date: "2025-09-24",
        dosage: "2 viên/ngày",
        usage: "Uống sau ăn",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Cập nhật đơn thuốc:", id, formData);
        navigate("/prescriptions");
    };

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
            <LeftMenu />
            <div className="flex flex-col flex-1 w-full">
                <Header />
                <main className="h-full pb-16 overflow-y-auto">
                    <div className="container grid px-6 mx-auto">
                        <h2 className="my-6 text-2xl font-semibold text-gray-200">
                            Sửa đơn thuốc {id}
                        </h2>
                        <form
                            onSubmit={handleSubmit}
                            className="bg-gray-800 p-10 rounded-xl shadow-lg space-y-6 w-full max-w-3xl mx-auto"
                        >
                            <input
                                type="text"
                                name="patientId"
                                placeholder="ID Bệnh nhân"
                                value={formData.patientId}
                                onChange={handleChange}
                                className="w-full px-5 py-3 text-lg border border-white text-white placeholder-gray-400 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 focus:outline-none"
                            />
                            <input
                                type="text"
                                name="disease"
                                placeholder="Loại bệnh"
                                value={formData.disease}
                                onChange={handleChange}
                                className="w-full px-5 py-3 text-lg border border-white text-white placeholder-gray-400 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 focus:outline-none"
                            />
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="w-full px-5 py-3 text-lg border border-white text-white rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 focus:outline-none"
                            />
                            <input
                                type="text"
                                name="dosage"
                                placeholder="Liều lượng"
                                value={formData.dosage}
                                onChange={handleChange}
                                className="w-full px-5 py-3 text-lg border border-white text-white placeholder-gray-400 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 focus:outline-none"
                            />
                            <input
                                type="text"
                                name="usage"
                                placeholder="Cách sử dụng"
                                value={formData.usage}
                                onChange={handleChange}
                                className="w-full px-5 py-3 text-lg border border-white text-white placeholder-gray-400 rounded-lg bg-transparent focus:ring-2 focus:ring-purple-500 focus:outline-none"
                            />

                            <button
                                type="submit"
                                className="px-8 py-3 text-lg bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
                            >
                                Lưu
                            </button>
                        </form>

                    </div>
                </main>
            </div>
        </div>
    );
}
