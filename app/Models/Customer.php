<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    /** @use HasFactory<\Database\Factories\CustomerFactory> */
    use HasFactory;
    protected $fillable = [
        'document_type',
        'document_number',
        'code',
        'name',
        'email',
        'phone',
        'address',
    ];

    public function orders()
    {
        // Un cliente puede tener muchos pedidos
        return $this->hasMany(Order::class);
    }
    public function appointments()
    {
        // Un cliente puede tener muchas citas
        return $this->hasMany(Appointment::class);
    }
}
