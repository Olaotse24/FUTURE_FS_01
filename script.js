// 3D TILT CARD EFFECT
const card = document.getElementById('tiltCard');

document.addEventListener('mousemove', (e) => {
    let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 25;

    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

document.addEventListener('mouseleave', () => {
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
    card.style.transition = "all 0.5s ease";
});

document.addEventListener('mouseenter', () => {
    card.style.transition = "none";
});


// TYPEWRITER EFFECT
const bioText = "I am a dedicated and curious individual with a deep passion for technology and problem-solving. Currently pursuing my studies in Information Technology, I've discovered a love for building meaningful digital solutions that bridge the gap between people and technology.";

const speed = 40;
let i = 0;

function typeWriter() {
    if (i < bioText.length) {
        document.getElementById("typewriter").innerHTML += bioText.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}

window.onload = typeWriter;
// ABOUT ME TYPEWRITER (MULTI-PARAGRAPH)

const aboutText = [
`I’m Olaotse Sehularo, a second-year Computer Science student with a strong passion for technology and problem-solving.`,

`I’m interested in software development, cybersecurity, and data analytics, and I’m exploring how they intersect to build efficient, secure, and meaningful digital solutions. I’m also learning about blockchain technology, especially Bitcoin, to understand decentralized systems.`,

`I enjoy learning by doing — through coding exercises, small projects, and experimenting with new technologies. My journey is driven by curiosity and continuous improvement.`,

`Outside academics, I work part-time in brand activations as a promoter. This has helped me develop strong communication skills, networking ability, and confidence working with different people.`,

`My goal is to grow into a well-rounded software engineer with a strong foundation in development, cybersecurity, and data analytics.`
];

let paragraphIndex = 0;
let charIndex = 0;

function typeAbout() {
    const target = document.getElementById("aboutText");

    if (!target) return; // safety check

    if (paragraphIndex < aboutText.length) {

        if (charIndex < aboutText[paragraphIndex].length) {
            target.innerHTML += aboutText[paragraphIndex].charAt(charIndex);
            charIndex++;
            setTimeout(typeAbout, 20);
        } else {
            target.innerHTML += "<br><br>";
            paragraphIndex++;
            charIndex = 0;
            setTimeout(typeAbout, 400);
        }
    }
}

// SAFE START (NO window.onload conflicts)
document.addEventListener("DOMContentLoaded", typeAbout);
// SKILLS ANIMATION (SCROLL OBSERVER)
const skillsSection = document.querySelector('.skills-section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.5
});

observer.observe(skillsSection);