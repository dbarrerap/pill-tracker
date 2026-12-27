<?php

namespace App\Models;

use Database\Factories\HeartRateEntryFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HeartRateEntry extends Model
{
    /** @use HasFactory<HeartRateEntryFactory> */
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'bpm',
        'measured_at',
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
            'bpm' => 'integer',
            'measured_at' => 'datetime',
        ];
    }
}
