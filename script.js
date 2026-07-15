/**
 * Dibuat oleh dokodingin (dokodingin.com)
 * Jangan mempublish kembali dengan mengubah hak milik
 */


class Utils {
    static toastTimeout = null;

    static showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');

        if (toast && toastMessage) {
            toastMessage.innerHTML = message;
            toast.classList.add('show');

            if (this.toastTimeout) {
                clearTimeout(this.toastTimeout);
            }

            this.toastTimeout = setTimeout(() => {
                toast.classList.remove('show');
                this.toastTimeout = null;
            }, 3000);
        }
    }
}



class ScrollProgress {
    constructor() {
        this.progressBar = document.getElementById('scrollProgress');
        if (this.progressBar) {
            this.init();
        }
    }

    init() {
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            this.progressBar.style.width = scrolled + '%';
        });
    }
}

class Navigation {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.mobileNavItems = document.querySelectorAll('.mobile-nav-item');

        this.init();
    }

    init() {
        this.initSmoothScroll();
        this.initMobileNav();
        this.initScrollEffect();
        this.initToggle();
    }

    initToggle() {
        if (this.navToggle && this.navMenu) {
            this.navToggle.addEventListener('click', () => {
                this.navMenu.classList.toggle('active');
            });
        }
    }

    initSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                this.scrollToSection(targetId);


                if (this.navMenu) this.navMenu.classList.remove('active');
            });
        });
    }

    initMobileNav() {
        this.mobileNavItems.forEach(item => {
            item.addEventListener('click', (e) => {
                this.mobileNavItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');

                const targetId = item.getAttribute('href');
                e.preventDefault();
                this.scrollToSection(targetId);
            });
        });
    }

    scrollToSection(targetId) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    initScrollEffect() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                this.navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            } else {
                this.navbar.style.boxShadow = 'none';
            }
        });
    }
}

class CountdownTimer {
    constructor(targetDate) {
        this.startDate = new Date(targetDate);
        this.daysEl = document.getElementById('daysCount');
        this.hoursEl = document.getElementById('hoursCount');
        this.minutesEl = document.getElementById('minutesCount');
        this.init();
    }

    init() {
        this.updateCountdown();
        setInterval(() => this.updateCountdown(), 60000);
    }

    updateCountdown() {
        const now = new Date();
        const diff = now - this.startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        if (this.daysEl) this.daysEl.textContent = days;
        if (this.hoursEl) this.hoursEl.textContent = hours;
        if (this.minutesEl) this.minutesEl.textContent = minutes;
    }
}

class StatsCounter {
    constructor() {
        this.statNumbers = document.querySelectorAll('.stat-number');
        this.animated = false;
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animated) {
                    this.animateStats();
                }
            });
        });

        this.statNumbers.forEach(stat => observer.observe(stat));
    }

    animateStats() {
        this.animated = true;
        this.statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 16);
        });
    }
}

class MusicPlayer {
    constructor() {
        this.musicToggle = document.getElementById('musicToggle');
        this.musicContent = document.getElementById('musicContent');
        this.closeMusic = document.getElementById('closeMusic');
        this.playBtn = document.getElementById('playBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.songTitleEl = document.querySelector('.song-title');
        this.songArtistEl = document.querySelector('.song-artist');
        this.albumArt = document.querySelector('.album-art i');
        this.playlistContainer = document.querySelector('.playlist');

        this.songs = [
            {
                title: "Best Part",
                artist: "Daniel Caesar ft. H.E.R.",
                src: "music/Daniel%20Caesar%20-%20Best%20Part%20(feat.%20H.E.R.).mp3"
            },
            {
                title: "Location Unknown",
                artist: "HONNE ft. BEKA",
                src: "music/HONNE%20-%20Location%20Unknown%20(feat.%20BEKA).mp3"
            },
            {
                title: "Die For You",
                artist: "Joji",
                src: "music/Joji%20-%20Die%20For%20You.mp3"
            },
            {
                title: "Until I Found You",
                artist: "Stephen Sanchez",
                src: "music/Stephen%20Sanchez%20-%20Until%20I%20Found%20You.mp3"
            },
            {
                title: "Teman Hidup",
                artist: "Tulus",
                src: "music/Tulus%20-%20Teman%20Hidup.mp3"
            }
        ];

        this.currentSongIndex = 0;
        this.isPlaying = false;
        this.audio = new Audio();
        this.audio.volume = 0.5;

        this.init();
    }

    init() {
        this.bindEvents();
        this.loadSong(this.songs[this.currentSongIndex]);
        this.renderPlaylist();
    }

    bindEvents() {
        if (this.playBtn) {
            this.playBtn.addEventListener('click', () => {
                if (this.isPlaying) this.pauseSong();
                else this.playSong();
            });
        }
        if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prevSong());
        if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.nextSong());

        this.audio.addEventListener('ended', () => this.nextSong());

