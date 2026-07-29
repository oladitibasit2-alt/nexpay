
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
