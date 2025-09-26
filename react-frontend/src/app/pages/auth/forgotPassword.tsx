import { useState } from "react";
import { AxiosError } from "axios";
import { AuthService } from "../../../services/auth-service";
import SingIn from "../../../../public/img/SingIn.png";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
export default function ForgotPassword() {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [formData, setFormData] = useState({
        email: "",

    });

    const [errors, setErrors] = useState({
        email: "",

    });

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
            await AuthService.forgotPassword(formData);
        
        } catch (error) {
            if (error instanceof AxiosError) {
                if (error.response?.status === 422) {
                    const dataErrors = error.response.data.errors;
                    setErrors({
                        email: dataErrors.email ? dataErrors.email[0] : "",
                    });
                } else if (error.response?.status === 401) {
                    setMessage(error.response.data.message);
                } else {
                    console.log(error);
                }
            }
        }
    };
    return (
        <div className="flex items-center min-h-screen p-6 bg-gray-50">
            <div className="flex-1 h-full max-w-4xl mx-auto overflow-hidden bg-white rounded-lg shadow-xl">
                <div className="flex flex-col overflow-y-auto md:flex-row">
                    {/* Left Image */}
                    <div className="h-32 md:h-auto md:w-1/2">
                        <img
                            aria-hidden="true"
                            className="object-cover w-full h-full"
                            src={SingIn}
                            alt="Office"
                        />
                    </div>

                    {/* Right Form */}
                    <div className="flex items-center justify-center p-6 sm:p-12 md:w-1/2">
                        <div className="w-full">
                            <h1 className="mb-4 text-xl font-semibold text-gray-700">
                                Forgot password
                            </h1>
                            <label className="block text-sm">
                                <span className="text-gray-700">Email</span>
                                <input
                                    type="email"
                                    className="mt-1 w-full px-4 py-2 border rounded-lg 
                             focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                    placeholder="Nhập email của bạn"
                                    name="email"
                                    onChange={handlechange}
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                                )}
                                {message && (
                                    <p className="text-red-500 text-sm mt-1">{message}</p>
                                )}
                            </label>

                            <button
                                className="cursor-pointer block w-full px-4 py-2 mt-4 text-sm font-medium 
                           leading-5 text-center text-white transition-colors duration-150 
                           bg-purple-600 border border-transparent rounded-lg 
                           active:bg-purple-600 hover:bg-purple-700 focus:outline-none 
                           focus:shadow-outline-purple"
                           onClick={handleSubmit}
                            >
                                Recover password
                            </button>

                            <p className="mt-4 text-sm text-center text-gray-600">
                                <Link to="/user/login" className="text-purple-600 hover:underline">
                                    Back to Login
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}