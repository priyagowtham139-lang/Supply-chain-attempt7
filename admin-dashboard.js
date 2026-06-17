/* ==========================
ADMIN AUTH CHECK
========================== */

const isLoggedIn =
localStorage.getItem("isLoggedIn");

const role =
localStorage.getItem("role");

if(
isLoggedIn !== "true" ||
role !== "admin"
){

    alert(
    "Unauthorized Access"
    );

    window.location.href =
    "login.html";
}

/* ==========================
LOGOUT
========================== */

document
.getElementById("logoutBtn")
.addEventListener(
"click",
function(){

    localStorage.removeItem(
    "isLoggedIn"
    );

    localStorage.removeItem(
    "role"
    );

    alert(
    "Logged Out Successfully"
    );

    window.location.href =
    "login.html";
}
);

/* ==========================
CARD ANIMATION
========================== */

const cards =
document.querySelectorAll(
".card, .table-section, .inventory-section, .shipment-section, .analytics"
);

cards.forEach((card,index)=>{

    card.style.opacity="0";
    card.style.transform=
    "translateY(30px)";
    card.style.transition=
    "all .6s ease";

    setTimeout(()=>{

        card.style.opacity="1";
        card.style.transform=
        "translateY(0)";

    },index*150);

});