        if (this.musicToggle) {
            this.musicToggle.addEventListener('click', () => this.musicContent.classList.toggle('active'));
        }
        if (this.closeMusic) {
            this.closeMusic.addEventListener('click', () => this.musicContent.classList.remove('active'));
        }
    }

    loadSong(song) {
        if (!song) return;
        if (this.songTitleEl) this.songTitleEl.textContent = song.title;
        if (this.songArtistEl) this.songArtistEl.textContent = song.artist;
        this.audio.src = song.src;
        this.updatePlaylistUI();
    }

    renderPlaylist() {
        if (!this.playlistContainer) return;
        this.playlistContainer.innerHTML = '';
        this.songs.forEach((song, index) => {
            const item = document.createElement('div');
            item.className = `playlist-item ${index === this.currentSongIndex ? 'active' : ''}`;
            item.innerHTML = `
                <i class="fas fa-music"></i>
                <div class="playlist-info">
                    <span class="playlist-title">${song.title}</span>
                    <span class="playlist-artist" style="font-size: 0.8rem; color: #666; display: block;">${song.artist}</span>
                </div>
            `;
            item.addEventListener('click', () => {
                this.currentSongIndex = index;
                this.loadSong(this.songs[this.currentSongIndex]);
                this.playSong();
            });
            this.playlistContainer.appendChild(item);
        });
    }

    updatePlaylistUI() {
        if (!this.playlistContainer) return;
        const items = this.playlistContainer.querySelectorAll('.playlist-item');
        items.forEach((item, index) => {
            if (index === this.currentSongIndex) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    playSong() {
        this.isPlaying = true;
        this.audio.play().catch(e => {
            console.log("Audio play failed / waiting for interaction:", e);
            Utils.showToast('Tap play to start music! 🎵');
        });
        if (this.playBtn) {
            const icon = this.playBtn.querySelector('i');
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');
        }
        if (this.albumArt) this.albumArt.classList.add('fa-spin');
        if (this.musicToggle) {
            this.musicToggle.classList.add('music-playing');
        }
        Utils.showToast(`Now playing: ${this.songs[this.currentSongIndex].title} 🎵`);
        this.updatePlaylistUI();
    }

    pauseSong() {
        this.isPlaying = false;
        this.audio.pause();
        if (this.playBtn) {
            const icon = this.playBtn.querySelector('i');
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
        }
        if (this.albumArt) this.albumArt.classList.remove('fa-spin');
        if (this.musicToggle) {
            this.musicToggle.classList.remove('music-playing');
        }
    }

    prevSong() {
        this.currentSongIndex--;
        if (this.currentSongIndex < 0) {
            this.currentSongIndex = this.songs.length - 1;
        }
        this.loadSong(this.songs[this.currentSongIndex]);
        if (this.isPlaying) this.playSong();
    }

    nextSong() {
        this.currentSongIndex++;
        if (this.currentSongIndex > this.songs.length - 1) {
            this.currentSongIndex = 0;
        }
        this.loadSong(this.songs[this.currentSongIndex]);
        if (this.isPlaying) this.playSong();
    }
}

class Wishlist {
    constructor() {
        this.checkboxes = document.querySelectorAll('.wishlist-checkbox');
        this.totalBudgetEl = document.getElementById('totalBudget');
        this.resetBtn = document.getElementById('resetWishlist');
        this.surpriseBtn = document.getElementById('surpriseBtn');

        this.init();
    }

    init() {
        this.loadState();
        this.bindEvents();
    }

    bindEvents() {
        this.checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                this.updateBudget();
                this.saveState();
                if (checkbox.checked) {
                    Utils.showToast('Added to wishlist! <i class="fas fa-gift"></i>');
                } else {
                    Utils.showToast('Removed from wishlist <i class="fas fa-minus-circle"></i>');
                }
            });
        });

        if (this.resetBtn) {
            this.resetBtn.addEventListener('click', () => {
                this.checkboxes.forEach(cb => cb.checked = false);
                this.updateBudget();
                localStorage.removeItem('valentineWishlist');
                Utils.showToast('Wishlist reset! <i class="fas fa-trash-restore"></i>');
            });
        }

        if (this.surpriseBtn) {
            this.surpriseBtn.addEventListener('click', () => {
                const cards = document.querySelectorAll('.wishlist-card');
                const randomCard = cards[Math.floor(Math.random() * cards.length)];
                randomCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                randomCard.style.animation = 'pulse 1s ease';
                setTimeout(() => {
                    randomCard.style.animation = '';
                }, 1000);
                Utils.showToast('Surprise! Check this one out! <i class="fas fa-dice"></i>');
            });
        }
    }

    updateBudget() {
        let total = 0;
        this.checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                const card = checkbox.closest('.wishlist-card');
                const price = parseInt(card.getAttribute('data-price'));
                total += price;
            }
        });

        if (this.totalBudgetEl) {
            this.totalBudgetEl.textContent = total.toLocaleString('id-ID');
        }
    }

    saveState() {
        const state = {};
        this.checkboxes.forEach((cb, i) => {
            state[`wish${i}`] = cb.checked;
        });
        localStorage.setItem('valentineWishlist', JSON.stringify(state));
    }

    loadState() {
        const savedState = localStorage.getItem('valentineWishlist');
        if (savedState) {
            const state = JSON.parse(savedState);
            this.checkboxes.forEach((cb, i) => {
                const key = `wish${i}`;
                if (state[key] !== undefined) {
                    cb.checked = state[key];
                }
            });
            this.updateBudget();
        }
    }
}

class PhotoGallery {
    constructor() {
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImg = document.getElementById('lightboxImg');
        this.lightboxTitle = document.getElementById('lightboxTitle');
        this.lightboxDate = document.getElementById('lightboxDate');
        this.lightboxClose = document.getElementById('lightboxClose');
        this.galleryItems = document.querySelectorAll('.gallery-item');

        this.init();
    }

