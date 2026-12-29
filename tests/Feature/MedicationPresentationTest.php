<?php

use App\Enums\MedicationPresentation;
use App\Models\Medication;

it('supports pill-only medication presentations', function () {
    expect(array_column(MedicationPresentation::cases(), 'value'))->toBe([
        'pill',
        'capsule',
        'caplet',
        'dragee',
        'softgel',
        'chewable',
    ]);
});

it('stores every pill presentation as a cast enum value', function () {
    foreach (MedicationPresentation::cases() as $presentation) {
        $medication = Medication::factory()->create(['presentation' => $presentation]);

        expect($medication->refresh()->presentation)->toBe($presentation);
    }

    $this->assertDatabaseCount('medications', count(MedicationPresentation::cases()));
});
