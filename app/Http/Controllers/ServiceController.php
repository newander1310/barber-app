<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Http\Requests\StoreServiceRequest;
use App\Http\Requests\UpdateServiceRequest;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ServiceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $services = Service::latest()->paginate(10);
        return Inertia::render('Services/Index', [
            'services' => $services,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Services/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreServiceRequest $request)
    {
        $validatedData = $request->validated(); // Obtener todos los datos validados

        // Crea un nuevo registro de servicio en la base de datos
        Service::create($validatedData);

        // Redirige a la ruta 'index' con un mensaje flash de éxito
        return redirect()->route('services.index')->with('success', 'Servicio creado exitosamente.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Service $service)
    {
        return Inertia::render('Services/Show', [
            'service' => $service,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Service $service)
    {
        return Inertia::render('Services/Edit', [
            'service' => $service,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateServiceRequest $request, Service $service)
    {
        $validatedData = $request->validated();

        // Lógica para actualizar el archivo de avatar (si se sube uno nuevo)
        if ($request->hasFile('image_url')) {
            if ($service->image_url) {
                $oldPath = str_replace(Storage::url(''), '', $service->image_url);
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('image_url')->store('images', 'public');
            $validatedData['image_url'] = Storage::url($path);
        } else {
            // Si no se sube un nuevo archivo, elimina el campo del avatar de los datos validados
            // para que no se sobrescriba con nulo si la validación lo permite.
            unset($validatedData['image_url']);
        }
        $service->update($validatedData);
        return redirect()->route('services.index')->with('success', 'Servicio actualizado exitosamente.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Service $service)
    {
        if ($service->image_url) {
            $path = str_replace(Storage::url(''), '', $service->image_url);
            Storage::disk('public')->delete($path);
        }
        $service->delete();
        return redirect()->route('services.index')->with('success', 'Servicio eliminado exitosamente.');
    }
}