    init() {
        this.bindEvents();
        this.initAnimations();
    }

    bindEvents() {

        this.galleryItems.forEach(item => {
            item.addEventListener('click', () => this.openLightbox(item));
        });


        if (this.lightboxClose) {
            this.lightboxClose.addEventListener('click', () => this.closeLightbox());
        }

        if (this.lightbox) {
            this.lightbox.addEventListener('click', (e) => {
                if (e.target === this.lightbox) this.closeLightbox();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.lightbox && this.lightbox.classList.contains('active')) {
                this.closeLightbox();
            }
        });
    }

    openLightbox(element) {
        const img = element.querySelector('img');
        const title = element.querySelector('h3').innerHTML;
        const date = element.querySelector('.date').textContent;

        if (img && this.lightboxImg) {
            this.lightboxImg.src = img.src;
            this.lightboxTitle.innerHTML = title;
            this.lightboxDate.textContent = date;

            this.lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    closeLightbox() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    initAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = (entry.target.style.transform || '') + ' translateY(0)';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        });


    }
}

class LoveLetters {
    constructor() {
        this.envelopes = document.querySelectorAll('.letter-envelope');
        this.init();
    }

    init() {
        this.envelopes.forEach(envelope => {
            const openBtn = envelope.querySelector('.open-letter-btn');
            const closeBtn = envelope.querySelector('.close-letter-btn');

            if (openBtn) {
                openBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.envelopes.forEach(env => {
                        if (env !== envelope) env.classList.remove('open');
                    });

                    envelope.classList.add('open');
                    Utils.showToast('Opening letter... <i class="fas fa-envelope-open"></i>');

                    setTimeout(() => {
                        envelope.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 500);
                });
            }

            if (closeBtn) {
                closeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    envelope.classList.remove('open');
                });
            }
        });
    }
}

class BucketList {
    constructor() {
        this.bucketItems = document.querySelectorAll('.bucket-item input[type="checkbox"]');
        this.init();
    }

    init() {
        this.loadState();
        this.bindEvents();
    }

    bindEvents() {
        this.bucketItems.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const item = checkbox.closest('.bucket-item');
                if (checkbox.checked) {
                    item.classList.add('completed');
                    Utils.showToast('Dream completed! <i class="fas fa-check-circle"></i>');
                } else {
                    item.classList.remove('completed');
                }

                const category = checkbox.closest('.bucket-category');
                this.updateCategoryProgress(category);
                this.saveState();
            });
        });
    }

    updateCategoryProgress(category) {
        const checkboxes = category.querySelectorAll('input[type="checkbox"]');
        const total = checkboxes.length;
        const completed = Array.from(checkboxes).filter(cb => cb.checked).length;
        const percentage = (completed / total) * 100;

        const progressFill = category.querySelector('.progress-fill');
        const progressText = category.querySelector('.progress-text');

        if (progressFill) progressFill.style.width = percentage + '%';
        if (progressText) progressText.textContent = `${completed} of ${total} completed`;
    }

    saveState() {
        const state = {};
        this.bucketItems.forEach((cb, i) => {
            state[`bucket${i}`] = cb.checked;
        });
        localStorage.setItem('valentineBucketList', JSON.stringify(state));
    }

    loadState() {
        const savedState = localStorage.getItem('valentineBucketList');
        if (savedState) {
            const state = JSON.parse(savedState);
            this.bucketItems.forEach((cb, i) => {
                const key = `bucket${i}`;
                if (state[key] !== undefined) {
                    cb.checked = state[key];
                    const item = cb.closest('.bucket-item');
                    if (cb.checked) item.classList.add('completed');
                }
            });

            const categories = document.querySelectorAll('.bucket-category');
            categories.forEach(cat => this.updateCategoryProgress(cat));
        }
    }
}

