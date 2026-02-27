<?php
$pageTitle = "Blog";
$activePage = "blog";
include 'includes/header.php';
?>

<header class="bg-primary-dark text-white py-5 mb-5 text-center">
    <div class="container py-5">
        <h1 class="display-4 fw-bold">Latest Insights</h1>
        <p class="lead opacity-80">Tech trends, security tips, and industry news.</p>
    </div>
</header>

<section class="section-padding blog-hero">
    <div class="container">
        <div class="row g-4 justify-content-center">

            <div class="col-lg-4 col-md-6" data-aos="fade-up">
                <div class="card border-0 shadow-soft h-100 rounded-lg-custom overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800"
                        class="card-img-top" alt="Cyber Security">
                    <div class="card-body p-4">
                        <small class="text-primary fw-bold text-uppercase mb-2 d-block">Security</small>
                        <h4 class="card-title fw-bold"><a href="#" class="text-dark text-decoration-none">5 Common Cyber
                                Threats in 2024</a></h4>
                        <p class="card-text text-muted mt-3">Learn about the latest phishing scams and ransomware
                            attacks targeting businesses and how to prevent them.</p>
                        <a href="#" class="btn btn-link text-primary p-0 fw-bold mt-2">Read More <i
                                class="fas fa-arrow-right ms-1"></i></a>
                    </div>
                </div>
            </div>

            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
                <div class="card border-0 shadow-soft h-100 rounded-lg-custom overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
                        class="card-img-top" alt="Cloud Storage">
                    <div class="card-body p-4">
                        <small class="text-primary fw-bold text-uppercase mb-2 d-block">Cloud</small>
                        <h4 class="card-title fw-bold"><a href="#" class="text-dark text-decoration-none">Why Your
                                Business Needs Cloud Backup</a></h4>
                        <p class="card-text text-muted mt-3">Data loss can cost millions. Discover why redundant cloud
                            backups are essential for business continuity.</p>
                        <a href="#" class="btn btn-link text-primary p-0 fw-bold mt-2">Read More <i
                                class="fas fa-arrow-right ms-1"></i></a>
                    </div>
                </div>
            </div>

            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
                <div class="card border-0 shadow-soft h-100 rounded-lg-custom overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1531297461136-82lw8m?auto=format&fit=crop&q=80&w=800"
                        class="card-img-top" alt="Hardware Maintenance">
                    <div class="card-body p-4">
                        <small class="text-primary fw-bold text-uppercase mb-2 d-block">Hardware</small>
                        <h4 class="card-title fw-bold"><a href="#" class="text-dark text-decoration-none">Extending the
                                Lifespan of Your IT Assets</a></h4>
                        <p class="card-text text-muted mt-3">Simple maintenance tips to keep your servers and
                            workstations running smoothly for years.</p>
                        <a href="#" class="btn btn-link text-primary p-0 fw-bold mt-2">Read More <i
                                class="fas fa-arrow-right ms-1"></i></a>
                    </div>
                </div>
            </div>

        </div>

        <div class="text-center mt-5">
            <button class="btn btn-outline-primary px-5 py-3 rounded-pill fw-bold" disabled>No More Posts</button>
        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>