import { __ } from '@wordpress/i18n';
import { InspectorControls } from '@wordpress/block-editor';
import { 
	PanelBody, 
	SelectControl,
	ToggleControl,
	RangeControl,
	CheckboxControl,
	Placeholder,
	Spinner
} from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { createElement } from '@wordpress/element';
import ServerSideRender from '@wordpress/server-side-render';

// Custom plugin icon
const pluginIcon = createElement(
	'svg',
	{ width: 24, height: 24, viewBox: '0 0 512 512', fill: 'currentColor' },
	createElement('path', {
		d: 'M61.05,394.04v18.27c0,23.95,19.41,43.35,43.35,43.35h289c23.95,0,43.35-19.41,43.35-43.35v-115.6c-27.77,17.79-60.55,28.48-95.75,29.47-1.81.06-3.62.08-5.44.08-12.03,0-23.81-1.13-35.22-3.3-.01,0-.03,0-.04,0-.62-.1-1.23-.21-1.84-.35-.08-.01-.16-.03-.24-.05-5.69-1.31-10.73-4.3-14.59-8.42h0c-.88-.94-1.69-1.94-2.44-2.99,0,0,0-.01-.01-.02-7.78-8.67-19-14.18-31.51-14.39-.26-.01-.51-.02-.77-.02s-.51,0-.77.02c-12.52.22-23.74,5.73-31.51,14.39,0,0-.01.01-.01.02-.75,1.05-1.56,2.05-2.44,2.98h0c-3.86,4.13-8.9,7.12-14.59,8.43-.08.02-.16.04-.24.05-.61.14-1.22.26-1.84.35-.01,0-.03,0-.04,0-11.41,2.17-23.18,3.3-35.22,3.3-1.82,0-3.64-.03-5.44-.08-35.2-.99-67.97-11.68-95.75-29.47v97.33Z'
	}),
	createElement('path', {
		d: 'M436.76,171.86v67.05c-27.77-17.79-60.55-28.48-95.75-29.47-1.81-.06-3.62-.08-5.44-.08-21.42,0-42,3.58-61.18,10.19-.93.32-1.85.65-2.78.99,0,0-.01,0-.03,0-7.13,2.36-14.75,3.64-22.68,3.64s-15.55-1.28-22.68-3.64c-.01,0-.02,0-.03,0-.92-.34-1.85-.67-2.78-.99-19.18-6.6-39.76-10.19-61.18-10.19-1.82,0-3.64.03-5.44.08-35.2.99-67.97,11.68-95.75,29.47v-115.6c0-23.95,19.41-43.35,43.35-43.35h257.96c13.35-10.18,29.14-17.6,46.68-21.22,22.65-4.67,45.11-2.37,65.18,5.45.04.01.07.02.11.04.1.03.21.08.31.12,1.03.45,1.84,1.38,2.08,2.58.25,1.21-.14,2.41-.95,3.24-.02.02-.03.03-.04.05-.06.06-.13.12-.19.18-4.93,4.86-10.31,9.29-16.09,13.22,11.31,5.52,21.47,12.79,30.21,21.39.03.03.05.05.08.08.08.07.16.15.23.23.77.82,1.14,2,.9,3.19-.25,1.21-1.09,2.16-2.15,2.6-.02,0-.04.02-.06.03-.08.03-.16.06-.24.09-16.13,6.3-33.82,9.03-51.92,7.44.16,1.53.26,3.09.26,4.66v48.55Z'
	}),
	createElement('path', {
		d: 'M308.01,274.11c.83.32,1.66.61,2.5.89h0c1.72.57,3.45,1.06,5.20,1.46.01,0,.03,0,.05.01,1.03.24,2.06.44,3.11.61t.01,0c5.88,1.01,11.87,1.09,17.73.28l.41-.06c5.85-.85,11.58-2.6,16.94-5.21t.01,0c.95-.46,1.89-.94,2.81-1.46.01,0,.03-.02.04-.03,1.57-.88,3.10-1.83,4.59-2.86.73-.50,1.45-1.02,2.16-1.55.03-.02.05-.04.08-.06.43-.70.63-1.54.51-2.41-.12-.88-.56-1.63-1.17-2.18h0s-.05-.02-.08-.03c-.82-.32-1.65-.61-2.48-.88-1.67-.56-3.38-1.03-5.09-1.43,0,0,0,0-.01,0,0,0,0,0-.01,0-1.12-.26-2.25-.49-3.38-.68t-.01,0s-.02,0-.03,0c-5.84-.98-11.77-1.06-17.59-.25l-.39.06c-5.81.85-11.49,2.57-16.82,5.15,0,0-.02,0-.02,0t-.01,0c-1.04.50-2.06,1.03-3.06,1.59,0,0,0,0-.01,0,0,0,0,0-.01,0-1.53.86-3.04,1.78-4.49,2.79-.73.49-1.44,1.01-2.14,1.54-.02.02-.04.03-.06.05h0s0,0,0,0c-.43.70-.64,1.54-.51,2.42.12.87.55,1.63,1.16,2.17.03.01.06.02.10.04Z'
	}),
	createElement('path', {
		d: 'M136.39,267.75c1.49,1.03,3.02,1.98,4.59,2.86.01,0,.03.02.04.03.92.51,1.86,1,2.81,1.46t.01,0c5.37,2.61,11.10,4.36,16.94,5.21l.41.06c5.86.81,11.84.73,17.73-.28t.01,0c1.04-.18,2.07-.38,3.11-.61.01,0,.03,0,.05-.01,1.75-.40,3.48-.89,5.20-1.46h0c.84-.27,1.67-.57,2.50-.89.03-.01.06-.02.10-.04.61-.55,1.03-1.30,1.16-2.17.12-.88-.08-1.72-.51-2.42h0s0,0,0,0c-.02-.02-.04-.03-.06-.05-.70-.53-1.42-1.05-2.14-1.54-1.45-1.01-2.96-1.93-4.49-2.79,0,0,0,0-.01,0,0,0,0,0-.01,0-1-.56-2.02-1.10-3.06-1.59t-.01,0s-.02,0-.02,0c-5.33-2.57-11.01-4.30-16.82-5.15l-.39-.06c-5.81-.81-11.75-.73-17.59.25,0,0-.02,0-.03,0t-.01,0c-1.13.19-2.26.42-3.38.68,0,0,0,0-.01,0,0,0,0,0-.01,0-1.71.40-3.42.86-5.09,1.43-.84.28-1.66.57-2.48.88-.03,0-.05.02-.08.03h0c-.62.55-1.05,1.31-1.17,2.18-.12.87.07,1.71.51,2.41.03.02.05.04.08.06.71.53,1.42,1.05,2.16,1.55Z'
	})
);

