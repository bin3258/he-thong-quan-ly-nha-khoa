import type LoginUser from "../app/pages/auth/login";
import apiClient from "../constants/api";
import type { LoginData, RegisterData,ForgotPasswordData  } from "../entities/auth";
import { AUTH_API_LOGIN, AUTH_API_REGISTER } from "../constants/router";
import { AUTH } from "../constants/api-endpoint";
export const AuthService = {
    register(data: RegisterData) {
        return apiClient.post(AUTH.REGISTER , data);
    },
    login(data:LoginData) {
        return apiClient.post(AUTH.LOGIN, data);
    },
    forgotPassword(data:ForgotPasswordData) {
        return apiClient.post(AUTH.FORGOT_PASSWORD, data);
    }
}