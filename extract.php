<?php
$tarFile = '/home4/wmdtest/public_html/technodoc/demo/1/technodoc-demo-1.tar.gz';
$extractPath = '/home4/wmdtest/public_html/technodoc/demo/1/';

if (file_exists($tarFile)) {
    // Extract tar.gz using system tar command
    $cmd = "cd " . escapeshellarg($extractPath) . " && tar -xzf " . escapeshellarg(basename($tarFile));
    $output = shell_exec($cmd);
    
    // Remove the tar.gz file after extraction
    @unlink($tarFile);
    
    echo json_encode([
        'status' => 'success',
        'message' => 'Files extracted successfully',
        'command' => $cmd,
        'output' => $output
    ]);
} else {
    echo json_encode([
        'status' => 'error',
        'message' => 'Tar file not found at ' . $tarFile
    ]);
}
?>
