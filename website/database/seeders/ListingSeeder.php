<?php

namespace Database\Seeders;

use App\Models\Listing;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

class ListingSeeder extends Seeder
{
    public function run(): void
    {
        $listings = [
            [
                'title' => 'Woonboerderij in Drunen',
                'slug' => 'woonboerderij-drunen',
                'city' => 'Drunen',
                'category' => 'wonen',
                'published_at' => '2025-01-15 09:00:00',
                'cover_image_path' => 'listings/woonboerderij-drunen.webp',
                'cover_image_alt' => 'Voorbeeldfoto van een woning',
            ],
            [
                'title' => 'Bedrijfspand in Waalwijk',
                'slug' => 'bedrijfspand-waalwijk',
                'city' => 'Waalwijk',
                'category' => 'bedrijfsmatig',
                'published_at' => null,
                'cover_image_path' => null,
                'cover_image_alt' => null,
            ],
            [
                'title' => 'Landbouwgrond in Veldriel',
                'slug' => 'landbouwgrond-veldriel',
                'city' => 'Veldriel',
                'category' => 'agrarisch',
                'published_at' => '2025-01-16 09:00:00',
                'cover_image_path' => 'listings/landbouwgrond-veldriel.webp',
                'cover_image_alt' => 'Voorbeeldfoto van landbouwgrond',
            ],
        ];

        $disk = Storage::disk('public');

        foreach ($listings as $listing) {
            $path = $listing['cover_image_path'];

            if ($path === null) {
                continue;
            }

            $contents = File::get(__DIR__.'/fixtures/'.$path);

            if (! $disk->put($path, $contents)) {
                throw new RuntimeException("Kon de voorbeeldfoto niet opslaan: {$path}");
            }
        }

        Listing::query()->upsert(
            $listings,
            ['slug'],
            ['title', 'city', 'category', 'published_at', 'cover_image_path', 'cover_image_alt'],
        );
    }
}
