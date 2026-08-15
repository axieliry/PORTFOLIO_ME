const tabs = document.querySelectorAll(".tab");
const guideCharacter = document.getElementById("guideCharacter");
const speechBubble = document.getElementById("speechBubble");
const talkSound = new Audio("sounds/waguri.mp3");

const messages = {
    "#about": "Welcome to the About section! Here you can learn more about me, my studies, and my interests.",
    "#skills": "Here you can see some of the skills I have been developing as an Information Technology student.",
    "#projects": "This section shows some of the projects I have worked on and the technologies I used.",
    "#experience": "Here you can see my educational background and experience.",
    "#contact": "This is the Contact section where you can find ways to get in touch with me."
};

let typingTimer;

tabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        const target = tab.getAttribute("href");
        const message = messages[target];

        if (!message) {
            return;
        }

        clearTimeout(typingTimer);

        guideCharacter.classList.add("show");

        speechBubble.textContent = "";

        let i = 0;

        function typeText() {

            if (i < message.length) {

            speechBubble.textContent += message.charAt(i);

            talkSound.currentTime = 0;
            talkSound.play();

            i++;

             typingTimer = setTimeout(typeText, 35);

            }
            else {

                talkSound.pause();
                talkSound.currentTime = 0;

                typingTimer = setTimeout(function() {

                guideCharacter.classList.remove("show");

                }, 2500);

           }
        }

        typeText();

    });

});