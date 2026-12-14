let score: number = 0;
let currentQuestion: Question;
let currentQuestionOrdinal: number = 0;
let currentSplashText: string = "";

const MAIN_MENU = document.getElementById("main-menu") as HTMLDivElement;
const MAIN_MENU_CONTAINER = document.getElementById("main-menu-container") as HTMLDivElement;
const NOTE = document.getElementById("note") as HTMLHeadingElement;
const MAIN_MENU_TITLE = document.getElementById("main-menu-title") as HTMLHeadingElement;
const MAIN_MENU_SUBTITLE = document.getElementById("main-menu-subtitle") as HTMLHeadingElement;
const START_BUTTON = document.getElementById("start-button") as HTMLButtonElement;
const COLORSCHEME_BUTTON = document.getElementById("colorscheme-button") as HTMLButtonElement;
const CHANGELOG_BUTTON = document.getElementById("changelog-button") as HTMLButtonElement;

const COLORSCHEME_SETTINGS = document.getElementById("colorscheme-settings") as HTMLDivElement;
const SET_TRICOLOR_BUTTON = document.getElementById("set-tricolor-button") as HTMLButtonElement;
const SET_TRIUMVIRATE_BUTTON = document.getElementById("set-triumvirate-button") as HTMLButtonElement;
const SET_LIGHT_BUTTON = document.getElementById("set-light-button") as HTMLButtonElement;
const SET_DARK_BUTTON = document.getElementById("set-dark-button") as HTMLButtonElement;
const SET_BLUD_BUTTON = document.getElementById("set-blud-button") as HTMLButtonElement;
const SET_BREVIPARTYON_BUTTON = document.getElementById("set-brevipartyon-button") as HTMLButtonElement;
const SET_FOLLICUPARTYON_BUTTON = document.getElementById("set-follicupartyon-button") as HTMLButtonElement;
const SET_MODERNITA_BUTTON = document.getElementById("set-modernita-button") as HTMLButtonElement;
const SET_ARCHEITA_BUTTON = document.getElementById("set-archeita-button") as HTMLButtonElement;
const SET_TEATRIA_BUTTON = document.getElementById("set-teatria-button") as HTMLButtonElement;
const COLORSCHEME_TITLES = document.querySelectorAll(".colorscheme-titles");
const COLORSCHEME_TO_MAIN_MENU_BUTTON = document.getElementById("colorscheme-to-main-menu-button") as HTMLButtonElement;
const TRICOLOR_TITLE = document.getElementById("tricolor-title") as HTMLHeadingElement;
const TRIUMVIRATE_TITLE = document.getElementById("triumvirate-title") as HTMLHeadingElement;
const LIGHT_TITLE = document.getElementById("light-title") as HTMLHeadingElement;
const DARK_TITLE = document.getElementById("dark-title") as HTMLHeadingElement;
const BLUD_TITLE = document.getElementById("blud-title") as HTMLHeadingElement;
const BREVIPARTYON_TITLE = document.getElementById("brevipartyon-title") as HTMLHeadingElement;
const FOLLICUPARTYON_TITLE = document.getElementById("follicupartyon-title") as HTMLHeadingElement;
const MODERNITA_TITLE = document.getElementById("modernita-title") as HTMLHeadingElement;
const ARCHEITA_TITLE = document.getElementById("archeita-title") as HTMLHeadingElement;
const TEATRIA_TITLE = document.getElementById("teatria-title") as HTMLHeadingElement;

const CHANGELOG = document.getElementById("changelog") as HTMLDivElement;
const UPDATELOG_TEXT = document.getElementById("updatelog-text") as HTMLParagraphElement;
const CHANGELOG_TO_MAIN_MENU_BUTTON = document.getElementById("changelog-to-main-menu-button") as HTMLButtonElement;

const GAME_MENU = document.getElementById("game-menu") as HTMLDivElement;
const HEADER = document.getElementById("header") as HTMLDivElement;
const QUESTION_TEXT = document.getElementById("question-text") as HTMLHeadingElement;
const COPYRIGHT = document.getElementById("copyright") as HTMLParagraphElement;
const MAIN = document.getElementById("main") as HTMLDivElement;
const QUESTION_IMAGE = document.getElementById("question-image") as HTMLImageElement;
const FOOTER = document.getElementById("footer") as HTMLDivElement;
const QUESTION_INPUT = document.getElementById("question-input") as HTMLInputElement;
const SUBMIT_BUTTON = document.getElementById("submit-button") as HTMLButtonElement;

const END_RESULTS = document.getElementById("end-results") as HTMLDivElement;
const END_TITLE = document.getElementById("end-title") as HTMLHeadingElement;
const END_SUBTITLE = document.getElementById("end-subtitle") as HTMLHeadingElement;
const END_LETITLE = document.getElementById("end-letitle") as HTMLHeadingElement;
const SCORE = document.getElementById("score") as HTMLHeadingElement;
const SCORE_ACQUIRED = document.getElementById("score-acquired") as HTMLSpanElement;
const SCORE_MAXIMUM = document.getElementById("score-maximum") as HTMLSpanElement;
const PERCENTAGE = document.getElementById("percentage") as HTMLSpanElement;
const PERCENT = document.getElementById("percent") as HTMLHeadingElement;

console.log(MAIN_MENU);

START_BUTTON.addEventListener("click", startGame);
COLORSCHEME_BUTTON.addEventListener("click", displayColorSchemeSettings);
CHANGELOG_BUTTON.addEventListener("click", displayChangelog);

COLORSCHEME_TO_MAIN_MENU_BUTTON.addEventListener("click", backToMainMenu);
CHANGELOG_TO_MAIN_MENU_BUTTON.addEventListener("click", backToMainMenu);

SET_TRICOLOR_BUTTON.addEventListener("click", () => setColorScheme("tricolor"));
SET_TRIUMVIRATE_BUTTON.addEventListener("click", () => setColorScheme("triumvirate"));
SET_LIGHT_BUTTON.addEventListener("click", () => setColorScheme("light"));
SET_DARK_BUTTON.addEventListener("click", () => setColorScheme("dark"));
SET_BLUD_BUTTON.addEventListener("click", () => setColorScheme("blud"));
SET_BREVIPARTYON_BUTTON.addEventListener("click", () => setColorScheme("brevipartyon"));
SET_FOLLICUPARTYON_BUTTON.addEventListener("click", () => setColorScheme("follicupartyon"));
SET_MODERNITA_BUTTON.addEventListener("click", () => setColorScheme("modernita"));
SET_ARCHEITA_BUTTON.addEventListener("click", () => setColorScheme("archeita"));
SET_TEATRIA_BUTTON.addEventListener("click", () => setColorScheme("teatria"));

SUBMIT_BUTTON.addEventListener("click", submitAnswer);

function startGame(): void {
    MAIN_MENU.style.display = "none";
    GAME_MENU.style.display = "flex";
    displayQuestion(pickRandomStreetThatIsYetToBeIterated());
}

function displayColorSchemeSettings(): void {
    MAIN_MENU.style.display = "none";
    COLORSCHEME_SETTINGS.style.display = "flex";
}

function displayChangelog(): void {
    MAIN_MENU.style.display = "none";
    CHANGELOG.style.display = "flex";
}

function backToMainMenu(): void {
    CHANGELOG.style.display = "none";
    COLORSCHEME_SETTINGS.style.display = "none";
    MAIN_MENU.style.display = "flex";
}

function pickRandomStreetThatIsYetToBeIterated(): Question {
    if (TO_BE_ITERATED.length <= 0){
        finishQuiz();
    }
    let roll: number = Math.floor(Math.random() * TO_BE_ITERATED.length);
    currentQuestion = TO_BE_ITERATED[roll];
    currentQuestionOrdinal += 1;
    TO_BE_ITERATED.splice(roll, 1);
    return currentQuestion;
}

function displayQuestion(question: Question): void {
    if (question && QUESTION_TEXT && QUESTION_IMAGE && SUBMIT_BUTTON){
        QUESTION_TEXT.textContent = currentQuestionOrdinal + ". " + question.text;
        if (!question.imagePath){
            QUESTION_TEXT.textContent = "ERROR: Could not load the image. The current question's imagepath is probably null or undefined.";
        } else {
            QUESTION_IMAGE.src = question.imagePath;
        }
    }
}

