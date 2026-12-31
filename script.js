
/* =====================================================
   PRASHUK & VAISHNAVI — WEDDING WEBSITE
   COMPLETE JAVASCRIPT
===================================================== */

let music;
let musicButton;


/* =====================================================
   INITIALISE MUSIC ON BOTH PAGES
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    music = document.getElementById("weddingMusic");

    // Support both opening-page and invitation-page buttons
    musicButton =
        document.getElementById("openingMusicButton") ||
        document.getElementById("musicButton");

    if (!music) {
        console.error("Audio element #weddingMusic not found!");
        return;
    }

    // Update button whenever music starts or stops
    music.addEventListener("play", updateMusicButton);
    music.addEventListener("pause", updateMusicButton);

    music.addEventListener("ended", updateMusicButton);

    // Check if the MP3 file loads
    music.addEventListener("error", function () {
        console.error(
            "Music file failed to load. Check Music/wedding-song.mp3",
            music.error
        );
    });

    updateMusicButton();
});


/* =====================================================
   UPDATE MUSIC BUTTON TEXT
===================================================== */

function updateMusicButton() {

    if (!music || !musicButton) return;

    musicButton.textContent = music.paused
        ? "♫ Play Music"
        : "♫ Pause Music";
}


/* =====================================================
   PLAY MUSIC
===================================================== */

function playWeddingMusic() {

    if (!music) {
        console.error("Music element not found.");
        return;
    }

    music.play()
        .then(function () {
            updateMusicButton();
        })
        .catch(function (error) {
            console.error("Music playback failed:", error);

            if (musicButton) {
                musicButton.textContent = "♫ Play Music";
            }

            alert(
                "Music could not play. Please check your MP3 file and folder name."
            );
        });
}


/* =====================================================
   PLAY / PAUSE BUTTON
===================================================== */

function toggleMusic() {

    if (!music) {
        console.error("Music element not found.");
        return;
    }

    if (music.paused) {
        playWeddingMusic();
    } else {
        music.pause();
        updateMusicButton();
    }
}


/* =====================================================
   OPEN INVITATION — OPEN IN NEW TAB
===================================================== */

function openInvitation() {

    const newTab = window.open("invitation.html", "_blank");

    if (!newTab) {
        alert("Please allow pop-ups to open the wedding invitation.");
        return;
    }

    // Opening page animation
    const openingCard = document.getElementById("openingCard");
    const openingFlash = document.getElementById("openingFlash");
    const openingPage = document.querySelector(".opening-page");

    if (openingCard) {
        openingCard.classList.add("card-opening");
    }

    if (openingFlash) {
        openingFlash.classList.add("flash-active");
    }

    if (openingPage) {
        openingPage.classList.add("page-opening");
    }
}


/* =====================================================
   GOOGLE MAPS DIRECTIONS
===================================================== */

function getDirections(destination) {

    const url =
        "https://www.google.com/maps/dir/?api=1&destination=" +
        encodeURIComponent(destination);

    window.open(url, "_blank");
}
