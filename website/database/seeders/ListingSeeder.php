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
                'offer_type' => 'koop',
                'price_kind' => 'asking',
                'price_amount_cents' => 67500000,
                'description' => 'Een vrijstaande woning met een ruime tuin.',
                'features' => json_encode([
                    ['label' => 'Woonoppervlakte', 'value' => '162 m²'],
                    ['label' => 'Kamers', 'value' => '5'],
                ], JSON_THROW_ON_ERROR),
            ],
            [
                'title' => 'Bedrijfspand in Waalwijk',
                'slug' => 'bedrijfspand-waalwijk',
                'city' => 'Waalwijk',
                'category' => 'bedrijfsmatig',
                'published_at' => null,
                'cover_image_path' => null,
                'cover_image_alt' => null,
                'offer_type' => 'huur',
                'price_kind' => 'monthly',
                'price_amount_cents' => 325000,
                'description' => null,
                'features' => null,
            ],
            [
                'title' => 'Landbouwgrond in Veldriel',
                'slug' => 'landbouwgrond-veldriel',
                'city' => 'Veldriel',
                'category' => 'agrarisch',
                'published_at' => '2025-01-16 09:00:00',
                'cover_image_path' => 'listings/landbouwgrond-veldriel.webp',
                'cover_image_alt' => 'Voorbeeldfoto van landbouwgrond',
                'offer_type' => 'koop',
                'price_kind' => 'on_request',
                'price_amount_cents' => null,
                'description' => 'Een open perceel landbouwgrond in het rivierengebied, omzoomd door sloten.',
                'features' => json_encode([
                    ['label' => 'Perceel', 'value' => '2,4 ha'],
                ], JSON_THROW_ON_ERROR),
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
            ['title', 'city', 'category', 'published_at', 'cover_image_path', 'cover_image_alt', 'offer_type', 'price_kind', 'price_amount_cents', 'description', 'features'],
        );
    }
}
