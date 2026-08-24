/* =========================
   MENU MOBILE
========================= */

const menuButton =
    document.querySelector("#menuButton");

const navigation =
    document.querySelector("#navigation");


menuButton.addEventListener(
    "click",
    () => {

        navigation.classList.toggle(
            "active"
        );

    }
);


/* =========================
   FECHAR MENU AO CLICAR
========================= */

const navigationLinks =
    document.querySelectorAll(
        ".navigation a"
    );


navigationLinks.forEach(
    (link) => {

        link.addEventListener(
            "click",
            () => {

                navigation.classList.remove(
                    "active"
                );

            }
        );

    }
);


/* =========================
   FAVORITOS
========================= */

const favoriteButtons =
    document.querySelectorAll(
        ".favorite"
    );


favoriteButtons.forEach(
    (button) => {

        button.addEventListener(
            "click",
            () => {

                button.classList.toggle(
                    "active"
                );


                if (
                    button.classList.contains(
                        "active"
                    )
                ) {

                    button.textContent =
                        "♥";

                } else {

                    button.textContent =
                        "♡";

                }

            }
        );

    }
);


/* =========================
   NEWSLETTER
========================= */

const newsletterForm =
    document.querySelector(
        "#newsletterForm"
    );


newsletterForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();


        const email =
            document.querySelector(
                "#newsletterEmail"
            ).value;


        alert(
            `E-mail ${email} cadastrado com sucesso!`
        );


        newsletterForm.reset();

    }
);