<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User;

class BookLost extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'copy_id',
        'user_id',
        'transaction_id',
        'report_date',
        'verified_by',
        'penalty_id',
        'status'
    ];

    public function copies(){
        return $this->belongsTo(BookCopy::class, 'copy_id');
    }

    public function users(){
        return $this->belongsTo(User::class, 'user_id');
    }

    public function transactions(){
        return $this->belongsTo(BorrowTransaction::class, 'transaction_id');
    }

    public function verified_by(){
        return $this->belongsTo(User::class, 'verified_by');
    }

    public function penalties(){
        return $this->belongsTo(Penalty::class, 'penalty_id');
    }
}