function submitAnswer(): void {
    if (currentQuestion.answers.includes(QUESTION_INPUT.value.toLowerCase())){
        SUBMIT_BUTTON.style.background = "green";
        score += 1;
        console.log("Good job! Correct answer! Score plus one! Current score: " + score);
        ITERATED.push(currentQuestion);
        displayQuestion(pickRandomStreetThatIsYetToBeIterated());
    }
    else {
        SUBMIT_BUTTON.style.background = "red";
        console.log("Wrong! Incorrect answer! No new score added! Current score: " + score);
        ITERATED.push(currentQuestion);
        displayQuestion(pickRandomStreetThatIsYetToBeIterated());
    }
}

function finishQuiz(): void {
    GAME_MENU.style.display = "none";
    END_RESULTS.style.display = "flex";
    SCORE_ACQUIRED.textContent = score.toString();
    SCORE_MAXIMUM.textContent = maxScore.toString();
    PERCENTAGE.textContent = ((score / maxScore) * 100).toString();
}

const PRELOADED_IMAGES: HTMLImageElement[] = [];

function preloadImages(): void {
    let i = 0;
    TO_BE_ITERATED.forEach(q => {
        if (q.imagePath){
            i++
            const img = new Image();
            img.src = q.imagePath;
            PRELOADED_IMAGES.push(img);
            console.log(i + ". Loading image: " + img.src)
        }
    })
}

function setColorScheme(colorScheme: string): void {
    if (colorScheme == "tricolor"){
        MAIN_MENU.style.backgroundColor = "white";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "white";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "red";
        COLORSCHEME_BUTTON.style.backgroundColor = "limegreen";
        CHANGELOG_BUTTON.style.backgroundColor = "blue";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "red";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "limegreen";
        FOOTER.style.backgroundColor = "blue";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "triumvirate"){
        MAIN_MENU.style.backgroundColor = "antiquewhite";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "antiquewhite";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "antiquewhite";
        COLORSCHEME_BUTTON.style.backgroundColor = "bisque";
        CHANGELOG_BUTTON.style.backgroundColor = "wheat";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "antiquewhite";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "bisque";
        FOOTER.style.backgroundColor = "wheat";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "light"){
        MAIN_MENU.style.backgroundColor = "white";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "white";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "whitesmoke";
        COLORSCHEME_BUTTON.style.backgroundColor = "whitesmoke";
        CHANGELOG_BUTTON.style.backgroundColor = "whitesmoke";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "whitesmoke";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "white";
        FOOTER.style.backgroundColor = "whitesmoke";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "dark"){
        MAIN_MENU.style.backgroundColor = "black";
        MAIN_MENU_CONTAINER.style.backgroundColor = "black";
        MAIN_MENU_TITLE.style.color = "white";
        MAIN_MENU_SUBTITLE.style.color = "white";
        COLORSCHEME_SETTINGS.style.backgroundColor = "black";
        CHANGELOG.style.backgroundColor = "black";
        START_BUTTON.style.backgroundColor = "dimgray";
        COLORSCHEME_BUTTON.style.backgroundColor = "dimgray";
        CHANGELOG_BUTTON.style.backgroundColor = "dimgray";
        TRICOLOR_TITLE.style.color = "white";
        TRIUMVIRATE_TITLE.style.color = "white";
        LIGHT_TITLE.style.color = "white";
        DARK_TITLE.style.color = "white";
        BLUD_TITLE.style.color = "white";
        HEADER.style.backgroundColor = "black";
        QUESTION_TEXT.style.color = "white";
        COPYRIGHT.style.color = "white";
        MAIN.style.backgroundColor = "dimgray";
        FOOTER.style.backgroundColor = "gray";
        END_RESULTS.style.backgroundColor = "black";
        END_TITLE.style.color = "white";
        END_SUBTITLE.style.color = "white";
        END_LETITLE.style.color = "white"; 
        SCORE.style.color = "white";
        PERCENT.style.color = "white";
    }
    else if (colorScheme == "blud"){
        MAIN_MENU.style.backgroundColor = "cornflowerblue";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "cornflowerblue";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "cornflowerblue";
        COLORSCHEME_BUTTON.style.backgroundColor = "dodgerblue";
        CHANGELOG_BUTTON.style.backgroundColor = "royalblue";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "cornflowerblue";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "dodgerblue";
        FOOTER.style.backgroundColor = "royalblue";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "brevipartyon"){
        MAIN_MENU.style.backgroundColor = "hotpink";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "hotpink";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "hotpink";
        COLORSCHEME_BUTTON.style.backgroundColor = "lime";
        CHANGELOG_BUTTON.style.backgroundColor = "gold";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "hotpink";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "lime";
        FOOTER.style.backgroundColor = "gold";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "follicupartyon"){
        MAIN_MENU.style.backgroundColor = "gold";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "gold";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "gold";
        COLORSCHEME_BUTTON.style.backgroundColor = "goldenrod";
        CHANGELOG_BUTTON.style.backgroundColor = "limegreen";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "gold";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "goldenrod";
        FOOTER.style.backgroundColor = "limegreen";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "modernita"){
        MAIN_MENU.style.backgroundColor = "crimson";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "crimson";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "crimson";
        COLORSCHEME_BUTTON.style.backgroundColor = "lime";
        CHANGELOG_BUTTON.style.backgroundColor = "cyan";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "crimson";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "lime";
        FOOTER.style.backgroundColor = "cyan";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "archeita"){
        MAIN_MENU.style.backgroundColor = "darkred";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "darkred";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "darkred";
        COLORSCHEME_BUTTON.style.backgroundColor = "green";
        CHANGELOG_BUTTON.style.backgroundColor = "darkblue";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "darkred";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "green";
        FOOTER.style.backgroundColor = "darkblue";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else if (colorScheme == "teatria"){
        MAIN_MENU.style.backgroundColor = "firebrick";
        MAIN_MENU_CONTAINER.style.backgroundColor = "white";
        MAIN_MENU_TITLE.style.color = "black";
        MAIN_MENU_SUBTITLE.style.color = "black";
        COLORSCHEME_SETTINGS.style.backgroundColor = "firebrick";
        CHANGELOG.style.backgroundColor = "white";
        START_BUTTON.style.backgroundColor = "firebrick";
        COLORSCHEME_BUTTON.style.backgroundColor = "forestgreen";
        CHANGELOG_BUTTON.style.backgroundColor = "dodgerblue";
        TRICOLOR_TITLE.style.color = "black";
        TRIUMVIRATE_TITLE.style.color = "black";
        LIGHT_TITLE.style.color = "black";
        DARK_TITLE.style.color = "black";
        BLUD_TITLE.style.color = "black";
        HEADER.style.backgroundColor = "firebrick";
        QUESTION_TEXT.style.color = "black";
        COPYRIGHT.style.color = "black";
        MAIN.style.backgroundColor = "forestgreen";
        FOOTER.style.backgroundColor = "dodgerblue";
        END_RESULTS.style.backgroundColor = "white";
        END_TITLE.style.color = "black";
        END_SUBTITLE.style.color = "black";
        END_LETITLE.style.color = "black";
        SCORE.style.color = "black";
        PERCENT.style.color = "black";
    }
    else {
        console.log("ERROR: String argument in setColorScheme(string) method not valid.")
    }
}

//-----------------------------------------------------------------------------------

class Question{
    text!: string;
    imagePath!: string;
    answers!: Array<string>;
    result!: boolean;
    constructor(text: string, imagePath: string, answers: Array<string>){
        this.text = text;
        this.imagePath = imagePath;
        this.answers = answers;
    }
    setResult(value: boolean){
        if (value){this.result = true;}
        else {this.result = false;}
    }
}

const TO_BE_ITERATED: Array<Question> = [];

const MASARYKOVA_TRIDA = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/masarykova_trida.png", [
        "masarykova třída", "masarykova trida",
        "masarykova třida", "masarykova trída",
        "masarykova tř.", "masarykova tř",
        "masarykova tr.", "masarykova tr"
    ]
);
TO_BE_ITERATED.push(MASARYKOVA_TRIDA);

const SEDMNACTEHO_LISTOPADU_ORLOVA = new Question("Co je tohle za ulici v Orlové?",
    "images/17_listopadu_orlova.png", [
        "17.listopadu", "17. listopadu", 
        "sedmnacteho listopadu", "sedmnáctého listopadu",
        "sedmnactého listopadu", "sedmnácteho listopadu"
    ]
);
TO_BE_ITERATED.push(SEDMNACTEHO_LISTOPADU_ORLOVA);

