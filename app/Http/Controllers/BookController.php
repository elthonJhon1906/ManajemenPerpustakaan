<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Book;
use App\Models\Category;
use Exception;
use Inertia\Inertia;
use Illuminate\Database\Eloquent\ModelNotFoundException;
class BookController extends Controller
{
    public function index(){
    try {
        $books = Book::with(['categories', 'book_copies'])->paginate(10);
        return Inertia::render('Book/index', [
            'payload' => $books
        ]);
    } catch (\Exception $e) {
        return back()->with('error', 'Gagal memuat data buku: ' . $e->getMessage());
    }
}

    public function create(){
        $categories = Category::all();
        return Inertia::render('Book/create',[
            'categories' => $categories
        ]);
    }

    public function store(Request $request)
{
    try {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'publisher' => 'required|string|max:255',
            'year_publish' => 'required|integer|min:1000|max:' . date('Y'),
            'stock' => 'required|integer|min:0',
            'img' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'categories' => 'required|array|min:1',
        ]);

        // Simpan gambar jika ada
        if ($request->hasFile('img')) {
            $path = $request->file('img')->store('images/books', 'public');
            $validated['img'] = $path;
        }

        // Buat entri buku
        $book = Book::create($validated);

        // Tambahkan kategori
        $book->categories()->attach($validated['categories']);

        // Loop buat salinan (book_copies)
        for ($i = 1; $i <= $book->stock; $i++) {
            $book->copies()->create([
                'unique_code' => strtoupper('BOOK-' . $book->id . '-' . str_pad($i, 3, '0', STR_PAD_LEFT)),
                'status' => 'available',
            ]);
        }

        return redirect()->route('books.index')->with('success', 'Buku dan salinannya berhasil ditambahkan.');
    } catch (\Exception $e) {
        return back()->with('error', 'Gagal menambah buku: ' . $e->getMessage());
    }
}


    public function show($id){
         try {
            $book = Book::with(['categories', 'author', 'publisher'])->findOrFail($id);
            return Inertia::render('Book/Show', ['book' => $book]);
        } catch (ModelNotFoundException $e) {
            return redirect()->route('books.index')->with('error', 'Buku tidak ditemukan.');
        } catch (Exception $e) {
            return back()->with('error', 'Terjadi kesalahan: ' . $e->getMessage());
        }
    }

    public function update(Request $request, Book $book)
{
    try {
        if (!$book || !$book->id) {
            return redirect()->route('books.index')->with([
                'success' => false,
                'statusCode' => 404,
                'message' => 'Buku tidak ditemukan',
            ]);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'publisher' => 'required|string|max:255',
            'year_publish' => 'required|integer|min:1000|max:' . date('Y'),
            'stock' => 'required|integer|min:0',
            'img' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'categories' => 'required|array|min:1',
        ]);

        if ($request->hasFile('img')) {
            $path = $request->file('img')->store('images/books', 'public');
            $validated['img'] = $path;
        }

        $oldStock = $book->stock;
        $newStock = $validated['stock'];
        $addedStock = $newStock - $oldStock;

        if ($addedStock < 0) {
            return back()->with('error', 'Stok tidak boleh dikurangi. Tambah stok saja jika diperlukan.');
        }

        $book->update($validated);

        $book->categories()->sync($validated['categories']);

        if ($addedStock > 0) {
            $lastCopyNumber = $book->copies()->count();
            for ($i = 1; $i <= $addedStock; $i++) {
                $number = $lastCopyNumber + $i;
                $book->copies()->create([
                    'unique_code' => strtoupper('BOOK-' . $book->id . '-' . str_pad($number, 3, '0', STR_PAD_LEFT)),
                    'status' => 'available',
                ]);
            }
        }

        return redirect()->route('books.index')->with('success', 'Buku berhasil diperbarui.');
    } catch (\Exception $e) {
        return back()->with('error', 'Gagal update buku: ' . $e->getMessage());
    }
}


    public function edit(Book $book){
        return Inertia::render('Book/update', [
            'book' => $book
        ]);
    }

    public function destroy(string $id){
         try{
            $book = Book::findOrFail($id);
            if(!$book){
                 return redirect()->route('books.index')->with([
                'success' => false,
                'statusCode' => '404',
                'message' => 'Buku tidak ditemukan',
                ]);
            }

            $book->delete();
             return redirect()->route('books.index')->with([
                'success' => true,
                'statusCode' => 200,
                'message' => 'Buku berhasil dihapus',
            ]);

        }catch(\Exception $e){
             return redirect()->route('books.index')->with([
                'success' => false,
                'statusCode' => '500',
                'message' => 'Something Went Wrong',
                'error' => $e->getMessage()
                ]);
        }
    }
}
