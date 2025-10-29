<?php
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\BookController;
use App\Models\UserModel;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profilSymfony\Component\HttpKernel\Exception\MethodNotAllowedHttpException
vendor/laravel/framework/src/Illuminate/Routing/AbstractRouteCollection.php:123
The PUT method is not supported for route users/2. Supported methods: GET, HEAD, PATCH, DELETE.e', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::prefix('/dashboard')->group(function () {
        Route::get('/', function () {
            if (Auth::user()->role !== 'MEMBER') abort(403);
            return app(UserController::class)->index();
        })->name('users.index');

        Route::get('/create', function () {
            if (Auth::user()->role !== 'MEMBER') abort(403);
            return app(UserController::class)->create();
        })->name('users.create');

        Route::post('/', function () {
            if (Auth::user()->role !== 'MEMBER') abort(403);
            return app(UserController::class)->store(request());
        })->name('users.store');

        Route::get('/{user}', function ($userId) {
            if (Auth::user()->role !== 'MEMBER') abort(403);
            return app(UserController::class)->show($userId);
        })->name('users.show');

        Route::get('/{user}/edit', function ($userId) {
            if (Auth::user()->role !== 'MEMBER') abort(403);
            $user = UserModel::findOrFail($userId);
            return app(UserController::class)->edit($user);
        })->name('users.edit');

        Route::patch('/{user}', function ($userId) {
            if (Auth::user()->role !== 'MEMBER') abort(403);
            $user = UserModel::findOrFail($userId);
            return app(UserController::class)->update(request(), $user);
        })->name('users.update');

        Route::delete('/{user}', function ($userId) {
            if (Auth::user()->role !== 'MEMBER') abort(403);
            $user = UserModel::findOrFail($userId);
            return app(UserController::class)->destroy($user);
        })->name('users.destroy');
    });

    Route::prefix('/books')->group(function () {
        Route::get('/', function () {
            if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
            return app(BookController::class)->index();
        })->name('books.index');

        Route::get('/create', function () {
            if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
            return app(BookController::class)->create();
        })->name('books.create');

        Route::post('/', function () {
            if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
            return app(BookController::class)->store(request());
        })->name('books.store');

        Route::get('/{book}', function ($bookId) {
            if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
            return app(BookController::class)->show($bookId);
        })->name('books.show');

        Route::get('/{book}/edit', function ($bookId) {
            if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
            $book = \App\Models\Book::findOrFail($bookId);
            return app(BookController::class)->edit($book);
        })->name('books.edit');

        Route::patch('/{book}', function ($bookId) {
            if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
            $book = \App\Models\Book::findOrFail($bookId);
            return app(BookController::class)->update(request(), $book);
        })->name('books.update');

        Route::delete('/{book}', function ($bookId) {
            if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
            $book = \App\Models\Book::findOrFail($bookId);
            return app(BookController::class)->destroy($bookId);
        })->name('books.destroy');
    });

    Route::prefix('/categories')->group(function () {
    Route::get('/', function () {
        if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
        return app(\App\Http\Controllers\CategoryController::class)->index();
    })->name('categories.index');

    Route::get('/create', function () {
        if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
        return app(\App\Http\Controllers\CategoryController::class)->create();
    })->name('categories.create');

    Route::post('/', function () {
        if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
        return app(\App\Http\Controllers\CategoryController::class)->store(request());
    })->name('categories.store');

    Route::get('/{category}', function ($categoryId) {
        if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
        return app(\App\Http\Controllers\CategoryController::class)->show($categoryId);
    })->name('categories.show');

    Route::get('/{category}/edit', function ($categoryId) {
        if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
        $category = \App\Models\Category::findOrFail($categoryId);
        return app(\App\Http\Controllers\CategoryController::class)->edit($category);
    })->name('categories.edit');

    Route::patch('/{category}', function ($categoryId) {
        if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
        $category = \App\Models\Category::findOrFail($categoryId);
        return app(\App\Http\Controllers\CategoryController::class)->update(request(), $category);
    })->name('categories.update');

    Route::delete('/{category}', function ($categoryId) {
        if (Auth::user()->role !== 'MEMBER') abort(403, 'Akses ditolak');
        return app(\App\Http\Controllers\CategoryController::class)->destroy($categoryId);
    })->name('categories.destroy');
});


});

require __DIR__.'/auth.php';
