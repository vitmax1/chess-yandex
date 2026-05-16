


// class UniversalSlider {
//     constructor(containerId, options = {}) {
//         this.container = document.getElementById(containerId);
//         if (!this.container) return;

//         // Настраиваемые классы (берем из options или используем дефолтные)
//         const trackClass = options.trackClass || ".slider-track";
//         const itemClass = options.itemClass || ".slider-item";

//         this.track = this.container.querySelector(trackClass);
//         this.slides = this.container.querySelectorAll(itemClass);

//         // Кнопки и индикаторы
//         this.prevBtn = this.container.querySelector(".btn-prev");
//         this.nextBtn = this.container.querySelector(".btn-next");
//         this.counter = this.container.querySelector(".slider-counter");
//         this.dotsContainer = this.container.querySelector(".slider-dots");

//         this.currentIndex = 0;
//         this.interval = options.interval || null;
//         this.showDots = options.showDots || false;
//         this.autoPlayTimer = null;

//         if (this.track && this.slides.length > 0) {
//             this.init();
//         }
//     }

//     init() {
//         if (this.nextBtn) this.nextBtn.addEventListener("click", () => this.next());
//         if (this.prevBtn) this.prevBtn.addEventListener("click", () => this.prev());

//         if (this.showDots && this.dotsContainer) {
//             this.createDots();
//         }

//         if (this.interval) {
//             this.startAutoPlay();
//         }

//         window.addEventListener("resize", () => {
//             if (window.innerWidth >= 992) this.currentIndex = 0;
//             this.update();
//         });

//         this.update();
//     }

//     createDots() {
//         if (!this.dotsContainer) return;
//         this.dotsContainer.innerHTML = "";
//         this.slides.forEach((_, i) => {
//             const dot = document.createElement("div");
//             dot.classList.add("dot");
//             if (i === this.currentIndex) dot.classList.add("active");
//             dot.addEventListener("click", () => {
//                 this.currentIndex = i;
//                 this.update();
//             });
//             this.dotsContainer.appendChild(dot);
//         });
//     }

//     update() {
//         if (window.innerWidth >= 992 && this.container.dataset.gridDesktop === "true") {
//             this.track.style.transform = "none";
//             return;
//         }

//         const viewport = this.container.querySelector(".slider-viewport");
//         const width = viewport.offsetWidth;

//         // Определяем, сколько карточек видно сейчас (через CSS переменную или ширину окна)
//         const visibleSlides = window.innerWidth >= 992 ? 3 : 1;

//         // Вычисляем смещение: ширина вьюпорта деленная на кол-во видимых слайдов
//         const offset = (width / visibleSlides) * this.currentIndex;

//         this.track.style.transform = `translateX(-${offset}px)`;
//         this.updateControls(visibleSlides);
//     }

//     updateControls(visibleSlides = 1) {
//         if (this.prevBtn) this.prevBtn.disabled = this.currentIndex === 0;

//         if (this.nextBtn) {
//             this.nextBtn.disabled = this.currentIndex >= this.slides.length - visibleSlides;
//         }

//         if (this.counter) {
//             this.counter.innerHTML = `<span>${this.currentIndex + 1}</span> / ${this.slides.length}`;
//         }
//          if (this.showDots && this.dotsContainer) {
//              const dots = this.dotsContainer.querySelectorAll(".dot");
//              dots.forEach((dot, index) => {
//                  dot.classList.toggle("active", index === this.currentIndex);
//              });
//          }
//     }


//     next() {
//         if (this.currentIndex < this.slides.length - 1) {
//             this.currentIndex++;
//         } else {
//             // Зацикливание: возвращаемся к началу
//             this.currentIndex = 0;
//         }
//         this.update();
//     }

//     prev() {
//         if (this.currentIndex > 0) {
//             this.currentIndex--;
//         } else {
//             // Зацикливание в обратную сторону: к последнему слайду
//             this.currentIndex = this.slides.length - 1;
//         }
//         this.update();
//     }

//     startAutoPlay() {
//         this.autoPlayTimer = setInterval(() => this.next(), this.interval);
//         this.container.addEventListener("mouseenter", () => clearInterval(this.autoPlayTimer));
//         this.container.addEventListener("mouseleave", () => {
//             clearInterval(this.autoPlayTimer);
//             this.startAutoPlay();
//         });
//     }
// }

// // Инициализация
// document.addEventListener("DOMContentLoaded", () => {
//     // Этапы
//     new UniversalSlider("stagesSlider", {
//         showDots: true,
//     });

//     // Участники
//     new UniversalSlider("membersSlider", {
//         interval: 4000,
//         trackClass: ".member-track",
//         itemClass: ".member-card",
//     });
// });



// class UniversalSlider {
//     constructor(containerId, options = {}) {
//         this.container = document.getElementById(containerId);
//         if (!this.container) return;

