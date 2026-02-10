function loginSignIn() {
    document.getElementById("up").style.display="none";
    document.getElementById("in").style.display="flex";

}
function loginSignUp() {
    document.getElementById("up").style.display="flex";
    document.getElementById("in").style.display="none";

}
function signUp(){
    const username = document.getElementById("Uusername").value;
    const password = document.getElementById("Upassword").value;
    const C_password = document.getElementById("UCpassword").value;
    if (C_password === password && username !== "" && password !== "") {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", `SignUp?user=${username}&pass=${password}`);
        xhr.onload = () => {
            if (xhr.status === 200 && xhr.readyState === 4) {
                console.log("success");
                if (xhr.responseText === "Existing") {
                    console.log("existing");
                    document.getElementById("error").innerHTML = `<img src='accept.png' alt=''><h3>Account already exists!!</h3>`;
                } else if (xhr.responseText === "Success") {
                    console.log("successful");
                    document.getElementById("error").innerHTML = `<img src='accept.png' alt=''><h3>SignUp Successful!!</h3>`;
                     setTimeout (() => {
                         location.reload();
                     },2000);
                } else {
                    document.getElementById("error").innerHTML = `<img src='cross.png' alt=''><h3>Error signing up. Pls try again later</h3>`;
                }
            } else {
                document.getElementById("error").innerHTML = `<img src='cross.png' alt=''><h3>Error signing up. Pls try again later</h3>`;
            }
        }
        xhr.send();
    } else {
        if (username === "" || password === "") {
            document.getElementById("error").innerHTML = `<img src='cross.png' alt=''><h3>Fill the form completely!!</h3>`;
        } else {
            document.getElementById("error").innerHTML = `<img src='cross.png' alt=''><h3>Confirm password not matching!</h3>`;
        }
    }
    setTimeout(() => {
        document.getElementById("error").style.opacity = "1";
        document.getElementById("error").style.top = "0px";
    }, 500);
    setTimeout(() => {
        document.getElementById("error").style.transition = "0.5s";
        document.getElementById("error").style.opacity = "0";
        document.getElementById("error").style.top = "-30px";
    }, 1000);

}
function signIn() {
    const username = document.getElementById("Iusername").value;
    const password = document.getElementById("Ipassword").value;
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `SignIn?user=${username}&pass=${password}`, true);
    xhr.onload = () => {
        console.log(xhr.responseText);
        if (username === "" || password === "") {
            document.getElementById("error").innerHTML = `<img src='cross.png' alt=''><h3>Fill the form completely!!</h3>`;
        } else {
            if (xhr.status === 200 && xhr.readyState === 4) {
                if (xhr.responseText === "1") {
                    document.getElementById("error").innerHTML = `<img src='cross.png' alt=''><h3>invalid username or password!!</h3>`;
                }
                else if (xhr.responseText === "0"){
                    document.getElementById("error").innerHTML = `<img src='accept.png' alt=''><h3>SignIn Successful!!</h3>`;
                    document.cookie = `username=${encodeURIComponent(username)}`;
                    setTimeout(() => {
                  		 location.replace("http://localhost:8082/StocksDB/DashboardPg.html");
                    }, 2000);
                }
                else{
                    document.getElementById("error").innerHTML = `<img src='cross.png' alt=''><h3>SignIn Failed!!</h3>`;
                }
            } else {
                document.getElementById("error").innerHTML = `<img src='cross.png' alt=''><h3>Error Signing In. Please try again later!!</h3>`;
            }
        }
        setTimeout(() => {
            document.getElementById("error").style.opacity = "1";
            document.getElementById("error").style.top = "0px";
        }, 500);
        setTimeout(() => {
            document.getElementById("error").style.transition = "0.5s";
            document.getElementById("error").style.opacity = "0";
            document.getElementById("error").style.top = "-30px";
        }, 1000);
    }
    xhr.send();
}