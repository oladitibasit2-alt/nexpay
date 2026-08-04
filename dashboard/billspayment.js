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

      /*==================================
ELEMENTS
==================================*/

const categoryCards = document.querySelectorAll(".category-card");
const categorySelect = document.getElementById("billCategory");
const providerSelect = document.getElementById("provider");
const numberLabel = document.getElementById("numberLabel");
const customerNumber = document.getElementById("customerNumber");

const billForm = document.getElementById("billForm");
const paymentModal = document.getElementById("paymentModal");
const closeModal = document.getElementById("closeModal");


/*==================================
SERVICE PROVIDERS
==================================*/

const providers = {

    Electricity: [
        "IKEDC",
        "EKEDC",
        "AEDC",
        "IBEDC",
        "KEDCO"
    ],

    "Cable TV": [
        "GOtv",
        "DStv",
        "Startimes"
    ],

    Internet: [
        "Spectranet",
        "Smile",
        "MTN Fibre",
        "Airtel Fibre"
    ],

    Education: [
        "WAEC",
        "JAMB",
        "NECO",
        "School Fees"
    ],

    Betting: [
        "Bet9ja",
        "SportyBet",
        "1xBet",
        "BetKing"
    ],

    Insurance: [
        "AXA Mansard",
        "Leadway",
        "AIICO",
        "Cornerstone"
    ]

};


/*==================================
ACCOUNT LABELS
==================================*/

const labels = {

    Electricity: "Meter Number",

    "Cable TV": "Smart Card Number",

    Internet: "Customer ID",

    Education: "Registration Number",

    Betting: "User ID",

    Insurance: "Policy Number"

};


/*==================================
LOAD PROVIDERS
==================================*/

function loadProviders(category){

    providerSelect.innerHTML =
        '<option value="">Select provider</option>';

    providers[category].forEach(function(provider){

        const option =
            document.createElement("option");

        option.value = provider;

        option.textContent = provider;

        providerSelect.appendChild(option);

    });

}


/*==================================
UPDATE LABEL
==================================*/

function updateInput(category){

    numberLabel.textContent =
        labels[category];

    customerNumber.placeholder =
        "Enter " + labels[category];

}


/*==================================
CATEGORY CARD CLICK
==================================*/

categoryCards.forEach(function(card){

    card.addEventListener("click", function(){

        categoryCards.forEach(function(item){

            item.classList.remove("active");

        });

        card.classList.add("active");

        const category =
            card.querySelector("h3").textContent;

        categorySelect.value =
            category;

        loadProviders(category);

        updateInput(category);

    });

});


/*==================================
CATEGORY DROPDOWN
==================================*/

categorySelect.addEventListener(
    "change",
    function(){

        if(categorySelect.value === "")
            return;

        loadProviders(categorySelect.value);

        updateInput(categorySelect.value);

        categoryCards.forEach(function(card){

            card.classList.remove("active");

            if(
                card.querySelector("h3").textContent ===
                categorySelect.value
            ){

                card.classList.add("active");

            }

        });

    }
);


/*==================================
PAY BILL
==================================*/

billForm.addEventListener(
    "submit",
    function(event){

        event.preventDefault();

        const category =
            categorySelect.value;

        const provider =
            providerSelect.value;

        const number =
            customerNumber.value.trim();

        const amount =
            document
            .getElementById("amount")
            .value;

        if(
            category === "" ||
            provider === "" ||
            number === "" ||
            amount === ""
        ){

            alert("Please complete all fields.");

            return;

        }

        paymentModal.classList.add("show");

    }
);


/*==================================
CLOSE MODAL
==================================*/

closeModal.addEventListener(
    "click",
    function(){

        paymentModal.classList.remove("show");

        billForm.reset();

        providerSelect.innerHTML =
            '<option value="">Select provider</option>';

        numberLabel.textContent =
            "Meter / Account Number";

        customerNumber.placeholder =
            "Enter meter or account number";

        categoryCards.forEach(function(card){

            card.classList.remove("active");

        });

        categoryCards[0].classList.add("active");

    }
);


/*==================================
DEFAULT PAGE
==================================*/

window.addEventListener(
    "load",
    function(){

        categorySelect.value =
            "Electricity";

        loadProviders("Electricity");

        updateInput("Electricity");

    }
);

