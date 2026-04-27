<?php

namespace App\Console\Commands;

use App\Models\Client;
use App\Models\Invoice;
use App\Models\Project;
use App\Models\User;
use Database\Seeders\ClientSeeder;
use Illuminate\Console\Command;

class ResetDemoData extends Command
{
    protected $signature = 'demo:reset';

    protected $description = 'Wipe and re-seed all data for the demo user';

    public function handle(): int
    {
        $demo = User::where('email', 'demo@freelancehub.test')->first();

        if (! $demo) {
            $this->error('Demo user not found. Run db:seed first.');
            return self::FAILURE;
        }

        $this->info("Resetting data for {$demo->email}...");

        Invoice::withoutGlobalScopes()->where('user_id', $demo->id)->delete();
        Project::withoutGlobalScopes()->where('user_id', $demo->id)->delete();
        Client::withoutGlobalScopes()->where('user_id', $demo->id)->delete();

        $this->call('db:seed', ['--class' => ClientSeeder::class]);

        $this->info('Demo data reset complete.');
        return self::SUCCESS;
    }
}
