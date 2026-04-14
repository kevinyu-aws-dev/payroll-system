window.toggleSearchBar = function () {
  const searchForm = document.getElementById("searchForm");
  const page = window.location.pathname.toLowerCase();
  const showOn =
    page.includes("view-payroll.html") ||
    page.includes("view-employee.html");

  if (searchForm) {
    searchForm.style.display = showOn ? "flex" : "none";
  }
};