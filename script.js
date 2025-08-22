        const audio = document.getElementById("audio");
        const playBtn = document.getElementById("playBtn");
        const pauseBtn = document.getElementById("pauseBtn");

        playBtn.addEventListener("click", function() {
            audio.play()
        });

        pauseBtn.addEventListener("click", function() {
            audio.pause();
        });