const Edit = ({ attributes, setAttributes }) => {
	const { categories, mode, limit, orderby, order, schema } = attributes;

	// Fetch FAQ categories - taxonomy slug must match Trained_Faq_Defaults::TAXONOMY
	const faqCategories = useSelect((select) => {
		const { getEntityRecords } = select('core');
		return getEntityRecords('taxonomy', 'faq_category', { per_page: -1 }) || [];
	}, []);

	// Check if categories are still loading
	const isLoadingCategories = !faqCategories || faqCategories.length === 0;

	return (
		<>
			<InspectorControls>
				<PanelBody title={__('FAQ Settings', 'trainedpixels-faq-builder-pro')} initialOpen={true}>
					{!isLoadingCategories && faqCategories.length > 0 ? (
						<div style={{ marginBottom: '16px' }}>
							<p style={{ fontWeight: 600, marginBottom: '8px' }}>
								{__('Categories', 'trainedpixels-faq-builder-pro')}
							</p>
							{faqCategories.map((category) => (
								<CheckboxControl
									key={category.id}
									label={category.name}
									checked={categories.includes(category.slug)}
									onChange={(checked) => {
										const newCategories = checked
											? [...categories, category.slug]
											: categories.filter((cat) => cat !== category.slug);
										setAttributes({ categories: newCategories });
									}}
								/>
							))}
						</div>
					) : (
						<p>{__('No FAQ categories found.', 'trainedpixels-faq-builder-pro')}</p>
					)}

					<SelectControl
						label={__('Display Mode', 'trainedpixels-faq-builder-pro')}
						value={mode}
						options={[
							{ label: __('Default (from settings)', 'trainedpixels-faq-builder-pro'), value: '' },
							{ label: __('Accordion', 'trainedpixels-faq-builder-pro'), value: 'accordion' },
							{ label: __('Toggle', 'trainedpixels-faq-builder-pro'), value: 'toggle' },
						]}
						onChange={(value) => setAttributes({ mode: value })}
						help={__('Accordion: only one answer open at a time. Toggle: multiple answers can be open.', 'trainedpixels-faq-builder-pro')}
					/>

					<RangeControl
						label={__('Limit', 'trainedpixels-faq-builder-pro')}
						value={limit}
						onChange={(value) => setAttributes({ limit: value })}
						min={-1}
						max={50}
						help={__('Maximum number of FAQs to display (-1 for all)', 'trainedpixels-faq-builder-pro')}
					/>

					<SelectControl
						label={__('Order By', 'trainedpixels-faq-builder-pro')}
						value={orderby}
						options={[
							{ label: __('Menu Order', 'trainedpixels-faq-builder-pro'), value: 'menu_order' },
							{ label: __('Title', 'trainedpixels-faq-builder-pro'), value: 'title' },
							{ label: __('Date', 'trainedpixels-faq-builder-pro'), value: 'date' },
							{ label: __('Random', 'trainedpixels-faq-builder-pro'), value: 'rand' },
						]}
						onChange={(value) => setAttributes({ orderby: value })}
					/>

					<SelectControl
						label={__('Order', 'trainedpixels-faq-builder-pro')}
						value={order}
						options={[
							{ label: __('Ascending', 'trainedpixels-faq-builder-pro'), value: 'ASC' },
							{ label: __('Descending', 'trainedpixels-faq-builder-pro'), value: 'DESC' },
						]}
						onChange={(value) => setAttributes({ order: value })}
					/>

					<ToggleControl
						label={__('Include in FAQ Schema', 'trainedpixels-faq-builder-pro')}
						checked={schema}
						onChange={(value) => setAttributes({ schema: value })}
						help={__('Enable to include these FAQs in the page\'s FAQ schema markup for SEO.', 'trainedpixels-faq-builder-pro')}
					/>
				</PanelBody>
			</InspectorControls>

			<div className="wp-block-trained-faq-builder-faq-list">
				<ServerSideRender
					block="trained-faq-builder/faq-list"
					attributes={attributes}
				LoadingResponsePlaceholder={() => (
					<Placeholder icon={pluginIcon} label={__('Trained FAQ Builder', 'trainedpixels-faq-builder-pro')}>
						<Spinner />
					</Placeholder>
				)}
				EmptyResponsePlaceholder={() => (
					<Placeholder icon={pluginIcon} label={__('Trained FAQ Builder', 'trainedpixels-faq-builder-pro')}>
						<p>{__('No FAQs found with the current settings.', 'trainedpixels-faq-builder-pro')}</p>
					</Placeholder>
				)}
					ErrorResponsePlaceholder={() => (
						<Placeholder icon="warning" label={__('Error', 'trainedpixels-faq-builder-pro')}>
							<p>{__('Failed to load FAQ preview.', 'trainedpixels-faq-builder-pro')}</p>
						</Placeholder>
					)}
				/>
			</div>
		</>
	);
};

export default Edit;
