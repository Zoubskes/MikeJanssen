<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Inquiry extends Model
{
    protected $fillable = [
        'submission_id',
        'listing_id',
        'name',
        'email',
        'message',
        'topic',
        'phone',
    ];
}
