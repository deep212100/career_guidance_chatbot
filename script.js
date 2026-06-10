function sendMessage(type){

let response="";

switch(type){

case "career":
response="AI Engineer, Data Scientist, Software Developer, Cyber Security Analyst.";
break;

case "skills":
response="Learn Python, SQL, Communication Skills, Problem Solving.";
break;

case "roadmap":
response="Python → Data Structures → Machine Learning → Projects.";
break;

case "internship":
response="Check Internshala, LinkedIn, SkillDzire, AICTE.";
break;

case "certification":
response="Google AI, IBM AI, AWS ML, Microsoft AI Fundamentals.";
break;

case "education":
response="M.Tech, MS, MBA, Data Science, Artificial Intelligence.";
break;

default:
response="Sorry, I didn't understand.";
}

document.getElementById("chat-box").innerHTML +=
"<div class='bot'>"+response+"</div>";
}

function userQuery(){

let input=document.getElementById("userInput").value;

document.getElementById("chat-box").innerHTML +=
"<div class='user'>"+input+"</div>";

document.getElementById("userInput").value="";
}