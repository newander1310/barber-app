<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Http\Requests\StoreAppointmentRequest;
use App\Http\Requests\UpdateAppointmentRequest;
use App\Models\Customer;
use App\Models\Employee;
use App\Models\Service;
use Inertia\Inertia;

class AppointmentController extends Controller
{
    /**
     * Muestra una lista paginada de citas.
     */
    public function index()
    {
        // Carga las citas y eager load las relaciones 'customer', 'employee', 'service'
        // para mostrar sus nombres en la tabla.
        $appointments = Appointment::with(['customer', 'employee', 'service'])
            ->paginate(); // Pagina los resultados

        // Transforma el array de citas en un array de objetos con propiedades para que pueda ser usado en Inertia (RECOMENDADO PARA MEJORAR LA SEGURIDAD)
        // $appointments->getCollection()->transform(function ($appointment) {
        //     return [
        //         'id' => $appointment->id,
        //         'customer_id' => $appointment->customer_id,
        //         'customer_name' => $appointment->customer->name ?? '—',
        //         'employee_id' => $appointment->employee_id,
        //         'employee_name' => $appointment->employee->name ?? '—',
        //         'service_id' => $appointment->service_id,
        //         'service_name' => $appointment->service->name ?? '—',
        //         'appointment_time' => $appointment->appointment_time,
        //         'status' => $appointment->status,
        //         'notes' => $appointment->notes,
        //     ];
        // });

        return Inertia::render('Appointments/Index', [
            'appointments' => $appointments,
        ]);
    }

    /**
     * Muestra el formulario para crear una nueva cita.
     * Necesita pasar los clientes, empleados y servicios disponibles.
     */
    public function create()
    {
        // Obtiene todos los clientes, empleados y servicios para los selectores en el formulario
        $customers = Customer::select('id', 'name')->get();
        $employees = Employee::select('id', 'name')->get();
        $services = Service::select('id', 'name', 'duration_minutes')->get(); // Incluye duración para lógica frontend

        return Inertia::render('Appointments/Create', [
            'customers' => $customers,
            'employees' => $employees,
            'services' => $services,
        ]);
    }

    /**
     * Almacena una nueva cita en la base de datos.
     */
    public function store(StoreAppointmentRequest $request)
    {
        // Crea la cita con los datos validados
        Appointment::create($request->validated());

        // Redirige a la ruta 'index' con un mensaje flash de éxito
        return redirect()->route('appointments.index')->with('success', 'Cita agendada exitosamente.');
    }


    /**
     * Display the specified resource.
     */
    public function show(Appointment $appointment)
    {
        // Eager load relationships if needed for the show view
        $appointment->load(['customer', 'employee', 'service']);
        return Inertia::render('Appointments/Show', [
            'appointment' => $appointment,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Appointment $appointment)
    {
        // Get all customers, employees, and services for the selectors
        $customers = Customer::select('id', 'name')->get();
        $employees = Employee::select('id', 'name')->get();
        $services = Service::select('id', 'name', 'duration_minutes')->get();

        // Load relationships for the current appointment to pre-fill the form
        $appointment->load(['customer', 'employee', 'service']);

        return Inertia::render('Appointments/Edit', [
            'appointment' => $appointment,
            'customers' => $customers,
            'employees' => $employees,
            'services' => $services,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateAppointmentRequest $request, Appointment $appointment)
    {
        $appointment->update($request->validated());

        return redirect()->route('appointments.index')->with('success', 'Cita actualizada exitosamente.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Appointment $appointment)
    {
        $appointment->delete();

        return redirect()->route('appointments.index')->with('success', 'Cita eliminada exitosamente.');
    }
}
