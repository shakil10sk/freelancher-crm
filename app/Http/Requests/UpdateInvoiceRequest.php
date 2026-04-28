<?php

namespace App\Http\Requests;

use App\Enums\InvoiceStatus;
use App\Models\Client;
use App\Models\Project;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Enum;

class UpdateInvoiceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'client_id' => [
                'required',
                Rule::exists((new Client)->getTable(), 'id')->where('user_id', auth()->id()),
            ],
            'project_id' => [
                'nullable',
                Rule::exists((new Project)->getTable(), 'id')->where('user_id', auth()->id()),
            ],
            'status' => ['required', new Enum(InvoiceStatus::class)],
            'issue_date' => ['required', 'date'],
            'due_date' => ['required', 'date', 'after_or_equal:issue_date'],
            'paid_date' => ['nullable', 'date'],
            'notes' => ['nullable', 'string', 'max:5000'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.id' => ['nullable', 'integer'],
            'items.*.description' => ['required', 'string', 'max:500'],
            'items.*.quantity' => ['required', 'numeric', 'min:0.01', 'max:999999.99'],
            'items.*.rate' => ['required', 'numeric', 'min:0', 'max:99999999.99'],
        ];
    }
}