const KPT_JAROSE = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/kpt_jarose.png", [
        "kpt. jaroše", "kpt jaroše", "kpt. jarose", "kpt jarose",
        "kapitána jaroše", "kapitana jaroše",
        "kapitána jarose", "kapitana jarose"
    ]
);
TO_BE_ITERATED.push(KPT_JAROSE);

const OSVOBOZENI = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/osvobozeni.png", [
        "osvobození", "osvobozeni"
    ]
);
TO_BE_ITERATED.push(OSVOBOZENI);

const NA_STUCHLIKOVCI = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/na_stuchlikovci.png", [
        "na stuchlíkovci", "na stuchlikovci"
    ]
);
TO_BE_ITERATED.push(NA_STUCHLIKOVCI);

const NA_VYHLIDCE = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/na_vyhlidce.png", [
        "na vyhlídce", "na vyhlidce"
    ]
);
TO_BE_ITERATED.push(NA_VYHLIDCE);

const LESNI = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/lesni.png", [
        "lesní", "lesni"
    ]
);
TO_BE_ITERATED.push(LESNI);

const KVETINOVA = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/kvetinova.png", [
        "květinová", "květinova", "kvetinova", "kvetinová"
    ]
);
TO_BE_ITERATED.push(KVETINOVA);

const OKRUZNI = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/okruzni.png", [
        "okružní", "okruzni", "okružni", "okruzní"
    ]
);
TO_BE_ITERATED.push(OKRUZNI);

const ENERGETIKU = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/energetiku.png", [
        "energetiků", "energetiku"
    ]
);
TO_BE_ITERATED.push(ENERGETIKU);

const SKOLNI = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/skolni.png", [
        "školní", "skolni", "školni", "skolní"
    ]
);
TO_BE_ITERATED.push(SKOLNI);

const U_MORAVY = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/u_moravy.png", [
        "u moravy"
    ]
);
TO_BE_ITERATED.push(U_MORAVY);

const POLNI = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/polni.png", [
        "polní", "polni"
    ]
);
TO_BE_ITERATED.push(POLNI);

const RYDULTOWSKA = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/rydultowska.png", [
        "rydultowská", "rydultowska"
    ]
);
TO_BE_ITERATED.push(RYDULTOWSKA);

const SLEZSKA = new Question("Co je tohle za ulici v Porembě a Městě?",
    "images/slezska.png", [
        "slezská", "slezska"
    ]
);
TO_BE_ITERATED.push(SLEZSKA);

const ZATISI = new Question("Co je tohle za ulici v Orlové-Lutyni a Porubě?",
    "images/zatisi.png", [
        "zátiší", "zátiši", "zátisí", "zátisi",
        "zatiši", "zatisí", "zatiší"
    ]
);
TO_BE_ITERATED.push(ZATISI);

const K_VENUSI = new Question("Co je tohle za ulici v Orlové-Lutyni?",
    "images/k_venusi.png", [
        "k venuši", "k venusi"
    ]
);
TO_BE_ITERATED.push(K_VENUSI);

const ODLEHLA = new Question("Co je tohle za ulici v Horní Lutyni?",
    "images/odlehla.png", [
        "odlehlá", "odlehla"
    ]
);
TO_BE_ITERATED.push(ODLEHLA);

const U_KAPLICKY = new Question("Co je tohle za ulici v Horní Lutyni?",
    "images/u_kaplicky.png", [
        "u kapličky", "u kaplicky"
    ]
);
TO_BE_ITERATED.push(U_KAPLICKY);

const NA_OLMOVCI = new Question("Co je tohle za ulici v Horní Lutyni??",
    "images/na_olmovci.png", [
        "na olmovci"
    ]
);
TO_BE_ITERATED.push(NA_OLMOVCI);

const F_S_TUMY = new Question("Co je tohle za ulici v Horní Lutyni na 5. etapě?",
    "images/f_s_tumy.png", [
        "f. s. tůmy", "f.s. tůmy", "f s tůmy", "fs tůmy", 
        "f. s. tumy", "f.s. tumy", "f s tumy", "fs tumy",
        "františka sokola tůmy", "františka sokola-tůmy",
        "franty sokola tůmy", "franty sokola-tůmy",
        "františka sokola tumy", "františka sokola-tumy",
        "franty sokola tumy", "franty sokola-tumy",
        "frantiska sokola tůmy", "frantiska sokola-tůmy"
    ]
);
TO_BE_ITERATED.push(F_S_TUMY);

const NADRAZNI_ORLOVA = new Question("Co je tohle za ulici v Orlové-Porubě a starém městě?",
    "images/nadrazni_orlova.png", [
        "nádražní", "nádražni", "nádrazni", "nadrazni",
        "nadražní", "nadražni", "nadrazní"
    ]
);
TO_BE_ITERATED.push(NADRAZNI_ORLOVA);

const TESINSKA_ORLOVA = new Question("Co je tohle za ulici v Orlové-Porubě?",
    "images/tesinska_orlova.png", [
        "těšínská", "těšínska", "těšinska", "těsinska", "tesinska",
        "těsinska", "tešinska", "tesínska", "tesinská", "těsinská",
        "tešínska", "těšinska"
    ]
);
TO_BE_ITERATED.push(TESINSKA_ORLOVA);

const NADRAZNI_OSTRAVA = new Question("Co je tohle za ulici v Ostravě?",
    "images/nadrazni_ostrava.png", [
        "nádražní", "nádražni", "nádrazni", "nadrazni",
        "nadražní", "nadražni", "nadrazní"
    ]
);
TO_BE_ITERATED.push(NADRAZNI_OSTRAVA);

const DVACATEHOOSMEHO_RIJNA = new Question("Co je tohle za ulici v Ostravě?",
    "images/28_rijna.png", [
        "28.října", "28 října", "28října",
        "28.řijna", "28 řijna", "28řijna",
        "28.rijna", "28 rijna", "28rijna",
        "28.ríjna", "28 ríjna", "28ríjna",
        "dvacatehoosmeho října", "dvacátéhoosmého října",
        "dvacatehoosmeho řijna", "dvacátéhoosmého řijna",
        "dvacatehoosmeho rijna", "dvacátéhoosmého rijna",
        "dvacatehoosmeho ríjna", "dvacátéhoosmého ríjna",
        "28. rijna"
    ]
);
TO_BE_ITERATED.push(DVACATEHOOSMEHO_RIJNA);

const OPAVSKA = new Question("Co je tohle za ulici v západní Ostravě?",
    "images/opavska.png", [
        "opavská", "opavska"
    ]
);
TO_BE_ITERATED.push(OPAVSKA);

const PUSTKOVECKA = new Question("Co je tohle za ulici v Pustkovci?",
    "images/pustkovecka.png", [
        "pustkovecká", "pustkovecka"
    ]
);
TO_BE_ITERATED.push(PUSTKOVECKA);

