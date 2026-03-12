// TYPEWRITER
const texts = ["Creativa","Innovadora","Eficiente"];
let speed = 100;
const textElements = document.querySelector(".typewriter-text");
let textIndex = 0;
let charIndex = 0;

function typeWriter(){
    if(charIndex < texts[textIndex].length){
        textElements.innerHTML += texts[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter,speed);
    } else {
        setTimeout(eraseText,1000);
    }
}

function eraseText(){
    if(textElements.innerHTML.length > 0){
        textElements.innerHTML = textElements.innerHTML.slice(0,-1);
        setTimeout(eraseText,50);
    } else {
        textIndex++;
        if(textIndex >= texts.length){ textIndex = 0; }
        charIndex = 0;
        setTimeout(typeWriter,500);
    }
}

window.onload = typeWriter;

// HAMBURG + CANCEL
const dropdown = document.querySelector('.dropdown');
const hamburg = document.querySelector('.hamburg');
const cancelBtn = document.querySelector('.cancel');

hamburg.addEventListener('click', () => {
    dropdown.classList.add('active');
});

cancelBtn.addEventListener('click', () => {
    dropdown.classList.remove('active');
});