// pilar najera — portfolio
// kept tiny on purpose. add interactive stuff here later.

// puts the current year in the footer automatically
document.querySelectorAll(".year").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
