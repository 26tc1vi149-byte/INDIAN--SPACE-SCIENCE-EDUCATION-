// INDIAN SPACE SCIENCE EDUCATION

console.log(
    "Welcome to Indian Space Science Education Website!"
);

console.log(
    "Home Page Loaded Successfully."
);
// =========================
// SPACE SCIENCE QUIZ
// =========================

const quizQuestions = [
    {
        question: "Which organization is India's space agency?",
        options: ["NASA", "ISRO", "ESA", "JAXA"],
        answer: 1
    },
    {
        question: "Where is the headquarters of ISRO?",
        options: ["Mumbai", "New Delhi", "Bengaluru", "Chennai"],
        answer: 2
    },
    {
        question: "Which mission successfully landed near the Moon's south polar region?",
        options: ["Mangalyaan", "Chandrayaan-3", "Aditya-L1", "Gaganyaan"],
        answer: 1
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Jupiter", "Mars", "Saturn"],
        answer: 2
    },
    {
        question: "Which mission studies the Sun?",
        options: ["Aditya-L1", "Chandrayaan-2", "Mangalyaan", "Gaganyaan"],
        answer: 0
    }
];

const quizBox = document.getElementById("quiz-box");

if (quizBox) {

    let currentQuestion = 0;
    let score = 0;
    let selectedOption = null;
    let answered = false;

    const questionElement = document.getElementById("question");
    const optionsElement = document.getElementById("options");
    const feedbackElement = document.getElementById("feedback");
    const submitButton = document.getElementById("submit-btn");
    const nextButton = document.getElementById("next-btn");
    const resultElement = document.getElementById("result");
    const scoreElement = document.getElementById("score");
    const restartButton = document.getElementById("restart-btn");

    function showQuestion() {

        answered = false;
        selectedOption = null;

        const q = quizQuestions[currentQuestion];

        questionElement.textContent =
            `Question ${currentQuestion + 1}: ${q.question}`;

        optionsElement.innerHTML = "";
        feedbackElement.textContent = "";

        q.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.textContent = option;
            button.className = "quiz-option";

            button.addEventListener("click", function () {

                if (answered) return;

                selectedOption = index;

                document.querySelectorAll(".quiz-option")
                    .forEach(btn => btn.classList.remove("selected"));

                button.classList.add("selected");
            });

            optionsElement.appendChild(button);
        });

        submitButton.style.display = "inline-block";
        nextButton.style.display = "none";
    }

    submitButton.addEventListener("click", function () {

        if (selectedOption === null) {
            feedbackElement.textContent = "Please select an answer!";
            return;
        }

        answered = true;

        const correctAnswer = quizQuestions[currentQuestion].answer;

        if (selectedOption === correctAnswer) {

            score++;
            feedbackElement.textContent = "Correct Answer! Well Done!";
            feedbackElement.style.color = "#4ade80";

        } else {

            feedbackElement.textContent =
                "Wrong Answer! Correct answer: " +
                quizQuestions[currentQuestion].options[correctAnswer];

            feedbackElement.style.color = "#f87171";
        }

        submitButton.style.display = "none";
        nextButton.style.display = "inline-block";
    });

    nextButton.addEventListener("click", function () {

        currentQuestion++;

        if (currentQuestion < quizQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
    });

    function showResult() {

        quizBox.style.display = "none";
        resultElement.style.display = "block";

        scoreElement.textContent =
            "Your Score: " + score + " / " + quizQuestions.length;
    }

    restartButton.addEventListener("click", function () {

        currentQuestion = 0;
        score = 0;

        quizBox.style.display = "block";
        resultElement.style.display = "none";

        showQuestion();
    });

    showQuestion();
}
// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (name === "" || email === "" ||
            subject === "" || message === "") {

            formMessage.textContent =
                "Please fill in all the fields.";

            formMessage.style.color = "#ff6b6b";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color = "#ff6b6b";
            return;
        }

        formMessage.textContent =
            "Thank you! Your message has been submitted successfully.";

        formMessage.style.color = "#4ade80";

        contactForm.reset();

    });

}

// LOAD XML MISSION DATA

const xmlMissionData = document.getElementById("xmlMissionData");

if (xmlMissionData) {

    fetch("xml/missions.xml")
        .then(response => {
            if (!response.ok) {
                throw new Error("XML file could not be loaded");
            }
            return response.text();
        })
        .then(xmlText => {

            const parser = new DOMParser();
            const xmlDocument = parser.parseFromString(
                xmlText, "application/xml"
            );

            if (xmlDocument.querySelector("parsererror")) {
                throw new Error("Invalid XML format");
            }

            const missions = xmlDocument.getElementsByTagName("mission");

            xmlMissionData.innerHTML = "";

            Array.from(missions).forEach(mission => {

                const name = mission.querySelector("name").textContent;
                const year = mission.querySelector("year").textContent;
                const agency = mission.querySelector("agency").textContent;
                const purpose = mission.querySelector("purpose").textContent;

                const card = document.createElement("div");
                card.className = "xml-mission-card";

                const heading = document.createElement("h3");
                heading.textContent = name;

                const yearText = document.createElement("p");
                yearText.textContent = "Year: " + year;

                const agencyText = document.createElement("p");
                agencyText.textContent = "Agency: " + agency;

                const purposeText = document.createElement("p");
                purposeText.textContent = "Purpose: " + purpose;

                card.append(heading, yearText, agencyText, purposeText);
                xmlMissionData.appendChild(card);
            });

        })
        .catch(error => {
            xmlMissionData.textContent =
                "Unable to load XML data: " + error.message;
        });
}
.space-club-section {
  background-color: #0b162c; 
  color: #ffffff;
  font-family: Arial, sans-serif;
  padding: 40px 20px 20px;
}

.club-container {
  max-width: 500px;
  margin: 0 auto;
}

.club-container h2 {
  font-size: 24px;
  margin-bottom: 20px;
  font-weight: bold;
}

/*  (Your Name & Your Email) */
#spaceClubForm input {
  width: 100%;
  padding: 12px 15px;
  margin-bottom: 15px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  background-color: #ffffff;
  color: #333333;
  box-sizing: border-box;
}


.register-btn {
  background-color: #28a745;
  color: #ffffff;
  border: none;
  padding: 10px 22px;
  font-size: 16px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}

.register-btn:hover {
  background-color: #218838;
}


.error-msg {
  color: #ff4d4d;
  font-size: 14px;
  margin-top: 12px;
  min-height: 20px;
}


.site-footer {
  margin-top: 40px;
  padding-top: 15px;
  border-top: 1px solid #1e2d4a;
  text-align: center;
  color: #a0aec0;
  font-size: 14px;
}