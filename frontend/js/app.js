const copyrightElement =
  document.getElementById("copyright");

if (copyrightElement) {
  const currentYear =
    new Date().getFullYear();

  copyrightElement.textContent =
    `© ${currentYear} Capstone Project`;
}