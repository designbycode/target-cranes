<?php

namespace App\Listeners;

use App\Events\RiggingEnquiryReceived;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class SendClientRiggingEnquiryConfirmation
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(RiggingEnquiryReceived $event): void
    {
        //
    }
}
