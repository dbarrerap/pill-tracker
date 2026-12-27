# Pill Tracker

Aplicación para llevar el seguimiento de medicamentos, peso, ritmo cardiaco y citas médicas. Funciona **offline-first**: todos los datos se guardan en una base SQLite local del dispositivo, sin backend, sin sincronización multi-dispositivo y sin integraciones con Apple Health o Google Health Connect.

- **Backend:** Laravel 13 sobre PHP 8.4.
- **Frontend web:** React 19 + TypeScript + Inertia 3 + Vite + Tailwind CSS 4.
- **Móvil:** NativePHP for Mobile 4 con una pantalla nativa contenedora (`WebViewShell`) que carga la misma aplicación web dentro de un WebView en modo PHP (`<native:webview php>`). No hay una segunda interfaz móvil.
- **Idiomas:** español (base) e inglés.
- **Estado:** Fases 0, 1 y 2 completadas (base técnica, identidad, localización, capa de dominio y pantallas React/Inertia de dashboard, medicamentos con stock, peso, ritmo cardiaco y citas médicas, en español e inglés).

## Arquitectura

- La web se sirve con Laravel + Inertia y se desarrolla/prueba en el navegador con Laravel Herd (`http://pill-tracker.test`).
- En móvil, NativePHP arranca la ruta nativa `/app` (`NATIVEPHP_START_URL=/app`), cuyo único contenido es un `<native:webview php src="/" fullscreen />`. Esa WebView ejecuta el mismo Laravel y la misma UI React embebidos en la app.
- Los datos del navegador (SQLite de Herd) y los del móvil (SQLite del contenedor de la app) son independientes. Se comparte el código, no los datos.
- La versión web es solo de desarrollo y pruebas; el producto que se publica es la app móvil.

## Capa de dominio

- **Medicamentos:** `medications` guarda el stock actual y el mínimo; un stock igual o inferior al mínimo activa la condición de stock bajo (`Medication::isLowStock()` y el scope `lowStock()`). Cada cambio queda en el libro `medication_stock_movements` (`initial`, `intake`, `restock`, `adjustment`) con su delta firmado, fecha y notas.
- **Acciones de medicamentos:** `CreateMedication`, `UpdateMedication`, `RegisterMedicationIntake`, `RestockMedication` y `AdjustMedicationStock`. Las operaciones de stock corren en transacción, rechazan cantidades inválidas o tomas mayores que el stock disponible y registran el movimiento correspondiente.
- **Signos vitales:** `weight_entries` (peso en kg, 2 decimales) y `heart_rate_entries` (lpm) son registros independientes con fecha de medición y notas; se crean con `RecordWeight` / `RecordHeartRate` y se editan con `UpdateWeight` / `UpdateHeartRate`.
- **Citas médicas:** `appointments` exige `doctor_name`, fecha/hora y admite especialidad, lugar y notas; se agenda con `ScheduleAppointment` y se edita con `UpdateAppointment`.
- **Interfaz:** `HomeController` arma el dashboard (stock bajo, últimos signos vitales, próxima cita y contadores) y los controladores de recursos de medicamentos, stock, peso, ritmo cardiaco y citas alimentan las páginas React con mensajes flash traducidos.
- **Validación:** las acciones validan los datos con mensajes en español e inglés (`lang/{es,en}/validation.php` y `lang/{es,en}/app.php`). Las fábricas de modelos viven en `database/factories/`.

## Requisitos

- PHP 8.4, Composer y Node.js (para compilar assets).
- **iOS:** macOS 15.6+ en Apple Silicon, Xcode 26+ y CocoaPods.
- **Android:** Android Studio 2024.2.1+, Android SDK (API 29+) y JDK 17.

> En este entorno todavía no están instalados Xcode, CocoaPods, Java ni Android Studio, así que la web y los tests sí funcionan, pero la compilación nativa requiere completar esas herramientas.

## Puesta en marcha (web con Herd)

```bash
composer install
npm install
cp .env.example .env   # si aún no existe .env
php artisan key:generate
php artisan migrate
npm run build          # o `npm run dev` para desarrollo con HMR
```

Abre `http://pill-tracker.test`. Con `npm run dev` los cambios de React/CSS se recargan en caliente; sin el servidor de Vite usa `npm run build`.

Configuración relevante en `.env`:

```dotenv
APP_NAME="Pill Tracker"
APP_LOCALE=es
APP_FALLBACK_LOCALE=en
NATIVEPHP_APP_ID=com.dbarrera.pilltracker
NATIVEPHP_START_URL=/app
```

`NATIVEPHP_APP_ID` es un identificador de desarrollo; debe ser el definitivo antes de publicar en las tiendas.

## Ejecutar en el móvil

Requiere el entorno nativo instalado (ver Requisitos). El shell nativo ya está instalado (`nativephp/`) y el lock de binarios (`nativephp.lock`) está versionado.

```bash
# Desarrollo con Vite + hot reload (arranca Vite con --mode=ios/android automáticamente)
php artisan native:run ios --vite
php artisan native:run android --vite

# O compilando los assets antes de empaquetar
npm run build:ios       # iOS: incluye el adaptador de axios para php://
npm run build:android   # Android
php artisan native:run ios
php artisan native:run android
```