//         const trackClass = options.trackClass || ".slider-track";
//         const itemClass = options.itemClass || ".slider-item";

//         this.track = this.container.querySelector(trackClass);
//         this.slides = this.container.querySelectorAll(itemClass);

//         this.prevBtn = this.container.querySelector(".btn-prev");
//         this.nextBtn = this.container.querySelector(".btn-next");
//         this.counter = this.container.querySelector(".slider-counter");
//         this.dotsContainer = this.container.querySelector(".slider-dots");

//         this.currentIndex = 0;
//         this.interval = options.interval || null;
//         this.showDots = options.showDots || false;
//         this.autoPlayTimer = null;

//         if (this.track && this.slides.length > 0) {
//             this.init();
//         }
//     }

//     init() {
//         if (this.nextBtn) this.nextBtn.addEventListener("click", () => this.next());
//         if (this.prevBtn) this.prevBtn.addEventListener("click", () => this.prev());

//         if (this.showDots && this.dotsContainer) {
//             this.createDots();
//         }

//         if (this.interval) {
//             this.startAutoPlay();
//         }

//         window.addEventListener("resize", () => {
//             // Исправлено: сбрасываем индекс только если он выходит за рамки новой сетки
//             const visibleSlides = window.innerWidth >= 992 ? 3 : 1;
//             if (this.currentIndex > this.slides.length - visibleSlides) {
//                 this.currentIndex = 0;
//             }
//             this.update();
//         });

//         this.update();
//     }

//     createDots() {
//         if (!this.dotsContainer) return;
//         this.dotsContainer.innerHTML = "";
//         this.slides.forEach((_, i) => {
//             const dot = document.createElement("div");
//             dot.classList.add("dot");
//             if (i === this.currentIndex) dot.classList.add("active");
//             dot.addEventListener("click", () => {
//                 this.currentIndex = i;
//                 this.update();
//             });
//             this.dotsContainer.appendChild(dot);
//         });
//     }

//     update() {
//         if (window.innerWidth >= 992 && this.container.dataset.gridDesktop === "true") {
//             this.track.style.transform = "none";
//             return;
//         }

//         const viewport = this.container.querySelector(".slider-viewport");
//         if (!viewport) return; // Защита от ошибок

//         const width = viewport.offsetWidth;
//         const visibleSlides = window.innerWidth >= 992 ? 3 : 1;

//         // Вычисляем смещение: ширина вьюпорта / кол-во видимых * текущий индекс
//         const offset = (width / visibleSlides) * this.currentIndex;

//         this.track.style.transform = `translateX(-${offset}px)`;
//         this.updateControls(visibleSlides);
//     }

//     updateControls(visibleSlides = 1) {
//         // Если слайдер зациклен (есть интервал), кнопки обычно не дизейблятся.
//         // Но если вы хотите блокировать их в конце пачки — оставляем логику ниже:
//         if (this.prevBtn) this.prevBtn.disabled = this.currentIndex === 0;

//         if (this.nextBtn) {
//             this.nextBtn.disabled = this.currentIndex >= this.slides.length - visibleSlides;
//         }

//         if (this.counter) {
//             this.counter.innerHTML = `<span>${this.currentIndex + 1}</span> / ${this.slides.length}`;
//         }

//         if (this.showDots && this.dotsContainer) {
//             const dots = this.dotsContainer.querySelectorAll(".dot");
//             dots.forEach((dot, index) => {
//                 dot.classList.toggle("active", index === this.currentIndex);
//             });
//         }
//     }

//     next() {
//         const visibleSlides = window.innerWidth >= 992 ? 3 : 1;

//         // Листаем, пока впереди есть хотя бы один слайд, не показанный в "окне"
//         if (this.currentIndex < this.slides.length - visibleSlides) {
//             this.currentIndex++;
//         } else {
//             // Зацикливание: возвращаемся к началу
//             this.currentIndex = 0;
//         }
//         this.update();
//     }

//     prev() {
//         const visibleSlides = window.innerWidth >= 992 ? 3 : 1;

//         if (this.currentIndex > 0) {
//             this.currentIndex--;
//         } else {
//             // Зацикливание: прыгаем в такое положение, чтобы в конце были видны последние карточки
//             this.currentIndex = this.slides.length - visibleSlides;
//         }
//         this.update();
//     }

//     startAutoPlay() {
//         this.autoPlayTimer = setInterval(() => this.next(), this.interval);
//         this.container.addEventListener("mouseenter", () => clearInterval(this.autoPlayTimer));
//         this.container.addEventListener("mouseleave", () => {
//             clearInterval(this.autoPlayTimer);
//             this.startAutoPlay();
//         });
//     }
// }

