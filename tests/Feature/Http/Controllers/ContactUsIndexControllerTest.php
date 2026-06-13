<?php

use Inertia\Testing\AssertableInertia as Assert;

test('it renders the contact-us page', function () {
    $response = $this->get(route('contact-us'));

    $response->assertStatus(200);
    $response->assertInertia(fn (Assert $page) => $page->component('contact-us'));
});
