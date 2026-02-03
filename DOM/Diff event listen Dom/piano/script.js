document.addEventListener('DOMContentLoaded', () => {
    
    // Create Audio Context
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    const notes = {
        "C": 261.63, "Cs": 277.18, "D": 293.66, "Ds": 311.13, "E": 329.63,
        "F": 349.23, "Fs": 369.99, "G": 392.00, "Gs": 415.30, "A": 440.00,
        "As": 466.16, "B": 493.88, "C2": 523.25
    };

    function playNote(note) {
        if (!note || !notes[note]) return;

        // Resume audio context if it was suspended by the browser
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(notes[note], audioCtx.currentTime);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        
        // Fade out
        gainNode.gain.setValueAtTime(1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
        oscillator.stop(audioCtx.currentTime + 0.5);
    }

    function animateKey(key) {
        if (!key) return; // FIX: Prevents null error
        key.classList.add('active');
        setTimeout(() => {
            key.classList.remove('active');
        }, 100);
    }

    // Mouse Clicks
    const keys = document.querySelectorAll('.key');
    keys.forEach(key => {
        key.addEventListener('mousedown', () => {
            const note = key.getAttribute('data-note');
            playNote(note);
            animateKey(key);
        });
    });

    // Keyboard Press
    document.addEventListener('keydown', (e) => {
        // FIX: Spelled 'querySelector' correctly
        const key = document.querySelector(`.key[data-key="${e.key}"]`);
        
        // FIX: If user presses a key not on piano, stop.
        if (!key) return;
        
        if (e.repeat) return;
        
        const note = key.getAttribute('data-note');
        playNote(note);
        animateKey(key);
    });
});