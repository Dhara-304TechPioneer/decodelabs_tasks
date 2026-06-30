const thoughts = {


Happy:[

"Your happiness is a reflection of the beautiful moments you create.",

"Keep spreading positive energy, it has the power to inspire others.",

"Today is a reminder that joy exists in small moments.",

"Your smile can brighten both your world and someone else's."

],



Calm:[

"A peaceful mind creates a peaceful life.",

"Slow down and appreciate the present moment.",

"Calmness is a strength, not a weakness.",

"Give yourself permission to simply be."

],



Tired:[

"Rest is part of progress, not the opposite of it.",

"Small steps are still steps forward.",

"Your energy deserves care and recovery.",

"Pause today so you can rise stronger tomorrow."

],



Motivated:[

"Consistency turns small actions into big achievements.",

"Your effort today shapes your future.",

"Dreams become reality through daily action.",

"Keep going, your journey matters."

]


};
function getStorage(key, defaultValue = []) {


    try {


        let data = localStorage.getItem(key);



        if(!data){

            return defaultValue;

        }



        return JSON.parse(data);


    }
    catch(error){


        console.log(
            "Storage error:",
            error
        );


        return defaultValue;


    }

}
const emotionWords = {


    Happy: [
        "happy",
        "excited",
        "amazing",
        "great",
        "good",
        "joy",
        "wonderful",
        "love"
    ],


    Calm: [
        "peace",
        "calm",
        "relaxed",
        "peaceful",
        "quiet",
        "stable"
    ],


    Tired: [
        "tired",
        "exhausted",
        "sleepy",
        "stress",
        "stressed",
        "burnout",
        "weak"
    ],


    Motivated: [
        "focus",
        "goal",
        "success",
        "work",
        "dream",
        "achieve",
        "ready"
    ]

};
const feelingInput = document.querySelector("#feeling-input");

const moodButtons = document.querySelectorAll(".mood-btn");

const generateBtn = document.querySelector("#generate-btn");

const thoughtText = document.querySelector("#thought-text");

const moodDisplay = document.querySelector("#mood-display");


let selectedMood = "";

moodButtons.forEach(button => {


    button.addEventListener("click", () => {


        moodButtons.forEach(btn => {

            btn.classList.remove("active");

        });



        button.classList.add("active");



        selectedMood = button.innerText;


        moodDisplay.innerText = 
        `Feeling: ${selectedMood}`;


    });


});

feelingInput.addEventListener("input", () => {

    selectedMood = "";

    moodButtons.forEach(btn => {

        btn.classList.remove("active");

    });

    moodDisplay.innerText = "";

});

generateBtn.addEventListener("click", () => {



if(selectedMood === ""){


    selectedMood = analyzeFeeling(feelingInput.value);



    if(selectedMood === ""){


        thoughtText.innerText =
        "Tell me a little more about your feelings 🌸";


        return;


    }


    moodDisplay.innerText =
    `Feeling detected: ${selectedMood}`;


}



    let moodThoughts = thoughts[selectedMood];


    let randomIndex =
    Math.floor(Math.random()*moodThoughts.length);



    let description = feelingInput.value;



    let finalThought;



    if(description.length > 10){


        finalThought =
        `Based on your feelings: "${description}"\n\n`
        +
        moodThoughts[randomIndex];


    }
    else{


        finalThought =
        moodThoughts[randomIndex];


    }

    currentThought = finalThought;

thoughtText.innerHTML =
`
<span class="loading">
🌱 Blooming your thought...
</span>
`;



setTimeout(()=>{


    thoughtText.innerText = finalThought;


},1200);



    saveMood(selectedMood, description);
    updateStreak();


    showHistory();
    showCalendar();

});

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");


if(menuBtn){

menuBtn.addEventListener("click",()=>{

   navLinks.classList.toggle("show-menu");


   let expanded =
   menuBtn.getAttribute("aria-expanded") === "true";


   menuBtn.setAttribute(
       "aria-expanded",
       !expanded
   );

});

}

document.querySelectorAll(".nav-links a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("show-menu");

        menuBtn.setAttribute(
            "aria-expanded",
            false
        );

    });

});

function saveMood(mood, description){


    let history =
        getStorage("moodHistory");



    let data = {

        mood:mood,

        description:description,

        date:new Date().toISOString()

    };


    history.push(data);
    setStorage("moodHistory", history);
}


   function setStorage(key,value){


    try{


        localStorage.setItem(
            key,
            JSON.stringify(value)
        );


    }
    catch(error){


        console.log(
        "Could not save data",
        error
        );


    }

}


function showHistory(){


    let container =
    document.querySelector("#history-container");



    let history =
    JSON.parse(localStorage.getItem("moodHistory")) || [];



    if(history.length === 0){

        container.innerHTML =
        "No mood history yet...";

        return;

    }



    container.innerHTML = "";



    [...history].reverse().forEach(item=>{


        container.innerHTML += `

        <div class="history-item">

        🌸 ${item.mood}

        <br>

        ${item.description}

        <br>

        <small>${new Date(item.date).toLocaleString()}</small>


        </div>

        `;


    });


}



