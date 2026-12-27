<?php

use App\NativeComponents\WebViewShell;
use Illuminate\Support\Facades\Route;

Route::native('/app', WebViewShell::class);
