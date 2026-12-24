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
                    ->where('listings', [[...$publicFields, 'coverImage' => null]]));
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

        $imageFields = [
            'cover_image_path' => 'listings/landbouwgrond-veldriel.webp',
            'cover_image_alt' => 'Voorbeeldfoto van landbouwgrond',
        ];

        Listing::query()->insert([
            [...$publicFields, ...$imageFields, 'published_at' => now()->subDay()],
            [...$publicFields, ...$imageFields, 'slug' => 'agrarisch-concept', 'published_at' => null],
            [...$publicFields, ...$imageFields, 'slug' => 'woonboerderij', 'category' => 'wonen', 'published_at' => now()->subDay()],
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
                ]]));
    }
}
