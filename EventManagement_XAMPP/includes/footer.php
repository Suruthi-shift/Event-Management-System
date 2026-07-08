<?php
// includes/footer.php
// Global footer template closing wrappers and loading layout structures
?>
    </main>

    <!-- FOOTER -->
    <footer class="footer">
        <div class="footer-container">
            <div class="footer-brand">
                <a href="#" class="footer-logo">
                    <i class="fa-solid fa-calendar-check logo-icon"></i>
                    <span>Smart<span class="text-blue">Events</span></span>
                </a>
                <p class="footer-tagline">Simplifying campus & corporate event management. Streamlining participant registration and organizer control digitally.</p>
            </div>
            
            <div class="footer-links">
                <h4>Quick Links</h4>
                <ul>
                    <li><a href="<?php echo $homePath; ?>">Home</a></li>
                    <li><a href="<?php echo $eventsPath; ?>">Events</a></li>
                    <li><a href="<?php echo $aboutPath; ?>">About Us</a></li>
                    <li><a href="<?php echo $contactPath; ?>">Contact Us</a></li>
                    <li><a href="<?php echo $loginPath; ?>">Admin Portal</a></li>
                </ul>
            </div>
            
            <div class="footer-contact">
                <h4>Contact Info</h4>
                <p><i class="fa-solid fa-envelope"></i> support@smartevents.edu</p>
                <p><i class="fa-solid fa-phone"></i> +1 (555) 019-2834</p>
                <p><i class="fa-solid fa-location-dot"></i> 100 University Ave, Campus Block-A</p>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; <?php echo date('Y'); ?> Smart Event Management System. All Rights Reserved. Built for XAMPP, PHP & MySQL.</p>
        </div>
    </footer>

    <!-- Toggle Navbar JavaScript -->
    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const toggleBtn = document.getElementById('navbarToggle');
            const menu = document.getElementById('navbarMenu');
            if (toggleBtn && menu) {
                toggleBtn.addEventListener('click', function() {
                    menu.classList.toggle('active');
                    toggleBtn.querySelector('i').classList.toggle('fa-bars');
                    toggleBtn.querySelector('i').classList.toggle('fa-xmark');
                });
            }
        });
    </script>

    <!-- Validation JS -->
    <script src="<?php echo $jsPath; ?>"></script>
</body>
</html>
