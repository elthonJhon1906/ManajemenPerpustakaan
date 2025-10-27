<?php

namespace App\Http\Requests;

use App\Models\UserModel;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProfileUpdateRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'username' => ['required', 'string', 'max:100', Rule::unique('users')->ignore($this->user()->id)],
            'name' => ['required', 'string', 'max:100'],
            'email' => [
                'required',
                'string',
                'lowercase',
                'email',
                'max:100',
                Rule::unique('users')->ignore($this->user()->id),
            ],
            'phone_number' => ['required', 'string', 'max:15'],
            'citizen_id' => [
                'required',
                'string',
                'max:20',
                Rule::unique('users')->ignore($this->user()->id)
            ],
        ];
    }
}
