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

      // =====================================
// TRANSACTION SEARCH
// =====================================

const transactionSearch =
    document.getElementById(
        "transactionSearch"
    );

const typeFilter =
    document.getElementById(
        "typeFilter"
    );

const transactionRows =
    document.querySelectorAll(
        "#transactionList tr"
    );


function filterTransactions() {

    const searchValue =
        transactionSearch.value
        .toLowerCase();

    const selectedType =
        typeFilter.value;


    transactionRows.forEach(
        function (row) {

            const name =
                row.dataset.name
                .toLowerCase();

            const type =
                row.dataset.type;


            const matchesSearch =
                name.includes(
                    searchValue
                );


            const matchesType =
                selectedType === "all"
                ||
                type === selectedType;


            if (
                matchesSearch
                &&
                matchesType
            ) {

                row.style.display =
                    "";

            } else {

                row.style.display =
                    "none";

            }

        }
    );

}


transactionSearch.addEventListener(
    "input",
    filterTransactions
);


typeFilter.addEventListener(
    "change",
    filterTransactions
);


// =====================================
// TRANSACTION MODAL
// =====================================

const transactionModal =
    document.getElementById(
        "transactionModal"
    );


const closeModal =
    document.getElementById(
        "closeModal"
    );


const modalDone =
    document.getElementById(
        "modalDone"
    );


function showTransaction(
    name,
    amount,
    category,
    date,
    status
) {

    document.getElementById(
        "modalName"
    ).textContent = name;


    document.getElementById(
        "modalAmount"
    ).textContent = amount;


    document.getElementById(
        "modalCategory"
    ).textContent = category;


    document.getElementById(
        "modalDate"
    ).textContent = date;


    document.getElementById(
        "modalStatus"
    ).textContent = status;


    transactionModal.classList.add(
        "show"
    );

}


closeModal.addEventListener(
    "click",
    function () {

        transactionModal.classList.remove(
            "show"
        );

    }
);


modalDone.addEventListener(
    "click",
    function () {

        transactionModal.classList.remove(
            "show"
        );

    }
);


transactionModal.addEventListener(
    "click",
    function (event) {

        if (
            event.target
            === transactionModal
        ) {

            transactionModal.classList.remove(
                "show"
            );

        }

    }
);


// =====================================
// DOWNLOAD STATEMENT
// =====================================

const downloadBtn =
    document.getElementById(
        "downloadBtn"
    );


downloadBtn.addEventListener(
    "click",
    function () {

        alert(
            "Your transaction statement is being prepared."
        );

    }
);


