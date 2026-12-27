# Pill Tracker

Aplicación móvil para llevar el seguimiento de medicamentos, peso, ritmo cardiaco y citas médicas. Funciona **offline-first**: todos los datos se guardan en una base SQLite local del dispositivo, sin backend, sin sincronización multi-dispositivo y sin integraciones con Apple Health o Google Health Connect.

- **Stack:** Laravel 13 + NativePHP for Mobile 4 (SuperNative: SwiftUI / Jetpack Compose mediante componentes EDGE).
- **Base de datos:** SQLite local (gestionada por NativePHP; las migraciones se ejecutan al arrancar la app).
- **Idiomas:** español (base) e inglés.
- **Estado:** Fase 0 completada (base técnica, identidad de la app, i18n y pantalla inicial). Las funcionalidades de inventario, peso, ritmo cardiaco y citas se implementan en las siguientes fases.

## Requisitos

- PHP 8.4 y Composer.
- **iOS:** macOS 15.6+ en Apple Silicon, Xcode 26+ y CocoaPods.
- **Android:** Android Studio 2024.2.1+, Android SDK (API 29+) y JDK 17.
- No se necesita Node.js: las pantallas SuperNative no usan WebView ni build de assets.

> En este entorno todavía no están instalados Xcode, CocoaPods, Java ni Android Studio, así que la app puede desarrollarse y probarse en PHP, pero la compilación nativa requiere completar esas herramientas.

## Puesta en marcha

```bash
composer install
cp .env.example .env   # si aún no existe .env
php artisan key:generate
php artisan migrate
php artisan test
```

Configuración relevante en `.env`:

```dotenv
APP_NAME="Pill Tracker"
APP_LOCALE=es
APP_FALLBACK_LOCALE=en
NATIVEPHP_APP_ID=com.dbarrera.pilltracker
```

`NATIVEPHP_APP_ID` es un identificador de desarrollo; debe ser el definitivo antes de publicar en las tiendas.

## Ejecutar en el móvil

Requiere el entorno nativo instalado (ver Requisitos). El proyecto ya tiene el shell nativo instalado (`nativephp/`) y el lock de binarios (`nativephp.lock`) versionado.

```bash
php artisan native:run ios       # iOS Simulator o dispositivo
php artisan native:run android   # emulador o dispositivo Android
```

Si se regenera el proyecto nativo: `php artisan native:install --force`. La carpeta `nativephp/` es efímera y está ignorada por Git.

## Internacionalización

- Traducciones en `lang/es/` y `lang/en/` (archivos PHP por dominio; helpers `__()` y `trans_choice()`).
- `config/nativephp.php` declara `supported_locales => ['es', 'en']`, lo que habilita el selector de idioma por app del sistema.
- `App\Providers\AppServiceProvider` lee el idioma del dispositivo con `Device::getInfo()`, lo resuelve con `App\Support\LocaleResolver` y llama a `App::setLocale()`.
- `tests/Unit/TranslationFilesTest.php` verifica que ambos idiomas tengan las mismas claves y ningún texto vacío.

## Estructura

```
app/NativeComponents/Home.php          Pantalla inicial (componente nativo)
app/Support/LocaleResolver.php         Resuelve el locale de la app a partir del idioma del dispositivo
app/Providers/AppServiceProvider.php   Configuración de idioma y valores por defecto
resources/views/native/home.blade.php  Vista EDGE de la pantalla inicial
routes/mobile.php                      Rutas nativas
lang/{es,en}/app.php                   Traducciones de la aplicación
tests/Feature/NativeHomeTest.php       Pruebas de la pantalla inicial en ambos idiomas
tests/Unit/LocaleResolverTest.php      Pruebas de resolución de idioma
```

## Alcance del MVP

1. Inventario de medicamentos con registro de tomas, reposiciones/ajustes y alerta **dentro de la app** cuando el stock esté en o por debajo del mínimo (sin push).
2. Peso y ritmo cardiaco como registros independientes.
3. Agenda de citas médicas con médico tratante obligatorio.

Fuera del MVP: gráficas, recordatorios, notificaciones push, exportar/importar, bloqueo biométrico y sincronización (exportar/importar y biometría quedan para una fase posterior).
