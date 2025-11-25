document.addEventListener("DOMContentLoaded", function() {
    
const userInput = document.getElementById("user_input");
const searchButton = document.getElementById("search_button");
const stats = document.querySelector(".stats_container");
const easyProgressCircle = document.querySelector(".easy_progress");
const mediumProgressCircle = document.querySelector(".medium_progress");
const hardProgressCircle = document.querySelector(".hard_progress");
const easyLabel = document.getElementById("easy_label");
const mediumLabel = document.getElementById("medium_label");
const hardLabel = document.getElementById("hard_label");
const statsCard = document.querySelector(".stats_card");


function validUsername(username){
    if(username.trim() === "")
    {
        alert("Invalid Username");
    }
    const regex = /^[A-Za-z][A-Za-z0-9._-]{2,29}$/;
    const isMatching = regex.test(username);
    if(!isMatching)
    {
        alert("Invalid Username");
    }
    return isMatching;
}

async function fetchUserDetails(username) {
    const url = `https://leetcode-stats-api.herokuapp.com/${username}`;

    try{
        const response = await fetch(url);
        if(!response.ok)
        {
            throw new Error("Unable to fetch fetch user details"); 
        }
        const data = await response.json();
        console.log("Logging in", data);
        displayUserData(data);
    }
    catch(e){
        stats.innerHTML = `<p>No Data Found</p>`;
    }
}

function updateProgress(solved, total, label, circle) {
    const progressDegree = (solved/total)*100;
    circle.style.setProperty("--progress_degree", `${progressDegree}`);
    label.textContent = `${solved}/${total}`;
}

function displayUserData(data) {
    const totalQuestions = data.totalQuestions;
    const easySolved = data.easySolved;
    const totalEasy = data.totalEasy;
    const mediumSolved = data.mediumSolved;
    const totalMedium = data.totalMedium;
    const hardSolved = data.hardSolved;
    const totalHard = data.totalHard;
    const acceptanceRate = data.acceptanceRate;
    const ranking = data.ranking;
    const contributionPoints = data.contributionPoints;
    const reputation = data.reputation;
    const status = data.status;
    const message = data.message;

    updateProgress(easySolved, totalEasy, easyLabel, easyProgressCircle);
    updateProgress(mediumSolved, totalMedium, mediumLabel, mediumProgressCircle);
    updateProgress(hardSolved, totalHard, hardLabel, hardProgressCircle)
}


    searchButton.addEventListener("click", function() {
        const username = userInput.value;
        console.log("Loggin User..");

        if(validUsername(username))
        {
            fetchUserDetails(username);
        }
    })
});
