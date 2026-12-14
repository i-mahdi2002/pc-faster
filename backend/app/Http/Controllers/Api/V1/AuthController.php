<?php
namespace App\Http\Controllers\Api\V1;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
class AuthController extends Controller
{
    public function login(Request $request)
    {
        $data=$request->validate(['email'=>['required','email','max:190'],'password'=>['required','string','max:200']]);
        if (!Auth::attempt($data, false)) throw ValidationException::withMessages(['email'=>['اطلاعات ورود صحیح نیست.']]);
        if (!$request->user()->is_active) { Auth::guard('web')->logout(); $request->session()->invalidate(); $request->session()->regenerateToken(); abort(403,'حساب کاربری غیرفعال است.'); }
        $request->session()->regenerate();
        return response()->json(['user'=>$request->user()->load('roles')]);
    }
    public function me(Request $request){return response()->json(['user'=>$request->user()->load('roles')]);}
    public function logout(Request $request){Auth::guard('web')->logout();$request->session()->invalidate();$request->session()->regenerateToken();return response()->noContent();}
}
