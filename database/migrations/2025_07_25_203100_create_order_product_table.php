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
        Schema::create('order_product', function (Blueprint $table) {
            $table->foreignId('order_id')->constrained()->onDelete('cascade');
            $table->foreignId('product_id')->constrained()->onDelete('cascade');

            // OPCIONAL: Campos adicionales para la tabla pivote
            // Estos campos son para datos específicos de la relación, como la cantidad de cada producto en el pedido
            $table->integer('quantity'); // Cantidad de este producto en particular en el pedido
            $table->decimal('price_at_purchase', 10, 2); // Precio del producto en el momento de la compra

            // Definimos una clave primaria compuesta para asegurar la unicidad de la combinación
            $table->primary(['order_id', 'product_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('order_product');
    }
};
