<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

$election = App\Models\Election::find(1);
$election->start_date = now()->subHour();
$election->end_date = now()->addDays(7);
$election->status = 'active';
$election->save();

echo "Election updated successfully!\n";
echo "Start Date: " . $election->start_date . "\n";
echo "End Date: " . $election->end_date . "\n";
echo "Status: " . $election->status . "\n";
