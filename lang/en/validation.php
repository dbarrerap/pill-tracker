<?php

return [
    'before_or_equal' => 'The :attribute field cannot be in the future.',
    'date' => 'The :attribute field must be a valid date.',
    'enum' => 'The selected :attribute is invalid.',
    'integer' => 'The :attribute field must be an integer.',
    'max' => [
        'numeric' => 'The :attribute field must not be greater than :max.',
        'string' => 'The :attribute field must not be greater than :max characters.',
    ],
    'min' => [
        'numeric' => 'The :attribute field must be at least :min.',
        'string' => 'The :attribute field must be at least :min characters.',
    ],
    'numeric' => 'The :attribute field must be a number.',
    'required' => 'The :attribute field is required.',
    'string' => 'The :attribute field must be a string.',
    'attributes' => [
        'bpm' => 'heart rate (bpm)',
        'default_intake_quantity' => 'dose per intake',
        'dosage' => 'strength',
        'doctor_name' => 'attending doctor',
        'initial_stock' => 'initial stock',
        'location' => 'location',
        'measured_at' => 'measurement date',
        'minimum_stock' => 'minimum stock',
        'name' => 'name',
        'new_stock' => 'new stock',
        'notes' => 'notes',
        'occurred_at' => 'date',
        'presentation' => 'presentation',
        'quantity' => 'quantity',
        'scheduled_at' => 'appointment date',
        'specialty' => 'specialty',
        'weight_kg' => 'weight (kg)',
    ],
];
