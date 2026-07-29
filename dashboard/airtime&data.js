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

      // ==============================
// NETWORK SELECTION
// ==============================

const airtimeNetworks = document.querySelectorAll(
    ".purchase-card:first-child .network"
);

airtimeNetworks.forEach(network => {

    network.addEventListener("click", () => {

        airtimeNetworks.forEach(item => {

            item.classList.remove("active");

        });

        network.classList.add("active");

    });

});



const dataNetworks = document.querySelectorAll(
    ".purchase-card:last-child .network"
);

dataNetworks.forEach(network => {

    network.addEventListener("click", () => {

        dataNetworks.forEach(item => {

            item.classList.remove("active");

        });

        network.classList.add("active");

    });

});



// ==============================
// SUCCESS POPUP
// ==============================

const successPopup =
    document.getElementById("successMessage");

const closeSuccess =
    document.getElementById("closeSuccess");

function showSuccess(message){

    successPopup.classList.add("show");

    successPopup.querySelector("p").textContent = message;

}

closeSuccess.addEventListener("click",()=>{

    successPopup.classList.remove("show");

});



// ==============================
// BUY AIRTIME
// ==============================

const airtimeForm =
document.getElementById("airtimeForm");

airtimeForm.addEventListener("submit",function(e){

    e.preventDefault();

    const phone =
    document.getElementById("airtimePhone").value.trim();

    const amount =
    document.getElementById("airtimeAmount").value.trim();

    const activeNetwork =
    document.querySelector(
        ".purchase-card:first-child .network.active span"
    ).textContent;

    if(phone===""){

        alert("Enter phone number.");

        return;

    }

    if(phone.length!==11){

        alert("Phone number must be 11 digits.");

        return;

    }

    if(amount===""){

        alert("Enter airtime amount.");

        return;

    }

    showSuccess(

        "₦"+amount+

        " airtime purchased successfully on "

        +activeNetwork+

        "."

    );

    airtimeForm.reset();

});



// ==============================
// BUY DATA
// ==============================

const dataForm =
document.getElementById("dataForm");

dataForm.addEventListener("submit",function(e){

    e.preventDefault();

    const phone =
    document.getElementById("dataPhone").value.trim();

    const plan =
    document.getElementById("dataPlan").value;

    const activeNetwork =
    document.querySelector(
        ".purchase-card:last-child .network.active span"
    ).textContent;

    if(phone===""){

        alert("Enter phone number.");

        return;

    }

    if(phone.length!==11){

        alert("Phone number must be 11 digits.");

        return;

    }

    if(plan==="Select Data Plan"){

        alert("Select a data plan.");

        return;

    }

    showSuccess(

        plan+

        " purchased successfully on "

        +activeNetwork+

        "."

    );

    dataForm.reset();

});



// ==============================
// ONLY ALLOW NUMBERS
// ==============================

const phoneInputs =
document.querySelectorAll("input[type='tel']");

phoneInputs.forEach(input=>{

    input.addEventListener("input",()=>{

        input.value=input.value.replace(/\D/g,'');

    });

});



// ==============================
// AMOUNT FORMAT
// ==============================

const amountInput =
document.getElementById("airtimeAmount");

amountInput.addEventListener("input",()=>{

    if(amountInput.value<50){

        amountInput.style.borderColor="red";

    }

    else{

        amountInput.style.borderColor="#dbe4f0";

    }

});



// ==============================
// ENTER KEY SUBMIT
// ==============================

document.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        const active=document.activeElement;

        if(active.closest("#airtimeForm")){

            airtimeForm.requestSubmit();

        }

        if(active.closest("#dataForm")){

            dataForm.requestSubmit();

        }

    }

});

