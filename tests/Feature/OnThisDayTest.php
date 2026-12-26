<?php

use App\Support\Facts;
use App\Support\OnThisDay;
use Illuminate\Support\Carbon;

test('every event has a real date, its text and an https source', function () {
    foreach (Facts::json('on-this-day') as $event) {
        expect(Carbon::canBeCreatedFromFormat($event['date'], 'Y-m-d'))->toBeTrue($event['date'])
            ->and($event['title'])->not->toBe('')
            ->and($event['body'])->not->toBe('')
            ->and($event['sources'])->not->toBeEmpty();

        foreach ($event['sources'] as $source) {
            expect($source['name'])->not->toBe('')
                ->and($source['url'])->toStartWith('https://');
        }
    }
});

test('the homepage carries the events of the day, oldest first', function () {
    $this->travelTo(Carbon::parse('2027-03-08 12:00', 'Asia/Damascus'));

    $this->get('/')->assertOk()->assertInertia(fn ($page) => $page
        ->component('Home')
        ->has('onThisDay', 2)
        ->where('onThisDay.0.year', 1920)
        ->where('onThisDay.1.year', 1963));
});

test('the day changes at midnight in Syria', function () {
    $this->travelTo(Carbon::parse('2026-12-07 20:59', 'UTC'));
    expect(OnThisDay::events())->toBe([]);

    $this->travelTo(Carbon::parse('2026-12-07 21:00', 'UTC'));
    expect(array_column(OnThisDay::events(), 'year'))->toBe([2024]);
});

test('a martyr appears on the exact day of death only', function () {
    // The martyrs of 18 March 2011 join that day's event.
    $this->travelTo(Carbon::parse('2027-03-18 12:00', 'Asia/Damascus'));
    expect(array_column(OnThisDay::events(), 'href'))->toBe([null, '/martyrs', '/martyrs']);

    // One record says «عُثر عليه في 9 كانون الأول 2024»: found, not killed, that day.
    $this->travelTo(Carbon::parse('2026-12-09 12:00', 'Asia/Damascus'));
    expect(OnThisDay::events())->toBe([]);
});