class ShareFeature {
    constructor() {
        this.shareBtn = document.getElementById('shareBtn');
        this.modal = document.getElementById('shareModal');
        this.closeBtn = document.querySelector('.close-modal');
        this.shareIgBtn = document.getElementById('shareIgBtn');
        this.shareNativeBtn = document.getElementById('shareNativeBtn');
        this.igStoryPreview = document.getElementById('igStoryPreview');
        this.downloadStoryBtn = document.getElementById('downloadStoryBtn');
        this.photoContainer = document.getElementById('photoSelectionContainer');
        this.photoGrid = document.getElementById('photoSelectGrid');

        this.selectedPhotos = [];
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        if (this.shareBtn) {
            this.shareBtn.addEventListener('click', () => {
                if (this.igStoryPreview) this.igStoryPreview.style.display = 'none';
                if (this.photoContainer) this.photoContainer.style.display = 'none';
                document.querySelector('.share-options').style.display = 'grid';
                this.modal.classList.add('show');
            });
        }

        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.modal.classList.remove('show'));
        }

        window.addEventListener('click', (e) => {
            if (e.target === this.modal) this.modal.classList.remove('show');
        });

        if (this.shareNativeBtn) {
            this.shareNativeBtn.addEventListener('click', () => this.handleNativeShare());
        }

        if (this.shareIgBtn) {
            this.shareIgBtn.addEventListener('click', () => this.handleIgShare());
        }

        if (this.downloadStoryBtn) {
            this.downloadStoryBtn.addEventListener('click', () => this.downloadStory());
        }
    }

    async handleNativeShare() {
        const shareData = {
            title: 'Agung & Angelina - Our Love Story',
            text: 'Check out our Valentine\'s Day love story! 💖',
            url: window.location.href
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                navigator.clipboard.writeText(window.location.href);
                Utils.showToast('Link copied to clipboard! <i class="fas fa-clipboard-check"></i>');
            }
        } catch (err) {
            console.log('Share failed:', err);
        }
        this.modal.classList.remove('show');
    }

    handleIgShare() {
        document.querySelector('.share-options').style.display = 'none';
        if (this.photoContainer) {
            this.photoContainer.style.display = 'block';
            this.populatePhotoSelection();
        } else {
            this.generateInstagramStory();
            if (this.igStoryPreview) this.igStoryPreview.style.display = 'block';
        }
    }

    populatePhotoSelection() {
        if (!this.photoGrid) return;
        this.photoGrid.innerHTML = '';
        this.selectedPhotos = [];

        const galleryImages = document.querySelectorAll('.gallery-item img');
        const ugcImages = document.querySelectorAll('.ugc-item img');

        let allImages = [...galleryImages];
        ugcImages.forEach(img => {
            if (![...galleryImages].some(gImg => gImg.src === img.src)) {
                allImages.push(img);
            }
        });

        allImages.forEach((img, index) => {
            const div = document.createElement('div');
            div.className = 'photo-select-item';
            div.dataset.index = index;

            const thumb = document.createElement('img');
            thumb.src = img.src;
            thumb.crossOrigin = "Anonymous";

            const checkbox = document.createElement('div');
            checkbox.className = 'photo-checkbox';
            checkbox.innerHTML = '<i class="fas fa-check"></i>';

            div.appendChild(thumb);
            div.appendChild(checkbox);

            div.addEventListener('click', () => this.togglePhotoSelection(div, img.src));
            this.photoGrid.appendChild(div);
        });

        this.addGenerateButton();
    }

    togglePhotoSelection(div, src) {
        const isSelected = div.classList.contains('selected');
        if (isSelected) {
            div.classList.remove('selected');
            this.selectedPhotos = this.selectedPhotos.filter(s => s !== src);
        } else {
            if (this.selectedPhotos.length < 2) {
                div.classList.add('selected');
                this.selectedPhotos.push(src);
            } else {
                Utils.showToast('Maksimal 2 foto ya! 📸');
            }
        }
        this.updateGenerateButton();
    }

    addGenerateButton() {

        const existingBtn = document.getElementById('generateStoryBtn');
        if (existingBtn) existingBtn.remove();

        const generateBtn = document.createElement('button');
        generateBtn.id = 'generateStoryBtn';
        generateBtn.className = 'btn btn-primary';
        generateBtn.style.cssText = 'width: 100%; margin-top: 20px; display: none;';
        generateBtn.innerHTML = '<i class="fas fa-magic"></i> Buat Story Kita';

        generateBtn.addEventListener('click', () => {
            if (this.photoContainer) this.photoContainer.style.display = 'none';
            if (this.igStoryPreview) this.igStoryPreview.style.display = 'block';
            this.generateInstagramStory(this.selectedPhotos);
        });

        this.photoContainer.appendChild(generateBtn);
    }

    updateGenerateButton() {
        const generateBtn = document.getElementById('generateStoryBtn');
        if (generateBtn) {
            generateBtn.style.display = this.selectedPhotos.length > 0 ? 'block' : 'none';
            generateBtn.innerHTML = `<i class="fas fa-magic"></i> Buat Story ${this.selectedPhotos.length > 0 ? `(${this.selectedPhotos.length} foto)` : ''}`;
        }
    }

    downloadStory() {
        const canvas = document.querySelector('#canvasContainer canvas');
        if (canvas) {
            const link = document.createElement('a');
            link.download = 'agung-angelina-story.png';
            link.href = canvas.toDataURL();
            link.click();
            Utils.showToast('Image downloaded! <i class="fas fa-download"></i>');
        }
    }

    async generateInstagramStory(selectedPhotoSrcs = []) {
        const canvasContainer = document.getElementById('canvasContainer');
        if (!canvasContainer) return;
        canvasContainer.innerHTML = '<p style="text-align:center; padding: 20px;">Generating magic... ✨</p>';

        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1920;
        const ctx = canvas.getContext('2d');



        ctx.fillStyle = '#ffdde1';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const drawAura = (x, y, r, color) => {
            const grd = ctx.createRadialGradient(x, y, 0, x, y, r);
            grd.addColorStop(0, color);
            grd.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = grd;
            ctx.fillRect(x - r, y - r, r * 2, r * 2);
        };

        drawAura(0, 0, 900, 'rgba(238, 174, 202, 0.8)');
        drawAura(1080, 0, 800, 'rgba(148, 187, 233, 0.8)');
        drawAura(540, 960, 600, 'rgba(255, 255, 255, 0.6)');
        drawAura(0, 1920, 900, 'rgba(196, 224, 229, 0.8)');
        drawAura(1080, 1920, 800, 'rgba(247, 148, 164, 0.8)');


        const idata = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const buffer32 = new Uint32Array(idata.data.buffer);
        for (let i = 0; i < buffer32.length; i++) {
            if (Math.random() < 0.1) {
                idata.data[i * 4] = Math.max(0, idata.data[i * 4] - 10);
                idata.data[i * 4 + 1] = Math.max(0, idata.data[i * 4 + 1] - 10);
                idata.data[i * 4 + 2] = Math.max(0, idata.data[i * 4 + 2] - 10);
            }
        }
        ctx.putImageData(idata, 0, 0);


        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 2;
        const gridSize = 1080 / 3;
        ctx.beginPath();
        for (let i = 1; i < 3; i++) {
            ctx.moveTo(i * gridSize, 200);
            ctx.lineTo(i * gridSize, 1720);
        }
        ctx.stroke();


        let photoSrcs = [...selectedPhotoSrcs];
        if (photoSrcs.length === 0) {
            const photoImgs = document.querySelectorAll('.gallery-item img');
            if (photoImgs.length > 0) {
                photoSrcs = [photoImgs[Math.floor(Math.random() * photoImgs.length)].src];
            }
        }
        const numPhotos = Math.min(photoSrcs.length, 2);

        if (numPhotos > 0) {
            try {
                const images = await Promise.all(
                    photoSrcs.slice(0, 2).map(src => {
                        return new Promise((resolve, reject) => {
                            const img = new Image();
                            img.crossOrigin = "Anonymous";
                            img.src = src;
                            img.onload = () => resolve(img);
                            img.onerror = reject;
                            setTimeout(() => reject("Image load timeout"), 5000);
                        });
                    })
                );

                if (numPhotos === 1) {
                    this.drawSinglePhoto(ctx, images[0], canvas.width);
                } else if (numPhotos === 2) {
                    this.drawDoublePhoto(ctx, images, canvas.width);
                }
            } catch (e) {
                console.error("Error loading images:", e);
            }
        }


        this.drawTextOverlay(ctx, canvas, numPhotos);


        this.drawSparkles(ctx, canvas);

        canvasContainer.innerHTML = '';
        canvas.style.width = '100%';
        canvas.style.height = 'auto';
        canvasContainer.appendChild(canvas);
    }

    drawSinglePhoto(ctx, img, canvasWidth) {
        const cardW = 850;
        const cardH = 1000;
        const cardX = (canvasWidth - cardW) / 2;
        const cardY = 300;

        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.fillRect(cardX + 20, cardY + 20, cardW, cardH);
        ctx.fillStyle = '#fff';
        ctx.fillRect(cardX, cardY, cardW, cardH);

        const imgMargin = 40;
        const imgW = cardW - (imgMargin * 2);
        const imgH = cardH - 200;
        const imgX = cardX + imgMargin;
        const imgY = cardY + imgMargin;

        const scale = Math.max(imgW / img.width, imgH / img.height);
        const x = (imgW / 2) - (img.width / 2) * scale;
        const y = (imgH / 2) - (img.height / 2) * scale;

        ctx.save();
        ctx.beginPath();
        ctx.rect(imgX, imgY, imgW, imgH);
        ctx.clip();
        ctx.drawImage(img, imgX + x, imgY + y, img.width * scale, img.height * scale);
        ctx.restore();


        ctx.fillStyle = '#2b2d42';
        ctx.font = '40px "Courier New", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(new Date().toLocaleDateString('en-GB'), cardX + cardW - 40, cardY + cardH - 40);
    }

    drawDoublePhoto(ctx, images, canvasWidth) {
        const cardW = 480;
        const cardH = 650;
        const gap = 40;
        const totalW = (cardW * 2) + gap;
        const startX = (canvasWidth - totalW) / 2;
        const cardY = 350;

        for (let i = 0; i < 2; i++) {
            const cardX = startX + (i * (cardW + gap));
            ctx.shadowColor = "rgba(0,0,0,0.3)";
            ctx.shadowBlur = 25;
            ctx.shadowOffsetY = 12;
            ctx.fillStyle = '#ffffff';

            ctx.save();
            ctx.translate(cardX + cardW / 2, cardY + cardH / 2);
            ctx.rotate((i === 0 ? -3 : 3) * Math.PI / 180);

            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(-cardW / 2, -cardH / 2, cardW, cardH, 15);
            else ctx.rect(-cardW / 2, -cardH / 2, cardW, cardH);
            ctx.fill();
            ctx.shadowColor = "transparent";

            const padding = 25;
            const imgW = cardW - (padding * 2);
            const imgH = 500;
            const scale = Math.max(imgW / images[i].width, imgH / images[i].height);
            const x = (imgW / 2) - (images[i].width / 2) * scale;
            const y = (imgH / 2) - (images[i].height / 2) * scale;

            ctx.beginPath();
            const rectY = -imgH / 2 - 30;
            if (ctx.roundRect) ctx.roundRect(-imgW / 2, rectY, imgW, imgH, 10);
            else ctx.rect(-imgW / 2, rectY, imgW, imgH);
            ctx.clip();
            ctx.drawImage(images[i], -imgW / 2 + x, rectY + y, images[i].width * scale, images[i].height * scale);
            ctx.restore();
        }
    }

    drawTextOverlay(ctx, canvas, numPhotos) {
        const aestheticQuotes = [
            "you're my favorite plot twist", "home is wherever you are", "us > everything else",
            "my safe space in human form", "plot twist: you stayed", "chaos feels calm with you",
            "you're my kind of magic", "forever isn't long enough", "you feel like a good dream",
            "my favorite kind of therapy", "loving you is my comfort zone", "you're the vibe I needed"
        ];
        const selectedQuote = aestheticQuotes[Math.floor(Math.random() * aestheticQuotes.length)];
        const daysCount = document.getElementById('daysCount') ? document.getElementById('daysCount').innerText : '0';

        ctx.textAlign = 'center';
        const quoteY = numPhotos === 2 ? 1100 : 1200;

        ctx.shadowColor = "rgba(0,0,0,0.3)";
        ctx.shadowBlur = 10;
        ctx.font = '600 48px "Outfit", sans-serif';
        ctx.fillStyle = '#ffffff';

        const words = selectedQuote.split(' ');
        let line = '';
        let lineY = quoteY;
        const maxWidth = 900;

        for (let i = 0; i < words.length; i++) {
            const testLine = line + words[i] + ' ';
            const metrics = ctx.measureText(testLine);
            if (metrics.width > maxWidth && i > 0) {
                ctx.fillText(line, canvas.width / 2, lineY);
                line = words[i] + ' ';
                lineY += 60;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, canvas.width / 2, lineY);
        ctx.shadowColor = "transparent";


        const daysBoxY = lineY + 120;
        const daysBoxW = 600;
        const daysBoxH = 150;
        const daysBoxX = (canvas.width - daysBoxW) / 2;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.shadowColor = "rgba(0,0,0,0.2)";
        ctx.shadowBlur = 20;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(daysBoxX, daysBoxY, daysBoxW, daysBoxH, 75);
        else ctx.rect(daysBoxX, daysBoxY, daysBoxW, daysBoxH);
        ctx.fill();
        ctx.shadowColor = "transparent";

        ctx.font = 'bold 90px "Outfit", sans-serif';
        ctx.fillStyle = '#c44569';
        ctx.fillText(daysCount + " Days", canvas.width / 2, daysBoxY + 100);

        ctx.font = '600 32px "Outfit", sans-serif';
        ctx.fillStyle = '#666';
        ctx.fillText("& counting... 💕", canvas.width / 2, daysBoxY + 140);
    }

    drawSparkles(ctx, canvas) {
        ctx.fillStyle = '#fff';
        const drawSparkle = (cx, cy, spikes, outerRadius, innerRadius) => {
            let rot = Math.PI / 2 * 3;
            let x = cx;
            let y = cy;
            let step = Math.PI / spikes;
            ctx.beginPath();
            ctx.moveTo(cx, cy - outerRadius);
            for (let i = 0; i < spikes; i++) {
                x = cx + Math.cos(rot) * outerRadius;
                y = cy + Math.sin(rot) * outerRadius;
                ctx.lineTo(x, y);
                rot += step;
                x = cx + Math.cos(rot) * innerRadius;
                y = cy + Math.sin(rot) * innerRadius;
                ctx.lineTo(x, y);
                rot += step;
            }
            ctx.lineTo(cx, cy - outerRadius);
            ctx.closePath();
            ctx.fill();
        };

        for (let i = 0; i < 15; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            if (y > 300 && y < 1400 && x > 100 && x < 980) continue;
            ctx.globalAlpha = Math.random() * 0.5 + 0.5;
            drawSparkle(x, y, 4, 30, 10);
        }
        ctx.globalAlpha = 1.0;
    }
}

