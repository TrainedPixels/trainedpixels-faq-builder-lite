import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { ChevronDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../shared/ui/card';
import { Label } from '../../shared/ui/label';
import { Input } from '../../shared/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../shared/ui/select';
import { Slider } from '../../shared/ui/slider';
import { Separator } from '../../shared/ui/separator';
import FontPicker from './FontPicker';
import IconPicker from './IconPicker';
import ColorPicker from './ColorPicker';
import BorderControl from './BorderControl';
import BoxModelControl from './BoxModelControl';
import { cn } from '../../shared/lib/utils';

const StylePanel = ({ type, settings, onChange, allowGoogleFonts = true, isPro = false }) => {
	const isQuestion = type === 'question';
	const [hoverExpanded, setHoverExpanded] = useState(false);

	return (
		<div className="efp-space-y-6">
			{/* Card 1: Appearance (hero card -- covers 80% of what users need) */}
			<Card>
				<CardHeader>
					<CardTitle className="efp-text-lg">
						{__('Appearance', 'trainedpixels-faq-builder-pro')}
					</CardTitle>
				</CardHeader>
				<CardContent className="efp-space-y-4">
					{/* Font Family */}
					<div className="efp-space-y-2">
						<Label>{__('Font Family', 'trainedpixels-faq-builder-pro')}</Label>
						<FontPicker
							value={settings.font_family}
							onChange={(value) => onChange('font_family', value)}
							allowGoogleFonts={allowGoogleFonts}
						/>
					</div>

					{/* Font Size + Unit | Font Weight (2-col grid) */}
					<div className="efp-grid efp-grid-cols-2 efp-gap-4">
						<div className="efp-space-y-2">
							<Label>{__('Font Size', 'trainedpixels-faq-builder-pro')}</Label>
							<div className="efp-flex efp-gap-2">
								<Input
									type="number"
									value={settings.font_size}
									onChange={(e) => onChange('font_size', e.target.value)}
									min="10"
									max="100"
									className="efp-w-20"
								/>
								<Select
									value={settings.font_size_unit || 'px'}
									onValueChange={(value) => onChange('font_size_unit', value)}
								>
									<SelectTrigger className="efp-w-20">
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="px">px</SelectItem>
										<SelectItem value="em">em</SelectItem>
										<SelectItem value="rem">rem</SelectItem>
									</SelectContent>
								</Select>
							</div>
						</div>

						<div className="efp-space-y-2">
							<Label>{__('Font Weight', 'trainedpixels-faq-builder-pro')}</Label>
							<Select
								value={settings.font_weight || '400'}
								onValueChange={(value) => onChange('font_weight', value)}
							>
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="100">100 - Thin</SelectItem>
									<SelectItem value="200">200 - Extra Light</SelectItem>
									<SelectItem value="300">300 - Light</SelectItem>
									<SelectItem value="400">400 - Normal</SelectItem>
									<SelectItem value="500">500 - Medium</SelectItem>
									<SelectItem value="600">600 - Semi Bold</SelectItem>
									<SelectItem value="700">700 - Bold</SelectItem>
									<SelectItem value="800">800 - Extra Bold</SelectItem>
									<SelectItem value="900">900 - Black</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>

					{/* Text Color | Background Color (2-col grid) */}
					<div className="efp-grid efp-grid-cols-2 efp-gap-4">
						<ColorPicker
							label={__('Text Color', 'trainedpixels-faq-builder-pro')}
							value={settings.font_color}
							onChange={(value) => onChange('font_color', value)}
						/>
						<ColorPicker
							label={__('Background', 'trainedpixels-faq-builder-pro')}
							value={settings.background_color}
							onChange={(value) => onChange('background_color', value)}
						/>
					</div>

					{/* Line Height */}
					<div className="efp-space-y-2">
						<div className="efp-flex efp-items-center efp-justify-between">
							<Label>{__('Line Height', 'trainedpixels-faq-builder-pro')}</Label>
							<span className="efp-text-sm efp-text-muted-foreground">
								{settings.line_height || '1.2'}
							</span>
						</div>
						<Slider
							value={[parseFloat(settings.line_height || '1.2')]}
							onValueChange={(value) => onChange('line_height', value[0].toFixed(1))}
							min={0.8}
							max={3}
							step={0.1}
						/>
					</div>
				</CardContent>
			</Card>

			{/* Card 2: Icon (Question only) */}
			{isQuestion && settings.icon !== undefined && (
				<Card>
					<CardHeader>
						<CardTitle className="efp-text-lg">
							{__('Icon', 'trainedpixels-faq-builder-pro')}
						</CardTitle>
					</CardHeader>
					<CardContent className="efp-space-y-4">
						<IconPicker
							value={settings.icon}
							position={settings.icon_position}
							customIconUrl={settings.custom_icon_url || ''}
							customIconUrlOpen={settings.custom_icon_url_open || ''}
							customIconAnimation={settings.custom_icon_animation || 'fade'}
							onIconChange={(value) => onChange('icon', value)}
							onPositionChange={(value) => onChange('icon_position', value)}
							onCustomIconChange={(value) => onChange('custom_icon_url', value)}
							onCustomIconChangeOpen={(value) => onChange('custom_icon_url_open', value)}
							onCustomIconAnimationChange={(value) => onChange('custom_icon_animation', value)}
							isPro={isPro}
						/>

						{/* Icon Color + Position on same row */}
						<div className="efp-grid efp-grid-cols-2 efp-gap-4">
							<ColorPicker
								label={__('Icon Color', 'trainedpixels-faq-builder-pro')}
								value={settings.icon_color}
								onChange={(value) => onChange('icon_color', value)}
							/>
						</div>

						{/* Icon Size | Icon Gap side by side */}
						<div className="efp-grid efp-grid-cols-2 efp-gap-4">
							<div className="efp-space-y-2">
								<div className="efp-flex efp-items-center efp-justify-between">
									<Label>{__('Icon Size', 'trainedpixels-faq-builder-pro')}</Label>
									<span className="efp-text-xs efp-text-muted-foreground">
										{settings.icon_size || '20'}px
									</span>
								</div>
								<Slider
									value={[parseInt(settings.icon_size || '20')]}
									onValueChange={(value) => onChange('icon_size', value[0].toString())}
									min={12}
									max={48}
									step={1}
								/>
							</div>
							<div className="efp-space-y-2">
								<div className="efp-flex efp-items-center efp-justify-between">
									<Label>{__('Icon Gap', 'trainedpixels-faq-builder-pro')}</Label>
									<span className="efp-text-xs efp-text-muted-foreground">
										{settings.icon_gap || '12'}px
									</span>
								</div>
								<Slider
									value={[parseInt(settings.icon_gap || '12')]}
									onValueChange={(value) => onChange('icon_gap', value[0].toString())}
									min={0}
									max={50}
									step={1}
								/>
							</div>
						</div>
					</CardContent>
				</Card>
			)}

			{/* Card 3: Spacing & Border (merged) */}
			<Card>
				<CardHeader>
					<CardTitle className="efp-text-lg">
						{__('Spacing & Border', 'trainedpixels-faq-builder-pro')}
					</CardTitle>
				</CardHeader>
			<CardContent className="efp-space-y-4">
				{/* Padding - Visual Box Model */}
				<BoxModelControl
					label={__('Padding (px)', 'trainedpixels-faq-builder-pro')}
					value={{
						top: settings.padding_top,
						right: settings.padding_right,
						bottom: settings.padding_bottom,
						left: settings.padding_left
					}}
					onChange={(values) => {
						onChange({
							padding_top: values.top,
							padding_right: values.right,
							padding_bottom: values.bottom,
							padding_left: values.left,
						});
					}}
					showLinkToggle={true}
				/>

					{/* Border Radius */}
					<div className="efp-space-y-2">
						<div className="efp-flex efp-items-center efp-justify-between">
							<Label>{__('Border Radius (px)', 'trainedpixels-faq-builder-pro')}</Label>
							<span className="efp-text-sm efp-text-muted-foreground">
								{settings.border_radius || '0'}
							</span>
						</div>
						<Slider
							value={[parseInt(settings.border_radius || '0')]}
							onValueChange={(value) => onChange('border_radius', value[0].toString())}
							min={0}
							max={50}
							step={1}
						/>
					</div>

					{/* Border section */}
					<Separator />
					<Label className="efp-text-sm efp-font-medium efp-text-muted-foreground">{__('Border', 'trainedpixels-faq-builder-pro')}</Label>
					<BorderControl
						value={{
							top: settings.border_width_top || '0',
							right: settings.border_width_right || '0',
							bottom: settings.border_width_bottom || '0',
							left: settings.border_width_left || '0',
							style: settings.border_style || 'none',
							color: settings.border_color || '#dddddd',
							linked: true
						}}
						onChange={(borderValue) => {
							onChange({
								border_width_top: borderValue.top,
								border_width_right: borderValue.right,
								border_width_bottom: borderValue.bottom,
								border_width_left: borderValue.left,
								border_style: borderValue.style,
								border_color: borderValue.color,
							});
						}}
					/>
				</CardContent>
			</Card>

		{/* Collapsible: Hover & Accessibility (Question only, collapsed by default) */}
		{isQuestion && (
			<div className="efp-rounded-lg efp-border efp-border-border efp-bg-card efp-shadow-sm">
					<button
						type="button"
						onClick={() => setHoverExpanded(!hoverExpanded)}
						className="efp-flex efp-w-full efp-items-center efp-justify-between efp-px-6 efp-py-4 efp-text-left efp-bg-transparent efp-border-0 efp-cursor-pointer hover:efp-bg-muted/50 efp-transition-colors efp-rounded-lg"
					>
						<span className="efp-text-lg efp-font-semibold efp-text-foreground">
							{__('Hover & Accessibility', 'trainedpixels-faq-builder-pro')}
						</span>
						<ChevronDown
							className={cn(
								'efp-h-5 efp-w-5 efp-text-muted-foreground efp-transition-transform efp-duration-200',
								hoverExpanded && 'efp-rotate-180'
							)}
						/>
					</button>
					{hoverExpanded && (
						<div className="efp-px-6 efp-pb-6 efp-space-y-4">
							<div className="efp-space-y-2">
								<div className="efp-flex efp-items-center efp-justify-between">
									<Label>{__('Hover Opacity', 'trainedpixels-faq-builder-pro')}</Label>
									<span className="efp-text-sm efp-text-muted-foreground">
										{settings.hover_opacity || '0.9'}
									</span>
								</div>
								<Slider
									value={[parseFloat(settings.hover_opacity || '0.9')]}
									onValueChange={(value) => onChange('hover_opacity', value[0].toFixed(2))}
									min={0.5}
									max={1.0}
									step={0.05}
								/>
							</div>

							<div className="efp-grid efp-grid-cols-2 efp-gap-4">
								<ColorPicker
									label={__('Focus Outline Color', 'trainedpixels-faq-builder-pro')}
									value={settings.focus_outline_color || '#2271b1'}
									onChange={(value) => onChange('focus_outline_color', value)}
								/>
								<div className="efp-space-y-2">
									<Label>{__('Focus Outline Width (px)', 'trainedpixels-faq-builder-pro')}</Label>
									<Input
										type="number"
										value={settings.focus_outline_width || '2'}
										onChange={(e) => onChange('focus_outline_width', e.target.value)}
										min="1"
										max="5"
									/>
								</div>
							</div>
						</div>
					)}
				</div>
			)}
		</div>
	);
};

export default StylePanel;
