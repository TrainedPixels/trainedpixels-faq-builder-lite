import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import { Upload, X, AlignLeft, AlignRight, AlignJustify, Image as ImageIcon } from 'lucide-react';
import { cn } from '../../shared/lib/utils';
import { Label } from '../../shared/ui/label';
import { Button } from '../../shared/ui/button';
import { RadioGroup, RadioGroupItem } from '../../shared/ui/radio-group';
import ProFeatureCard from '../../shared/ui/ProFeatureCard';

const IconPicker = ({
	value,
	position,
	customIconUrl,
	customIconUrlOpen,
	customIconAnimation,
	onIconChange,
	onPositionChange,
	onCustomIconChange,
	onCustomIconChangeOpen,
	onCustomIconAnimationChange,
	isPro = false,
}) => {
	// Preset icons
	const icons = [
		{
			value: 'chevron',
			label: __('Chevron', 'trainedpixels-faq-builder-pro'),
			svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>',
		},
		{
			value: 'plus-minus',
			label: __('Plus/Minus', 'trainedpixels-faq-builder-pro'),
			svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 13H5v-2h14v2z"/><path d="M13 5v14h-2V5h2z" class="efp-plus-vertical"/></svg>',
		},
		{
			value: 'arrow',
			label: __('Arrow', 'trainedpixels-faq-builder-pro'),
			svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg>',
		},
		{
			value: 'caret',
			label: __('Caret', 'trainedpixels-faq-builder-pro'),
			svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>',
		},
		{
			value: 'custom',
			label: __('Custom', 'trainedpixels-faq-builder-pro'),
			icon: ImageIcon,
		},
	];

	const positions = [
		{
			value: 'left',
			label: __('Left', 'trainedpixels-faq-builder-pro'),
			description: __('Icon before text', 'trainedpixels-faq-builder-pro'),
			icon: AlignLeft,
		},
		{
			value: 'right',
			label: __('Right', 'trainedpixels-faq-builder-pro'),
			description: __('Icon after text', 'trainedpixels-faq-builder-pro'),
			icon: AlignRight,
		},
		{
			value: 'justified',
			label: __('Justified', 'trainedpixels-faq-builder-pro'),
			description: __('Text left, icon right edge', 'trainedpixels-faq-builder-pro'),
			icon: AlignJustify,
		},
	];

	const handleCustomIconUpload = (iconState = 'closed') => {
		if (typeof wp === 'undefined' || typeof wp.media === 'undefined') {
			alert(__('WordPress media library is not loaded. Please refresh the page and try again.', 'trainedpixels-faq-builder-pro'));
			return;
		}

		const isOpen = iconState === 'open';
		const frame = wp.media({
			title: isOpen ? __('Select Open State Icon', 'trainedpixels-faq-builder-pro') : __('Select Closed State Icon', 'trainedpixels-faq-builder-pro'),
			button: { text: __('Use this icon', 'trainedpixels-faq-builder-pro') },
			multiple: false,
			library: {
				type: ['image/svg+xml', 'image/png', 'image/jpg', 'image/jpeg', 'image/gif'],
			},
		});

		frame.on('select', () => {
			const attachment = frame.state().get('selection').first().toJSON();
			if (attachment.url) {
				if (isOpen) {
					onCustomIconChangeOpen(attachment.url);
				} else {
					onCustomIconChange(attachment.url);
				}
				onIconChange('custom');
			}
		});

		frame.open();
	};

	const handleRemoveCustomIcon = (iconState = 'closed') => {
		if (iconState === 'open') {
			onCustomIconChangeOpen('');
		} else {
			onCustomIconChange('');
			// Only revert to chevron if both icons are removed
			if (!customIconUrlOpen) {
				onIconChange('chevron');
			}
		}
	};

	return (
		<div className="efp-space-y-5">
			{/* Icon Selection Grid */}
			<div className="efp-space-y-2">
				<Label>{__('Icon Style', 'trainedpixels-faq-builder-pro')}</Label>
			<div className="efp-grid efp-grid-cols-5 efp-gap-2">
				{icons.map((icon) => {
					const IconComponent = icon.icon;

					return (
						<Button
							key={icon.value}
							type="button"
							variant="ghost"
							onClick={() => onIconChange(icon.value)}
							className={cn(
								'efp-flex efp-flex-col efp-items-center efp-gap-1.5 efp-p-3 efp-h-auto efp-border',
								value === icon.value
									? 'efp-bg-primary/10 efp-border-primary efp-text-primary'
									: 'efp-border-border hover:efp-bg-accent'
							)}
						>
							{IconComponent ? (
								<IconComponent className="efp-w-6 efp-h-6" />
							) : icon.svg ? (
								<span
									className="efp-w-6 efp-h-6"
									dangerouslySetInnerHTML={{ __html: icon.svg }}
								/>
							) : (
								<span className="efp-w-6 efp-h-6 efp-flex efp-items-center efp-justify-center efp-text-muted-foreground">
									—
								</span>
							)}
							<span className="efp-text-[10px] efp-font-medium efp-leading-tight">
								{icon.label}
							</span>
						</Button>
					);
				})}
			</div>
			</div>

			{/* Custom Icon Upload - Only shown when 'custom' is selected */}
			{value === 'custom' && (
				<div className="efp-space-y-4">
					{/* Closed State Icon */}
					<div className="efp-space-y-2">
						<Label>{__('Closed State Icon', 'trainedpixels-faq-builder-pro')}</Label>
						{customIconUrl ? (
							<div className="efp-flex efp-items-center efp-gap-3 efp-p-3 efp-rounded-md efp-border efp-border-border efp-bg-muted/30">
								<img
									src={customIconUrl}
									alt=""
									className="efp-w-8 efp-h-8 efp-object-contain"
								/>
								<div className="efp-flex-1 efp-text-sm efp-text-muted-foreground efp-truncate">
									{customIconUrl.split('/').pop()}
								</div>
								<Button
									variant="ghost"
									size="sm"
									type="button"
									onClick={() => handleRemoveCustomIcon('closed')}
									className="efp-h-8 efp-w-8 efp-p-0 efp-text-destructive"
								>
									<X className="efp-h-5 efp-w-5" />
								</Button>
								<Button
									variant="outline"
									size="sm"
									type="button"
									onClick={() => handleCustomIconUpload('closed')}
									className="hover:efp-bg-primary hover:efp-text-primary-foreground hover:efp-border-primary"
								>
									{__('Change', 'trainedpixels-faq-builder-pro')}
								</Button>
							</div>
						) : (
							<Button
								variant="outline"
								size="sm"
								type="button"
								onClick={() => handleCustomIconUpload('closed')}
								className="efp-gap-2 efp-w-full hover:efp-bg-primary hover:efp-text-primary-foreground hover:efp-border-primary"
							>
								<Upload className="efp-h-5 efp-w-5" />
								{__('Upload Closed Icon', 'trainedpixels-faq-builder-pro')}
							</Button>
						)}
					</div>

					{/* Open State Icon */}
					<div className="efp-space-y-2">
						<Label>{__('Open State Icon', 'trainedpixels-faq-builder-pro')}</Label>
						{customIconUrlOpen ? (
							<div className="efp-flex efp-items-center efp-gap-3 efp-p-3 efp-rounded-md efp-border efp-border-border efp-bg-muted/30">
								<img
									src={customIconUrlOpen}
									alt=""
									className="efp-w-8 efp-h-8 efp-object-contain"
								/>
								<div className="efp-flex-1 efp-text-sm efp-text-muted-foreground efp-truncate">
									{customIconUrlOpen.split('/').pop()}
								</div>
								<Button
									variant="ghost"
									size="sm"
									type="button"
									onClick={() => handleRemoveCustomIcon('open')}
									className="efp-h-8 efp-w-8 efp-p-0 efp-text-destructive"
								>
									<X className="efp-h-5 efp-w-5" />
								</Button>
								<Button
									variant="outline"
									size="sm"
									type="button"
									onClick={() => handleCustomIconUpload('open')}
									className="hover:efp-bg-primary hover:efp-text-primary-foreground hover:efp-border-primary"
								>
									{__('Change', 'trainedpixels-faq-builder-pro')}
								</Button>
							</div>
						) : (
							<Button
								variant="outline"
								size="sm"
								type="button"
								onClick={() => handleCustomIconUpload('open')}
								className="efp-gap-2 efp-w-full hover:efp-bg-primary hover:efp-text-primary-foreground hover:efp-border-primary"
							>
								<Upload className="efp-h-5 efp-w-5" />
								{__('Upload Open Icon', 'trainedpixels-faq-builder-pro')}
							</Button>
						)}
					</div>

				{/* Animation Type - Only shown if open icon is uploaded */}
				{customIconUrlOpen && (
					<div className="efp-space-y-2">
						<Label>{__('Animation Type', 'trainedpixels-faq-builder-pro')}</Label>
						<div className={cn('efp-grid efp-gap-2', isPro ? 'efp-grid-cols-2' : 'efp-grid-cols-1')}>
							<Button
								type="button"
								variant="ghost"
								onClick={() => onCustomIconAnimationChange('fade')}
								className={cn(
									'efp-flex efp-flex-col efp-items-center efp-gap-2 efp-p-3 efp-h-auto efp-border',
									customIconAnimation === 'fade'
										? 'efp-bg-primary/10 efp-border-primary efp-text-primary'
										: 'efp-border-border hover:efp-bg-accent'
								)}
							>
								<span className="efp-text-sm efp-font-medium">{__('Fade', 'trainedpixels-faq-builder-pro')}</span>
								<span className="efp-text-xs efp-text-muted-foreground efp-text-center">
									{__('Smooth crossfade', 'trainedpixels-faq-builder-pro')}
								</span>
							</Button>
							{isPro && (
								<Button
									type="button"
									variant="ghost"
									onClick={() => onCustomIconAnimationChange('rotate')}
									className={cn(
										'efp-flex efp-flex-col efp-items-center efp-gap-2 efp-p-3 efp-h-auto efp-border',
										customIconAnimation === 'rotate'
											? 'efp-bg-primary/10 efp-border-primary efp-text-primary'
											: 'efp-border-border hover:efp-bg-accent'
									)}
								>
									<span className="efp-text-sm efp-font-medium">{__('Rotate', 'trainedpixels-faq-builder-pro')}</span>
									<span className="efp-text-xs efp-text-muted-foreground efp-text-center">
										{__('180° rotation', 'trainedpixels-faq-builder-pro')}
									</span>
								</Button>
							)}
						</div>
						{!isPro && (
							<ProFeatureCard
								compact
								title={__('Rotate Animation', 'trainedpixels-faq-builder-pro')}
								description={__('180° icon rotation when FAQ is expanded.', 'trainedpixels-faq-builder-pro')}
							/>
						)}
					</div>
				)}

					<p className="efp-text-xs efp-text-muted-foreground">
						{__('SVG recommended for best quality. PNG, JPG, GIF also supported. Icons will automatically swap when FAQ is expanded.', 'trainedpixels-faq-builder-pro')}
					</p>
				</div>
			)}

			{/* Icon Position - Always shown */}
			{(
				<div className="efp-space-y-2">
					<Label>{__('Icon Position', 'trainedpixels-faq-builder-pro')}</Label>
					<RadioGroup
						value={position}
						onValueChange={onPositionChange}
						className="efp-grid efp-grid-cols-3 efp-gap-2"
					>
						{positions.map((pos) => {
							const PositionIcon = pos.icon;

							return (
								<label
									key={pos.value}
									className={cn(
										'efp-flex efp-flex-col efp-items-center efp-gap-1.5 efp-p-3 efp-rounded-md efp-border efp-border-border efp-cursor-pointer efp-transition-colors',
										position === pos.value
											? 'efp-bg-primary/10 efp-border-primary'
											: 'efp-bg-background hover:efp-bg-accent'
									)}
								>
									<RadioGroupItem value={pos.value} className="efp-sr-only" />
									<PositionIcon className="efp-h-6 efp-w-6 efp-text-muted-foreground" />
									<span className="efp-text-xs efp-font-medium">{pos.label}</span>
								</label>
							);
						})}
					</RadioGroup>
					<p className="efp-text-xs efp-text-muted-foreground">
						{position === 'left' && __('Icon appears on the left, directly next to the text', 'trainedpixels-faq-builder-pro')}
						{position === 'right' && __('Icon appears on the right, directly next to the text', 'trainedpixels-faq-builder-pro')}
						{position === 'justified' && __('Text on left edge, icon on right edge', 'trainedpixels-faq-builder-pro')}
					</p>
				</div>
			)}
		</div>
	);
};

export default IconPicker;