class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.body = document.body;
        this.init();
    }

    init() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            this.body.classList.add('dark-mode');
            this.updateIcon(true);
        }

        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => {
                this.body.classList.toggle('dark-mode');
                const isDark = this.body.classList.contains('dark-mode');
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
                this.updateIcon(isDark);
                Utils.showToast(isDark ? 'Dark mode activated <i class="fas fa-moon"></i>' : 'Light mode activated <i class="fas fa-sun"></i>');
            });
        }
    }

    updateIcon(isDark) {
        const icon = this.themeToggle.querySelector('i');
        if (icon) {
            icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        }
    }
}

class Quiz {
    constructor() {
        this.container = document.getElementById('quiz-dynamic');
        this.questions = [
            {
                q: "Kalau kita lagi bad mood, obat paling ampuh apa?",
                options: ["Ditinggal sendiri dulu 🧘‍♀️", "Dipeluk/dibujuk terus 🤗", "Diajak makan enak 🍔", "Diajak jalan-jalan naik motor/mobil 🚗"]
            },
            {
                q: "Liburan impian kita berdua tuh yang kayak gimana?",
                options: ["Staycation mager di hotel bagus 🏨", "Hiking/Adventure ke alam 🏔️", "Kulineran sampe kekenyangan 🍜", "Museum date & Thrifting 🎨"]
            },
            {
                q: "Love language paling dominan di hubungan ini?",
                options: ["Words of Affirmation (Pujian/Chat manis) 💬", "Physical Touch (Gandengan/Hug) 🫂", "Acts of Service (Bantuin tugas/Jemput) 🛠️", "Quality Time (Deep talk/Nonton) ⏳"]
            }
        ];
        this.currentQ = 0;
        if (this.container) this.init();
    }

