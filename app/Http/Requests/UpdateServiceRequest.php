<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateServiceRequest extends FormRequest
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
        // Accede al ID del servicio que se está actualizando.
        // Se asume que el ID del servicio está en los parámetros de la ruta,
        // por ejemplo: /services/{service}
        $serviceId = $this->route('service'); // 'service' es el nombre del parámetro de la ruta resource
        return [
            // El nombre debe ser único, excepto para el servicio que estamos actualizando
            'name' => ['required', 'string', 'max:255', Rule::unique('services', 'name')->ignore($serviceId)],
            'description' => ['nullable', 'string'],
            'price' => ['required', 'numeric', 'min:0'],
            'duration_minutes' => ['required', 'integer', 'min:1'],
            'image_url' => ['nullable', 'image', 'mimes:jpeg,png,webp', 'max:2048'],
            'is_active' => ['boolean'],

            // Validación para la relación muchos a muchos con empleados
            'employee_ids' => ['nullable', 'array'],
            'employee_ids.*' => ['integer', 'exists:employees,id'],
        ];
    }
    public function messages(): array
    {
        // Los mensajes de error son los mismos que para la creación.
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
