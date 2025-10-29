  var swiper = new Swiper(".mySwiper", {
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
    const cartIcon=document.querySelector('.cart-icon');
    const cartTab=document.querySelector('.cart-tab');
    cartIcon.addEventListener('click',()=>cartTab.classList.add('cart-tab-active'));
    const closebtn=document.querySelector(".close-btn");
    closebtn.addEventListener('click',()=>cartTab.classList.remove('cart-tab-active'));