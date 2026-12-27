<?php

return [
    'home' => [
        'eyebrow' => 'Your health, organized',
        'title' => 'Pill Tracker',
        'tagline' => 'Your treatment, under control.',
        'intro' => 'Medications, weight, heart rate, and medical appointments in one place, stored on your device.',
        'modules' => [
            'medications' => [
                'title' => 'Medications',
                'description' => 'Keep track of your pill supply and know when you are running low.',
            ],
            'vitals' => [
                'title' => 'Weight & heart rate',
                'description' => 'Log each measurement separately and follow your progress.',
            ],
            'appointments' => [
                'title' => 'Medical appointments',
                'description' => 'Schedule your appointments and keep your doctor\'s details close at hand.',
            ],
        ],
        'privacy_note' => 'Your data stays on this device only.',
        'localization_note' => 'Available in Spanish and English.',
    ],
    'medications' => [
        'errors' => [
            'insufficient_stock' => 'There are not enough units in stock to record that intake.',
        ],
    ],
    'language' => 'Language',
    'languages' => [
        'es' => 'Español',
        'en' => 'English',
    ],
];
