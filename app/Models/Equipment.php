<?php

namespace App\Models;

use Database\Factories\EquipmentFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Image\Enums\Fit;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

#[Fillable([
    'id',
    'name',
    'slug',
    'capacity',
    'capacityNum',
    'type',
    'typeName',
    'maxBoomLength',
    'maxHookHeight',
    'description',
    'bestFor',
    'specs',
])]
class Equipment extends Model implements HasMedia
{
    /** @use HasFactory<EquipmentFactory> */
    use HasFactory, InteractsWithMedia;

    public $incrementing = false;

    protected $keyType = 'string';

    protected $appends = ['imageUrl'];

    public function getImageUrlAttribute(): string
    {
        return $this->getFirstMediaUrl('images', 'card') ?: '/images/placeholder-crane.png';
    }

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('images')
            ->useDisk('public')
            ->useFallbackUrl('/images/placeholder-crane.png')
            ->useFallbackPath(public_path('images/placeholder-crane.png'));
    }

    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaConversion('thumb')
            ->fit(Fit::Crop, 320, 180)
            ->format('webp')
            ->quality(80);

        $this->addMediaConversion('card')
            ->fit(Fit::Crop, 640, 360)
            ->format('webp')
            ->quality(80);

        $this->addMediaConversion('large')
            ->fit(Fit::Crop, 1280, 720)
            ->format('webp')
            ->quality(85);
    }

    protected function casts(): array
    {
        return [
            'bestFor' => 'array',
            'specs' => 'array',
            'capacityNum' => 'integer',
        ];
    }
}
