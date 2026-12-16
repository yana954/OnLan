<?php
// Copy to /home/<cPanel account>/onlan-config.php (one level ABOVE public_html,
// so it is never served by the web server). Never commit the real file.
return [
    'mail_to' => 'info@onlan.com.ua',          // where leads are e-mailed ('' to disable)
    'mail_from' => 'no-reply@onlan.com.ua',    // an address on your own domain
    'telegram_token' => '',                    // bot token from @BotFather ('' to disable)
    'telegram_chat_id' => '',                  // chat or group id
];
