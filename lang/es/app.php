<?php

return [
    'home' => [
        'eyebrow' => 'Tu salud, en orden',
        'title' => 'Pill Tracker',
        'tagline' => 'Tu tratamiento, bajo control.',
        'intro' => 'Medicamentos, peso, ritmo cardiaco y citas médicas en un solo lugar, guardados en tu dispositivo.',
        'modules' => [
            'medications' => [
                'title' => 'Medicamentos',
                'description' => 'Lleva el inventario de tus pastillas y entérate cuando queden pocas.',
            ],
            'vitals' => [
                'title' => 'Peso y ritmo cardiaco',
                'description' => 'Registra cada medición por separado y sigue su evolución.',
            ],
            'appointments' => [
                'title' => 'Citas médicas',
                'description' => 'Agenda tus citas y ten siempre a mano al médico tratante.',
            ],
        ],
        'privacy_note' => 'Tus datos se guardan solo en este dispositivo.',
        'localization_note' => 'Disponible en español e inglés.',
    ],
    'medications' => [
        'errors' => [
            'insufficient_stock' => 'No hay suficientes unidades en inventario para registrar esa toma.',
        ],
    ],
    'language' => 'Idioma',
    'languages' => [
        'es' => 'Español',
        'en' => 'English',
    ],
];
