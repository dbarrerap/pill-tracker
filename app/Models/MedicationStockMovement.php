<?php

namespace App\Models;

use App\Enums\MedicationMovementType;
use Database\Factories\MedicationStockMovementFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MedicationStockMovement extends Model
{
    /** @use HasFactory<MedicationStockMovementFactory> */
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'medication_id',
        'type',
        'delta',
        'occurred_at',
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
            'type' => MedicationMovementType::class,
            'delta' => 'integer',
            'occurred_at' => 'datetime',
        ];
    }

    /**
     * Get the medication the movement belongs to.
     *
     * @return BelongsTo<Medication, $this>
     */
    public function medication(): BelongsTo
    {
        return $this->belongsTo(Medication::class);
    }
}
