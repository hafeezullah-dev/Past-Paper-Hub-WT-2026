// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// Search Functionality

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", function () {

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {

        alert("Please enter a subject name or course code.");

    } else {

        window.location.href =
            "browse.html?q=" + encodeURIComponent(searchValue);

    }

});


// Search using Enter Key

searchInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        searchBtn.click();

    }

});