const NABREZI_SPB = new Question("Co je tohle za ulici v Ostravě-Porubě?",
    "images/nabrezi_spb.png", [
        "nspb", "n spb", "n.spb", "n. spb", "n s p b", "n.s.p.b", "n s p b.", "n s p. b", "n s. p b", "n. s p b", "n.s.p.b.", "n s p. b.", "n s. p b.", "n s. p. b", "n sv. p b", "n. s p b.", "n. s p. b", "n. s. p b", "n s p boj.", "n s. p. b.", "n sv. p b.", "n sv. p. b", "n svazu pb", "n. s p. b.", "n. s. p b.", "n. s. p. b", "n. sv. p b", "nabrezi pb", "nábřezi pb", "nábřezí pb", "nábřeží pb", "n s p. boj.", "n s prot. b", "n s. p boj.", "n sv. p. b.", "n svazu p b", "n. s p boj.", "n. s. p. b.", "n. sv. p b.", "n. sv. p. b", "n. svazu pb", "nabrezi p b", "nabrezi spb", "nábřezi p b", "nábřezi spb", "nábřezí p b", "nábřezí spb", "nábřeží p b", "nábřeží spb", "n s prot. b.", "n s. p. boj.", "n s. prot. b", "n sv. p boj.", "n svazu p b.", "n svazu p. b", "n. s p. boj.", "n. s prot. b", "n. s. p boj.", "n. sv. p. b.", "n. svazu p b", "n.svazu p.b.", "nabrezi p.b.", "nábřezi p.b.", "nábřezí p.b.", "nábřeží p.b.", "n s. prot. b.", "n sv. p. boj.", "n sv. prot. b", "n svazu p. b.", "n. s prot. b.", "n. s. p. boj.", "n. s. prot. b", "n. sv. p boj.", "n. svazu p b.", "n. svazu p. b", "n. svazu p.b.", "nabrezi s p b", "nábřezi s p b", "nábřezí s p b", "nábřeží s p b", "n s prot. boj.", "n sv. prot. b.", "n svazu p boj.", "n. s. prot. b.", "n. sv. p. boj.", "n. sv. prot. b", "n. svazu p. b.", "nabrezi s.p.b.", "nábřezi s.p.b.", "nábřezí s.p.b.", "nábřeží s.p.b.", "n s p bojovniku", "n s p bojovníků", "n s. prot. boj.", "n svazu p. boj.", "n svazu prot. b", "n. s prot. boj.", "n. sv. prot. b.", "n. svazu p boj.", "n s p. bojovniku", "n s p. bojovníků", "n s. p bojovniku", "n s. p bojovníků", "n sv. prot. boj.", "n svazu prot. b.", "n. s p bojovniku", "n. s p bojovníků", "n. s. prot. boj.", "n. svazu p. boj.", "n. svazu prot. b", "nabrezi svazu pb", "nábřezi svazu pb", "nábřezí svazu pb", "nábřeží svazu pb", "n s. p. bojovniku", "n s. p. bojovníků", "n sv. p bojovniku", "n sv. p bojovníků", "n. s p. bojovniku", "n. s p. bojovníků", "n. s. p bojovniku", "n. s. p bojovníků", "n. sv. prot. boj.", "n. svazu prot. b.", "nabrezi svazu p b", "nábřezi svazu p b", "nábřezí svazu p b", "nábřeží svazu p b", "n sv. p. bojovniku", "n sv. p. bojovníků", "n svazu prot. boj.", "n. s. p. bojovniku", "n. s. p. bojovníků", "n. sv. p bojovniku", "n. sv. p bojovníků", "nabrezi svazu p.b.", "nábřezi svazu p.b.", "nábřezí svazu p.b.", "nábřeží svazu p.b.", "n s prot. bojovniku", "n s prot. bojovníků", "n svazu p bojovniku", "n svazu p bojovníků", "n. sv. p. bojovniku", "n. sv. p. bojovníků", "n. svazu p bojovniku", "n. svazu p bojovníků", "n. sv. p. bojovniku", "n. sv. p. bojovníků", "n. svazu p. bojovniku", "n. svazu p. bojovníků", "nabrezi svazu s p b", "nábřezi svazu s p b", "nábřezí svazu s p b", "nábřeží svazu s p b", "n s. prot. bojovniku", "n s. prot. bojovníků", "n sv. prot. bojovniku", "n sv. prot. bojovníků", "n svazu prot. bojovniku", "n svazu prot. bojovníků", "n. s. prot. bojovniku", "n. s. prot. bojovníků", "n. sv. prot. bojovniku", "n. sv. prot. bojovníků", "n. svazu prot. bojovniku", "n. svazu prot. bojovníků", "nabrezi svazu s.p.b.", "nábřezi svazu s.p.b.", "nábřezí svazu s.p.b.", "nábřeží svazu s.p.b.", "n sv. prot. bojovniku", "n sv. prot. bojovníků", "n. sv. prot. bojovniku", "n. sv. prot. bojovníků", "n. svazu prot. bojovniku", "n. svazu prot. bojovníků", "nabrezi svazu protifašistických bojovníků", "nabrezi svazu protifašistických bojovniku", "nabrezi svazu protifašistických bojovniků", "nabrezi svazu protifašistických bojovníku", "nabrezi svazu protifasistickych bojovniku", "nabrezi svazu protifasistickych bojovniků", "nabrezi svazu protifasistickych bojovníku", "nabrezi svazu protifasistickych bojovníků", "nabrezi svazu protifasistických bojovniku", "nabrezi svazu protifasistických bojovniků", "nabrezi svazu protifasistických bojovníku", "nabrezi svazu protifasistických bojovníků", "nabrezi svazu protifašistickych bojovniku", "nabrezi svazu protifašistickych bojovniků", "nabrezi svazu protifašistickych bojovníku", "nabrezi svazu protifašistickych bojovníků", "nábřezi svazu protifašistických bojovníků", "nábřezi svazu protifašistických bojovniku", "nábřezi svazu protifašistických bojovniků", "nábřezi svazu protifašistických bojovníku", "nábřezi svazu protifasistickych bojovniku", "nábřezi svazu protifasistickych bojovniků", "nábřezi svazu protifasistickych bojovníku", "nábřezi svazu protifasistickych bojovníků", "nábřezi svazu protifasistických bojovniku", "nábřezi svazu protifasistických bojovniků", "nábřezi svazu protifasistických bojovníku", "nábřezi svazu protifasistických bojovníků", "nábřezi svazu protifašistickych bojovniku", "nábřezi svazu protifašistickych bojovniků", "nábřezi svazu protifašistickych bojovníku", "nábřezi svazu protifašistickych bojovníků", "nábřezí svazu protifašistických bojovníků", "nábřezí svazu protifašistických bojovniku", "nábřezí svazu protifašistických bojovniků", "nábřezí svazu protifašistických bojovníku", "nábřezí svazu protifasistickych bojovniku", "nábřezí svazu protifasistickych bojovniků", "nábřezí svazu protifasistickych bojovníku", "nábřezí svazu protifasistickych bojovníků", "nábřezí svazu protifasistických bojovniku", "nábřezí svazu protifasistických bojovniků", "nábřezí svazu protifasistických bojovníku", "nábřezí svazu protifasistických bojovníků", "nábřezí svazu protifašistickych bojovniku", "nábřezí svazu protifašistickych bojovniků", "nábřezí svazu protifašistickych bojovníku", "nábřezí svazu protifašistickych bojovníků", "nábřeži svazu protifašistických bojovníků", "nábřeži svazu protifašistických bojovniku", "nábřeži svazu protifašistických bojovniků", "nábřeži svazu protifašistických bojovníku", "nábřeži svazu protifasistickych bojovniku", "nábřeži svazu protifasistickych bojovniků", "nábřeži svazu protifasistickych bojovníku", "nábřeži svazu protifasistickych bojovníků", "nábřeži svazu protifasistických bojovniku", "nábřeži svazu protifasistických bojovniků", "nábřeži svazu protifasistických bojovníku", "nábřeži svazu protifasistických bojovníků", "nábřeži svazu protifašistickych bojovniku", "nábřeži svazu protifašistickych bojovniků", "nábřeži svazu protifašistickych bojovníku", "nábřeži svazu protifašistickych bojovníků", "nábřeží svazu protifašistických bojovníků", "nábřeží svazu protifašistických bojovniku", "nábřeží svazu protifašistických bojovniků", "nábřeží svazu protifašistických bojovníku", "nábřeží svazu protifasistickych bojovniku", "nábřeží svazu protifasistickych bojovniků", "nábřeží svazu protifasistickych bojovníku", "nábřeží svazu protifasistickych bojovníků", "nábřeží svazu protifasistických bojovniku", "nábřeží svazu protifasistických bojovniků", "nábřeží svazu protifasistických bojovníku", "nábřeží svazu protifasistických bojovníků", "nábřeží svazu protifašistickych bojovniku", "nábřeží svazu protifašistickych bojovniků", "nábřeží svazu protifašistickych bojovníku", "nábřeží svazu protifašistickych bojovníků"
    ]
);
TO_BE_ITERATED.push(NABREZI_SPB);

const HLAVNI_TRIDA = new Question("Co je tohle za ulici v Ostravě-Porubě?",
    "images/hlavni_trida.png", [
        "hlavní třída", "hlavni trida", "hlavní třida",
        "hlavni třída", "hlavní trída", "hlavni třida"
    ]
);
TO_BE_ITERATED.push(HLAVNI_TRIDA);

const HORNI = new Question("Co je tohle za ulici v Ostravě???",
    "images/horni.png", [
        "horní", "horni"
    ]
);
TO_BE_ITERATED.push(HORNI);

