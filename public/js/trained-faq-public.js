/**
 * Trained FAQ Builder - Frontend JavaScript
 * Professional animation engine with scrollHeight-based transitions
 * 
 * Features:
 * - Pixel-perfect smooth height animations (no max-height hack)
 * - Multiple animation types (Slide, Fade, Collapse, Scale)
 * - Icon morph animations
 * - Staggered timing (icon first, then content)
 * - Reduced motion support (respects user preferences)
 * - Keyboard navigation and ARIA
 * 
 * Note on Animation Easing:
 * The user's easing setting applies to Slide, Fade, and Slide-Fade animations.
 * Collapse and Scale animations use specialized cubic-bezier curves that define
 * the unique physics/character of each animation type. These are intentionally
 * hardcoded to maintain the distinct feel of each animation style.
 */

(function() {
	'use strict';

	// Check user's motion preference
	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	/**
	 * Initialize FAQ functionality
	 */
	function initFaq() {
		const faqWrappers = document.querySelectorAll('.efp-faq-wrapper');
		
		if (!faqWrappers.length) {
			return;
		}

		faqWrappers.forEach(function(wrapper) {
			initWrapper(wrapper);
		});
	}

	/**
	 * Initialize a single FAQ wrapper
	 */
	function initWrapper(wrapper) {
		const mode = wrapper.dataset.mode || window.trained_faq_settings?.defaultMode || 'accordion';
		const animationType = wrapper.dataset.animationType || 'slide';
		const initialState = wrapper.dataset.initialState || 'all_closed';
		const questions = wrapper.querySelectorAll('.efp-faq-question');
		
		// Read animation settings from CSS variables
		const computedStyle = getComputedStyle(wrapper);
		const duration = parseInt(computedStyle.getPropertyValue('--efp-animation-duration')) || 300;
		const easing = computedStyle.getPropertyValue('--efp-animation-easing').trim() || 'ease';
		const closeRatio = parseFloat(computedStyle.getPropertyValue('--efp-close-speed-ratio')) || 0.85;
		const collapseOffset = parseInt(computedStyle.getPropertyValue('--efp-collapse-offset')) || 4;
		const scaleStart = parseFloat(computedStyle.getPropertyValue('--efp-scale-start')) || 0.95;
		const staggerDelay = parseInt(computedStyle.getPropertyValue('--efp-stagger-delay')) || 50;
		
		questions.forEach(function(question, index) {
			// Add click event
			question.addEventListener('click', function(e) {
				e.preventDefault();
				toggleFaq(question, mode, wrapper, animationType, duration, easing, closeRatio, collapseOffset, scaleStart, staggerDelay);
			});

			// Add keyboard event
			question.addEventListener('keydown', function(e) {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					toggleFaq(question, mode, wrapper, animationType, duration, easing, closeRatio, collapseOffset, scaleStart, staggerDelay);
				}
			});

			// Initialize answer height and handle initial state
			const item = question.closest('.efp-faq-item');
			const answer = item.querySelector('.efp-faq-answer');
			
			// Determine if this item should start open based on initial_state
			let shouldBeOpen = false;
			if (initialState === 'first_open' && index === 0) {
				shouldBeOpen = true;
			} else if (initialState === 'all_open') {
				shouldBeOpen = true;
			}
			
			if (answer) {
				if (shouldBeOpen) {
					item.classList.add('efp-active');
					question.setAttribute('aria-expanded', 'true');
					answer.style.height = 'auto';
					answer.style.overflow = 'visible';
				} else if (!item.classList.contains('efp-active')) {
					answer.style.height = '0px';
					answer.style.overflow = 'hidden';
				}
			}
		});
	}

	/**
	 * Toggle FAQ item
	 */
	function toggleFaq(question, mode, wrapper, animationType, duration, easing, closeRatio, collapseOffset, scaleStart, staggerDelay) {
		const item = question.closest('.efp-faq-item');
		const answer = item.querySelector('.efp-faq-answer');
		const isOpen = item.classList.contains('efp-active');
		const faqId = item.dataset.faqId;

		if (mode === 'accordion' && !isOpen) {
			// Close all other items in accordion mode
			const allItems = wrapper.querySelectorAll('.efp-faq-item');
			allItems.forEach(function(otherItem) {
				if (otherItem !== item) {
					// Track close for accordion-closed items
					const otherId = otherItem.dataset.faqId;
					if (otherId && otherItem.classList.contains('efp-active')) {
						EfpAnalytics.trackClose(otherId);
					}
					closeFaq(otherItem, animationType, duration, easing, closeRatio, collapseOffset, scaleStart);
				}
			});
		}

		// Toggle current item
		if (isOpen) {
			if (faqId) EfpAnalytics.trackClose(faqId);
			closeFaq(item, animationType, duration, easing, closeRatio, collapseOffset, scaleStart);
		} else {
			if (faqId) EfpAnalytics.trackClick(faqId);
			openFaq(item, animationType, duration, easing, collapseOffset, scaleStart, staggerDelay);
		}
	}

	/**
	 * Open FAQ item with professional animation
	 */
	function openFaq(item, animationType, duration, easing, collapseOffset, scaleStart, staggerDelay) {
		const question = item.querySelector('.efp-faq-question');
		const answer = item.querySelector('.efp-faq-answer');
		const answerContent = item.querySelector('.efp-faq-answer-content');
		const icon = item.querySelector('.efp-faq-icon');

		if (!answer || !answerContent) return;

		// Set ARIA
		item.classList.add('efp-active');
		question.setAttribute('aria-expanded', 'true');

		// Get target height
		const targetHeight = answerContent.scrollHeight;

		// Respect reduced motion preference
		if (prefersReducedMotion || animationType === 'none') {
			answer.style.height = targetHeight + 'px';
			answer.style.overflow = 'visible';
			return;
		}

		// Apply animation based on type
		answer.style.overflow = 'hidden';
		answer.style.willChange = 'height, opacity, transform';

		// Staggered animation: Icon rotates first, then content reveals
		if (icon && !icon.classList.contains('efp-icon-custom')) {
			setTimeout(() => {
				icon.style.transform = getIconTransform(icon, true);
			}, 0);
		}

		// Content reveal after icon starts rotating
		setTimeout(() => {
			applyOpenAnimation(answer, answerContent, targetHeight, animationType, duration, easing, collapseOffset, scaleStart);
		}, staggerDelay);
	}

	/**
	 * Close FAQ item with professional animation
	 */
	function closeFaq(item, animationType, duration, easing, closeRatio, collapseOffset, scaleStart) {
		const question = item.querySelector('.efp-faq-question');
		const answer = item.querySelector('.efp-faq-answer');
		const icon = item.querySelector('.efp-faq-icon');

		if (!answer) return;

		// Set ARIA and remove active class BEFORE animation starts
		// This allows border-radius transitions to animate smoothly with the height
		question.setAttribute('aria-expanded', 'false');
		item.classList.remove('efp-active');

		// Respect reduced motion preference
		if (prefersReducedMotion || animationType === 'none') {
			answer.style.height = '0px';
			answer.style.overflow = 'hidden';
			return;
		}

		// Apply animation based on type
		answer.style.overflow = 'hidden';
		answer.style.willChange = 'height, opacity, transform';

		// Reset icon rotation
		if (icon && !icon.classList.contains('efp-icon-custom')) {
			icon.style.transform = getIconTransform(icon, false);
		}

		applyCloseAnimation(answer, animationType, duration, easing, closeRatio, collapseOffset, scaleStart, () => {
			// Active class already removed at start of close, just cleanup here
			answer.style.willChange = 'auto';
		});
	}

	/**
	 * Apply opening animation based on type
	 */
	function applyOpenAnimation(answer, answerContent, targetHeight, animationType, duration, easing, collapseOffset, scaleStart) {
		// Set initial state
		answer.style.height = '0px';

		// Force reflow
		answer.offsetHeight;

		// Apply animation class
		answer.classList.add('efp-animating');

		switch (animationType) {
			case 'fade':
				answer.style.opacity = '0';
				answer.style.height = targetHeight + 'px';
				setTimeout(() => {
					answer.style.transition = `opacity ${duration}ms ${easing}, height ${duration}ms ${easing}`;
					answer.style.opacity = '1';
				}, 10);
				break;

			case 'slide-fade':
				answer.style.opacity = '0';
				answer.style.height = '0px';
				setTimeout(() => {
					answer.style.transition = `height ${duration}ms ${easing}, opacity ${duration}ms ${easing}`;
					answer.style.height = targetHeight + 'px';
					answer.style.opacity = '1';
				}, 10);
				break;

			case 'collapse':
				// Spring-physics inspired easing with dramatic overshoot and translateY
				const collapseDuration = Math.round(duration * 1.3); // 30% longer for collapse
				answer.style.height = '0px';
				answerContent.style.transform = `translateY(-${collapseOffset}px)`;
				setTimeout(() => {
					answer.style.transition = `height ${collapseDuration}ms cubic-bezier(0.22, 1.0, 0.36, 1.0)`;
					answerContent.style.transition = `transform ${collapseDuration}ms cubic-bezier(0.22, 1.0, 0.36, 1.0)`;
					answer.style.height = targetHeight + 'px';
					answerContent.style.transform = 'translateY(0)';
				}, 10);
				break;

			case 'scale':
				// Scale with opacity for snappy feel
				answer.style.height = '0px';
				answer.style.opacity = '0';
				answer.style.transform = `scaleY(${scaleStart})`;
				answer.style.transformOrigin = 'top';
				setTimeout(() => {
					answer.style.transition = `height ${duration}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1), opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`;
					answer.style.height = targetHeight + 'px';
					answer.style.transform = 'scaleY(1)';
					answer.style.opacity = '1';
				}, 10);
				break;

			case 'slide':
			default:
				// Pure smooth height transition
				answer.style.height = '0px';
				setTimeout(() => {
					answer.style.transition = `height ${duration}ms ${easing}`;
					answer.style.height = targetHeight + 'px';
				}, 10);
				break;
		}

		// Cleanup after animation
		answer.addEventListener('transitionend', function onTransitionEnd(e) {
			if (e.target === answer && e.propertyName === 'height') {
				answer.style.height = 'auto';
				answer.style.overflow = 'visible';
				answer.style.willChange = 'auto';
				answer.classList.remove('efp-animating');
				// Reset content transform
				if (answerContent.style.transform) {
					answerContent.style.transform = '';
					answerContent.style.transition = '';
				}
				answer.removeEventListener('transitionend', onTransitionEnd);
			}
		});
	}

	/**
	 * Apply closing animation based on type
	 */
	function applyCloseAnimation(answer, animationType, duration, easing, closeRatio, collapseOffset, scaleStart, callback) {
		// Get current height
		const currentHeight = answer.scrollHeight;
		const answerContent = answer.querySelector('.efp-faq-answer-content');
		
		// Set explicit height first
		answer.style.height = currentHeight + 'px';
		
		// Force reflow
		answer.offsetHeight;

		answer.classList.add('efp-animating');

		const closeDuration = Math.round(duration * closeRatio); // Use close speed ratio

		switch (animationType) {
			case 'fade':
				answer.style.transition = `opacity ${closeDuration}ms ${easing}, height ${closeDuration}ms ${easing}`;
				answer.style.opacity = '0';
				answer.style.height = '0px';
				break;

			case 'slide-fade':
				answer.style.transition = `height ${closeDuration}ms ${easing}, opacity ${closeDuration}ms ${easing}`;
				answer.style.height = '0px';
				answer.style.opacity = '0';
				break;

			case 'collapse':
				// Reverse easing for collapse
				answer.style.transition = `height ${closeDuration}ms cubic-bezier(0.4, 0.0, 0.6, 1)`;
				if (answerContent) {
					answerContent.style.transition = `transform ${closeDuration}ms cubic-bezier(0.4, 0.0, 0.6, 1)`;
					answerContent.style.transform = `translateY(-${collapseOffset}px)`;
				}
				answer.style.height = '0px';
				break;

			case 'scale':
				// Scale with opacity
				answer.style.transition = `height ${closeDuration}ms cubic-bezier(0.4, 0.0, 0.2, 1), transform ${closeDuration}ms cubic-bezier(0.4, 0.0, 0.2, 1), opacity ${closeDuration}ms cubic-bezier(0.4, 0.0, 0.2, 1)`;
				answer.style.height = '0px';
				answer.style.transform = `scaleY(${scaleStart})`;
				answer.style.opacity = '0';
				break;

			case 'slide':
			default:
				answer.style.transition = `height ${closeDuration}ms ${easing}`;
				answer.style.height = '0px';
				break;
		}

		// Cleanup after animation
		answer.addEventListener('transitionend', function onTransitionEnd(e) {
			if (e.target === answer && e.propertyName === 'height') {
				answer.style.overflow = 'hidden';
				answer.style.willChange = 'auto';
				answer.classList.remove('efp-animating');
				// Reset transforms
				if (answer.style.transform) {
					answer.style.transform = '';
				}
				if (answerContent && answerContent.style.transform) {
					answerContent.style.transform = '';
					answerContent.style.transition = '';
				}
				answer.removeEventListener('transitionend', onTransitionEnd);
				if (callback) callback();
			}
		});
	}

	/**
	 * Get icon transform based on icon type and state
	 */
	function getIconTransform(icon, isOpen) {
		const iconClass = icon.className;

		// Plus-minus icon: CSS handles vertical bar morphing
		if (iconClass.includes('efp-icon-plus-minus')) {
			return 'rotate(0deg)';
		}

		// All other icons: rotate 180deg
		return isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
	}

	/**
	 * Initialize on DOM ready
	 */
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', initFaq);
	} else {
		initFaq();
	}

	/**
	 * Re-initialize on dynamic content load (e.g., AJAX, Elementor preview)
	 */
	document.addEventListener('trained-faq-init', initFaq);

	// Elementor preview compatibility
	if (typeof window.elementorFrontend !== 'undefined') {
		window.elementorFrontend.hooks.addAction('frontend/element_ready/widget', initFaq);
	}

	/* ---------------------------------------------------------------
	 * EfpAnalytics — Lightweight event tracking module
	 *
	 * Tracks views (IntersectionObserver), clicks, closes, and read duration.
	 * Events are batched and flushed via sendBeacon (FormData) for
	 * cache-friendly, non-blocking transmission. No nonces required.
	 * ------------------------------------------------------------- */
	const EfpAnalytics = (function() {
		const config = window.trained_faq_settings?.analytics;
		const noop = { trackClick() {}, trackClose() {}, observe() {} };

		// Guard: analytics disabled or config missing
		if (!config || !config.enabled) return noop;

		// Guard: admin exclusion
		if (config.excludeAdmins && config.isAdmin) return noop;

		// Guard: Do Not Track
		if (config.respectDnt && navigator.doNotTrack === '1') return noop;

		// Guard: sampling — decide once per page load
		if (Math.random() >= config.sampleRate) return noop;

		// Guard: bot detection (no IntersectionObserver = likely bot or very old browser)
		if (typeof IntersectionObserver === 'undefined') return noop;

		// -- State -------------------------------------------------------
		const viewedFaqs = new Set();          // track once per FAQ per page
		const openTimestamps = new Map();      // faqId => Date.now()
		let eventQueue = [];                   // pending events
		let flushTimer = null;

		// -- Event queueing ----------------------------------------------
		function queueEvent(faqId, eventType, extra) {
			const event = {
				faq_id: parseInt(faqId, 10),
				event_type: eventType,
				page_url: config.pageUrl || '',
				page_type: config.pageType || '',
				product_id: config.productId || 0,
			};
			if (extra) {
				Object.assign(event, extra);
			}
			eventQueue.push(event);

			// Flush if batch reaches 20
			if (eventQueue.length >= 20) {
				flush();
			}
		}

		// -- Flush -------------------------------------------------------
		function flush() {
			if (!eventQueue.length) return;

			const batch = eventQueue;
			eventQueue = [];

			const formData = new FormData();
			formData.append('events', JSON.stringify(batch));

			// Prefer sendBeacon; fall back to fetch with keepalive
			if (navigator.sendBeacon) {
				navigator.sendBeacon(config.endpoint, formData);
			} else {
				try {
					fetch(config.endpoint, {
						method: 'POST',
						body: formData,
						keepalive: true,
					});
				} catch (e) {
					// Silently fail — analytics should never break the page
				}
			}
		}

		// -- Flush triggers ----------------------------------------------
		flushTimer = setInterval(flush, 5000);

		document.addEventListener('visibilitychange', function() {
			if (document.visibilityState === 'hidden') {
				flush();
			}
		});

		window.addEventListener('pagehide', flush);

		// -- View tracking via IntersectionObserver -----------------------
		const observer = new IntersectionObserver(function(entries) {
			entries.forEach(function(entry) {
				if (!entry.isIntersecting) return;
				if (!config.trackViews) return;

				const item = entry.target;
				const faqId = item.dataset.faqId;
				if (!faqId || viewedFaqs.has(faqId)) return;

				viewedFaqs.add(faqId);
				queueEvent(faqId, 'view');
			});
		}, { threshold: 0.5 });

		function observe() {
			const items = document.querySelectorAll('.efp-faq-item[data-faq-id]');
			items.forEach(function(item) {
				observer.observe(item);
			});
		}

		// Initial observation after DOM ready
		if (document.readyState === 'loading') {
			document.addEventListener('DOMContentLoaded', observe);
		} else {
			observe();
		}

		// Re-observe on dynamic content load
		document.addEventListener('trained-faq-init', observe);

		// -- Click tracking ----------------------------------------------
		function trackClick(faqId) {
			if (!config.trackClicks) return;
			openTimestamps.set(String(faqId), Date.now());
			queueEvent(faqId, 'click');
		}

		// -- Close tracking + read duration ------------------------------
		function trackClose(faqId) {
			const id = String(faqId);
			const extra = {};

			if (config.trackDuration && openTimestamps.has(id)) {
				const elapsed = Math.round((Date.now() - openTimestamps.get(id)) / 1000);
				extra.read_duration = Math.min(elapsed, 600);
				openTimestamps.delete(id);
			}

			queueEvent(faqId, 'close', extra);
		}

		return { trackClick, trackClose, observe };
	})();

})();
