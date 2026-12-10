/* Cougatronix — Original Vanilla JS Tab Router */
(function () {
	'use strict';

	var body = document.body;
	var main = document.getElementById('main');
	if (!main) return;

	var articles = Array.prototype.slice.call(main.querySelectorAll('article[id]'));
	var activeArticle = null;

	function findArticle(id) {
		for (var i = 0; i < articles.length; i++) {
			if (articles[i].id === id) return articles[i];
		}
		return null;
	}

	function closeAll() {
		if (!activeArticle) return;
		activeArticle.classList.remove('active');
		activeArticle = null;
		body.classList.remove('is-article-visible');
	}

	function openByHash() {
		var hash = window.location.hash ? window.location.hash.slice(1) : '';
		var target = hash ? findArticle(hash) : null;

		if (!target) {
			closeAll();
			return;
		}

		if (activeArticle && activeArticle !== target) {
			activeArticle.classList.remove('active');
		}

		activeArticle = target;
		body.classList.add('is-article-visible');
		target.classList.add('active');
		window.scrollTo(0, 0);
	}

	function clearHash() {
		if (window.location.hash) {
			window.location.hash = '';
		} else {
			closeAll();
		}
	}

	// Inject accessible close buttons into each tab panel
	articles.forEach(function (article) {
		var closeBtn = document.createElement('button');
		closeBtn.type = 'button';
		closeBtn.className = 'close';
		closeBtn.setAttribute('aria-label', 'Close');
		closeBtn.innerHTML = '&times;';
		closeBtn.addEventListener('click', function () {
			clearHash();
		});
		article.appendChild(closeBtn);
	});

	// Close when clicking outside the active panel
	body.addEventListener('click', function (e) {
		if (!activeArticle) return;
		if (!e.target.isConnected) return;
		if (activeArticle.contains(e.target)) return;
		if (e.target.closest('.pg-lightbox')) return;
		clearHash();
	});

	// Close on Escape (yield to gallery lightbox if open)
	window.addEventListener('keydown', function (e) {
		if (e.key !== 'Escape' || !activeArticle) return;
		if (document.querySelector('.pg-lightbox.is-open')) return;
		clearHash();
	});

	window.addEventListener('hashchange', openByHash);
	openByHash();
})();
