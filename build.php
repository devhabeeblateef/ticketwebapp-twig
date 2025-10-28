<?php
require 'vendor/autoload.php';

$loader = new \Twig\Loader\FilesystemLoader('./templates'); // folder where your .twig files live
$twig = new \Twig\Environment($loader);

$pages = ['base', 'tickets', 'dashboard', 'auth/login', 'auth/signup', '404', 'landing']; // adjust as needed

foreach ($pages as $p) {
    $html = $twig->render("$p.twig");
    $outPath = "dist/$p.html";
    @mkdir(dirname($outPath), 0777, true);
    file_put_contents($outPath, $html);
    echo "Rendered $outPath\n";
}
