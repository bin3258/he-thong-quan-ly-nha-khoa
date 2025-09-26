import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useParams, useNavigate } from "react-router-dom";

export default function PrescriptionDelete() {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleDelete = () => {
    console.log("Đã xóa đơn thuốc:", id);
    navigate("/prescriptions");
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />
        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            <h2 className="my-6 text-2xl font-semibold text-red-600">
              Xóa đơn thuốc #{id}
            </h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md space-y-4">
              <p className="text-gray-700 dark:text-gray-300">Bạn có chắc muốn xóa đơn thuốc này không?</p>
              <div className="flex space-x-4">
                <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">Xóa</button>
                <button onClick={() => navigate("/prescriptions")} className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">Hủy</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
