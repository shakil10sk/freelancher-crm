<?php

namespace App\Http\Controllers;

use App\Models\Invoice;
use Illuminate\Http\Request;

class InvoiceController extends Controller
{
    public function index(Request $request) { abort(501, 'Not implemented yet'); }
    public function create() { abort(501); }
    public function store(Request $request) { abort(501); }
    public function show(Invoice $invoice) { abort(501); }
    public function edit(Invoice $invoice) { abort(501); }
    public function update(Request $request, Invoice $invoice) { abort(501); }
    public function destroy(Invoice $invoice) { abort(501); }
    public function markAsSent(Invoice $invoice) { abort(501); }
    public function markAsPaid(Invoice $invoice) { abort(501); }
    public function downloadPdf(Invoice $invoice) { abort(501); }
}
