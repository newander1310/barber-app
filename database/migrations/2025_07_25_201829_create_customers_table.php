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
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->string('document_type')->nullable(); // 'DNI', 'CE', 'PAS', 'PTP', 'SD', etc.
            $table->string('document_number')->nullable();
            $table->string('code')->unique(); // ejemplo: CUST-001
            $table->string('name'); // Nombre del cliente
            $table->string('email')->nullable(); // Email del cliente, puede ser nulo
            $table->string('phone')->nullable(); // Teléfono, puede ser nulo
            $table->string('address')->nullable(); // Dirección del cliente, puede ser nula
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};
