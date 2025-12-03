// MUSIC TOGGLE
let music = document.getElementById("bg-music");
let btn = document.getElementById("music-btn");


btn.onclick = () => {
if (music.paused) { music.play(); btn.innerText = "Pause Music"; }
else { music.pause(); btn.innerText = "Play Music"; }
};


// IMAGE SLIDER
let index = 0;
let slides = document.querySelectorAll('.slide');


function showSlides() {
slides.forEach(s => s.classList.remove('active'));
index = (index + 1) % slides.length;
slides[index].classList.add('active');
}
setInterval(showSlides, 3000);


// MAP INTERACTION
function openLocation(name) {
alert("You clicked: " + name);
}