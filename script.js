// ==========================================
// CAREERFIT
// Career-Specific Weighted Assessment
// ==========================================


// ==========================================
// QUESTION BANK
// ==========================================

const questionBank = {

    // ======================================
    // SOFTWARE DEVELOPER - 12 QUESTIONS
    // ======================================

    software: [

        {
            question: "Which data structure follows LIFO?",
            options: ["Stack", "Queue", "Array", "Tree"],
            answer: "Stack",
            skill: "DSA"
        },

        {
            question: "What is the average time complexity of binary search?",
            options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
            answer: "O(log n)",
            skill: "DSA"
        },

        {
            question: "Which keyword is used to create a class in Java?",
            options: ["class", "struct", "object", "define"],
            answer: "class",
            skill: "Programming"
        },

        {
            question: "Which data type stores true or false in Java?",
            options: ["int", "boolean", "String", "float"],
            answer: "boolean",
            skill: "Programming"
        },

        {
            question: "Which concept allows one class to acquire properties of another?",
            options: [
                "Inheritance",
                "Compilation",
                "Iteration",
                "Looping"
            ],
            answer: "Inheritance",
            skill: "OOP"
        },

        {
            question: "Which OOP concept hides implementation details?",
            options: [
                "Abstraction",
                "Inheritance",
                "Looping",
                "Compilation"
            ],
            answer: "Abstraction",
            skill: "OOP"
        },

        {
            question: "Which SQL command is used to retrieve data?",
            options: ["SELECT", "DELETE", "DROP", "REMOVE"],
            answer: "SELECT",
            skill: "SQL"
        },

        {
            question: "What is the purpose of a primary key?",
            options: [
                "Uniquely identify records",
                "Delete records",
                "Sort records",
                "Create passwords"
            ],
            answer: "Uniquely identify records",
            skill: "SQL"
        },

        {
            question: "What is an API mainly used for?",
            options: [
                "Allowing software systems to communicate",
                "Creating computer hardware",
                "Increasing internet speed",
                "Designing keyboards"
            ],
            answer: "Allowing software systems to communicate",
            skill: "Development"
        },

        {
            question: "What does Git mainly help developers with?",
            options: [
                "Version control",
                "Video editing",
                "Graphic design",
                "Database storage"
            ],
            answer: "Version control",
            skill: "Development"
        },

        {
            question: "What should you do first when solving a programming problem?",
            options: [
                "Understand the problem",
                "Start coding immediately",
                "Copy code",
                "Guess the answer"
            ],
            answer: "Understand the problem",
            skill: "Problem Solving"
        },

        {
            question: "What should you do when your program gives an unexpected result?",
            options: [
                "Debug it",
                "Delete it",
                "Ignore it",
                "Restart the computer"
            ],
            answer: "Debug it",
            skill: "Problem Solving"
        }
    ],


    // ======================================
    // DATA ANALYST - 12 QUESTIONS
    // ======================================

    data: [

        {
            question: "Which SQL command is used to retrieve data?",
            options: ["SELECT", "INSERT", "DELETE", "DROP"],
            answer: "SELECT",
            skill: "SQL"
        },

        {
            question: "Which SQL clause is used to filter rows?",
            options: ["WHERE", "ORDER BY", "GROUP BY", "SELECT"],
            answer: "WHERE",
            skill: "SQL"
        },

        {
            question: "Which data structure stores key-value pairs in Python?",
            options: ["Dictionary", "List", "Tuple", "Set"],
            answer: "Dictionary",
            skill: "Python"
        },

        {
            question: "Which Python library is commonly used for data analysis?",
            options: ["Pandas", "Django", "Flask", "Tkinter"],
            answer: "Pandas",
            skill: "Python"
        },

        {
            question: "What is the mean of 2, 4 and 6?",
            options: ["4", "3", "6", "12"],
            answer: "4",
            skill: "Statistics"
        },

        {
            question: "Which measure represents the middle value of ordered data?",
            options: ["Median", "Mean", "Range", "Variance"],
            answer: "Median",
            skill: "Statistics"
        },

        {
            question: "What does standard deviation measure?",
            options: [
                "Spread of data",
                "Number of rows",
                "Maximum value",
                "Database size"
            ],
            answer: "Spread of data",
            skill: "Statistics"
        },

        {
            question: "Which chart is generally useful for showing trends over time?",
            options: [
                "Line chart",
                "Pie chart",
                "Table only",
                "Text box"
            ],
            answer: "Line chart",
            skill: "Data Interpretation"
        },

        {
            question: "What should you do before analyzing a dataset?",
            options: [
                "Check and clean the data",
                "Delete random rows",
                "Immediately make a chart",
                "Ignore missing values"
            ],
            answer: "Check and clean the data",
            skill: "Data Interpretation"
        },

        {
            question: "A company sold 100 units in January and 150 in February. What was the percentage increase?",
            options: ["50%", "25%", "10%", "150%"],
            answer: "50%",
            skill: "Data Interpretation"
        },

        {
            question: "What should you do first when analyzing a business problem?",
            options: [
                "Understand the problem",
                "Immediately create a graph",
                "Delete the dataset",
                "Guess the result"
            ],
            answer: "Understand the problem",
            skill: "Problem Solving"
        },

        {
            question: "If two datasets give different results, what should you do?",
            options: [
                "Investigate the data and calculations",
                "Choose the result you like",
                "Delete both datasets",
                "Ignore the difference"
            ],
            answer: "Investigate the data and calculations",
            skill: "Problem Solving"
        }
    ],


    // ======================================
    // WEB DEVELOPER - 12 QUESTIONS
    // ======================================

    web: [

        {
            question: "What does HTML stand for?",
            options: [
                "HyperText Markup Language",
                "HighText Machine Language",
                "Hyper Transfer Main Language",
                "Home Tool Markup Language"
            ],
            answer: "HyperText Markup Language",
            skill: "HTML"
        },

        {
            question: "Which HTML tag creates the largest heading?",
            options: [
                "<h1>",
                "<h6>",
                "<head>",
                "<heading>"
            ],
            answer: "<h1>",
            skill: "HTML"
        },

        {
            question: "What is CSS mainly used for?",
            options: [
                "Styling web pages",
                "Creating databases",
                "Writing server hardware",
                "Managing files"
            ],
            answer: "Styling web pages",
            skill: "CSS"
        },

        {
            question: "Which CSS property changes text color?",
            options: [
                "color",
                "font-color",
                "text-color",
                "background"
            ],
            answer: "color",
            skill: "CSS"
        },

        {
            question: "Which keyword can declare a variable in JavaScript?",
            options: [
                "let",
                "variable",
                "integer",
                "define"
            ],
            answer: "let",
            skill: "JavaScript"
        },

        {
            question: "Which symbol is commonly used for strict equality in JavaScript?",
            options: [
                "===",
                "=",
                "!=",
                "=>"
            ],
            answer: "===",
            skill: "JavaScript"
        },

        {
            question: "Which method displays a message in the browser console?",
            options: [
                "console.log()",
                "print()",
                "display()",
                "message()"
            ],
            answer: "console.log()",
            skill: "JavaScript"
        },

        {
            question: "What is an API mainly used for?",
            options: [
                "Allowing applications to communicate",
                "Increasing monitor size",
                "Creating computer chips",
                "Changing keyboard settings"
            ],
            answer: "Allowing applications to communicate",
            skill: "APIs"
        },

        {
            question: "Which format is commonly used for API data?",
            options: [
                "JSON",
                "JPG",
                "MP3",
                "EXE"
            ],
            answer: "JSON",
            skill: "APIs"
        },

        {
            question: "What does responsive web design mean?",
            options: [
                "A website adapts to different screen sizes",
                "A website loads only on computers",
                "A website has no CSS",
                "A website works without HTML"
            ],
            answer: "A website adapts to different screen sizes",
            skill: "Web Development"
        },

        {
            question: "What should you do first when a webpage is not working?",
            options: [
                "Check the error and inspect the code",
                "Delete the project",
                "Restart the internet",
                "Ignore it"
            ],
            answer: "Check the error and inspect the code",
            skill: "Problem Solving"
        },

        {
            question: "What is debugging?",
            options: [
                "Finding and fixing errors",
                "Designing a logo",
                "Uploading images",
                "Creating a database"
            ],
            answer: "Finding and fixing errors",
            skill: "Problem Solving"
        }
    ]
};


