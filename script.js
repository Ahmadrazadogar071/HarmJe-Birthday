/* =========================================================
   HARM JE BIRTHDAY.EXE
   FINAL JAVASCRIPT
========================================================= */


/* =========================================================
   SETTINGS
========================================================= */

const CORRECT_PIN = "21";

const BIRTHDAY_NAME = "Harm Je";


/* =========================================================
   ELEMENTS
========================================================= */

const lockScreen =
    document.getElementById("lockScreen");

const birthdayContent =
    document.getElementById("birthdayContent");

const pinInput =
    document.getElementById("pinInput");

const unlockButton =
    document.getElementById("unlockButton");

const errorMessage =
    document.getElementById("errorMessage");

const introScreen =
    document.getElementById("introScreen");

const letterScreen =
    document.getElementById("letterScreen");

const cakeScreen =
    document.getElementById("cakeScreen");

const finalScreen =
    document.getElementById("finalScreen");

const openLetter =
    document.getElementById("openLetter");

const letter =
    document.getElementById("letter");

const continueToCake =
    document.getElementById("continueToCake");

const wishButton =
    document.getElementById("wishButton");

const progressBar =
    document.getElementById("progressBar");

const progressPercent =
    document.getElementById("progressPercent");

const loadingText =
    document.getElementById("loadingText");

const systemMessage =
    document.getElementById("systemMessage");

const confettiContainer =
    document.querySelector(".confetti-container");


/* =========================================================
   INITIAL STATE
========================================================= */

let birthdayUnlocked = false;

let introStarted = false;


/* =========================================================
   LOCK SCREEN
========================================================= */

function unlockBirthday() {

    const enteredPin =
        pinInput.value.trim();


    /* -----------------------------------------
       EMPTY PIN
    ----------------------------------------- */

    if (enteredPin === "") {

        showError(
            "> ERROR: Please enter your age."
        );

        return;
    }


    /* -----------------------------------------
       CORRECT PIN
    ----------------------------------------- */

    if (enteredPin === CORRECT_PIN) {

        birthdayUnlocked = true;

        errorMessage.style.color =
            "#7ee787";

        errorMessage.textContent =
            "> ACCESS GRANTED ✓";


        pinInput.disabled = true;

        unlockButton.disabled = true;


        unlockButton.style.opacity =
            "0.6";


        unlockButton.innerHTML =
            "ACCESS GRANTED ✓";


        setTimeout(() => {

            lockScreen.style.opacity = "0";

            lockScreen.style.transition =
                "opacity 0.8s ease";


            setTimeout(() => {

                lockScreen.style.display =
                    "none";

                birthdayContent.classList.remove(
                    "hidden"
                );


                startBirthdayExperience();

            }, 800);

        }, 700);


        return;
    }


    /* -----------------------------------------
       WRONG PIN
    ----------------------------------------- */

    showError(
        "> ACCESS DENIED ✕  Wrong age!"
    );


    pinInput.value = "";

    pinInput.focus();


    pinInput.classList.remove(
        "shake"
    );


    void pinInput.offsetWidth;


    pinInput.classList.add(
        "shake"
    );
}


/* =========================================================
   ERROR MESSAGE
========================================================= */

function showError(message) {

    errorMessage.style.color =
        "#ff7b72";

    errorMessage.textContent =
        message;

}


/* =========================================================
   ENTER KEY
========================================================= */

pinInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            unlockBirthday();

        }

    }
);


/* =========================================================
   UNLOCK BUTTON
========================================================= */

unlockButton.addEventListener(
    "click",
    unlockBirthday
);


/* =========================================================
   START BIRTHDAY EXPERIENCE
========================================================= */

function startBirthdayExperience() {

    if (introStarted) {
        return;
    }

    introStarted = true;

    introScreen.classList.remove(
        "hidden-section"
    );

    letterScreen.classList.add(
        "hidden-section"
    );

    cakeScreen.classList.add(
        "hidden-section"
    );

    finalScreen.classList.add(
        "hidden-section"
    );


    startTerminalAnimation();
}


/* =========================================================
   TERMINAL ANIMATION
========================================================= */

function startTerminalAnimation() {

    let progress = 0;


    const messages = [
        "Installing happiness...",
        "Loading birthday memories...",
        "Preparing virtual cake...",
        "Lighting birthday candles...",
        "Generating good wishes...",
        "Almost ready..."
    ];


    let messageIndex = 0;


    const interval =
        setInterval(() => {

            progress += 2;


            if (progress > 100) {

                progress = 100;

            }


            progressBar.style.width =
                progress + "%";


            progressPercent.textContent =
                progress + "%";


            if (
                progress % 18 === 0 &&
                messageIndex < messages.length
            ) {

                loadingText.textContent =
                    messages[messageIndex];

                messageIndex++;

            }


            if (progress === 100) {

                clearInterval(interval);


                loadingText.textContent =
                    "Birthday package installed ✓";


                systemMessage.textContent =
                    `${BIRTHDAY_NAME}'s special surprise is ready! ❤️`;


                setTimeout(() => {

                    showLetterScreen();

                }, 1400);

            }

        }, 55);

}


