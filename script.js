let highestZ = 1;

class Paper {
    holdingPaper = false;
    mouseTouchX = 0;
    mouseTouchY = 0;
    mouseX = 0;
    mouseY = 0;
    prevMouseX = 0;
    prevMouseY = 0;
    velX = 0;
    velY = 0;
    rotation = Math.random() * 30 - 15;
    currentPaperX = 0;
    currentPaperY = 0;
    rotating = false;

    init(paper) {

        const moveHandler = (clientX, clientY) => {
            if (!this.rotating) {
                this.mouseX = clientX;
                this.mouseY = clientY;
                this.velX = this.mouseX - this.prevMouseX;
                this.velY = this.mouseY - this.prevMouseY;
            }

            if (this.holdingPaper) {
                this.currentPaperX += this.velX;
                this.currentPaperY += this.velY;

                this.prevMouseX = this.mouseX;
                this.prevMouseY = this.mouseY;

                paper.style.transform =
                    `translateX(${this.currentPaperX}px) translateY(${this.currentPaperY}px) rotateZ(${this.rotation}deg)`;
            }
        };

        document.addEventListener('mousemove', (e) => {
            moveHandler(e.clientX, e.clientY);
        });

        document.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            moveHandler(touch.clientX, touch.clientY);
        });

        const startHandler = (clientX, clientY) => {
            this.holdingPaper = true;
            paper.style.zIndex = highestZ++;
            this.mouseTouchX = clientX;
            this.mouseTouchY = clientY;
            this.prevMouseX = clientX;
            this.prevMouseY = clientY;
        };

        paper.addEventListener('mousedown', (e) => {
            if (this.holdingPaper) return;
            startHandler(e.clientX, e.clientY);
        });

        paper.addEventListener('touchstart', (e) => {
            const touch = e.touches[0];
            startHandler(touch.clientX, touch.clientY);
        });

        window.addEventListener('mouseup', () => {
            this.holdingPaper = false;
        });

        window.addEventListener('touchend', () => {
            this.holdingPaper = false;
        });
    }
}

const papers = Array.from(document.querySelectorAll('.paper'));

papers.forEach(paper => {
    const p = new Paper();
    p.init(paper);
});

const audio = new Audio("Join Me In Death.mp3");

audio.loop = true;
audio.volume = 0.2;

// função que garante reprodução no iPhone
function iniciarAudio() {
    audio.play().catch(() => {});
    
    document.removeEventListener("click", iniciarAudio);
    document.removeEventListener("touchstart", iniciarAudio);
}

// eventos para desktop e mobile (iPhone incluso)
document.addEventListener("click", iniciarAudio);
document.addEventListener("touchstart", iniciarAudio);