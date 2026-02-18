import { useState, useEffect } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Plus, Search, Loader2, AlertCircle, Check } from 'lucide-react';
import { getFaqs, getCategories, createFaq, updateFaq, deleteFaq } from './utils/api';
import { Button } from '../shared/ui/button';
import { Input } from '../shared/ui/input';
import { Badge } from '../shared/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../shared/ui/select';
import { Checkbox } from '../shared/ui/checkbox';
import FaqRow from './components/FaqRow';
import BulkActions from './components/BulkActions';
import Pagination from './components/Pagination';
import CategorySidebar from './components/CategorySidebar';

const ITEMS_PER_PAGE = 20;
const proActive = true;

const App = () => {
	const [faqs, setFaqs] = useState([]);
	const [categories, setCategories] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [success, setSuccess] = useState(null);

	// Filters
	const [searchTerm, setSearchTerm] = useState('');
	const [filterCategory, setFilterCategory] = useState('');

	// Pagination
	const [currentPage, setCurrentPage] = useState(1);

	// Selection
	const [selectedIds, setSelectedIds] = useState([]);

	// Editing
	const [editingId, setEditingId] = useState(null);
	const [addingNew, setAddingNew] = useState(false);
	const [productFilter, setProductFilter] = useState('all');

	// Load data on mount
	useEffect(() => {
		loadData();
	}, []);

	const loadData = async () => {
		try {
			setLoading(true);
			const [faqData, catData] = await Promise.all([getFaqs(), getCategories()]);
			setFaqs(faqData);
			setCategories(catData);
			setLoading(false);
		} catch (err) {
			setError(__('Failed to load data', 'trainedpixels-faq-builder-pro'));
			setLoading(false);
		}
	};

	const showSuccess = (msg) => {
		setSuccess(msg);
		setTimeout(() => setSuccess(null), 3000);
	};

	// FAQ CRUD
	const handleAddFaq = async (data) => {
		try {
			const newFaq = await createFaq(data);
			setFaqs([newFaq, ...faqs]);
			setAddingNew(false);
			showSuccess(__('FAQ created successfully', 'trainedpixels-faq-builder-pro'));
		} catch (err) {
			setError(__('Failed to create FAQ', 'trainedpixels-faq-builder-pro'));
		}
	};

	const handleUpdateFaq = async (id, data) => {
		try {
			const updated = await updateFaq(id, data);
			setFaqs(faqs.map((f) => (f.id === id ? updated : f)));
			setEditingId(null);
			showSuccess(__('FAQ updated successfully', 'trainedpixels-faq-builder-pro'));
		} catch (err) {
			setError(__('Failed to update FAQ', 'trainedpixels-faq-builder-pro'));
		}
	};

	const handleDeleteFaq = async (id) => {
		if (!window.confirm(__('Are you sure you want to delete this FAQ?', 'trainedpixels-faq-builder-pro'))) return;
		try {
			await deleteFaq(id);
			setFaqs(faqs.filter((f) => f.id !== id));
			setSelectedIds(selectedIds.filter((s) => s !== id));
			showSuccess(__('FAQ deleted', 'trainedpixels-faq-builder-pro'));
		} catch (err) {
			setError(__('Failed to delete FAQ', 'trainedpixels-faq-builder-pro'));
		}
	};

	const handleDuplicateFaq = async (faq) => {
		try {
			const duplicatedFaq = await createFaq({
				title: `Copy of ${faq.title}`,
				content: faq.content,
				categories: faq.categories || [],
			});
			setFaqs([duplicatedFaq, ...faqs]);
			showSuccess(__('FAQ duplicated successfully', 'trainedpixels-faq-builder-pro'));
		} catch (err) {
			setError(__('Failed to duplicate FAQ', 'trainedpixels-faq-builder-pro'));
		}
	};

	const handleBulkDelete = async () => {
		if (!window.confirm(__('Delete selected FAQs?', 'trainedpixels-faq-builder-pro'))) return;
		try {
			await Promise.all(selectedIds.map((id) => deleteFaq(id)));
			setFaqs(faqs.filter((f) => !selectedIds.includes(f.id)));
			setSelectedIds([]);
			showSuccess(__('FAQs deleted', 'trainedpixels-faq-builder-pro'));
		} catch (err) {
			setError(__('Failed to delete some FAQs', 'trainedpixels-faq-builder-pro'));
		}
	};

	// Selection
	const toggleSelect = (id) => {
		setSelectedIds((prev) =>
			prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
		);
	};

	const toggleSelectAll = () => {
		const pageIds = paginatedFaqs.map((f) => f.id);
		const allSelected = pageIds.every((id) => selectedIds.includes(id));
		if (allSelected) {
			setSelectedIds(selectedIds.filter((id) => !pageIds.includes(id)));
		} else {
			setSelectedIds([...new Set([...selectedIds, ...pageIds])]);
		}
	};

	// Filter & paginate
	const filteredFaqs = faqs.filter((faq) => {
		const matchesSearch = !searchTerm || faq.title.toLowerCase().includes(searchTerm.toLowerCase());
		const matchesCategory = !filterCategory || (Array.isArray(faq.categories) && faq.categories.includes(parseInt(filterCategory)));
		const matchesProduct = !productFilter || productFilter === 'all'
			|| (productFilter === 'product' && faq.product_count > 0)
			|| (productFilter === 'general' && (!faq.product_count || faq.product_count === 0));
		return matchesSearch && matchesCategory && matchesProduct;
	});

	const totalPages = Math.ceil(filteredFaqs.length / ITEMS_PER_PAGE);
	const paginatedFaqs = filteredFaqs.slice(
		(currentPage - 1) * ITEMS_PER_PAGE,
		currentPage * ITEMS_PER_PAGE
	);

	// Group FAQs by category for subtle visual separation
	const groupFaqsByCategory = (faqList) => {
		const grouped = new Map();
		const uncategorized = [];
		
		faqList.forEach((faq) => {
			if (!Array.isArray(faq.categories) || faq.categories.length === 0) {
				uncategorized.push(faq);
			} else {
				// Use first category for grouping
				const categoryId = faq.categories[0];
				if (!grouped.has(categoryId)) {
					grouped.set(categoryId, []);
				}
				grouped.get(categoryId).push(faq);
			}
		});
		
		// Convert to array of groups
		const groups = [];
		grouped.forEach((faqs, categoryId) => {
			const category = categories.find(c => c.id === categoryId);
			groups.push({
				categoryId,
				categoryName: category?.name || __('Unknown Category', 'trainedpixels-faq-builder-pro'),
				faqs
			});
		});
		
		// Add uncategorized at the end
		if (uncategorized.length > 0) {
			groups.push({
				categoryId: null,
				categoryName: __('Uncategorized', 'trainedpixels-faq-builder-pro'),
				faqs: uncategorized
			});
		}
		
		return groups;
	};

	const faqGroups = groupFaqsByCategory(paginatedFaqs);

	// Categories changed callback
	const handleCategoriesChanged = (newCategories) => {
		setCategories(newCategories);
	};

	if (loading) {
		return (
			<div className="efp-flex efp-items-center efp-justify-center efp-min-h-[400px]">
				<div className="efp-flex efp-flex-col efp-items-center efp-gap-4">
					<Loader2 className="efp-h-8 efp-w-8 efp-animate-spin efp-text-primary" />
					<p className="efp-text-muted-foreground">{__('Loading FAQ Manager...', 'trainedpixels-faq-builder-pro')}</p>
				</div>
			</div>
		);
	}

	return (
		<div className="efp-min-h-screen">
		<div className="efp-max-w-[1600px] efp-mx-auto efp-px-6 efp-py-6">
			{/* Header */}
			<div className="efp-bg-white efp-rounded-[24px] efp-px-6 efp-py-4 efp-mb-6">
				<div className="efp-flex efp-items-center efp-justify-between">
					<div>
						<h1 className="efp-text-2xl efp-font-bold efp-text-foreground">
							{__('FAQ Manager', 'trainedpixels-faq-builder-pro')}
						</h1>
						<p className="efp-text-sm efp-text-muted-foreground efp-mt-1">
							{__('Create, edit, and organize your FAQ items.', 'trainedpixels-faq-builder-pro')}
						</p>
					</div>
				<div className="efp-flex efp-items-center efp-gap-3">
					<Badge variant="outline" className="efp-text-sm">
						{filteredFaqs.length} {__('items', 'trainedpixels-faq-builder-pro')}
					</Badge>
				<Button onClick={() => { setAddingNew(true); setEditingId(null); }} className="efp-gap-2">
					<Plus className="efp-h-4 efp-w-4" />
					{__('Add FAQ', 'trainedpixels-faq-builder-pro')}
					</Button>
				</div>
				</div>
			</div>

			{/* Notifications */}
			{error && (
		<div className="efp-flex efp-items-center efp-gap-2 efp-p-3 efp-mb-4 efp-bg-destructive/10 efp-text-destructive efp-rounded-md efp-text-sm">
			<AlertCircle className="efp-h-5 efp-w-5 efp-flex-shrink-0" />
			{error}
				<Button variant="ghost" size="sm" onClick={() => setError(null)} className="efp-ml-auto efp-h-auto efp-p-0 efp-text-destructive hover:efp-text-destructive hover:efp-opacity-70">&times;</Button>
			</div>
			)}
			{success && (
		<div className="efp-flex efp-items-center efp-gap-2 efp-p-3 efp-mb-4 efp-bg-primary/10 efp-text-primary efp-rounded-md efp-text-sm">
			<Check className="efp-h-5 efp-w-5 efp-flex-shrink-0" />
			{success}
			</div>
			)}

			{/* Two-Column Layout */}
			<div className="efp-grid efp-grid-cols-1 lg:efp-grid-cols-[1fr_300px] efp-gap-6">
				{/* Left: FAQ List */}
				<div className="efp-space-y-4">
					{/* Toolbar */}
					<div className="efp-flex efp-items-center efp-gap-3">
				<div className="efp-relative efp-max-w-sm">
					<Search className="efp-absolute efp-left-3 efp-top-1/2 efp--translate-y-1/2 efp-h-4 efp-w-4 efp-text-muted-foreground" />
					<Input
							placeholder={__('Search FAQs...', 'trainedpixels-faq-builder-pro')}
							value={searchTerm}
							onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
							className="efp-pl-10"
						/>
					</div>
						{faqs.some((faq) => faq.product_count !== undefined) && (
							<Select
								value={productFilter}
								onValueChange={(value) => { setProductFilter(value); setCurrentPage(1); }}
							>
								<SelectTrigger className="efp-h-10 efp-w-[180px]">
									<SelectValue />
								</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">{__('All FAQs', 'trainedpixels-faq-builder-pro')}</SelectItem>
								<SelectItem value="product">{__('On Products', 'trainedpixels-faq-builder-pro')}</SelectItem>
								<SelectItem value="general">{__('Not on Products', 'trainedpixels-faq-builder-pro')}</SelectItem>
								</SelectContent>
							</Select>
						)}
						{filterCategory && (
							<Button variant="ghost" size="sm" onClick={() => setFilterCategory('')}>
								{__('Clear filter', 'trainedpixels-faq-builder-pro')} &times;
							</Button>
						)}
					</div>

					{/* Bulk Actions */}
					{selectedIds.length > 0 && (
						<BulkActions
							count={selectedIds.length}
							onDelete={handleBulkDelete}
							onDeselect={() => setSelectedIds([])}
						/>
					)}

					{/* Add New Form */}
					{addingNew && (
						<FaqRow
							isNew
							categories={categories}
							onSave={handleAddFaq}
							onCancel={() => setAddingNew(false)}
						/>
					)}

					{/* FAQ List */}
					{paginatedFaqs.length === 0 ? (
						<div className="efp-text-center efp-py-12 efp-text-muted-foreground">
							<p className="efp-text-lg efp-font-medium">
								{searchTerm ? __('No FAQs match your search.', 'trainedpixels-faq-builder-pro') : __('No FAQs yet.', 'trainedpixels-faq-builder-pro')}
							</p>
							{!searchTerm && (
								<p className="efp-text-sm efp-mt-1">
									{__('Click "Add FAQ" to create your first one.', 'trainedpixels-faq-builder-pro')}
								</p>
							)}
						</div>
					) : (
						<div className="efp-space-y-2">
							{/* Table Header */}
						<div className="efp-flex efp-items-center efp-gap-3 efp-px-4 efp-py-2 efp-text-xs efp-font-medium efp-text-muted-foreground efp-uppercase efp-tracking-wide">
							<Checkbox
								checked={paginatedFaqs.length > 0 && paginatedFaqs.every((f) => selectedIds.includes(f.id))}
								onCheckedChange={toggleSelectAll}
							/>
							<span className="efp-flex-1">{__('Question', 'trainedpixels-faq-builder-pro')}</span>
							<span className="efp-w-64 efp-hidden md:efp-block">{__('Category', 'trainedpixels-faq-builder-pro')}</span>
							<span className="efp-w-32 efp-text-right">{__('Actions', 'trainedpixels-faq-builder-pro')}</span>
						</div>

							{/* Grouped FAQs by Category */}
							{faqGroups.map((group, groupIndex) => (
								<div key={group.categoryId || 'uncategorized'} className="efp-space-y-2">
									{/* Subtle Category Divider - Left Aligned */}
									{groupIndex > 0 && (
										<div className="efp-flex efp-items-center efp-gap-3 efp-px-4 efp-py-2 efp-mt-4">
											<span className="efp-text-xs efp-text-muted-foreground/60 efp-font-medium">
												{group.categoryName}
											</span>
											<div className="efp-flex-1 efp-h-px efp-bg-border/40" />
										</div>
									)}
									
									{/* First group gets subtle label without extra spacing - Left Aligned */}
									{groupIndex === 0 && (
										<div className="efp-flex efp-items-center efp-gap-3 efp-px-4 efp-py-1 efp-mb-1">
											<span className="efp-text-xs efp-text-muted-foreground/60 efp-font-medium">
												{group.categoryName}
											</span>
											<div className="efp-flex-1 efp-h-px efp-bg-border/40" />
										</div>
									)}

									{/* FAQs in this category */}
									{group.faqs.map((faq) => (
										<FaqRow
											key={faq.id}
											faq={faq}
											categories={categories}
											isEditing={editingId === faq.id}
											isSelected={selectedIds.includes(faq.id)}
											onSelect={() => toggleSelect(faq.id)}
											onEdit={() => { setEditingId(faq.id); setAddingNew(false); }}
											onSave={(data) => handleUpdateFaq(faq.id, data)}
											onDelete={() => handleDeleteFaq(faq.id)}
											onDuplicate={() => handleDuplicateFaq(faq)}
											onCancel={() => setEditingId(null)}
											proActive={proActive}
										/>
									))}
								</div>
							))}
						</div>
					)}

					{/* Pagination */}
					{totalPages > 1 && (
						<Pagination
							currentPage={currentPage}
							totalPages={totalPages}
							onPageChange={setCurrentPage}
						/>
					)}
				</div>

				{/* Right: Category Sidebar */}
				<div>
					<CategorySidebar
						categories={categories}
						faqs={faqs}
						onCategoriesChanged={handleCategoriesChanged}
						onFilterCategory={(catId) => { setFilterCategory(catId ? String(catId) : ''); setCurrentPage(1); }}
						activeFilter={filterCategory}
					/>
				</div>
			</div>
			</div>
		</div>
	);
};

export default App;
