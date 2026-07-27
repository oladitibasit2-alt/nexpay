const loginForm = document.getElementById("loginForm");

document.getElementById("showLogin").onclick = () => {
    signupForm.classList.remove("active");
    loginForm.classList.add("active");
};

// LOGIN
loginForm.addEventListener("submit", function(e){

    e.preventDefault();

    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    const user = JSON.parse(localStorage.getItem("user"));

    if(user && username===user.username && password===user.password){

        document.getElementById("loginMessage").style.color="#00ff99";
        document.getElementById("loginMessage").textContent="Login Successful.";

        localStorage.setItem("loggedIn","true");

        setTimeout(()=>{
            window.location.href="dashboard.html";
        },1000);

    }else{

        document.getElementById("loginMessage").style.color="red";
        document.getElementById("loginMessage").textContent="Invalid Username or Password.";

    }

});