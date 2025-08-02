<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Appointment extends Model
{
    /** @use HasFactory<\Database\Factories\AppointmentFactory> */
    use HasFactory;
    protected $fillable = [
        'customer_id',
        'employee_id',
        'service_id',
        'price',
        'payment_status',
        'payment_method',
        'appointment_time',
        'start_time',
        'end_time',
        'status',
        'notes',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'price' => 'decimal:2',
        'appointment_time' => 'datetime',
        'start_time' => 'datetime',
        'end_time' => 'datetime'
    ];

    /**
     * Get the customer that owns the appointment.
     * Una cita pertenece a un cliente.
     */
    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    /**
     * Get the employee (barber) that is assigned to the appointment.
     * Una cita pertenece a un empleado (barbero).
     */
    public function employee()
    {
        return $this->belongsTo(Employee::class);
    }

    /**
     * Get the service that is performed in the appointment.
     * Una cita pertenece a un servicio.
     */
    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    public function ticket()
    {
        return $this->hasOne(Ticket::class);
    }
}
