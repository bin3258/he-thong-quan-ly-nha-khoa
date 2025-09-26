<?php 
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PatientsController;
use App\Http\Controllers\Api\UsersController;

// Auth
Route::post("users/register", [AuthController::class, 'register']);
Route::post("users/login", [AuthController::class, 'login']);
Route::post("users/forgot-password", [AuthController::class, 'forgotPassword']);

// 📌 Thùng rác phải đặt trước apiResource
Route::get("patients/trash", [PatientsController::class, 'trash']);
Route::put("patients/restore/{id}", [PatientsController::class, 'restore']);
Route::delete("patients/force-delete/{id}", [PatientsController::class, 'forceDelete']);

// 📌 Sau đó phải khai báo apiResource
Route::apiResource("patients", PatientsController::class);

Route::apiResource("users", UsersController::class);
