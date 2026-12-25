<?php

namespace Tests\Feature;

use App\Models\Listing;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class HomeTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_shows_the_eight_newest_published_listings_as_cards(): void
    {
        $this->freezeTime();
        config(['filesystems.disks.public.url' => 'https://media.example.test/storage']);

        $listing = ['title' => 'Pand', 'city' => 'Drunen', 'category' => 'wonen'];

        foreach (range(9, 2) as $daysAgo) {
            Listing::query()->insert([
                ...$listing,
                'slug' => "pand-{$daysAgo}",
                'published_at' => now()->subDays($daysAgo),
            ]);
        }

        Listing::query()->insert([
            [...$listing, 'slug' => 'concept', 'published_at' => null],
            [...$listing, 'slug' => 'ingepland', 'published_at' => now()->addDay()],
            [...$listing, 'slug' => 'nieuw-1', 'published_at' => now()],
        ]);
        Listing::query()->insert([
            ...$listing,
            'slug' => 'nieuw-2',
            'published_at' => now(),
            'cover_image_path' => 'listings/huis.webp',
            'cover_image_alt' => 'Voorgevel van het huis',
            'offer_type' => 'koop',
            'price_kind' => 'asking',
            'price_amount_cents' => 32500000,
            'description' => 'Een beschrijving voor de detailpagina.',
        ]);

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome')
                ->has('featuredListings', 8)
                ->where('featuredListings.0', [
                    ...$listing,
                    'slug' => 'nieuw-2',
                    'coverImage' => [
                        'url' => 'https://media.example.test/storage/listings/huis.webp',
                        'alt' => 'Voorgevel van het huis',
                    ],
                    'offerType' => 'koop',
                    'price' => ['kind' => 'asking', 'amountCents' => 32500000],
                ])
                ->where('featuredListings.1.slug', 'nieuw-1')
                ->where('featuredListings.2.slug', 'pand-2')
                ->where('featuredListings.7.slug', 'pand-7'));
    }

    public function test_home_receives_an_empty_array_without_public_listings(): void
    {
        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome')
                ->where('featuredListings', []));
    }
}
