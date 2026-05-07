function togglePassword(id){
    let input = document.getElementById(id);

    if(input.type === "password"){
        input.type = "text";
    } else {
        input.type = "password";
    }
}

function checkPassword(){
    let name = document.getElementById("fullName").value;
    let email = document.getElementById("regEmail").value;
    let pass = document.getElementById("password").value;
    let confirmPass = document.getElementById("confirmPassword").value;

    if(name === "" || email === "" || pass === "" || confirmPass === ""){
        alert("Please fill all details ❌");
        return;
    }

    if(pass !== confirmPass){
        alert("Password Not Match ❌");
        return;
    }

    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", pass);

    alert("Registration Successful ✅");
    window.location.href = "index.html";
}
function loginUser(){
    let email = document.getElementById("email").value;
    let password = document.getElementById("loginPassword").value;

    let savedEmail = localStorage.getItem("userEmail");
    let savedPassword = localStorage.getItem("userPassword");

    if(email === "" || password === ""){
        alert("Please fill all details ❌");
    }
    else if(email === savedEmail && password === savedPassword){
        alert("Login Successful ✅");
        window.location.href = "home.html";
    }
    else{
        alert("Invalid Email or Password ❌");
    }
}
window.onload = function(){
    let name = localStorage.getItem("userName");
    let text = document.getElementById("welcomeText");

    if(text && name){
        text.innerHTML = "Welcome " + name + " 🎉";
    }
}

function logoutUser(){
    window.location.href = "index.html";
}