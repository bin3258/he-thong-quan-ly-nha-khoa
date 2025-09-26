import { useParams, Link } from "react-router-dom";
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";

export default function PatientDetail() {
  const { id } = useParams();

  // 🚀 Giả lập dữ liệu
  const patient = {
    id,
    name: "Nguyễn Văn A",
    phone: "0901112222",
    email: "a@example.com",
    diagnosis: "Khám răng",
    status: "Đang điều trị",
    avatar: "https://i.pravatar.cc/150?img=1", // demo avatar
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />

      <div className="flex flex-col flex-1 w-full">
        <Header />

        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            <h2 className="my-6 text-2xl font-semibold text-gray-700 dark:text-gray-200">
              Chi tiết bệnh nhân
            </h2>

            {/* Profile Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 flex flex-col md:flex-row items-center md:items-start gap-8">
              
              {/* Avatar */}
              <div className="flex-shrink-0">
                <img
                  src={patient.avatar}
                  alt={patient.name}
                  className="w-32 h-32 rounded-full border-4 border-purple-500 shadow-md"
                />
              </div>

              {/* Info */}
              <div className="flex-1 space-y-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                  {patient.name}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                  <p className="text-gray-700 dark:text-gray-300">
                    <span className="font-semibold">📌 ID:</span> {patient.id}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    <span className="font-semibold">📞 Số điện thoại:</span> {patient.phone}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    <span className="font-semibold">📧 Email:</span> {patient.email}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    <span className="font-semibold">🩺 Khám bệnh:</span> {patient.diagnosis}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 md:col-span-2">
                    <span className="font-semibold">⚡ Tình trạng:</span>{" "}
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        patient.status === "Đang điều trị"
                          ? "bg-yellow-500 text-white"
                          : "bg-green-500 text-white"
                      }`}
                    >
                      {patient.status}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Back Button */}
            <div className="mt-6">
              <Link
                to="/patients"
                className="px-4 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
              >
                ← Quay lại danh sách
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
