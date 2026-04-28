<?php

use App\Http\Controllers\ClientController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
});

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::resource('clients', ClientController::class);
    Route::resource('projects', ProjectController::class);

    Route::resource('invoices', InvoiceController::class);
    Route::post('invoices/{invoice}/mark-sent', [InvoiceController::class, 'markAsSent'])
        ->name('invoices.markSent');
    Route::post('invoices/{invoice}/mark-paid', [InvoiceController::class, 'markAsPaid'])
        ->name('invoices.markPaid');
    Route::get('invoices/{invoice}/pdf', [InvoiceController::class, 'downloadPdf'])
        ->name('invoices.pdf');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::post('/demo-login', function () {
    $user = \App\Models\User::where('email', 'demo@freelancehub.test')->first();
    if (! $user) {
        return back()->with('error', 'Demo account not available.');
    }
    auth()->login($user);
    return redirect()->route('dashboard');
})->name('demo.login');

require __DIR__.'/auth.php';
