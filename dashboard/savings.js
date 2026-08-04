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

      /*=================================
NEXPAY SAVINGS PAGE
=================================*/

const saveNowBtn = document.getElementById("saveNowBtn");
const balance = document.getElementById("balanceAmount");
const depositButtons = document.querySelectorAll(".deposit");
const withdrawButtons = document.querySelectorAll(".withdraw");
const actionCards = document.querySelectorAll(".action-card");
const eyeIcon = document.getElementById("toggleBalance");

let balanceVisible = true;

/*=====================================
SHOW / HIDE SAVINGS BALANCE
=====================================*/

const balance = document.getElementById("savingsBalance");
const toggleIcon = document.getElementById("toggleBalance");

let balanceVisible = true;
const originalBalance = balance.textContent;

toggleIcon.addEventListener("click", () => {

    if (balanceVisible) {

        balance.textContent = "₦ ******";

        toggleIcon.classList.remove("fa-eye");
        toggleIcon.classList.add("fa-eye-slash");

    } else {

        balance.textContent = originalBalance;

        toggleIcon.classList.remove("fa-eye-slash");
        toggleIcon.classList.add("fa-eye");

    }

    balanceVisible = !balanceVisible;

});


/*=================================
SAVE NOW BUTTON
=================================*/

if (saveNowBtn) {

    saveNowBtn.addEventListener("click", () => {

        alert("Redirecting to Create Savings Plan...");

    });

}


/*=================================
DEPOSIT BUTTONS
=================================*/

depositButtons.forEach(button => {

    button.addEventListener("click", () => {

        const plan = button.closest(".plan-card")
            .querySelector("h3").textContent;

        alert("Deposit into " + plan);

    });

});


/*=================================
WITHDRAW BUTTONS
=================================*/

withdrawButtons.forEach(button => {

    button.addEventListener("click", () => {

        const plan = button.closest(".plan-card")
            .querySelector("h3").textContent;

        alert("Withdraw from " + plan);

    });

});


/*=================================
QUICK ACTIONS
=================================*/

actionCards.forEach(card => {

    card.addEventListener("click", () => {

        const action = card.dataset.action;

        switch (action) {

            case "goal":
                alert("Create New Savings Goal");
                break;

            case "deposit":
                alert("Quick Deposit");
                break;

            case "withdraw":
                alert("Withdraw Funds");
                break;

            case "autosave":
                alert("Auto Save Settings");
                break;

            default:
                alert("Feature Coming Soon");

        }

    });

});


/*=================================
PROGRESS BAR ANIMATION
=================================*/

window.addEventListener("load", () => {

    document.querySelectorAll(".progress-bar").forEach(bar => {

        const width = bar.dataset.width;

        bar.style.width = "0";

        setTimeout(() => {

            bar.style.transition = "width 1.2s ease";

            bar.style.width = width;

        }, 300);

    });

});


/*=================================
CARD HOVER EFFECT
=================================*/

const cards = document.querySelectorAll(".plan-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});


/*=================================
SUMMARY CARD ANIMATION
=================================*/

const summaryCards = document.querySelectorAll(".summary-card");

summaryCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-5px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

      

      