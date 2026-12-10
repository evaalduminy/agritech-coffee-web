import { Search, X, ArrowUpDown, RotateCcw, Package } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { CATEGORIES } from '../../data/mockData';

// مكوّن شريط البحث والفلترة والفرز الموحّد لصفحة المتجر بتصميم متناسق مع بطاقات المحاصيل
export default function CategoryFilters({
  selectedCategory = 'all',
  onSelectCategory = () => {},
  categories = CATEGORIES,
  productsCount = 0,
  searchQuery = '',
  onSearchChange = () => {},
  sortBy = 'featured',
  onSortChange = () => {},
  onResetFilters = () => {},
}) {
  const { t, isEnglish } = useSettings();

  // التحقق من تفعيل أي فلتر أو بحث لإظهار زر إعادة الضبط السريع
  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'all' || sortBy !== 'featured';

  return (
    <div className="w-full rounded-2xl bg-white dark:bg-[#1B221E] border border-emerald-950/10 dark:border-emerald-500/20 shadow-sm p-4 space-y-3.5 text-start transition-colors">
      {/* 1. الصف العلوي: حقل البحث الفوري + قائمة الفرز + شارة عدد المحاصيل */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        {/* حقل البحث الفوري مع أيقونة داخلية وزر مسح سريع */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-emerald-900/50 dark:text-gray-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t('filters.searchPlaceholder')}
            className="w-full h-11 ps-10 pe-10 rounded-xl bg-[#F4F7F2]/70 dark:bg-[#131815] border border-emerald-950/15 dark:border-emerald-500/20 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20 text-xs sm:text-sm text-[#1A2B15] dark:text-white placeholder:text-[#556650]/70 dark:placeholder:text-gray-400 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={isEnglish ? 'Clear search' : 'مسح البحث'}
              className="absolute inset-y-0 end-0 flex items-center pe-3 text-[#556650] hover:text-emerald-800 dark:text-gray-400 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* قائمة الفرز وعداد النتائج وزر إعادة الضبط بنفس ارتفاع حقل البحث */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
          {/* قائمة الفرز المتطابقة بارتفاع وشكل حقل البحث */}
          <div className="flex-1 sm:flex-none h-11 inline-flex items-center gap-2 px-3.5 rounded-xl bg-[#F4F7F2]/70 dark:bg-[#131815] border border-emerald-950/15 dark:border-emerald-500/20 focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-600/15 transition-all">
            <ArrowUpDown className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <label
              htmlFor="products-sort-select"
              className="text-xs text-[#556650] dark:text-gray-400 font-medium hidden lg:inline whitespace-nowrap"
            >
              {t('filters.sortByLabel')}
            </label>
            <select
              id="products-sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full sm:w-auto bg-transparent text-xs sm:text-sm font-semibold text-[#1A2B15] dark:text-gray-100 focus:outline-none cursor-pointer pe-1"
            >
              <option value="featured" className="bg-white text-[#1A2B15] dark:bg-[#1B221E] dark:text-white">
                {t('filters.sortFeatured')}
              </option>
              <option value="price-asc" className="bg-white text-[#1A2B15] dark:bg-[#1B221E] dark:text-white">
                {t('filters.sortPriceAsc')}
              </option>
              <option value="price-desc" className="bg-white text-[#1A2B15] dark:bg-[#1B221E] dark:text-white">
                {t('filters.sortPriceDesc')}
              </option>
            </select>
          </div>

          {/* شارة هادئة تعرض عدد المحاصيل المعروضة حالياً */}
          <div className="h-11 inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-emerald-950/5 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 text-xs font-semibold text-emerald-900 dark:text-emerald-300 whitespace-nowrap shrink-0">
            <Package className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>
              {productsCount} {t('filters.itemsCount')}
            </span>
          </div>

          {/* زر إعادة ضبط الفلاتر السريع عند تفعيل البحث أو التصنيف */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              title={t('filters.resetFilters')}
              aria-label={t('filters.resetFilters')}
              className="h-11 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 border border-emerald-700/20 dark:border-emerald-500/30 text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t('filters.resetFilters')}</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. شريط أزرار تصنيف المحاصيل القابل للتمرير الأفقي بسلاسة على الجوال */}
      <div className="pt-2.5 border-t border-emerald-950/8 dark:border-emerald-500/15">
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-0.5">
          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;
            const categoryLabel = isEnglish
              ? (category.name_en || category.name)
              : category.name;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-pressed={isSelected}
                className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'bg-emerald-700 text-white font-semibold shadow-sm dark:bg-emerald-600'
                    : 'bg-emerald-950/5 text-emerald-950 hover:bg-emerald-950/10 font-medium dark:bg-white/5 dark:text-gray-200 dark:hover:bg-white/10'
                }`}
              >
                {categoryLabel}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
