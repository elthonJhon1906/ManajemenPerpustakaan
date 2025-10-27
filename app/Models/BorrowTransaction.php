<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User;

class BorrowTransaction extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable =  [
        'user_id',
        'book_id',
        'borrow_date',
        'due_date',
        'return_date'
    ];

    public function users(){
        return $this->belongsTo(User::class, 'user_id');
    }

    public function books(){
        return $this->belongsTo(Book::class, 'book_id');
    }

    public function book_losts(){
        return $this->hasOne(BorrowTransaction::class, 'transaction_id');
    }

    public function penalties(){
        return $this->hasOne(Penalty::class, 'transaction_id');
    }
}
