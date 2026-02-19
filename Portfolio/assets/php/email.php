<?php

ini_set('display_errors', 1);
error_reporting(E_ALL);

require_once __DIR__ . '/../../../vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as PHPMailerException;
use Dotenv\Dotenv;

header('Content-Type: application/json');

// Protect everything with a try/catch block
try {

    // Load environment variables
    $dotenv = Dotenv::createImmutable(__DIR__ . '/../../../');
    $dotenv->load();

    // Extract and sanitize form data
    $name = htmlspecialchars(trim($_POST['name'] ?? ''));
    $email = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
    $subject = htmlspecialchars(trim($_POST['subject'] ?? ''));
    $message = htmlspecialchars(trim($_POST['message'] ?? ''));

    // Validate fields
    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        http_response_code(422);
        echo json_encode(["status" => "error", "message" => "All fields are required."]);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(422);
        echo json_encode(["status" => "error", "message" => "Invalid email address."]);
        exit;
    }

    // Validate SMTP credentials loaded
    $smtpUsername = $_ENV['SMTP_USERNAME'];
    $smtpPassword = $_ENV['SMTP_PASSWORD'];


    // Setup PHPMailer
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = "smtp.gmail.com";
    $mail->SMTPAuth = true;
    $mail->Username = $smtpUsername;
    $mail->Password = $smtpPassword;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = 587;

    // Set email headers
    $mail->setFrom($smtpUsername, 'Phillip Bradshaw');
    $mail->addAddress($smtpUsername, 'Phillip Bradshaw');
    $mail->addReplyTo($email, $name);

    // Email content
    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body = "You have received a new message from $name<br>
                   <strong>Email:</strong> $email <br>
                   <strong>Subject:</strong> $subject <br>
                   <strong>Message:</strong> $message <br>";
    $mail->AltBody = "You have received a new message from $name\n
                      Email: $email\n
                      Subject: $subject\n
                      Message: $message\n";

    // Send mail
    if ($mail->send()) {
        //http_response_code(200);
        echo json_encode(["status" => "success", "message" => "Email sent!"]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Failed to send email."]);
    }
} catch (PHPMailerException $e) {
    error_log("PHPMailer Error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "An error occurred while sending the email."]);
} catch (Exception $e) {
    error_log("General Error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "An unexpected error occurred."]);
}
