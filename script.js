

// Ladataan yhteinen navigaatio

fetch("nav.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("navigation").innerHTML = data;

        // Selvitetään nykyinen sivu

        const nykyinenSivu = window.location.pathname.split("/").pop() || "index.html";

        // Korostetaan aktiivinen navigaatiolinkki

        document.querySelectorAll(".nav-link").forEach(link => {

            if (link.getAttribute("href") === nykyinenSivu) {

                link.classList.add("active");
                link.setAttribute("aria-current", "page");

            }

        });

    });


// Ladataan yhteinen footer

fetch("footer.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("footer").innerHTML = data;
    });
