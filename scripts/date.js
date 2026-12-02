// Year for my footer copyright
const today = new Date();
const year = today.getFullYear();

// Put the year in the footer
document.querySelector("#currentyear").textContent = year;

console.log(`year is linked and working: ${year}`);
