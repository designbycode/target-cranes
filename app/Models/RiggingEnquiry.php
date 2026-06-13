<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RiggingEnquiry extends Model
{
    /** @use HasFactory<\Database\Factories\RiggingEnquiryFactory> */
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'phone',
        'crane_type',
        'estimated_weight',
        'required_radius',
        'location',
        'message',
    ];
}
