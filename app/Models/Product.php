<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    /** @use HasFactory<\Database\Factories\ProductFactory> */
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'price',
        'stock',
        'image_url',
        'is_active',
        // 'category_id', // Descomentar si implementas la clave foránea
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'price' => 'decimal:2', // Asegura que 'price' siempre se maneje como decimal con 2 dígitos
        'stock' => 'integer', // Asegura que 'stock' se maneje como entero
    ];
    public function orders()
    {
        // Un producto puede estar en muchos pedidos (a través de la tabla pivote 'order_product')
        return $this->belongsToMany(Order::class)
            ->withPivot('quantity', 'price_at_purchase'); // Incluir los campos de la tabla pivote
    }
}
