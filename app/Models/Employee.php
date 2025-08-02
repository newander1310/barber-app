<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    /** @use HasFactory<\Database\Factories\EmployeeFactory> */
    use HasFactory;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'position',
        'avatar_url',
        'work_schedule',
        'active',
    ];

    protected $casts = [
        'active' => 'boolean',
        'work_schedule' => 'array', //Castear work_schedule a array para que Laravel lo maneje como JSON
    ];

    public function services()
    {
        // Un empleado puede ofrecer muchos servicios
        return $this->belongsToMany(Service::class);
    }
    public function appointments()
    {
        // Un empleado puede tener muchas citas
        return $this->hasMany(Appointment::class);
    }
}
