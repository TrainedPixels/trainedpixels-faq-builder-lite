import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { ChevronDown, Lock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../shared/ui/card';
import { Label } from '../../shared/ui/label';
import { RadioGroup, RadioGroupItem } from '../../shared/ui/radio-group';
import { Slider } from '../../shared/ui/slider';
import { Separator } from '../../shared/ui/separator';
import { cn } from '../../shared/lib/utils';

const AnimationPicker = ({ settings, onChange, proActive = false }) => {
	const [advancedExpanded, setAdvancedExpanded] = useState(false);
	const effectiveType = proActive ? settings.type : 'slide';
	const handleTypeChange = (value) => {
		if ( ! proActive && value !== 'slide' ) {
			return;
		}
		onChange('type', value);
	};
	const animationTypes = [
		{ 
			value: 'slide', 
			label: __('Slide', 'trainedpixels-faq-builder-pro'), 
			description: __('Smooth vertical expansion', 'trainedpixels-faq-builder-pro'),
			demo: 'slide'
		},
		{ 
			value: 'fade', 
			label: __('Fade', 'trainedpixels-faq-builder-pro'), 
			description: __('Fade in while expanding', 'trainedpixels-faq-builder-pro'),
			demo: 'fade'
		},
		{ 
			value: 'slide-fade', 
			label: __('Slide + Fade', 'trainedpixels-faq-builder-pro'), 
			description: __('Combined smooth effect', 'trainedpixels-faq-builder-pro'),
			demo: 'slide-fade'
		},
		{ 
			value: 'collapse', 
			label: __('Collapse', 'trainedpixels-faq-builder-pro'), 
			description: __('Bouncy spring animation', 'trainedpixels-faq-builder-pro'),
			demo: 'collapse'
		},
		{ 
			value: 'scale', 
			label: __('Scale', 'trainedpixels-faq-builder-pro'), 
			description: __('Zoom effect while expanding', 'trainedpixels-faq-builder-pro'),
			demo: 'scale'
		},
		{ 
			value: 'none', 
			label: __('None', 'trainedpixels-faq-builder-pro'), 
			description: __('Instant - no animation', 'trainedpixels-faq-builder-pro'),
			demo: 'none'
		},
	];

	const easingOptions = [
		{ 
			value: 'linear', 
			label: __('Linear', 'trainedpixels-faq-builder-pro'),
			curve: 'M0,100 L100,0'
		},
		{ 
			value: 'ease', 
			label: __('Ease', 'trainedpixels-faq-builder-pro'),
			curve: 'M0,100 C25,100 10,0 100,0'
		},
		{ 
			value: 'ease-in', 
			label: __('Ease In', 'trainedpixels-faq-builder-pro'),
			curve: 'M0,100 C42,100 58,0 100,0'
		},
		{ 
			value: 'ease-out', 
			label: __('Ease Out', 'trainedpixels-faq-builder-pro'),
			curve: 'M0,100 C0,58 42,0 100,0'
		},
		{ 
			value: 'ease-in-out', 
			label: __('Ease In Out', 'trainedpixels-faq-builder-pro'),
			curve: 'M0,100 C25,100 75,0 100,0'
		},
	];

	return (
		<div className="efp-space-y-6">
			{/* Animation Type */}
			<Card>
				<CardHeader>
					<CardTitle className="efp-text-lg efp-flex efp-items-center efp-gap-2">
						{__('Animation Type', 'trainedpixels-faq-builder-pro')}
						{!proActive && (
							<span className="efp-text-[10px] efp-font-bold efp-bg-primary efp-text-primary-foreground efp-px-1.5 efp-py-0.5 efp-rounded efp-uppercase">
								PRO
							</span>
						)}
					</CardTitle>
				</CardHeader>
				<CardContent>
					<RadioGroup
						value={effectiveType}
						onValueChange={handleTypeChange}
						className="efp-grid efp-grid-cols-2 efp-gap-4"
					>
						{animationTypes.map((type) => {
							const isLocked = !proActive && type.value !== 'slide';
							return (
								<label
									key={type.value}
									className={cn(
										'efp-relative efp-flex efp-flex-col efp-gap-3 efp-rounded-lg efp-border-2 efp-p-4 efp-transition-all',
										isLocked ? 'efp-opacity-60 efp-cursor-not-allowed' : 'efp-cursor-pointer hover:efp-border-primary/50',
										effectiveType === type.value
											? 'efp-border-primary efp-bg-primary/5'
											: 'efp-border-border efp-bg-background'
									)}
								>
								<RadioGroupItem value={type.value} className="efp-sr-only" />
								<div className="efp-flex efp-items-start efp-gap-3">
									<div
										className={cn(
											'efp-flex efp-h-5 efp-w-5 efp-shrink-0 efp-items-center efp-justify-center efp-rounded-full efp-border-2',
											effectiveType === type.value
												? 'efp-border-primary'
												: 'efp-border-muted-foreground'
										)}
									>
										{effectiveType === type.value && (
											<div className="efp-h-2.5 efp-w-2.5 efp-rounded-full efp-bg-primary" />
										)}
									</div>
									<div className="efp-flex-1">
										<div className="efp-font-medium efp-text-foreground">{type.label}</div>
										<div className="efp-text-sm efp-text-muted-foreground">{type.description}</div>
									</div>
								</div>

							{/* Animated Demo Preview */}
							{type.demo !== 'none' && (
								<div className="efp-relative efp-h-16 efp-rounded efp-bg-gradient-to-br efp-from-muted/20 efp-to-muted/40 efp-p-2 efp-overflow-hidden efp-border efp-border-border/50">
									{/* Question bar (always visible) */}
									<div className="efp-h-3 efp-w-full efp-rounded efp-bg-gradient-to-r efp-from-primary/40 efp-to-primary/30 efp-mb-1 efp-shadow-sm" />
									
									{/* Answer area (animated) */}
									<div 
										className={cn(
											'efp-h-10 efp-w-full efp-rounded efp-bg-gradient-to-r efp-from-primary/20 efp-to-primary/10 efp-shadow-sm',
											type.demo === 'slide' && 'efp-animate-demo-slide',
											type.demo === 'fade' && 'efp-animate-demo-fade',
											type.demo === 'slide-fade' && 'efp-animate-demo-slide-fade',
											type.demo === 'collapse' && 'efp-animate-demo-collapse',
											type.demo === 'scale' && 'efp-animate-demo-scale'
										)}
										style={{
											animation: effectiveType === type.value 
												? `efp-demo-${type.demo} 2.5s cubic-bezier(0.4, 0, 0.2, 1) infinite`
												: 'none'
										}}
									/>
								</div>
							)}

							{type.demo === 'none' && (
								<div className="efp-relative efp-h-16 efp-rounded efp-bg-gradient-to-br efp-from-muted/20 efp-to-muted/40 efp-p-2 efp-border efp-border-border/50">
									<div className="efp-h-3 efp-w-full efp-rounded efp-bg-gradient-to-r efp-from-primary/40 efp-to-primary/30 efp-mb-1 efp-shadow-sm" />
									<div className="efp-h-10 efp-w-full efp-rounded efp-bg-gradient-to-r efp-from-primary/20 efp-to-primary/10 efp-shadow-sm" />
								</div>
							)}
							</label>
						)})}
					</RadioGroup>
					{!proActive && (
						<div className="efp-mt-4 efp-flex efp-items-center efp-justify-center">
							<div className="efp-flex efp-items-center efp-gap-2 efp-rounded-md efp-border efp-bg-background/95 efp-px-3 efp-py-2 efp-shadow-sm">
								<Lock className="efp-h-4 efp-w-4 efp-text-primary" />
								<span className="efp-text-sm efp-font-medium">
									{__('Unlock with Pro', 'trainedpixels-faq-builder-pro')}
								</span>
							</div>
						</div>
					)}
				</CardContent>
			</Card>

			{/* Duration & Easing */}
			{(effectiveType !== 'none' || !proActive) && (
				<Card>
					<CardHeader>
						<CardTitle className="efp-text-lg efp-flex efp-items-center efp-gap-2">
							{__('Timing & Easing', 'trainedpixels-faq-builder-pro')}
							{!proActive && (
								<span className="efp-text-[10px] efp-font-bold efp-bg-primary efp-text-primary-foreground efp-px-1.5 efp-py-0.5 efp-rounded efp-uppercase">
									PRO
								</span>
							)}
						</CardTitle>
					</CardHeader>
					<CardContent className="efp-space-y-6 efp-relative">
						<div className={cn('efp-space-y-6', !proActive && 'efp-opacity-50 efp-pointer-events-none')}>
						{/* Duration */}
						<div className="efp-space-y-2">
							<div className="efp-flex efp-items-center efp-justify-between">
								<Label>{__('Duration', 'trainedpixels-faq-builder-pro')}</Label>
								<span className="efp-text-sm efp-text-muted-foreground">
									{settings.duration}ms
								</span>
							</div>
							<Slider
								value={[parseInt(settings.duration)]}
								onValueChange={(value) => onChange('duration', value[0].toString())}
								min={100}
								max={1000}
								step={50}
							/>
							<div className="efp-flex efp-justify-between efp-text-xs efp-text-muted-foreground">
								<span>{__('Fast', 'trainedpixels-faq-builder-pro')}</span>
								<span>{__('Slow', 'trainedpixels-faq-builder-pro')}</span>
							</div>
						</div>

						{/* Easing */}
						<div className="efp-space-y-2">
							<Label>{__('Easing', 'trainedpixels-faq-builder-pro')}</Label>
							<p className="efp-text-xs efp-text-muted-foreground efp-mb-2">
								{__('Controls the acceleration curve of the animation', 'trainedpixels-faq-builder-pro')}
							</p>
							<RadioGroup
								value={settings.easing}
								onValueChange={(value) => onChange('easing', value)}
								className="efp-grid efp-grid-cols-3 efp-gap-2"
							>
								{easingOptions.map((option) => (
									<label
										key={option.value}
										className={cn(
											'efp-relative efp-flex efp-cursor-pointer efp-flex-col efp-items-center efp-gap-2 efp-rounded-md efp-border-2 efp-p-3 efp-transition-all hover:efp-border-primary/50',
											settings.easing === option.value
												? 'efp-border-primary efp-bg-primary/5'
												: 'efp-border-border efp-bg-background'
										)}
									>
										<RadioGroupItem value={option.value} className="efp-sr-only" />
										
										{/* Easing curve visual */}
										<svg 
											width="48" 
											height="32" 
											viewBox="0 0 100 100" 
											className="efp-w-12 efp-h-8"
											preserveAspectRatio="none"
										>
											<path
												d={option.curve}
												fill="none"
												stroke="currentColor"
												strokeWidth="3"
												className={settings.easing === option.value ? 'efp-text-primary' : 'efp-text-muted-foreground'}
											/>
										</svg>
										
										<span className="efp-text-xs efp-font-medium efp-text-center efp-leading-tight">
											{option.label}
										</span>
									</label>
							))}
						</RadioGroup>
					</div>

					{/* Advanced Settings (collapsible) */}
					<Separator />
					<button
						type="button"
						onClick={() => setAdvancedExpanded(!advancedExpanded)}
						className="efp-flex efp-w-full efp-items-center efp-justify-between efp-bg-transparent efp-border-0 efp-cursor-pointer efp-p-0 hover:efp-opacity-80 efp-transition-opacity"
					>
						<Label className="efp-text-base efp-font-semibold efp-cursor-pointer">{__('Advanced', 'trainedpixels-faq-builder-pro')}</Label>
						<ChevronDown
							className={cn(
								'efp-h-4 efp-w-4 efp-text-muted-foreground efp-transition-transform efp-duration-200',
								advancedExpanded && 'efp-rotate-180'
							)}
						/>
					</button>

					{advancedExpanded && <div className="efp-space-y-4">
						<div className="efp-space-y-2">
							<div className="efp-flex efp-items-center efp-justify-between">
								<Label>{__('Close Speed Ratio', 'trainedpixels-faq-builder-pro')}</Label>
								<span className="efp-text-sm efp-text-muted-foreground">
									{settings.close_speed_ratio || '0.85'}
								</span>
							</div>
							<p className="efp-text-xs efp-text-muted-foreground">
								{__('Close animation speed relative to open (lower = faster close)', 'trainedpixels-faq-builder-pro')}
							</p>
							<Slider
								value={[parseFloat(settings.close_speed_ratio || '0.85')]}
								onValueChange={(value) => onChange('close_speed_ratio', value[0].toFixed(2))}
								min={0.5}
								max={1.0}
								step={0.05}
							/>
						</div>

						<div className="efp-space-y-2">
							<div className="efp-flex efp-items-center efp-justify-between">
								<Label>{__('Stagger Delay (ms)', 'trainedpixels-faq-builder-pro')}</Label>
								<span className="efp-text-sm efp-text-muted-foreground">
									{settings.stagger_delay || '50'}
								</span>
							</div>
							<p className="efp-text-xs efp-text-muted-foreground">
								{__('Delay between icon and content animation', 'trainedpixels-faq-builder-pro')}
							</p>
							<Slider
								value={[parseInt(settings.stagger_delay || '50')]}
								onValueChange={(value) => onChange('stagger_delay', value[0].toString())}
								min={0}
								max={200}
								step={10}
							/>
						</div>

						{settings.type === 'collapse' && (
							<div className="efp-space-y-2">
								<div className="efp-flex efp-items-center efp-justify-between">
									<Label>{__('Collapse Bounce Offset (px)', 'trainedpixels-faq-builder-pro')}</Label>
									<span className="efp-text-sm efp-text-muted-foreground">
										{settings.collapse_bounce_offset || '4'}
									</span>
								</div>
								<p className="efp-text-xs efp-text-muted-foreground">
									{__('Vertical offset for spring animation effect', 'trainedpixels-faq-builder-pro')}
								</p>
								<Slider
									value={[parseInt(settings.collapse_bounce_offset || '4')]}
									onValueChange={(value) => onChange('collapse_bounce_offset', value[0].toString())}
									min={0}
									max={20}
									step={1}
								/>
							</div>
						)}

						{settings.type === 'scale' && (
							<div className="efp-space-y-2">
								<div className="efp-flex efp-items-center efp-justify-between">
									<Label>{__('Scale Start Value', 'trainedpixels-faq-builder-pro')}</Label>
									<span className="efp-text-sm efp-text-muted-foreground">
										{settings.scale_start_value || '0.95'}
									</span>
								</div>
								<p className="efp-text-xs efp-text-muted-foreground">
									{__('Starting scale value (lower = more dramatic zoom)', 'trainedpixels-faq-builder-pro')}
								</p>
								<Slider
									value={[parseFloat(settings.scale_start_value || '0.95')]}
									onValueChange={(value) => onChange('scale_start_value', value[0].toFixed(2))}
									min={0.5}
									max={1.0}
									step={0.05}
								/>
							</div>
						)}
					</div>}
						</div>
						{!proActive && (
							<div className="efp-absolute efp-inset-0 efp-flex efp-items-center efp-justify-center efp-pointer-events-none">
								<div className="efp-flex efp-items-center efp-gap-2 efp-rounded-md efp-border efp-bg-background/95 efp-px-3 efp-py-2 efp-shadow-sm">
									<Lock className="efp-h-4 efp-w-4 efp-text-primary" />
									<span className="efp-text-sm efp-font-medium">
										{__('Unlock with Pro', 'trainedpixels-faq-builder-pro')}
									</span>
								</div>
							</div>
						)}
				</CardContent>
			</Card>
		)}
	</div>
);
};

export default AnimationPicker;
