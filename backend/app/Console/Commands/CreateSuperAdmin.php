<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Models\Role;
use Illuminate\Console\Command;

class CreateSuperAdmin extends Command
{
    protected $signature = 'pcfaster:make-admin';

    protected $description = 'Create PC FASTER super admin';

    public function handle(): int
    {
        $name = $this->ask('نام مدیر');
        $email = $this->ask('ایمیل مدیر');

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->error('ایمیل معتبر نیست.');
            return self::FAILURE;
        }

        if (User::where('email', $email)->exists()) {
            $this->error('این ایمیل قبلاً ثبت شده است.');
            return self::FAILURE;
        }

        $password = $this->secret('رمز عبور (حداقل ۱۲ کاراکتر)');

        if (!$password || strlen($password) < 12) {
            $this->error('رمز عبور باید حداقل ۱۲ کاراکتر باشد.');
            return self::FAILURE;
        }

        $role = Role::where('slug', 'super-admin')->first();

        if (!$role) {
            $this->error('نقش مدیر کل پیدا نشد.');
            return self::FAILURE;
        }

        $user = User::create([
            'name' => $name,
            'email' => $email,
            'password' => $password,
            'is_active' => true,
        ]);

        $user->roles()->attach($role->id);

        $this->info('حساب مدیر کل با موفقیت ساخته شد.');

        return self::SUCCESS;
    }
}
