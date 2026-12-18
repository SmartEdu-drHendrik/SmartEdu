document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu functionality
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const closeMenuButton = document.getElementById('close-menu');

    // Safety check for mobile menu elements
    if (mobileMenuButton && mobileMenu && mobileMenuOverlay && closeMenuButton) {
        function toggleMobileMenu() {
            mobileMenu.classList.toggle('active');
            mobileMenuOverlay.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
            document.body.classList.toggle('mobile-menu-open');
        }

        mobileMenuButton.addEventListener('click', toggleMobileMenu);
        closeMenuButton.addEventListener('click', toggleMobileMenu);
        mobileMenuOverlay.addEventListener('click', toggleMobileMenu);

        // Close mobile menu when clicking a navigation link (e.g. #founder, #contact)
        mobileMenu.querySelectorAll('.mobile-nav a, .mobile-buttons a').forEach(link => {
            link.addEventListener('click', () => {
                if (mobileMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            });
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    }

    // Intro Animation Logic (once per session, faster, click-to-skip)
    const runIntro = () => {
        const introOverlay = document.getElementById('intro-overlay');
        const introLogo = document.querySelector('.intro-logo');

        if (!introOverlay || !introLogo) return;

        let alreadySeen = false;
        try {
            alreadySeen = sessionStorage.getItem('smartedu_intro_seen') === '1';
        } catch (e) {
            alreadySeen = false;
        }

        if (alreadySeen) {
            introOverlay.remove();
            return;
        }

        let dismissed = false;
        const finishIntro = () => {
            if (dismissed) return;
            dismissed = true;
            try {
                sessionStorage.setItem('smartedu_intro_seen', '1');
            } catch (e) { /* ignore */ }
            introOverlay.classList.add('hidden');
            document.body.style.overflow = '';
            setTimeout(() => introOverlay.remove(), 450);
        };

        document.body.style.overflow = 'hidden';
        introOverlay.addEventListener('click', finishIntro);

        setTimeout(() => {
            if (dismissed) return;
            introLogo.classList.add('zoom-out');
            setTimeout(finishIntro, 500);
        }, 850);
    };

    if (document.readyState === 'complete') {
        runIntro();
    } else {
        window.addEventListener('load', runIntro, { once: true });
    }

    // Set active link visually based on current page
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-desktop a, .mobile-nav a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && currentPath.includes(href) && href !== '#') {
            link.classList.add('active');
        } else if (href === 'index.html' && (currentPath.endsWith('/') || currentPath === '')) {
            link.classList.add('active');
        }
    });

    // Mock data for courses
    const coursesData = [
        {
            icon: "ri-function-line",
            title: "Aljabar Kompleks",
            description: "Menguasai Konsep Fundamental Aljabar dimulai dari aljabar sederhana hingga pengaplikasiannya",
            color: "primary"
        },
        {
            icon: "ri-shape-2-line",
            title: "Fundamental Geometri",
            description: "Mempelajari Tentang bangun datar, bangun ruang, dimensi, sudut, luas, volume hanya dalam waktu kurang dari sehari",
            color: "secondary"
        },
        {
            icon: "ri-line-chart-line",
            title: "Gradien & Fungsi",
            description: "Mengenali dan menguasai materi gradien dan berbagai grafik dengan konstanta pak hendrik",
            color: "primary"
        },
        {
            icon: "ri-bar-chart-box-line",
            title: "Statistika & Probabilitas",
            description: "Belajar tentang kemungkinan, dan grafik serta bagaimana cara mengaplikasikannya dalam kehidupan sehari-hari",
            color: "secondary"
        }
    ];

    // Mock data for features (distinct, non-duplicated value pillars)
    const featuresData = [
        {
            icon: "ri-video-line",
            title: "Video Pembelajaran Interaktif",
            description: "Penjabaran soal dinamis langkah demi langkah yang menarik, terstruktur, dan mudah dipahami untuk jenjang SD, SMP, hingga SMA."
        },
        {
            icon: "ri-question-answer-line",
            title: "Grup Bimbingan & Tanya Jawab",
            description: "Tersedia grup diskusi aktif untuk berkonsultasi dan tanya jawab soal-soal sulit langsung bersama tim pengajar."
        },
        {
            icon: "ri-customer-service-2-line",
            title: "Konsultasi & Uji Coba Langsung",
            description: "Buktikan efektivitas metode SmartEdu melalui sesi konsultasi gratis dan tes kemampuan belajar secara langsung."
        }
    ];

    // Data testimoni dengan judul & deskripsi ringkas yang informatif
    const testimonialsData = [
        {
            title: "Testimoni Pelatihan #1",
            subtitle: "Ulasan Orang Tua & Siswa",
            image: "./res/newsResource/Screenshot (21).png",
            content: "Perubahan semangat belajar dan pemahaman matematika setelah mengikuti program SmartEdu."
        },
        {
            title: "Testimoni Pelatihan #2",
            subtitle: "Ulasan Orang Tua & Siswa",
            image: "./res/newsResource/Screenshot (22).png",
            content: "Pengalaman langsung peserta yang merasakan materi sulit menjadi mudah dipahami."
        },
        {
            title: "Testimoni Pelatihan #3",
            subtitle: "Ulasan Orang Tua & Siswa",
            image: "./res/newsResource/Screenshot (23).png",
            content: "Progres nyata kecepatan berhitung dan kepercayaan diri anak di sekolah."
        },
        {
            title: "Testimoni Pelatihan #4",
            subtitle: "Ulasan Orang Tua & Siswa",
            image: "./res/newsResource/Screenshot (24).png",
            content: "Cerita keberhasilan siswa dalam menerapkan metode out-of-the-box Dr. Hendrik."
        },
        {
            title: "Testimoni Pelatihan #5",
            subtitle: "Ulasan Orang Tua & Siswa",
            image: "./res/newsResource/Screenshot (25).png",
            content: "Apresiasi orang tua terhadap pendampingan dan hasil belajar yang terukur."
        }
    ];

    // Render courses
    const coursesContainer = document.getElementById('courses-container');
    if (coursesContainer) {
        coursesData.forEach(course => {
            const courseElement = document.createElement('div');
            courseElement.className = 'card course-card animate-on-scroll';
            courseElement.innerHTML = `
                <div class="card-body">
                    <div class="course-icon ${course.color === 'primary' ? 'course-icon-primary' : 'course-icon-secondary'}">
                        <i class="${course.icon}"></i>
                    </div>
                    <h3 class="course-title">${course.title}</h3>
                    <p class="course-description">${course.description}</p>
                    <a href="kelas.html" class="course-link">
                        Pelajari sekarang
                        <i class="ri-arrow-right-line"></i>
                    </a>
                </div>
            `;
            coursesContainer.appendChild(courseElement);
        });
    }

    // Render features
    const featuresContainer = document.getElementById('features-container');
    if (featuresContainer) {
        featuresData.forEach(feature => {
            const featureElement = document.createElement('div');
            featureElement.className = 'card feature-card animate-on-scroll';
            featureElement.innerHTML = `
                <div class="card-body">
                    <div class="feature-icon">
                        <i class="${feature.icon}"></i>
                    </div>
                    <h3 class="feature-title">${feature.title}</h3>
                    <p class="feature-description">${feature.description}</p>
                </div>
            `;
            featuresContainer.appendChild(featureElement);
        });
    }

    // Render testimonials
    const testimonialsContainer = document.getElementById('testimonials-container');
    if (testimonialsContainer) {
        testimonialsData.forEach(testimonial => {
            const testimonialElement = document.createElement('div');
            testimonialElement.className = 'card testimonial-card animate-on-scroll';
            testimonialElement.innerHTML = `
                <div class="card-body">
                    <div class="testimonial-image-container" role="button" tabindex="0" aria-label="Perbesar ${testimonial.title}">
                        <img src="${testimonial.image}" alt="${testimonial.title}" class="testimonial-photo" loading="lazy">
                        <span class="testimonial-zoom-badge"><i class="ri-zoom-in-line"></i> Perbesar</span>
                    </div>
                    <div class="testimonial-meta">
                        <h3 class="testimonial-name">${testimonial.title}</h3>
                        <p class="testimonial-role">${testimonial.subtitle}</p>
                    </div>
                    <p class="testimonial-content">"${testimonial.content}"</p>
                </div>
            `;
            testimonialsContainer.appendChild(testimonialElement);
        });
    }

    // Scroll Animation Observer (Reveal once smoothly without flickering on scroll up)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.12
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => scrollObserver.observe(el));

    // Navbar Scroll Effect & Back to Top — single listener for performance
    let lastScrollTop = 0;
    const header = document.querySelector('header');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

        // Navbar transparency
        if (header) {
            if (currentScroll > lastScrollTop && currentScroll > 50) {
                header.classList.add('header-transparent');
            } else {
                header.classList.remove('header-transparent');
            }
        }

        // Back to top visibility
        if (backToTopBtn) {
            if (currentScroll > 300) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        }

        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    }, { passive: true });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('news-slider');
    const newsPrevBtn = document.getElementById('news-prev');
    const newsNextBtn = document.getElementById('news-next');
    let isDown = false;
    let didDrag = false;
    let startX = 0;
    let scrollLeft = 0;

    if (slider) {
        const updateNewsButtons = () => {
            if (!newsPrevBtn || !newsNextBtn) return;
            newsPrevBtn.disabled = slider.scrollLeft <= 2;
            newsNextBtn.disabled = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 2;
        };

        if (newsPrevBtn && newsNextBtn) {
            const getScrollStep = () => (window.innerWidth <= 768 ? 305 : 375);
            newsPrevBtn.addEventListener('click', () => {
                slider.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
            });
            newsNextBtn.addEventListener('click', () => {
                slider.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
            });
            slider.addEventListener('scroll', updateNewsButtons, { passive: true });
            window.addEventListener('resize', updateNewsButtons);
            updateNewsButtons();
        }

        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            didDrag = false;
            slider.classList.add('active');
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.classList.remove('active');
        });

        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.classList.remove('active');
        });

        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            if (Math.abs(x - startX) > 6) {
                didDrag = true;
            }
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        });

        // Dukungan untuk layar sentuh (Mobile)
        slider.addEventListener('touchstart', (e) => {
            isDown = true;
            didDrag = false;
            startX = e.touches[0].pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        }, { passive: true });

        slider.addEventListener('touchend', () => {
            isDown = false;
        });

        slider.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            const x = e.touches[0].pageX - slider.offsetLeft;
            if (Math.abs(x - startX) > 6) {
                didDrag = true;
            }
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        }, { passive: true });
    }

    // Login / Portal Access Modal for header & mobile login buttons
    const loginButtons = document.querySelectorAll('[data-action="login-modal"], .header-buttons button.btn-primary, .mobile-buttons button.btn-primary');
    if (loginButtons.length > 0) {
        const modal = document.createElement('div');
        modal.className = 'portal-modal-overlay';
        modal.id = 'portal-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'portal-modal-title');
        modal.innerHTML = `
            <div class="portal-modal-card">
                <button type="button" class="portal-modal-close" aria-label="Tutup dialog">
                    <i class="ri-close-line"></i>
                </button>
                <div class="portal-modal-icon">
                    <i class="ri-shield-user-line"></i>
                </div>
                <h3 id="portal-modal-title" class="portal-modal-title">Akses Member &amp; Program SmartEdu</h3>
                <p class="portal-modal-desc">
                    Pilih layanan yang ingin Anda akses atau hubungi admin kami untuk informasi akun peserta dan pendaftaran kelas.
                </p>
                <div class="portal-modal-actions">
                    <a href="kelas.html" class="btn btn-secondary w-full">
                        <i class="ri-play-circle-line"></i> Tonton Video Kelas Gratis
                    </a>
                    <a href="Gate.html" class="btn portal-btn-outline w-full">
                        <i class="ri-trophy-line"></i> Cek Antrian Reward Gate
                    </a>
                    <a href="https://wa.me/6281572199592?text=Halo%20Admin%20SmartEdu%2C%20saya%20ingin%20bertanya%20mengenai%20akses%20member%20atau%20pendaftaran."
                        target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp w-full">
                        <i class="ri-whatsapp-line"></i> Hubungi Admin via WhatsApp
                    </a>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        const closePortalBtn = modal.querySelector('.portal-modal-close');
        const openPortalModal = () => {
            if (typeof mobileMenu !== 'undefined' && mobileMenu && mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                if (mobileMenuOverlay) mobileMenuOverlay.classList.remove('active');
                document.body.classList.remove('mobile-menu-open');
            }
            modal.classList.add('active');
            document.body.classList.add('no-scroll');
        };
        const closePortalModal = () => {
            modal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        };

        loginButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openPortalModal();
            });
        });

        closePortalBtn.addEventListener('click', closePortalModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closePortalModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closePortalModal();
            }
        });
    }

    // Lightbox Logic with Prev/Next Gallery Navigation
    const lightbox = document.getElementById('image-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const closeBtn = document.querySelector('.lightbox-close');

    if (lightbox && lightboxImg && closeBtn) {
        let galleryItems = [];
        let galleryIndex = 0;

        const renderLightboxSlide = () => {
            const item = galleryItems[galleryIndex];
            if (!item) return;
            lightboxImg.src = item.src;
            lightboxImg.alt = item.alt || 'Pratinjau SmartEdu';
            lightboxCaption.innerHTML = item.caption || '';

            const hasMultiple = galleryItems.length > 1;
            if (lightboxPrev) lightboxPrev.style.display = hasMultiple ? 'flex' : 'none';
            if (lightboxNext) lightboxNext.style.display = hasMultiple ? 'flex' : 'none';
            if (lightboxCounter) {
                lightboxCounter.textContent = hasMultiple ? `${galleryIndex + 1} / ${galleryItems.length}` : '';
            }
        };

        const openLightboxGroup = (items, startIndex) => {
            galleryItems = items;
            galleryIndex = Math.max(0, Math.min(startIndex, items.length - 1));
            renderLightboxSlide();
            lightbox.style.display = 'block';
            document.body.classList.add('no-scroll');
        };

        const stepLightbox = (delta) => {
            if (galleryItems.length <= 1) return;
            galleryIndex = (galleryIndex + delta + galleryItems.length) % galleryItems.length;
            renderLightboxSlide();
        };

        const openMapLocation = (locationName) => {
            const points = Array.from(document.querySelectorAll('.map-point'));
            const items = points.map(pt => ({
                src: pt.getAttribute('data-img'),
                alt: `Dokumentasi Pelatihan ${pt.getAttribute('data-location')}`,
                caption: `Dokumentasi Pelatihan: <strong>${pt.getAttribute('data-location')}</strong>`
            }));
            const idx = points.findIndex(pt => pt.getAttribute('data-location') === locationName);
            document.querySelectorAll('.map-chip').forEach(chip => {
                chip.classList.toggle('active', chip.getAttribute('data-location') === locationName);
            });
            openLightboxGroup(items, idx >= 0 ? idx : 0);
        };

        document.addEventListener('click', (e) => {
            const testimonialBox = e.target.closest('.testimonial-image-container');
            const mapPoint = e.target.closest('.map-point');
            const mapChip = e.target.closest('.map-chip');
            const newsCard = e.target.closest('.news-card');

            if (testimonialBox) {
                const boxes = Array.from(document.querySelectorAll('.testimonial-image-container'));
                const items = boxes.map(box => {
                    const img = box.querySelector('.testimonial-photo');
                    const card = box.closest('.testimonial-card');
                    const title = card ? card.querySelector('.testimonial-name') : null;
                    const content = card ? card.querySelector('.testimonial-content') : null;
                    return {
                        src: img ? img.src : '',
                        alt: img ? img.alt : 'Testimoni SmartEdu',
                        caption: `${title ? `<strong>${title.innerText}</strong> — ` : ''}${content ? content.innerText : ''}`
                    };
                });
                openLightboxGroup(items, boxes.indexOf(testimonialBox));
            } else if (mapPoint || mapChip) {
                const target = mapPoint || mapChip;
                openMapLocation(target.getAttribute('data-location'));
            } else if (newsCard && !didDrag) {
                const cards = Array.from(document.querySelectorAll('.news-card'));
                const items = cards.map(card => {
                    const img = card.querySelector('img');
                    const label = card.querySelector('.news-overlay span');
                    return {
                        src: img ? img.src : '',
                        alt: img ? img.alt : 'Berita SmartEdu',
                        caption: label ? label.innerText : ''
                    };
                });
                openLightboxGroup(items, cards.indexOf(newsCard));
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const focusedBox = document.activeElement && document.activeElement.closest('.testimonial-image-container');
                if (focusedBox) {
                    e.preventDefault();
                    focusedBox.click();
                }
            }
        });

        function closeLightbox() {
            lightbox.style.display = 'none';
            document.body.classList.remove('no-scroll');
        }

        closeBtn.addEventListener('click', closeLightbox);
        if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(-1); });
        if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(1); });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (lightbox.style.display !== 'block') return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') stepLightbox(-1);
            if (e.key === 'ArrowRight') stepLightbox(1);
        });
    }
});
