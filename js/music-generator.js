document.addEventListener("DOMContentLoaded", function () {
    const generateBtn = document.getElementById("generate-music-btn");
    const musicPlayer = document.getElementById("music-player");
    const musicPrompt = document.getElementById("music-prompt");

    generateBtn.addEventListener("click", () => {
        const prompt = musicPrompt.value;
        if (prompt) {
            // In a real application, you would send the prompt to an AI service.
            // For this mock, we'll just use the existing cackler.mp3 audio.
            musicPlayer.src = "cackler.mp3";
            musicPlayer.play();
        } else {
            alert("Please enter a prompt to generate music.");
        }
    });
});
