<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Category;
use App\Models\Brand;
use App\Models\Author;
use App\Models\Publication;
use App\Models\Color;
use App\Models\Size;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::with(['categories', 'brand']);

        // 1. Search Functionality
        if ($request->search) {
            $query->where(function($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('sku', 'like', "%{$request->search}%");
            });
        }

        // 2. Sorting Logic
        $sortField = $request->input('sort_field', 'created_at'); // Default sort field
        $sortDirection = $request->input('sort_direction', 'desc'); // Default direction

        // Apply sorting to the query
        $products = $query->orderBy($sortField, $sortDirection)->get();

        // 3. Stock Statistics
        $stats = [
            'total' => Product::count(),
            'low_stock' => Product::where('has_variants', false)->where('stock_quantity', '<', 10)->count(),
            'out_of_stock' => Product::where('has_variants', false)->where('stock_quantity', '<=', 0)->count(),
        ];

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
            'filters' => $request->only(['search']),
            'queryParams' => $request->query() ?: null, // Pass current params to frontend for the icons
            'stats' => $stats
        ]);
    }

    public function create()
    {
        // Fetch only root categories with their children nested
        $categories = Category::whereNull('parent_id')
            ->with(['children.children']) // Load 3 levels: Root > Sub > Extra
            ->get();

        return Inertia::render('Admin/Products/Create', [
            'categories' => $categories, 
            'brands' => Brand::all(),
            'authors' => Author::all(),
            'publications' => Publication::all(),
            'colors' => Color::all(),
            'sizes' => Size::all(),
        ]);
    }

    public function store(Request $request)
    {
        // 1. Validation
        $rules = [
            'name' => 'required|string|max:255',
            'type' => 'required|in:general,digital,book',
            'price' => 'required|numeric|min:0',
            'weight' => 'required|numeric|min:0',
            'category_ids' => 'required|array',
            'thumbnail' => 'required|image|mimes:jpeg,png,jpg,webp|max:2048',
            'sku' => 'nullable|string|unique:products,sku',
        ];

        if ($request->type === 'book') {
             $rules['author_ids'] = 'required|array';
             $rules['publication_ids'] = 'required|array';
        }

        $request->validate($rules);

        // 2. Prepare Data
        $data = $request->except(['thumbnail', 'gallery', 'variants', 'digital_file', 'category_ids', 'author_ids', 'publication_ids']);
        $data['slug'] = Str::slug($request->name) . '-' . Str::random(4);
        
        // 3. File Uploads
        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $request->file('thumbnail')->store('products/thumbnails', 'public');
        }
        if ($request->type === 'digital' && $request->hasFile('digital_file')) {
            $data['digital_file'] = $request->file('digital_file')->store('products/digital', 'public');
        }

        // 4. Create Product
        $product = Product::create($data);

        // 5. Attach Relationships
        $product->categories()->attach($request->category_ids);
        
        if ($request->type === 'book') {
            $product->authors()->attach($request->author_ids);
            $product->publications()->attach($request->publication_ids);
        }

        // 6. Handle Gallery & Variants
        if ($request->hasFile('gallery')) {
            foreach ($request->file('gallery') as $image) {
                ProductImage::create([
                    'product_id' => $product->id,
                    'image_path' => $image->store('products/gallery', 'public')
                ]);
            }
        }

        if ($request->type === 'general' && $request->has_variants && !empty($request->variants)) {
            foreach ($request->variants as $variant) {
                ProductVariant::create([
                    'product_id' => $product->id,
                    'color_id' => $variant['color_id'],
                    'size_id' => $variant['size_id'],
                    'stock_quantity' => $variant['stock_quantity'] ?? 0,
                    'price_adjustment' => $variant['price_adjustment'] ?? 0,
                ]);
            }
        }

        return redirect()->route('admin.products.index')->with('success', 'Product created successfully.');
    }

    public function edit(Product $product)
    {
        $product->load(['variants', 'images', 'categories', 'authors', 'publications']);
        
        $categories = Category::whereNull('parent_id')
            ->with(['children.children'])
            ->get();

        return Inertia::render('Admin/Products/Edit', [
            'product' => $product,
            'categories' => $categories,
            'brands' => Brand::all(),
            'authors' => Author::all(),
            'publications' => Publication::all(),
            'colors' => Color::all(),
            'sizes' => Size::all(),
        ]);
    }

    public function update(Request $request, Product $product)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric',
            'weight' => 'required|numeric',
            'category_ids' => 'required|array',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'gallery.*' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'deleted_image_ids' => 'nullable|array', // Validate deleted images array
        ]);

        // Exclude file inputs and custom fields so it doesn't break mass assignment
        $data = $request->except(['thumbnail', 'gallery', 'variants', 'digital_file', '_method', 'category_ids', 'author_ids', 'publication_ids', 'deleted_image_ids']);
        
        // 1. Update Thumbnail
        if ($request->hasFile('thumbnail')) {
            if ($product->thumbnail && Storage::disk('public')->exists($product->thumbnail)) {
                Storage::disk('public')->delete($product->thumbnail);
            }
            $data['thumbnail'] = $request->file('thumbnail')->store('products/thumbnails', 'public');
        }

        // 2. Update Digital File
        if ($request->type === 'digital' && $request->hasFile('digital_file')) {
             if ($product->digital_file && Storage::disk('public')->exists($product->digital_file)) {
                 Storage::disk('public')->delete($product->digital_file);
             }
             $data['digital_file'] = $request->file('digital_file')->store('products/digital', 'public');
        }

        // 3. Update Product details
        $product->update($data);

        // 4. Sync Relationships
        $product->categories()->sync($request->category_ids);
        if ($request->type === 'book') {
            $product->authors()->sync($request->author_ids ?? []);
            $product->publications()->sync($request->publication_ids ?? []);
        }

        // 5a. DELETE Requested Gallery Images
        if ($request->filled('deleted_image_ids')) {
            $imagesToDelete = ProductImage::whereIn('id', $request->deleted_image_ids)
                ->where('product_id', $product->id) // Security: ensure it belongs to this product
                ->get();
                
            foreach ($imagesToDelete as $image) {
                if (Storage::disk('public')->exists($image->image_path)) {
                    Storage::disk('public')->delete($image->image_path);
                }
                $image->delete();
            }
        }

        // 5b. Add New Gallery Images
        if ($request->hasFile('gallery')) {
            foreach ($request->file('gallery') as $image) {
                ProductImage::create([
                    'product_id' => $product->id,
                    'image_path' => $image->store('products/gallery', 'public')
                ]);
            }
        }

        // 6. Update Variants
        if ($request->type === 'general' && $request->has_variants) {
            $product->variants()->delete(); 
            foreach ($request->variants as $variant) {
                ProductVariant::create([
                    'product_id' => $product->id,
                    'color_id' => $variant['color_id'],
                    'size_id' => $variant['size_id'],
                    'stock_quantity' => $variant['stock_quantity'] ?? 0,
                    'price_adjustment' => $variant['price_adjustment'] ?? 0,
                ]);
            }
        }

        return redirect()->route('admin.products.index')->with('success', 'Product updated successfully.');
    }

    public function destroy(Product $product)
    {
        if ($product->thumbnail && Storage::disk('public')->exists($product->thumbnail)) {
            Storage::disk('public')->delete($product->thumbnail);
        }
        
        // Clean up digital files and gallery images from storage when deleting product
        if ($product->digital_file && Storage::disk('public')->exists($product->digital_file)) {
            Storage::disk('public')->delete($product->digital_file);
        }

        foreach ($product->images as $image) {
            if (Storage::disk('public')->exists($image->image_path)) {
                Storage::disk('public')->delete($image->image_path);
            }
        }

        $product->delete();
        return redirect()->route('admin.products.index')->with('success', 'Product deleted successfully.');
    }
}