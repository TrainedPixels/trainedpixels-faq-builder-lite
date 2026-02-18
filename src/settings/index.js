import { createRoot } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import '../shared/styles.css';
import App from './App';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
	const root = document.getElementById('trained-faq-settings-root');
	
	if (root) {
		createRoot(root).render(<App />);
	}
});
