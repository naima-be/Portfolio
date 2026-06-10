const navLinks = document.querySelectorAll('header nav ul li a'); 
const logoLink = document.querySelector('.logo'); 
const sections = document.querySelectorAll('section');
const menuIcon = document.querySelector('#menu-icon');
const navbarUl = document.querySelector('.navbar ul');


// 1. Ouvrir/Fermer le menu  burger
menuIcon.addEventListener('click', () => {
    navbarUl.classList.toggle('open');
    menuIcon.classList.toggle('bx-x');
});

// 2. Fermer le menu automatiquement quand on clique sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbarUl.classList.remove('open');
        menuIcon.classList.remove('bx-x');
    });
});

const activePage = () => {
    const barsAnimation = document.querySelector('.bars-animation');
    const header = document.querySelector('header');

    header.classList.remove('active');
    void header.offsetWidth;
    setTimeout(() => {
        header.classList.add('active');
    }, 1100);



    navLinks.forEach(link => {
        link.parentElement.classList.remove('active'); // On retire 'active' du <li>
    });

    barsAnimation.classList.remove('active');
    void barsAnimation.offsetWidth;

    setTimeout(() => {
        barsAnimation.classList.add('active');
    }, 1100); // Temps réduit pour plus de réactivité

    sections.forEach(section => {
        section.classList.remove('active');
    });
}

navLinks.forEach((link, idx) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        if (!link.parentElement.classList.contains('active')) {
            activePage();
            link.parentElement.classList.add('active');

            setTimeout(() => {
                sections[idx].classList.add('active');
            }, 1100);
        }
    });
});

//pour le logo
logoLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (!navLinks[0].parentElement.classList.contains('active')) {
        activePage();
        navLinks[0].parentElement.classList.add('active');
        setTimeout(() => {
            sections[0].classList.add('active');
        }, 1100);
    }
});

const arrowRight = document.querySelector('.portfolio-box .navigation .arrow-right');
const arrowLeft = document.querySelector('.portfolio-box .navigation .arrow-left');

let index = 0;

const activePortfolio = () => {
    const imgSlide = document.querySelector('.portfolio-carousel .img-slide');
    const portfolioDetails = document.querySelectorAll('.portfolio-detail');
  
    imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2}rem))`;

    portfolioDetails.forEach(detail => {
        detail.classList.remove('active');
    });
    portfolioDetails[index].classList.add('active');
}

arrowRight.addEventListener('click', () => {
    if (index < 4) {
        index++;
        arrowLeft.classList.remove('disabled');
    }
    else {
        index = 5;
        arrowRight.classList.add('disabled');
    }

    activePortfolio();
});


arrowLeft.addEventListener('click', () => {
    if (index > 1) {
        index--;
        arrowRight.classList.remove('disabled');

    }
    else {
        index = 0;
        arrowLeft.classList.add('disabled');
    }

    activePortfolio();
});



// Gestion des boutons de la section Experience / Education / Skills
const resumeBtns = document.querySelectorAll('.A-propos-box .A-propos-btn');
const resumeDetails = document.querySelectorAll('.A-propos-detail');

resumeBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
        // 1. Retirer la classe 'active' de tous les boutons
        resumeBtns.forEach(button => {
            button.classList.remove('active');
        });
        // 2. Ajouter 'active' au bouton sur lequel on a cliqué
        btn.classList.add('active');

        // 3. Retirer la classe 'active' de tous les contenus (droite)
        resumeDetails.forEach(detail => {
            detail.classList.remove('active');
        });
        // 4. Afficher le contenu qui correspond au bouton cliqué
        resumeDetails[idx].classList.add('active');
    });
});



