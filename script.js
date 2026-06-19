// Contact Form

document.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");
});


// Scroll Reveal Animation

window.addEventListener("scroll", reveal);

function reveal(){

    let reveals = document.querySelectorAll(".reveal");

    for(let i = 0; i < reveals.length; i++){

        let windowHeight = window.innerHeight;

        let revealTop =
        reveals[i].getBoundingClientRect().top;

        let revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){

            reveals[i].classList.add("active");

        }
    }
}

reveal();

// Sparkle Effect

document.querySelector("button").addEventListener("click", (e) => {
    const x = e.clientX;
    const y = e.clientY;
    const colors = ['#6a0dad', '#d7c8ff', '#fff700', '#ff69b4', '#ffffff'];

    for (let i = 0; i < 20; i++) {
        const spark = document.createElement('div');
        spark.classList.add('spark');

        const angle = (i / 20) * 360;
        const dist = Math.random() * 80 + 30;
        const dx = Math.cos(angle * Math.PI / 180) * dist;
        const dy = Math.sin(angle * Math.PI / 180) * dist;

        spark.style.left = x + 'px';
        spark.style.top = y + 'px';
        spark.style.background = colors[Math.floor(Math.random() * colors.length)];

        document.body.appendChild(spark);

        spark.animate([
            { transform: `translate(-50%, -50%)`, opacity: 1 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`, opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        }).onfinish = () => spark.remove();
    }
});