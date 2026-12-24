<?php

namespace App\Http\Controllers\Listings;

use App\Http\Controllers\Controller;
use App\Models\Listing;
use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ShowController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(string $slug): Response
    {
        $listing = Listing::query()
            ->published()
            ->where('slug', $slug)
            ->firstOrFail([
                'title',
                'slug',
                'city',
                'category',
                'cover_image_path',
                'cover_image_alt',
                'offer_type',
                'price_kind',
                'price_amount_cents',
                'description',
                'features',
            ]);

        /** @var FilesystemAdapter $disk */
        $disk = Storage::disk('public');

        return Inertia::render('public/listings/show', [
            'title' => $listing->title,
            'listing' => [
                'title' => $listing->title,
                'slug' => $listing->slug,
                'city' => $listing->city,
                'category' => $listing->category,
                'description' => $listing->description,
                'features' => $listing->features ?? [],
                'coverImage' => $listing->cover_image_path === null
                    ? null
                    : [
                        'url' => $disk->url($listing->cover_image_path),
                        'alt' => $listing->cover_image_alt ?? '',
                    ],
                'offerType' => $listing->offer_type,
                'price' => $listing->price_kind === null
                    ? null
                    : [
                        'kind' => $listing->price_kind,
                        'amountCents' => $listing->price_amount_cents,
                    ],
            ],
        ]);
    }
}
