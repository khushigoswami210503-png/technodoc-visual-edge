<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    
    <!-- Meta SEO -->
    <meta name="description" content="TechnoDoc Solutions - Premier IT Consultancy offering Network Security, Cloud Storage, and Software Solutions. 13+ Years of Excellence.">
    <meta name="keywords" content="IT Consultancy, Network Security, Cloud Solutions, Software Development, TechnoDoc, Dhwani Panchal">
    <meta name="author" content="TechnoDoc Solutions">

    <title><?php echo isset($pageTitle) ? $pageTitle . ' | ' : ''; ?>TechnoDoc Solutions - Empowering Businesses</title>

    <!-- Bootstrap 5 CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <!-- AOS Animation Library -->
    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
    
    <!-- Custom Style -->
    <link rel="stylesheet" href="css/style.css">

    <!-- Favicon (Placeholder) -->
    <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>">
</head>
<body class="circuit-bg">

    <!-- Navigation -->
    <nav class="navbar navbar-expand-lg fixed-top">
        <div class="container">
            <a class="navbar-brand d-flex align-items-center" href="index.php">
                <i class="fas fa-microchip me-2 text-primary"></i> 
                TECHNODOC
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
                <ul class="navbar-nav align-items-center">
                    <li class="nav-item"><a class="nav-link <?php echo ($activePage == 'home') ? 'active' : ''; ?>" href="index.php">Home</a></li>
                    <li class="nav-item"><a class="nav-link <?php echo ($activePage == 'about') ? 'active' : ''; ?>" href="about.php">About</a></li>
                    <li class="nav-item"><a class="nav-link <?php echo ($activePage == 'services') ? 'active' : ''; ?>" href="services.php">Services</a></li>
                    <li class="nav-item"><a class="nav-link <?php echo ($activePage == 'blog') ? 'active' : ''; ?>" href="blog.php">Blog</a></li>
                    <li class="nav-item"><a class="nav-link <?php echo ($activePage == 'contact') ? 'active' : ''; ?>" href="contact.php">Contact</a></li>
                    <li class="nav-item ms-lg-3">
                        <a href="contact.php" class="btn btn-primary-custom text-white btn-sm px-4 py-2 rounded-pill shadow-sm">Get Quote</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
