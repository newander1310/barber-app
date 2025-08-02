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
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name')->index(); // Nombre del producto
            $table->text('description')->nullable(); // Descripción, puede ser nula
            $table->decimal('price', 8, 2); // Precio del producto (8 dígitos en total, 2 decimales)
            $table->integer('stock')->default(0); // Cantidad en stock, por defecto 0
            $table->string('image_url')->nullable(); // URL de la imagen del producto, puede ser nula
            $table->boolean('is_active')->default(true); // Si el producto está activo o no
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