// ==========================================
// CAREER WEIGHTS
// ==========================================

const careerWeights = {

    software: {

        name: "Software Developer",

        weights: {
            "Programming": 20,
            "DSA": 25,
            "OOP": 15,
            "SQL": 15,
            "Development": 20,
            "Problem Solving": 5
        }
    },


    data: {

        name: "Data Analyst",

        weights: {
            "SQL": 25,
            "Python": 20,
            "Statistics": 20,
            "Data Interpretation": 25,
            "Problem Solving": 10
        }
    },


    web: {

        name: "Web Developer",

        weights: {
            "HTML": 15,
            "CSS": 15,
            "JavaScript": 25,
            "APIs": 15,
            "Web Development": 20,
            "Problem Solving": 10
        }
    }
};


// ==========================================
// VARIABLES
// ==========================================

let currentQuestion = 0;
let studentName = "";
let selectedCareer = "";
let questions = [];
let skillScores = {};
let skillTotals = {};


// ==========================================
// OPEN PROFILE
// ==========================================

function startAssessment() {

    document.getElementById("home")
        .classList.add("hidden");

    document.getElementById("profile")
        .classList.remove("hidden");
}


// ==========================================
// START TEST
// ==========================================

function startTest() {

    studentName =
        document.getElementById("name")
            .value
            .trim();

    selectedCareer =
        document.getElementById("career")
            .value;


    if (studentName === "") {

        alert("Please enter your name.");
        return;
    }


    if (selectedCareer === "") {

        alert("Please select your career goal.");
        return;
    }


    questions =
        questionBank[selectedCareer];


    if (!questions || questions.length === 0) {

        alert("Questions for this career are not available.");
        return;
    }


    currentQuestion = 0;

    skillScores = {};

    skillTotals = {};


    // Count questions for every skill

    for (let q of questions) {

        if (!skillTotals[q.skill]) {

            skillTotals[q.skill] = 0;

        }

        skillTotals[q.skill]++;
    }


    document.getElementById("profile")
        .classList.add("hidden");

    document.getElementById("assessment")
        .classList.remove("hidden");


    showQuestion();
}


