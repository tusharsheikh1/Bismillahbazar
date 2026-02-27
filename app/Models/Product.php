<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'type',
        'sku',
        'price',
        'weight',
        'discount_type',
        'discount_value',
        'is_free_shipping',
        'short_description',
        'description',
        'thumbnail',
        'pages',
        'edition',
        'language',
        'country',
        'digital_file',
        'download_link',
        'license_key',
        'meta_title',
        'meta_description',
        'stock_quantity',
        'has_variants',
        'status'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'discount_value' => 'decimal:2',
        'weight' => 'decimal:2',
        'is_free_shipping' => 'boolean',
        'has_variants' => 'boolean',
        'status' => 'boolean',
    ];

    // Helper to get the actual price after discount
    public function getFinalPriceAttribute()
    {
        $price = (float) $this->price;

        if ($this->discount_value > 0) {
            if ($this->discount_type === 'percent') {
                return $price - ($price * ($this->discount_value / 100));
            } elseif ($this->discount_type === 'fixed') {
                return $price - $this->discount_value;
            }
        }

        return $price;
    }

    public function categories()
    {
        return $this->belongsToMany(Category::class);
    }

    public function authors()
    {
        return $this->belongsToMany(Author::class);
    }

    public function publications()
    {
        return $this->belongsToMany(Publication::class);
    }

    public function brand()
    {
        return $this->belongsTo(Brand::class);
    }

    public function variants()
    {
        return $this->hasMany(ProductVariant::class);
    }

    public function images()
    {
        return $this->hasMany(ProductImage::class);
    }

    // Add this relationship to track sales
    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }
}