const AVIATIKU = new Question("Co je tohle za ulici v jížní Hrabůvce?",
    "images/aviatiku.png", [
        "aviatiků", "aviatiku"
    ]
);
TO_BE_ITERATED.push(AVIATIKU);

const KRESTOVA = new Question("Co je tohle za ulici v jížní Hrabůvce??",
    "images/krestova.png", [
        "krestova", "krestova"
    ]
);
TO_BE_ITERATED.push(KRESTOVA);

const DR_MARTINKA = new Question("Co je tohle za ulici v Ostravě-Hrabůvce?",
    "images/dr_martinka.png", [
        "dr martínka", "dr martinka", "doktora martínka",
        "doktora martinka", "dr.martínka", "dr.martinka",
        "dr. martínka", "dr. martinka"
    ]
);
TO_BE_ITERATED.push(DR_MARTINKA);

const KLEGOVA = new Question("Co je tohle za ulici ve střední Hrabůvce?",
    "images/klegova.png", [
        "klegova"
    ]
);
TO_BE_ITERATED.push(KLEGOVA);

const MUGLINOVSKA = new Question("Co je tohle za ulici v Ostravě?",
    "images/muglinovska.png", [
        "muglinovská", "muglinovska"
    ]
);
TO_BE_ITERATED.push(MUGLINOVSKA);

const ORLOVSKA_OSTRAVA = new Question("Co je tohle za ulici v Ostravě?",
    "images/orlovska_ostrava.png", [
        "orlovská", "orlovska"
    ]
);
TO_BE_ITERATED.push(ORLOVSKA_OSTRAVA);

const ORLOVSKA_RYCHVALD = new Question("Co je tohle za ulici v Rychvaldě?",
    "images/orlovska_rychvald.png", [
        "orlovská", "orlovska"
    ]
);
TO_BE_ITERATED.push(ORLOVSKA_RYCHVALD);

const PROVAZNICKA = new Question("Co je tohle za ulici v Hrabůvce?",
    "images/provaznicka.png", [
        "provaznická", "provaznicka"
    ]
);
TO_BE_ITERATED.push(PROVAZNICKA);

const ORACOVA = new Question("Co je tohle za ulici v jížní Hrabůvce??",
    "images/oracova.png", [
        "oráčova", "oracova", "orácova", "oračova"
    ]
);
TO_BE_ITERATED.push(ORACOVA);

const VARENSKA = new Question("Co je tohle za ulici v Moravské Ostravě??",
    "images/varenska.png", [
        "varenská", "varenska"
    ]
);
TO_BE_ITERATED.push(VARENSKA);

const CESKOBRATRSKA = new Question("Co je tohle za ulici v centru Ostravy??",
    "images/ceskobratrska.png", [
        "českobratrská", "ceskobratrska", "českobratrska",
        "ceskobratrská"
    ]
);
TO_BE_ITERATED.push(CESKOBRATRSKA);

const U_PRODEJNY = new Question("Co je tohle za ulici ve střední Hrabůvce??",
    "images/u_prodejny.png", [
        "u prodejny"
    ]
);
TO_BE_ITERATED.push(U_PRODEJNY);

const NA_MYTE = new Question("Co je tohle za mini ulici ve střední Hrabůvce??",
    "images/na_myte.png", [
        "na mýtě", "na mýte", "na mytě", "na myte"
    ]
);
TO_BE_ITERATED.push(NA_MYTE);

const NA_FOJTSTVI = new Question("Co je tohle za mini ulici ve střední Hrabůvce?",
    "images/na_fojtstvi.png", [
        "na fojtství", "na fojtstvi", "na fojctvi", "na fojctví",
        "na foictví", "na foictvi"
    ]
);
TO_BE_ITERATED.push(NA_FOJTSTVI);

const MITUSOVA = new Question("Co je tohle za ulici v západní Hrabůvce?",
    "images/mitusova.png", [
        "mitušova", "mitusova"
    ]
);
TO_BE_ITERATED.push(MITUSOVA);

const U_LESA = new Question("Co je tohle za ulici v západní Hrabůvce??",
    "images/u_lesa.png", [
        "u lesa"
    ]
);
TO_BE_ITERATED.push(U_LESA);

const KRAKOVSKA = new Question("Co je tohle za ulici v západní Hrabůvce???",
    "images/krakovska.png", [
        "krakovská", "krakovska"
    ]
);
TO_BE_ITERATED.push(KRAKOVSKA);

const SEDMNACTEHO_LISTOPADU_OSTRAVA = new Question("Co je tohle za ulici v Porubě, Pustkovci, a Martinově?",
    "images/17_listopadu_ostrava.png", [
        "17.listopadu", "17. listopadu", 
        "sedmnacteho listopadu", "sedmnáctého listopadu",
        "sedmnactého listopadu", "sedmnácteho listopadu"
    ]
);
TO_BE_ITERATED.push(SEDMNACTEHO_LISTOPADU_OSTRAVA);

const BEDRICHA_NIKODEMA = new Question("Co je tohle za ulici v Porubě a Pustkovci?",
    "images/bedricha_nikodema.png", [
        "bedřicha nikodéma", "bedřicha nikodema", "bedricha nikodéma",
        "bedricha nikodema"
    ]
);
TO_BE_ITERATED.push(BEDRICHA_NIKODEMA);

const MARTINOVSKA = new Question("Co je tohle za ulici v Porubě, Třebovicích, Pustkovci, a Martinově?",
    "images/martinovska.png", [
        "martinovská", "martinovska"
    ]
);
TO_BE_ITERATED.push(MARTINOVSKA);

const EDEN = new Question("Co je tohle za mikro ulici v Rychvaldě?",
    "images/eden.png", [
        "eden"
    ]
);
TO_BE_ITERATED.push(EDEN);

const MODRINOVA = new Question("Co je tohle za ulici v Lutyni?",
    "images/modrinova.png", [
        "modřinová", "modrinova", "modřinova", "modrinová"
    ]
);
TO_BE_ITERATED.push(MODRINOVA);

const JIZNI = new Question("Co je tohle za ulici v Lutyni??",
    "images/jizni.png", [
        "jížní", "jízní", "jizni", "jižní", "jižni", "jizní", "jízní", "jížni"
    ]
);
TO_BE_ITERATED.push(JIZNI);

const ZELENA = new Question("Co je tohle za ulici v Lutyni???",
    "images/zelena.png", [
        "zelená", "zelena"
    ]
);
TO_BE_ITERATED.push(ZELENA);

const NA_KOPECKU = new Question("Co je tohle za ulici v Lutyni????",
    "images/na_kopecku.png", [
        "na kopečku", "na kopecku"
    ]
);
TO_BE_ITERATED.push(NA_KOPECKU);

const BOZDECHOVA = new Question("Co je tohle za mikro ulici v Moravské Ostravě?",
    "images/bozdechova.png", [
        "bozděchova", "bozdechova"
    ]
);
TO_BE_ITERATED.push(BOZDECHOVA);

const ADAMUSOVA_ORLOVA = new Question("Co je tohle za ulici na 5. etapě v Lutyni?",
    "images/adamusova_orlova.png", [
        "adamusova"
    ]
);
TO_BE_ITERATED.push(ADAMUSOVA_ORLOVA);

const ADAMUSOVA_OSTRAVA = new Question("Co je tohle za ulici ve střední Hrabůvce?",
    "images/adamusova_ostrava.png", [
        "adamusova"
    ]
);
TO_BE_ITERATED.push(ADAMUSOVA_OSTRAVA);

const MIROVA = new Question("Co je tohle za ulici v Orlové?",
    "images/mirova.png", [
        "mírová", "mirova", "mírova", "mirová"
    ]
);
TO_BE_ITERATED.push(MIROVA);

const DOUBRAVSKA = new Question("Co je tohle za ulici v Orlové?",
    "images/doubravska.png", [
        "doubravská", "doubravska"
    ]
);
TO_BE_ITERATED.push(DOUBRAVSKA);

const NA_STRANI = new Question("Co je tohle za ulici v Orlové?",
    "images/na_strani.png", [
        "na stráni", "na strani"
    ]
);
TO_BE_ITERATED.push(NA_STRANI);

const U_VODOJEMU_ORLOVA = new Question("Co je tohle za ulici v Orlové?",
    "images/u_vodojemu_orlova.png", [
        "u vodojemu"
    ]
);
TO_BE_ITERATED.push(U_VODOJEMU_ORLOVA);

