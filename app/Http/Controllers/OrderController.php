<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Http\Requests\StoreOrderRequest;
use App\Http\Requests\UpdateOrderRequest;
use App\Models\Customer;
use App\Models\Product;
use Inertia\Inertia;

class OrderController extends Controller
{
    /**
     * Muestra una lista paginada de pedidos.
     */
    public function index()
    {
        // Carga los pedidos y eager load la relación 'customer' para mostrar el nombre del cliente.
        // También cargamos los productos asociados para cada pedido si es necesario para la vista de índice,
        // aunque para una tabla simple de índice, a menudo solo se cargan los datos principales.
        $orders = Order::with('customer') // Carga el cliente relacionado
            ->paginate(10); // Pagina los resultados

        // Transforma la colección interna del paginador sin perder la estructura de paginación
        // $orders->getCollection()->transform(function ($order) {
        //     return [
        //         'id' => $order->id,
        //         'customer_id' => $order->customer_id,
        //         'customer_name' => $order->customer->name ?? '—',
        //         'order_date' => $order->order_date,
        //         'status' => $order->status,
        //         'total_amount' => $order->total_amount,
        //     ];
        // });

        return Inertia::render('Orders/Index', [
            'orders' => $orders,
        ]);
    }

    /**
     * Muestra el formulario para crear un nuevo pedido.
     * Necesita pasar los clientes y productos disponibles.
     */
    public function create()
    {
        // Obtiene todos los clientes para el selector en el formulario
        $customers = Customer::select('id', 'name')->get();
        // Obtiene todos los productos para el selector de ítems del pedido
        $products = Product::select('id', 'name', 'price')->get();

        return Inertia::render('Orders/Create', [
            'customers' => $customers,
            'products' => $products,
        ]);
    }

    /**
     * Almacena un nuevo pedido en la base de datos.
     * Maneja la creación del pedido y la sincronización de los productos asociados.
     */
    public function store(StoreOrderRequest $request)
    {
        $validated = $request->validated();

        $productsData = collect($validated['products']);
        $totalAmount = $productsData->sum(function ($item) {
            return $item['quantity'] * $item['price_at_purchase'];
        });

        $order = Order::create([
            'customer_id'    => $validated['customer_id'],
            'order_date'     => $validated['order_date'],
            'status'         => $validated['status'],
            'payment_method' => $validated['payment_method'],
            'notes'          => $validated['notes'],
            'total_amount'   => $totalAmount,
        ]);

        $pivotData = $productsData->mapWithKeys(function ($item) {
            // Se ha corregido aquí para usar 'id' en lugar de 'product_id'
            return [$item['id'] => [
                'quantity' => $item['quantity'],
                'price_at_purchase' => $item['price_at_purchase'],
            ]];
        })->toArray();

        $order->products()->sync($pivotData);

        return redirect()->route('orders.index')->with('success', 'Pedido creado exitosamente.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Order $order)
    {
        // Eager load relationships if needed for the show view
        $order->load(['customer', 'products']); // Cargar cliente y productos (con datos de pivote)
        return Inertia::render('Orders/Show', [
            'order' => $order,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Order $order)
    {
        // Obtiene todos los clientes y productos para los selectores
        $customers = Customer::select('id', 'name')->get();
        $products = Product::select('id', 'name', 'price')->get();

        // Carga el pedido y sus productos asociados para pre-llenar el formulario
        $order->load(['customer', 'products' => function ($query) {
            $query->select('products.id', 'products.name')->withPivot('quantity', 'price_at_purchase');
        }]);

        return Inertia::render('Orders/Edit', [
            'order' => $order,
            'customers' => $customers,
            'products' => $products,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateOrderRequest $request, Order $order)
    {
        $validated = $request->validated();

        $productsData = collect($validated['products']);
        $totalAmount = $productsData->sum(function ($item) {
            return $item['quantity'] * $item['price_at_purchase'];
        });

        $order->update([
            'customer_id'    => $validated['customer_id'],
            'order_date'     => $validated['order_date'],
            'status'         => $validated['status'],
            'payment_method' => $validated['payment_method'],
            'notes'          => $validated['notes'],
            'total_amount'   => $totalAmount,
        ]);

        $pivotData = $productsData->mapWithKeys(function ($item) {
            // Se ha corregido aquí para usar 'id' en lugar de 'product_id'
            return [$item['id'] => [
                'quantity' => $item['quantity'],
                'price_at_purchase' => $item['price_at_purchase'],
            ]];
        })->toArray();

        $order->products()->sync($pivotData);

        return redirect()->route('orders.index')->with('success', 'Pedido actualizado exitosamente.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Order $order)
    {
        $order->delete();

        return redirect()->route('orders.index')->with('success', 'Pedido eliminado exitosamente.');
    }
}
