<?php

namespace Tests\Feature\Inquiries;

use App\Models\Listing;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\TestCase;

class StoreTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_can_submit_an_inquiry_for_a_published_listing(): void
    {
        $listingId = Listing::query()->insertGetId([
            'title' => 'Woonboerderij in Drunen',
            'slug' => 'woonboerderij-drunen',
            'city' => 'Drunen',
            'category' => 'wonen',
            'published_at' => now()->subDay(),
        ]);
        $payload = [
            ...$this->payload(),
            'topic' => 'overig',
            'phone' => '+31 6 01234567',
        ];
        $detailUrl = route('listings.show', ['slug' => 'woonboerderij-drunen']);

        $this->from($detailUrl)
            ->post(route('inquiries.store'), [...$payload, 'listing_slug' => 'woonboerderij-drunen'])
            ->assertRedirect($detailUrl)
            ->assertInertiaFlash('inquirySubmitted', true);

        $this->assertDatabaseHas('inquiries', [...$payload, 'listing_id' => $listingId]);
    }

    public function test_guest_can_submit_a_general_inquiry(): void
    {
        $payload = $this->payload();

        $this->from(route('home'))
            ->post(route('inquiries.store'), $payload)
            ->assertRedirect(route('home'))
            ->assertInertiaFlash('inquirySubmitted', true);

        $this->assertDatabaseHas('inquiries', [
            ...$payload,
            'listing_id' => null,
            'topic' => null,
            'phone' => null,
        ]);
    }

    public function test_invalid_email_returns_a_field_error_without_saving(): void
    {
        $this->from(route('home'))
            ->post(route('inquiries.store'), [...$this->payload(), 'email' => 'ongeldig'])
            ->assertRedirect(route('home'))
            ->assertSessionHasErrors(['email' => 'Vul een geldig e-mailadres in.'])
            ->assertInertiaFlashMissing('inquirySubmitted');

        $this->assertDatabaseCount('inquiries', 0);
    }

    public function test_unknown_topic_returns_a_field_error_without_saving(): void
    {
        $this->from(route('home'))
            ->post(route('inquiries.store'), [...$this->payload(), 'topic' => 'onbekend'])
            ->assertRedirect(route('home'))
            ->assertSessionHasErrors(['topic' => 'Kies een geldig onderwerp.'])
            ->assertInertiaFlashMissing('inquirySubmitted');

        $this->assertDatabaseCount('inquiries', 0);
    }

    public function test_phone_longer_than_the_storage_limit_is_rejected(): void
    {
        $this->from(route('home'))
            ->post(route('inquiries.store'), [...$this->payload(), 'phone' => str_repeat('0', 41)])
            ->assertRedirect(route('home'))
            ->assertSessionHasErrors(['phone' => 'Uw telefoonnummer mag maximaal 40 tekens bevatten.'])
            ->assertInertiaFlashMissing('inquirySubmitted');

        $this->assertDatabaseCount('inquiries', 0);
    }

    public function test_unknown_unpublished_and_scheduled_listings_are_rejected(): void
    {
        $listing = ['title' => 'Pand', 'city' => 'Drunen', 'category' => 'wonen'];
        Listing::query()->insert([
            [...$listing, 'slug' => 'concept', 'published_at' => null],
            [...$listing, 'slug' => 'ingepland', 'published_at' => now()->addDay()],
        ]);

        foreach (['onbekend', 'concept', 'ingepland'] as $slug) {
            $this->from(route('home'))
                ->post(route('inquiries.store'), [...$this->payload(), 'listing_slug' => $slug])
                ->assertRedirect(route('home'))
                ->assertSessionHasErrors(['listing_slug' => 'Dit pand is niet beschikbaar.'])
                ->assertInertiaFlashMissing('inquirySubmitted');
        }

        $this->assertDatabaseCount('inquiries', 0);
    }

    public function test_retry_keeps_one_inquiry_and_does_not_overwrite_it(): void
    {
        $payload = $this->payload();

        $this->from(route('home'))
            ->post(route('inquiries.store'), $payload)
            ->assertInertiaFlash('inquirySubmitted', true);

        $this->from(route('home'))
            ->post(route('inquiries.store'), [
                ...$payload,
                'submission_id' => strtoupper($payload['submission_id']),
                'message' => 'Een later bericht.',
            ])
            ->assertInertiaFlash('inquirySubmitted', true);

        $this->assertDatabaseCount('inquiries', 1);
        $this->assertDatabaseHas('inquiries', $payload);
    }

    /** @return array<string, string> */
    private function payload(): array
    {
        return [
            'name' => 'Test Bezoeker',
            'email' => 'bezoeker@example.test',
            'message' => 'Ik ontvang graag meer informatie.',
            'submission_id' => (string) Str::uuid(),
        ];
    }
}
