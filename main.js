document.addEventListener('DOMContentLoaded', function() {
    const yesButton = document.getElementById('yes-button');
    const noButton = document.getElementById('no-button');

    yesButton.addEventListener('click', function() {
        alert('Yay! I’m so happy you said yes!');
    });

    noButton.addEventListener('click', function() {
        alert('Oh no! I hope you change your mind someday.');
    });
});