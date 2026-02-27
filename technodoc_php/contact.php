<?php
$pageTitle = "Contact Us";
$activePage = "contact";
include 'includes/header.php';
?>

<!-- Page Header -->
<header class="bg-primary-dark text-white py-5 mb-5 text-center">
    <div class="container py-5">
        <h1 class="display-4 fw-bold">Contact TechnoDoc</h1>
        <p class="lead opacity-80">We'd love to hear from you. Get in touch for a free consultation.</p>
    </div>
</header>

<!-- Contact Form & Info -->
<section class="section-padding contact-hero">
    <div class="container">
        <div class="row g-5">
            <!-- Contact Details -->
            <div class="col-lg-5" data-aos="fade-right">
                <div class="bg-white p-5 rounded-lg-custom shadow-soft h-100">
                    <h3 class="mb-4 text-primary-dark">Get in Touch</h3>
                    <p class="mb-4 text-muted">Have a project in mind or need support? Reach out to our expert team.</p>

                    <div class="d-flex align-items-center mb-4">
                        <div class="bg-light p-3 rounded-circle me-3">
                            <i class="fas fa-phone-alt fa-lg text-primary"></i>
                        </div>
                        <div>
                            <h6 class="mb-0 fw-bold">Phone</h6>
                            <a href="tel:+919081278602" class="text-decoration-none text-muted">+91 90812 78602</a>
                        </div>
                    </div>

                    <div class="d-flex align-items-center mb-4">
                        <div class="bg-light p-3 rounded-circle me-3">
                            <i class="fas fa-envelope fa-lg text-primary"></i>
                        </div>
                        <div>
                            <h6 class="mb-0 fw-bold">Email</h6>
                            <a href="mailto:dhwanii.panchal@technodoc.in"
                                class="text-decoration-none text-muted">dhwanii.panchal@technodoc.in</a>
                        </div>
                    </div>

                    <div class="d-flex align-items-center mb-4">
                        <div class="bg-light p-3 rounded-circle me-3">
                            <i class="fas fa-map-marker-alt fa-lg text-primary"></i>
                        </div>
                        <div>
                            <h6 class="mb-0 fw-bold">Address</h6>
                            <p class="mb-0 text-muted">Surat, Gujarat, India</p>
                        </div>
                    </div>

                    <div class="mt-5">
                        <h6 class="fw-bold mb-3">Connect With Us</h6>
                        <div class="d-flex gap-3">
                            <a href="#"
                                class="btn btn-primary-custom rounded-circle p-0 d-flex align-items-center justify-content-center"
                                style="width:40px;height:40px;"><i class="fab fa-facebook-f"></i></a>
                            <a href="#"
                                class="btn btn-primary-custom rounded-circle p-0 d-flex align-items-center justify-content-center"
                                style="width:40px;height:40px;"><i class="fab fa-twitter"></i></a>
                            <a href="#"
                                class="btn btn-primary-custom rounded-circle p-0 d-flex align-items-center justify-content-center"
                                style="width:40px;height:40px;"><i class="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Form -->
            <div class="col-lg-7" data-aos="fade-left">
                <div class="bg-white p-5 rounded-lg-custom shadow-soft">
                    <h3 class="mb-4 text-primary-dark">Send a Message</h3>

                    <!-- Alert Placeholder -->
                    <?php if (isset($_GET['status']) && $_GET['status'] == 'success'): ?>
                        <div class="alert alert-success">Message sent successfully! We will contact you soon.</div>
                    <?php elseif (isset($_GET['status']) && $_GET['status'] == 'error'): ?>
                        <div class="alert alert-danger">Error sending message. Please try again later.</div>
                    <?php endif; ?>

                    <form action="process.php" method="POST">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label for="name" class="form-label">Your Name</label>
                                <input type="text" class="form-control" id="name" name="name" required
                                    placeholder="John Doe">
                            </div>
                            <div class="col-md-6">
                                <label for="email" class="form-label">Your Email</label>
                                <input type="email" class="form-control" id="email" name="email" required
                                    placeholder="john@example.com">
                            </div>
                            <div class="col-md-6">
                                <label for="phone" class="form-label">Phone Number</label>
                                <input type="tel" class="form-control" id="phone" name="phone"
                                    placeholder="+91 98765 43210">
                            </div>
                            <div class="col-md-6">
                                <label for="subject" class="form-label">Subject</label>
                                <input type="text" class="form-control" id="subject" name="subject" required
                                    placeholder="Service Inquiry">
                            </div>
                            <div class="col-12">
                                <label for="message" class="form-label">Message</label>
                                <textarea class="form-control" id="message" name="message" rows="5" required
                                    placeholder="How can we help you?"></textarea>
                            </div>
                            <!-- Honeypot -->
                            <div style="display:none;">
                                <input type="text" name="honeypot" id="honeypot">
                            </div>

                            <div class="col-12 mt-4">
                                <button type="submit"
                                    class="btn btn-primary-custom w-100 py-3 shadow-lg fw-bold text-uppercase letter-spacing-1">Send
                                    Message</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Map Parallax -->
<section class="py-5 bg-light">
    <div class="container-fluid p-0">
        <!-- Placeholder for Map -->
        <div class="bg-secondary opacity-50 w-100 d-flex align-items-center justify-content-center"
            style="height: 400px; background-image: url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/2000px-World_map_blank_without_borders.svg.png'); background-size: cover; background-position: center;">
            <h3 class="text-white bg-dark p-3 rounded opacity-75">Interactive Map Disabled for demo</h3>
        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>