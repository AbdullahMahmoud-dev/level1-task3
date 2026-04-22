// Select elements
const display = document.getElementById('countDisplay');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

let count = 0;

// Update the DOM display
function updateDisplay() {
    display.textContent = count;
}

// Increment Event
incrementBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
});

// Decrement Event (with check)
decrementBtn.addEventListener('click', () => {
    if (count > 0) {
        count--;
        updateDisplay();
    }
});

// Reset Event
resetBtn.addEventListener('click', () => {
    count = 0;
    updateDisplay();
});