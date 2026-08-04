/*==========================================
    NEXPAY SEND MONEY JAVASCRIPT
==========================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==============================
        TRANSFER TYPE
    ==============================*/

    const typeCards = document.querySelectorAll(".type-card");

    typeCards.forEach(card => {

        card.addEventListener("click", () => {

            typeCards.forEach(c => c.classList.remove("active"));

            card.classList.add("active");

            card.querySelector("input").checked = true;

        });

    });



    /*==============================
        ACCOUNT VERIFICATION
    ==============================*/

    const accountNumber = document.getElementById("accountNumber");
    const accountName = document.getElementById("accountName");

    accountNumber.addEventListener("keyup", () => {

        if(accountNumber.value.length === 10){

            accountName.value = "Verifying...";

            setTimeout(()=>{

                accountName.value = "John Doe";

            },1000);

        }else{

            accountName.value = "";

        }

    });



    /*==============================
        BENEFICIARIES
    ==============================*/

    const beneficiaries = document.querySelectorAll(".beneficiary-card");

    beneficiaries.forEach(card=>{

        if(card.classList.contains("add-card")) return;

        card.addEventListener("click",()=>{

            document.getElementById("bank").value =
            card.dataset.bank;

            accountNumber.value =
            card.dataset.account;

            accountName.value =
            card.dataset.name;

        });

    });



    /*==============================
        SHOW / HIDE PIN
    ==============================*/

    const pinInput = document.getElementById("transactionPin");
    const togglePin = document.getElementById("togglePin");

    togglePin.addEventListener("click",()=>{

        if(pinInput.type==="password"){

            pinInput.type="text";

            togglePin.classList.remove("fa-eye");

            togglePin.classList.add("fa-eye-slash");

        }else{

            pinInput.type="password";

            togglePin.classList.remove("fa-eye-slash");

            togglePin.classList.add("fa-eye");

        }

    });



    /*==============================
        FORM SUBMIT
    ==============================*/

    const form = document.getElementById("transferForm");

    form.addEventListener("submit",(e)=>{

        e.preventDefault();

        const bank = document.getElementById("bank").value;
        const amount = document.getElementById("amount").value;
        const pin = pinInput.value;

        if(bank==="Select Bank"){

            alert("Please select a bank.");

            return;

        }

        if(accountNumber.value.length !==10){

            alert("Enter a valid account number.");

            return;

        }

        if(amount==="" || Number(amount)<=0){

            alert("Enter a valid amount.");

            return;

        }

        if(pin.length!==4){

            alert("Enter your 4-digit transaction PIN.");

            return;

        }

        const button=document.querySelector(".continue-btn");

        button.disabled=true;

        button.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> Processing...';

        setTimeout(()=>{

            button.disabled=false;

            button.innerHTML='Continue <i class="fa-solid fa-arrow-right"></i>';

            showSuccess();

        },2000);

    });



    /*==============================
        SUCCESS MODAL
    ==============================*/

    function showSuccess(){

        const modal=document.createElement("div");

        modal.className="transfer-success";

        modal.innerHTML=`

            <div class="success-card">

                <i class="fa-solid fa-circle-check"></i>

                <h2>Transfer Successful</h2>

                <p>Your transfer has been completed successfully.</p>

                <button id="closeSuccess">

                    Done

                </button>

            </div>

        `;

        document.body.appendChild(modal);

        document.getElementById("closeSuccess")

        .addEventListener("click",()=>{

            modal.remove();

            form.reset();

            accountName.value="";

            pinInput.type="password";

            togglePin.classList.remove("fa-eye-slash");

            togglePin.classList.add("fa-eye");

        });

    }



    /*==============================
        SAVE BENEFICIARY
    ==============================*/

    const saveBeneficiary=document.getElementById("saveBeneficiary");

    saveBeneficiary.addEventListener("change",()=>{

        if(saveBeneficiary.checked){

            console.log("Beneficiary will be saved.");

        }else{

            console.log("Beneficiary won't be saved.");

        }

    });

});