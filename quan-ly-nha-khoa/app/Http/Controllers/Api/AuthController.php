<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Support\Carbon;
use App\Models\User;

class AuthController extends Controller
{
    /**
     * 🧩 Đăng ký tài khoản mới
     */
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6|confirmed',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        return response()->json([
            'message' => 'Đăng ký tài khoản thành công!',
            'user' => $user,
        ], 201);
    }

    /**
     * 🔐 Đăng nhập và tạo token
     */
    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email|max:255',
            'password' => 'required|min:6',
        ]);

        // 🔎 Tìm user theo email
        $user = User::where('email', $validated['email'])->first();

        if (!$user) {
            return response()->json(['message' => 'Tài khoản không tồn tại'], 401);
        }

        // 🔑 Kiểm tra mật khẩu
        if (!Hash::check($validated['password'], $user->password)) {
            return response()->json(['message' => 'Mật khẩu không chính xác'], 401);
        }

        // ✅ Tạo token mới (Sanctum)
        $token = $user->createToken('app-token')->plainTextToken;

        return response()->json([
            'message' => 'Đăng nhập thành công!',
            'user' => $user,
            'token' => $token,
        ], 200);
    }

    /**
     * 🔄 Quên mật khẩu (gửi mail reset)
     */
    public function forgotPassword(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email|max:255',
        ]);

        $email = $validated['email'];
        $token = Str::random(60);

        // Xóa token cũ (nếu có)
        DB::table('password_reset_tokens')->where('email', $email)->delete();

        // Lưu token mới
        DB::table('password_reset_tokens')->insert([
            'email' => $email,
            'token' => $token,
            'created_at' => Carbon::now(),
        ]);

        // Gửi email
        try {
            Mail::send('email.forgotPassword', [
                'token' => $token,
                'email' => $email,
            ], function ($message) use ($email) {
                $message->to($email);
                $message->subject('Đặt lại mật khẩu');
            });

            return response()->json([
                'message' => 'Đã gửi email đặt lại mật khẩu thành công!',
            ], 200);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => 'Không thể gửi email: ' . $th->getMessage(),
            ], 500);
        }
    }

    /**
     * 🚪 Đăng xuất (Xoá token hiện tại)
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Đăng xuất thành công!',
        ]);
    }
}
