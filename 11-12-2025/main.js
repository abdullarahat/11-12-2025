function toggleMenu() {
    document.getElementById("navbar").classList.toggle("active");
}

// Scroll to top button
window.onscroll = () => {
    let btn = document.getElementById("scrollTop");
    btn.style.display = window.scrollY > 300 ? "block" : "none";
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
