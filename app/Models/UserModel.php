<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class UserModel extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;

    protected $table = 'users';

    protected $fillable = [
        'username',
        'password',
        'email',
        'name',
        'phone_number',
        'citizen_id',
        'role'
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    public function book_losts(){
        return $this->hasMany(BookLost::class, 'user_id');
    }

    public function borrow_transactions(){
        return $this->hasMany(BorrowTransaction::class, 'user_id');
    }

    public function verified_by(){
        return $this->hasMany(BookLost::class, 'verified_by');
    }
}
