document.addEventListener("DOMContentLoaded", function () {
  fetch("navbar.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("navbar-placeholder").innerHTML = data;

      // Toggle search bar right after navbar is inserted
      const searchForm = document.getElementById("searchForm");
      const page = window.location.pathname.toLowerCase();
      const showOn = 
        page.includes("view-payroll.html") || 
        page.includes("view-employee.html");

      console.log("Current page:", page);
      console.log("Should show:", showOn);

      if (searchForm) {
        searchForm.style.visibility = showOn ? "visible" : "hidden";
      }
    })
    .catch(error => console.error("Navbar load failed:", error));
});