// NavMenu
 const navBtn = document.getElementById("navBtn");
    const navMenu = document.getElementById("navMenu");
    const crossBtn = document.getElementById("crossBtn");
   
    navBtn.addEventListener('click',()=>{
        navBtn.classList.toggle("open");
        navMenu.classList.toggle("show");
        document.body.classList.toggle("no-scroll")
    })
    crossBtn.addEventListener('click',()=>{
        navMenu.classList.toggle("show");
    });

// MegaMenu
const megaItems = document.querySelectorAll(".megamenu-item");

    megaItems.forEach(item => {
        const link = item.querySelector("a");
        const menu = item.querySelector(".megaMenu");

        link.addEventListener("click", function (e) {
            e.preventDefault();
            // alert("hello");
            menu.style.display = menu.style.display === "none" ? "flex" :"none";
        });
    });

// FAQ Question Answer
const question = document.querySelectorAll(".faq-left-item");
const plus = document.querySelectorAll(".plus");

    question.forEach(item => {
      const faqQus = item.querySelector(".faq-question");
      const faqAnswer = item.querySelector(".faq-answer");
      
      faqQus.addEventListener('click',function(e) {
        e.preventDefault();
        faqAnswer.style.display = faqAnswer.style.display === "none" ? "block" : "none";
        plus.classList.toggle('rotate');
      });
    })
// Brand Logo Slider
new Swiper('.continuous-slider', {
  slidesPerView: 'auto',
  spaceBetween: 10,
  loop: true,
  speed: 2000,
  autoplay:{
    delay:0,
    disableOnInteraction:false,
    waitForTransition:true,
  },
});
new Swiper('.continuous-slider2', {
  slidesPerView: 'auto',
  spaceBetween: 10,
  loop: true,
  speed: 2000,
  autoplay:{
    delay:0,
    disableOnInteraction:false,
    reverseDirection:true,
  },
});

const blogSwiper = new Swiper(".blogSwiper", {
        slidesPerView: 1,
        loop: true,
        autoplay:{
          // delay:0,
        },
        breakpoints: {
            640: {
            slidesPerView: 1,
            spaceBetween: 0,
            },
            768: {
            slidesPerView: 2,
            spaceBetween: 20,
            },
            1024: {
            slidesPerView: 3,
            spaceBetween: 20,
            }, 
        },
        pagination: {
            el: ".bestseller-pagination",
            type: "",
        },
        navigation: {
            nextEl: " .swiper-wrapper-outer .swiper-button-next",
            prevEl: " .swiper-wrapper-outer .swiper-button-prev",
        },
        });