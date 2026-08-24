document.addEventListener("DOMContentLoaded", function () {

    const motivation = document.getElementById("motivation");
    const counter = document.getElementById("counter");

    const form = document.getElementById("applicationForm");

    const engagement1 = document.getElementById("engagement1");
    const engagement2 = document.getElementById("engagement2");


    /* ==============================
       COMPTEUR MOTIVATION
    =============================== */

    if (motivation && counter) {

        motivation.addEventListener("input", function () {

            counter.textContent =
                motivation.value.length + " / 5000";

        });

    }


    /* ==============================
       FORMULAIRE
    =============================== */

    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();


            const nom =
                document.getElementById("nom").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const motivationValue =
                motivation.value.trim();


            /* Vérification nom */

            if (nom === "") {

                alert("Veuillez renseigner votre nom complet.");

                return;

            }


            /* Vérification email */

            if (email === "") {

                alert("Veuillez renseigner votre adresse email.");

                return;

            }


            /* Vérification motivation */

            if (motivationValue.length < 30) {

                alert(
                    "La motivation doit contenir au minimum 30 caractères."
                );

                return;

            }


            /* Vérification engagements */

            if (!engagement1.checked || !engagement2.checked) {

                alert(
                    "Veuillez accepter les deux engagements avant de continuer."
                );

                return;

            }


            /*
             * Pour l'instant, nous ne passons pas
             * encore à la cotisation.
             *
             * La prochaine étape sera ajoutée
             * lorsque nous créerons la page
             * de cotisation.
             */

            window.location.href =
            "https://new.sebpay.bj/fr/pay/demande-dinitiation-8NniK3";
        });

    }

});