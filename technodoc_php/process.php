<?php
// Simple form processing
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Honeypot check
    if (!empty($_POST['honeypot'])) {
        die("Robot detected.");
    }

    $name = strip_tags(trim($_POST["name"]));
    $name = str_replace(array("\r", "\n"), array(" ", " "), $name);
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $phone = strip_tags(trim($_POST["phone"]));
    $subject = strip_tags(trim($_POST["subject"]));
    $message = trim($_POST["message"]);

    // Check required fields
    if (empty($name) OR empty($message) OR !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        header("Location: contact.php?status=error&msg=fields");
        exit;
    }

    // Recipient
    $recipient = "dhwanii.panchal@technodoc.in";

    // Set the email subject
    $email_subject = "New Contact from $name: $subject";

    // Build the email content
    $email_content = "Name: $name\n";
    $email_content .= "Email: $email\n";
    $email_content .= "Phone: $phone\n\n";
    $email_content .= "Message:\n$message\n";

    // Build the email headers
    $email_headers = "From: $name <$email>";

    // Send the email
    if (mail($recipient, $email_subject, $email_content, $email_headers)) {
        header("Location: contact.php?status=success");
    } else {
        header("Location: contact.php?status=error&msg=server");
    }

} else {
    // Not a POST request
    header("Location: contact.php");
}
?>