showHistory();
function analyzeFeeling(text){


    text = text.toLowerCase();



    for(let mood in emotionWords){


        for(let word of emotionWords[mood]){


            if(text.includes(word)){


                return mood;


            }

        }


    }


    return "";

}

function updateStreak(){


    let streakData =
    getStorage(
    "streakData",
    {

    streak:0,

    lastDate:""

    }

    );


    let today =
    new Date().toLocaleDateString();



    if(streakData.lastDate === today){

        showStreak(streakData.streak);

        return;

    }



    let yesterday =
    new Date();


    yesterday.setDate(
        yesterday.getDate()-1
    );


    yesterday =
    yesterday.toLocaleDateString();



    if(streakData.lastDate === yesterday){


        streakData.streak++;

    }

    else{


        streakData.streak = 1;

    }



    streakData.lastDate = today;



    setStorage(
    "streakData",
    streakData
    );



    showStreak(streakData.streak);


}





function showStreak(number){


    document.querySelector("#streak-container")
    .innerHTML =
    `🔥 ${number} Day Streak`;

}

const themeBtn =
document.querySelector("#theme-btn");


if(themeBtn){

themeBtn.addEventListener("click",()=>{


    document.body.classList.toggle("dark");



    if(document.body.classList.contains("dark")){


        themeBtn.classList.add("dark-active");


        setStorage(
        "theme",
        "dark"
        );


    }

    else{


        themeBtn.classList.remove("dark-active");


        setStorage(
            "theme",
            "light"
        );

    }


});

}

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark");

    if(themeBtn){
        themeBtn.classList.add("dark-active");
    }

}
const randomBtn =
document.querySelector("#random-btn");


const favoriteBtn =
document.querySelector("#favorite-btn");


let currentThought = "";

if(randomBtn){

randomBtn.addEventListener("click",()=>{


    let allThoughts = [];



    for(let mood in thoughts){


        allThoughts.push(
            ...thoughts[mood]
        );


    }



    let random =
    Math.floor(Math.random()*allThoughts.length);



    currentThought =
    allThoughts[random];



    thoughtText.innerText =
    currentThought;


});
}
if(favoriteBtn){
favoriteBtn.addEventListener("click",()=>{


    if(currentThought === ""){


        currentThought =
        thoughtText.innerText;


    }



    let favorites =
    getStorage("favorites");



    if(!favorites.includes(currentThought)){


    favorites.push(currentThought);


    setStorage(
    "favorites",
    favorites
    );


}
else{


    alert("This thought is already saved ⭐");


}

    showFavorites();


});
}
function showFavorites(){


let container =
document.querySelector("#favorites-container");



let favorites =
JSON.parse(
localStorage.getItem("favorites")
) || [];



if(favorites.length===0){

container.innerHTML =
"No favorites saved yet...";

return;

}



container.innerHTML="";



favorites.forEach(item=>{


container.innerHTML += `


<div class="favorite-item">

⭐ ${item}

</div>


`;


});


}



showFavorites();

function showCalendar(){


const grid =
document.querySelector("#calendar-grid");


const monthTitle =
document.querySelector("#calendar-month");



let today = new Date();


let year = today.getFullYear();

let month = today.getMonth();



monthTitle.innerText =
today.toLocaleString(
"default",
{
month:"long",
year:"numeric"
}
);



grid.innerHTML="";



let firstDay =
new Date(year,month,1)
.getDay();



firstDay =
firstDay === 0 ? 6 : firstDay-1;



for(let i=0;i<firstDay;i++){


grid.innerHTML += `

<div class="calendar-box empty"></div>

`;

}



let total =
new Date(
year,
month+1,
0
).getDate();



let history =
getStorage("moodHistory");



for(let day=1;day<=total;day++){


let emoji="";



let found =
history.find(item=>{


let d =
new Date(item.date);


return (
d.getDate()===day &&
d.getMonth()===month
);


});



if(found){


if(found.mood==="Happy")
emoji="😊";


if(found.mood==="Calm")
emoji="😌";


if(found.mood==="Tired")
emoji="😴";


if(found.mood==="Motivated")
emoji="🔥";


}



grid.innerHTML += `


<div class="calendar-box">

${day}

<span>${emoji}</span>


</div>


`;

}



}



showCalendar();

const clearHistoryBtn =
document.querySelector("#clear-history-btn");


const clearFavoritesBtn =
document.querySelector("#clear-favorites-btn");



clearHistoryBtn.addEventListener("click",()=>{


    localStorage.removeItem("moodHistory");


    showHistory();


    showCalendar();


});

clearFavoritesBtn.addEventListener("click",()=>{


    localStorage.removeItem("favorites");


    showFavorites();


});

document.querySelector("#reset-streak-btn")
.addEventListener("click",()=>{


localStorage.removeItem("streakData");


showStreak(0);


});

