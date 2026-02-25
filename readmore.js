document.addEventListener("DOMContentLoaded", function () {

document.querySelectorAll('.review-text')
.forEach(text => {

text.addEventListener('click', function(){

this.classList.toggle('expanded');

});

});

});