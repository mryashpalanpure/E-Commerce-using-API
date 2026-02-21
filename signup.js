function checkName() {
    const name = document.querySelector('#name')
    const nameCheck = name.value.toLowerCase().trim()
    const name_para = document.querySelector('#name-para')

    name_para.textContent = ""

    if (nameCheck === "") {
        name_para.textContent = "Please enter your name"
        name_para.style.color = "red"
        name.focus()
        return false
    }
    if (/[0-9]/.test(nameCheck)) {
        name_para.textContent = "Please enter valid name only letters allowed"
        name_para.style.color = "red"
        name.focus()
        return false
    }
    else {
        console.log(`Your name is ${nameCheck}`);
        name_para.textContent = "";
        return true;
    }
}

function checkEmail() {
    const email = document.querySelector('#email');
    const email_para = document.querySelector('#email-para')
    const emailCheck = email.value.trim()

    email_para.textContent = ""

    if (emailCheck === "") {
        email_para.textContent = "Please enter your email"
        email_para.style.color = "red"
        email.focus()
        return false
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailCheck)) {
        email_para.textContent = "Please enter valid email"
        email_para.style.color = "red"
        email.focus()
        return false
    }

    else {
        console.log(`Your email is ${emailCheck}`);
        return true;
    }
}

function checkPassword() {
    const password = document.querySelector('#password')
    const password_para = document.querySelector('#password-para')
    const passwordCheck = password.value.trim()

    password_para.textContent = ""

    if (passwordCheck === "") {
        password_para.textContent = "Please enter your password";
        password_para.style.color = "red";
        password.focus()
        return false;
    }

    if (passwordCheck.length < 8) {
        password_para.textContent = "Password must be 8 characters long";
        password_para.style.color = "red";
        password.focus()
        return false;
    }

    if (!/[A-Z]/.test(passwordCheck)) {
        password_para.textContent = "Password must be contains at least one uppercase letter";
        password_para.style.color = "red";
        password.focus()
        return false;
    }

    if (!/[a-z]/.test(passwordCheck)) {
        password_para.textContent = "Password must be contains at least one lowercase letter";
        password_para.style.color = "red";
        password.focus()
        return false;
    }
    if (!/[0-9]/.test(passwordCheck)) {
        password_para.textContent = "Password must be contains at least one digit";
        password_para.style.color = "red";
        password.focus()
        return false;
    }
    if (!/[!@#$%^&*]/.test(passwordCheck)) {
        password_para.textContent = "Password must be contains at least one special character";
        password_para.style.color = "red";
        password.focus()
        return false;
    }
    else {
        console.log(`Your password is ${passwordCheck}`);
        return true;
    }
}

function confrimPasswordCheck() {
    const password = document.querySelector('#password').value.trim()
    const confirmPassword = document.querySelector('#confirmPass')
    const checkPasswordAgain = confirmPassword.value.trim();

    const confirmpassword_para = document.querySelector('#confirmpassword-para')
    confirmpassword_para.textContent = ""

    if (checkPasswordAgain === "") {
        confirmpassword_para.textContent = "Please re-enter the password";
        confirmpassword_para.style.color = "red";
        confirmPassword.focus();
        return false;
    }
    if (checkPasswordAgain !== password) {
        confirmpassword_para.textContent = "Password don't match"
        confirmpassword_para.style.color = "red";
        confirmPassword.focus();
        return false;
    }
    else {
        console.log(`Your confirm password is ${confirmPassword}`);
        return true;
    }
}

function saveUserdata() {
    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const password = document.querySelector('#password').value.trim();

    const user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successfully")
}

const passwordInput = document.querySelector('.passwords')
const togglePass = document.querySelector('.togglePassword')

togglePass.addEventListener('click',function(){
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
        togglePass.textContent = "👁️";
    }
    else{
        passwordInput.type = "password"
        togglePass.textContent = "🙈"
    }
})

const inputPass = document.querySelector('#confirmPass')
const inputToggle = document.querySelector('#confirmToggle')

inputToggle.addEventListener('click',function(){
    if(inputPass.type === "password"){
        inputPass.type = "text";
        inputToggle.textContent = "👁️";
    }
    else{
        inputPass.type = "password"
        inputToggle.textContent = "🙈"
    }
})


const createAccoutButton = document.querySelector('.btn')
createAccoutButton.addEventListener('click', function (e) {
    e.preventDefault();

    if (checkName() && checkEmail() && checkPassword() && confrimPasswordCheck()) {
        saveUserdata();
        window.location.href = "login.html"
        return;
    }
    else {
        console.log("Something is invalid");
    }
})
