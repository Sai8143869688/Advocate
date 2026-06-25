<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Guest Login | Kakinada Bar Association</title>
    <!-- Google Fonts: Playfair Display & Inter -->
    <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700&display=swap"
        rel="stylesheet">
    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="assets/css/forgotpassword.css">
</head>

<body class="d-flex align-items-center min-vh-100 py-4 py-md-5">
    <div class="container px-3">
        <div class="row align-items-center justify-content-center g-4 g-lg-5">

            <!-- Left: Brand Panel -->
            <div class="col-12 col-lg-5 text-center text-lg-start text-white">
                <a href="index.php" class="text-decoration-none d-inline-block mb-3 mb-md-4">
                    <i class="bi bi-bank2 text-gold display-4 display-lg-3"></i>
                </a>
                <h1 class="brand-text text-white fs-2 fs-md-1 mb-2">Kakinada Bar Association</h1>
                <p class="text-uppercase small text-gold-soft letter-spacing-wide mb-3 mb-md-4">Estd. 1895</p>
                <div class="gold-divider mx-auto mx-lg-0 mb-3 mb-md-4"></div>
                <p class="text-white-50 fs-6 d-none d-lg-block mx-auto mx-lg-0" style="max-width: 420px;">
                    Equipping our members with modern digital libraries, pro bono aids,
                    and continuous legal workshops to support professional growth.
                </p>
                <div class="d-none d-lg-flex align-items-center gap-2 mt-5 text-white-50 small">
                    <i class="bi bi-shield-check text-gold"></i>
                    <span>Secure Guest Access Portal</span>
                </div>
            </div>

            <!-- Right: Login Card -->
            <div class="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">
                <div class="card login-card border-0 shadow-lg mx-auto" style="max-width: 500px;">
                    <div class="card-body p-3 p-sm-4 p-md-5">

                        <div class="text-center mb-4">
                            <h3 class="brand-text text-navy mb-0 fs-4 fs-md-3">
                                Forgot Password
                            </h3>

                            <p class="text-muted small mt-2 mb-0">
                                Enter your registered Email to receive an OTP for password reset.
                            </p>
                            <div class="gold-divider mx-auto mt-3"></div>
                        </div>

                        <form id="forgotPasswordForm" novalidate>

                            <!-- Alert Message -->
                            <div id="alertContainer" class="d-none alert py-2 px-3 mb-3 small" role="alert"></div>

                            <!-- Phone Number -->
                            <div class="mb-3">
                                <label for="Guestnumber" class="form-label fw-semibold text-navy small">
                                    Registered Email
                                </label>
                                <div class="input-group input-group-lg">
                                    <span class="input-group-text bg-light border-end-0 text-gold">
                                        <i class="bi bi-envelope"></i>
                                    </span>
                                    <input type="Email"  class="form-control border-start-0 ps-0 fs-6"
                                        placeholder="Enter Registered Email" maxlength="10" required>
                                </div>
                            </div>

                            <!-- Send OTP Button -->
                            <div class="d-grid">
                                <button type="submit" class="btn btn-gold fw-bold py-2">
                                    Send OTP
                                    <i class="bi bi-send ms-1"></i>
                                </button>
                            </div>

                        </form>

                        <!-- Back Button link -->
                        <div class="text-center mt-4">
                            <a href="index.php" class="text-decoration-none text-muted small hover-link-gold">
                                <i class="bi bi-arrow-left me-1"></i> Return to Main Website
                            </a>
                        </div>

                    </div>
                </div>
                <p class="text-center text-white-50 small mt-3 mt-md-4 mb-0">
                    &copy; 2026 Kakinada Bar Association. All Rights Reserved.
                </p>
            </div>

        </div>
    </div>

    <!-- Bootstrap 5.3.3 JS Bundle -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
        crossorigin="anonymous"></script>
    <!-- Custom JS script -->
    <script src="assets/guestlogin.js"></script>
</body>

</html>