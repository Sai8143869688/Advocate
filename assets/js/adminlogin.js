/* =========================================================
   Kakinada Bar Association - Admin Login
   Client-side validation + AJAX authentication
   NOTE: No credentials are stored or checked in this file.
   All authentication happens server-side via adminlogin.php
   ========================================================= */

$(function () {

    var $form = $('#loginForm');
    var $username = $('#username');
    var $password = $('#password');
    var $alertBox = $('#alertContainer');
    var $submitBtn = $form.find('button[type="submit"]');
    var submitBtnHtml = $submitBtn.html();

    /* ---------------------------------------------------
       Toggle password visibility
    --------------------------------------------------- */
    $('.toggle-password').on('click', function () {
        var isPassword = $password.attr('type') === 'password';
        $password.attr('type', isPassword ? 'text' : 'password');
        $(this).find('i')
            .toggleClass('bi-eye', !isPassword)
            .toggleClass('bi-eye-slash', isPassword);
    });

    /* ---------------------------------------------------
       jQuery Validate rules
    --------------------------------------------------- */
    $form.validate({
        rules: {
            username: {
                required: true,
                minlength: 3
            },
            password: {
                required: true,
                minlength: 6
            }
        },
        messages: {
            username: {
                required: "Please enter your username or email",
                minlength: "Username must be at least 3 characters"
            },
            password: {
                required: "Please enter your password",
                minlength: "Password must be at least 6 characters"
            }
        },
        errorElement: 'div',
        errorClass: 'invalid-feedback d-block',
        highlight: function (element) {
            $(element).addClass('is-invalid');
        },
        unhighlight: function (element) {
            $(element).removeClass('is-invalid');
        },
        errorPlacement: function (error, element) {
            // place error after the input-group wrapper, not the input itself
            error.insertAfter(element.closest('.input-group'));
        },

        submitHandler: function (form) {
            doLogin();
        }
    });

    /* ---------------------------------------------------
       Inline alert helper (uses #alertContainer in HTML)
    --------------------------------------------------- */
    function showAlert(type, message) {
        $alertBox
            .removeClass('d-none alert-success alert-danger')
            .addClass('alert-' + type)
            .text(message);
    }

    function hideAlert() {
        $alertBox.addClass('d-none').text('');
    }

    function setLoading(isLoading) {
        if (isLoading) {
            $submitBtn.prop('disabled', true)
                .html('<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Signing In...');
        } else {
            $submitBtn.prop('disabled', false).html(submitBtnHtml);
        }
    }

    /* ---------------------------------------------------
       AJAX login submit
    --------------------------------------------------- */
    function doLogin() {
        hideAlert();
        setLoading(true);

        var payload = {
            action: 'login',
            username: $.trim($username.val()),
            password: $password.val()
        };

        $.ajax({
            url: 'adminlogin.php',
            type: 'POST',
            dataType: 'json',
            data: payload,
            timeout: 15000
        })
            .done(function (response) {
                response = response || {};

                if (response.status === true || response.status === 'true') {
                    toastr.success(response.message || 'Login successful...!');
                    showAlert('success', response.message || 'Login successful. Redirecting...');

                    setTimeout(function () {
                        window.location.href = response.redirect || 'index.html';
                    }, 1000);

                } else {
                    var msg = response.message || 'Invalid username or password';
                    toastr.error(msg);
                    showAlert('danger', msg);
                    setLoading(false);
                    $password.val('').focus();
                }
            })
            .fail(function (jqXHR) {
                var msg = 'Something went wrong. Please try again.';

                if (jqXHR.status === 401) {
                    msg = 'Invalid username or password';
                } else if (jqXHR.status === 429) {
                    msg = 'Too many attempts. Please try again later.';
                } else if (jqXHR.status === 0) {
                    msg = 'Network error. Please check your connection.';
                }

                toastr.error(msg);
                showAlert('danger', msg);
                setLoading(false);
            });
    }

    /* ---------------------------------------------------
       Clear field-level error state as user types
    --------------------------------------------------- */
    $username.add($password).on('input', function () {
        $(this).removeClass('is-invalid');
        hideAlert();
    });

});