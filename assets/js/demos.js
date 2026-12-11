/* Demonstration Videos — click-to-play YouTube facade with auto-stop on tab leave */
(function () {
	'use strict';

	var grid = document.getElementById('demo-grid');
	if (!grid) return;

	function resetCard(card) {
		var frame = card.querySelector('.demo-card__frame');
		if (!frame) return;
		var trigger = card._trigger;
		frame.remove();
		if (trigger) {
			card.appendChild(trigger);
		}
		card.classList.remove('is-playing');
	}

	function stopAll(exceptCard) {
		var cards = grid.querySelectorAll('.demo-card.is-playing');
		for (var i = 0; i < cards.length; i++) {
			if (cards[i] !== exceptCard) {
				resetCard(cards[i]);
			}
		}
	}

	function activateCard(card) {
		var videoId = card.getAttribute('data-video-id');
		var label = card.getAttribute('data-label') || 'Cougatronix Demonstration Video';
		if (!videoId) return;

		stopAll(card);

		var trigger = card.querySelector('.demo-card__trigger');
		if (trigger) {
			card._trigger = trigger;
			trigger.remove();
		}

		var iframe = document.createElement('iframe');
		iframe.className = 'demo-card__frame';
		iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1&rel=0&playsinline=1';
		iframe.title = label;
		iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
		iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
		iframe.setAttribute('allowfullscreen', '');
		card.appendChild(iframe);
		card.classList.add('is-playing');
		if (typeof window.gtag === 'function') {
			window.gtag('event', 'demo_video_play', { video_id: videoId, video_title: label });
		}
	}

	grid.addEventListener('click', function (e) {
		var trigger = e.target.closest('.demo-card__trigger');
		if (!trigger) return;
		e.stopPropagation();
		var card = trigger.closest('.demo-card');
		if (card) {
			activateCard(card);
		}
	});

	// Stop playing videos when leaving the #demos tab
	window.addEventListener('hashchange', function () {
		if (window.location.hash !== '#demos') {
			stopAll(null);
		}
	});
})();
