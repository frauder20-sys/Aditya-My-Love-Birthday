// Define the audio file (make sure the filename matches your file exactly)
const bgMusic = new Audio('birthday_song.mp3'); 
bgMusic.loop = true; // This keeps the music playing through all screens

const screens = {
    s1: document.getElementById('screen1'),
    s2: document.getElementById('screen2'),
    s3: document.getElementById('screen3'),
    s4: document.getElementById('screen4'),
    s5: document.getElementById('screen5'),
};

// Initial transition from Intro to Invite
setTimeout(() => {
    showScreen(screens.s2);
}, 2500);

// Button Listeners
document.getElementById('startBtn').addEventListener('click', () => {
    // START AUDIO HERE
    bgMusic.play().catch(error => {
        console.log("Audio playback failed. Browsers require a user click to play audio.", error);
    });

    startConfetti();
    showScreen(screens.s3);
});

document.getElementById('nextBtn').addEventListener('click', () => showScreen(screens.s4));
document.getElementById('finalBtn').addEventListener('click', () => showScreen(screens.s5));

document.getElementById('replayBtn').addEventListener('click', () => {
    // Stop music and reset before reloading
    bgMusic.pause();
    bgMusic.currentTime = 0;
    location.reload();
});

function showScreen(target) {
    Object.values(screens).forEach(s => s.classList.add('hidden'));
    target.classList.remove('hidden');
}

// Simple Confetti Effect
function startConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    for (let i = 0; i < 100; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 2,
            d: Math.random() * 10,
            color: `hsl(${Math.random() * 360}, 70%, 70%)`,
            tilt: Math.random() * 10 - 10
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
            ctx.beginPath();
            ctx.lineWidth = p.r;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
            ctx.stroke();
            
            p.y += Math.cos(p.d) + 1 + p.r / 2;
            p.tilt = Math.sin(p.d) * 15;
            
            if (p.y > canvas.height) {
                p.y = -20;
                p.x = Math.random() * canvas.width;
            }
        });
        requestAnimationFrame(draw);
    }
    draw();
}