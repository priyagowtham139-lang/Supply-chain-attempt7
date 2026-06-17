/* =====================================
PASSWORD EYE TOGGLE
===================================== */

const passwordInput =
document.getElementById("password");

const togglePassword =
document.getElementById("togglePassword");

togglePassword.addEventListener(
"click",

function(){

if(passwordInput.type==="password"){

passwordInput.type="text";

this.innerHTML=
'<i class="fa-solid fa-eye-slash"></i>';

}

else{

passwordInput.type="password";

this.innerHTML=
'<i class="fa-solid fa-eye"></i>';

}

}
);

/* =====================================
LOGIN FORM
===================================== */

const loginForm =
document.getElementById("loginForm");

loginForm.addEventListener(

"submit",

function(e){

e.preventDefault();


/* EMAIL */

const email=

document
.getElementById("email")

.value

.trim()

.toLowerCase();


/* PASSWORD */

const password=

document
.getElementById("password")

.value;


/* GMAIL VALIDATION */

const gmailPattern=

/^[a-zA-Z0-9._%+-]+@gmail\.com$/;


if(

!gmailPattern.test(email)

){

alert(

"Please enter a valid email address."

);

document
.getElementById("email")
.focus();

return;

}


/* FETCH REGISTERED USER */

const storedUser=

JSON.parse(

localStorage.getItem(

"registeredUser"

)

);


/* ACCOUNT CHECK */

if(

!storedUser

){

alert(

"No account found. Please Signup first."

);

window.location.href=

"signup.html";

return;

}


/* LOGIN VALIDATION */

if(

email===storedUser.email

&&

password===storedUser.password

){


/* STORE LOGIN STATUS */

localStorage.setItem(

"isLoggedIn",

"true"

);


/* STORE USER ROLE */

localStorage.setItem(

"userRole",

storedUser.role

);


/* REDIRECT */

if(

storedUser.role==="admin"

){

window.location.replace(

"admin-dashboard.html"

);

}

else{

window.location.replace(

"dashboard.html"

);

}

}


else{

alert(

"Invalid Email or Password."

);

}

}

);



/* =====================================
EMAIL VALIDATION ON BLUR
===================================== */

const emailInput=

document.getElementById("email");


emailInput.addEventListener(

"blur",

function(){

const email=

this.value

.trim()

.toLowerCase();


if(

email!=="" &&

!email.endsWith("@gmail.com")

){

alert(

"Please enter a valid email address."

);

this.value="";

this.focus();

}

}

);