const K_ZIMOVUDCE = new Question("Co je tohle za ulici v Orlové?",
    "images/k_zimovudce.png", [
        "k zimovudce", "k zimovůdce"
    ]
);
TO_BE_ITERATED.push(K_ZIMOVUDCE);

const KRATKA = new Question("Co je tohle za ulici na 5. etapě?",
    "images/kratka.png", [
        "krátká", "krátka", "kratká", "kratka"
    ]
);
TO_BE_ITERATED.push(KRATKA);

const ELDORADO = new Question("Co je tohle za ulici v Rychvaldě?",
    "images/eldorado.png", [
        "eldorádo", "eldorado"
    ]
);
TO_BE_ITERATED.push(ELDORADO);

const U_DZUNGLE = new Question("Co je tohle za uličku v Rychvaldě?",
    "images/u_dzungle.png", [
        "u džungle", "u dzungle", "u jungle"
    ]
);
TO_BE_ITERATED.push(U_DZUNGLE);

// new streets as of october 29 2026
// nové ulice v 29.10.2026 
// I
// V

const ZAHRADNI = new Question("Co je tohle za ulici v Lutyni?????",
    "images/zahradni.png", [
        "zahradní", "zahradni"
    ]
);
TO_BE_ITERATED.push(ZAHRADNI);

const TESINSKA_OSTRAVA = new Question("Co je tohle za ulici v Ostravě?",
    "images/tesinska_ostrava.png", [
        "těšínská", "těšínska", "těšinska", "těsinska", "tesinska",
        "těsinska", "tešinska", "tesínska", "tesinská", "těsinská",
        "tešínska", "těšinska"
    ]
);
TO_BE_ITERATED.push(TESINSKA_OSTRAVA);

const OSTRAVSKA_PETRVALD = new Question("Co je tohle za ulici v Pětvaldě?",
    "images/ostravska_petrvald.png", [
        "ostravská", "ostravska"
    ]
);
TO_BE_ITERATED.push(OSTRAVSKA_PETRVALD);

const KRMELINSKA = new Question("Co je tohle za ulici ve velké Ostravě?",
    "images/krmelinska.png", [
        "krmelínská", "krmelinska", "krmelínska", "krmelinská"
    ]
);
TO_BE_ITERATED.push(KRMELINSKA);

// ulice z 3.11.2026
// streets from no nut november 3 2026
// I
// V

const SUCHARDOVA = new Question("Co je tohle za ulicu v Moravské Ostravě?",
    "images/suchardova.png", [
        "suchardova"
    ]
);
TO_BE_ITERATED.push(SUCHARDOVA);

const MANESOVA = new Question("Ulice v Hoglinově (Moravská Ostrava)?",
    "images/manesova.png", [
        "mánesova", "manesova"
    ]
);
TO_BE_ITERATED.push(MANESOVA);

const MYSLBEKOVA = new Question("Ulička v Moravské Ostravě?",
    "images/myslbekova.png", [
        "myslbekova"
    ]
);
TO_BE_ITERATED.push(MYSLBEKOVA);

const SKRETOVA = new Question("Ulica v Moravské Ostravě?",
    "images/skretova.png", [
        "škrétova", "škretova", "skrétova", "skretova"
    ]
);
TO_BE_ITERATED.push(SKRETOVA);

const VITEZNA = new Question("Ulice unavenosti v Moravské Ostravě?",
    "images/vitezna.png", [
        "vítězná", "vítězna", "vítezna", "vitézná", "vítezná",
        "vitězna", "vitězná"
    ]
);
TO_BE_ITERATED.push(VITEZNA);

// ulice zo 6.11.2026 pátek
// I
// V

const KARLA_DVORACKA = new Question("Ulice v Orlové?",
    "images/karla_dvoracka.png", [
        "kd", "k d", "k.d", "kd.", "k d.", "k. d", "k.d.", "k. d.", "karld", "karl d", "karl.d", "karlad", "karld.", "kdvor.", "kdvoř.", "k dvor.", "k dvoř.", "k.dvor.", "k.dvoř.", "karl d.", "karl. d", "karl.d.", "karla d", "karlad.", "k. dvor.", "k. dvoř.", "karl. d.", "karla d.", "kdvoráč.", "kdvořáč.", "k dvoráč.", "k dvořáč.", "k.dvoráč.", "k.dvořáč.", "karldvor.", "karldvoř.", "kdvoracka", "kdvoráčka", "kdvořacka", "kdvořáčka", "k dvoracka", "k dvoráčka", "k dvořacka", "k dvořáčka", "k. dvoráč.", "k. dvořáč.", "k.dvoracka", "k.dvoráčka", "k.dvořacka", "k.dvořáčka", "karl dvor.", "karl dvoř.", "karl.dvor.", "karl.dvoř.", "karladvor.", "karladvoř.", "k. dvoracka", "k. dvoráčka", "k. dvořacka", "k. dvořáčka", "karl. dvor.", "karl. dvoř.", "karla dvor.", "karla dvoř.", "karldvoráč.", "karldvořáč.", "karl dvoráč.", "karl dvořáč.", "karl.dvoráč.", "karl.dvořáč.", "karladvoráč.", "karladvořáč.", "karldvoracka", "karldvoráčka", "karldvořacka", "karldvořáčka", "karl dvoracka", "karl dvoráčka", "karl dvořacka", "karl dvořáčka", "karl. dvoráč.", "karl. dvořáč.", "karl.dvoracka", "karl.dvoráčka", "karl.dvořacka", "karl.dvořáčka", "karla dvoráč.", "karla dvořáč.", "karladvoracka", "karladvoráčka", "karladvořacka", "karladvořáčka", "karl. dvoracka", "karl. dvoráčka", "karl. dvořacka", "karl. dvořáčka", "karla dvoracka", "karla dvoráčka", "karla dvořacka", "karla dvořáčka", "karla. dvoracka", "karla. dvořáčka"
    ]
);
TO_BE_ITERATED.push(KARLA_DVORACKA);

const DETMAROVICKA = new Question("Ulica v Orlové?",
    "images/detmarovicka.png", [
        "dětmarovická", "dětmarovicka", "detmarovická", "detmarovicka"
    ]
);
TO_BE_ITERATED.push(DETMAROVICKA);

const SVORNOSTI = new Question("Ulice v Ostrava-Zábřehu?",
    "images/svornosti.png", [
        "svornosti"
    ]
);
TO_BE_ITERATED.push(SVORNOSTI);

const CUJKOVOVA = new Question("Ulica v Ostrava-Zábřehu?",
    "images/cujkovova.png", [
        "čujkovova", "cujkovova"
    ]
);
TO_BE_ITERATED.push(CUJKOVOVA);

const SVAZACKA = new Question("Co je tohle za ulicu v Ostrava-Zábřehu?",
    "images/svazacka.png", [
        "svazácká", "svazácka", "svazacká", "svazacka"
    ]
);
TO_BE_ITERATED.push(SVAZACKA);

// ulicie z neděle 8.11.2026
// I
// V

const TRICATEHO_DUBNA = new Question("Ulice u dolu Jindřich, Moravská Ostrava",
    "images/30_dubna.png", [
        "30d", "30 d", "30.d", "30d.", "30 .d", "30 d.", "30. d", "30.d.", "30 . d", "30 .d.", "30.  d", "30. .d", "30. d.", "30dub.", "30 . d.", "30 dub.", "30.  d.", "30. . d", "30. .d.", "30.dub.", "30dubna", "30 .dub.", "30 dubna", "30. . d.", "30. dub.", "30.dubna", "30 . dub.", "30 .dubna", "30.  dub.", "30. .dub.", "30. dubna", "30 . dubna", "30.  dubna", "30. . dub.", "30. .dubna", "30.. dubna", "30ho dubna", "30. . dubna", "30.ho dubna", "tricatého dubna", "třicátého dubna"
    ]
);
TO_BE_ITERATED.push(TRICATEHO_DUBNA);

const PODZAMCI = new Question("Ulice u dolu Zárubek, Slezská Ostrava",
    "images/podzamci.png", [
        "podzámčí", "podzamci", "podzámči", "podzamčí"
    ]
);
TO_BE_ITERATED.push(PODZAMCI);

