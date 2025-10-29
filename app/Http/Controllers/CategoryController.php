<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;
use Exception;
use Inertia\Inertia;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class CategoryController extends Controller
{
    public function index(){
     try{
        $categories = Category::paginate(10);
        return Inertia::render('Category/index', [
            'payload' => $categories
        ]);
     }catch(Exception $e){
        return back()->with('error', 'Gagal memuat kategori' . $e->getMessage());
     }
    }

    public function create(){
        return Inertia::render('Category/create');
    }

    public function store(Request $request){
        try{
            $validated = $request->validate([
            'name' => 'required|string|max:100|unique:categories,name'
            ]);

            Category::create($validated);
            return redirect()->route('categories.index')->with('success', 'Kategori berhasil ditambahkan.');
        } catch(Exception $e){
            return back()->with('error', 'Gagal membuat Category' . $e->getMessage());
        }
    }

    public function edit(Category $category){
        return Inertia::render('Category/edit', [
            'category' => $category
        ]);
    }

    public function update(Request $request, Category $category){
        try{
            $validated = $request->validate([
            'name' => 'required|string|max:100|unique:categories,name,' . $category->id,
            ]);

            $category->update($validated);
            return redirect()->route('categories.index')->with([
                'success' => true,
                'statusCode' => '200',
                'message' => 'Category berhasil diupdate',
            ]);
        }catch(ModelNotFoundException $e){
                return back()->with([
                'success' => false,
                'statusCode' => '500',
                'message' => 'Category tidak ada',
                'error' => $e->getMessage()
            ]);
        }catch(Exception $e){
            return back()->with([
                'success' => false,
                'statusCode' => '500',
                'message' => 'Galat',
                'error' => $e->getMessage()
            ]);
        }
    }

    public function show(string $id){
        try{
            $category = Category::findorfail($id);
            return Inertia::render('Category/show', [
                'category' => $category
            ]);
        }catch(ModelNotFoundException $e){
            return redirect()->route('categories.index')->with('error', 'Category tidak ditemukan' . $e->getMessage());
        }catch(Exception $e){
            return redirect()->route('categories.index')->with('error', 'Gagal memuat Category' . $e->getMessage());
        }
    }

    public function destroy(string $id)
    {
        try {
            $category = Category::findOrFail($id);

            $category->delete();

            return redirect()->route('categories.index')->with('success', 'Category berhasil dihapus.');
        }
        catch (ModelNotFoundException $e) {
            return redirect()->route('categories.index')->with('error', 'Category tidak ditemukan.');
        }
        catch (Exception $e) {
            return redirect()->route('categories.index')->with('error', 'Galat menghapus Category: ' . $e->getMessage());
        }

    }

}
