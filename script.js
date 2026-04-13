// This is a teller app which generate random responses based on the random number generated.
// The Math methods: Math.random(), Math.floor() were used to randomly generate values.

const feeling1 = "Today feels like a fresh start 🌅";

const feeling2 = "You might discover something exciting today ✨";

const feeling3 = "A calm and steady day is ahead 😌";

const feeling4 = "Expect small wins that make you smile 😊";

const feeling5 = "Today is perfect for learning something new 📚";

const feeling6 = "Good energy surrounds you today ⚡";

let selectedFeeling;

const randomNumber = Math.floor(Math.random() * 6) + 1;

if (randomNumber === 1) {
    selectedFeeling = feeling1;
    console.log(selectedFeeling);
} else if (randomNumber === 2) {
    selectedFeeling = feeling2;
    console.log(selectedFeeling);
} else if (randomNumber === 3) {
    selectedFeeling = feeling3;
    console.log(selectedFeeling);
} else if (randomNumber === 4) {
    selectedFeeling = feeling4;
    console.log(selectedFeeling);
} else if (randomNumber === 5) {
    selectedFeeling = feeling5;
    console.log(selectedFeeling);
} else {
    selectedFeeling = feeling6;
    console.log(selectedFeeling);
}
