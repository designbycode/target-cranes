<?php

use Inertia\Testing\AssertableInertia as Assert;

test('it renders the lifting-calculator page', function () {
    $response = $this->get(route('lifting-calculator'));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page->component('lifting-calculator'));
});
