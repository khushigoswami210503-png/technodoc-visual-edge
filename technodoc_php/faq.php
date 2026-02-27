<?php
$pageTitle = "FAQ";
$activePage = "faq";
include 'includes/header.php';
?>

<header class="bg-primary-dark text-white py-5 mb-5 text-center">
    <div class="container py-5">
        <h1 class="display-4 fw-bold">Frequently Asked Questions</h1>
        <p class="lead opacity-80">Common queries about our services and process.</p>
    </div>
</header>

<section class="section-padding">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-lg-8" data-aos="fade-up">
                <div class="accordion" id="faqAccordion">

                    <div class="accordion-item mb-3 border-0 shadow-sm rounded-lg-custom overflow-hidden">
                        <h2 class="accordion-header" id="headingOne">
                            <button class="accordion-button fw-bold collapsed" type="button" data-bs-toggle="collapse"
                                data-bs-target="#collapseOne">
                                What industries do you serve?
                            </button>
                        </h2>
                        <div id="collapseOne" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                            <div class="accordion-body text-muted">
                                We specialize in providing IT solutions for the Logistics, Finance, Architecture/Design,
                                and Travel industries, but our expertise extends to any business needing robust IT
                                infrastructure.
                            </div>
                        </div>
                    </div>

                    <div class="accordion-item mb-3 border-0 shadow-sm rounded-lg-custom overflow-hidden">
                        <h2 class="accordion-header" id="headingTwo">
                            <button class="accordion-button fw-bold collapsed" type="button" data-bs-toggle="collapse"
                                data-bs-target="#collapseTwo">
                                How do your cloud solutions work?
                            </button>
                        </h2>
                        <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                            <div class="accordion-body text-muted">
                                We assess your current data needs and migrate your infrastructure to secure cloud
                                platforms (AWS, Azure, or Private Cloud). This ensures your data is accessible from
                                anywhere, backed up automatically, and scalable as you grow.
                            </div>
                        </div>
                    </div>

                    <div class="accordion-item mb-3 border-0 shadow-sm rounded-lg-custom overflow-hidden">
                        <h2 class="accordion-header" id="headingThree">
                            <button class="accordion-button fw-bold collapsed" type="button" data-bs-toggle="collapse"
                                data-bs-target="#collapseThree">
                                Do you provide hardware repair?
                            </button>
                        </h2>
                        <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                            <div class="accordion-body text-muted">
                                Yes, we offer comprehensive hardware support including laptop/desktop repair, server
                                maintenance, and peripheral troubleshooting to minimize downtime.
                            </div>
                        </div>
                    </div>

                    <div class="accordion-item mb-3 border-0 shadow-sm rounded-lg-custom overflow-hidden">
                        <h2 class="accordion-header" id="headingFour">
                            <button class="accordion-button fw-bold collapsed" type="button" data-bs-toggle="collapse"
                                data-bs-target="#collapseFour">
                                What is included in your network security audit?
                            </button>
                        </h2>
                        <div id="collapseFour" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                            <div class="accordion-body text-muted">
                                Our security audit includes vulnerability scanning, firewall configuration review, user
                                access audits, and compliance checks to identify and mitigate potential risks.
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>

        <div class="text-center mt-5">
            <h4 class="mb-3">Still have questions?</h4>
            <a href="contact.php" class="btn btn-primary-custom px-5 py-3 rounded-pill fw-bold">Contact Support</a>
        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>