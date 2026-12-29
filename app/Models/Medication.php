<?php

namespace App\Models;

use App\Enums\MedicationPresentation;
use Database\Factories\MedicationFactory;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Medication extends Model
{
    /** @use HasFactory<MedicationFactory> */
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'dosage',
        'minimum_stock',
        'current_stock',
        'presentation',
        'default_intake_quantity',
        'notes',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'minimum_stock' => 'integer',
            'current_stock' => 'integer',
            'presentation' => MedicationPresentation::class,
            'default_intake_quantity' => 'integer',
        ];
    }

    /**
     * Get the stock movements recorded for the medication.
     *
     * @return HasMany<MedicationStockMovement, $this>
     */
    public function stockMovements(): HasMany
    {
        return $this->hasMany(MedicationStockMovement::class);
    }

    /**
     * Determine whether the remaining stock is at or below the minimum.
     */
    public function isLowStock(): bool
    {
        return $this->current_stock <= $this->minimum_stock;
    }

    /**
     * Scope a query to medications whose stock is at or below the minimum.
     */
    #[Scope]
    protected function lowStock(Builder $query): Builder
    {
        return $query->whereColumn('current_stock', '<=', 'minimum_stock');
    }
}
