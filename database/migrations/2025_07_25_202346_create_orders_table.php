<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            // Clave foránea para el cliente
            // Asegura que un pedido siempre esté asociado a un cliente existente.
            // Si eliminas un cliente, los pedidos asociados también se eliminarán (cascade).
            $table->foreignId('customer_id')->constrained('customers')->onDelete('cascade');

            $table->dateTime('order_date'); // Fecha y hora en que se realizó el pedido
            $table->enum('status', ['pendiente', 'procesado', 'entregado', 'cancelado'])->default('pendiente');
            $table->decimal('total_amount', 10, 2); // Monto total del pedido (10 dígitos en total, 2 decimales)

            $table->string('payment_method')->nullable(); // ejemplo: Efectivo, Yape, Plin, Tarjeta, etc.
            $table->text('notes')->nullable(); // Notas adicionales del pedido
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
