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

 

// ======================================
// ADD NEW CARD
// ======================================

const addCardBtn =
    document.getElementById(
        "addCardBtn"
    );


addCardBtn.addEventListener(
    "click",
    function () {

        alert(
            "Your new NexPay card request has been received."
        );

    }
);
     // ======================================
// CARD MODAL
// ======================================

const cardModal =
    document.getElementById("cardModal");

const closeModal =
    document.getElementById("closeModal");

const modalDone =
    document.getElementById("modalDone");

const modalCardNumber =
    document.getElementById(
        "modalCardNumber"
    );


// Virtual Card

const virtualDetailsBtn =
    document.getElementById(
        "virtualDetailsBtn"
    );


virtualDetailsBtn.addEventListener(
    "click",
    function () {

        modalCardNumber.textContent =
            "5591 2304 5678 9012";

        cardModal.classList.add(
            "show"
        );

    }
);


// Physical Card

const physicalDetailsBtn =
    document.getElementById(
        "physicalDetailsBtn"
    );


physicalDetailsBtn.addEventListener(
    "click",
    function () {

        modalCardNumber.textContent =
            "4444 5678 1234 9012";

        cardModal.classList.add(
            "show"
        );

    }
);



// Close modal

closeModal.addEventListener(
    "click",
    function () {

        cardModal.classList.remove(
            "show"
        );

    }
);


modalDone.addEventListener(
    "click",
    function () {

        cardModal.classList.remove(
            "show"
        );

    }
);


// Close when clicking outside

cardModal.addEventListener(
    "click",
    function (event) {

        if (
            event.target === cardModal
        ) {

            cardModal.classList.remove(
                "show"
            );

        }

    }
);



// ======================================
// FREEZE VIRTUAL CARD
// ======================================

const freezeVirtual =
    document.getElementById(
        "freezeVirtual"
    );


freezeVirtual.addEventListener(
    "click",
    function () {

        if (
            freezeVirtual.classList.contains(
                "frozen"
            )
        ) {

            freezeVirtual.classList.remove(
                "frozen"
            );

            freezeVirtual.innerHTML =
                '<i class="fa-solid fa-snowflake"></i> Freeze';

            alert(
                "Your virtual card is now active."
            );

        } else {

            freezeVirtual.classList.add(
                "frozen"
            );

            freezeVirtual.innerHTML =
                '<i class="fa-solid fa-lock"></i> Unfreeze';

            alert(
                "Your virtual card has been frozen."
            );

        }

    }
);



// ======================================
// FREEZE PHYSICAL CARD
// ======================================

const freezePhysical =
    document.getElementById(
        "freezePhysical"
    );


freezePhysical.addEventListener(
    "click",
    function () {

        if (
            freezePhysical.classList.contains(
                "frozen"
            )
        ) {

            freezePhysical.classList.remove(
                "frozen"
            );

            freezePhysical.innerHTML =
                '<i class="fa-solid fa-snowflake"></i> Freeze';

            alert(
                "Your physical card is now active."
            );

        } else {

            freezePhysical.classList.add(
                "frozen"
            );

            freezePhysical.innerHTML =
                '<i class="fa-solid fa-lock"></i> Unfreeze';

            alert(
                "Your physical card has been frozen."
            );

        }

    }
);




