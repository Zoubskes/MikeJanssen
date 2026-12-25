<?php

namespace App\Http\Requests;

use App\Inquiries\InquiryTopic;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Enum;

class StoreInquiryRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:254'],
            'message' => ['required', 'string', 'max:3000'],
            'topic' => ['nullable', 'string', Rule::enum(InquiryTopic::class)],
            'phone' => ['nullable', 'string', 'max:40'],
            'listing_slug' => ['nullable', 'string', 'max:255'],
            'submission_id' => ['required', 'uuid'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Vul uw naam in.',
            'name.max' => 'Uw naam mag maximaal :max tekens bevatten.',
            'email.required' => 'Vul uw e-mailadres in.',
            'email.email' => 'Vul een geldig e-mailadres in.',
            'email.max' => 'Uw e-mailadres mag maximaal :max tekens bevatten.',
            'message.required' => 'Vul uw bericht in.',
            'message.max' => 'Uw bericht mag maximaal :max tekens bevatten.',
            'topic.'.Enum::class => 'Kies een geldig onderwerp.',
            'phone.max' => 'Uw telefoonnummer mag maximaal :max tekens bevatten.',
        ];
    }
}
