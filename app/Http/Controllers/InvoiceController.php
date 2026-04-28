<?php

namespace App\Http\Controllers;

use App\Enums\InvoiceStatus;
use App\Http\Requests\StoreInvoiceRequest;
use App\Http\Requests\UpdateInvoiceRequest;
use App\Models\Client;
use App\Models\Invoice;
use App\Models\Project;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class InvoiceController extends Controller
{
    public function index(Request $request)
    {
        $query = Invoice::query()->with([
            'client:id,name,company',
            'project:id,name',
        ]);

        if ($status = $request->input('status')) {
            $query->where('status', $status);
        }

        $invoices = $query->orderByDesc('issue_date')->paginate(15)->withQueryString();

        $userInvoices = Invoice::query();
        $totals = [
            'revenue' => (float) (clone $userInvoices)->where('status', InvoiceStatus::Paid)->sum('amount'),
            'outstanding' => (float) (clone $userInvoices)
                ->whereIn('status', [InvoiceStatus::Sent, InvoiceStatus::Overdue])
                ->sum('amount'),
            'overdue_count' => (int) (clone $userInvoices)->where('status', InvoiceStatus::Overdue)->count(),
        ];

        return Inertia::render('Invoices/Index', [
            'invoices' => $invoices,
            'filters' => [
                'status' => $request->input('status', ''),
            ],
            'statusOptions' => InvoiceStatus::options(),
            'totals' => $totals,
        ]);
    }

    public function create(Request $request)
    {
        return Inertia::render('Invoices/Create', [
            'clients' => Client::orderBy('name')->get(['id', 'name']),
            'projects' => Project::with('client:id,name')->orderBy('name')->get(['id', 'name', 'client_id']),
            'statusOptions' => InvoiceStatus::options(),
            'preselectedClientId' => $request->integer('client_id') ?: null,
            'preselectedProjectId' => $request->integer('project_id') ?: null,
            'nextInvoiceNumber' => Invoice::generateInvoiceNumber(),
        ]);
    }

    public function store(StoreInvoiceRequest $request)
    {
        $invoice = DB::transaction(function () use ($request) {
            $data = $request->validated();
            $items = $data['items'];
            unset($data['items']);

            $data['invoice_number'] = Invoice::generateInvoiceNumber();
            $data['amount'] = 0;

            $invoice = Invoice::create($data);

            foreach ($items as $row) {
                $invoice->items()->create([
                    'description' => $row['description'],
                    'quantity' => $row['quantity'],
                    'rate' => $row['rate'],
                ]);
            }

            $invoice->recalculateAmount();

            return $invoice;
        });

        return redirect()->route('invoices.show', $invoice)->with('success', 'Invoice created.');
    }

    public function show(Invoice $invoice)
    {
        $invoice->load([
            'client',
            'project:id,name',
            'items',
            'user:id,name,company_name,email,timezone,currency',
        ]);

        return Inertia::render('Invoices/Show', [
            'invoice' => $invoice,
        ]);
    }

    public function edit(Invoice $invoice)
    {
        $invoice->load('items');

        return Inertia::render('Invoices/Edit', [
            'invoice' => $invoice,
            'clients' => Client::orderBy('name')->get(['id', 'name']),
            'projects' => Project::with('client:id,name')->orderBy('name')->get(['id', 'name', 'client_id']),
            'statusOptions' => InvoiceStatus::options(),
        ]);
    }

    public function update(UpdateInvoiceRequest $request, Invoice $invoice)
    {
        DB::transaction(function () use ($request, $invoice) {
            $data = $request->validated();
            $items = $data['items'];
            unset($data['items']);

            $invoice->update($data);

            $invoice->items()->delete();
            foreach ($items as $row) {
                $invoice->items()->create([
                    'description' => $row['description'],
                    'quantity' => $row['quantity'],
                    'rate' => $row['rate'],
                ]);
            }

            $invoice->recalculateAmount();
        });

        return redirect()->route('invoices.show', $invoice)->with('success', 'Invoice updated.');
    }

    public function destroy(Invoice $invoice)
    {
        $invoice->delete();

        return redirect()->route('invoices.index')->with('success', 'Invoice deleted.');
    }

    public function markAsSent(Invoice $invoice)
    {
        $invoice->update(['status' => InvoiceStatus::Sent]);

        return back()->with('success', 'Invoice marked as sent.');
    }

    public function markAsPaid(Invoice $invoice)
    {
        $invoice->update([
            'status' => InvoiceStatus::Paid,
            'paid_date' => now()->toDateString(),
        ]);

        return back()->with('success', 'Invoice marked as paid.');
    }

    public function downloadPdf(Invoice $invoice)
    {
        $invoice->load(['client', 'project:id,name', 'items', 'user']);

        $pdf = Pdf::loadView('invoices.pdf', ['invoice' => $invoice]);

        return $pdf->download("{$invoice->invoice_number}.pdf");
    }
}
