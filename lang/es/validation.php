<?php

return [
    'before_or_equal' => 'El campo :attribute no puede estar en el futuro.',
    'date' => 'El campo :attribute debe ser una fecha válida.',
    'enum' => 'El campo :attribute seleccionado no es válido.',
    'integer' => 'El campo :attribute debe ser un número entero.',
    'max' => [
        'numeric' => 'El campo :attribute no debe ser mayor que :max.',
        'string' => 'El campo :attribute no debe tener más de :max caracteres.',
    ],
    'min' => [
        'numeric' => 'El campo :attribute debe ser al menos :min.',
        'string' => 'El campo :attribute debe tener al menos :min caracteres.',
    ],
    'numeric' => 'El campo :attribute debe ser un número.',
    'required' => 'El campo :attribute es obligatorio.',
    'string' => 'El campo :attribute debe ser texto.',
    'attributes' => [
        'bpm' => 'frecuencia cardiaca (lpm)',
        'default_intake_quantity' => 'dosis por toma',
        'dosage' => 'concentración',
        'doctor_name' => 'médico tratante',
        'initial_stock' => 'stock inicial',
        'location' => 'lugar',
        'measured_at' => 'fecha de medición',
        'minimum_stock' => 'stock mínimo',
        'name' => 'nombre',
        'new_stock' => 'stock nuevo',
        'notes' => 'notas',
        'occurred_at' => 'fecha',
        'presentation' => 'presentación',
        'quantity' => 'cantidad',
        'scheduled_at' => 'fecha de la cita',
        'specialty' => 'especialidad',
        'weight_kg' => 'peso (kg)',
    ],
];