    init() {
        this.renderQuestion();
    }

    renderQuestion() {
        const q = this.questions[this.currentQ];
        let html = `
            <div class="fade-in">
                <h3 style="font-size: 1.5rem; margin-bottom: 30px;">${q.q}</h3>
                <div class="options-list">
                    ${q.options.map((opt, idx) => `
                        <button class="quiz-option" data-idx="${idx}">${opt}</button>
                    `).join('')}
                </div>
            </div>
        `;
        this.container.innerHTML = html;

        this.container.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.closest('.quiz-option').dataset.idx);
                this.handleAnswer(idx);
            });
        });
    }

    handleAnswer(idx) {
        if (this.currentQ < this.questions.length - 1) {
            this.currentQ++;
            this.renderQuestion();
        } else {
            this.showResult();
        }
    }

    showResult() {
        const results = [
            { title: "Power Couple ⚡", desc: "Kita tuh definisi 'saling melengkapi'. Satu api, satu air. Balance banget!" },
            { title: "Chill Soulmates 🌿", desc: "Gak banyak drama, yang penting nyaman. Kita mah santuy, yang penting bareng." },
            { title: "Adventure Duo 🚀", desc: "Pasangan gak bisa diem! Selalu ada ide gila buat dilakuin bareng." }
        ];
        const randomResult = results[Math.floor(Math.random() * results.length)];

        this.container.innerHTML = `
            <div class="result-box fade-in">
                <div style="font-size: 4rem;">🥳</div>
                <h2 style="color: var(--accent-yellow); margin: 20px 0;">${randomResult.title}</h2>
                <p style="font-size: 1.2rem; margin-bottom: 20px;">${randomResult.desc}</p>
                <div style="font-size: 0.9rem; opacity: 0.8;">Agung & Angelina emang paling cocok! 💖</div>
                <button class="btn btn-primary" id="retryQuiz" style="margin-top: 30px;">Coba Lagi</button>
            </div>
        `;

        document.getElementById('retryQuiz')?.addEventListener('click', () => {
            this.currentQ = 0;
            this.renderQuestion();
        });

        Utils.showToast('Quiz completed! 🎉');
    }
}