// ==========================================
// SHOW QUESTION
// ==========================================

function showQuestion() {

    let q = questions[currentQuestion];


    document.getElementById("questionNumber")
        .innerText =
        "Question " +
        (currentQuestion + 1) +
        " / " +
        questions.length;


    document.getElementById("questionText")
        .innerText =
        q.question;


    // IMPORTANT:
    // We are NOT using innerHTML to create
    // the answer buttons.
    //
    // This prevents things like <h1>
    // from being interpreted as HTML.

    let optionsContainer =
        document.getElementById("options");


    optionsContainer.innerHTML = "";


    q.options.forEach(function(option, index) {

        let button =
            document.createElement("button");


        button.className = "option";


        // textContent makes <h1> appear
        // as normal text.

        button.textContent = option;


        // When clicked, send option number

        button.onclick = function() {

            checkAnswer(index);

        };


        optionsContainer.appendChild(button);

    });
}


// ==========================================
// CHECK ANSWER
// ==========================================

function checkAnswer(selectedIndex) {

    let q = questions[currentQuestion];


    let selectedAnswer =
        q.options[selectedIndex];


    let buttons =
        document.querySelectorAll(".option");


    // Prevent multiple clicks

    buttons.forEach(function(button) {

        button.disabled = true;

    });


    // Create skill counter

    if (!skillScores[q.skill]) {

        skillScores[q.skill] = 0;

    }


    // Check answer

    if (selectedAnswer === q.answer) {

        buttons[selectedIndex]
            .style.backgroundColor = "#16a34a";


        skillScores[q.skill]++;

    }

    else {

        // Selected wrong answer

        buttons[selectedIndex]
            .style.backgroundColor = "#dc2626";


        // Find and show correct answer

        q.options.forEach(function(option, index) {

            if (option === q.answer) {

                buttons[index]
                    .style.backgroundColor = "#16a34a";

            }

        });

    }


    // Move to next question

    setTimeout(function() {

        currentQuestion++;


        if (currentQuestion < questions.length) {

            showQuestion();

        }

        else {

            showResult();

        }

    }, 700);
}


// ==========================================
// SHOW RESULT
// ==========================================

