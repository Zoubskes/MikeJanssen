<?php

namespace App\Http\Controllers\Inquiries;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreInquiryRequest;
use App\Models\Inquiry;
use App\Models\Listing;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class StoreController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(StoreInquiryRequest $request): RedirectResponse
    {
        $data = $request->validated();

        Inquiry::query()->firstOrCreate(
            ['submission_id' => strtolower($data['submission_id'])],
            function () use ($data): array {
                $slug = $data['listing_slug'] ?? null;
                $listingId = null;

                if ($slug !== null) {
                    $listingId = Listing::query()
                        ->published()
                        ->where('slug', $slug)
                        ->value('id');

                    if ($listingId === null) {
                        throw ValidationException::withMessages([
                            'listing_slug' => 'Dit pand is niet beschikbaar.',
                        ]);
                    }
                }

                return [
                    'listing_id' => $listingId,
                    'name' => $data['name'],
                    'email' => $data['email'],
                    'message' => $data['message'],
                    'topic' => $data['topic'] ?? null,
                    'phone' => $data['phone'] ?? null,
                ];
            },
        );

        Inertia::flash('inquirySubmitted', true);

        return back();
    }
}
