<?php

namespace App\Models;

use App\Enums\InvoiceStatus;
use App\Models\Concerns\BelongsToUser;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Invoice extends Model
{
    use BelongsToUser, HasFactory;

    protected $fillable = [
        'client_id',
        'project_id',
        'invoice_number',
        'amount',
        'status',
        'issue_date',
        'due_date',
        'paid_date',
        'notes',
    ];

    protected $casts = [
        'status' => InvoiceStatus::class,
        'issue_date' => 'date',
        'due_date' => 'date',
        'paid_date' => 'date',
        'amount' => 'decimal:2',
    ];

    public function client(): BelongsTo
    {
        return $this->belongsTo(Client::class);
    }

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(InvoiceItem::class);
    }

    public function recalculateAmount(): void
    {
        $total = $this->items()->sum('amount');
        $this->update(['amount' => $total]);
    }

    public static function generateInvoiceNumber(?int $userId = null): string
    {
        $userId = $userId ?? auth()->id();

        $count = static::withoutGlobalScopes()
            ->where('user_id', $userId)
            ->count();

        return sprintf('INV-%d-%06d', $userId, $count + 1);
    }
}
