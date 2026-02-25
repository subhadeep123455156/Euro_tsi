document.addEventListener("DOMContentLoaded", function () {

    const textArray = ["Commercial Properties"];
    const typingSpeed = 80;
    const deletingSpeed = 50;
    const delayBetween = 1500;

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typedText = document.getElementById("typed-text");

    function typeEffect() {

        const currentText = textArray[textIndex];

        if (!isDeleting) {
            typedText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentText.length) {
                setTimeout(() => isDeleting = true, delayBetween);
            }
        } else {
            typedText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % textArray.length;
            }
        }

        setTimeout(typeEffect, isDeleting ? deletingSpeed : typingSpeed);
    }

    typeEffect();
});

document.addEventListener("DOMContentLoaded", function () {

    const headings = document.querySelectorAll(".solution-content h3");

    headings.forEach((heading) => {

        const fullText = heading.textContent.trim();
        heading.textContent = "";

        let charIndex = 0;
        let isDeleting = false;

        const typingSpeed = 60;
        const deletingSpeed = 40;
        const delayAfterTyping = 1500;

        function typeLoop() {

            if (!isDeleting) {

                heading.textContent = fullText.substring(0, charIndex + 1);
                charIndex++;

                if (charIndex === fullText.length) {
                    setTimeout(() => isDeleting = true, delayAfterTyping);
                }

            } else {

                heading.textContent = fullText.substring(0, charIndex - 1);
                charIndex--;

                if (charIndex === 0) {
                    isDeleting = false;
                }

            }

            setTimeout(typeLoop, isDeleting ? deletingSpeed : typingSpeed);
        }

        typeLoop();
    });

});