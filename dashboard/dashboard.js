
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
            link === "savings.html"
            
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

        //    MAIN CONTENT totalBalance


        const toggleTotalBalance =
    document.getElementById("toggleTotalBalance");

const totalBalance =
    document.getElementById("totalBalance");

const actualTotalBalance =
    "₦142,580.42";

const hiddenTotalBalance =
    "₦••••••••";

toggleTotalBalance.addEventListener(
    "click",
    function () {

        if (
            totalBalance.textContent.trim()
            === actualTotalBalance
        ) {

            totalBalance.textContent =
                hiddenTotalBalance;

            toggleTotalBalance.classList.remove(
                "fa-eye"
            );

            toggleTotalBalance.classList.add(
                "fa-eye-slash"
            );

        } else {

            totalBalance.textContent =
                actualTotalBalance;

            toggleTotalBalance.classList.remove(
                "fa-eye-slash"
            );

            toggleTotalBalance.classList.add(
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


      
      
      // REFER NOW BUTTON

      const referButton = document.querySelector(".refer-card button");

      if (referButton) {
        referButton.addEventListener("click", function () {
          alert("Your referral link will be generated soon.");
        });
      }


                //   =================SEND-MONEY MODAL====================
                        

     document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("quickTransferForm");

    const accountNumber = document.getElementById("quickAccount");

    const accountName = document.getElementById("quickAccountName");

    const verifyIcon = document.getElementById("verifyIcon");

    const pin = document.getElementById("quickPin");

    const togglePin = document.getElementById("toggleQuickPin");

    const successModal = document.getElementById("transferSuccess");

    const closeSuccess = document.getElementById("closeSuccess");

    const quickTransfer = document.getElementById("quickTransfer");


    /*===========================
        VERIFY ACCOUNT
    ===========================*/

    accountNumber.addEventListener("input", () => {

        if(accountNumber.value.length === 10){

            accountName.value = "Oladiti Dolapo";

            verifyIcon.style.display = "block";

        }else{

            accountName.value = "";

            verifyIcon.style.display = "none";

        }

    });


    /*===========================
        SHOW / HIDE PIN
    ===========================*/

    togglePin.addEventListener("click", () => {

        if(pin.type === "password"){

            pin.type = "text";

            togglePin.classList.replace("fa-eye","fa-eye-slash");

        }else{

            pin.type = "password";

            togglePin.classList.replace("fa-eye-slash","fa-eye");

        }

    });


    /*===========================
        SEND MONEY
    ===========================*/

    form.addEventListener("submit",(e)=>{

        e.preventDefault();

        if(document.getElementById("quickBank").value===""){

            alert("Select a bank.");

            return;

        }

        if(accountNumber.value.length!==10){

            alert("Enter a valid account number.");

            return;

        }

        if(document.getElementById("quickAmount").value===""){

            alert("Enter an amount.");

            return;

        }

        if(pin.value.length!==4){

            alert("Enter your 4-digit PIN.");

            return;

        }

        /* Close the Quick Transfer popover */

        quickTransfer.hidePopover();

        /* Open Success Modal */

        setTimeout(()=>{

            successModal.classList.add("show");

        },200);

    });


    /*===========================
        DONE BUTTON
    ===========================*/

    closeSuccess.addEventListener("click",()=>{

        successModal.classList.remove("show");

        form.reset();

        accountName.value="";

        verifyIcon.style.display="none";

        pin.type="password";

        togglePin.classList.remove("fa-eye-slash");

        togglePin.classList.add("fa-eye");

    });

});


            //    ===================ADD-MONEY MODAL=================

document.addEventListener("DOMContentLoaded", () => {

    /*=========================================
        ELEMENTS
    =========================================*/

    const addMoneyForm = document.getElementById("addMoneyForm");

    const methodCards = document.querySelectorAll(".method-card");

    const togglePin = document.getElementById("toggleFundPin");

    const pinInput = document.getElementById("fundPin");

    const amountInput = document.getElementById("fundAmount");

    const bankModal = document.getElementById("bankTransferModal");

    const cardModal = document.getElementById("cardPaymentModal");

    const successModal = document.getElementById("fundSuccess");

    const bankAmount = document.getElementById("bankAmount");

    const successAmount = document.getElementById("successAmount");

    const copyBtn = document.getElementById("copyAccount");

    const accountNumber = document.getElementById("virtualAccount");



    /*=========================================
        FUNDING METHOD
    =========================================*/

    methodCards.forEach(card => {

        card.addEventListener("click", () => {

            methodCards.forEach(item => {

                item.classList.remove("active");

                item.querySelector("input").checked = false;

            });

            card.classList.add("active");

            card.querySelector("input").checked = true;

        });

    });



    /*=========================================
        SHOW / HIDE PIN
    =========================================*/

    togglePin.addEventListener("click", () => {

        if(pinInput.type === "password"){

            pinInput.type = "text";

            togglePin.classList.replace("fa-eye","fa-eye-slash");

        }

        else{

            pinInput.type = "password";

            togglePin.classList.replace("fa-eye-slash","fa-eye");

        }

    });

/*=========================================
    CONTINUE BUTTON
=========================================*/

addMoneyForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    if(amountInput.value===""){

        alert("Please enter an amount.");

        return;

    }

    if(pinInput.value.length!==4){

        alert("Enter your 4-digit PIN.");

        return;

    }

    bankAmount.textContent =
        "₦" + Number(amountInput.value).toLocaleString();

    successAmount.textContent =
        "₦" + Number(amountInput.value).toLocaleString();

    const activeMethod =
        document.querySelector(".method-card.active");

    document.getElementById("addMoneyPopover").hidePopover();

    setTimeout(()=>{

        if(activeMethod.dataset.method==="bank"){

            bankModal.classList.add("show");

        }else{

            cardModal.classList.add("show");

        }

    },250);

});



/*=========================================
    COPY ACCOUNT NUMBER
=========================================*/

copyBtn.addEventListener("click",()=>{

    navigator.clipboard.writeText(accountNumber.textContent);

    copyBtn.innerHTML='<i class="fa-solid fa-check"></i>';

    setTimeout(()=>{

        copyBtn.innerHTML='<i class="fa-regular fa-copy"></i>';

    },1500);

});



/*=========================================
    CLOSE BANK MODAL
=========================================*/

document.getElementById("closeBankModal")

.addEventListener("click",()=>{

    bankModal.classList.remove("show");

});



/*=========================================
    CLOSE CARD MODAL
=========================================*/

document.getElementById("closeCardModal")

.addEventListener("click",()=>{

    cardModal.classList.remove("show");

});



/*=========================================
    BANK TRANSFER SUCCESS
=========================================*/

document.getElementById("paymentReceived")

.addEventListener("click",()=>{

    bankModal.classList.remove("show");

    setTimeout(()=>{

        successModal.classList.add("show");

    },250);

});



/*=========================================
    CARD PAYMENT SUCCESS
=========================================*/

document.getElementById("cardForm")

.addEventListener("submit",(e)=>{

    e.preventDefault();

    cardModal.classList.remove("show");

    setTimeout(()=>{

        successModal.classList.add("show");

    },250);

});

/*=========================================
    FINISH
=========================================*/

const finishFunding = document.getElementById("finishFunding");

finishFunding.addEventListener("click", function(){

    successModal.classList.remove("show");

    bankModal.classList.remove("show");

    cardModal.classList.remove("show");

    addMoneyForm.reset();

    pinInput.type = "password";

    togglePin.classList.remove("fa-eye-slash");

    togglePin.classList.add("fa-eye");

    methodCards.forEach(card => {

        card.classList.remove("active");

        card.querySelector("input").checked = false;

    });

    methodCards[0].classList.add("active");

    methodCards[0].querySelector("input").checked = true;

});


});