<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreServiceRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255', 'unique:services,name'], // El nombre debe ser único
            'description' => ['nullable', 'string'],
            'price' => ['required', 'numeric', 'min:0'], // El precio debe ser un número no negativo
            'duration_minutes' => ['required', 'integer', 'min:1'], // La duración debe ser un entero positivo
            'image_url' => ['nullable', 'image', 'mimes:jpeg,png,webp', 'max:2048'],
            'is_active' => ['boolean'], // Debe ser un valor booleano (true/false)

            // Validación para la relación muchos a muchos con empleados (si se envían IDs de empleados)
            // Esto asume que el formulario enviará un array de IDs de empleados, ej. 'employee_ids' => [1, 2, 3]
            'employee_ids' => ['nullable', 'array'], // Puede ser nulo o un array
            'employee_ids.*' => ['integer', 'exists:employees,id'], // Cada ID en el array debe ser un entero y existir en la tabla 'employees'
        ];
    }
    public function messages(): array
    {
        return [
            'name.required' => 'El nombre del servicio es obligatorio.',
            'name.unique' => 'Ya existe un servicio con este nombre.',
            'price.required' => 'El precio del servicio es obligatorio.',
            'price.numeric' => 'El precio debe ser un número.',
            'price.min' => 'El precio no puede ser negativo.',
            'duration_minutes.required' => 'La duración del servicio es obligatoria.',
            'duration_minutes.integer' => 'La duración debe ser un número entero.',
            'duration_minutes.min' => 'La duración debe ser al menos 1 minuto.',
            'is_active.boolean' => 'El estado activo/inactivo debe ser verdadero o falso.',

            'employee_ids.array' => 'Los empleados deben ser enviados en un formato de lista.',
            'employee_ids.*.integer' => 'Cada empleado seleccionado debe ser un número entero.',
            'employee_ids.*.exists' => 'Uno o más empleados seleccionados no son válidos.',
        ];
    }
}
