<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>{{ $invoice->invoice_number }}</title>
    <style>
        * { box-sizing: border-box; }
        body {
            font-family: 'Helvetica', sans-serif;
            font-size: 12px;
            color: #1f2937;
            margin: 0;
            padding: 0;
        }
        .container { padding: 40px; }
        .header {
            display: table;
            width: 100%;
            margin-bottom: 30px;
            border-bottom: 2px solid #111827;
            padding-bottom: 20px;
        }
        .header-left, .header-right {
            display: table-cell;
            vertical-align: top;
        }
        .header-right { text-align: right; }
        .invoice-title {
            font-size: 28px;
            font-weight: bold;
            letter-spacing: 1px;
            margin: 0 0 6px 0;
        }
        .invoice-number {
            color: #6b7280;
            font-size: 13px;
        }
        .company-name {
            font-size: 16px;
            font-weight: bold;
            margin: 0 0 4px 0;
        }
        .meta-row {
            display: table;
            width: 100%;
            margin: 30px 0;
        }
        .meta-col {
            display: table-cell;
            width: 33%;
            vertical-align: top;
            padding-right: 16px;
        }
        .meta-label {
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #6b7280;
            margin-bottom: 4px;
        }
        .meta-value { font-size: 13px; }
        .bill-to {
            background: #f9fafb;
            padding: 14px;
            border-radius: 4px;
        }
        .status-badge {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 12px;
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-weight: bold;
        }
        .status-paid { background: #d1fae5; color: #065f46; }
        .status-sent { background: #dbeafe; color: #1e40af; }
        .status-draft { background: #e5e7eb; color: #374151; }
        .status-overdue { background: #fee2e2; color: #991b1b; }
        table.items {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }
        table.items th {
            background: #111827;
            color: #fff;
            padding: 10px;
            text-align: left;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        table.items th.text-right,
        table.items td.text-right { text-align: right; }
        table.items td {
            padding: 10px;
            border-bottom: 1px solid #e5e7eb;
        }
        .totals {
            margin-top: 16px;
            float: right;
            width: 280px;
        }
        .totals-row {
            display: table;
            width: 100%;
            padding: 6px 0;
        }
        .totals-label, .totals-value {
            display: table-cell;
        }
        .totals-value { text-align: right; }
        .grand-total {
            border-top: 2px solid #111827;
            padding-top: 10px;
            margin-top: 4px;
            font-size: 16px;
            font-weight: bold;
        }
        .notes {
            margin-top: 80px;
            padding-top: 16px;
            border-top: 1px solid #e5e7eb;
            color: #4b5563;
            font-size: 11px;
            white-space: pre-line;
        }
    </style>
</head>
<body>
<div class="container">
    <div class="header">
        <div class="header-left">
            <p class="company-name">{{ $invoice->user->company_name ?: $invoice->user->name }}</p>
            <div>{{ $invoice->user->email }}</div>
        </div>
        <div class="header-right">
            <h1 class="invoice-title">INVOICE</h1>
            <div class="invoice-number">{{ $invoice->invoice_number }}</div>
            <div style="margin-top: 8px;">
                <span class="status-badge status-{{ $invoice->status->value }}">
                    {{ $invoice->status->label() }}
                </span>
            </div>
        </div>
    </div>

    <div class="meta-row">
        <div class="meta-col">
            <div class="meta-label">Bill To</div>
            <div class="bill-to">
                <strong>{{ $invoice->client->name }}</strong><br>
                @if ($invoice->client->company)
                    {{ $invoice->client->company }}<br>
                @endif
                @if ($invoice->client->email)
                    {{ $invoice->client->email }}<br>
                @endif
                @if ($invoice->client->address)
                    <span style="white-space: pre-line;">{{ $invoice->client->address }}</span>
                @endif
            </div>
        </div>
        <div class="meta-col">
            <div class="meta-label">Issue Date</div>
            <div class="meta-value">{{ $invoice->issue_date->format('M j, Y') }}</div>
            <div class="meta-label" style="margin-top: 14px;">Due Date</div>
            <div class="meta-value">{{ $invoice->due_date->format('M j, Y') }}</div>
        </div>
        <div class="meta-col">
            @if ($invoice->project)
                <div class="meta-label">Project</div>
                <div class="meta-value">{{ $invoice->project->name }}</div>
            @endif
            @if ($invoice->paid_date)
                <div class="meta-label" style="margin-top: 14px;">Paid On</div>
                <div class="meta-value">{{ $invoice->paid_date->format('M j, Y') }}</div>
            @endif
        </div>
    </div>

    <table class="items">
        <thead>
            <tr>
                <th>Description</th>
                <th class="text-right" style="width: 80px;">Qty</th>
                <th class="text-right" style="width: 100px;">Rate</th>
                <th class="text-right" style="width: 110px;">Amount</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($invoice->items as $item)
                <tr>
                    <td>{{ $item->description }}</td>
                    <td class="text-right">{{ rtrim(rtrim(number_format($item->quantity, 2), '0'), '.') }}</td>
                    <td class="text-right">${{ number_format($item->rate, 2) }}</td>
                    <td class="text-right">${{ number_format($item->amount, 2) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <div class="totals">
        <div class="totals-row grand-total">
            <span class="totals-label">Total</span>
            <span class="totals-value">${{ number_format($invoice->amount, 2) }}</span>
        </div>
    </div>

    <div style="clear: both;"></div>

    @if ($invoice->notes)
        <div class="notes">
            <strong>Notes</strong><br>
            {{ $invoice->notes }}
        </div>
    @endif
</div>
</body>
</html>
