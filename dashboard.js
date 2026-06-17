/* ===========================
LOGIN PROTECTION
=========================== */

const isLoggedIn =
localStorage.getItem("isLoggedIn");

if(isLoggedIn !== "true"){

    window.location.href =
    "login.html";
}

/* ===========================
LOAD USER DATA
=========================== */

const userData =
JSON.parse(
localStorage.getItem("registeredUser")
);

if(userData){

    document.getElementById(
    "userName"
    ).textContent =
    userData.name;

    document.getElementById(
    "profileEmail"
    ).textContent =
    userData.email;
}

/* ===========================
LOGOUT
=========================== */

function handleLogout(){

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

/* ===========================
HAMBURGER MENU
=========================== */

const menuToggle=
document.getElementById(
"menuToggle"
);

const sidebar=
document.getElementById(
"sidebar"
);

const overlay=
document.getElementById(
"sidebarOverlay"
);

function closeSidebar(){

    sidebar.classList.remove(
    "open"
    );

    overlay.classList.remove(
    "open"
    );

    document.body.style.
    overflow="";

    const icon=
    menuToggle.querySelector("i");
    if(icon){
        icon.className=
        "fas fa-bars";
    }
}

menuToggle.addEventListener(
"click",
function(){

    const isOpen=
    sidebar.classList.toggle(
    "open"
    );

    overlay.classList.toggle(
    "open"
    );

    document.body.style.
    overflow=
    isOpen?"hidden":"";

    const icon=
    menuToggle.querySelector("i");
    if(icon){
        icon.className=
        isOpen
        ?"fas fa-times"
        :"fas fa-bars";
    }
}
);

overlay.addEventListener(
"click",
closeSidebar
);

document.getElementById(
"closeSidebar"
).addEventListener(
"click",
closeSidebar
);

document.getElementById(
"sidebarLogout"
).addEventListener(
"click",
function(e){
    e.preventDefault();
    closeSidebar();
    setTimeout(handleLogout,300);
}
);

/* ===========================
SIDEBAR NAVIGATION
=========================== */

const navItems=
document.querySelectorAll(
".sidebar li[data-page]"
);

const pages=
document.querySelectorAll(
".page"
);

navItems.forEach(item=>{

    item.addEventListener(
    "click",
    function(e){
        e.preventDefault();

        navItems.forEach(function(n){
            n.classList.remove(
            "active"
            );
        });

        item.classList.add(
        "active"
        );

        const pageId=
        "page-"+item.getAttribute(
        "data-page"
        );

        pages.forEach(function(p){
            p.classList.remove(
            "active"
            );
        });

        const target=
        document.getElementById(
        pageId
        );

        if(target){
            target.classList.add(
            "active"
            );

            animateSection(target);
        }

        closeSidebar();

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });
    }
    );
});

/* ===========================
SECTION ANIMATION
=========================== */

function animateSection(
container
){

    const cards=
    container.querySelectorAll(
    ".stat-card, .profile-card, .actions-section, .activity-section, .performance-section, .inv-stat, .data-table, .wh-card, .analytics-card, .analytics-chart-area, .profile-detail"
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

        },index*120);
    });

    if(
    container.querySelector(
    ".perf-fill"
    )
    ){
        animateBars();
        animateCounters();
    }
}

/* ===========================
PERFORMANCE COUNTER
=========================== */

function animateCounters(){

    const values=
    document.querySelectorAll(
    ".page.active .perf-value"
    );

    values.forEach(val=>{

        const target=
        parseFloat(
        val.getAttribute(
        "data-target"
        )
        );

        if(!target)return;

        const duration=2000;
        const start=performance.now();

        function update(now){

            const elapsed=
            now-start;
            const progress=
            Math.min(elapsed/duration,
            1);

            const current=
            target*progress;

            val.textContent=
            target%1===0
            ? Math.round(current)
            : current.toFixed(
            target===24.50?2:1
            );

            if(progress<1){
                requestAnimationFrame(
                update
                );
            }else{
                val.textContent=
                target%1===0
                ? Math.round(target)
                : target.toFixed(
                target===24.50?2:1
                );
            }
        }

        requestAnimationFrame(
        update
        );
    });
}

/* ===========================
PERFORMANCE BARS
=========================== */

function animateBars(){

    const fills=
    document.querySelectorAll(
    ".page.active .perf-fill"
    );

    fills.forEach(fill=>{

        const width=
        fill.getAttribute(
        "data-width"
        );

        if(!width)return;

        setTimeout(()=>{

            fill.style.width=width+"%";

        },300);
    });

    const bars=
    document.querySelectorAll(
    ".page.active .chart-bars .bar"
    );

    bars.forEach(bar=>{

        const height=
        bar.getAttribute(
        "data-height"
        );

        if(!height)return;

        setTimeout(()=>{

            bar.style.height=height+"%";

        },500);
    });
}

/* ===========================
INIT DASHBOARD
=========================== */

if(userData){

    const pName=
    document.getElementById(
    "profileName"
    );

    const pRole=
    document.getElementById(
    "profileRole"
    );

    if(pName){
        pName.textContent=
        userData.name;
    }

    if(pRole){
        pRole.textContent=
        userData.role==="admin"
        ?"Admin":"User";
    }

    const email2=
    document.getElementById(
    "profileEmail2"
    );

    if(email2){
        email2.textContent=
        userData.email;
    }
}

animateSection(
document.getElementById(
"page-dashboard"
)
);