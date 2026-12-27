<?php

namespace App\Actions\Vitals;

use App\Models\HeartRateEntry;
use Illuminate\Support\Facades\Validator;

class RecordHeartRate
{
    /**
     * Record a heart rate measurement in beats per minute.
     *
     * @param  array{bpm: int, measured_at: \DateTimeInterface|string, notes?: string|null}  $data
     */
    public function handle(array $data): HeartRateEntry
    {
        $validated = Validator::make($data, [
            'bpm' => ['required', 'integer', 'min:20', 'max:300'],
            'measured_at' => ['required', 'date'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ])->validate();

        return HeartRateEntry::create([
            'bpm' => (int) $validated['bpm'],
            'measured_at' => $validated['measured_at'],
            'notes' => $validated['notes'] ?? null,
        ]);
    }
}
