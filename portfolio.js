/* Keep this script available for any existing year labels; navigation is not dropdown-based. */
const year = document.querySelector("#current-year");
if (year) year.textContent = new Date().getFullYear();
