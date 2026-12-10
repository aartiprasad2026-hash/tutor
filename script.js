const dotsBtn = document.getElementById("dotsBtn");
const navLinks = document.getElementById("navLinks");

// Only run navbar code if those elements exist on the page
if (dotsBtn && navLinks) {
  dotsBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  document.addEventListener("click", (event) => {
    if (!navLinks.contains(event.target) && !dotsBtn.contains(event.target)) {
      navLinks.classList.remove("active");
    }
  });
}

function scrollCards(direction) {
  const container = document.getElementById('cardContainer');
  const card = container.querySelector('.card');
  
  // Automatically calculates the exact width of 1 card + the 16px gap
  const scrollAmount = card.offsetWidth + 16; 
  
  container.scrollBy({
    left: direction * scrollAmount,
    behavior: 'smooth'
  });
}
