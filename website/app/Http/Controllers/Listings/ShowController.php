<?php

namespace App\Http\Controllers\Listings;

use App\Http\Controllers\Controller;
use App\Models\Listing;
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
            ->firstOrFail(['title', 'slug', 'city', 'category']);

        return Inertia::render('public/listings/show', [
            'title' => $listing->title,
            'listing' => [
                'title' => $listing->title,
                'slug' => $listing->slug,
                'city' => $listing->city,
                'category' => $listing->category,
            ],
        ]);
    }
}
