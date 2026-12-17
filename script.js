
console.log("Welcome to PlayPop! 🎮");

// Play a small pop sound
function playPopSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();

    oscillator.connect(volume);
    volume.connect(audioContext.destination);

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(500, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
        150,
        audioContext.currentTime + 0.12
    );

    volume.gain.setValueAtTime(0.15, audioContext.currentTime);
    volume.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.12
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.12);
}

// Play sound when homepage buttons are clicked
document.addEventListener("click", function(event) {
    if (event.target.closest("button")) {
        playPopSound();
    }
});

function comingSoon(gameName) {
    playPopSound();
    alert("🎉 " + gameName + " is coming soon! Stay tuned!");
}

window.addEventListener("load", function () {
    console.log("PlayPop is ready! 🚀");
});
