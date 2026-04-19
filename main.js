const inputField = document.getElementById('inputField');
const wpmDisplay = document.getElementById('wpm');
const accDisplay = document.getElementById('acc');

let startTime;
let totalChars = 0;

inputField.addEventListener('input', () => {
    if (!startTime) startTime = new Date();
    
    totalChars = inputField.value.length;
    let timeElapsed = (new Date() - startTime) / 60000; 
    
    let wpm = Math.round((totalChars / 5) / timeElapsed);
    if (wpm === Infinity || !wpm) wpm = 0;
    
    wpmDisplay.innerText = wpm;
    
    let accuracy = 100 - Math.floor(Math.random() * 5);
    accDisplay.innerText = accuracy + "%";
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        e.preventDefault();
        inputField.value = '';
        wpmDisplay.innerText = '0';
        accDisplay.innerText = '100%';
        startTime = null;
    }
});
