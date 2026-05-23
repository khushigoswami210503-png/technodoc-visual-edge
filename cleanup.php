<?php
$dir = '/home4/wmdtest/public_html/technodoc/demo/1/';
$files = ['technodoc-demo-1.tar.gz', 'extract.php', 'cleanup.php'];

foreach ($files as $file) {
    $path = $dir . $file;
    if (file_exists($path)) {
        @unlink($path);
        echo "✓ Removed: $file\n";
    }
}

echo "\n✓ Cleanup completed!";
?>