/* =========================================================
   SHOW LETTER SCREEN
========================================================= */

function showLetterScreen() {

    introScreen.classList.add(
        "hidden-section"
    );

    letterScreen.classList.remove(
        "hidden-section"
    );

}


/* =========================================================
   OPEN LETTER
========================================================= */

openLetter.addEventListener(
    "click",
    function() {

        const envelope =
            document.querySelector(
                ".envelope"
            );


        envelope.style.transform =
            "scale(0.95)";


        envelope.style.opacity =
            "0";


        envelope.style.transition =
            "0.5s ease";


        setTimeout(() => {

            envelope.style.display =
                "none";


            letter.classList.remove(
                "hidden-letter"
            );


            typeLetterText();

        }, 500);

    }
);


/* =========================================================
   LETTER TYPING EFFECT
========================================================= */

function typeLetterText() {

    const paragraphs =
        document.querySelectorAll(
            ".letter-content p"
        );


    paragraphs.forEach(
        paragraph => {

            paragraph.style.opacity =
                "0";

            paragraph.style.transform =
                "translateY(10px)";

            paragraph.style.transition =
                "opacity 0.6s ease, transform 0.6s ease";

        }
    );


    paragraphs.forEach(
        (paragraph, index) => {

            setTimeout(() => {

                paragraph.style.opacity =
                    "1";

                paragraph.style.transform =
                    "translateY(0)";

            }, 400 + (index * 450));

        }
    );

}


/* =========================================================
   CONTINUE TO CAKE
========================================================= */

continueToCake.addEventListener(
    "click",
    function() {

        letterScreen.classList.add(
            "hidden-section"
        );


        cakeScreen.classList.remove(
            "hidden-section"
        );


        startCakeAnimation();

    }
);


/* =========================================================
   CAKE ANIMATION
========================================================= */

function startCakeAnimation() {

    const candles =
        document.querySelectorAll(
            ".candle"
        );


    candles.forEach(
        (candle, index) => {

            candle.style.opacity =
                "0";

            candle.style.transform =
                "translateY(20px)";

            candle.style.transition =
                "opacity 0.5s ease, transform 0.5s ease";


            setTimeout(() => {

                candle.style.opacity =
                    "1";

                candle.style.transform =
                    "translateY(0)";

            }, 300 + index * 250);

        }
    );

}


/* =========================================================
   MAKE A WISH
========================================================= */

wishButton.addEventListener(
    "click",
    function() {

        wishButton.disabled =
            true;


        wishButton.innerHTML =
            "✨ WISH SENT ✨";


        createConfetti();


        setTimeout(() => {

            cakeScreen.classList.add(
                "hidden-section"
            );


            finalScreen.classList.remove(
                "hidden-section"
            );


            createConfetti();

            createConfetti();

        }, 1200);

    }
);


/* =========================================================
   CONFETTI
========================================================= */

function createConfetti() {

    const amount = 80;


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const piece =
            document.createElement(
                "span"
            );


        piece.classList.add(
            "confetti"
        );


        piece.style.left =
            Math.random() * 100 + "%";


        piece.style.animationDuration =
            (3 + Math.random() * 4) + "s";


        piece.style.animationDelay =
            Math.random() * 2 + "s";


        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;


        const shapes = [
            "square",
            "circle",
            "rectangle"
        ];


        const shape =
            shapes[
                Math.floor(
                    Math.random() *
                    shapes.length
                )
            ];


        if (shape === "circle") {

            piece.style.borderRadius =
                "50%";

        }


        if (shape === "rectangle") {

            piece.style.width =
                "6px";

            piece.style.height =
                "18px";

        }


        const colors = [
            "#ff7b72",
            "#f778ba",
            "#d2a8ff",
            "#79c0ff",
            "#7ee787",
            "#ffd33d"
        ];


        piece.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        confettiContainer.appendChild(
            piece
        );


        setTimeout(() => {

            piece.remove();

        }, 8000);

    }

}


/* =========================================================
   EXTRA CONFETTI
========================================================= */

function celebrationBurst() {

    createConfetti();

    setTimeout(
        createConfetti,
        500
    );

    setTimeout(
        createConfetti,
        1000
    );

}


/* =========================================================
   PREVENT ACCIDENTAL FORM BEHAVIOR
========================================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape" &&
            birthdayUnlocked
        ) {

            event.preventDefault();

        }

    }
);


/* =========================================================
   INITIAL CONSOLE MESSAGE
========================================================= */

console.log(
    "================================="
);

console.log(
    "Harm Je Birthday.exe"
);

console.log(
    "Birthday: 22 August"
);

console.log(
    "Age: 21"
);

console.log(
    "Status: Ready ❤️"
);

console.log(
    "================================="
);