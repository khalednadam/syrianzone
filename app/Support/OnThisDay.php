<?php

namespace App\Support;

use App\Http\Controllers\PrayerController;
use Illuminate\Support\Str;

/**
 * «في مثل هذا اليوم» on the homepage: the events of `on-this-day.json` and the
 * martyrs whose anniversary is today in Syria, oldest first.
 */
final class OnThisDay
{
    /**
     * @return list<array{year: int, title: string, body: string, href: string|null, sources: list<array{name: string, url: string}>}>
     */
    public static function events(): array
    {
        $today = PrayerController::todaySyriaInfo();
        // «السبت، 26 كانون الأول 2026» → «26 كانون الأول», the spelling of martyrs.json.
        $dayAndMonth = Str::beforeLast(Str::after($today['gregorian_ar'], '، '), ' ');
        $events = [];

        foreach (Facts::json('on-this-day') as $event) {
            if (substr($event['date'], 5) === substr($today['iso'], 5)) {
                $events[] = [
                    'year' => (int) substr($event['date'], 0, 4),
                    'title' => $event['title'],
                    'body' => $event['body'],
                    'href' => null,
                    'sources' => $event['sources'],
                ];
            }
        }

        $martyrs = Facts::json('martyrs');
        foreach ([...$martyrs['leaders'], ...$martyrs['register']] as $martyr) {
            // The whole text must be the date: «أواخر 2011» or «عُثر عليه في …» is not the day of death.
            if ($martyr['date'] === "{$dayAndMonth} {$martyr['year']}") {
                $events[] = [
                    'year' => $martyr['year'],
                    'title' => "استشهاد {$martyr['name']}",
                    'body' => $martyr['bio'],
                    'href' => '/martyrs',
                    'sources' => $martyr['sources'],
                ];
            }
        }

        usort($events, fn (array $first, array $second): int => $first['year'] <=> $second['year']);

        return $events;
    }
}
