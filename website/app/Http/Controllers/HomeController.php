<?php

namespace App\Http\Controllers;

use App\Listings\ListingCardData;
use App\Models\Listing;
use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        /** @var FilesystemAdapter $disk */
        $disk = Storage::disk('public');

        $featuredListings = Listing::query()
            ->published()
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->limit(8)
            ->get(ListingCardData::COLUMNS)
            ->map(static fn (Listing $listing): array => ListingCardData::fromListing($listing, $disk))
            ->all();

        return Inertia::render('welcome', [
            'featuredListings' => $featuredListings,
        ]);
    }
}
