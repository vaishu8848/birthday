// Typing animation for letters/messages
function typeText(elementId, text, speed = 50, callback = null) {
    const display = document.getElementById(elementId);
    let index = 0;
    function type() {
        if (index < text.length) {
            if (text[index] !== ' ' && Math.random() < 0.05) {
                display.innerHTML += `<span class="blink">${text[index]}</span>`;
            } else {
                display.innerHTML += text[index];
            }
            index++;
            setTimeout(type, speed);
        } else if(callback) {
            callback();
        }
    }
    type();
}

// Show/hide element
function toggleElement(elementId) {
    const el = document.getElementById(elementId);
    if (el.classList.contains('hidden')) {
        el.classList.remove('hidden');
    } else {
        el.classList.add('hidden');
    }
}

// Simple quiz answer check
function checkAnswer(inputId, correctAnswer, resultId) {
    const input = document.getElementById(inputId).value.trim().toLowerCase();
    const result = document.getElementById(resultId);
    if (input === correctAnswer.toLowerCase()) {
        result.innerText = "Correct! 🎉";
        result.style.color = "green";
    } else {
        result.innerText = "Oops! Try again 😅";
        result.style.color = "red";
    }
}

// Balloon animation generator
function createBalloons(number = 5) {
    for (let i = 0; i < number; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        balloon.style.left = `${Math.random()*90}%`;
        balloon.style.backgroundColor = `hsl(${Math.random()*360}, 70%, 60%)`;
        balloon.style.animationDuration = `${5 + Math.random()*5}s`;
        document.body.appendChild(balloon);
    }
}

// Play audio by ID
function playAudio(audioId) {
    const audio = document.getElementById(audioId);
    if(audio) audio.play();
}

// Stop audio by ID
function stopAudio(audioId) {
    const audio = document.getElementById(audioId);
    if(audio) audio.pause();
}
