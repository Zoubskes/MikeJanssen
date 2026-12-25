<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class NotFoundTest extends TestCase
{
    public function test_unknown_public_url_uses_the_site_error_page_with_a_404_status(): void
    {
        $this->get('/bestaat-niet')
            ->assertNotFound()
            ->assertInertia(fn (Assert $page) => $page->component('public/not-found'));
    }

    public function test_json_request_keeps_the_json_error_response(): void
    {
        $this->getJson('/api/bestaat-niet')
            ->assertNotFound()
            ->assertHeaderMissing('X-Inertia')
            ->assertJsonStructure(['message']);
    }
}
