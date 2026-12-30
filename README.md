# Pill Tracker

**Tus medicamentos, tu peso y tus citas médicas, en un solo lugar.**

Pill Tracker es una app para llevar el día a día de tu tratamiento sin hojas de cálculo ni notas sueltas. Te ayuda a saber qué medicamentos tienes, cuándo se están acabando y cómo van tus mediciones, todo desde una interfaz sencilla y pensada para usarse en el móvil.

Y lo mejor: funciona sin cuentas ni servidores. Tu información se queda en tu dispositivo.

## Qué puedes hacer

- **Tener tus medicamentos bajo control.** Guarda cada medicamento con su concentración, presentación y dosis habitual. Registra una toma en segundos desde Inicio, repón existencias, ajusta cantidades y consulta el historial de movimientos.
- **Enterarte antes de quedarte sin stock.** Define un mínimo para cada medicamento y la app te avisará en pantalla cuando las unidades estén en ese nivel.
- **Seguir tu peso y tu ritmo cardiaco.** Anota cada medición con su fecha y notas, y revisa tu historial cuando quieras.
- **Tener tus citas médicas a mano.** Agenda próximas citas con médico, especialidad, lugar y notas. Las citas pasadas quedan separadas para que encuentres rápido lo que viene.
- **Usarla a tu manera.** Disponible en español e inglés, con tema claro y oscuro. Tus preferencias se recuerdan la próxima vez que abres la app.

## Privacidad por diseño

Pill Tracker no necesita una cuenta ni conexión a internet para funcionar. Los datos se guardan en una base de datos local en tu dispositivo y no se envían a ningún servidor.

No hay anuncios, rastreadores ni terceros de por medio. Si borras la app o sus datos, esa información desaparece de tu dispositivo.

## Pensada para iOS y Android

La app está construida con NativePHP y comparte la misma interfaz en iOS y Android. La versión web sirve para desarrollar y probar la aplicación; la experiencia principal está pensada para el móvil, con navegación inferior y acceso rápido a las secciones importantes.

Esta es la primera versión del proyecto. Todavía no hay builds publicadas en App Store ni Google Play; por ahora la app se compila desde el repositorio.

Por ahora Pill Tracker se centra en registrar y consultar tu información. No incluye recordatorios push, gráficas, exportación/importación, bloqueo biométrico ni sincronización entre dispositivos.

## Para desarrolladores

### Tecnologías

- Laravel 13 y PHP 8.3+ (probado con PHP 8.4)
- React 19, TypeScript, Inertia 3, Vite y Tailwind CSS 4
- NativePHP for Mobile 4 para iOS y Android
- SQLite como única base de datos
- Pest para las pruebas

### Instalación en local

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate
npm run build
```

La web se sirve con Laravel Herd en `http://pill-tracker.test`. Para desarrollo con recarga en caliente puedes usar `npm run dev`.

### Compilar la app móvil

Requisitos nativos:

- **iOS:** macOS en Apple Silicon, Xcode 26+ y CocoaPods.
- **Android:** Android Studio 2024.2.1+, Android SDK (API 29+) y JDK 17.

```bash
# iOS
npm run build:ios
php artisan native:run ios

# Android
npm run build:android
php artisan native:run android
```

También puedes usar `php artisan native:run ios --vite` o `php artisan native:run android --vite` durante el desarrollo. La carcasa nativa está en `app/NativeComponents/WebViewShell.php` y `resources/views/native/web-view-shell.blade.php`; la carpeta `nativephp/` se regenera con `php artisan native:install --force` y no se versiona.

### Pruebas

```bash
php artisan test --compact
npm run typecheck
npm run build
```

Las pruebas cubren la capa de dominio, los controladores, la internacionalización, la cáscara nativa y los flujos principales de la aplicación. Los textos están en `lang/es/` y `lang/en/`, y `TranslationFilesTest` comprueba que ambos idiomas mantengan las mismas claves.

### Estructura principal

```text
app/Actions/          Operaciones de medicamentos, stock, peso, ritmo cardiaco y citas
app/Http/Controllers/ Controladores de las pantallas y la API web
app/Models/           Modelos de Eloquent
app/Support/          Resolución de idiomas
resources/js/pages/   Pantallas React/Inertia
resources/js/components/ y resources/js/lib/  Componentes y utilidades de la interfaz
resources/css/app.css Tokens de color y temas
routes/web.php        Rutas web
routes/mobile.php     Ruta nativa de la WebView
lang/{es,en}/         Traducciones de la interfaz y validaciones
tests/                Pruebas de acciones, controladores y unidades
```

## Licencia

MIT. Consulta [LICENSE.md](LICENSE.md).
