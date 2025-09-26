import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useNavigate, useParams } from "react-router-dom";

export default function AppointmentDelete() {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleDelete = () => {
    console.log("Xóa lịch ID:", id);
    navigate("/appointments");
  };

  return (
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
         <LeftMenu />
         <div className="flex flex-col flex-1 w-full">
           <Header />
           <main className="h-full pb-16 overflow-y-auto">
             <div className="container grid px-6 mx-auto">
               <h2 className="my-6 text-2xl font-semibold text-gray-700 dark:text-gray-200">Xóa lịch khám</h2>
            <p  className="text-white">Bạn có chắc muốn xóa lịch khám ID: {id}?</p>
            <div className="space-x-2 mt-4">
              <button
                onClick={() => navigate("/appointments")}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
              >
                Quay lại
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
              >
                Xóa
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
