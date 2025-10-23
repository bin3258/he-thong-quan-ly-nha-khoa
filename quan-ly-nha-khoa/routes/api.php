<?php

use Illuminate\Support\Facades\Route;

// 🧩 Import Controllers
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\UsersController;
use App\Http\Controllers\Api\PatientsController;
use App\Http\Controllers\Api\AppointmentsController;
use App\Http\Controllers\Api\ServicesController;
use App\Http\Controllers\Api\PrescriptionsController;
use App\Http\Controllers\Api\MaterialsController;
use App\Http\Controllers\Api\MaterialStockController;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\InvoicesController;
use Illuminate\Support\Facades\Auth;
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
| Mọi route ở đây sẽ tự động có prefix là /api/
| Ví dụ: Route::get('/users') -> http://localhost:8000/api/users
|--------------------------------------------------------------------------
*/

//
// 🔐 AUTHENTICATION
//
Route::prefix('users')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
});

//
// 👤 USERS
//
Route::apiResource('users', UsersController::class);

//
// 🧑‍⚕️ PATIENTS
//
Route::prefix('patients')->group(function () {
    Route::get('/trash', [PatientsController::class, 'trash']);
    Route::put('/restore/{id}', [PatientsController::class, 'restore']);
    Route::delete('/force-delete/{id}', [PatientsController::class, 'forceDelete']);
});
Route::apiResource('patients', PatientsController::class);

//
// 📅 APPOINTMENTS
//
Route::prefix('appointments')->group(function () {
    Route::get('/trash', [AppointmentsController::class, 'trash']);
    Route::put('/restore/{id}', [AppointmentsController::class, 'restore']);
    Route::delete('/force/{id}', [AppointmentsController::class, 'forceDelete']);
});
Route::apiResource('appointments', AppointmentsController::class);

//
// 🧾 SERVICES
//
Route::prefix('services')->group(function () {
    Route::get('/trash', [ServicesController::class, 'trash']);
    Route::put('/restore/{id}', [ServicesController::class, 'restore']);
    Route::delete('/force-delete/{id}', [ServicesController::class, 'forceDelete']);
    Route::get('/all', [ServicesController::class, 'all']);
    Route::get('/type/{type}', [ServicesController::class, 'getByType']);
});
Route::apiResource('services', ServicesController::class);

//
// 💊 PRESCRIPTIONS
//
Route::prefix('prescriptions')->group(function () {
    Route::get('/trash', [PrescriptionsController::class, 'trash']);
    Route::put('/restore/{id}', [PrescriptionsController::class, 'restore']);
    Route::delete('/force-delete/{id}', [PrescriptionsController::class, 'forceDelete']);
    Route::get('/available-materials', [PrescriptionsController::class, 'availableMaterials']);
});
Route::apiResource('prescriptions', PrescriptionsController::class);

//
// 🧱 MATERIALS (Kho vật tư & thuốc)
//
Route::prefix('materials')->group(function () {
    // CRUD
    Route::get('/', [MaterialsController::class, 'index']);
    Route::post('/', [MaterialsController::class, 'store']);
    Route::put('/{id}', [MaterialsController::class, 'update']);
    Route::delete('/{id}', [MaterialsController::class, 'destroy']);
    Route::get('/all', [MaterialsController::class, 'all']);

    // Nhập & Xuất kho
    Route::post('/import', [MaterialStockController::class, 'import']);
    Route::post('/export', [MaterialStockController::class, 'export']);
});

//
// 🔍 SEARCH
//
Route::get('/search', [SearchController::class, 'index']);

//
// 💵 INVOICES (Hóa đơn)
//
Route::prefix('invoices')->group(function () {
    Route::get('/', [InvoicesController::class, 'index']);   // Danh sách hóa đơn
    Route::post('/', [InvoicesController::class, 'store']);  // Tạo mới hóa đơn
    Route::post('/from-export', [InvoicesController::class, 'storeFromExport']); 
    // Tuỳ chọn sau: Route::get('/{id}', [InvoicesController::class, 'show']);
});

//
// 👤 USER PROFILE (hiển thị và cập nhật thông tin người đăng nhập)
//
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user/profile', [UsersController::class, 'profile']);
    Route::put('/user/profile', [UsersController::class, 'updateProfile']);
});
