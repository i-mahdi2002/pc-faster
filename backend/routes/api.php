<?php
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\Admin\CategoryController;
use App\Http\Controllers\Api\V1\Admin\PreferenceController;
use App\Http\Controllers\Api\V1\Admin\ProductController;
use Illuminate\Support\Facades\Route;
Route::prefix('v1')->group(function(){
    Route::prefix('auth')->middleware('throttle:5,1')->group(function(){Route::post('/login',[AuthController::class,'login']);});
    Route::middleware('auth:sanctum')->prefix('auth')->group(function(){Route::get('/me',[AuthController::class,'me']);Route::post('/logout',[AuthController::class,'logout']);});
    Route::middleware(['auth:sanctum'])->prefix('admin')->group(function(){
        Route::get('/categories',[CategoryController::class,'index'])->middleware('permission:categories.view');
        Route::post('/categories',[CategoryController::class,'store'])->middleware('permission:categories.create');
        Route::put('/categories/{category}',[CategoryController::class,'update'])->middleware('permission:categories.update');
        Route::delete('/categories/{category}',[CategoryController::class,'destroy'])->middleware('permission:categories.delete');
        Route::get('/products',[ProductController::class,'index'])->middleware('permission:products.view');
        Route::post('/products',[ProductController::class,'store'])->middleware('permission:products.create');
        Route::put('/products/{product}',[ProductController::class,'update'])->middleware('permission:products.update');
        Route::delete('/products/{product}',[ProductController::class,'destroy'])->middleware('permission:products.delete');
        Route::get('/preferences',[PreferenceController::class,'show'])->middleware('permission:settings.view');
        Route::put('/preferences/personal',[PreferenceController::class,'updatePersonal'])->middleware('permission:settings.view');
        Route::put('/preferences/global',[PreferenceController::class,'updateGlobal'])->middleware('permission:settings.manage_global');
    });
});
