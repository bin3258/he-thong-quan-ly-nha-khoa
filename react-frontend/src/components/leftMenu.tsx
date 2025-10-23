import { Link, useLocation } from "react-router-dom";

export default function LeftMenu() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Tasks", path: "/tasks" },

    {
      name: "Bệnh nhân",
      path: "/patients",
      children: [
        { name: "Danh sách", path: "/patients" },
        { name: "Thêm mới", path: "/patients/create" },
        { name: "Thùng Rác", path: "/patients/delete/1" },
      ],
    },

    {
      name: "Lịch hẹn",
      path: "/appointments",
      children: [
        { name: "Danh sách", path: "/appointments" },
        { name: "Thêm mới", path: "/appointments/create" },
        { name: "Thùng rác", path: "/appointments/delete/1" },
      ],
    },

    // ✅ Thêm menu Khám bệnh
    {
      name: "Dịch Vụ Khám",
      path: "/examinations",
      children: [
        { name: "Danh sách", path: "/examinations" },
        { name: "Thêm mới", path: "/examinations/create" },

        { name: "Thùng rác", path: "/examinations/delete/1" },
      ],
    },

    {
      name: "Đơn thuốc",
      path: "/prescriptions",
      children: [
        { name: "Danh sách", path: "/prescriptions" },
        { name: "Thêm mới", path: "/prescriptions/create" },
        { name: "Thùng rác", path: "/prescriptions/delete/1" },
      ],
    },
    { name: "Quản lý kho vật tư",
       path: "/materials",
       children: [
        { name: "Danh sách", path: "/materials" },
        { name: "Nhập kho", path: "/materials/import" },
        { name: "Xuất kho", path: "/materials/export" },
      ]
    },
 {
  name: "Hóa đơn",
  path: "/invoices",
  children: [
    { name: "Danh sách", path: "/invoices" },
    { name: "Thêm mới", path: "/invoices/create" },
    { name: "Thùng rác", path: "/invoices/delete/1" },
  ],
},
  ];

  return (
    <aside className="z-20 flex-shrink-0 hidden w-64 overflow-y-auto bg-white dark:bg-gray-800 md:block">
      <div className="py-4 text-gray-500 dark:text-gray-400">
        <span className="ml-6 text-lg font-bold text-gray-800 dark:text-gray-200">
          Quản lý Nha Khoa
        </span>
        <ul className="mt-6 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);

            return (
              <li key={item.path} className="relative group px-6 py-3">
                {isActive && (
                  <span
                    className="absolute inset-y-0 left-0 w-1 bg-purple-600 rounded-tr-lg rounded-br-lg"
                    aria-hidden="true"
                  ></span>
                )}

                <Link
                  to={item.path}
                  className={`inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 ${isActive
                      ? "text-gray-800 dark:text-gray-100"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                    }`}
                >
                  <span className="ml-4">{item.name}</span>
                </Link>

                {/* submenu (chỉ hiển thị nếu có children) */}
                {item.children && (
                  <ul className="ml-8 mt-2 space-y-1 hidden group-hover:block">
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <Link
                          to={child.path}
                          className={`block text-sm px-2 py-1 rounded transition-colors duration-150 ${location.pathname === child.path
                              ? "text-purple-600 font-semibold"
                              : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                            }`}
                        >
                          {child.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
