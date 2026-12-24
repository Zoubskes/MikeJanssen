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
                ->where('listing', $listing));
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
            $this->get(route('listings.show', ['slug' => $slug]))->assertNotFound();
        }
    }
}
