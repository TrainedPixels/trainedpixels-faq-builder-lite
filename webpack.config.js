const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const path = require( 'path' );

module.exports = {
	...defaultConfig,
	entry: {
		settings:   path.resolve( process.cwd(), 'src', 'settings', 'index.js' ),
		manager:    path.resolve( process.cwd(), 'src', 'manager', 'index.js' ),
		block:      path.resolve( process.cwd(), 'src', 'block', 'index.js' ),
	},
	output: {
		filename: '[name].js',
		path: path.resolve( process.cwd(), 'build' ),
	},
};
