<?php
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UserController;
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

    // Routes untuk MEMBER, prefix tidak boleh 'dashboard'
    Route::prefix('/users')->group(function () {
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
});

require __DIR__.'/auth.php';
