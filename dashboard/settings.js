// MOBILE SIDEBAR
      const menuBtn = document.getElementById("menuBtn");

      const sidebar = document.getElementById("sidebar");

      if (menuBtn) {
        menuBtn.addEventListener("click", function () {
          sidebar.classList.toggle("show");
        });
      }

      // NAVIGATION ACTIVE STATE
document.querySelectorAll(".nav-item").forEach(item => {

    item.addEventListener("click", function(e) {

        const link = this.getAttribute("href");

        // Allow real HTML pages to navigate normally
        if (
            link === "dashboard.html" ||
            link === "accounts.html" ||
            link === "transactions.html"||
            link === "cards.html"||
            link === "beneficiaries.html"||
            link === "airtime&data.html"||
            link === "billspayment.html"||
            link === "savings.html"||
            link === "settings.html"

        ) {
            return;
        }

        e.preventDefault();

    });

});

        // ASIDE accountBalance

      const toggleBalance =
    document.getElementById("toggleBalance");

const accountBalance =
    document.getElementById("accountBalance");

const actualBalance =
    "₦142,580.42";

const hiddenBalance =
    "₦••••••••";

toggleBalance.addEventListener(
    "click",
    function () {

        if (
            accountBalance.textContent.trim()
            === actualBalance
        ) {

            accountBalance.textContent =
                hiddenBalance;

            toggleBalance.classList.remove(
                "fa-eye"
            );

            toggleBalance.classList.add(
                "fa-eye-slash"
            );

        } else {

            accountBalance.textContent =
                actualBalance;

            toggleBalance.classList.remove(
                "fa-eye-slash"
            );

            toggleBalance.classList.add(
                "fa-eye"
            );

        }

    }
);


      // LOGOUT

      const logoutBtn = document.getElementById("logoutBtn");

      if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {

            window.location.href = "index.html";
          }
        );
      }

      /*=========================================
NEXPAY SETTINGS PAGE
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=====================================
    SAVE PROFILE
    =====================================*/

    const profileForm = document.querySelector(".profile-form");

    if (profileForm) {

        profileForm.addEventListener("submit", (e) => {

            e.preventDefault();

            alert("Profile updated successfully.");

        });

    }


    /*=====================================
    SAVE SETTINGS
    =====================================*/

    const saveSettingsBtn = document.getElementById("saveSettingsBtn");

    if (saveSettingsBtn) {

        saveSettingsBtn.addEventListener("click", () => {

            saveSettingsBtn.innerHTML = "Saving...";

            saveSettingsBtn.disabled = true;

            setTimeout(() => {

                saveSettingsBtn.innerHTML = "Save Settings";

                saveSettingsBtn.disabled = false;

                alert("Settings saved successfully.");

            },1500);

        });

    }


    /*=====================================
    CAMERA BUTTON
    =====================================*/

    const cameraBtn = document.querySelector(".camera-btn");

    if(cameraBtn){

        cameraBtn.addEventListener("click",()=>{

            alert("Choose a profile picture.");

        });

    }


    /*=====================================
    THEME SELECT
    =====================================*/

    const themeSelect = document.querySelector("#theme");

    if(themeSelect){

        themeSelect.addEventListener("change",()=>{

            if(themeSelect.value==="Dark"){

                document.body.classList.add("dark-theme");

            }else{

                document.body.classList.remove("dark-theme");

            }

        });

    }


    /*=====================================
    TOGGLE SWITCHES
    =====================================*/

    const switches=document.querySelectorAll(".switch input");

    switches.forEach(toggle=>{

        toggle.addEventListener("change",()=>{

            const settingName=toggle
            .closest(".setting-row")
            .querySelector("span").textContent;

            console.log(settingName+" changed");

        });

    });


    /*=====================================
    ACCOUNT BOXES
    =====================================*/

    const accountBoxes=document.querySelectorAll(".account-box");

    accountBoxes.forEach(box=>{

        box.addEventListener("click",()=>{

            const title=box.querySelector("h3").textContent;

            alert(title);

        });

    });


    /*=====================================
    INPUT FOCUS EFFECT
    =====================================*/

    const inputs=document.querySelectorAll("input");

    inputs.forEach(input=>{

        input.addEventListener("focus",()=>{

            input.parentElement.classList.add("active");

        });

        input.addEventListener("blur",()=>{

            input.parentElement.classList.remove("active");

        });

    });


    /*=====================================
    CARD HOVER
    =====================================*/

    const cards=document.querySelectorAll(".settings-card");

    cards.forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.style.transform="translateY(-5px)";

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform="translateY(0px)";

        });

    });


    /*=====================================
    BUTTON RIPPLE EFFECT
    =====================================*/

    const buttons=document.querySelectorAll("button");

    buttons.forEach(button=>{

        button.addEventListener("click",(e)=>{

            const circle=document.createElement("span");

            const diameter=Math.max(button.clientWidth,button.clientHeight);

            circle.style.width=diameter+"px";
            circle.style.height=diameter+"px";

            circle.style.left=e.offsetX-diameter/2+"px";
            circle.style.top=e.offsetY-diameter/2+"px";

            circle.classList.add("ripple");

            const ripple=button.getElementsByClassName("ripple")[0];

            if(ripple){

                ripple.remove();

            }

            button.appendChild(circle);

        });

    });


    /*=====================================
    PROFILE IMAGE ANIMATION
    =====================================*/

    const avatar=document.querySelector(".avatar-circle");

    if(avatar){

        avatar.addEventListener("mouseenter",()=>{

            avatar.style.transform="scale(1.05)";

        });

        avatar.addEventListener("mouseleave",()=>{

            avatar.style.transform="scale(1)";

        });

    }

});