window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("loader").style.opacity = "0";
        document.getElementById("loader").style.transition = "0.5s ease";

        setTimeout(function(){
            document.getElementById("loader").style.display = "none";
        }, 500);

    }, 3000); // 3 seconds
});

    const infoData = [
        {
            title: "Fund Education Sciences",
            text: "We fund development and rigorous testing of innovative approaches designed to improve educational outcomes for students across the nation."
        },
        {
            title: "Evaluate Federal Programs",
            text: "We conduct independent evaluations of federally funded education programs to ensure accountability and effectiveness."
        },
        {
            title: "Support Evidence-Based Policies",
            text: "We promote research-backed policies that enhance educational quality and equitable access for all learners."
        },
        {
            title: "Collect & Report Statistics",
            text: "We collect, analyze, and publish accurate national education data to inform decision-makers and the public."
        },
        {
            title: "Scientific Peer Review",
            text: "We ensure the highest research standards through rigorous scientific peer review processes."
        }
    ];

    function showInfo(index) {

        const infoBox = document.getElementById("serviceInfo");
        const cards = document.querySelectorAll(".service-card");

        // Update content
        infoBox.innerHTML = `
            <h3>${infoData[index].title}</h3>
            <p>${infoData[index].text}</p>
        `;

        // Remove active from all
        cards.forEach(card => card.classList.remove("active"));

        // Add active to clicked
        cards[index].classList.add("active");
    }



  
const serviceData = [
    {
        title: "Fund Education Sciences",
        text: "We fund development and rigorous testing of innovative approaches designed to improve educational outcomes for students nationwide."
    },
    {
        title: "Evaluate Federal Programs",
        text: "We conduct independent evaluations of federally funded education programs to ensure accountability and measurable success."
    },
    {
        title: "Support Evidence-Based Policies",
        text: "We promote policies grounded in reliable research to enhance learning opportunities and equity."
    },
    {
        title: "Collect & Report Statistics",
        text: "We gather and publish high-quality national education data to inform policymakers and stakeholders."
    },
    {
        title: "Scientific Peer Review",
        text: "We maintain research integrity through rigorous peer review and transparent evaluation standards."
    }
];

let currentIndex = 0;

function toggleService(index) {

    const cards = document.querySelectorAll(".service-card");
    const detail = document.getElementById("serviceDetail");

    // Remove active state
    cards.forEach(card => card.classList.remove("active"));

    // Add active to clicked
    cards[index].classList.add("active");

    // Update content
    document.getElementById("detailTitle").innerText = serviceData[index].title;
    document.getElementById("detailText").innerText = serviceData[index].text;

    // Expand animation
    detail.classList.remove("open");

    setTimeout(() => {
        detail.classList.add("open");
    }, 100);

    currentIndex = index;
}

function toggleTopic(element) {
    element.classList.toggle("active");
}

let currentBlog = 0;
const slider = document.getElementById("blogSlider");
const totalBlogs = document.querySelectorAll(".blog-card").length;

function updateCarousel() {
    slider.style.transform = `translateX(-${currentBlog * 100}%)`;
}

function nextBlog() {
    currentBlog = (currentBlog + 1) % totalBlogs;
    updateCarousel();
}

function prevBlog() {
    currentBlog = (currentBlog - 1 + totalBlogs) % totalBlogs;
    updateCarousel();
}

/* Auto slide every 5 sec */
setInterval(nextBlog, 5000);

/* Scroll Reveal */
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            section.classList.add("active");
        }
    });
});


const track = document.querySelector('.blog-track');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

next.addEventListener('click', () => {
    track.scrollBy({ left: 460, behavior: 'smooth' });
});

prev.addEventListener('click', () => {
    track.scrollBy({ left: -460, behavior: 'smooth' });
});


window.addEventListener("scroll", function () {
    const watermark = document.querySelector(".footer-watermark");
    const scrollY = window.scrollY;
    watermark.style.transform = `translateY(${scrollY * 0.1}px)`;
});

window.addEventListener("scroll", function () {
    const watermark = document.querySelector(".footer-watermark");
    const scrollY = window.scrollY;
    watermark.style.transform = `translateY(${scrollY * 0.1}px)`;
});


function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);



document.querySelector(".contact-form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Your message has been sent successfully.");
    this.reset();
});
