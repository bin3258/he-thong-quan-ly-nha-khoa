<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;

class UsersController extends Controller
{
    /**
     * 🧩 Danh sách tất cả người dùng (chỉ dành cho admin)
     */
    public function index()
    {
        $users = User::select('id', 'name', 'email', 'created_at')->get();

        return response()->json([
            'message' => 'Danh sách người dùng',
            'data' => $users
        ], 200);
    }

    /**
     * 🧩 Tạo người dùng mới (nếu cần cho admin)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => bcrypt($validated['password']),
        ]);

        return response()->json([
            'message' => 'Tạo người dùng thành công!',
            'user' => $user
        ], 201);
    }

    /**
     * 🧩 Lấy thông tin chi tiết của một người dùng theo ID
     */
    public function show(string $id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json(['message' => 'Không tìm thấy người dùng'], 404);
        }

        return response()->json($user, 200);
    }

    /**
     * 🧩 Cập nhật thông tin người dùng (admin hoặc chủ tài khoản)
     */
    public function update(Request $request, string $id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json(['message' => 'Không tìm thấy người dùng'], 404);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email,' . $id,
            'password' => 'nullable|string|min:6',
        ]);

        if (!empty($validated['password'])) {
            $validated['password'] = bcrypt($validated['password']);
        } else {
            unset($validated['password']);
        }

        $user->update($validated);

        return response()->json([
            'message' => 'Cập nhật thành công!',
            'user' => $user
        ]);
    }

    /**
     * 🧩 Xóa người dùng (chỉ dành cho admin)
     */
    public function destroy(string $id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json(['message' => 'Không tìm thấy người dùng'], 404);
        }

        $user->delete();

        return response()->json(['message' => 'Đã xóa người dùng thành công!']);
    }

    /**
     * 👤 Lấy thông tin user hiện tại (hồ sơ cá nhân)
     */
    public function profile()
    {
        $user = Auth::user();

        if (!$user) {
            return response()->json(['message' => 'Người dùng chưa đăng nhập'], 401);
        }

        return response()->json($user);
    }

    /**
     * ✏️ Cập nhật hồ sơ cá nhân
     */public function updateProfile(Request $request)
        {
            /** @var \App\Models\User $user */
            $user = Auth::user();

            if (!$user) {
                return response()->json(['message' => 'Không tìm thấy người dùng'], 404);
            }

            $validated = $request->validate([
                'name'  => 'required|string|max:255',
                'email' => 'required|email|max:255|unique:users,email,' . $user->id,
                'password' => 'nullable|string|min:6',
            ]);

            if (!empty($validated['password'])) {
                $validated['password'] = bcrypt($validated['password']);
            } else {
                unset($validated['password']);
            }

            $user->update($validated);

            return response()->json([
                'message' => 'Cập nhật hồ sơ thành công!',
                'user' => $user
            ]);
        }

}
