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
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique()->index(); // Nombre del servicio, debe ser único
            $table->text('description')->nullable(); // Descripción del servicio, puede ser nula
            $table->decimal('price', 8, 2); // Precio del servicio (8 dígitos en total, 2 decimales)
            $table->integer('duration_minutes'); // Duración estimada del servicio en minutos
            $table->string('image_url')->nullable(); // Imagen del servicio, puede ser nula
            $table->boolean('is_active')->default(true); // Si el servicio está activo o no
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
