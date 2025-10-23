import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../../components/hearder";
import LeftMenu from "../../components/leftMenu";

export default function SearchResult() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const keyword = params.get("keyword") || "";
  const date = params.get("date") || "";

  const [data, setData] = useState<any[]>([]);
  const [mode, setMode] = useState("");

  // 🧩 Gọi API tìm kiếm
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/search", {
          params: { keyword, date },
        });
        setData(res.data.prescriptions || []);
        setMode(res.data.mode || "");
      } catch (error) {
        console.error("❌ Fetch error:", error);
      }
    };
    fetchData();
  }, [keyword, date]);

  // 🎨 Highlight phần khớp từ khóa
  const highlight = (text: string, key: string) => {
    if (!key || !text) return text || "";
    const safeKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${safeKey})`, "gi");
    return text.replace(
      regex,
      `<span class='text-yellow-400 font-semibold bg-yellow-500/20 rounded px-1'>$1</span>`
    );
  };

  // 🧭 Khi click vào hàng -> điều hướng đến trang tương ứng
  const handleRowClick = (item: any) => {
    if (mode === "patient") navigate("/patients");
    else if (mode === "service") navigate("/examinations");
    else if (mode === "date") navigate("/appointments");
    else if (mode === "medicine") navigate("/prescriptions");
  };

  return (
    <div className="flex min-h-screen bg-gray-900 text-gray-100">
      <LeftMenu />
      <div className="flex-1">
        <Header />
        <div className="p-6">
          {/* 🟣 Tiêu đề */}
          <h2 className="text-xl font-semibold mb-4 text-purple-400">
            {mode === "patient" && (
              <>
                🧍 Kết quả theo bệnh nhân / SĐT:{" "}
                <span className="text-purple-300">{keyword}</span>
              </>
            )}
            {mode === "medicine" && (
              <>
                💊 Kết quả theo tên thuốc:{" "}
                <span className="text-purple-300">{keyword}</span>
              </>
            )}
            {mode === "date" && (
              <>
                📅 Kết quả theo ngày cấp thuốc:{" "}
                <span className="text-purple-300">{date}</span>
              </>
            )}
            {mode === "service" && (
              <>
                💼 Kết quả theo dịch vụ:{" "}
                <span className="text-purple-300">{keyword}</span>
              </>
            )}
            {!mode && <>🔍 Nhập từ khóa hoặc ngày để tìm kiếm.</>}
          </h2>

          {/* 📋 Bảng kết quả */}
          {data.length > 0 ? (
            <table className="w-full text-sm bg-gray-800 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-700 text-gray-100">
                  <th className="p-2 text-left">#</th>
                  <th className="p-2 text-left">Bệnh nhân</th>
                  <th className="p-2 text-left">SĐT</th>
                  <th className="p-2 text-left">Dịch vụ</th>
                  <th className="p-2 text-left">Ngày cấp</th>
                  <th className="p-2 text-left">Tên thuốc</th>
                  <th className="p-2 text-left">Liều lượng</th>
                  <th className="p-2 text-left">Cách sử dụng</th>
                </tr>
              </thead>
              <tbody>
                {data.map((p, i) => (
                  <tr
                    key={p.id}
                    onClick={() => handleRowClick(p)}
                    className="border-t border-gray-700 hover:bg-gray-700 transition cursor-pointer"
                    title="Nhấn để mở chi tiết liên quan"
                  >
                    <td className="p-2">{i + 1}</td>

                    {/* Bệnh nhân */}
                    <td
                      className="p-2"
                      dangerouslySetInnerHTML={{
                        __html:
                          mode === "patient"
                            ? highlight(p.patient?.name || "", keyword)
                            : p.patient?.name || "",
                      }}
                    ></td>

                    {/* SĐT */}
                    <td
                      className="p-2"
                      dangerouslySetInnerHTML={{
                        __html:
                          mode === "patient"
                            ? highlight(p.patient?.phone || "", keyword)
                            : p.patient?.phone || "",
                      }}
                    ></td>

                    {/* Dịch vụ */}
                    <td
                      className="p-2"
                      dangerouslySetInnerHTML={{
                        __html:
                          mode === "service"
                            ? highlight(p.service?.name || "", keyword)
                            : p.service?.name || "",
                      }}
                    ></td>

                    {/* Ngày cấp */}
                    <td
                      className={`p-2 ${
                        mode === "date"
                          ? "text-yellow-400 font-semibold"
                          : "text-gray-300"
                      }`}
                      dangerouslySetInnerHTML={{
                        __html:
                          mode === "date"
                            ? highlight(p.created_at?.slice(0, 10) || "", date)
                            : p.created_at?.slice(0, 10) || "",
                      }}
                    ></td>

                    {/* ✅ Tên thuốc (nhiều dòng, có highlight) */}
                    <td className="p-2">
                      {p.medicines?.length
                        ? p.medicines.map((m: any, idx: number) => (
                            <div
                              key={idx}
                              dangerouslySetInnerHTML={{
                                __html:
                                  mode === "medicine"
                                    ? highlight(m.material?.name || "", keyword)
                                    : m.material?.name || "",
                              }}
                            ></div>
                          ))
                        : ""}
                    </td>

                    {/* ✅ Liều lượng (nhiều dòng, có highlight) */}
                    <td className="p-2">
                      {p.medicines?.length
                        ? p.medicines.map((m: any, idx: number) => (
                            <div
                              key={idx}
                              dangerouslySetInnerHTML={{
                                __html:
                                  mode === "medicine"
                                    ? highlight(m.dosage || "", keyword)
                                    : m.dosage || "",
                              }}
                            ></div>
                          ))
                        : ""}
                    </td>

                    {/* ✅ Cách sử dụng (nhiều dòng, có highlight) */}
                    <td className="p-2">
                      {p.medicines?.length
                        ? p.medicines.map((m: any, idx: number) => (
                            <div
                              key={idx}
                              dangerouslySetInnerHTML={{
                                __html:
                                  mode === "medicine"
                                    ? highlight(m.usage || "", keyword)
                                    : m.usage || "",
                              }}
                            ></div>
                          ))
                        : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center text-gray-400 mt-10">
              Không tìm thấy kết quả phù hợp.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
