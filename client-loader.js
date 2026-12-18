/* =========================================================
   AJ DRAFTLINES & CONSULTATION
   CLIENT PROJECT LOADER
========================================================= */

document.addEventListener("DOMContentLoaded", async () => {

    const workSection = document.querySelector("#work");
    const navigation = document.querySelector("#primary-navigation");

    if (!workSection) return;

    try {

        const response = await fetch("client.html");

        if (!response.ok) {
            throw new Error("Could not load client.html");
        }

        const clientHTML = await response.text();

        workSection.insertAdjacentHTML("beforebegin", clientHTML);

        if (navigation && !navigation.querySelector('[href="#client-work"]')) {

            const clientLink = document.createElement("a");

            clientLink.href = "#client-work";
            clientLink.textContent = "Client Work";

            const selectedWorkLink = navigation.querySelector('[href="#work"]');

            if (selectedWorkLink) {
                navigation.insertBefore(clientLink, selectedWorkLink);
            } else {
                navigation.appendChild(clientLink);
            }

        }

    } catch (error) {

        console.error("AJ Client Project:", error);

    }

});