// 17. listopadu 2026 haha
console.log(SEDMNACTEHO_LISTOPADU_ORLOVA)
console.log(SEDMNACTEHO_LISTOPADU_OSTRAVA)
// I
// V

const U_VODOJEMU_OSTRAVA = new Question("Co je tohle za uliceju v Ostravě?",
    "images/u_vodojemu_ostrava.png", [
        "u vodojmemu", "u vodojemu"
    ]
);
TO_BE_ITERATED.push(U_VODOJEMU_OSTRAVA);

const V_ZATISI_OSTRAVA = new Question("Co je tohle za uliceju v Mariánských Horách?",
    "images/v_zatisi_ostrava.png", [
        "v zátiší", "v zatisi", "v zátiši", "v zátisí", "v zátisi",
        "v zatiší", "v zatiši", "v zátisí"
    ]
);
TO_BE_ITERATED.push(V_ZATISI_OSTRAVA);

// 23. 11. 2026
// I
// V

const U_TESLY = new Question("Co je tohle za uliceju v Petřvaldu?",
    "images/u_tesly.png", [
        "u tesly"
    ]
);
TO_BE_ITERATED.push(U_TESLY);

const BRIGADNICKA_PETRVALD = new Question("Co je tohle za uličku v Petřvaldu?",
    "images/brigadnicka_petrvald.png", [
        "brigádnická", "brigadnicka", "brigádnicka", "brigadnická"
    ]
);
TO_BE_ITERATED.push(BRIGADNICKA_PETRVALD);

const CAPKOVA = new Question("Co je tohle za uliceju v Radvanicích?",
    "images/capkova.png", [
        "čapkova", "capkova"
    ]
);
TO_BE_ITERATED.push(CAPKOVA);

const DALIMILOVA = new Question("Co je tohle za ulicu v Radvanicích?",
    "images/dalimilova.png", [
        "dalimilova"
    ]
);
TO_BE_ITERATED.push(DALIMILOVA);

const HYNAISOVA = new Question("Co je tohle za ulicii v Mariánských horách?",
    "images/hynaisova.png", [
        "hynaisova"
    ]
);
TO_BE_ITERATED.push(HYNAISOVA);

const KOLLAROVA = new Question("Co je tohle za ulcu v Mariánských horách?",
    "images/kollarova.png", [
        "kollárova"
    ]
);
TO_BE_ITERATED.push(KOLLAROVA);

const OBLA = new Question("Co je tohle za uliceju v Mariánských horách?",
    "images/obla.png", [
        "oblá", "obla"
    ]
);
TO_BE_ITERATED.push(OBLA);

const KARLA_TOMANA = new Question("Co je tohle za ulici v Mariánských horách?",
    "images/karla_tomana.png", [
        "karla tomana"
    ]
);
TO_BE_ITERATED.push(KARLA_TOMANA);

const U_KOUPALISTE = new Question("Co je tohle za uliceju v Hulvácích?",
    "images/u_koupaliste.png", [
        "u koupaliště", "u koupaliste", "u koupalište", "u koupalistě"
    ]
);
TO_BE_ITERATED.push(U_KOUPALISTE);

// 26.11.2026 - part of Fullization
// I
// V

const PODEBRADOVA = new Question("Co je tohle za dlouou ulici v Ostravě?",
    "images/podebradova.png", [
        "poděbradova", "podebradova"
    ]
);
TO_BE_ITERATED.push(PODEBRADOVA);

// 6.12.2026 - 1.11 "Hearts"
// I
// V

const MLADEZNICKA = new Question("Ulícium v Havířově?", "images/mladeznicka.png", ["mladeznicka", "mladeznická", "mladežnická", "mládeznicka", "mládežnicka", "mládežnická"]);
TO_BE_ITERATED.push(MLADEZNICKA);

const KRAJNI = new Question("Mikro ulice v Havířově?", "images/krajni.png", [ "krajni", "krajní"]);
TO_BE_ITERATED.push(KRAJNI);

const SLUNECNA = new Question("Mili ulice v Havířově?", "images/slunecna.png", [ "slunečná", "slunecna", "slunečna", "slunecná"]);
TO_BE_ITERATED.push(SLUNECNA);

const JILOVA = new Question("Mini ulice v Havířově?", "images/jilova.png", [ "jílová", "jilova", "jílova", "jilová"]);
TO_BE_ITERATED.push(JILOVA);

const U_HAJENKY = new Question("Úlovice v Havířově?", "images/u_hajenky.png", [ "u hájenky", "u hajenky"]);
TO_BE_ITERATED.push(U_HAJENKY);

const V_ZATISI_HAVIROV = new Question("Ulce v Havířově?", "images/v_zatisi_havirov.png", [
    "v zátiší", "v zatisi", "v zátiši", "v zátisí", "v zátisi",
    "v zatiší", "v zatiši", "v zátisí"
]);
TO_BE_ITERATED.push(V_ZATISI_HAVIROV);

// 11.12.2026 - 1.12 ?????
// I
// V

const V_ZIMNEM_DOLE = new Question("Ulícium v Orlové-Městě?", "images/v_zimnem_dole.png", [ "v zimném dole", "v zimnem dole"]);
TO_BE_ITERATED.push(V_ZIMNEM_DOLE);

const K_HOLOTOVCI = new Question("Ulicejská v Orlové-Městě?", "images/k_holotovci.png", [ "k holotovci" ]);
TO_BE_ITERATED.push(K_HOLOTOVCI);

//----------------------------------------------

preloadImages();

const maxScore: number = TO_BE_ITERATED.length;

console.log(TO_BE_ITERATED)
console.log("Max score constant: " + maxScore)

const ITERATED: Array<Question> = [];

//***********************************************************/

const BUNCH_OF_DASHES: string = "-------------------------------------------------------------------------------------------------------";

const VERSION_1_12: string = `
Verze 1.12 "Kolonie" - pondělí 14.12.2026

    - vývoj začal 2.12.2026
    - Novinky:
        - Přidal jsem 2 ulice ze staré Orlové:
            - V Zimném dole
            - K Holotovci
        - Přidal jsem barevná schémata:
            - Folikupartyon (Namestys 1.6)
            - Modernita, Archeita, Čajotria (Parkosad 1.5)
    - Změny:
        - Přidal jsem 15 uvítacích hlášek. V předchozí verzi jich bylo jen 14, nyní jich je 29!
            - Seznam nových hlášek:
                - V Zimném dole; K Holotovci; Orlová; Stará Orlová;    Orlová-Město; 
                    Město; Staré Město; Orlová,Město,škola; Balaton; Zimný důl; 
                    Orlová,Město,Zimný důl; smuteční síň; Orlová,Město,hřbitov;
                    Orlová,Město,smuteční síň; Orlová,Město,kolonie 
        - Přepracoval jsem celý layout v nastavení barevných schémat
`;

const VERSION_1_11: string = BUNCH_OF_DASHES + `

Verze 1.11 "Hearts"
    - vývoj začal na konci listopadu 2026
    - Novinky:
        - Přidal jsem šest havířovských ulic, a to:
            - Mládežnická
            - Krajní
            - Slunečná
            - Jílová
            - U Hájenky
            - V Zátiší
        - Přidal jsem uvítací hlášky
            - přepracoval jsem "1 MĚSÍC!" text na náhodnou uvítací hlášku
    - Změny:
        - Upravil jsem typescript tak, aby nahoře byly texty nejnovější verze a dole ty nejstarší
            - V předchozích verzích to bylo otravné pořád jít myškou nahoru 
    - 100 ULIC!
`;

const VERSION_1_10: string = BUNCH_OF_DASHES + `

Verze 1.10 "Fullization" - neděle 6.12.2026
    - vývoj začal úterý 25.11.2026

    - Novinky:
        - Přidal jsem konečně ulici Poděbradova (jsem na ni kompletně zapomněl)
        - Přidal jsem UPDATELOG.md pro lepší kopírování obsahu
`;

