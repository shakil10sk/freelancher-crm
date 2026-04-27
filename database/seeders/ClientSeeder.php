<?php

namespace Database\Seeders;

use App\Enums\ClientStatus;
use App\Enums\InvoiceStatus;
use App\Enums\ProjectStatus;
use App\Models\Client;
use App\Models\Invoice;
use App\Models\InvoiceItem;
use App\Models\Project;
use App\Models\User;
use Faker\Factory as Faker;
use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    private const COMPANY_NAMES = [
        'Acme Design Co.', 'Northwind Studios', 'Pinecone Labs', 'Bluefin Software',
        'Riverstone Media', 'Cobalt & Co.', 'Maple Forge', 'Lighthouse Digital',
        'Cascade Works', 'Sunfish Creative', 'Hollow Pine Agency', 'Tidewater Tech',
        'Ironwood Studio', 'Everline Partners', 'Quartz Hill Group',
    ];

    private const PROJECT_NAMES = [
        'Website Redesign', 'Mobile App MVP', 'API Integration', 'Brand Refresh',
        'Dashboard Build', 'Marketing Site Launch', 'Internal Tools Build',
        'Customer Portal', 'Data Migration', 'E-commerce Replatform',
    ];

    private const INVOICE_LINE_DESCRIPTIONS = [
        'Design discovery and research',
        'Frontend development - 20 hours',
        'Backend API development',
        'Project management',
        'QA and testing',
        'UX consultation',
        'Brand strategy session',
        'Wireframes and prototypes',
        'Deployment and DevOps',
        'Code review and optimization',
        'Content migration',
        'Stakeholder workshop',
    ];

    public function run(): void
    {
        $faker = Faker::create();
        $demo = User::where('email', 'demo@freelancehub.test')->firstOrFail();

        // Run all queries unscoped — seeders don't have an authenticated user.
        auth()->logout();

        $companies = collect(self::COMPANY_NAMES)->shuffle()->values();

        for ($i = 0; $i < 10; $i++) {
            $company = $companies[$i] ?? $faker->company();
            $status = $i < 8 ? ClientStatus::Active : ClientStatus::Archived;

            $client = Client::withoutGlobalScopes()->create([
                'user_id' => $demo->id,
                'name' => $faker->name(),
                'email' => $faker->safeEmail(),
                'phone' => $faker->phoneNumber(),
                'company' => $company,
                'address' => $faker->address(),
                'notes' => $faker->boolean(40) ? $faker->paragraph(2) : null,
                'status' => $status,
            ]);

            $projectCount = rand(1, 3);
            for ($p = 0; $p < $projectCount; $p++) {
                $projectStatus = $this->weightedProjectStatus();
                $startDate = $faker->dateTimeBetween('-6 months', '+1 month');
                $endDate = (clone $startDate)->modify('+'.rand(30, 120).' days');

                $project = Project::withoutGlobalScopes()->create([
                    'user_id' => $demo->id,
                    'client_id' => $client->id,
                    'name' => $faker->randomElement(self::PROJECT_NAMES),
                    'description' => $faker->paragraph(3),
                    'status' => $projectStatus,
                    'start_date' => $startDate,
                    'end_date' => $endDate,
                    'budget' => $faker->numberBetween(2000, 25000),
                ]);

                if (in_array($projectStatus, [ProjectStatus::Completed, ProjectStatus::InProgress])) {
                    $invoiceCount = rand(1, 3);
                    for ($inv = 0; $inv < $invoiceCount; $inv++) {
                        $this->createInvoice($faker, $demo->id, $client->id, $project->id);
                    }
                }
            }
        }
    }

    private function weightedProjectStatus(): ProjectStatus
    {
        $roll = rand(1, 100);
        return match (true) {
            $roll <= 40 => ProjectStatus::InProgress,
            $roll <= 70 => ProjectStatus::Completed,
            $roll <= 90 => ProjectStatus::Planning,
            default => ProjectStatus::OnHold,
        };
    }

    private function weightedInvoiceStatus(): InvoiceStatus
    {
        $roll = rand(1, 100);
        return match (true) {
            $roll <= 50 => InvoiceStatus::Paid,
            $roll <= 80 => InvoiceStatus::Sent,
            $roll <= 95 => InvoiceStatus::Draft,
            default => InvoiceStatus::Overdue,
        };
    }

    private function createInvoice($faker, int $userId, int $clientId, int $projectId): void
    {
        $issueDate = $faker->dateTimeBetween('-6 months', 'now');
        $dueDate = (clone $issueDate)->modify('+30 days');
        $status = $this->weightedInvoiceStatus();
        $paidDate = $status === InvoiceStatus::Paid
            ? $faker->dateTimeBetween($issueDate, 'now')
            : null;

        $invoice = Invoice::withoutGlobalScopes()->create([
            'user_id' => $userId,
            'client_id' => $clientId,
            'project_id' => $projectId,
            'invoice_number' => $this->nextInvoiceNumber($userId),
            'amount' => 0,
            'status' => $status,
            'issue_date' => $issueDate,
            'due_date' => $dueDate,
            'paid_date' => $paidDate,
            'notes' => $faker->boolean(30) ? $faker->sentence() : null,
        ]);

        $itemCount = rand(2, 5);
        $total = 0;
        for ($i = 0; $i < $itemCount; $i++) {
            $quantity = $faker->randomFloat(2, 1, 40);
            $rate = $faker->randomElement([75, 100, 125, 150, 200]);
            $amount = round($quantity * $rate, 2);
            $total += $amount;

            InvoiceItem::create([
                'invoice_id' => $invoice->id,
                'description' => $faker->randomElement(self::INVOICE_LINE_DESCRIPTIONS),
                'quantity' => $quantity,
                'rate' => $rate,
                'amount' => $amount,
            ]);
        }

        $invoice->update(['amount' => $total]);
    }

    private function nextInvoiceNumber(int $userId): string
    {
        $count = Invoice::withoutGlobalScopes()
            ->where('user_id', $userId)
            ->count();
        return sprintf('INV-%d-%06d', $userId, $count + 1);
    }
}
