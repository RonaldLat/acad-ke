export interface RevealOptions {
	delay?: number;
}

export function reveal(options: RevealOptions = {}) {
	return (node: HTMLElement) => {
		if (typeof window === 'undefined') return;

		if (options.delay) {
			node.style.setProperty('--reveal-delay', `${options.delay}ms`);
		}

		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReduced || !('IntersectionObserver' in window)) {
			return;
		}

		const rect = node.getBoundingClientRect();
		if (rect.top < window.innerHeight * 0.94) {
			return;
		}

		node.classList.add('reveal-item');

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						node.classList.add('is-visible');
						observer.unobserve(node);
					}
				}
			},
			{
				threshold: 0.08,
				rootMargin: '0px 0px -24px 0px'
			}
		);

		observer.observe(node);

		return () => {
			observer.disconnect();
		};
	};
}
