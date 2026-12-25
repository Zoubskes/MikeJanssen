<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\Inquiries\StoreController;
use App\Http\Controllers\Listings\IndexController;
use App\Http\Controllers\Listings\ShowController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');

Route::get('/aanbod', IndexController::class)->name('listings.index');
Route::get('/aanbod/{slug}', ShowController::class)->name('listings.show');

Route::post('/aanvragen', StoreController::class)->name('inquiries.store');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
