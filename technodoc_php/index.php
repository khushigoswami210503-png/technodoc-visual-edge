<?php
$pageTitle = "Home";
$activePage = "home";
include 'includes/header.php';
?>

<!-- Hero Section -->
<section class="hero-section text-center text-lg-start">
    <div class="hero-particles"></div> <!-- CSS particle effect placeholder -->
    <div class="container hero-content position-relative z-index-1">
        <div class="row align-items-center min-vh-100">
            <div class="col-lg-7" data-aos="fade-up" data-aos-delay="200">
                <span
                    class="d-inline-block py-1 px-3 rounded-pill bg-primary-dark text-white mb-3 text-uppercase font-weight-bold letter-spacing-1 shadow-sm">13+
                    Years of Excellence</span>
                <h1 class="display-3 fw-bold mb-4">Empowering Businesses with <span class="text-primary-light"
                        style="color: #4facfe;">Secure & Innovative</span> IT Solutions</h1>
                <p class="lead mb-5 opacity-90">From enterprise network security to scalable cloud infrastructure,
                    TechnoDoc Solutions delivers the future of technology today.</p>
                <div class="d-flex gap-3 justify-content-center justify-content-lg-start">
                    <a href="contact.php" class="btn btn-primary-custom btn-lg shadow-lg">Get Free Consultation</a>
                    <a href="services.php" class="btn btn-outline-custom btn-lg shadow-lg">Explore Services</a>
                </div>
            </div>
            <!-- Empty col for spacing on large screens, background image handles visual balance -->
        </div>
    </div>
</section>

<!-- Features / Intro -->
<section class="section-padding bg-white position-relative overflow-hidden">
    <div class="container">
        <div class="row justify-content-center text-center mb-5" data-aos="fade-up">
            <div class="col-lg-8">
                <h5 class="text-primary text-uppercase letter-spacing-2 mb-2">Why Choose Us</h5>
                <h2 class="display-5 fw-bold mb-3">Trusted by Leading Enterprises</h2>
                <p class="text-muted lead">We bridge the gap between complex technology and business growth with
                    tailored IT strategies.</p>
            </div>
        </div>

        <div class="row g-4">
            <!-- Feature 1 -->
            <div class="col-md-4" data-aos="fade-up" data-aos-delay="100">
                <div class="service-card text-center h-100 shadow-soft">
                    <div class="service-icon mb-4">
                        <i class="fas fa-shield-alt fa-3x text-primary"></i>
                    </div>
                    <h4 class="mb-3">Network Security</h4>
                    <p class="text-muted mb-0">Robust firewalls, intrusion detection, and comprehensive security audits
                        to protect your digital assets.</p>
                </div>
            </div>
            <!-- Feature 2 -->
            <div class="col-md-4" data-aos="fade-up" data-aos-delay="200">
                <div class="service-card text-center h-100 shadow-soft">
                    <div class="service-icon mb-4">
                        <i class="fas fa-cloud fa-3x text-primary"></i>
                    </div>
                    <h4 class="mb-3">Cloud Solutions</h4>
                    <p class="text-muted mb-0">Scalable, secure, and cost-effective cloud storage and computing power
                        for modern businesses.</p>
                </div>
            </div>
            <!-- Feature 3 -->
            <div class="col-md-4" data-aos="fade-up" data-aos-delay="300">
                <div class="service-card text-center h-100 shadow-soft">
                    <div class="service-icon mb-4">
                        <i class="fas fa-code fa-3x text-primary"></i>
                    </div>
                    <h4 class="mb-3">Software Development</h4>
                    <p class="text-muted mb-0">Custom software tailored to your workflows, enhancing productivity and
                        user experience.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Stats Section -->
<section class="py-5 bg-primary-dark text-white position-relative">
    <div class="container py-5">
        <div class="row text-center g-4">
            <div class="col-md-3 col-6" data-aos="zoom-in">
                <h2 class="display-4 fw-bold mb-0">13+</h2>
                <p class="lead opacity-75">Years Experience</p>
            </div>
            <div class="col-md-3 col-6" data-aos="zoom-in" data-aos-delay="100">
                <h2 class="display-4 fw-bold mb-0">500+</h2>
                <p class="lead opacity-75">Projects Delivered</p>
            </div>
            <div class="col-md-3 col-6" data-aos="zoom-in" data-aos-delay="200">
                <h2 class="display-4 fw-bold mb-0">150+</h2>
                <p class="lead opacity-75">Active Clients</p>
            </div>
            <div class="col-md-3 col-6" data-aos="zoom-in" data-aos-delay="300">
                <h2 class="display-4 fw-bold mb-0">99%</h2>
                <p class="lead opacity-75">Client Satisfaction</p>
            </div>
        </div>
    </div>
</section>

