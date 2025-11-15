// Print a message in the browser console
console.log("Hello Shilpa! JavaScript is now connected.");

// Show an alert box
alert("Welcome to my portfolio!");

// Create variables
let name = "Shilpa";
let age = 30;
let learning = "JavaScript";

console.log("My name is", name);
console.log("I am learning", learning);
window.addEventListener("scroll", reveal);

function reveal() {
    let reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let elementVisible = 120;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        } 
    }
}
let topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

topBtn.onclick = function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
