<?php

namespace Tests\Feature\Listings;

use App\Models\Listing;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class IndexTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_receives_published_listings_and_public_fields_without_a_valid_category(): void
    {
        $this->freezeTime();

        $publicFields = [
            'title' => 'Woonboerderij in Drunen',
            'slug' => 'woonboerderij-drunen',
            'city' => 'Drunen',
            'category' => 'wonen',
        ];

        Listing::query()->insert([
            [...$publicFields, 'published_at' => now()->subDay()],
            [...$publicFields, 'slug' => 'concept', 'published_at' => null],
            [...$publicFields, 'slug' => 'ingepland', 'published_at' => now()->addDay()],
        ]);

        foreach ([[], ['categorie' => 'onbekend'], ['categorie' => ['agrarisch']]] as $query) {
            $this->get(route('listings.index', $query))
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->component('public/listings/index')
                    ->where('title', 'Vastgoedaanbod')
                    ->where('activeCategory', null)
                    ->where('listings', [[
                        ...$publicFields,
                        'coverImage' => null,
                        'offerType' => null,
                        'price' => null,
                    ]]));
        }
    }

    public function test_category_filter_keeps_unpublished_listings_hidden(): void
    {
        $this->freezeTime();
        config(['filesystems.disks.public.url' => 'https://media.example.test/storage']);

        $publicFields = [
            'title' => 'Landbouwgrond in Veldriel',
            'slug' => 'landbouwgrond-veldriel',
            'city' => 'Veldriel',
            'category' => 'agrarisch',
        ];

        $storedFields = [
            'cover_image_path' => 'listings/landbouwgrond-veldriel.webp',
            'cover_image_alt' => 'Voorbeeldfoto van landbouwgrond',
            'offer_type' => 'koop',
            'price_kind' => 'on_request',
        ];

        Listing::query()->insert([
            [...$publicFields, ...$storedFields, 'published_at' => now()->subDay()],
            [...$publicFields, ...$storedFields, 'slug' => 'agrarisch-concept', 'published_at' => null],
            [...$publicFields, ...$storedFields, 'slug' => 'woonboerderij', 'category' => 'wonen', 'published_at' => now()->subDay()],
        ]);

        $this->get(route('listings.index', ['categorie' => 'agrarisch']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('activeCategory', 'agrarisch')
                ->where('listings', [[
                    ...$publicFields,
                    'coverImage' => [
                        'url' => 'https://media.example.test/storage/listings/landbouwgrond-veldriel.webp',
                        'alt' => 'Voorbeeldfoto van landbouwgrond',
                    ],
                    'offerType' => 'koop',
                    'price' => ['kind' => 'on_request', 'amountCents' => null],
                ]]));
    }

    public function test_guest_receives_monthly_rent_in_integer_cents(): void
    {
        Listing::query()->insert([
            'title' => 'Bedrijfspand',
            'slug' => 'bedrijfspand',
            'city' => 'Waalwijk',
            'category' => 'bedrijfsmatig',
            'published_at' => now()->subDay(),
            'offer_type' => 'huur',
            'price_kind' => 'monthly',
            'price_amount_cents' => 325050,
        ]);

        $this->get(route('listings.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('listings.0.offerType', 'huur')
                ->where('listings.0.price', ['kind' => 'monthly', 'amountCents' => 325050]));
    }

    public function test_guest_can_combine_filters_and_still_receives_all_public_city_options(): void
    {
        $this->freezeTime();

        $published = ['title' => 'Pand', 'city' => 'Veldriel', 'category' => 'agrarisch', 'offer_type' => 'koop', 'published_at' => now()];

        Listing::query()->insert([
            [...$published, 'slug' => 'grond-veldriel'],
            [...$published, 'slug' => 'grond-drongelen', 'city' => 'Drongelen'],
            [...$published, 'slug' => 'huur-veldriel', 'offer_type' => 'huur'],
            [...$published, 'slug' => 'woning-veldriel', 'category' => 'wonen'],
            [...$published, 'slug' => 'concept', 'city' => 'Waalwijk', 'published_at' => null],
        ]);

        $this->get(route('listings.index', ['categorie' => 'agrarisch', 'plaats' => ' Veldriel ', 'aanbod' => 'koop']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('activeCategory', 'agrarisch')
                ->where('activeCity', 'Veldriel')
                ->where('activeOffer', 'koop')
                ->where('availableCities', ['Drongelen', 'Veldriel'])
                ->has('listings', 1)
                ->where('listings.0.slug', 'grond-veldriel'));

        $this->get(route('listings.index', ['plaats' => 'Waalwijk', 'aanbod' => 'onbekend']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('activeCity', 'Waalwijk')
                ->where('activeOffer', null)
                ->where('availableCities', ['Drongelen', 'Veldriel'])
                ->where('pagination', ['currentPage' => 1, 'lastPage' => 1, 'total' => 0])
                ->has('listings', 0));

        $this->get(route('listings.index', ['plaats' => ['Veldriel'], 'aanbod' => ['koop']]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('activeCity', null)
                ->where('activeOffer', null)
                ->has('listings', 4));
    }

    public function test_guest_can_sort_by_publication_date_and_invalid_sorting_defaults_to_newest(): void
    {
        $this->freezeTime();

        $listing = ['title' => 'Pand', 'city' => 'Veldriel', 'category' => 'wonen'];

        Listing::query()->insert([
            [...$listing, 'slug' => 'ouder', 'published_at' => now()->subDay()],
            [...$listing, 'slug' => 'nieuwer', 'published_at' => now()],
        ]);

        foreach (['oldest', 'newest', 'onbekend', ['oldest']] as $sort) {
            $activeSort = $sort === 'oldest' ? 'oldest' : 'newest';
            $slugs = $activeSort === 'oldest' ? ['ouder', 'nieuwer'] : ['nieuwer', 'ouder'];

            $this->get(route('listings.index', ['sortering' => $sort]))
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->where('activeSort', $activeSort)
                    ->where('listings', fn ($listings) => $listings->pluck('slug')->all() === $slugs));
        }
    }

    public function test_guest_can_sort_prices_in_both_directions_within_each_price_group(): void
    {
        $this->freezeTime();

        $listing = ['title' => 'Pand', 'city' => 'Drunen', 'category' => 'wonen', 'published_at' => now()];

        Listing::query()->insert([
            [...$listing, 'slug' => 'koop-laag', 'price_kind' => 'asking', 'price_amount_cents' => 32500000],
            [...$listing, 'slug' => 'koop-hoog', 'price_kind' => 'asking', 'price_amount_cents' => 67500000],
            [...$listing, 'slug' => 'koop-gelijk', 'price_kind' => 'asking', 'price_amount_cents' => 32500000],
            [...$listing, 'slug' => 'maand-laag', 'price_kind' => 'monthly', 'price_amount_cents' => 275000],
            [...$listing, 'slug' => 'maand-hoog', 'price_kind' => 'monthly', 'price_amount_cents' => 325000],
            [...$listing, 'slug' => 'vierkante-meter', 'price_kind' => 'square_meter_year', 'price_amount_cents' => 7200],
            [...$listing, 'slug' => 'op-aanvraag', 'price_kind' => 'on_request', 'price_amount_cents' => null],
            [...$listing, 'slug' => 'zonder-prijs', 'price_kind' => null, 'price_amount_cents' => null, 'published_at' => now()->subDay()],
            [...$listing, 'slug' => 'andere-plaats', 'city' => 'Veldriel', 'price_kind' => 'asking', 'price_amount_cents' => 10000000],
        ]);

        $expectedOrder = [
            'price_asc' => ['koop-gelijk', 'koop-laag', 'koop-hoog', 'maand-laag', 'maand-hoog', 'vierkante-meter', 'op-aanvraag', 'zonder-prijs'],
            'price_desc' => ['koop-hoog', 'koop-gelijk', 'koop-laag', 'maand-hoog', 'maand-laag', 'vierkante-meter', 'op-aanvraag', 'zonder-prijs'],
        ];

        foreach ($expectedOrder as $sort => $slugs) {
            $this->get(route('listings.index', ['plaats' => 'Drunen', 'sortering' => $sort]))
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->where('activeSort', $sort)
                    ->where('listings', fn ($listings) => $listings->pluck('slug')->all() === $slugs));
        }
    }

    public function test_guest_can_page_through_a_stable_filtered_result(): void
    {
        $this->freezeTime();

        $listing = ['title' => 'Pand', 'city' => 'Drunen', 'category' => 'wonen', 'published_at' => now()];

        Listing::query()->insert([
            ...array_map(fn (int $number) => [...$listing, 'slug' => "pand-{$number}"], range(1, 13)),
            [...$listing, 'slug' => 'elders', 'city' => 'Veldriel'],
            [...$listing, 'slug' => 'concept', 'published_at' => null],
        ]);

        foreach ([1, 2, 99999, ['2']] as $requestedPage) {
            $firstPage = $requestedPage === 1 || is_array($requestedPage);
            $page = $firstPage ? 1 : 2;
            $slugs = $firstPage ? array_map(fn (int $number) => "pand-{$number}", range(13, 2)) : ['pand-1'];

            $this->get(route('listings.index', ['plaats' => 'Drunen', 'sortering' => 'oldest', 'pagina' => $requestedPage]))
                ->assertOk()
                ->assertInertia(fn (Assert $response) => $response
                    ->where('activeCity', 'Drunen')
                    ->where('activeSort', 'oldest')
                    ->where('pagination', ['currentPage' => $page, 'lastPage' => 2, 'total' => 13])
                    ->where('listings', fn ($listings) => $listings->pluck('slug')->all() === $slugs));
        }
    }
}
