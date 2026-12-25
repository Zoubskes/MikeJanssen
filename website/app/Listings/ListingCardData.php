<?php

namespace App\Listings;

use App\Models\Listing;
use Illuminate\Filesystem\FilesystemAdapter;

final class ListingCardData
{
    public const COLUMNS = [
        'title',
        'slug',
        'city',
        'category',
        'cover_image_path',
        'cover_image_alt',
        'offer_type',
        'price_kind',
        'price_amount_cents',
    ];

    /** @return array<string, mixed> */
    public static function fromListing(Listing $listing, FilesystemAdapter $disk): array
    {
        return [
            'title' => $listing->title,
            'slug' => $listing->slug,
            'city' => $listing->city,
            'category' => $listing->category,
            'coverImage' => $listing->cover_image_path === null
                ? null
                : [
                    'url' => $disk->url($listing->cover_image_path),
                    'alt' => $listing->cover_image_alt ?? '',
                ],
            'offerType' => $listing->offer_type,
            'price' => $listing->price_kind === null
                ? null
                : [
                    'kind' => $listing->price_kind,
                    'amountCents' => $listing->price_amount_cents,
                ],
        ];
    }
}
