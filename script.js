const cantons = document.querySelectorAll("#features path");
// debug 
// console.log(cantons.length);
const consigne = document.querySelector("#nom-canton");
const texteConsigne = consigne.textContent;
const texteNoData = "Pas encore de données pour ce canton";

let cantonSelectionne = null;

consigne.addEventListener("click", function () {
    consigne.textContent = "clique sur un canton chakal pas la consigne";
});


fetch("data.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {

        cantons.forEach(function (canton) {

            canton.addEventListener("mouseover", function () {
                if (cantonSelectionne === null) {
                    consigne.textContent = canton.getAttribute("name");
                }
            });
            canton.addEventListener("mouseout", function () {
                if (cantonSelectionne === null) {
                    consigne.textContent = texteConsigne;
                }
            });

            canton.addEventListener("click", function () {
                if (cantonSelectionne === canton) {
                    canton.classList.remove("selectionne");
                    cantonSelectionne = null;
                    consigne.textContent = texteConsigne;
                }
                else {
                    if (cantonSelectionne !== null) {
                        cantonSelectionne.classList.remove("selectionne");
                    }
                    canton.classList.add("selectionne");
                    cantonSelectionne = canton;
                    consigne.textContent = canton.getAttribute("name");
                }
            });
        });
    });