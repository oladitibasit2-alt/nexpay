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

      document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // ELEMENTS
    // ==========================

    const searchInput = document.getElementById("tableSearch");
    const bankFilter = document.getElementById("bankFilter");
    const statusFilter = document.getElementById("statusFilter");

    const tableBody = document.getElementById("beneficiaryTable");
    const rows = tableBody.querySelectorAll("tr");

    const addBtn = document.getElementById("addBeneficiaryBtn");
    const modal = document.getElementById("beneficiaryModal");
    const closeBtn = document.getElementById("closeModal");
    const form = document.getElementById("beneficiaryForm");

    const exportBtn = document.getElementById("exportBtn");



    // ==========================
    // SEARCH
    // ==========================

    function filterTable() {

        const search = searchInput.value.toLowerCase();
        const bank = bankFilter.value;
        const status = statusFilter.value;

        rows.forEach(row => {

            const name = row.dataset.name.toLowerCase();
            const rowBank = row.dataset.bank;
            const rowStatus = row.dataset.status;

            const searchMatch = name.includes(search);
            const bankMatch = bank === "all" || rowBank === bank;
            const statusMatch = status === "all" || rowStatus === status;

            if (searchMatch && bankMatch && statusMatch) {

                row.style.display = "";

            } else {

                row.style.display = "none";

            }

        });

    }

    searchInput.addEventListener("keyup", filterTable);
    bankFilter.addEventListener("change", filterTable);
    statusFilter.addEventListener("change", filterTable);



    // ==========================
    // MODAL
    // ==========================

    addBtn.addEventListener("click", () => {

        modal.classList.add("show");

    });

    closeBtn.addEventListener("click", () => {

        modal.classList.remove("show");

    });

    window.addEventListener("click", (e) => {

        if (e.target === modal) {

            modal.classList.remove("show");

        }

    });



    // ==========================
    // ADD BENEFICIARY
    // ==========================

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const name = document.getElementById("beneficiaryName").value;
        const bank = document.getElementById("beneficiaryBank").value;
        const account = document.getElementById("beneficiaryAccount").value;

        if(account.length !== 10){

            alert("Account number must be 10 digits.");

            return;

        }

        const initials = name
            .split(" ")
            .map(word => word.charAt(0))
            .join("")
            .substring(0,2)
            .toUpperCase();

        const row = document.createElement("tr");

        row.dataset.name = name;
        row.dataset.bank = bank;
        row.dataset.status = "Active";

        row.innerHTML = `

        <td>

            <div class="beneficiary-info">

                <div class="avatar blue-avatar">

                    ${initials}

                </div>

                <div>

                    <strong>${name}</strong>

                    <span class="personal">Personal</span>

                </div>

            </div>

        </td>

        <td>

            <div class="bank-info">

                <div class="bank-logo opay">

                    ${bank.charAt(0)}

                </div>

                <span>${bank}</span>

            </div>

        </td>

        <td>

            <div class="account-number">

                ${account}

                <i class="fa-regular fa-eye"></i>

            </div>

        </td>

        <td>

            ${new Date().toLocaleDateString()}

            <small>

                ${new Date().toLocaleTimeString([],{
                    hour:'2-digit',
                    minute:'2-digit'
                })}

            </small>

        </td>

        <td>

            <span class="status active-status">

                ● Active

            </span>

        </td>

        <td>

            <button class="action-button">

                <i class="fa-solid fa-ellipsis-vertical"></i>

            </button>

        </td>

        `;

        tableBody.prepend(row);

        alert("Beneficiary added successfully.");

        form.reset();

        modal.classList.remove("show");

    });



    // // ==========================
    // // EXPORT
    // // ==========================

    // exportBtn.addEventListener("click", () => {

    //     let csv = "Name,Bank,Account Number,Status\n";

    //     document.querySelectorAll("#beneficiaryTable tr").forEach(row=>{

    //         const name = row.dataset.name;
    //         const bank = row.dataset.bank;
    //         const account = row.querySelector(".account-number").childNodes[0].textContent.trim();
    //         const status = row.dataset.status;

    //         csv += `${name},${bank},${account},${status}\n`;

    //     });

    //     const blob = new Blob([csv],{type:"text/csv"});

    //     const link = document.createElement("a");

    //     link.href = URL.createObjectURL(blob);

    //     link.download = "beneficiaries.csv";

    //     link.click();

    // });



    // ==========================
    // ACCOUNT NUMBER TOGGLE
    // ==========================

    document.addEventListener("click", function(e){

        if(e.target.classList.contains("fa-eye")){

            const parent = e.target.parentElement;

            const account = parent.childNodes[0].textContent.trim();

            parent.childNodes[0].textContent = "**********";

            e.target.classList.remove("fa-eye");

            e.target.classList.add("fa-eye-slash");

            e.target.dataset.account = account;

        }

        else if(e.target.classList.contains("fa-eye-slash")){

            const parent = e.target.parentElement;

            parent.childNodes[0].textContent = e.target.dataset.account;

            e.target.classList.remove("fa-eye-slash");

            e.target.classList.add("fa-eye");

        }

    });

});

 
