const navbarToggle = document.querySelector(".navbarToggle");
const navbarMenu = document.querySelector(".navbarMenu");

navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
});