class EmojiRain {
    constructor() {
        this.emojis = ['❤️', '💕', '💌', '✨', '💖', '🌹'];
        this.init();
    }

    init() {
        this.injectStyles();
        this.start();
    }

    start() {
        if (this.interval) clearInterval(this.interval);
        this.interval = setInterval(() => this.createEmoji(), 500);
    }

    stop() {
        if (this.interval) clearInterval(this.interval);

    }

    injectStyles() {
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes fall {
                to { transform: translateY(110vh) rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }

    createEmoji() {
        const emoji = document.createElement('div');
        emoji.className = 'emoji-rain-item';
        emoji.innerText = this.emojis[Math.floor(Math.random() * this.emojis.length)];
        emoji.style.position = 'fixed';
        emoji.style.left = Math.random() * 100 + 'vw';
        emoji.style.top = '-50px';
        emoji.style.fontSize = (Math.random() * 20 + 20) + 'px';
        emoji.style.animation = `fall ${Math.random() * 3 + 2}s linear`;
        emoji.style.opacity = Math.random();
        emoji.style.pointerEvents = 'none';
        emoji.style.zIndex = '0';

        document.body.appendChild(emoji);

        setTimeout(() => {
            emoji.remove();
        }, 5000);
    }
}

class EasterEgg {
    constructor() {
        this.konamiCode = [];
        this.konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
        this.init();
    }

    init() {
        document.addEventListener('keydown', (e) => {
            this.konamiCode.push(e.key);
            this.konamiCode = this.konamiCode.slice(-10);

            if (this.konamiCode.join('') === this.konamiSequence.join('')) {
                this.activate();
            }
        });
    }

    activate() {
        Utils.showToast('🎉 EASTER EGG ACTIVATED! You found the secret! 🎉');
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-20px';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.background = ['#f15bb5', '#9b5de5', '#fee440', '#00bbf9', '#00f5d4'][Math.floor(Math.random() * 5)];
                confetti.style.animation = 'fall 3s linear';
                confetti.style.zIndex = '9999';
                document.body.appendChild(confetti);

                setTimeout(() => confetti.remove(), 3000);
            }, i * 30);
        }
    }
}


class WelcomeModal {
    constructor() {
        this.modal = document.getElementById('welcomeModal');
        this.btn = document.getElementById('enterWorldBtn');
        this.musicPlayer = null;
        this.init();
    }

    init() {
        if (this.modal && this.btn) {
            this.btn.addEventListener('click', () => this.closeModal());
        }
    }

    closeModal() {
        this.modal.classList.add('hidden');
        Utils.showToast('Welcome to our world! 💖');



        const musicPlayer = window.app.getComponent('MusicPlayer');
        if (musicPlayer) {

            musicPlayer.playSong();
        }
    }
}


class LoveGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.startBtn = document.getElementById('startGameBtn');
        this.ui = document.getElementById('gameUI');
        this.hud = document.getElementById('gameHUD');
        this.scoreEl = document.getElementById('gameScore');
        this.livesEl = document.getElementById('gameLives');

        if (this.canvas) {
            this.ctx = this.canvas.getContext('2d');

            this.width = 600;
            this.height = 400;
            this.init();
        }
    }

    init() {
        this.score = 0;
        this.lives = 3;
        this.isPlaying = false;
        this.player = { x: 300 - 30, y: 340, width: 60, height: 60 };
        this.items = [];
        this.lastTime = 0;
        this.spawnTimer = 0;
        this.difficulty = 1;


        if (this.startBtn) {
            this.startBtn.addEventListener('click', () => this.startGame());
        }


        const movePlayer = (clientX) => {
            if (!this.isPlaying) return;
            const rect = this.canvas.getBoundingClientRect();

            const scaleX = this.width / rect.width;
            let x = (clientX - rect.left) * scaleX;

            if (x < 30) x = 30;
            if (x > this.width - 30) x = this.width - 30;

            this.player.x = x - 30;
        };

        this.canvas.addEventListener('mousemove', (e) => movePlayer(e.clientX));
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            movePlayer(e.touches[0].clientX);
        }, { passive: false });
    }

    startGame() {
        if (this.isPlaying) return;


        const emojiRain = window.app.getComponent('EmojiRain');
        if (emojiRain) emojiRain.stop();

        this.updateUI();
        if (this.ui) this.ui.style.display = 'none';


        Utils.showToast("Game starting in 5 seconds...");

        let count = 5;
        const countdownInterval = setInterval(() => {
            Utils.showToast(`Starting in ${count}... 🎮`);
            count--;
            if (count < 0) {
                clearInterval(countdownInterval);
                this.runGame();
            }
        }, 1000);
    }

    runGame() {
        this.score = 0;
        this.lives = 3;
        this.items = [];
        this.isPlaying = true;
        this.difficulty = 1;

        if (this.hud) this.hud.style.display = 'flex';

        this.lastTime = performance.now();
        requestAnimationFrame((ts) => this.gameLoop(ts));
        Utils.showToast("GO! Catch hearts! ❤️");
    }

    gameOver() {
        this.isPlaying = false;
        if (this.ui) {
            this.ui.style.display = 'flex';
            this.ui.querySelector('h3').innerText = "Game Over!";
            this.ui.querySelector('p').innerHTML = `Your Score: <strong>${this.score}</strong><br>Hebat banget ayang! 😘`;
            this.ui.querySelector('button').innerHTML = '<i class="fas fa-redo"></i> Main Lagi';
        }
        if (this.hud) this.hud.style.display = 'none';


        const emojiRain = window.app.getComponent('EmojiRain');
        if (emojiRain) emojiRain.start();
    }

    updateUI() {
        if (this.scoreEl) this.scoreEl.textContent = this.score;
        if (this.livesEl) this.livesEl.innerHTML = `${this.lives} <i class="fas fa-heart text-danger"></i>`;
    }

    spawnItem() {
        const typeRand = Math.random();
        let type = 'heart';
        let text = '❤️';
        if (typeRand > 0.9) { type = 'letter'; text = '💌'; }
        else if (typeRand > 0.7) { type = 'flag'; text = '🚩'; }

        const item = {
            x: Math.random() * (this.width - 40),
            y: -50,
            width: 40,
            height: 40,
            speed: (Math.random() * 2 + 2) * this.difficulty,
            type: type,
            text: text
        };
        this.items.push(item);
    }

    gameLoop(timestamp) {
        if (!this.isPlaying) return;


        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;


        this.ctx.clearRect(0, 0, this.width, this.height);


        this.ctx.font = "40px Arial";
        this.ctx.textAlign = "left";
        this.ctx.fillText("🧺", this.player.x, this.player.y + 40);


        this.spawnTimer++;
        if (this.spawnTimer > 60 - (this.difficulty * 10)) {
            this.spawnItem();
            this.spawnTimer = 0;
        }


        for (let i = 0; i < this.items.length; i++) {
            let item = this.items[i];
            item.y += item.speed;


            this.ctx.font = "30px Arial";
            this.ctx.fillText(item.text, item.x, item.y + 30);


            if (
                item.x < this.player.x + this.player.width &&
                item.x + item.width > this.player.x &&
                item.y < this.player.y + this.player.height &&
                item.y + item.height > this.player.y
            ) {

                if (item.type === 'flag') {
                    this.lives--;
                    Utils.showToast("Oops! Red flag! 🚩");
                } else {
                    this.score += (item.type === 'letter' ? 5 : 1);
                }
                this.items.splice(i, 1);
                i--;
                this.updateUI();
            } else if (item.y > this.height) {

                this.items.splice(i, 1);
                i--;
            }
        }


        if (this.score > 20) this.difficulty = 1.3;
        if (this.score > 50) this.difficulty = 1.6;


        if (this.lives <= 0) {
            this.gameOver();
            return;
        }

        requestAnimationFrame((ts) => this.gameLoop(ts));
    }
}



class App {
    constructor() {
        this.components = [];
    }

    init() {

        this.components.push(new ThemeManager());
        this.components.push(new WelcomeModal());
        this.components.push(new LoveGame());
        this.components.push(new Navigation());
        this.components.push(new ScrollProgress());
        this.components.push(new CountdownTimer('2024-05-20T00:00:00'));
        this.components.push(new StatsCounter());
        this.components.push(new MusicPlayer());
        this.components.push(new Wishlist());
        this.components.push(new PhotoGallery());
        this.components.push(new LoveLetters());
        this.components.push(new BucketList());
        this.components.push(new ShareFeature());
        this.components.push(new Quiz());
        this.components.push(new EmojiRain());
        this.components.push(new EasterEgg());

        console.log("App Initialized with OOP structure 🚀");
    }

    getComponent(name) {
        return this.components.find(c => c.constructor.name === name);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
    window.app.init();
});
