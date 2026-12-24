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
        $queryParameters = $request->query();

        $requestedPage = filter_var(
            $queryParameters['pagina'] ?? null,
            FILTER_VALIDATE_INT,
            ['options' => ['min_range' => 1]],
        ) ?: 1;

        $category = $queryParameters['categorie'] ?? null;

        if (! in_array($category, ['wonen', 'bedrijfsmatig', 'agrarisch'], true)) {
            $category = null;
        }

        $city = $queryParameters['plaats'] ?? null;
        $city = is_string($city) ? trim($city) : '';
        $city = $city === '' ? null : $city;

        $offer = $queryParameters['aanbod'] ?? null;

        if (! in_array($offer, ['koop', 'huur'], true)) {
            $offer = null;
        }

        $sort = $queryParameters['sortering'] ?? null;

        if (! in_array($sort, ['newest', 'oldest', 'price_asc', 'price_desc'], true)) {
            $sort = 'newest';
        }

        /** @var FilesystemAdapter $disk */
        $disk = Storage::disk('public');

        $listingsQuery = Listing::query()
            ->published()
            ->when($category !== null, static fn ($query) => $query->where('category', $category))
            ->when($city !== null, static fn ($query) => $query->where('city', $city))
            ->when($offer !== null, static fn ($query) => $query->where('offer_type', $offer));

        $perPage = 12;
        $total = $listingsQuery->count();
        $lastPage = max(1, (int) ceil($total / $perPage));
        $page = min($requestedPage, $lastPage);

        if ($sort === 'price_asc' || $sort === 'price_desc') {
            $priceDirection = $sort === 'price_desc' ? 'desc' : 'asc';

            $listingsQuery->orderByRaw(<<<'SQL'
                CASE
                    WHEN price_amount_cents IS NULL THEN 3
                    WHEN price_kind = 'asking' THEN 0
                    WHEN price_kind = 'monthly' THEN 1
                    WHEN price_kind = 'square_meter_year' THEN 2
                    ELSE 3
                END
                SQL)
                ->orderByRaw("CASE WHEN price_kind IN ('asking', 'monthly', 'square_meter_year') THEN price_amount_cents END {$priceDirection}");
        }

        $paginator = $listingsQuery
            ->orderBy('published_at', $sort === 'oldest' ? 'asc' : 'desc')
            ->orderByDesc('id')
            ->paginate(
                $perPage,
                ['title', 'slug', 'city', 'category', 'cover_image_path', 'cover_image_alt', 'offer_type', 'price_kind', 'price_amount_cents'],
                'pagina',
                $page,
                $total,
            )
            ->through(static fn (Listing $listing): array => [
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
                'offerType' => $listing->offer_type,
                'price' => $listing->price_kind === null
                    ? null
                    : [
                        'kind' => $listing->price_kind,
                        'amountCents' => $listing->price_amount_cents,
                    ],
            ]);

        $availableCities = Listing::query()
            ->published()
            ->distinct()
            ->orderBy('city')
            ->pluck('city')
            ->all();

        return Inertia::render('public/listings/index', [
            'activeCategory' => $category,
            'title' => 'Vastgoedaanbod',
            'listings' => $paginator->items(),
            'pagination' => [
                'currentPage' => $paginator->currentPage(),
                'lastPage' => $paginator->lastPage(),
                'total' => $paginator->total(),
            ],
            'activeCity' => $city,
            'activeOffer' => $offer,
            'activeSort' => $sort,
            'availableCities' => $availableCities,
        ]);
    }
}
