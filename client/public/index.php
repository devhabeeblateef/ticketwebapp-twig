<?php
require_once __DIR__ . '/../vendor/autoload.php';

$loader = new \Twig\Loader\FilesystemLoader(__DIR__ . '/../templates');
$twig = new \Twig\Environment($loader, [
    'cache' => false, // turn off for dev
]);

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Simple route map for server-rendered pages.
// Note: authentication and session token handled client-side (localStorage).
switch ($path) {
    case '/':
    case '/landing':
        echo $twig->render('landing.twig', []);
        break;
    case '/auth/login':
        echo $twig->render('auth/login.twig', []);
        break;
    case '/auth/signup':
        echo $twig->render('auth/signup.twig', []);
        break;
    case '/dashboard':
        echo $twig->render('dashboard.twig', []);
        break;
    case '/tickets':
        echo $twig->render('tickets.twig', []);
        break;
    default:
        http_response_code(404);
        echo $twig->render('404.twig', []);
        break;
}
