function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user && pass) {
    if (user === "Arl123" && pass === "ADMINARL123") {  // ADMIN
      isAdmin = true;
      localStorage.setItem("isAdmin", "true");
      document.getElementById("adminMenu").classList.remove("hidden");
      alert("Connexion admin réussie !");
    } else {
      isAdmin = false;
      localStorage.removeItem("isAdmin");
      alert("Connexion réussie !");
    }
    localStorage.setItem("loggedIn", "true");
    updatePlayer();
    showPage("home");
  } else {
    alert("Veuillez entrer vos identifiants.");
  }
}