- `npm run build` es para la web de Herd; `build:ios` / `build:android` generan los assets que espera la app nativa.
- Si se regenera el proyecto nativo: `php artisan native:install --force`. La carpeta `nativephp/` es efímera y está ignorada por Git.
- La pantalla nativa está en `app/NativeComponents/WebViewShell.php` y `resources/views/native/web-view-shell.blade.php`; la ruta `/app` se registra en `routes/mobile.php`.

## Internacionalización

- Traducciones en `lang/es/` y `lang/en/` (archivos PHP por dominio; helpers `__()` y `trans_choice()` de Laravel como única fuente de verdad).
- `HandleInertiaRequests` comparte `locale`, `supportedLocales` y `translations` como props de Inertia; React los consume con `useTranslation()`.
- El selector de idioma de la cabecera envía `POST /locale/{locale}`; `LocaleController` guarda la preferencia en sesión y el middleware `SetLocale` la aplica en cada petición.
- En móvil, `AppServiceProvider` lee el idioma del dispositivo con `Device::getInfo()` y lo resuelve con `LocaleResolver` como valor inicial.
- `config/nativephp.php` declara `supported_locales => ['es', 'en']`. `tests/Unit/TranslationFilesTest.php` verifica que ambos idiomas tengan las mismas claves y ningún texto vacío.

## Tests

```bash
php artisan test --compact
npm run typecheck
npm run build
php artisan native:validate
```

La suite PHP cubre la home en español e inglés, el cambio y persistencia de idioma, el rechazo de locales no soportados, la resolución de idioma del dispositivo, la paridad de traducciones, la cáscara nativa WebView, la capa de dominio (medicamentos, existencias, peso, ritmo cardiaco y citas, con validaciones y errores localizados) y los controladores web: dashboard con stock bajo y próxima cita, CRUD de medicamentos, tomas, reposiciones y ajustes, peso, ritmo cardiaco y citas separadas en próximas y pasadas, incluyendo mensajes flash y redirecciones.

## Estructura

```
app/Actions/Appointments/                        Agenda y edición de citas con médico obligatorio
app/Actions/Medications/                         Alta/edición y movimientos de stock
app/Actions/Vitals/                              Registro y edición de peso y ritmo cardiaco
app/Enums/MedicationMovementType.php             Tipos de movimiento de stock
app/Http/Controllers/                            Dashboard, locale y recursos de medicamentos, stock, peso, ritmo y citas
app/Http/Middleware/HandleInertiaRequests.php    Comparte idioma, traducciones y flash con React
app/Http/Middleware/SetLocale.php                Aplica el locale guardado en sesión
app/Models/                                      Medication, movimientos, peso, ritmo y citas
app/NativeComponents/WebViewShell.php            Pantalla nativa contenedora
app/Providers/AppServiceProvider.php             Locale por dispositivo y valores por defecto
app/Support/LocaleResolver.php                   Resuelve y valida locales soportados
database/factories/                              Fábricas de los modelos de dominio
database/migrations/                             Tablas de dominio y stock
resources/js/app.tsx                             Arranque de Inertia + React
resources/js/pages/Home.tsx                      Dashboard
resources/js/pages/{Medications,Weight,HeartRate,Appointments}/  Pantallas de cada módulo
resources/js/layouts/AppLayout.tsx               Cabecera, navegación, flash y pie
resources/js/components/                         Navegación, campos, estados vacíos, iconos e idioma
resources/js/lib/                                Traducciones, formato de fechas/números y estilos
resources/views/app.blade.php                    Plantilla raíz de Inertia
resources/views/native/web-view-shell.blade.php  WebView PHP a pantalla completa
routes/web.php                                   Rutas web
routes/mobile.php                                Rutas nativas
lang/{es,en}/app.php                             Traducciones de la app
lang/{es,en}/validation.php                      Mensajes de validación
tests/Feature/Actions/                           Tests de acciones de dominio
tests/Feature/Controllers/                       Tests de controladores y flujos web
tests/Feature/DashboardTest.php                  Dashboard con datos y estados vacíos
tests/Feature/HomePageTest.php                   Home web e idiomas
tests/Feature/Models/MedicationTest.php          Stock bajo en el modelo
tests/Feature/NativeShellTest.php                Cáscara nativa
tests/Unit/LocaleResolverTest.php                Resolución de locales
tests/Unit/TranslationFilesTest.php              Paridad de traducciones
```

## Alcance del MVP

1. Inventario de medicamentos con registro de tomas, reposiciones/ajustes y alerta **dentro de la app** cuando el stock esté en o por debajo del mínimo (sin push).
2. Peso y ritmo cardiaco como registros independientes.
3. Agenda de citas médicas con médico tratante obligatorio.

Fuera del MVP: gráficas, recordatorios, notificaciones push, exportar/importar, bloqueo biométrico y sincronización (exportar/importar y biometría quedan para una fase posterior).
