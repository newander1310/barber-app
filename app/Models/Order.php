<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    /** @use HasFactory<\Database\Factories\OrderFactory> */
    use HasFactory;
    protected $fillable = [
        'customer_id',
        'order_date',
        'status',
        'total_amount',
        'payment_method', // Se ha agregado
        'notes',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'order_date' => 'datetime', // Asegura que 'order_date' se maneje como un objeto Carbon (fecha/hora)
        'total_amount' => 'decimal:2', // Asegura que 'total_amount' se maneje como decimal con 2 dígitos
    ];

    /**
     * Get the customer that owns the order.
     */
    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }
    public function products()
    {
        // Un pedido puede tener muchos productos (a través de la tabla pivote 'order_product')
        return $this->belongsToMany(Product::class)
            ->withPivot('quantity', 'price_at_purchase'); // Incluir los campos de la tabla pivote
    }
}
