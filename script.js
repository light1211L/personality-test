```javascript
const questions = [
    {
        question: "When you enter a new place, what do you notice first?",
        answers: [
            "The atmosphere",
            "The people",
            "The details",
            "The possibilities"
        ]
    },
    {
        question: "Your friend has a difficult problem. What do you do?",
        answers: [
            "Listen carefully",
            "Find a solution",
            "Make them laugh",
            "Give them space"
        ]
    },
    {
        question: "What would you do with a mysterious key?",
        answers: [
            "Search for its lock",
            "Keep it as a mystery",
            "Ask someone about it",
            "Explore where it leads"
        ]
    },
    {
        question: "Which activity sounds interesting?",
        answers: [
            "Creating something",
            "Learning something new",
            "Exploring an unknown place",
            "Solving a difficult puzzle"
        ]
    },
    {
        question: "When working in a team, you prefer to:",
        answers: [
            "Lead the project",
            "Organize everything",
            "Share creative ideas",
            "Work quietly on your part"
        ]
    },
    {
        question: "What attracts you to a story?",
        answers: [
            "Its hidden meanings",
            "Its unexpected events",
            "Its characters",
            "Its imaginative world"
        ]
    },
    {
        question: "You have one free hour. What do you choose?",
        answers: [
            "Discover something new",
            "Create something",
            "Relax and think",
            "Connect with people"
        ]
    }
];

let currentQuestion = 0;
let userAnswers = [];

function startTest() {
    currentQuestion = 0;
    userAnswers = [];
    showQuestion();
}

function showQuestion() {
    const container = document.getElementById("tests");

    const q = questions[currentQuestion];

    container.innerHTML = `
        <h2>Personality Test</h2>
        <p>Question ${currentQuestion + 1} / ${questions.length}</p>

        <div class="progress">
            <div class="progress-fill"
            style="width:${((currentQuestion + 1) / questions.length) * 100}%">
            </div>
        </div>

        <h3 class="question">${q.question}</h3>

        <div class="answers">
            ${q.answers.map((answer, index) => `
                <button class="answer-btn"
                onclick="selectAnswer(${index})">
                    ${answer}
                </button>
            `).join("")}
        </div>
    `;
    
    container.scrollIntoView({ behavior: "smooth" });
}

function selectAnswer(index) {
    userAnswers.push(index);
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const container = document.getElementById("tests");

    const results = [
        {
            title: "The Creative Mind",
            description: "You enjoy imagination, original ideas and discovering new possibilities."
        },
        {
            title: "The Thoughtful Observer",
            description: "You notice details and enjoy understanding the world around you."
        },
        {
            title: "The Curious Explorer",
            description: "You love discovering new experiences and exploring different ideas."
        },
        {
            title: "The Natural Organizer",
            description: "You enjoy structure, planning and bringing ideas together."
        }
    ];

    const score = userAnswers.reduce((a, b) => a + b, 0);
    const result = results[score % results.length];

    container.innerHTML = `
        <h2>Your Result ✨</h2>
        <h3 class="result-title">${result.title}</h3>
        <p class="result-description">${result.description}</p>
        <button class="start-btn" onclick="startTest()">
            Try Again ↻
        </button>
    `;
    
    container.scrollIntoView({ behavior: "smooth" });
}
```
