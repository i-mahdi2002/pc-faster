<?php
use Illuminate\Support\Facades\Route;
Route::get('/', fn () => response()->json(['name' => 'PC FASTER API', 'status' => 'ok']));
