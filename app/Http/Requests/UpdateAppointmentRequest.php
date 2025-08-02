<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateAppointmentRequest extends FormRequest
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
            'customer_id' => ['sometimes', 'integer', 'exists:customers,id'],
            'employee_id' => ['sometimes', 'integer', 'exists:employees,id'],
            'service_id' => ['sometimes', 'integer', 'exists:services,id'],
            'appointment_time' => ['sometimes', 'date', 'after_or_equal:now'],
            'price' => ['sometimes', 'nullable', 'numeric', 'min:0'],
            'payment_status' => [
                'sometimes',
                'nullable',
                'string',
                Rule::in(['pendiente', 'pagado', 'cancelado']),
            ],
            'payment_method' => ['sometimes', 'nullable', 'string'],
            'start_time' => ['sometimes', 'nullable', 'date', 'after_or_equal:appointment_time'],
            'end_time' => ['sometimes', 'nullable', 'date', 'after:start_time'],
            'status' => [
                'sometimes',
                'nullable',
                'string',
                Rule::in(['pendiente', 'confirmada', 'atendida', 'cancelada']),
            ],
            'notes' => ['sometimes', 'nullable', 'string', 'max:1000'],
        ];
    }
    public function messages(): array
    {
        // Los mensajes de error son los mismos que para la creación.
        return [
            'customer_id.required' => 'El cliente es obligatorio.',
            'customer_id.exists' => 'El cliente seleccionado no es válido.',
            'employee_id.required' => 'El barbero es obligatorio.',
            'employee_id.exists' => 'El barbero seleccionado no es válido.',
            'service_id.required' => 'El servicio es obligatorio.',
            'service_id.exists' => 'El servicio seleccionado no es válido.',
            'appointment_time.required' => 'La fecha y hora de la cita es obligatoria.',
            'appointment_time.date_format' => 'El formato de la fecha y hora de la cita no es válido (YYYY-MM-DD HH:MM:SS).',
            'appointment_time.after_or_equal' => 'La cita debe ser en el futuro o a la hora actual.',
        ];
    }
}
