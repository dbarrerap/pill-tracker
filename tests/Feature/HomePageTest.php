<?php

use Inertia\Testing\AssertableInertia as Assert;

it('renders the Pill Tracker home in Spanish by default', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('<html lang="es">', false)
        ->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->where('locale', 'es')
            ->where('supportedLocales', ['es', 'en'])
            ->where('translations.home.title', 'Pill Tracker')
            ->where('translations.home.tagline', 'Tu tratamiento, bajo control.')
            ->where('translations.home.modules.medications.title', 'Medicamentos')
            ->where('translations.home.modules.vitals.title', 'Peso y ritmo cardiaco')
            ->where('translations.home.modules.appointments.title', 'Citas médicas')
            ->where('translations.languages.es', 'Español')
            ->where('translations.languages.en', 'English')
        );
});

it('switches the web app to English and persists it in the session', function () {
    $this->from('/')
        ->post('/locale/en')
        ->assertRedirect('/')
        ->assertSessionHas('locale', 'en')
        ->assertCookie('locale', 'en');

    $this->get('/')
        ->assertOk()
        ->assertSee('<html lang="en">', false)
        ->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->where('locale', 'en')
            ->where('supportedLocales', ['es', 'en'])
            ->where('translations.home.eyebrow', 'Your health, organized')
            ->where('translations.home.tagline', 'Your treatment, under control.')
            ->where('translations.home.modules.medications.title', 'Medications')
            ->where('translations.home.modules.vitals.title', 'Weight & heart rate')
            ->where('translations.home.modules.appointments.title', 'Medical appointments')
        );
});

it('rejects unsupported locales', function () {
    $this->post('/locale/fr')->assertNotFound();

    $this->get('/')->assertInertia(fn (Assert $page) => $page->where('locale', 'es'));
});

it('ignores an unsupported locale stored in the session', function () {
    $this->withSession(['locale' => 'fr'])
        ->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->where('locale', 'es'));
});

it('restores the locale from the saved language cookie without a session value', function () {
    $this->withCookie('locale', 'en')
        ->get('/')
        ->assertOk()
        ->assertSee('<html lang="en">', false)
        ->assertInertia(fn (Assert $page) => $page->where('locale', 'en'));
});

it('ignores an unsupported language cookie', function () {
    $this->withCookie('locale', 'fr')
        ->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->where('locale', 'es'));
});

it('applies the saved theme from local storage before rendering', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee("var themeKey = 'pill-tracker:theme';", false)
        ->assertSee('document.documentElement.dataset.theme = theme;', false);
});
