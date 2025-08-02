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
        Schema::create('appointments', function (Blueprint $table) {
            $table->id();
            // Clave foránea para el cliente que agenda la cita
            // Si el cliente se elimina, las citas asociadas también se eliminarán (cascade).
            $table->foreignId('customer_id')->constrained('customers')->onDelete('cascade');

            // Clave foránea para el empleado (barbero) asignado a la cita
            // Si el empleado se elimina, las citas asociadas también se eliminarán (cascade).
            $table->foreignId('employee_id')->constrained('employees')->onDelete('cascade');

            // Clave foránea para el servicio que se va a realizar en la cita, se puede crear pack de servicios p
            // Si el servicio se elimina, las citas asociadas también se eliminarán (cascade).
            $table->foreignId('service_id')->constrained('services')->onDelete('cascade');

            $table->decimal('price', 8, 2)->nullable(); // Precio aplicado en esa cita específica
            $table->enum('payment_status', ['pendiente', 'pagado', 'cancelado'])->default('pendiente');
            $table->string('payment_method')->default('efectivo'); // Método de pago (efectivo, yape, plin, tarjeta, etc.)

            $table->dateTime('appointment_time'); // Fecha y hora específica de la cita
            $table->dateTime('start_time')->nullable(); // Hora real de inicio de atención
            $table->dateTime('end_time')->nullable();   // Hora real de término de atención

            $table->enum('status', ['pendiente', 'confirmada', 'atendida', 'cancelada'])->default('pendiente');
            $table->text('notes')->nullable(); // Campo opcional para notas adicionales
            $table->timestamps();


            $table->index(['appointment_time']);
            $table->index(['status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('appointments');
    }
};
