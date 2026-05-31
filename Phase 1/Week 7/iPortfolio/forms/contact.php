<?php
// Configuration
$receiving_email_address = "abenezerzewge0@gmail.com"; // <-- Replace this with your actual email

// Validate POST Request
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
  http_response_code(405);
  echo json_encode(["error" => "Method Not Allowed"]);
  exit();
}

// Sanitize Inputs
$name    = htmlspecialchars(trim($_POST['name'] ?? ''));
$email   = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$subject = htmlspecialchars(trim($_POST['subject'] ?? ''));
$message = htmlspecialchars(trim($_POST['message'] ?? ''));

// Validation
$errors = [];
if (empty($name))    $errors[] = "Name is required.";
if (!$email)         $errors[] = "Valid email is required.";
if (empty($subject)) $errors[] = "Subject is required.";
if (empty($message)) $errors[] = "Message cannot be empty.";

if (!empty($errors)) {
  http_response_code(400);
  echo json_encode(["error" => $errors]);
  exit();
}

// Email Headers
$headers = "From: $name <$email>\r\n" .
           "Reply-To: $email\r\n" .
           "Content-Type: text/plain; charset=UTF-8";

// Email Body
$email_body = "You have received a new message from your contact form.\n\n";
$email_body .= "Name: $name\n";
$email_body .= "Email: $email\n";
$email_body .= "Subject: $subject\n";
$email_body .= "Message:\n$message\n";

// Send Email
$sent = mail($receiving_email_address, $subject, $email_body, $headers);

if ($sent) {
  echo json_encode(["success" => "Your message has been sent. Thank you!"]);
} else {
  http_response_code(500);
  echo json_encode(["error" => "Failed to send email. Please try again later."]);
}
?>
