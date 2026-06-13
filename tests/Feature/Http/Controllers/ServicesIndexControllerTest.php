<?php

use Inertia\Testing\AssertableInertia as Assert;

test('it renders the services page', function () {
    $response = $this->get(route('services'));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page->component('services'));
});
