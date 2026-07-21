// Task definitions for different difficulty levels
const TASKS = {
    easy: [
        { question: "What is 2 + 3?", options: ["4", "5", "6", "7"], correct: 1, points: 10 },
        { question: "What is 5 - 2?", options: ["2", "3", "4", "5"], correct: 1, points: 10 },
        { question: "How many colors are in a rainbow?", options: ["5", "7", "9", "11"], correct: 1, points: 10 },
        { question: "What is 3 × 2?", options: ["5", "6", "7", "8"], correct: 1, points: 10 },
        { question: "Which is the biggest?", options: ["Dog", "Ant", "Bird", "Fish"], correct: 0, points: 10 },
        { question: "What is 10 - 5?", options: ["3", "4", "5", "6"], correct: 2, points: 10 },
        { question: "How many legs does a dog have?", options: ["2", "4", "6", "8"], correct: 1, points: 10 },
        { question: "What color is the sky?", options: ["Green", "Blue", "Red", "Yellow"], correct: 1, points: 10 },
        { question: "What is 1 + 1?", options: ["1", "2", "3", "4"], correct: 1, points: 10 },
        { question: "Which animal says 'Meow'?", options: ["Dog", "Cat", "Cow", "Bird"], correct: 1, points: 10 }
    ],
    medium: [
        { question: "What is 12 + 15?", options: ["25", "26", "27", "28"], correct: 2, points: 20 },
        { question: "What is 50 - 23?", options: ["25", "26", "27", "28"], correct: 2, points: 20 },
        { question: "What is 7 × 6?", options: ["40", "41", "42", "43"], correct: 2, points: 20 },
        { question: "What is 48 ÷ 6?", options: ["6", "7", "8", "9"], correct: 0, points: 20 },
        { question: "Which is a prime number?", options: ["4", "6", "9", "11"], correct: 3, points: 20 },
        { question: "What is the capital of India?", options: ["Mumbai", "Delhi", "Bangalore", "Chennai"], correct: 1, points: 20 },
        { question: "How many days in February (non-leap)?", options: ["28", "29", "30", "31"], correct: 0, points: 20 },
        { question: "What is 25 × 4?", options: ["100", "50", "75", "125"], correct: 0, points: 20 },
        { question: "Which continent has the most countries?", options: ["Africa", "Asia", "Europe", "America"], correct: 1, points: 20 },
        { question: "What is 100 - 37?", options: ["60", "62", "63", "64"], correct: 2, points: 20 }
    ],
    hard: [
        { question: "What is 156 + 287?", options: ["443", "442", "441", "440"], correct: 0, points: 30 },
        { question: "What is 564 ÷ 4?", options: ["141", "142", "143", "144"], correct: 0, points: 30 },
        { question: "What is 23 × 17?", options: ["391", "390", "389", "388"], correct: 0, points: 30 },
        { question: "What is the square root of 144?", options: ["10", "11", "12", "13"], correct: 2, points: 30 },
        { question: "Which of these is an irrational number?", options: ["1/2", "π", "3/4", "0.5"], correct: 1, points: 30 },
        { question: "What is the sum of angles in a triangle?", options: ["90°", "120°", "180°", "360°"], correct: 2, points: 30 },
        { question: "What is 15% of 200?", options: ["20", "25", "30", "35"], correct: 2, points: 30 },
        { question: "What is 789 - 456?", options: ["333", "334", "335", "336"], correct: 0, points: 30 },
        { question: "Which is the smallest prime number?", options: ["0", "1", "2", "3"], correct: 2, points: 30 },
        { question: "What is the area of a circle with radius 5? (π ≈ 3.14)", options: ["78.5", "77.5", "76.5", "75.5"], correct: 0, points: 30 }
    ]
};

// Get tasks for a specific difficulty
function getTasks(difficulty) {
    return TASKS[difficulty] ? [...TASKS[difficulty]].sort(() => Math.random() - 0.5) : TASKS.easy;
}

// Shuffle options while keeping track of correct answer
function shuffleQuestion(taskIndex, tasks) {
    const task = tasks[taskIndex];
    const correctAnswer = task.options[task.correct];
    const shuffledOptions = [...task.options].sort(() => Math.random() - 0.5);
    const newCorrectIndex = shuffledOptions.indexOf(correctAnswer);
    
    return {
        ...task,
        options: shuffledOptions,
        correct: newCorrectIndex
    };
}