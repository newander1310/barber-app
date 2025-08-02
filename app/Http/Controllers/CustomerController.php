<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Http\Requests\StoreCustomerRequest;
use App\Http\Requests\UpdateCustomerRequest;
use Inertia\Inertia;
use Pest\ArchPresets\Custom;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Obtener todos los clientes paginados
        $customers = Customer::orderBy('name')->paginate(10);
        return Inertia::render('Customers/Index', [
            'customers' => $customers,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // Renderiza el componente React/Inertia para el formulario de creación
        return Inertia::render('Customers/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCustomerRequest $request)
    {
        // 1. Obtener el último cliente creado para generar el código.
        $latestCustomer = Customer::latest('id')->first();
        $latestCode = $latestCustomer ? $latestCustomer->code : 'CUST-000';
        $numericPart = (int) substr($latestCode, 5);
        $newNumericPart = $numericPart + 1;

        // 2. Formatear el nuevo código (ejemplo: CUST-001, CUST-010, CUST-100)
        $newCode = 'CUST-' . str_pad($newNumericPart, 3, '0', STR_PAD_LEFT);

        // 3. Crear el cliente con los datos del request y el código autogenerado.
        Customer::create(array_merge($request->validated(), ['code' => $newCode]));

        // Redirige a la ruta 'index' con un mensaje flash de éxito
        return redirect()->route('customers.index')->with('success', 'Cliente creado exitosamente.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Customer $customer)
    {
        // Pasar el cliente específico a la vista de detalles
        return Inertia::render('Customers/Show', [
            'customer' => $customer,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Customer $customer)
    {
        return Inertia::render('Customers/Edit', [
            'customer' => $customer,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCustomerRequest $request, Customer $customer)
    {
        // Se ha añadido lógica para evitar que el código sea actualizado.
        $validatedData = $request->validated();

        // Eliminar el campo 'code' de los datos validados para que no se actualice.
        unset($validatedData['code']);

        $customer->update($validatedData);

        // Redirigir al índice de clientes con un mensaje de éxito
        return redirect()->route('customers.index')->with('success', 'Cliente actualizado exitosamente.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Customer $customer)
    {
        // Eliminar el cliente
        $customer->delete();

        // Redirigir al índice de clientes con un mensaje de éxito
        return redirect()->route('customers.index')->with('success', 'Cliente eliminado exitosamente.');
    }
}
