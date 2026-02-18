import { __ } from '@wordpress/i18n';
import { useState, useEffect, useMemo } from '@wordpress/element';
import { Check, ChevronsUpDown, X } from 'lucide-react';
import { cn } from '../../shared/lib/utils';
import { Button } from '../../shared/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../../shared/ui/popover';
import { Input } from '../../shared/ui/input';
import { Separator } from '../../shared/ui/separator';

const FontPicker = ({ value, onChange, allowGoogleFonts = true }) => {
	const [open, setOpen] = useState(false);
	const [search, setSearch] = useState('');
	const [googleFonts, setGoogleFonts] = useState(null);
	const [loadedFonts, setLoadedFonts] = useState(new Set());

	// System fonts
	const systemFonts = [
		{ label: __('Inherit from theme', 'trainedpixels-faq-builder-pro'), value: 'inherit' },
		{ label: 'Arial', value: 'Arial, sans-serif' },
		{ label: 'Helvetica', value: 'Helvetica, sans-serif' },
		{ label: 'Times New Roman', value: '"Times New Roman", serif' },
		{ label: 'Georgia', value: 'Georgia, serif' },
		{ label: 'Courier New', value: '"Courier New", monospace' },
		{ label: 'Verdana', value: 'Verdana, sans-serif' },
		{ label: 'Tahoma', value: 'Tahoma, sans-serif' },
	];

	// Fetch Google Fonts
	useEffect(() => {
		if (!allowGoogleFonts) {
			setGoogleFonts({});
			return;
		}

		if (typeof wp !== 'undefined' && wp.apiFetch) {
			wp.apiFetch({ path: '/trained-faq-builder-pro/v1/constants' })
				.then(data => {
					if (data.googleFontsByCategory) {
						setGoogleFonts(data.googleFontsByCategory);
					} else if (data.googleFontsComplete) {
						// Convert flat list to categorized
						const categorized = {};
						Object.entries(data.googleFontsComplete).forEach(([font, category]) => {
							if (!categorized[category]) categorized[category] = [];
							categorized[category].push(font);
						});
						setGoogleFonts(categorized);
					}
				})
				.catch(() => setGoogleFonts({}));
		}
	}, [allowGoogleFonts]);

	// Filter fonts by search
	const filteredFonts = useMemo(() => {
		if (!googleFonts) return { systemFonts };
		
		const searchLower = search.toLowerCase();
		const filtered = { systemFonts };

		// Filter system fonts
		if (search) {
			filtered.systemFonts = systemFonts.filter(f => 
				f.label.toLowerCase().includes(searchLower)
			);
		}

		// Filter Google fonts by category
		Object.entries(googleFonts).forEach(([category, fonts]) => {
			const categoryFiltered = fonts.filter(f => 
				f.toLowerCase().includes(searchLower)
			);
			if (categoryFiltered.length > 0) {
				filtered[category] = categoryFiltered.slice(0, 50); // Limit 50 per category
			}
		});

		return filtered;
	}, [googleFonts, search, systemFonts]);

	// Load font dynamically with ALL weights so the preview can display any weight
	const loadFont = (fontName) => {
		if (!allowGoogleFonts) {
			return;
		}

		if (loadedFonts.has(fontName) || systemFonts.find(f => f.label === fontName)) {
			return;
		}
		const link = document.createElement('link');
		link.rel = 'stylesheet';
		link.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(/ /g, '+')}:wght@100;200;300;400;500;600;700;800;900&display=swap`;
		document.head.appendChild(link);
		setLoadedFonts(new Set([...loadedFonts, fontName]));
	};

	// Get display label for current value
	const getDisplayLabel = () => {
		const systemFont = systemFonts.find(f => f.value === value);
		if (systemFont) return systemFont.label;
		
		// Extract font name from value (e.g., "'Roboto', sans-serif" -> "Roboto")
		const match = value?.match(/['"]?([^'"]+)['"]?/);
		return match ? match[1] : value || __('Select font...', 'trainedpixels-faq-builder-pro');
	};

	const handleSelect = (fontValue, fontLabel) => {
		onChange(fontValue);
		setOpen(false);
		setSearch('');
		
		// Load the font if it's a Google font
		if (!systemFonts.find(f => f.value === fontValue)) {
			loadFont(fontLabel);
		}
	};

	const getCategoryLabel = (category) => {
		const labels = {
			'sans-serif': __('Sans Serif', 'trainedpixels-faq-builder-pro'),
			'serif': __('Serif', 'trainedpixels-faq-builder-pro'),
			'display': __('Display', 'trainedpixels-faq-builder-pro'),
			'handwriting': __('Handwriting', 'trainedpixels-faq-builder-pro'),
			'monospace': __('Monospace', 'trainedpixels-faq-builder-pro'),
		};
		return labels[category] || category;
	};

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button
					variant="outline"
					role="combobox"
					aria-expanded={open}
					className="efp-w-full efp-justify-between"
				>
					<span className="efp-truncate">{getDisplayLabel()}</span>
					<ChevronsUpDown className="efp-ml-2 efp-h-5 efp-w-5 efp-shrink-0 efp-opacity-50" />
				</Button>
			</PopoverTrigger>
			<PopoverContent className="efp-w-[400px] efp-p-0" align="start">
				<div className="efp-p-2">
					<div className="efp-relative">
						<Input
							placeholder={__('Search fonts...', 'trainedpixels-faq-builder-pro')}
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="efp-pr-8"
						/>
					{search && (
						<Button
							variant="ghost"
							size="sm"
							onClick={() => setSearch('')}
							className="efp-absolute efp-right-2 efp-top-1/2 efp--translate-y-1/2 efp-h-6 efp-w-6 efp-p-0"
						>
							<X className="efp-h-4 efp-w-4" />
						</Button>
					)}
					</div>
				</div>
				
				<Separator />
				
				<div className="efp-max-h-[400px] efp-overflow-y-auto">
					{!googleFonts ? (
						<div className="efp-p-4 efp-text-center efp-text-sm efp-text-muted-foreground">
							{__('Loading fonts...', 'trainedpixels-faq-builder-pro')}
						</div>
					) : (
						<>
							{/* System Fonts */}
							{filteredFonts.systemFonts && filteredFonts.systemFonts.length > 0 && (
							<div className="efp-px-1 efp-py-1">
								<div className="efp-px-2 efp-py-1.5 efp-text-xs efp-font-semibold efp-text-muted-foreground">
									{__('System Fonts', 'trainedpixels-faq-builder-pro')}
								</div>
							{filteredFonts.systemFonts.map((font) => (
								<div
									key={font.value}
									onClick={() => handleSelect(font.value, font.label)}
									className={cn(
										'efp-flex efp-items-center efp-justify-between efp-px-2 efp-py-1.5 efp-text-sm efp-rounded-sm efp-cursor-pointer hover:efp-bg-accent/50',
										value === font.value && 'efp-bg-accent efp-text-accent-foreground'
									)}
								>
									<span>{font.label}</span>
									{value === font.value && <Check className="efp-h-4 efp-w-4 efp-text-primary" />}
								</div>
							))}
							</div>
						)}

						{/* Google Fonts by Category */}
						{allowGoogleFonts && Object.entries(filteredFonts).filter(([key]) => key !== 'systemFonts').map(([category, fonts]) => (
							<div key={category} className="efp-px-1 efp-py-1">
								<Separator className="efp-my-1" />
								<div className="efp-px-2 efp-py-1.5 efp-text-xs efp-font-semibold efp-text-muted-foreground">
									{getCategoryLabel(category)}
								</div>
							{fonts.map((font) => {
								const fontValue = `'${font}', ${category === 'monospace' ? 'monospace' : category === 'serif' ? 'serif' : 'sans-serif'}`;
								return (
									<div
										key={font}
										onClick={() => handleSelect(fontValue, font)}
										onMouseEnter={() => loadFont(font)}
										className={cn(
											'efp-flex efp-items-center efp-justify-between efp-px-2 efp-py-1.5 efp-text-sm efp-rounded-sm efp-cursor-pointer hover:efp-bg-accent/50',
											value === fontValue && 'efp-bg-accent efp-text-accent-foreground'
										)}
										style={{ fontFamily: loadedFonts.has(font) ? `'${font}'` : 'inherit' }}
									>
										<span>{font}</span>
										{value === fontValue && <Check className="efp-h-4 efp-w-4 efp-text-primary" />}
									</div>
								);
							})}
							</div>
						))}

							{Object.keys(filteredFonts).length === 1 && filteredFonts.systemFonts.length === 0 && (
								<div className="efp-p-4 efp-text-center efp-text-sm efp-text-muted-foreground">
									{__('No fonts found', 'trainedpixels-faq-builder-pro')}
								</div>
							)}
							{!allowGoogleFonts && (
								<div className="efp-p-4 efp-text-center efp-text-xs efp-text-muted-foreground">
									{__('Enable Google Fonts in Settings → Layout to browse external font libraries.', 'trainedpixels-faq-builder-pro')}
								</div>
							)}
						</>
					)}
				</div>
			</PopoverContent>
		</Popover>
	);
};

export default FontPicker;
