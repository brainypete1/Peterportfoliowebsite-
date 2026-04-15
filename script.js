
        // Custom Cursor
        const cursor = document.querySelector('.cursor');
        const cursorDot = document.querySelector('.cursor-dot');

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
        });

        // Cursor hover effects
        document.querySelectorAll('a, button, .tech-item, .project-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(2)';
                cursor.style.borderColor = '#EC4899';
            });

            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.borderColor = '#8B5CF6';
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        function toggleMenu() {
            document.getElementById('navLinks').classList.toggle('active');
        }

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                document.getElementById('navLinks').classList.remove('active');
            });
        });

        // Scroll reveal animations
        const revealElements = document.querySelectorAll('.reveal');

        const revealOnScroll = () => {
            revealElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;

                if (elementTop < window.innerHeight - elementVisible) {
                    element.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll();

        // Typing effect
        const typingElement = document.querySelector('.typing-effect');
        if (typingElement) {
            let text = '';
            let isDeleting = false;
            let loopNum = 0;
            const words = ['', 'A Developer', 'An Email Marketer', 'A Designer', 'A Content Creator'];
            const typingSpeed = 150;
            const deletingSpeed = 100;
            const delayBetweenWords = 2000;

            function type() {
                const i = loopNum % words.length;
                const fullText = words[i];

                if (isDeleting) {
                    text = fullText.substring(0, text.length - 1);
                } else {
                    text = fullText.substring(0, text.length + 1);
                }

                typingElement.textContent = text;

                let typeSpeed = isDeleting ? deletingSpeed : typingSpeed;

                if (!isDeleting && text === fullText) {
                    typeSpeed = delayBetweenWords;
                    isDeleting = true;
                } else if (isDeleting && text === '') {
                    isDeleting = false;
                    loopNum++;
                    typeSpeed = 500;
                }

                setTimeout(type, typeSpeed);
            }

            type();
        }

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        const aboutImage = document.querySelector('.about-image');

        window.addEventListener('scroll', () => {
            if (!aboutImage) return;

            const rect = aboutImage.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight && rect.bottom > 0) {
                let offset = (rect.top - windowHeight / 2) * 0.05;
                aboutImage.style.transform = `translateY(${offset}px)`;
            }
        });
        const canvas = document.getElementById("networkCanvas");
        const ctx = canvas.getContext("2d");

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let dots = [];

        for (let i = 0; i < 60; i++) {
            dots.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: Math.random() * 0.5 - 0.25,
                vy: Math.random() * 0.5 - 0.25
            });
        }

        function animateDots() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            dots.forEach(dot => {
                dot.x += dot.vx;
                dot.y += dot.vy;

                if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1;
                if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1;

                ctx.beginPath();
                ctx.arc(dot.x, dot.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = "#8B5CF6";
                ctx.fill();
            });

            // draw lines
            for (let i = 0; i < dots.length; i++) {
                for (let j = i + 1; j < dots.length; j++) {
                    let dx = dots[i].x - dots[j].x;
                    let dy = dots[i].y - dots[j].y;
                    let dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(dots[i].x, dots[i].y);
                        ctx.lineTo(dots[j].x, dots[j].y);
                        ctx.strokeStyle = "rgba(139,92,246,0.2)";
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animateDots);
        }

        animateDots();
        function animateValue(id, end, duration) {
            let start = 0;
            let increment = end / (duration / 16);

            let obj = document.getElementById(id);

            function update() {
                start += increment;
                if (start < end) {
                    obj.textContent = Math.floor(start).toLocaleString();
                    requestAnimationFrame(update);
                } else {
                    obj.textContent = end.toLocaleString();
                }
            }

            update();
        }

        // Trigger when visible
        window.addEventListener("scroll", () => {
            const stats = document.querySelector(".dev-stats");
            if (!stats) return;

            const rect = stats.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                animateValue("lines", 124532, 2000);
                animateValue("coffee", 999, 2000);
                animateValue("projects", 15, 2000);
            }
        });