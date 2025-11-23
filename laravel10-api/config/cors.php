<?php

return [
'paths' => ['api/*'],
'allowed_methods' => ['*'],
'allowed_origins' => ['http://127.0.0.1:5173','http://localhost:5173'],
'allowed_headers' => ['*'],
'exposed_headers' => ['Content-Disposition'],
'supports_credentials' => false,
];
