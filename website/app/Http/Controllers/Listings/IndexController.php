<?php

namespace App\Http\Controllers\Listings;

use App\Http\Controllers\Controller;
use App\Models\Listing;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class IndexController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request): Response
    {
        $category = $request->query()['categorie'] ?? null;

        if (! in_array($category, ['wonen', 'bedrijfsmatig', 'agrarisch'], true)) {
            $category = null;
        }

        $listings = Listing::query()
            ->where('published_at', '<=', now())
            ->when($category !== null, static fn ($query) => $query->where('category', $category))
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->get(['title', 'slug', 'city', 'category'])
            ->map(static fn (Listing $listing): array => [
                'title' => $listing->title,
                'slug' => $listing->slug,
                'city' => $listing->city,
                'category' => $listing->category,
            ])
            ->all();

        return Inertia::render('public/listings/index', [
            'activeCategory' => $category,
            'title' => 'Vastgoedaanbod',
            'listings' => $listings,
        ]);
    }
}
