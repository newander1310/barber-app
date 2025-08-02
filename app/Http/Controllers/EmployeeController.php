<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Http\Requests\StoreEmployeeRequest;
use App\Http\Requests\UpdateEmployeeRequest;
use App\Models\Service;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class EmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $employees = Employee::orderBy('name', 'asc')->paginate(10);
        $services = Service::select('id', 'name')->get();

        return Inertia::render('Employees/Index', [
            'employees' => $employees,
            'services' => $services,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $services = Service::select('id', 'name')->get();
        // Renderiza el componente React/Inertia para el formulario de creación
        return Inertia::render('Employees/Create', [
            'services' => $services,
        ]);
    }

    /**
     * Almacena un nuevo empleado en la base de datos.
     */
    public function store(StoreEmployeeRequest $request)
    {
        $validatedData = $request->validated(); // Obtener todos los datos validados

        // Nueva lógica para el avatar
        if ($request->hasFile('avatar_file')) {
            // Si se sube un archivo, lo almacenamos
            $path = $request->file('avatar_file')->store('avatars', 'public');
            $validatedData['avatar_url'] = Storage::url($path); // Guarda URL pública
        } elseif (!empty($validatedData['avatar_url'])) {
            // Si no hay archivo, pero sí URL (la imagen por defecto), la dejamos tal cual
            // Nota: ya está presente en $validatedData['avatar_url']
        } else {
            // Por seguridad, define un fallback si ninguno de los dos viene
            $validatedData['avatar_url'] = '/storage/avatars/avatar-default.webp';
        }

        // Crear empleado
        $employee = Employee::create($validatedData);

        // Relacionar servicios si existen
        if ($request->has('service_ids')) {
            $employee->services()->attach($request->input('service_ids'));
        }

        // Redirige a la ruta 'admin.employees.index' con un mensaje flash de éxito
        return redirect()->route('employees.index')->with('success', 'Empleado creado exitosamente.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Employee $employee)
    {
        // Carga las relaciones si son necesarias para la vista de detalles
        $employee->load('services'); // Carga los servicios ofrecidos por el empleado
        return Inertia::render('Employees/Show', [
            'employee' => $employee,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Employee $employee)
    {
        // Obtiene todos los servicios para el selector
        $services = Service::select('id', 'name')->get();

        // Carga el empleado y sus servicios asociados para pre-llenar el formulario
        $employee->load('services'); // Carga los servicios actualmente asociados

        return Inertia::render('Employees/Edit', [
            'employee' => $employee,
            'services' => $services,
            // Pasa los IDs de los servicios asociados para pre-seleccionar en el frontend
            'assignedServiceIds' => $employee->services->pluck('id')->toArray(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateEmployeeRequest $request, Employee $employee)
    {
        $validatedData = $request->validated();

        // Lógica para actualizar el archivo de avatar (si se sube uno nuevo)
        if ($request->hasFile('avatar_file')) {
            $path = $request->file('avatar_file')->store('avatars', 'public');
            $validatedData['avatar_url'] = Storage::url($path);
        } elseif (!empty($validatedData['avatar_url'])) {
            // usa el avatar_url recibido (puede ser el que ya tenía)
        } else {
            $validatedData['avatar_url'] = '/storage/avatars/avatar-default.webp';
        }

        $employee->update($validatedData); // Actualiza empleado

        if ($request->filled('service_ids')) {
            $employee->services()->sync($request->input('service_ids'));
        }

        return redirect()->route('employees.index')->with('success', 'Especialista actualizado exitosamente.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Employee $employee)
    {
        if ($employee->avatar_url) {
            $path = str_replace(Storage::url(''), '', $employee->avatar_url);
            Storage::disk('public')->delete($path);
        }

        $employee->delete();

        return redirect()->route('employees.index')->with('success', 'Especialista eliminado exitosamente.');
    }
}
