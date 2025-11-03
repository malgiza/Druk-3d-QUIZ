const quizData = [
    {
        question: "Co to jest druk 3D?",
        answers: ["Technika rysowania na papierze", "Proces tworzenia obiektów z materiałów warstwa po warstwie", "Sposób drukowania zdjęć", "Maszyna do pisania"],
        correct: 1
    },
    {
        question: "Jaki jest najpopularniejszy materiał do druku 3D?",
        answers: ["PLA", "Metal", "Szkło", "Guma"],
        correct: 0
    },
    {
        question: "Co oznacza skrót FDM?",
        answers: ["Fused Deposition Modeling", "Fast Digital Manufacturing", "Film Data Method", "Fabrication Design Machine"],
        correct: 0
    },
    {
        question: "Która z poniższych metod druku 3D jest stosowana do metalu?",
        answers: ["SLA", "SLS", "FDM", "Inkjet"],
        correct: 1
    },
    {
        question: "Co jest głównym wyzwaniem druku 3D z dużymi elementami?",
        answers: ["Brak koloru", "Stabilność strukturalna i czas drukowania", "Zbyt wiele warstw", "Nie można użyć plastiku"],
        correct: 1
    },
    {
        question: "Jaka jest typowa grubość warstwy w druku 3D FDM?",
        answers: ["0.1-0.3 mm", "1-2 mm", "5 mm", "0.001 mm"],
        correct: 0
    },
    {
        question: "Co to jest support w druku 3D?",
        answers: ["Rodzaj filamentu", "Element wspierający drukowane modele zwisające", "Narzędzie do cięcia", "Oprogramowanie do druku"],
        correct: 1
    },
    {
        question: "Jakie pliki są najczęściej używane do druku 3D?",
        answers: [".txt", ".stl", ".jpg", ".pdf"],
        correct: 1
    },
    {
        question: "Który z filamentów jest biodegradowalny?",
        answers: ["PLA", "ABS", "PETG", "Nylon"],
        correct: 0
    },
    {
        question: "Co to jest SLA?",
        answers: ["Stereolithography", "Simple Layer Assembly", "Solid Laser Action", "Surface Layering Apparatus"],
        correct: 0
    },
    {
        question: "Jak nazywa się proces drukowania z proszku metalu?",
        answers: ["SLS", "FDM", "SLA", "DLP"],
        correct: 0
    },
    {
        question: "Jaki jest główny plus druku 3D?",
        answers: ["Niskie koszty masowej produkcji", "Szybkie prototypowanie i personalizacja", "Brak materiałów", "Łatwy recykling"],
        correct: 1
    },
    {
        question: "Czy druk 3D może być używany w medycynie?",
        answers: ["Tak, np. implanty i protezy", "Nie, to tylko dla przemysłu", "Tylko do drukowania etykiet", "Nie, jest za drogi"],
        correct: 0
    },
    {
        question: "Co ogranicza szybkość druku 3D?",
        answers: ["Rodzaj filamentów i wysokość warstwy", "Kolor filamentu", "Tylko prędkość wentylatora", "Nie ma ograniczeń"],
        correct: 0
    },
    {
        question: "Co to jest warstwa w druku 3D?",
        answers: ["Jednostka wysokości obiektu nakładana kolejno", "Kolor modelu", "Plik projektowy", "Rodzaj filamentu"],
        correct: 0
    },
    {
        question: "Jaka jest zaleta SLS nad FDM?",
        answers: ["Lepsza wytrzymałość i możliwość drukowania z metalu", "Szybszy druk kolorów", "Tańszy filament", "Nie wymaga komputera"],
        correct: 0
    },
    {
        question: "Do czego służy kalibracja drukarki 3D?",
        answers: ["Aby zapewnić dokładność wymiarów i jakości wydruku", "Aby zmienić kolor filamentu", "Do zwiększenia prędkości drukowania", "Do czyszczenia dyszy"],
        correct: 0
    },
    {
        question: "Co może powodować niedokładny wydruk?",
        answers: ["Nieprawidłowa temperatura, złe ustawienie platformy", "Zbyt dobry filament", "Za szybkie pisanie w komputerze", "Brak internetu"],
        correct: 0
    },
    {
        question: "Jaki jest typowy koszt drukarki FDM dla hobbysty?",
        answers: ["500-3000 zł", "50 000 zł", "100 zł", "10 zł"],
        correct: 0
    },
    {
        question: "Co to jest G-code w druku 3D?",
        answers: ["Kod sterujący ruchem drukarki 3D", "Rodzaj filamentu", "Oprogramowanie do projektowania", "Kalkulator warstw"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('next-btn');
const resultEl = document.getElementById('result');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restart-btn');

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.textContent = `${currentQuestion + 1}. ${q.question}`;
    answersEl.innerHTML = '';
    q.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.textContent = answer;
        btn.addEventListener('click', () => selectAnswer(index));
        answersEl.appendChild(btn);
    });
    nextBtn.disabled = true;
}

function selectAnswer(index) {
    const correctIndex = quizData[currentQuestion].correct;
    if(index === correctIndex) {
        score++;
    }
    Array.from(answersEl.children).forEach((btn, i) => {
        btn.disabled = true;
        if(i === correctIndex) {
            btn.style.backgroundColor = 'green';
            btn.style.color = 'white';
        } else if(i === index) {
            btn.style.backgroundColor = 'red';
            btn.style.color = 'white';
        }
    });
    nextBtn.disabled = false;
}

nextBtn.addEventListener('click', () => {
    currentQuestion++;
    if(currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizContainer = document.getElementById('quiz-container');
    quizContainer.classList.add('hidden');
    resultEl.classList.remove('hidden');
    scoreEl.textContent = score;
}

restartBtn.addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    resultEl.classList.add('hidden');
    document.getElementById('quiz-container').classList.remove('hidden');
    loadQuestion();
});

// Start quiz
loadQuestion();
