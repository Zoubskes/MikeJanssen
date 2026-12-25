<?php

namespace Tests\Feature\Listings;

use App\Models\Listing;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ShowTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_can_open_a_published_listing_by_its_slug(): void
    {
        $this->freezeTime();

        $listing = [
            'title' => 'Woonboerderij in Drunen',
            'slug' => 'woonboerderij-drunen',
            'city' => 'Drunen',
            'category' => 'wonen',
        ];

        Listing::query()->insert([...$listing, 'published_at' => now()]);

        $this->get(route('listings.show', ['slug' => $listing['slug']]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/listings/show')
                ->where('title', $listing['title'])
                ->where('listing', [
                    ...$listing,
                    'coverImage' => null,
                    'offerType' => null,
                    'price' => null,
                    'description' => null,
                    'features' => [],
                ]));
    }

    public function test_guest_receives_public_details_for_a_published_listing(): void
    {
        config(['filesystems.disks.public.url' => 'https://media.example.test/storage']);

        $features = [
            ['label' => 'Bedrijfsruimte', 'value' => '240 m²'],
            ['label' => 'Hoogte', 'value' => '5 m'],
        ];

        Listing::query()->insert([
            'title' => 'Bedrijfspand',
            'slug' => 'bedrijfspand',
            'city' => 'Waalwijk',
            'category' => 'bedrijfsmatig',
            'published_at' => now()->subDay(),
            'cover_image_path' => 'listings/bedrijfspand.webp',
            'cover_image_alt' => 'Voorgevel van het bedrijfspand',
            'offer_type' => 'huur',
            'price_kind' => 'monthly',
            'price_amount_cents' => 325000,
            'description' => 'Een bedrijfsruimte met een eigen kantoor.',
            'features' => json_encode($features, JSON_THROW_ON_ERROR),
        ]);

        $this->get(route('listings.show', ['slug' => 'bedrijfspand']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('listing.coverImage', [
                    'url' => 'https://media.example.test/storage/listings/bedrijfspand.webp',
                    'alt' => 'Voorgevel van het bedrijfspand',
                ])
                ->where('listing.offerType', 'huur')
                ->where('listing.price', ['kind' => 'monthly', 'amountCents' => 325000])
                ->where('listing.description', 'Een bedrijfsruimte met een eigen kantoor.')
                ->where('listing.features', $features)
                ->missing('listing.cover_image_path'));
    }

    public function test_guest_cannot_open_an_unknown_unpublished_or_scheduled_listing(): void
    {
        $this->freezeTime();

        $listing = ['title' => 'Pand', 'city' => 'Drunen', 'category' => 'wonen'];

        Listing::query()->insert([
            [...$listing, 'slug' => 'concept', 'published_at' => null],
            [...$listing, 'slug' => 'ingepland', 'published_at' => now()->addDay()],
        ]);

        foreach (['onbekend', 'concept', 'ingepland'] as $slug) {
            $this->get(route('listings.show', ['slug' => $slug]))
                ->assertNotFound()
                ->assertInertia(fn (Assert $page) => $page->component('public/not-found'));
        }
    }
}
