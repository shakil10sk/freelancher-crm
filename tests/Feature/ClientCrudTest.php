<?php

namespace Tests\Feature;

use App\Models\Client;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ClientCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_create_a_client(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post('/clients', [
            'name' => 'Acme Corp',
            'email' => 'contact@acme.test',
            'phone' => '555-1234',
            'company' => 'Acme',
            'address' => '123 Main',
            'notes' => null,
            'status' => 'active',
        ]);

        $response->assertRedirect('/clients');
        $this->assertDatabaseHas('clients', [
            'user_id' => $user->id,
            'name' => 'Acme Corp',
        ]);
    }

    public function test_user_can_update_their_client(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $client = Client::create([
            'name' => 'Original',
            'status' => 'active',
        ]);

        $response = $this->put("/clients/{$client->id}", [
            'name' => 'Updated',
            'email' => null,
            'phone' => null,
            'company' => null,
            'address' => null,
            'notes' => null,
            'status' => 'active',
        ]);

        $response->assertRedirect("/clients/{$client->id}");
        $this->assertDatabaseHas('clients', [
            'id' => $client->id,
            'name' => 'Updated',
        ]);
    }

    public function test_user_can_delete_a_client_without_invoices(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $client = Client::create(['name' => 'Delete me', 'status' => 'active']);

        $response = $this->delete("/clients/{$client->id}");

        $response->assertRedirect('/clients');
        $this->assertDatabaseMissing('clients', ['id' => $client->id]);
    }

    public function test_user_cannot_see_other_users_clients(): void
    {
        $owner = User::factory()->create();
        $intruder = User::factory()->create();

        $this->actingAs($owner);
        Client::create(['name' => 'Owner Client', 'status' => 'active']);
        $this->assertCount(1, Client::all());

        $this->actingAs($intruder);
        $this->assertCount(0, Client::all());

        $response = $this->get('/clients');
        $response->assertOk();
        $response->assertInertia(
            fn ($page) => $page
                ->component('Clients/Index')
                ->where('clients.data', [])
        );
    }

    public function test_destroy_blocks_clients_with_invoices(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $client = Client::create(['name' => 'Has invoices', 'status' => 'active']);
        $client->invoices()->create([
            'user_id' => $user->id,
            'invoice_number' => 'INV-1-000001',
            'amount' => 100,
            'status' => 'sent',
            'issue_date' => now(),
            'due_date' => now()->addDays(30),
        ]);

        $response = $this->delete("/clients/{$client->id}");

        $response->assertRedirect();
        $response->assertSessionHas('error');
        $this->assertDatabaseHas('clients', ['id' => $client->id]);
    }
}