function showResult() {

    document.getElementById("assessment")
        .classList.add("hidden");


    document.getElementById("result")
        .classList.remove("hidden");


    let weights =
        careerWeights[selectedCareer].weights;


    let finalScore = 0;


    let strengths = [];

    let gaps = [];

    let skillDetails = [];


    // ======================================
    // CALCULATE EACH SKILL
    // ======================================

    for (let skill in weights) {

        let total =
            skillTotals[skill] || 0;


        let correct =
            skillScores[skill] || 0;


        let percentage = 0;


        if (total > 0) {

            percentage =
                (correct / total) * 100;

        }


        // Weighted contribution

        let weightedScore =
            (percentage * weights[skill]) / 100;


        finalScore += weightedScore;


        skillDetails.push({

            skill: skill,

            percentage: percentage,

            weight: weights[skill],

            weightedScore: weightedScore

        });


        // Strength

        if (percentage >= 75) {

            strengths.push(
                skill +
                " (" +
                percentage.toFixed(1) +
                "%)"
            );

        }


        // Gap

        else if (percentage < 60) {

            gaps.push(
                skill +
                " (" +
                percentage.toFixed(1) +
                "%)"
            );

        }

    }


    // ======================================
    // FINAL SCORE
    // ======================================

    finalScore =
        Number(finalScore.toFixed(1));


    document.getElementById("score")
        .innerText =
        finalScore + "/100";


    document.getElementById("careerResult")
        .innerText =
        "Career goal: " +
        careerWeights[selectedCareer].name;


    // ======================================
    // STATUS
    // ======================================

    let status;


    if (finalScore >= 80) {

        status =
            studentName +
            ", you are highly prepared for this career path.";

    }

    else if (finalScore >= 65) {

        status =
            studentName +
            ", you have a good foundation but still have important areas to improve.";

    }

    else if (finalScore >= 50) {

        status =
            studentName +
            ", you have some relevant skills, but significant improvement is required.";

    }

    else {

        status =
            studentName +
            ", your current assessment shows significant gaps for this career path.";

    }


    document.getElementById("status")
        .innerText = status;


    // ======================================
    // STRENGTHS
    // ======================================

    if (strengths.length === 0) {

        document.getElementById("strengths")
            .innerText =
            "No skill is currently strong enough to be classified as a strength.";

    }

    else {

        document.getElementById("strengths")
            .innerText =
            strengths.join(" • ");

    }


    // ======================================
    // GAPS
    // ======================================

    if (gaps.length === 0) {

        document.getElementById("gaps")
            .innerText =
            "No major skill gaps identified.";

    }

    else {

        document.getElementById("gaps")
            .innerText =
            gaps.join(" • ");

    }


    // ======================================
    // FIND HIGHEST PRIORITY GAP
    // ======================================

    let prioritySkill = null;

    let priorityValue = -1;


    for (let item of skillDetails) {

        if (item.percentage < 60) {

            // Career importance × weakness

            let priority =
                item.weight *
                (100 - item.percentage);


            if (priority > priorityValue) {

                priorityValue = priority;

                prioritySkill = item.skill;

            }

        }

    }


    // ======================================
    // RECOMMENDATION
    // ======================================

    if (prioritySkill) {

        let priorityPercentage = 0;


        for (let item of skillDetails) {

            if (item.skill === prioritySkill) {

                priorityPercentage =
                    item.percentage;

                break;

            }

        }


        document.getElementById("recommendation")
            .innerText =

            "Your highest priority should be " +
            prioritySkill +
            ". You scored " +
            priorityPercentage.toFixed(1) +
            "% in this area, and it has significant importance for your selected career.";

    }

    else {

        document.getElementById("recommendation")
            .innerText =

            "No critical priority area was identified. Continue strengthening your existing skills.";

    }


    // ======================================
    // WHAT TO STUDY
    // ======================================

    let studyAreas = [];


    for (let item of skillDetails) {

        if (item.percentage < 60) {

            studyAreas.push(item.skill);

        }

    }


    if (studyAreas.length > 0) {

        document.getElementById("study")
            .innerText =

            "Focus your learning on: " +
            studyAreas.join(", ") +
            ". Skills already above 75% should be maintained rather than treated as your main priority.";

    }

    else {

        document.getElementById("study")
            .innerText =

            "No major study gap was detected. Continue practicing and building real-world projects.";

    }

}