const VERSION_1_9: string = BUNCH_OF_DASHES + `

Verze 1.9 "Nearbeing" - úterý 24.11.2026

    - VÝROČÍ JEDEN MĚSÍC!

    - Novinky:
        - Přidal jsme 9 ulic:
            - U Tesly
            - Brigádnická (Petřvald)
            - Čapkova
            - Dalimilova
            - Hynaisova
            - Kollárova
            - Oblá
            - Karla Tomana
            - U Koupaliště
        - Přidal jsem nové barevné schéma Brevipartyon
            - původně od Namestys 1.5
            - CSS barvy:
                1. hotpink
                2. lime
                3. gold
                
        - "1 MĚSÍC" heading a první animace!!!

    - Github:
        - Přidal jsem topics na github:
            - quiz, quiz-app, quiz-game, quizapp, quiz-application, street, streets, ostrava
            - zbrusu nové topicy (jen já tam su): orlova, petrvald, rychvald
`;

const VERSION_1_8: string = BUNCH_OF_DASHES + `

Verze 1.8 "Epiphany" - čtvrtek 19.11.2026
    - Novinky:
        - Přidal jsem 2 nové ulice
            - V zátiší
            - U vodojemu
    - Změny:
        - v předchozích verzích jsem používal document.querySelector a html classy, nyní od teď používám html idečka a document.getElementById
`;

const VERSION_1_7: string = BUNCH_OF_DASHES + `

Verze 1.7 "Question Mark" - pátek 13. (11.) 2026
    - Název verze, jelikož jsem tam měl "???" jako placeholder
    - Přidal jsem 2 ostravské ulice:
        - 30.dubna (centrum)
        - Podzámčí (důl zárubek)

    - 4endžnul jsem čendžlog:
        - u 1.5 jsem přidal odrážku "- původně je z Namestys 1.2", aby si někdo nemyslel, že Blud je původem vodcuť, Namestys si taky zaslouží lásku <3

    - Rozšířil jsem barevná schémata na hlavní menu:
        - v předchozích verzích platila schémata pouze na herní menu, nyní designují i hlavní menu
`;    

const VERSION_1_6: string = BUNCH_OF_DASHES + `

Verze 1.6 "Amen In Here" - sobota 7.11.2026
    - vývoj 6.11. ve škole a doma a 7.11. doma
    - název updatu jelikož poslouchám anti-nightcore gospel of dismay od dagames
    - Přidal jsem o2(pět) ulice:
        1. Karla Dvořáčka - 5. etapa v Lutyni
        2. Dětmarovická - 5. etapa v Lutyni

        3. Svornosti - Ostrava-Zábřeh
        4. Čujkovova - Ostrava-Sábřeh
        5. Svazácká - Ostrava-Yábřeh

        - a tím pádem jsem i zatajil ty názvy v jiných obrázcích

    - Čendžnul jsem čendžlog:
        - Přidal jsem mezery mezi '----' a samotným textem, aby to bylo čitelnější

    "can i get an amen in here? you see the magic of art, it would tear you apart if you knew!"
    "he had bigger plans for the band, by demand we came back to this darkened cell"
`;

const VERSION_1_5: string = BUNCH_OF_DASHES + `

Verze 1.5 "Blood Five" - úterý 3.11.2026
    - vývoj začal pouze v toto úterý
    - Přidal jsem nové barevné schéma "Blud"
        - původně je z Namestys 1.2
        - obsahuje tři barvy:
            1. Cornflower blue
            2. Dodger blue
            3. Royal blue
        - jsou to HTML/CSS barvy btw
    - Přidal jsem 5 nových ulic:
        1. Suchardova v Ostravě
        2. Mánesova taky v Ostravě
        3. Myslbekova v le Ostravě
        4. Škrétova v Leostravě
        5. Vítězná ve Stravě
    - :)
`;

const VERSION_1_4: string = BUNCH_OF_DASHES + `

Verze 1.4 "Four" - čtvrtek 29.10.2026
    - vývoj začal pouze v tento čtvrtek
    - Přidal jsem 4 nové ulice:
        1. Krmelínská v Ostravě
        2. Těšínská v Ostravě
        3. Ostravská v Petřvaldě
        4. Zahradní v Orlové
    - Vydesignoval jsem tento update log
        - nyní jsou mezi popisy verzí přidané čárky '----', aby to tu bylo čitelnější
`;

const VERSION_1_3: string = BUNCH_OF_DASHES + `

Verze 1.3 "Minor" - středa 28.10.2026 svátek
    - vývoj začal a skončil 28.10.2026
    - Přidal jsem tuto hru na itch.io (https://lutynius.itch.io/azurulice):
        - v minulých verzí neměl html body a end-results dané pozadí, a tak se v itch.io načetly černě, což způsobilo, že nešlo text přečíst
        - přidal jsem html body a end-results bílé pozadí
    - Spravil jsem stackování schémat:
        - v minulých verzí jste mohli např. nastavit světlé a černé schéma a to způsobilo že text měl stejnou barvu jako pozadí a nešlo text přečíst
        - nyní nemůžete stackovat barevná schémata
`;

const VERSION_1_2: string = BUNCH_OF_DASHES + `

Verze 1.2 "Tweak" - pondělí 26.10.2026
    - vývoj začal 25.10.2026 a skončil 26.10.2026
    - Změnil jsem otázku o Edenu z "Co je tohle za ulici v Rychvaldě?" na "Co je tohle za mikro ulici v Rychvaldě?"
    - Přidal jsem 3 nové ulice, které zas tak moc dobře neznám, ale teď si je určitě budu stopro pamatovat:
        1. Krátká (Orlová-Lutyně)
        2. Eldorádo (Rychvald)
        3. U Džungle (Rychvald)
`;

const VERSION_1_1: string = BUNCH_OF_DASHES + `

Verze 1.1 "Hotfix" - neděle 25.10.2026
    - vývoj začal a skončil 25.10.2026
    - oprava obrázkové latence:
        - ve verzi 1.0 se obrázky načetly v moment co byly potřeba, což způsobilo drtivou latenci
        - nyní se obrázky načtou hned co se otevře stránka
    - přidal jsem html head title "Azurulice (Azurové Ulice)" (v Releasu jsem to zapomněl změnit)
`;

const VERSION_1_0: string = BUNCH_OF_DASHES + `

Verze 1.0 "Release" - sobota 24.10.2026
    - vývoj začal pondělí 19.10.2026
    - 63 ulic - ve všech jsem byl anebo je znám
    - Grafické schémata trikolóra, triumvirát, světlo, temno
    - Prostor na chyby = jiné platné zápisy a malé gramatické chyby se počítají
` + BUNCH_OF_DASHES;

const LOG: string =
    VERSION_1_12 + "\n" +
    VERSION_1_11 + "\n" +
    VERSION_1_10 + "\n" +
    VERSION_1_9 + "\n" +
    VERSION_1_8 + "\n" + 
    VERSION_1_7 + "\n" + 
    VERSION_1_6 + "\n" +
    VERSION_1_5 + "\n" +
    VERSION_1_4 + "\n" +
    VERSION_1_3 + "\n" +
    VERSION_1_2 + "\n" +
    VERSION_1_1 + "\n"
    + VERSION_1_0;

UPDATELOG_TEXT.textContent = LOG;

//***********************************************************/
// SPLASH TEXTS (UVÍTACÍ HLÁŠKY)
// I
// V

function pickRandomSplashText(): void {
    let roll: number = Math.floor(Math.random() * SPLASH_TEXTS.size);
    
    for (const text of SPLASH_TEXTS){
        if (roll === 0){
            currentSplashText = text;
            break;
        } else {
            roll--;
        }
    }
    if (currentSplashText.length >= 20){
        NOTE.style.rotate = "-20deg";
    }
    NOTE.textContent = currentSplashText;
}

const SPLASH_TEXTS: Set<string> = new Set([
    // 1.11 "Hearts" - 14
    "Ahoj", "Čau", "Čus", "Čauky", "Zdravím", "Zdar", "Ahojky", "Ahojdá",
    "Pozdravení", "Nazdar", "Na zdraví", "Dobrý den", "Hezký den", "Zdravíčko",
    // 1.12 "???????" - 14 + 15 = 29
    "V Zimném dole", "K Holotovci", "Orlová", "Stará Orlová", "Orlová-Město", 
    "Město", "Staré Město", "Orlová,Město,škola", "Balaton", "Zimný důl", 
    "Orlová,Město,Zimný důl", "smuteční síň", "Orlová,Město,hřbitov",
    "Orlová,Město,smuteční síň", "Orlová,Město,kolonie" 
]);

pickRandomSplashText();
console.log("Počet uvítacích hlášek: " + SPLASH_TEXTS.size);
console.log(currentSplashText);

export {};
