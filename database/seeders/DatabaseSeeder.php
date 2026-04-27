<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $demo = User::firstOrCreate(
            ['email' => 'demo@freelancehub.test'],
            [
                'name' => 'Demo User',
                'company_name' => 'Demo Studio',
                'password' => Hash::make('demo123'),
                'timezone' => 'America/New_York',
                'currency' => 'USD',
                'email_verified_at' => now(),
            ]
        );

        $this->call(ClientSeeder::class);
    }
}
