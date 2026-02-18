import { useState, useEffect, useRef } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '../../shared/ui/card';
import { Badge } from '../../shared/ui/badge';
import './Preview.css';

const Preview = ({ settings }) => {
	const allowGoogleFonts = settings.general?.enable_google_fonts === '1' || settings.general?.enable_google_fonts === 1;

	// Determine initial open indexes based on initial_state
	const getInitialOpenIndexes = () => {
		const initialState = settings.layout?.initial_state || 'all_closed';
		if (initialState === 'first_open') return [0];
		if (initialState === 'all_open') return [0, 1, 2];
		return [];
	};
	
	const [openIndexes, setOpenIndexes] = useState(getInitialOpenIndexes());
	const loadedFontsRef = useRef(new Set());
	
	// Update open indexes when initial_state changes
	useEffect(() => {
		setOpenIndexes(getInitialOpenIndexes());
	}, [settings.layout?.initial_state]);

	// Ensure Google Fonts used in settings are loaded with ALL weights
	useEffect(() => {
		if (!allowGoogleFonts) {
			return;
		}

		const fontsToLoad = [];

		// Check question font
		if (settings.question.font_family && settings.question.font_family !== 'inherit') {
			const match = settings.question.font_family.match(/['"]?([^'"]+)['"]?\s*,/);
			if (match && match[1]) fontsToLoad.push(match[1]);
		}

		// Check answer font
		if (settings.answer.font_family && settings.answer.font_family !== 'inherit') {
			const match = settings.answer.font_family.match(/['"]?([^'"]+)['"]?\s*,/);
			if (match && match[1]) fontsToLoad.push(match[1]);
		}

		fontsToLoad.forEach((fontName) => {
			if (loadedFontsRef.current.has(fontName)) return;

			// Check if a stylesheet for this font already exists
			const existing = document.querySelector(
				`link[href*="fonts.googleapis.com"][href*="${fontName.replace(/ /g, '+')}"]`
			);
			if (existing) {
				loadedFontsRef.current.add(fontName);
				return;
			}

			const link = document.createElement('link');
			link.rel = 'stylesheet';
			link.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(/ /g, '+')}:wght@100;200;300;400;500;600;700;800;900&display=swap`;
			document.head.appendChild(link);
			loadedFontsRef.current.add(fontName);
		});
	}, [settings.question.font_family, settings.answer.font_family, allowGoogleFonts]);

	const mockFaqs = [
		{
			question: __('What is your return policy?', 'trainedpixels-faq-builder-pro'),
			answer: __('You can return items within 30 days of purchase for a full refund. Items must be in original condition with tags attached.', 'trainedpixels-faq-builder-pro'),
		},
		{
			question: __('How long does shipping take?', 'trainedpixels-faq-builder-pro'),
			answer: __('Standard shipping takes 5-7 business days. Express shipping is available and takes 2-3 business days.', 'trainedpixels-faq-builder-pro'),
		},
		{
			question: __('Do you ship internationally?', 'trainedpixels-faq-builder-pro'),
			answer: __('Yes, we ship to most countries worldwide. International shipping times vary by location.', 'trainedpixels-faq-builder-pro'),
		},
	];

	const toggleFaq = (index) => {
		const mode = settings.layout.default_mode;
		
		if (mode === 'accordion') {
			setOpenIndexes(openIndexes.includes(index) ? [] : [index]);
		} else {
			setOpenIndexes(
				openIndexes.includes(index)
					? openIndexes.filter(i => i !== index)
					: [...openIndexes, index]
			);
		}
	};

	// Build CSS custom properties from settings (INCLUDING line-height!)
	const cssVars = {
		// Question styles
		'--efp-q-font-family': settings.question.font_family || 'inherit',
		'--efp-q-font-size': `${settings.question.font_size || 18}${settings.question.font_size_unit || 'px'}`,
		'--efp-q-font-weight': settings.question.font_weight || '600',
		'--efp-q-line-height': settings.question.line_height || '1.2',
		'--efp-q-color': settings.question.font_color || '#333333',
		'--efp-q-bg': settings.question.background_color || '#f5f5f5',
		'--efp-q-padding': `${settings.question.padding_top || 16}px ${settings.question.padding_right || 20}px ${settings.question.padding_bottom || 16}px ${settings.question.padding_left || 20}px`,
		'--efp-q-border-radius': `${settings.question.border_radius || 8}px`,
		'--efp-q-icon-color': settings.question.icon_color || '#666666',
		'--efp-icon-gap': `${settings.question.icon_gap || 12}px`,
		'--efp-icon-size': `${settings.question.icon_size || 20}px`,
		'--efp-q-hover-opacity': settings.question.hover_opacity || '0.9',
		'--efp-q-focus-color': settings.question.focus_outline_color || '#2271b1',
		'--efp-q-focus-width': `${settings.question.focus_outline_width || 2}px`,
		
		// Question borders
		'--efp-q-border-top': `${settings.question.border_width_top || 0}px ${settings.question.border_style || 'none'} ${settings.question.border_color || '#dddddd'}`,
		'--efp-q-border-right': `${settings.question.border_width_right || 0}px ${settings.question.border_style || 'none'} ${settings.question.border_color || '#dddddd'}`,
		'--efp-q-border-bottom': `${settings.question.border_width_bottom || 0}px ${settings.question.border_style || 'none'} ${settings.question.border_color || '#dddddd'}`,
		'--efp-q-border-left': `${settings.question.border_width_left || 0}px ${settings.question.border_style || 'none'} ${settings.question.border_color || '#dddddd'}`,
		
		// Answer styles
		'--efp-a-font-family': settings.answer.font_family || 'inherit',
		'--efp-a-font-size': `${settings.answer.font_size || 16}${settings.answer.font_size_unit || 'px'}`,
		'--efp-a-font-weight': settings.answer.font_weight || '400',
		'--efp-a-line-height': settings.answer.line_height || '1.2',
		'--efp-a-color': settings.answer.font_color || '#555555',
		'--efp-a-bg': settings.answer.background_color || '#ffffff',
		'--efp-a-padding': `${settings.answer.padding_top || 16}px ${settings.answer.padding_right || 20}px ${settings.answer.padding_bottom || 16}px ${settings.answer.padding_left || 20}px`,
		'--efp-a-border-radius': `${settings.answer.border_radius || 0}px`,
		
		// Answer borders
		'--efp-a-border-top': `${settings.answer.border_width_top || 0}px ${settings.answer.border_style || 'none'} ${settings.answer.border_color || '#dddddd'}`,
		'--efp-a-border-right': `${settings.answer.border_width_right || 0}px ${settings.answer.border_style || 'none'} ${settings.answer.border_color || '#dddddd'}`,
		'--efp-a-border-bottom': `${settings.answer.border_width_bottom || 0}px ${settings.answer.border_style || 'none'} ${settings.answer.border_color || '#dddddd'}`,
		'--efp-a-border-left': `${settings.answer.border_width_left || 0}px ${settings.answer.border_style || 'none'} ${settings.answer.border_color || '#dddddd'}`,
		
		// Layout
		'--efp-gap': `${settings.layout.gap || 12}px`,
		'--efp-qa-gap': `${settings.layout.qa_gap || 0}px`,
		
	// Animation
	'--efp-animation-duration': `${settings.animation.duration || 300}ms`,
	'--efp-animation-easing': settings.animation.easing || 'ease',
	'--efp-scale-start': settings.animation.scale_start_value || '0.95',
	'--efp-close-speed-ratio': settings.animation.close_speed_ratio || '0.85',
	'--efp-collapse-offset': `${settings.animation.collapse_bounce_offset || 4}px`,
	'--efp-stagger-delay': `${settings.animation.stagger_delay || 50}ms`,
};

	// Get icon SVG
	const getIconElement = () => {
		const iconSize = settings.question.icon_size || '20';
		
		if (settings.question.icon === 'custom' && settings.question.custom_icon_url) {
			const hasOpenIcon = settings.question.custom_icon_url_open;
			return (
				<>
					<img 
						src={settings.question.custom_icon_url} 
						alt="" 
						className="efp-custom-icon-img efp-icon-closed"
						style={{ width: `${iconSize}px`, height: `${iconSize}px`, objectFit: 'contain' }}
					/>
					{hasOpenIcon && (
						<img 
							src={settings.question.custom_icon_url_open} 
							alt="" 
							className="efp-custom-icon-img efp-icon-open"
							style={{ width: `${iconSize}px`, height: `${iconSize}px`, objectFit: 'contain' }}
						/>
					)}
				</>
			);
		}

		// SVGs use 1em sizing to scale with CSS variable
		switch (settings.question.icon) {
			case 'chevron':
				return <svg viewBox="0 0 24 24" width="1em" height="1em"><path fill="currentColor" d="M7 10l5 5 5-5z"/></svg>;
			case 'plus-minus':
				return <svg viewBox="0 0 24 24" width="1em" height="1em"><path fill="currentColor" d="M19 13H5v-2h14v2z"/><path fill="currentColor" d="M13 5v14h-2V5h2z" className="efp-plus-vertical" /></svg>;
			case 'arrow':
				return <svg viewBox="0 0 24 24" width="1em" height="1em"><path fill="currentColor" d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg>;
			case 'caret':
				return <svg viewBox="0 0 24 24" width="1em" height="1em"><path fill="currentColor" d="M7 10l5 5 5-5z"/></svg>;
			default:
				return null;
		}
	};

	const getModeLabel = () => {
		return settings.layout.default_mode === 'accordion' 
			? __('Accordion', 'trainedpixels-faq-builder-pro')
			: __('Toggle', 'trainedpixels-faq-builder-pro');
	};

	return (
		<Card>
			<CardHeader>
				<div className="efp-flex efp-items-center efp-justify-between">
					<CardTitle>{__('Live Preview', 'trainedpixels-faq-builder-pro')}</CardTitle>
					<Badge variant="outline">{getModeLabel()}</Badge>
				</div>
				<p className="efp-text-sm efp-text-muted-foreground efp-mt-1">
					{__('Click questions to test interactions', 'trainedpixels-faq-builder-pro')}
				</p>
			</CardHeader>
			<CardContent>
				<div
					className="efp-preview-wrapper"
					style={cssVars}
					data-icon-position={settings.question.icon_position}
					data-animation-type={settings.animation.type}
					data-gap={String(settings.layout.gap)}
					data-qa-gap={String(settings.layout.qa_gap || 0)}
				>
					{mockFaqs.map((faq, index) => (
						<div
							key={index}
							className={`efp-preview-item ${openIndexes.includes(index) ? 'efp-active' : ''}`}
						>
							<button
								className="efp-preview-question"
								onClick={() => toggleFaq(index)}
								aria-expanded={openIndexes.includes(index)}
							>
								<span className="efp-preview-question-text">{faq.question}</span>
								{settings.question.icon !== 'none' && (
									<span 
										className={`efp-preview-icon efp-icon-${settings.question.icon}`}
										data-animation={settings.question.icon === 'custom' ? (settings.question.custom_icon_animation || 'fade') : undefined}
									>
										{getIconElement()}
									</span>
								)}
							</button>
							<div className="efp-preview-answer">
								<div className="efp-preview-answer-content">
									{faq.answer}
								</div>
							</div>
						</div>
					))}
				</div>
				
				{/* Preview Info */}
				<div className="efp-mt-4 efp-space-y-2 efp-text-sm">
					<div className="efp-flex efp-justify-between efp-text-muted-foreground">
						<span>{__('Animation:', 'trainedpixels-faq-builder-pro')}</span>
						<span className="efp-font-medium efp-text-foreground">
							{settings.animation.type}
						</span>
					</div>
					<div className="efp-flex efp-justify-between efp-text-muted-foreground">
						<span>{__('Duration:', 'trainedpixels-faq-builder-pro')}</span>
						<span className="efp-font-medium efp-text-foreground">
							{settings.animation.duration}ms
						</span>
					</div>
					<div className="efp-flex efp-justify-between efp-text-muted-foreground">
						<span>{__('Icon:', 'trainedpixels-faq-builder-pro')}</span>
						<span className="efp-font-medium efp-text-foreground">
							{settings.question.icon === 'custom' ? __('Custom', 'trainedpixels-faq-builder-pro') : settings.question.icon}
						</span>
					</div>
				</div>
			</CardContent>
		</Card>
	);
};

export default Preview;
