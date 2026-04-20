document.getElementById("serviceForm")?.addEventListener("submit", function(event){

event.preventDefault();

const title = document.getElementById("title").value;
const description = document.getElementById("description").value;
const priority = document.getElementById("priority").value;

const request = {
title: title,
description: description,
priority: priority,
status: "Pending"
};

document.getElementById("serviceForm")?.addEventListener("submit", async function(event){

event.preventDefault();

const title = document.getElementById("title").value;
const description = document.getElementById("description").value;
const priority = document.getElementById("priority").value;

try {
    const response = await fetch("https://service-optimization-tool.onrender.com/api/service", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            description,
            priority,
            status: "Pending"
        })
    });

    const data = await response.json();

    if(response.ok){
        alert("Service Request Submitted");
        document.getElementById("serviceForm").reset();
    } else {
        alert("Error submitting request");
    }

} catch (error) {
    alert("Server error");
}
});

requests.push(request);

localStorage.setItem("requests", JSON.stringify(requests));

alert("Service Request Submitted");

document.getElementById("serviceForm").reset();

});

// LOGIN VALIDATION

document.getElementById("loginForm")?.addEventListener("submit", function(event){

event.preventDefault(); // prevent page refresh

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

// Example credentials
document.getElementById("loginForm")?.addEventListener("submit", async function(event){

event.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

try {
    const response = await fetch("https://service-optimization-tool.onrender.com/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if(response.ok){
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    } else {
        alert(data.message || "Login Failed");
    }

} catch (error) {
    alert("Error connecting to server");
}
});

if(email === validEmail && password === validPassword){

alert("Login Successful!");

window.location.href = "dashboard.html";

}
else{

alert("Invalid Email or Password");

}

});