<!-- Gallery Showcase -->
<section class="section-padding bg-light">
    <div class="container">
        <div class="text-center mb-5" data-aos="fade-up">
            <h5 class="text-primary text-uppercase letter-spacing-2">Portfolio Showcase</h5>
            <h2 class="display-5 fw-bold">Our Recent Projects</h2>
        </div>
        <div class="row g-3">
            <div class="col-lg-4 col-md-6" data-aos="fade-up">
                <div class="rounded-lg-custom overflow-hidden shadow-soft position-relative group">
                    <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800"
                        class="img-fluid w-100 transition-transform hover-scale" alt="Cyber Security Project">
                    <div class="position-absolute bottom-0 start-0 w-100 p-3 bg-gradient-dark text-white">
                        <h5 class="mb-0">Cyber Security Audit</h5>
                    </div>
                </div>
            </div>
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
                <div class="rounded-lg-custom overflow-hidden shadow-soft position-relative group">
                    <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
                        class="img-fluid w-100 transition-transform hover-scale" alt="Cloud Infrastructure">
                    <div class="position-absolute bottom-0 start-0 w-100 p-3 bg-gradient-dark text-white">
                        <h5 class="mb-0">Cloud Migration</h5>
                    </div>
                </div>
            </div>
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
                <div class="rounded-lg-custom overflow-hidden shadow-soft position-relative group">
                    <img src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=800"
                        class="img-fluid w-100 transition-transform hover-scale" alt="IT Consulting">
                    <div class="position-absolute bottom-0 start-0 w-100 p-3 bg-gradient-dark text-white">
                        <h5 class="mb-0">Enterprise Consulting</h5>
                    </div>
                </div>
            </div>
        </div>
        <div class="text-center mt-5">
            <a href="services.php" class="btn btn-outline-primary px-5 py-3 rounded-pill fw-bold">View All Projects</a>
        </div>
    </div>
</section>

<!-- Testimonials -->
<section class="section-padding bg-white">
    <div class="container">
        <div class="text-center mb-5" data-aos="fade-up">
            <h5 class="text-primary text-uppercase letter-spacing-2">Client Stories</h5>
            <h2 class="display-5 fw-bold">What Our Partners Say</h2>
        </div>

        <div class="row g-4">
            <div class="col-md-4" data-aos="fade-up">
                <div class="card border-0 shadow-soft h-100 p-4">
                    <div class="card-body">
                        <div class="mb-3 text-warning">
                            <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i
                                class="fas fa-star"></i><i class="fas fa-star"></i>
                        </div>
                        <p class="card-text text-muted fst-italic">"TechnoDoc transformed our entire IT infrastructure.
                            Their network security solutions are world-class and have given us peace of mind."</p>
                        <div class="d-flex align-items-center mt-4">
                            <div class="flex-grow-1">
                                <h6 class="mb-0 fw-bold text-primary-dark">Rajesh Sharma</h6>
                                <small class="text-muted">CTO, LogiFreight India</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-md-4" data-aos="fade-up" data-aos-delay="100">
                <div class="card border-0 shadow-soft h-100 p-4">
                    <div class="card-body">
                        <div class="mb-3 text-warning">
                            <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i
                                class="fas fa-star"></i><i class="fas fa-star"></i>
                        </div>
                        <p class="card-text text-muted fst-italic">"The cloud migration was seamless. Our team's
                            productivity increased by 40% after the transition. Highly recommended!"</p>
                        <div class="d-flex align-items-center mt-4">
                            <div class="flex-grow-1">
                                <h6 class="mb-0 fw-bold text-primary-dark">Priya Mehta</h6>
                                <small class="text-muted">Director, DesignCraft Studios</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-md-4" data-aos="fade-up" data-aos-delay="200">
                <div class="card border-0 shadow-soft h-100 p-4">
                    <div class="card-body">
                        <div class="mb-3 text-warning">
                            <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i
                                class="fas fa-star"></i><i class="fas fa-star"></i>
                        </div>
                        <p class="card-text text-muted fst-italic">"Reliable, professional, and always ahead of the
                            curve. TechnoDoc is our go-to technology partner for all hardware needs."</p>
                        <div class="d-flex align-items-center mt-4">
                            <div class="flex-grow-1">
                                <h6 class="mb-0 fw-bold text-primary-dark">Vikram Singh</h6>
                                <small class="text-muted">CFO, FinanceFirst Corp</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Call to Action -->
<section class="py-5 bg-primary text-white text-center">
    <div class="container py-4" data-aos="zoom-in">
        <h2 class="display-5 fw-bold mb-4">Ready to Transform Your Business?</h2>
        <p class="lead mb-4 opacity-90 max-w-600 mx-auto">Join hundreds of satisfied clients who trust TechnoDoc for
            their IT infrastructure.</p>
        <a href="contact.php" class="btn btn-light btn-lg text-primary fw-bold shadow-lg px-5 py-3 rounded-pill">Contact
            Us Today</a>
    </div>
</section>

<?php include 'includes/footer.php'; ?>