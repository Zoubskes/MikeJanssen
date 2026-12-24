<?php

namespace App\Http\Controllers\Listings;

use App\Http\Controllers\Controller;
use App\Models\Listing;
use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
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

        /** @var FilesystemAdapter $disk */
        $disk = Storage::disk('public');

        $listings = Listing::query()
            ->where('published_at', '<=', now())
            ->when($category !== null, static fn ($query) => $query->where('category', $category))
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->get(['title', 'slug', 'city', 'category', 'cover_image_path', 'cover_image_alt'])
            ->map(static fn (Listing $listing): array => [
                'title' => $listing->title,
                'slug' => $listing->slug,
                'city' => $listing->city,
                'category' => $listing->category,
                'coverImage' => $listing->cover_image_path === null
                    ? null
                    : [
                        'url' => $disk->url($listing->cover_image_path),
                        'alt' => $listing->cover_image_alt ?? '',
                    ],
            ])
            ->all();

        return Inertia::render('public/listings/index', [
            'activeCategory' => $category,
            'title' => 'Vastgoedaanbod',
            'listings' => $listings,
        ]);
    }
}
