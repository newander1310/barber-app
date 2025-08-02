<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateOrderRequest extends FormRequest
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
            'customer_id' => ['required', 'integer', 'exists:customers,id'],
            'order_date' => ['required', 'date'],
            'status' => ['required', 'string', 'in:pending,processing,completed,cancelled'],
            'total_amount' => ['required', 'numeric', 'min:0'],

            // Las reglas para los productos en un pedido actualizado son las mismas que para crear uno.
            'products' => ['required', 'array', 'min:1'],
            'products.*.product_id' => ['required', 'integer', 'exists:products,id'],
            'products.*.quantity' => ['required', 'integer', 'min:1'],
            'products.*.price_at_purchase' => ['required', 'numeric', 'min:0.01'],
        ];
    }
    public function messages(): array
    {
        // Los mensajes de error son los mismos que para la creación.
        return [
            'customer_id' => ['required', 'exists:customers,id'],
            'order_date' => ['required', 'date'],
            'status' => ['required', 'in:pendiente,procesado,entregado,cancelado'],
            'payment_method' => ['nullable', 'string', 'max:255'],
            'notes' => ['nullable', 'string'],
            // Las siguientes reglas son para los productos asociados
            'products' => ['required', 'array', 'min:1'],
            'products.*.id' => ['required', 'exists:products,id'],
            'products.*.quantity' => ['required', 'integer', 'min:1'],
            'products.*.price_at_purchase' => ['required', 'numeric', 'min:0'],
        ];
    }
}
