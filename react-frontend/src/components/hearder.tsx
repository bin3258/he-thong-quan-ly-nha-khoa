import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const dropdownRef = useRef<HTMLUListElement | null>(null);

  // 🔍 Tìm kiếm
  const handleSearch = () => {
    if (!keyword && !date) return;
    navigate(`/search?keyword=${keyword}&date=${date}`);
  };

  // 🚪 Đăng xuất
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/user/login", { replace: true });
  };

  // ✋ Đóng menu khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="z-10 py-4 bg-white shadow-md dark:bg-gray-800">
      <div className="container flex items-center justify-between h-full px-6 mx-auto text-purple-600 dark:text-purple-300">
        {/* 🔍 Thanh tìm kiếm */}
        <div className="flex items-center flex-1 gap-2 lg:mr-10">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-2 py-1 text-sm rounded-md bg-gray-100 dark:bg-gray-700 dark:text-gray-200 focus:outline-none"
          />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Nhập tên bệnh nhân / SĐT / thuốc..."
            className="w-72 px-3 py-1 text-sm rounded-md bg-gray-100 dark:bg-gray-700 dark:text-gray-200 focus:outline-none"
          />
          <button
            onClick={handleSearch}
            className="px-3 py-1 text-sm text-white bg-purple-600 rounded-md hover:bg-purple-700"
          >
            Tìm kiếm
          </button>
        </div>

        {/* 👤 Hồ sơ người dùng */}
        <ul className="flex items-center flex-shrink-0 space-x-6">
          <li className="relative">
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="align-middle rounded-full focus:outline-none"
            >
              <img
                className="object-cover w-8 h-8 rounded-full"
                src="https://i.pravatar.cc/150?img=8"
                alt="User avatar"
              />
            </button>

            {isOpen && (
              <ul
                ref={dropdownRef}
                className="absolute right-0 w-56 p-2 mt-2 space-y-2 text-gray-600 bg-white border border-gray-100 rounded-md shadow-md dark:border-gray-700 dark:text-gray-300 dark:bg-gray-700"
              >
                <li>
                  <Link
                    to="/profile"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center w-full px-2 py-1 text-sm font-semibold rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    Hồ sơ cá nhân
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center w-full px-2 py-1 text-sm font-semibold rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    Đăng xuất
                  </button>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
}
