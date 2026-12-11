/* Cougatronix — Multi-Page Legacy Hash Redirect & Keyboard Navigation */
(function () {
	'use strict';

	// Redirect legacy #hash URLs on the homepage to their dedicated pages
	var hashRoutes = {
		intro: '/intro/',
		pedals: '/footless-pedals/',
		options: '/custom-options/',
		gallery: '/gallery/',
		demos: '/demos/',
		circuit: '/circuit/',
		faqs: '/faqs/',
		contact: '/contact/'
	};

	if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
		var hash = window.location.hash ? window.location.hash.slice(1).toLowerCase() : '';
		if (hash && hashRoutes[hash]) {
			window.location.replace(hashRoutes[hash]);
			return;
		}
	}

	// On subpages, keep active mobile nav item scrolled into view
	if (document.body.classList.contains('is-subpage')) {
		var centerActiveNav = function () {
			var navList = document.querySelector('.subpage-nav ul');
			var activeLink = navList && navList.querySelector('a[aria-current="page"]');
			if (!navList || !activeLink || navList.scrollWidth <= navList.clientWidth) return;
			var navRect = navList.getBoundingClientRect();
			var linkRect = activeLink.getBoundingClientRect();
			var linkLeftInNav = (linkRect.left - navRect.left) + navList.scrollLeft;
			var targetLeft = linkLeftInNav - (navList.clientWidth - linkRect.width) / 2;
			navList.scrollLeft = Math.max(0, targetLeft);
		};

		requestAnimationFrame(centerActiveNav);
		window.addEventListener('load', centerActiveNav);
	}
})();
