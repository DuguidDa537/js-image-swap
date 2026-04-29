// Danyl John Duguid I of Auchenhove
// 4/29/2026
// Javascript image hover swap


const modelImages = ["quieter.jpg", "screamer2.jpg"];

const imgElement = document.getElementById("model-frame");

const preload = new Image();
preload.src = modelImages[1];

imgElement.addEventListener('mouseenter', () => {
     imgElement.src = modelImages[1];
});

imgElement.addEventListener('mouseleave', () => {
     imgElement.src = modelImages[0];
});

console.log("nothing here, code's fine. unless of course there's an error displayed. what do i know? i'm a console log, not a debugger.")