import { useState, useEffect } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';
import { Pencil, Trash2, GripVertical, ShoppingBag, Copy } from 'lucide-react';
import { Button } from '../../shared/ui/button';
import { Input } from '../../shared/ui/input';
import { Card, CardContent } from '../../shared/ui/card';
import { Badge } from '../../shared/ui/badge';
import { Label } from '../../shared/ui/label';
import { Checkbox } from '../../shared/ui/checkbox';
import RichTextEditor from './RichTextEditor';

const FaqRow = ({
	faq,
	categories,
	isNew,
	isEditing,
	isSelected,
	onSelect,
	onEdit,
	onSave,
	onDelete,
	onCancel,
	onDuplicate,
	proActive = false,
	hideProductCount = false,
}) => {
	const [title, setTitle] = useState('');
	const [content, setContent] = useState('');
	const [selectedCats, setSelectedCats] = useState([]);
	const [catSearch, setCatSearch] = useState('');

	useEffect(() => {
		if (faq) {
			setTitle(faq.title || '');
			setContent(faq.content || '');
			setSelectedCats(faq.categories || []);
		} else {
			setTitle('');
			setContent('');
			setSelectedCats([]);
		}
	}, [faq, isEditing, isNew]);

	const handleSave = () => {
		if (!title.trim()) return;
		onSave({
			title: title.trim(),
			content,
			categories: selectedCats,
		});
	};

	const toggleCategory = (catId) => {
		setSelectedCats((prev) =>
			prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
		);
	};

	const getCategoryNames = () => {
		if (!faq || !Array.isArray(faq.categories) || faq.categories.length === 0) return [];
		return faq.categories
			.map((catId) => categories.find((c) => c.id === catId))
			.filter(Boolean);
	};

	// Edit / New mode
	if (isEditing || isNew) {
		return (
			<Card className="efp-border-primary/30">
				<CardContent className="efp-pt-5 efp-space-y-4">
					<div className="efp-space-y-2">
						<Label>{__('Question', 'trainedpixels-faq-builder-pro')}</Label>
						<Input
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							placeholder={__('Enter the FAQ question...', 'trainedpixels-faq-builder-pro')}
							autoFocus
						/>
					</div>

					<div className="efp-space-y-2">
						<Label>{__('Answer', 'trainedpixels-faq-builder-pro')}</Label>
						<RichTextEditor
							value={content}
							onChange={setContent}
							placeholder={__('Enter the FAQ answer...', 'trainedpixels-faq-builder-pro')}
						/>
					</div>

				{categories.length > 0 && (
					<div className="efp-space-y-2">
						<Label>{__('Categories', 'trainedpixels-faq-builder-pro')}</Label>
						<Input
							placeholder={__('Search categories...', 'trainedpixels-faq-builder-pro')}
							value={catSearch}
							onChange={(e) => setCatSearch(e.target.value)}
							className="efp-h-8 efp-text-sm efp-mb-2"
						/>
						<div className="efp-flex efp-flex-wrap efp-gap-2">
							{categories.filter(c => !catSearch || c.name.toLowerCase().includes(catSearch.toLowerCase())).map((cat) => (
							<label
								key={cat.id}
								className={`efp-inline-flex efp-items-center efp-gap-1.5 efp-px-3 efp-py-1.5 efp-rounded-md efp-text-sm efp-border efp-cursor-pointer efp-transition-colors ${
									selectedCats.includes(cat.id)
										? 'efp-bg-primary/10 efp-border-primary efp-text-primary'
										: 'efp-border-border hover:efp-bg-accent'
								}`}
							>
								<Checkbox
									checked={selectedCats.includes(cat.id)}
									onCheckedChange={() => toggleCategory(cat.id)}
									className="efp-sr-only"
								/>
								{cat.name}
							</label>
								))}
							</div>
						</div>
					)}

					<div className="efp-flex efp-items-center efp-gap-2 efp-pt-2">
						<Button onClick={handleSave} disabled={!title.trim()}>
							{isNew ? __('Create FAQ', 'trainedpixels-faq-builder-pro') : __('Save Changes', 'trainedpixels-faq-builder-pro')}
						</Button>
						<Button variant="ghost" onClick={onCancel}>
							{__('Cancel', 'trainedpixels-faq-builder-pro')}
						</Button>
					</div>
				</CardContent>
			</Card>
		);
	}

	// View mode
	const catNames = getCategoryNames();

	return (
		<div className={`efp-flex efp-items-center efp-gap-3 efp-px-4 efp-py-2 efp-rounded-md efp-border efp-border-border efp-transition-colors ${
			isSelected ? 'efp-bg-primary/5 efp-border-primary/30' : 'efp-bg-background hover:efp-bg-accent/50'
		}`}>
			<Checkbox
				checked={isSelected}
		onCheckedChange={onSelect}
		className="efp-flex-shrink-0"
	/>
	<GripVertical className="efp-h-4 efp-w-4 efp-text-muted-foreground efp-flex-shrink-0" title={__('Display order', 'trainedpixels-faq-builder-pro')} />
			<div className="efp-flex-1 efp-min-w-0">
				<p className="efp-text-sm efp-font-medium efp-text-foreground efp-truncate">
					{faq.title}
				</p>
			</div>
			<div className="efp-w-64 efp-hidden md:efp-flex efp-flex-wrap efp-gap-1">
				{catNames.length > 0 ? (
					catNames.map((cat) => (
						<Badge key={cat.id} variant="secondary" className="efp-text-xs">
							{cat.name}
						</Badge>
					))
				) : (
					<span className="efp-text-xs efp-text-muted-foreground">—</span>
				)}
			</div>
		{!hideProductCount && faq.product_count > 0 && (
			<Badge 
				variant="secondary" 
				className="efp-text-xs"
				title={sprintf(__('Assigned to %d product(s)', 'trainedpixels-faq-builder-pro'), faq.product_count)}
			>
				<ShoppingBag className="efp-h-3 efp-w-3 efp-mr-1" />
				{faq.product_count}
			</Badge>
		)}
			<div className="efp-flex efp-items-center efp-gap-1 efp-w-32 efp-justify-end">
			<Button 
				variant="ghost" 
				size="sm" 
				onClick={onEdit} 
				className="efp-h-8 efp-w-8 efp-p-0"
				aria-label={__('Edit FAQ', 'trainedpixels-faq-builder-pro')}
			>
				<Pencil className="efp-h-4 efp-w-4" />
			</Button>
			{onDuplicate && proActive && (
				<Button
					variant="ghost"
					size="sm"
					onClick={onDuplicate}
					className="efp-h-8 efp-w-8 efp-p-0"
					aria-label={__('Duplicate FAQ', 'trainedpixels-faq-builder-pro')}
				>
					<Copy className="efp-h-4 efp-w-4" />
				</Button>
			)}
			<Button 
				variant="ghost" 
				size="sm" 
				onClick={onDelete} 
				className="efp-h-8 efp-w-8 efp-p-0 efp-text-destructive"
				aria-label={__('Delete FAQ', 'trainedpixels-faq-builder-pro')}
			>
				<Trash2 className="efp-h-4 efp-w-4" />
			</Button>
			</div>
		</div>
	);
};

export default FaqRow;