// // Инициализация (без изменений)
// document.addEventListener("DOMContentLoaded", () => {
//     new UniversalSlider("stagesSlider", {
//         showDots: true,
//     });

//     new UniversalSlider("membersSlider", {
//         interval: 4000,
//         trackClass: ".member-track",
//         itemClass: ".member-card",
//     });
// });


class UniversalSlider {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        const trackClass = options.trackClass || ".slider-track";
        const itemClass = options.itemClass || ".slider-item";

        this.track = this.container.querySelector(trackClass);
        this.slides = this.container.querySelectorAll(itemClass);

        this.prevBtn = this.container.querySelector(".btn-prev");
        this.nextBtn = this.container.querySelector(".btn-next");
        this.counter = this.container.querySelector(".slider-counter");
        this.dotsContainer = this.container.querySelector(".slider-dots");

        this.currentIndex = 0;
        this.interval = options.interval || null;
        this.showDots = options.showDots || false;
        this.autoPlayTimer = null;

        if (this.track && this.slides.length > 0) {
            this.init();
        }
    }

    init() {
        if (this.nextBtn) this.nextBtn.addEventListener("click", () => this.next());
        if (this.prevBtn) this.prevBtn.addEventListener("click", () => this.prev());

        if (this.showDots && this.dotsContainer) {
            this.createDots();
        }

        if (this.interval) {
            this.startAutoPlay();
        }

        window.addEventListener("resize", () => {
            const visibleSlides = window.innerWidth >= 992 ? 3 : 1;
            if (this.currentIndex > this.slides.length - visibleSlides) {
                this.currentIndex = 0;
            }
            this.update();
        });

        this.update();
    }

    createDots() {
        if (!this.dotsContainer) return;
        this.dotsContainer.innerHTML = "";
        this.slides.forEach((_, i) => {
            const dot = document.createElement("div");
            dot.classList.add("dot");
            if (i === this.currentIndex) dot.classList.add("active");
            dot.addEventListener("click", () => {
                this.currentIndex = i;
                this.update();
            });
            this.dotsContainer.appendChild(dot);
        });
    }

    update() {
        // Проверка: отключаем трансформацию ТОЛЬКО если есть data-grid-desktop="true"
        if (window.innerWidth >= 992 && this.container.getAttribute("data-grid-desktop") === "true") {
            this.track.style.transform = "none";
            return;
        }

        const viewport = this.container.querySelector(".slider-viewport");
        if (!viewport) return;

        const width = viewport.offsetWidth;
        const visibleSlides = window.innerWidth >= 992 ? 3 : 1;

        const offset = (width / visibleSlides) * this.currentIndex;

        this.track.style.transform = `translateX(-${offset}px)`;
        this.updateControls(visibleSlides);
    }

    updateControls(visibleSlides = 1) {
        if (this.prevBtn) this.prevBtn.disabled = this.currentIndex === 0;

        if (this.nextBtn) {
            this.nextBtn.disabled = this.currentIndex >= this.slides.length - visibleSlides;
        }

        if (this.counter) {
            if (visibleSlides > 1) {
                // На больших экранах: показываем диапазон видимых карточек
                const endCard = Math.min((this.currentIndex + 1) * visibleSlides, this.slides.length);
                this.counter.innerHTML = `<span>${endCard}</span> / ${this.slides.length}`;
            } else {
                // На мобильных: показываем номер текущей карточки
                this.counter.innerHTML = `<span>${this.currentIndex + 1}</span> / ${this.slides.length}`;
            }
        }

        if (this.showDots && this.dotsContainer) {
            const dots = this.dotsContainer.querySelectorAll(".dot");
            dots.forEach((dot, index) => {
                dot.classList.toggle("active", index === this.currentIndex);
            });
        }
    }

    next() {
        const visibleSlides = window.innerWidth >= 992 ? 3 : 1;
        if (this.currentIndex < this.slides.length - visibleSlides) {
            this.currentIndex += visibleSlides;
        } else {
            this.currentIndex = 0;
        }
        this.update();
    }

    prev() {
        const visibleSlides = window.innerWidth >= 992 ? 3 : 1;
        if (this.currentIndex > 0) {
            this.currentIndex -= visibleSlides;
        } else {
            this.currentIndex = this.slides.length - visibleSlides;
        }
        this.update();
    }

    startAutoPlay() {
        this.autoPlayTimer = setInterval(() => this.next(), this.interval);
        this.container.addEventListener("mouseenter", () => clearInterval(this.autoPlayTimer));
        this.container.addEventListener("mouseleave", () => {
            clearInterval(this.autoPlayTimer);
            this.startAutoPlay();
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new UniversalSlider("stagesSlider", { showDots: true });
    new UniversalSlider("membersSlider", {
        interval: 4000,
        trackClass: ".member-track",
        itemClass: ".member-card",
    });
});