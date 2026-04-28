<?php

namespace Tests\Feature;

use App\Models\Client;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_from_dashboard(): void
    {
        $this->get('/dashboard')->assertRedirect('/login');
    }

    public function test_dashboard_loads_with_stats_for_authenticated_user(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $client = Client::create(['name' => 'Test', 'status' => 'active']);
        $client->invoices()->create([
            'user_id' => $user->id,
            'invoice_number' => 'INV-1-000001',
            'amount' => 1000,
            'status' => 'paid',
            'issue_date' => now(),
            'due_date' => now()->addDays(30),
            'paid_date' => now(),
        ]);

        $response = $this->get('/dashboard');

        $response->assertOk();
        $response->assertInertia(
            fn ($page) => $page
                ->component('Dashboard')
                ->where('stats.totalRevenue', 1000)
                ->where('stats.activeClients', 1)
                ->has('monthlyRevenue', 6)
                ->has('projectStatusBreakdown', 4)
        );
    }

    public function test_dashboard_only_counts_current_users_data(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();

        $this->actingAs($user1);
        $client = Client::create(['name' => 'Test', 'status' => 'active']);
        $client->invoices()->create([
            'user_id' => $user1->id,
            'invoice_number' => 'INV-' . $user1->id . '-000001',
            'amount' => 5000,
            'status' => 'paid',
            'issue_date' => now(),
            'due_date' => now()->addDays(30),
            'paid_date' => now(),
        ]);

        $this->actingAs($user2);
        $response = $this->get('/dashboard');

        $response->assertInertia(
            fn ($page) => $page
                ->where('stats.totalRevenue', 0)
                ->where('stats.activeClients', 0)
        );
    }
}
