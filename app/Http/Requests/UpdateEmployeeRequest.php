<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateEmployeeRequest extends FormRequest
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
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'email',
                Rule::unique('employees', 'email')->ignore($this->employee), // <- importante
            ],
            'phone' => ['nullable', 'string', 'max:20'],
            'position' => ['required', 'string', 'max:255'],

            'avatar_file' => ['nullable', 'image', 'mimes:jpeg,png,webp', 'max:2048'],
            'avatar_url' => ['nullable', 'string'],

            'work_schedule' => ['required', 'array'],
            'work_schedule.*.day' => ['required', 'string'],
            'work_schedule.*.start' => ['required', 'date_format:H:i'],
            'work_schedule.*.end' => ['required', 'date_format:H:i', 'after:work_schedule.start'],

            'active' => ['boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'El nombre del especialista es obligatorio.',
            'email.required' => 'El email es obligatorio.',
            'email.email' => 'El email debe ser una dirección de correo válida.',
            'email.unique' => 'Este email ya está registrado para otro especialista.',
            'phone.max' => 'El teléfono no puede exceder los :max caracteres.',
            'position.required' => 'El puesto es obligatorio.',
            'avatar_file.image' => 'El archivo debe ser una imagen.',
            'avatar_file.mimes' => 'El avatar debe ser un archivo de tipo: jpeg, png, gif, webp.',
            'avatar_file.max' => 'El avatar no puede ser mayor de :max kilobytes.',
            'work_schedule.required' => 'El horario de trabajo es obligatorio.',
            'work_schedule.array' => 'El horario de trabajo debe ser un formato válido.',
            'active.boolean' => 'El campo activo debe ser verdadero o falso.',
        ];
    }
}
