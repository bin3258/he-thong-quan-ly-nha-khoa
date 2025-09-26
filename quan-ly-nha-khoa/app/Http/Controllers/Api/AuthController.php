<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\Mail;

class AuthController extends Controller
{
   

    /**
     * Store a newly created resource in storage.
     */
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);
        return response()->json([
            'message' => 'User registered successfully', 
            'user' => $user
        ]);
    }


    /**
     * Update the specified resource in storage.
     */
    public function login(Request $request)
    {
            $request->validate([
            'email' => 'required|email|max:255',
            'password'=> 'required|min:8',
        ]);

        $user = User::where('email', $request->email)->first();
        if (!$user) {
            return response()->json(['message' => 'Tài Khoản Không Tồn Tại'], 401);
        }
       
        $token = $user->createToken('app-tasks')->plainTextToken;
            return response()->json([
            'message' => 'Đăng Nhập Thành Công',
            'user' => $user, // hoặc $user->toArray()
            'token' => $token
        ],200); 

    }

    public function forgotPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email|max:255',
        ]);

        try{
        $email = $request->email;
            $token = Str::random(60);
            DB::table('password_reset_tokens')->insert([
                'email' => $email,
                'token' => $token,
                'created_at' => Carbon::now(),
            
            ]);

            Mail::send('email.forgotPassword',[
                'token' => $token,
                'email' => $email
            ],function ($message) use ($email) {
                $message->to($email);
                $message->subject('Reset Password ');
            });
        }catch(\Throwable $th){
            return response()->json([
            'message' => $th->getMessage(),
        ],422); 
        }
        return response()->json([
            'message' => 'Resset Password Thành Công',
        ],200); 
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
