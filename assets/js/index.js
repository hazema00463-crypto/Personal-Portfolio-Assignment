const navLinks = document.querySelectorAll('#header .nav-links a');
const sections = document.querySelectorAll("#hero-section, #about, #portfolio, #experience, #testimonials, #contact");
const themeToggleButton = document.querySelector("#theme-toggle-button")
const portfolioFilters = document.querySelectorAll(".portfolio-filter")
const portfolioItems = document.querySelectorAll(".portfolio-item")
const testimonialsCarousel = document.querySelector("#testimonials-carousel");
const testimonialCards = document.querySelectorAll(".testimonial-card");
const nextTestimonial = document.querySelector("#next-testimonial");
const prevTestimonial = document.querySelector("#prev-testimonial");
const carouselIndicators = document.querySelectorAll(".carousel-indicator");
const settingsToggle = document.querySelector("#settings-toggle");
const settingsSidebar = document.querySelector("#settings-sidebar");
const closesettings = document.querySelector("#close-settings");
const fontOptions = document.querySelectorAll(".font-option");
const themeColorsGrid = document.querySelector("#theme-colors-grid");
const scrollToTop = document.querySelector("#scroll-to-top");

window.addEventListener("scroll", updateActiveLink);

function updateActiveLink() {
    let currentSection = "";

    sections.forEach(function (section) {
        if (window.scrollY >= section.offsetTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove("active");

        if ("#" + currentSection === link.getAttribute("href")) {
            link.classList.add("active");
        }
    });
}


updateActiveLink();

themeToggleButton.addEventListener("click", function () {
    document.documentElement.classList.toggle("dark");
});

portfolioFilters.forEach(function (filter) {
    filter.addEventListener("click", () => {
        let selectedFilter = filter.dataset.filter;

        portfolioFilters.forEach(function (button) {
            button.classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white");

        });
        filter.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white");


        portfolioItems.forEach(function (item) {
            if (selectedFilter === "all" || item.dataset.category === selectedFilter) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }

        });
    });
});

let currentIndex = 0;

function updateCarousel() {
    // 
    // //////////////////////////////  AI Assist  (ساعدني افهم اللوجيك وكتبت الكود بعدها)
    let slideWidth = Math.abs(
        testimonialCards[1].offsetLeft - testimonialCards[0].offsetLeft
    );

    testimonialsCarousel.style.transform = `translateX(${currentIndex * slideWidth}px)`;

    carouselIndicators.forEach(function (indicator) {

        let indicatorIndex = Number(indicator.dataset.index);

        if (indicatorIndex === currentIndex) {
            indicator.style.backgroundColor = "#7E22CE";
        } else {
            indicator.style.backgroundColor = "";
        }
        indicator.setAttribute(
            "aria-selected",
            indicatorIndex === currentIndex ? "true" : "false"
        );
    });
}

// ////////////////////////////// 


nextTestimonial.addEventListener("click", function () {
    if (currentIndex < carouselIndicators.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }

    updateCarousel();
});

prevTestimonial.addEventListener("click", function () {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = carouselIndicators.length - 1;
    }

    updateCarousel();
});

carouselIndicators.forEach(function (indicator) {
    indicator.addEventListener("click", function () {
        currentIndex = Number(indicator.dataset.index);

        updateCarousel();
    });

});
updateCarousel();

window.addEventListener("resize", function () {
    updateCarousel();
});


settingsToggle.addEventListener('click', function () {
    settingsSidebar.classList.toggle("translate-x-full")
})

closesettings.addEventListener('click', function () {
    settingsSidebar.classList.add('translate-x-full')
})

const htmlElement = document.documentElement;

fontOptions.forEach(function (fontOption) {
    fontOption.addEventListener('click', function () {
        htmlElement.style.fontFamily = `"${fontOption.dataset.font}", sans-serif`;
    })
})


const themeColors = [
    "red",
    "green",
    "purple"
];

themeColorsGrid.innerHTML = themeColors.map(function (color) {
    return `<button class="rounded-full w-8 h-8 cursor-pointer border-2 border-white" 
    data-color="${color}"
    style="background-color: ${color};"></button>`;

}).join("");

const colorButtons = document.querySelectorAll("#theme-colors-grid button");

colorButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        let selectedColor = button.dataset.color;

        document.documentElement.style.setProperty("--color-primary", selectedColor);

        colorButtons.forEach(function (colorButton) {
            colorButton.classList.remove("border-black");
        });

        button.classList.add("border-black");
    });
});

window.addEventListener("scroll", function () {
    if (window.scrollY >= 300) {
        scrollToTop.classList.remove("invisible", "opacity-0");
    } else scrollToTop.classList.add("invisible", "opacity-0");
});


scrollToTop.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});