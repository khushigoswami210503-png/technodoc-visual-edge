<?php
$pageTitle = "Testimonials";
$activePage = "testimonials";
include 'includes/header.php';
?>

<div class="container py-5 my-5 testimonials-hero">
    <h2 class="text-center mb-5 display-4 fw-bold">Client Testimonials</h2>
    <div class="row g-4 justify-content-center">
        <!-- Reusing testimonials from index for dedicated page, just expanded -->
        <div class="col-md-6 col-lg-4">
            <div class="card p-4 h-100 shadow-soft border-0">
                <blockquote class="blockquote mb-0 fst-italic">
                    <p>"The team at TechnoDoc is outstanding. They solved our server issues over the weekend without any
                        data loss."</p>
                    <footer class="blockquote-footer mt-3">Anita Desai, <cite title="Source Title">TravelWorld
                            Inc.</cite></footer>
                </blockquote>
            </div>
        </div>
        <div class="col-md-6 col-lg-4">
            <div class="card p-4 h-100 shadow-soft border-0">
                <blockquote class="blockquote mb-0 fst-italic">
                    <p>"Professional, timely, and cost-effective. Their software development team built exactly what we
                        needed."</p>
                    <footer class="blockquote-footer mt-3">Rahul Mehta, <cite title="Source Title">FinTech
                            Solutions</cite></footer>
                </blockquote>
            </div>
        </div>
        <div class="col-md-6 col-lg-4">
            <div class="card p-4 h-100 shadow-soft border-0">
                <blockquote class="blockquote mb-0 fst-italic">
                    <p>"We rely on TechnoDoc for all our hardware procurement and maintenance. They never let us down."
                    </p>
                    <footer class="blockquote-footer mt-3">Suresh Patel, <cite title="Source Title">Logistics Hub</cite>
                    </footer>
                </blockquote>
            </div>
        </div>
        <!-- Add more if needed -->
    </div>
</div>

<?php include 'includes/footer.php'; ?>