/* =========================================================
   SCRIPT PRINCIPAL — PORTFOLIO AMINE LAHMAME
   JavaScript pur (sans aucune bibliothèque externe).
   ========================================================= */

// On attend que toute la page HTML soit chargée avant de lancer le script
document.addEventListener("DOMContentLoaded", function () {

  /* -------------------------------------------------------
     1. MENU HAMBURGER (téléphone)
     ------------------------------------------------------- */
  const btnMenu = document.getElementById("btn-menu");
  const menuPrincipal = document.getElementById("menu-principal");

  // Petite fonction réutilisable pour fermer le menu mobile
  function fermerMenu() {
    if (!btnMenu || !menuPrincipal) return;
    menuPrincipal.classList.remove("ouvert");
    btnMenu.classList.remove("actif");
    btnMenu.setAttribute("aria-expanded", "false");
    btnMenu.setAttribute("aria-label", "Ouvrir le menu de navigation");
  }

  if (btnMenu && menuPrincipal) {
    // Ouvrir ou fermer le menu au clic sur le bouton hamburger
    btnMenu.addEventListener("click", function () {
      const estOuvert = menuPrincipal.classList.toggle("ouvert");
      btnMenu.classList.toggle("actif", estOuvert);
      btnMenu.setAttribute("aria-expanded", String(estOuvert));
      btnMenu.setAttribute(
        "aria-label",
        estOuvert ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"
      );
    });

    // Refermer le menu automatiquement quand on clique sur un lien
    const liensMenu = menuPrincipal.querySelectorAll("a");
    liensMenu.forEach(function (lien) {
      lien.addEventListener("click", fermerMenu);
    });

    // Refermer le menu si l'utilisateur appuie sur la touche Échap (Escape)
    document.addEventListener("keydown", function (evenement) {
      if (evenement.key === "Escape") {
        fermerMenu();
      }
    });

    // Refermer le menu si l'utilisateur clique en dehors du menu et du bouton
    document.addEventListener("click", function (evenement) {
      const clicDansMenu = menuPrincipal.contains(evenement.target);
      const clicSurBouton = btnMenu.contains(evenement.target);
      if (!clicDansMenu && !clicSurBouton && menuPrincipal.classList.contains("ouvert")) {
        fermerMenu();
      }
    });
  }

  /* -------------------------------------------------------
     2. APPARITION PROGRESSIVE DES SECTIONS AU DÉFILEMENT
     ------------------------------------------------------- */
  const sectionsApparition = document.querySelectorAll(".apparition");

  if (sectionsApparition.length > 0) {
    // Si le navigateur gère IntersectionObserver (tous les navigateurs modernes)
    if ("IntersectionObserver" in window) {
      const observateur = new IntersectionObserver(
        function (entrees, obs) {
          entrees.forEach(function (entree) {
            if (entree.isIntersecting) {
              entree.target.classList.add("visible");
              // Une fois affichée, on arrête d'observer cette section
              obs.unobserve(entree.target);
            }
          });
        },
        {
          // MODIFIE ICI : 0.12 = la section apparaît dès que 12 % est visible à l'écran
          threshold: 0.12
        }
      );

      sectionsApparition.forEach(function (section) {
        observateur.observe(section);
      });
    } else {
      // Solution de secours pour les très anciens navigateurs
      sectionsApparition.forEach(function (section) {
        section.classList.add("visible");
      });
    }
  }

  /* -------------------------------------------------------
     3. BOUTON « RETOUR EN HAUT »
     ------------------------------------------------------- */
  const btnHaut = document.getElementById("btn-haut");

  if (btnHaut) {
    // MODIFIE ICI : nombre de pixels à descendre avant d'afficher le bouton
    const seuilAffichage = 350;

    function mettreAJourBtnHaut() {
      if (window.scrollY > seuilAffichage) {
        btnHaut.classList.add("visible");
      } else {
        btnHaut.classList.remove("visible");
      }
    }

    // Vérification au chargement et à chaque défilement de la page
    mettreAJourBtnHaut();
    window.addEventListener("scroll", mettreAJourBtnHaut, { passive: true });

    // Remonter en haut en douceur au clic
    btnHaut.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  /* -------------------------------------------------------
     4. ANNÉE DU COPYRIGHT AUTOMATIQUE
     ------------------------------------------------------- */
  const anneeCourante = document.getElementById("annee-courante");
  if (anneeCourante) {
    anneeCourante.textContent = new Date().getFullYear();
  }

});