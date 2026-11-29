<?php
declare(strict_types=1);

/**
 * Конфигурация приложения.
 *
 * Значения по умолчанию заданы ниже. Реальные настройки и секреты хранятся
 * в файле .env рядом с этим файлом и переопределяют значения по умолчанию:
 * если .env отсутствует или ключа в нём нет, берётся значение по умолчанию.
 * Пример — .env.example. Файл .env не попадает в репозиторий.
 *
 * Формат .env: по строке KEY=VALUE, `#` или `;` в начале строки — комментарий,
 * значения можно брать в одинарные или двойные кавычки.
 */

$defaults = [
    // 'sqlite' (основной вариант) или 'mysql' (опционально).
    'DB_DRIVER' => 'sqlite',

    // Путь к файлу SQLite. Лучше вынести за пределы корня сайта.
    'DB_PATH' => __DIR__ . '/data/santa.sqlite',

    // Только для MySQL:
    'DB_DSN' => 'mysql:host=localhost;dbname=santa;charset=utf8mb4',
    'DB_USER' => 'santa',
    'DB_PASS' => '',

    // Хеш пароля суперадминистратора: password_hash('ваш пароль', PASSWORD_DEFAULT).
    // Пустая строка отключает панель суперадмина (403).
    'SUPERADMIN_HASH' => '',

    'MIN_PARTICIPANTS' => 3,
    'MAX_ROOMS' => 300,
    'MAX_USERS_PER_ROOM' => 200,
    'ALLOW_EDIT_AFTER_DRAW' => false,
    'SESSION_DAYS' => 7,
    'FORCE_HTTPS' => true,
    'TRUST_PROXY_HEADERS' => false,
];

// Приводим значение из .env к типу значения по умолчанию.
$cast = static function (string $raw, $default) {
    if (is_bool($default)) {
        return in_array(strtolower($raw), ['1', 'true', 'yes', 'on'], true);
    }
    if (is_int($default)) {
        return (int)$raw;
    }
    return $raw;
};

$config = $defaults;
$envFile = __DIR__ . DIRECTORY_SEPARATOR . '.env';

if (is_file($envFile) && is_readable($envFile)) {
    $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines ?: [] as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#' || $line[0] === ';') {
            continue;
        }
        if (strncmp($line, 'export ', 7) === 0) {
            $line = trim(substr($line, 7));
        }
        $position = strpos($line, '=');
        if ($position === false) {
            continue;
        }
        $key = trim(substr($line, 0, $position));
        if (!array_key_exists($key, $defaults)) {
            continue;
        }
        $value = trim(substr($line, $position + 1));
        $length = strlen($value);
        if ($length >= 2) {
            $first = $value[0];
            $last = $value[$length - 1];
            if (($first === '"' && $last === '"') || ($first === "'" && $last === "'")) {
                $value = substr($value, 1, -1);
            }
        }
        $config[$key] = $cast($value, $defaults[$key]);
    }
}

// Относительный DB_PATH считаем от каталога конфига, а не от текущего каталога процесса.
$dbPath = (string)$config['DB_PATH'];
if ($dbPath !== '' && preg_match('#^(/|[A-Za-z]:[\\\\/])#', $dbPath) !== 1) {
    $config['DB_PATH'] = __DIR__ . DIRECTORY_SEPARATOR . $dbPath;
}

unset($cast, $envFile, $lines, $line, $position, $key, $value, $length, $first, $last, $dbPath);

return $config;