function hamburger() {
    var menu = document.getElementById("menu-links");
    if (menu.style.display === "block") {
        menu.style.display = "none";
        logo.style.display = "block";
    } else {
        menu.style.display = "block";
        logo.style.display = "none";
    }
}

function validateForm() {
    var fName = document.forms["vetForm"]["fName"].value;
    var email = document.forms["vetForm"]["email"].value;
    var animal = document.forms["vetForm"]["animal"].value;
    var phone = document.forms["vetForm"]["phone"].value;
    if (fName == "") {
        alert("Name must be filled out");
        return false;
    }
    if (email == "") {
        alert("Email must be filled out");
        return false;
    }
    if (animal == "") {
        alert("Please provide the species of animal")
        return false;
    }
    if (phone == "") {
        alert("Please provide a valid phone number")
        return false;
    }
}