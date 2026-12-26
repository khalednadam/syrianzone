<?php

namespace App\Http\Controllers;

use App\Support\OnThisDay;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        return Inertia::render('Home', ['onThisDay' => OnThisDay::events()]);
    }
}
