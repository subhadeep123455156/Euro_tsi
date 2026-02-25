document.addEventListener("DOMContentLoaded", function () {

    const track = document.querySelector(".sectors-track");
    const nextBtn = document.querySelector(".sector-next");
    const cards = document.querySelectorAll(".sector-card");

    let index = 0;
    const gap = 25;

    function getCardWidth() {
        return cards[0].offsetWidth + gap;
    }

    function getMaxIndex() {
        const visibleWidth = track.parentElement.offsetWidth;
        const cardWidth = getCardWidth();

        return Math.ceil(cards.length - (visibleWidth / cardWidth));
    }

    function updateSlider() {

        track.style.transition = "transform 0.45s ease";

        track.style.transform =
            `translateX(-${index * getCardWidth()}px)`;
    }

    nextBtn.addEventListener("click", () => {

        index++;

        if (index > getMaxIndex()) {
            index = 0;
        }

        updateSlider();
    });

});