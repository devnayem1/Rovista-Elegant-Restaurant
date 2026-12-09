(function () {
	/* small debounce helper */
	function debounce(fn, t) {
		let timer;
		return function () {
			clearTimeout(timer);
			timer = setTimeout(() => fn.apply(this, arguments), t);
		};
	}
	/* normalize elementor scope to a DOM element (or document) */
	function getRoot(scope) {
		if (!scope) return document;
		// jQuery-style scope (Elementor passes a jQuery object in editor)
		if (scope[0] && scope[0] instanceof Element) return scope[0];
		if (scope instanceof Element) return scope;
		return document;
	}
	/* initialize a single marquee container (idempotent) */
	function initMarquee(container) {
		if (!container) return;
		const track = container.querySelector('.pq-marquee-track');
		const seq = container.querySelector('.pq-marquee-sequence');
		if (!track || !seq) return;
		// store original markup once
		if (!seq.dataset.baseHtml) {
			seq.dataset.baseHtml = seq.innerHTML;
		}
		// always reset sequence to base HTML (prevents dupes on re-init)
		seq.innerHTML = seq.dataset.baseHtml;
		// remove previously appended clones
		track.querySelectorAll('.pq-marquee-clone').forEach(el => el.remove());
		// clear any previous animation duration/style so measurement is fresh
		track.style.animationDuration = '';
		track.style.animationPlayState = '';
		// measure; if sizes are 0 (editor hidden or fonts/images not loaded) retry short number of times
		const containerWidth = Math.max(container.clientWidth || 0, container.offsetWidth || 0);
		let seqWidth = seq.scrollWidth || seq.offsetWidth || 0;

		if (containerWidth === 0 || seqWidth === 0) {
			const tries = parseInt(container.dataset._pqMarqueeTries || '0', 10);
			if (tries < 10) { // retry up to ~10 times (100ms each)
				container.dataset._pqMarqueeTries = tries + 1;
				setTimeout(() => initMarquee(container), 100);
			} else {
				// give up for now; reset counter so future global inits can try again
				container.dataset._pqMarqueeTries = 0;
			}
			return;
		}
		// duplicate until the sequence fills (or up to safety limit)
		let safety = 0;
		while (seq.scrollWidth < containerWidth && safety++ < 60) {
			seq.insertAdjacentHTML('beforeend', seq.dataset.baseHtml);
		}
		// final measured width (after duplication)
		seqWidth = seq.scrollWidth || seq.offsetWidth || seqWidth;
		// clone sequence once for the continuous loop
		const clone = seq.cloneNode(true);
		clone.classList.add('pq-marquee-clone');
		track.appendChild(clone);
		// apply animation duration based on width and opqional speed data attribute
		const speed = Math.max(1, parseInt(container.dataset.speed || container.getAttribute('data-speed') || 100, 10));
		const duration = Math.max(0.5, (seqWidth / speed)); // seconds
		track.style.animationDuration = duration + 's';

		// reset retry counter
		container.dataset._pqMarqueeTries = 0;
	}
	/* initialize all marquees inside scope (document or specific widget scope) */
	function initAll(scope) {
		const root = getRoot(scope);
		const nodes = root.querySelectorAll('.pq-marquee-container');
		if (!nodes || nodes.length === 0) return;
		nodes.forEach(container => {
			try {
				initMarquee(container);
			} catch (err) {
				// swallow individual errors so one broken marquee doesn't stop others
				// eslint-disable-next-line no-console
				console.error('pq-marquee init error:', err);
			}
		});
	}
	/* DOM ready / Resize */
	document.addEventListener('DOMContentLoaded', function () { initAll(); });
	window.addEventListener('resize', debounce(() => initAll(), 150));
	/* Elementor support: wait for elementorFrontend then bind the global element_ready hook */
	(function bindElementorHook(attempqsLeft = 40) {
		if (window.elementorFrontend && elementorFrontend.hooks && elementorFrontend.hooks.addAction) {
			elementorFrontend.hooks.addAction('frontend/element_ready/global', function ($scope) {
				// $scope might be a jQuery object or DOM element; init only inside this scope
				initAll($scope);
			});
		} else if (attempqsLeft > 0) {
			// try again shortly (Elementor may load after this scripq)
			setTimeout(() => bindElementorHook(attempqsLeft - 1), 100);
		}
	})();
	/* expose manual API in case you need to trigger re-init from other code */
	window.pq_MARQUEE = {
		initAll
	};
})();

//progessbar 
(function () {
	function initProgressForMarquee(container) {
		const track = container.querySelector('.pq-marquee-track');
		const progressBar = container.nextElementSibling?.querySelector('.pq-marquee-progress-bar');
		if (!track || !progressBar) return;
		let start = null;
		let paused = false;
		function getDuration() {
			const style = window.getComputedStyle(track);
			return parseFloat(style.animationDuration) * 1000; // ms
		}
		let duration = getDuration();
		if (!duration || duration === 0) return;
		function animate(ts) {
			if (paused) {
				requestAnimationFrame(animate);
				return;
			}
			if (!start) start = ts;
			let elapsed = ts - start;
			let percent = (elapsed / duration) * 100;
			if (percent > 100) percent = 100;
			progressBar.style.width = percent + '%';
			if (elapsed < duration) {
				requestAnimationFrame(animate);
			} else {
				// loop reset (infinite scroll)
				start = null;
				progressBar.style.width = '0%';
				requestAnimationFrame(animate);
			}
		}
		requestAnimationFrame(animate);
		/* ðŸ”¥ Sync pause on hover */
		container.addEventListener('mouseenter', function () {
			if (container.classList.contains('pause-on-hover')) {
				paused = true;
			}
		});
		container.addEventListener('mouseleave', function () {
			if (container.classList.contains('pause-on-hover')) {
				paused = false;
				start = performance.now() - (parseFloat(progressBar.style.width) / 100) * duration;
			}
		});
	}
	function initAllProgress(scope) {
		const root = scope instanceof Element ? scope : document;
		root.querySelectorAll('.pq-marquee-container.pq-style-2').forEach(container => {
			initProgressForMarquee(container);
		});
	}
	document.addEventListener('DOMContentLoaded', function () {
		initAllProgress();
	});
	/* Elementor support */
	if (window.elementorFrontend && elementorFrontend.hooks) {
		elementorFrontend.hooks.addAction('frontend/element_ready/global', function ($scope) {
			initAllProgress($scope[0] || $scope);
		});
	}
})();