import SingIn from "../../../../public/img/SingIn.png";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { AuthService } from "../../../services/auth-service";
import { useNavigate, useLocation, Link } from "react-router-dom";

export default function LoginUser() {
  const navigate = useNavigate();
  const location = useLocation();
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });
  const [showAlert, setShowAlert] = useState(false);

  // ✅ Hiển thị thông báo từ trang đăng ký
  useEffect(() => {
    if (location.state?.successMessage) {
      setMessage(location.state.successMessage);
      setShowAlert(true);

      // ⏳ Tự động ẩn sau 3 giây
      const timer = setTimeout(() => {
        setShowAlert(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [location.state]);

  const handlechange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    try {
      const respon = await AuthService.login(formData);
      localStorage.setItem("token", respon.data.token);
      localStorage.setItem("user", JSON.stringify(respon.data.user));
      navigate("/tasks");
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.status == 422) {
          const dataErrors = error.response.data.errors;
          setErrors({
            email: dataErrors.email ? dataErrors.email[0] : "",
            password: dataErrors.password ? dataErrors.password[0] : "",
          });
        } else if (error.response?.status == 401) {
          setMessage(error.response.data.message);
          setShowAlert(true);
        }
      } else {
        console.log(error);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden flex max-w-4xl w-full relative">
        {/* 🟢 Alert hiển thị với animation */}
        {showAlert && (
          <div className="absolute top-4 right-4 transform transition-all duration-500 ease-in-out translate-y-0 opacity-100 animate-slide-down">
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-lg shadow">
              {message}
            </div>
          </div>
        )}

        <div className="hidden md:block md:w-1/2">
          <img
            src={SingIn}
            alt="Login"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full lg:w-1/2 p-8 md:p-12">
          <h2 className="text-2xl font-semibold mb-6">Login</h2>

          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Hãy nhập email"
                className="mt-1 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                required
                name="email"
                onChange={handlechange}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="********"
                className="mt-1 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                required
                name="password"
                onChange={handlechange}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="cursor-pointer w-full bg-red-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
              onClick={handleSubmit}
            >
              Login
            </button>
          </form>

          <div className="mt-6 border-t pt-4 text-sm text-gray-600">
            <Link
              to="/user/register"
              className="text-purple-600 font-medium hover:underline"
            >
              Create account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
