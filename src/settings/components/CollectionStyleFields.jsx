import { __ } from '@wordpress/i18n';
import { Label } from '../../shared/ui/label';
import { Input } from '../../shared/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../shared/ui/select';
import FontPicker from './FontPicker';
import ColorPicker from './ColorPicker';

/**
 * Simplified styling fields for WooCommerce collection titles/subtitles.
 * Handles prefixed settings keys (e.g., title_font_family, subtitle_font_size).
 */
const CollectionStyleFields = ({ settings, onChange, prefix, allowGoogleFonts = true }) => {
	const getPrefixedKey = (key) => `${prefix}${key}`;
	const getValue = (key) => settings[getPrefixedKey(key)];
	const setValue = (key, value) => onChange(getPrefixedKey(key), value);

	return (
		<div className="efp-space-y-4">
			{/* Font Family */}
			<div className="efp-space-y-2">
				<Label>{__('Font Family', 'trainedpixels-faq-builder-pro')}</Label>
				<FontPicker
					value={getValue('font_family')}
					onChange={(value) => setValue('font_family', value)}
					allowGoogleFonts={allowGoogleFonts}
				/>
			</div>

			{/* Font Size & Weight Row */}
			<div className="efp-grid efp-grid-cols-2 efp-gap-4">
				<div className="efp-space-y-2">
					<Label>{__('Font Size', 'trainedpixels-faq-builder-pro')}</Label>
					<div className="efp-flex efp-gap-2">
						<Input
							type="number"
							value={getValue('font_size')}
							onChange={(e) => setValue('font_size', e.target.value)}
							min="10"
							max="100"
							className="efp-w-20"
						/>
						<Select
							value={getValue('font_size_unit') || 'px'}
							onValueChange={(value) => setValue('font_size_unit', value)}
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
					value={getValue('font_weight') || '400'}
					onValueChange={(value) => setValue('font_weight', value)}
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

			{/* Font Color */}
			<div className="efp-space-y-2">
				<ColorPicker
					label={__('Text Color', 'trainedpixels-faq-builder-pro')}
					value={getValue('font_color')}
					onChange={(value) => setValue('font_color', value)}
				/>
			</div>

			{/* Margin Bottom */}
			<div className="efp-space-y-2">
				<Label>{__('Margin Bottom', 'trainedpixels-faq-builder-pro')}</Label>
				<div className="efp-flex efp-gap-2">
					<Input
						type="number"
						value={getValue('margin_bottom')}
						onChange={(e) => setValue('margin_bottom', e.target.value)}
						min="0"
						max="100"
						className="efp-w-20"
					/>
					<Select
						value={getValue('margin_bottom_unit') || 'px'}
						onValueChange={(value) => setValue('margin_bottom_unit', value)}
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
		</div>
	);
};

export default CollectionStyleFields;
