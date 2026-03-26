const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navAnchors = document.querySelectorAll('.nav-links a');
const header = document.querySelector('.site-header');
const contactForm = document.querySelector('.contact-form');
const formFeedback = document.querySelector('.form-feedback');
const backToTopButton = document.querySelector('.back-to-top');

if ('scrollRestoration' in history) {
	history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
	window.scrollTo(0, 0);
});

if (menuButton && navLinks) {
	menuButton.addEventListener('click', () => {
		const expanded = menuButton.getAttribute('aria-expanded') === 'true';
		menuButton.setAttribute('aria-expanded', String(!expanded));
		navLinks.classList.toggle('open');
	});
}

navAnchors.forEach((anchor) => {
	anchor.addEventListener('click', (event) => {
		if (anchor.getAttribute('href') === '#inicio') {
			event.preventDefault();
			window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
		}

		navAnchors.forEach((item) => item.classList.remove('menu-active'));
		anchor.classList.add('menu-active');

		if (navLinks) {
			navLinks.classList.remove('open');
		}
		if (menuButton) {
			menuButton.setAttribute('aria-expanded', 'false');
		}
	});
});

if (backToTopButton) {
	backToTopButton.addEventListener('click', () => {
		window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
	});
}

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
	(entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add('visible');
				observer.unobserve(entry.target);
			}
		});
	},
	{
		threshold: 0.16,
		rootMargin: '0px 0px -35px 0px'
	}
);

revealElements.forEach((element) => revealObserver.observe(element));

const currentYear = document.getElementById('year');
if (currentYear) {
	currentYear.textContent = new Date().getFullYear();
}

const sections = document.querySelectorAll('section[id]');

function highlightActiveLink() {
	const scrollY = window.scrollY + 110;
	let hasMatch = false;

	sections.forEach((section) => {
		const sectionTop = section.offsetTop;
		const sectionHeight = section.offsetHeight;
		const sectionId = section.getAttribute('id');
		const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

		if (!activeLink) {
			return;
		}

		if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
			hasMatch = true;
			navAnchors.forEach((item) => item.classList.remove('menu-active'));
			activeLink.classList.add('menu-active');
		} else {
			activeLink.classList.remove('menu-active');
		}
	});

	if (!hasMatch && navAnchors.length > 0 && window.scrollY < 100) {
		navAnchors.forEach((item) => item.classList.remove('menu-active'));
		navAnchors[0].classList.add('menu-active');
	}
}

function updateHeaderOnScroll() {
	if (!header) {
		return;
	}

	if (window.scrollY > 24) {
		header.classList.add('scrolled');
	} else {
		header.classList.remove('scrolled');
	}
}

function updateBackToTopVisibility() {
	if (!backToTopButton) {
		return;
	}

	if (window.scrollY > 520) {
		backToTopButton.classList.add('visible');
	} else {
		backToTopButton.classList.remove('visible');
	}
}

let scrollTicking = false;
function handleScroll() {
	if (scrollTicking) {
		return;
	}

	scrollTicking = true;
	window.requestAnimationFrame(() => {
		highlightActiveLink();
		updateHeaderOnScroll();
		updateBackToTopVisibility();
		scrollTicking = false;
	});
}

window.addEventListener('scroll', handleScroll, { passive: true });
highlightActiveLink();
updateHeaderOnScroll();
updateBackToTopVisibility();

if (contactForm) {
	contactForm.addEventListener('submit', (event) => {
		event.preventDefault();

		if (formFeedback) {
			formFeedback.textContent = '';
		}

		const button = contactForm.querySelector('button[type="submit"]');
		const phoneField = contactForm.querySelector('input[name="telefono"]');
		const isPhoneValid = phoneField ? phoneField.checkValidity() : true;

		if (!isPhoneValid) {
			if (formFeedback) {
				formFeedback.textContent = 'Ingresa un teléfono válido. Ejemplo: +54 291 4567812';
			}
			return;
		}

		if (button) {
			const initialText = button.textContent;
			button.textContent = 'Enviado';
			button.disabled = true;
			if (formFeedback) {
				formFeedback.textContent = 'Solicitud enviada. Te contactaremos pronto.';
			}

			setTimeout(() => {
				button.textContent = initialText;
				button.disabled = false;
				contactForm.reset();
				if (formFeedback) {
					formFeedback.textContent = '';
				}
			}, 1600);
		}
	});
}
