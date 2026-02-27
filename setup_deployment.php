<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

$baseDir = __DIR__;
$targetDir = $baseDir . '/demo-8';
$assetsDir = $targetDir . '/assets';

echo "<pre>";
echo "Starting checks...\n";

// 1. Create demo-8 directory
if (!file_exists($targetDir)) {
    if (mkdir($targetDir, 0755, true)) {
        echo "Created directory: $targetDir\n";
    } else {
        echo "Failed to create directory: $targetDir\n";
    }
} else {
    echo "Directory already exists: $targetDir\n";
}

// 1b. Create assets directory
if (!file_exists($assetsDir)) {
    if (mkdir($assetsDir, 0755, true)) {
        echo "Created directory: $assetsDir\n";
    } else {
        echo "Failed to create directory: $assetsDir\n";
    }
} else {
    echo "Directory already exists: $assetsDir\n";
}

// 2. Create demo-8/.htaccess
$demoHtaccess = $targetDir . '/.htaccess';
$demoRules = "<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteBase /demo-8/\nRewriteRule ^index\.html$ - [L]\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule . /demo-8/index.html [L]\n</IfModule>";
if (file_put_contents($demoHtaccess, $demoRules)) {
    echo "Created demo-8/.htaccess\n";
} else {
    echo "Failed to create demo-8/.htaccess\n";
}

// 3. Update Root .htaccess
$rootHtaccess = $baseDir . '/.htaccess';
if (file_exists($rootHtaccess)) {
    $content = file_get_contents($rootHtaccess);
    $exclusion = "RewriteCond %{REQUEST_URI} !^/demo-8/";

    if (strpos($content, $exclusion) === false) {
        $found = false;
        // Try injecting after RewriteEngine On
        if (strpos($content, 'RewriteEngine On') !== false) {
            $newContent = str_replace('RewriteEngine On', "RewriteEngine On\n" . $exclusion, $content);
            $found = true;
        }
        // Fallback: Before first RewriteRule
        else if (strpos($content, 'RewriteRule') !== false) {
            $newContent = preg_replace('/RewriteRule/', $exclusion . "\nRewriteRule", $content, 1);
            $found = true;
        }

        if ($found) {
            copy($rootHtaccess, $rootHtaccess . '.bak'); // Backup
            if (file_put_contents($rootHtaccess, $newContent)) {
                echo "Updated root .htaccess (Backup saved as .htaccess.bak)\n";
            } else {
                echo "Failed to write root .htaccess\n";
            }
        } else {
            echo "Could not find simple injection point in root .htaccess\n";
        }
    } else {
        echo "Root .htaccess already contains exclusion.\n";
    }
} else {
    echo "Root .htaccess not found!\n";
}

echo "Done.\n";
echo "</pre>";

// Self-delete
// unlink(__FILE__);
?>