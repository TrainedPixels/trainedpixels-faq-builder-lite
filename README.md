# TrainedPixels FAQ Builder – Source Code

This repository contains the **source code** for the free [TrainedPixels FAQ Builder](https://wordpress.org/plugins/trainedpixels-faq-builder/) WordPress plugin, published for transparency and open-source compliance.

The compiled plugin ZIP is distributed through WordPress.org. This source is provided so developers can review, build, or fork the plugin.

## Build Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or later
- npm v8 or later

### Steps

```bash
# 1. Clone this repository
git clone https://github.com/TrainedPixels/trainedpixels-faq-builder-lite.git
cd trainedpixels-faq-builder-lite

# 2. Install dependencies
npm install

# 3. Build
npm run build
```

The compiled files will be output to `build/`.

### Build Tools

- [webpack](https://webpack.js.org/) via [@wordpress/scripts](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-scripts/)
- [PostCSS](https://postcss.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React](https://react.dev/) (via @wordpress/element)

## Structure

```
src/
  block/       – Gutenberg block source
  manager/     – FAQ Manager admin page (React)
  settings/    – Visual Settings admin page (React)
  shared/      – Shared UI components and styles
public/
  css/         – Frontend CSS (non-compiled)
  js/          – Frontend JS (non-compiled)
```

## License

GPL-2.0-or-later. See the WordPress.org plugin page for details.
