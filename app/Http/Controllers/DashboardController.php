<?php

namespace App\Http\Controllers;

use App\Enums\ClientStatus;
use App\Enums\InvoiceStatus;
use App\Enums\ProjectStatus;
use App\Models\Client;
use App\Models\Invoice;
use App\Models\Project;
use Carbon\Carbon;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $now = now();

        $totalRevenue = (float) Invoice::where('status', InvoiceStatus::Paid)->sum('amount');

        $outstanding = (float) Invoice::whereIn('status', [InvoiceStatus::Sent, InvoiceStatus::Overdue])
            ->sum('amount');

        $activeProjects = Project::where('status', ProjectStatus::InProgress)->count();
        $activeClients = Client::where('status', ClientStatus::Active)->count();

        $monthlyRevenue = $this->monthlyRevenue();

        $projectStatusBreakdown = $this->projectStatusBreakdown();

        $recentInvoices = Invoice::with('client:id,name')
            ->orderByDesc('issue_date')
            ->limit(5)
            ->get(['id', 'invoice_number', 'amount', 'status', 'issue_date', 'client_id']);

        $upcomingDeadlines = Project::with('client:id,name')
            ->whereBetween('end_date', [$now->toDateString(), $now->copy()->addDays(14)->toDateString()])
            ->whereIn('status', [ProjectStatus::Planning, ProjectStatus::InProgress])
            ->orderBy('end_date')
            ->limit(5)
            ->get(['id', 'name', 'end_date', 'status', 'client_id']);

        return Inertia::render('Dashboard', [
            'stats' => [
                'totalRevenue' => $totalRevenue,
                'outstanding' => $outstanding,
                'activeProjects' => $activeProjects,
                'activeClients' => $activeClients,
            ],
            'monthlyRevenue' => $monthlyRevenue,
            'projectStatusBreakdown' => $projectStatusBreakdown,
            'recentInvoices' => $recentInvoices,
            'upcomingDeadlines' => $upcomingDeadlines,
        ]);
    }

    private function monthlyRevenue(): array
    {
        $start = now()->startOfMonth()->subMonths(5);
        $months = [];
        $cursor = $start->copy();

        for ($i = 0; $i < 6; $i++) {
            $months[$cursor->format('Y-m')] = [
                'month' => $cursor->format('M Y'),
                'total' => 0,
            ];
            $cursor->addMonth();
        }

        $rows = Invoice::where('status', InvoiceStatus::Paid)
            ->where('paid_date', '>=', $start->toDateString())
            ->get(['amount', 'paid_date']);

        foreach ($rows as $row) {
            $key = Carbon::parse($row->paid_date)->format('Y-m');
            if (isset($months[$key])) {
                $months[$key]['total'] += (float) $row->amount;
            }
        }

        return array_values($months);
    }

    private function projectStatusBreakdown(): array
    {
        $counts = Project::query()
            ->selectRaw('status, COUNT(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status')
            ->toArray();

        $result = [];
        foreach (ProjectStatus::cases() as $case) {
            $result[] = [
                'status' => $case->value,
                'label' => $case->label(),
                'count' => (int) ($counts[$case->value] ?? 0),
            ];
        }

        return $result;
    }
}
