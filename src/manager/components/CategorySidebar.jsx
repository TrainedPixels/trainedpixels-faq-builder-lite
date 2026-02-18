import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Plus, Pencil, Trash2, Check, X, ArrowUpDown, ShoppingBag, Copy } from 'lucide-react';
import { createCategory, updateCategory, deleteCategory } from '../utils/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../shared/ui/card';
import { Button } from '../../shared/ui/button';
import { Input } from '../../shared/ui/input';
import { Badge } from '../../shared/ui/badge';

const CategorySidebar = ({ categories, faqs = [], onCategoriesChanged, onFilterCategory, activeFilter }) => {
	const [newName, setNewName] = useState('');
	const [adding, setAdding] = useState(false);
	const [editingId, setEditingId] = useState(null);
	const [editName, setEditName] = useState('');
	const [loading, setLoading] = useState(false);
	const [sortOrder, setSortOrder] = useState('asc');
	const [copiedCategoryId, setCopiedCategoryId] = useState(null);

	// Compute context-filtered category counts from loaded FAQs
	const getCategoryCount = (categoryId) => {
		return faqs.filter((faq) => Array.isArray(faq.categories) && faq.categories.includes(categoryId)).length;
	};

	const getTotalCount = () => {
		return faqs.length;
	};

	const handleAdd = async () => {
		if (!newName.trim()) return;
		try {
			setLoading(true);
			const created = await createCategory({ name: newName.trim() });
			onCategoriesChanged([...categories, created]);
			setNewName('');
			setAdding(false);
		} catch (err) {
			alert(err.message);
		} finally {
			setLoading(false);
		}
	};

	const handleUpdate = async (id) => {
		if (!editName.trim()) return;
		try {
			setLoading(true);
			const updated = await updateCategory(id, { name: editName.trim() });
			onCategoriesChanged(categories.map((c) => (c.id === id ? updated : c)));
			setEditingId(null);
		} catch (err) {
			alert(err.message);
		} finally {
			setLoading(false);
		}
	};

	const handleDelete = async (id) => {
		if (!window.confirm(__('Delete this category? FAQs will not be deleted.', 'trainedpixels-faq-builder-pro'))) return;
		try {
			setLoading(true);
			await deleteCategory(id);
			onCategoriesChanged(categories.filter((c) => c.id !== id));
			if (activeFilter === String(id)) {
				onFilterCategory('');
			}
		} catch (err) {
			alert(err.message);
		} finally {
			setLoading(false);
		}
	};

	const startEdit = (cat) => {
		setEditingId(cat.id);
		setEditName(cat.name);
	};

	const handleCopyShortcode = async (cat) => {
		try {
			const shortcode = `[trained_faq category="${cat.slug}"]`;
			await navigator.clipboard.writeText(shortcode);
			setCopiedCategoryId(cat.id);
			window.setTimeout(() => setCopiedCategoryId(null), 1500);
		} catch (err) {
			alert(__('Failed to copy shortcode. Please copy manually.', 'trainedpixels-faq-builder-pro'));
		}
	};

	// Sort categories by name
	const sortedCategories = [...categories].sort((a, b) => 
		sortOrder === 'asc' 
			? a.name.localeCompare(b.name) 
			: b.name.localeCompare(a.name)
	);

	return (
		<Card>
			<CardHeader className="efp-pb-3">
				<div className="efp-flex efp-items-center efp-justify-between">
					<CardTitle className="efp-text-base">{__('Categories', 'trainedpixels-faq-builder-pro')}</CardTitle>
					<div className="efp-flex efp-items-center efp-gap-1">
					<Button
						variant="ghost"
						size="sm"
						onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
						className="efp-h-8 efp-w-8 efp-p-0"
						title={__('Sort categories', 'trainedpixels-faq-builder-pro')}
						aria-label={__('Sort categories', 'trainedpixels-faq-builder-pro')}
					>
						<ArrowUpDown className="efp-h-4 efp-w-4" />
					</Button>
					<Button
						variant="ghost"
						size="sm"
						onClick={() => setAdding(!adding)}
						className="efp-h-8 efp-w-8 efp-p-0"
						aria-label={__('Add category', 'trainedpixels-faq-builder-pro')}
			>
				<Plus className="efp-h-5 efp-w-5" />
			</Button>
					</div>
				</div>
			</CardHeader>
			<CardContent className="efp-space-y-2">
				{/* Add Form */}
				{adding && (
					<div className="efp-flex efp-gap-2 efp-mb-3">
						<Input
							placeholder={__('Category name...', 'trainedpixels-faq-builder-pro')}
							value={newName}
							onChange={(e) => setNewName(e.target.value)}
							onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
							className="efp-h-8 efp-text-sm"
							autoFocus
						/>
			<Button 
				size="sm" 
				onClick={handleAdd} 
				disabled={loading} 
				className="efp-h-8 efp-px-2"
				aria-label={__('Confirm add category', 'trainedpixels-faq-builder-pro')}
			>
				<Check className="efp-h-4 efp-w-4" />
			</Button>
			<Button 
				variant="ghost" 
				size="sm" 
				onClick={() => { setAdding(false); setNewName(''); }} 
				className="efp-h-8 efp-px-2"
				aria-label={__('Cancel add category', 'trainedpixels-faq-builder-pro')}
			>
				<X className="efp-h-4 efp-w-4" />
			</Button>
					</div>
				)}

				{/* "All" filter */}
				<Button
					variant="ghost"
					onClick={() => onFilterCategory('')}
					className={`efp-w-full efp-justify-between efp-h-auto efp-px-3 efp-py-2 efp-text-sm efp-font-normal ${
						!activeFilter
							? 'efp-bg-primary/10 efp-text-primary efp-font-medium'
							: 'efp-text-foreground'
					}`}
				>
					<span>{__('All FAQs', 'trainedpixels-faq-builder-pro')}</span>
					<Badge variant="secondary" className="efp-text-xs efp-h-5 efp-px-1.5">
						{getTotalCount()}
					</Badge>
				</Button>

			{/* Category List */}
			{sortedCategories.length === 0 ? (
				<p className="efp-text-sm efp-text-muted-foreground efp-text-center efp-py-4">
					{__('No categories yet.', 'trainedpixels-faq-builder-pro')}
				</p>
			) : (
				sortedCategories.map((cat) => (
						<div
							key={cat.id}
							className={`efp-group efp-flex efp-items-center efp-gap-2 efp-px-3 efp-py-2 efp-rounded-md efp-transition-colors ${
								activeFilter === String(cat.id)
									? 'efp-bg-primary/10'
									: 'hover:efp-bg-accent'
							}`}
						>
							{editingId === cat.id ? (
								<>
									<Input
										value={editName}
										onChange={(e) => setEditName(e.target.value)}
										onKeyDown={(e) => {
											if (e.key === 'Enter') handleUpdate(cat.id);
											if (e.key === 'Escape') setEditingId(null);
										}}
										className="efp-h-7 efp-text-sm efp-flex-1"
										autoFocus
									/>
								<Button
									variant="ghost"
									size="sm"
									onClick={() => handleUpdate(cat.id)}
									disabled={loading}
									className="efp-h-8 efp-w-8 efp-p-0"
									aria-label={__('Confirm edit', 'trainedpixels-faq-builder-pro')}
						>
							<Check className="efp-h-4 efp-w-4 efp-text-primary" />
						</Button>
								<Button
									variant="ghost"
									size="sm"
									onClick={() => setEditingId(null)}
									className="efp-h-8 efp-w-8 efp-p-0"
									aria-label={__('Cancel edit', 'trainedpixels-faq-builder-pro')}
						>
							<X className="efp-h-4 efp-w-4" />
						</Button>
								</>
							) : (
								<>
									<div className="efp-flex-1 efp-min-w-0 efp-space-y-0.5">
										<Button
											variant="ghost"
											onClick={() => onFilterCategory(cat.id)}
											className="efp-w-full efp-justify-start efp-h-auto efp-p-0 efp-text-sm efp-font-normal efp-truncate"
										>
										{cat.name}
										{cat.woo_mapped && (
											<ShoppingBag 
												className="efp-h-3 efp-w-3 efp-text-muted-foreground efp-flex-shrink-0 efp-ml-1.5" 
												title={__('Mapped to WooCommerce category', 'trainedpixels-faq-builder-pro')}
											/>
										)}
										</Button>
										<div className="efp-hidden group-hover:efp-flex efp-items-center efp-gap-1 efp-text-[10px] efp-text-muted-foreground">
											<code className="efp-flex-1 efp-truncate">{cat.slug}</code>
											<Button
												variant="ghost"
												size="sm"
												onClick={() => handleCopyShortcode(cat)}
												className="efp-h-5 efp-w-5 efp-p-0"
												title={__('Copy shortcode', 'trainedpixels-faq-builder-pro')}
												aria-label={__('Copy shortcode', 'trainedpixels-faq-builder-pro')}
											>
												{copiedCategoryId === cat.id ? (
													<Check className="efp-h-3 efp-w-3 efp-text-primary" />
												) : (
													<Copy className="efp-h-3 efp-w-3" />
												)}
											</Button>
											{copiedCategoryId === cat.id && (
												<span className="efp-text-primary">{__('Copied!', 'trainedpixels-faq-builder-pro')}</span>
											)}
										</div>
									</div>
									<Badge variant="secondary" className="efp-text-xs efp-h-5 efp-px-1.5">
										{getCategoryCount(cat.id)}
									</Badge>
									<div className="efp-hidden group-hover:efp-flex efp-items-center efp-gap-0.5">
									<Button
										variant="ghost"
										size="sm"
										onClick={() => startEdit(cat)}
										className="efp-h-8 efp-w-8 efp-p-0"
										aria-label={__('Edit category', 'trainedpixels-faq-builder-pro')}
							>
								<Pencil className="efp-h-4 efp-w-4" />
							</Button>
									<Button
										variant="ghost"
										size="sm"
										onClick={() => handleDelete(cat.id)}
										disabled={loading}
										className="efp-h-8 efp-w-8 efp-p-0 efp-text-destructive"
										aria-label={__('Delete category', 'trainedpixels-faq-builder-pro')}
							>
								<Trash2 className="efp-h-4 efp-w-4" />
							</Button>
									</div>
								</>
							)}
						</div>
					))
				)}
			</CardContent>
		</Card>
	);
};

export default CategorySidebar;
