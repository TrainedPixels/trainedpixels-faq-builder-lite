/**
 * FAQ Manager Entry Point
 * React app for professional single-view FAQ management
 */

import { createRoot } from '@wordpress/element';
import App from './App';
import '../shared/styles.css';

// Mount the app
const root = document.getElementById( 'trained-faq-manager-root' );

if ( root ) {
	createRoot( root ).render( <App /> );
}
