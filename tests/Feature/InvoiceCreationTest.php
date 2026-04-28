<?php

namespace Tests\Feature;

use App\Models\Client;
use App\Models\Invoice;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class InvoiceCreationTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_create_invoice_with_line_items(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $client = Client::create(['name' => 'Bill To', 'status' => 'active']);

        $response = $this->post('/invoices', [
            'client_id' => $client->id,
            'project_id' => null,
            'status' => 'sent',
            'issue_date' => '2026-04-01',
            'due_date' => '2026-05-01',
            'paid_date' => null,
            'notes' => 'Thanks',
            'items' => [
                ['description' => 'Design', 'quantity' => '10', 'rate' => '125'],
                ['description' => 'Dev', 'quantity' => '5', 'rate' => '150'],
            ],
        ]);

        $invoice = Invoice::first();
        $this->assertNotNull($invoice);
        $response->assertRedirect("/invoices/{$invoice->id}");

        // 10 * 125 + 5 * 150 = 1250 + 750 = 2000
        $this->assertEquals(2000.00, (float) $invoice->amount);
        $this->assertCount(2, $invoice->items);
        $this->assertEquals(1250.00, (float) $invoice->items->firstWhere('description', 'Design')->amount);
    }

    public function test_invoice_creation_requires_at_least_one_item(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $client = Client::create(['name' => 'X', 'status' => 'active']);

        $response = $this->post('/invoices', [
            'client_id' => $client->id,
            'status' => 'draft',
            'issue_date' => '2026-04-01',
            'due_date' => '2026-04-30',
            'items' => [],
        ]);

        $response->assertSessionHasErrors('items');
    }

    public function test_invoice_number_is_auto_generated_per_user(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $client = Client::create(['name' => 'C', 'status' => 'active']);

        $payload = [
            'client_id' => $client->id,
            'status' => 'draft',
            'issue_date' => '2026-04-01',
            'due_date' => '2026-04-30',
            'items' => [['description' => 'work', 'quantity' => '1', 'rate' => '100']],
        ];

        $this->post('/invoices', $payload);
        $this->post('/invoices', $payload);

        $invoices = Invoice::orderBy('id')->get();
        $this->assertEquals("INV-{$user->id}-000001", $invoices[0]->invoice_number);
        $this->assertEquals("INV-{$user->id}-000002", $invoices[1]->invoice_number);
    }
}
