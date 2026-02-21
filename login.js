function checkName() {
    const name = document.querySelector('#name')
    const nameCheck = name.value.toLowerCase().trim();
    const name_para = document.querySelector('#name-para')

    name_para.textContent = ""

    if (nameCheck === "") {
        name_para.textContent = "Please enter your username"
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

function getUserData() {
    const nameInput = document.querySelector('#name').value.trim();
    const passwordInput = document.querySelector('#password').value.trim();

    const storedUser = JSON.parse(localStorage.getItem("user"))

    if (!storedUser) {
        alert('No record found , Please sign-up first');
        return;
    }

    if (nameInput === storedUser.name && passwordInput === storedUser.password) {
        alert('Login successfully')
        window.location.href = "index.html"
    }
    else {
        alert("Invalid username or password")
    }

}

const passwordInput = document.querySelector('#password')
const toggleBtn = document.querySelector('.togglePassword')

toggleBtn.addEventListener('click',function(){
    if(passwordInput.type === "password"){
        passwordInput.type = 'text'
        toggleBtn.textContent = "👁️";
    }
    else{
        passwordInput.type = 'password'
        toggleBtn.textContent = "🙈";
    }
})

const loginBtn = document.querySelector('#loginbtn');

loginBtn.addEventListener('click', function (e) {

    e.preventDefault();

    if (!(checkName() && checkPassword())) {
        return;
    }
    getUserData();
})