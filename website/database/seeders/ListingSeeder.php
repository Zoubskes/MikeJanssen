<?php

namespace Database\Seeders;

use App\Models\Listing;
use Illuminate\Database\Seeder;

class ListingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Listing::query()->upsert(
            [
                [
                    'title' => 'Woonboerderij in Drunen',
                    'slug' => 'woonboerderij-drunen',
                    'city' => 'Drunen',
                    'category' => 'wonen',
                    'published_at' => '2025-01-15 09:00:00',
                ],
                [
                    'title' => 'Bedrijfspand in Waalwijk',
                    'slug' => 'bedrijfspand-waalwijk',
                    'city' => 'Waalwijk',
                    'category' => 'bedrijfsmatig',
                    'published_at' => null,
                ],
                [
                    'title' => 'Landbouwgrond in Veldriel',
                    'slug' => 'landbouwgrond-veldriel',
                    'city' => 'Veldriel',
                    'category' => 'agrarisch',
                    'published_at' => '2025-01-16 09:00:00',
                ],
            ],
            ['slug'],
            ['title', 'city', 'category', 'published_at'],
        );
    }
}
