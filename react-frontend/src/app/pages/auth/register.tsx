import register from "../../../../public/img/register.jpg";
import { useState } from "react";
import { AxiosError } from "axios";
import { AuthService } from "../../../services/auth-service";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [isLoading, setIsLoading] = useState(false); // ⏳ Hiển thị spinner
  const [success, setSuccess] = useState(false); // ✅ Hiển thị thông báo thành công

  const handlechange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setSuccess(false);

    try {
      const respon = await AuthService.register(formData);
      console.log("✅ User registered successfully:", respon);

      // ✅ Hiển thị thông báo thành công ngay
      setSuccess(true);

      // ⏳ Sau 2 giây → chuyển sang login
      setTimeout(() => {
        navigate("/user/login", {
          state: { successMessage: "Đăng ký tài khoản thành công 🎉" },
        });
      }, 2000);
    } catch (error) {
      if (error instanceof AxiosError && error.response?.status === 422) {
        const dataErrors = error.response.data.errors;
        setErrors({
          name: dataErrors.name ? dataErrors.name[0] : "",
          email: dataErrors.email ? dataErrors.email[0] : "",
          password: dataErrors.password ? dataErrors.password[0] : "",
          password_confirmation: dataErrors.password_confirmation
            ? dataErrors.password_confirmation[0]
            : "",
        });
      } else {
        console.error(error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 relative">
      {/* 🟢 Thông báo đăng ký thành công */}
      {success && (
        <div className="absolute top-5 right-5 animate-slide-down">
          <div className="bg-green-100 border border-green-500 text-green-700 px-6 py-3 rounded-lg shadow-md">
            🎉 Đăng ký tài khoản thành công!
          </div>
        </div>
      )}

      <div className="bg-white shadow-lg rounded-2xl overflow-hidden flex max-w-4xl w-full">
        {/* Left Image */}
        <div className="hidden md:block md:w-1/2">
          <img
            src={register}
            alt="Register"
            className="object-cover w-full h-full"
          />
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-bold mb-6 text-red-600">Create account</h2>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                placeholder="Tên tài khoản"
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                name="name"
                onChange={handlechange}
              />
              {errors.name && <p className="text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                placeholder="ABC@gmail.com"
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                name="email"
                onChange={handlechange}
              />
              {errors.email && <p className="text-red-500">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                placeholder="********"
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                name="password"
                onChange={handlechange}
              />
              {errors.password && <p className="text-red-500">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Confirm password
              </label>
              <input
                type="password"
                placeholder="********"
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                name="password_confirmation"
                onChange={handlechange}
              />
              {errors.password_confirmation && (
                <p className="text-red-500">{errors.password_confirmation}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-purple-700 transition flex justify-center items-center"
              onClick={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  ></path>
                </svg>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/user/login"
              className="text-red-600 font-medium hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
