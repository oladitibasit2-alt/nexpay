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




// ===============================
// PROFILE IMAGE UPLOAD
// ===============================

const profileUpload =
    document.getElementById("profileUpload");

const profileImage =
    document.getElementById("profileImage");


profileUpload.addEventListener(
    "change",
    function () {

        const file =
            this.files[0];

        if (!file) {
            return;
        }


        const reader =
            new FileReader();


        reader.onload =
            function (event) {

                profileImage.src =
                    event.target.result;

            };


        reader.readAsDataURL(file);

    }
);


// ===============================
// COPY ACCOUNT NUMBER
// ===============================

const copyAccount =
    document.getElementById("copyAccount");

const accountNumber =
    document.getElementById("accountNumber");


copyAccount.addEventListener(
    "click",
    async function () {

        try {

            await navigator.clipboard.writeText(
                accountNumber.textContent.trim()
            );


            copyAccount.innerHTML =
                '<i class="fa-solid fa-check"></i>';


            setTimeout(
                function () {

                    copyAccount.innerHTML =
                        '<i class="fa-solid fa-copy"></i>';

                },
                1500
            );


        } catch (error) {

            console.log(
                "Unable to copy account number"
            );

        }

    }
);


// ===============================
// EDIT PROFILE
// ===============================

const editProfileBtn =
    document.getElementById(
        "editProfileBtn"
    );


editProfileBtn.addEventListener(
    "click",
    function () {

        alert(
            "Profile editing will be added here."
        );

    }
);


// ===============================
// EDIT PERSONAL INFORMATION
// ===============================

const editPersonal =
    document.getElementById(
        "editPersonal"
    );


editPersonal.addEventListener(
    "click",
    function () {

        alert(
            "Personal information editing will be added here."
        );

    }
);


// ===============================
// NOTIFICATIONS
// ===============================

const notifications =
    document.getElementById(
        "notifications"
    );


notifications.addEventListener(
    "change",
    function () {

        if (this.checked) {

            console.log(
                "Notifications enabled"
            );

        } else {

            console.log(
                "Notifications disabled"
            );

        }

    }
);


// ===============================
// EMAIL UPDATES
// ===============================

const emailUpdates =
    document.getElementById(
        "emailUpdates"
    );


emailUpdates.addEventListener(
    "change",
    function () {

        if (this.checked) {

            console.log(
                "Email updates enabled"
            );

        } else {

            console.log(
                "Email updates disabled"
            );

        }

    }
);

