// Magnetic Button Effect

document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll('.magnetic-btn');

    buttons.forEach(button => {

        button.addEventListener('mousemove', function (e) {

            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        button.addEventListener('mouseleave', function () {
            button.style.transform = 'translate(0px, 0px)';
        });

    });

});