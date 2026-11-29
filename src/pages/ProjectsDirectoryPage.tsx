import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  LayoutGrid,
  List,
  Plus,
  Search,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import { DESIGN_IMAGES } from '../assets/designImages';
import { SafeImage } from '../components/SafeImage';
import { CATEGORIES, DEPARTMENTS } from '../data/mockData';
import { AppRoute, DepartmentCode, Project, ProjectCategory } from '../types';

interface ProjectsDirectoryPageProps {
  projects: Project[];
  isAuthenticated: boolean;
  initialDepartments: DepartmentCode[];
  initialCategories: ProjectCategory[];
  initialSearch: string;
  initialSort: 'views' | 'likes' | 'score';
  onSyncUrlFilters: (filters: {
    departments: DepartmentCode[];
    categories: ProjectCategory[];
    query: string;
    sort: 'views' | 'likes' | 'score';
  }) => void;
  onNavigate: (route: AppRoute, options?: { projectId?: string }) => void;
  onOpenProject: (project: Project) => void;
  onToggleBookmark: (projectId: string) => void;
}

const ITEMS_PER_PAGE = 6;

export const ProjectsDirectoryPage: React.FC<ProjectsDirectoryPageProps> = ({
  projects,
  isAuthenticated,
  initialDepartments,
  initialCategories,
  initialSearch,
  initialSort,
  onSyncUrlFilters,
  onNavigate,
  onOpenProject,
  onToggleBookmark,
}) => {
  const [selectedDepts, setSelectedDepts] = useState<DepartmentCode[]>(initialDepartments);
  const [selectedCats, setSelectedCats] = useState<ProjectCategory[]>(initialCategories);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState<'views' | 'likes' | 'score'>(initialSort);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [slideIndexes, setSlideIndexes] = useState<Record<string, number>>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync URL query parameters when filters change (preserving multi-filters)
  useEffect(() => {
    onSyncUrlFilters({
      departments: selectedDepts,
      categories: selectedCats,
      query: searchQuery,
      sort: sortBy,
    });
  }, [selectedDepts, selectedCats, searchQuery, sortBy, onSyncUrlFilters]);

  const toggleDept = (code: DepartmentCode) => {
    setCurrentPage(1);
    setSelectedDepts((prev) =>
      prev.includes(code) ? prev.filter((d) => d !== code) : [...prev, code]
    );
  };

  const toggleCat = (cat: ProjectCategory) => {
    setCurrentPage(1);
    setSelectedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const clearAllFilters = () => {
    setSelectedDepts([]);
    setSelectedCats([]);
    setSearchQuery('');
    setSortBy('views');
    setCurrentPage(1);
  };

  // Both public mode and directory view display verified projects only (no private drafts/pending)
  const verifiedProjects = useMemo(
    () => projects.filter((p) => p.verified),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    const base = verifiedProjects
      .filter((p) =>
        selectedDepts.length === 0 ? true : selectedDepts.includes(p.department)
      )
      .filter((p) =>
        selectedCats.length === 0 ? true : selectedCats.includes(p.category)
      )
      .filter((p) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.uploadedBy.toLowerCase().includes(q) ||
          p.department.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      });

    return [...base].sort((a, b) => {
      if (sortBy === 'likes') return b.likes - a.likes;
      if (sortBy === 'score')
        return (b.verificationScore ?? 0) - (a.verificationScore ?? 0);
      return b.views - a.views;
    });
  }, [verifiedProjects, selectedDepts, selectedCats, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
  const pagedProjects = filteredProjects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const stepSlide = (projectId: string, total: number, delta: number) => {
    setSlideIndexes((prev) => {
      const curr = prev[projectId] ?? 0;
      return { ...prev, [projectId]: (curr + delta + total) % total };
    });
  };

  const filterSidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 font-display font-bold text-sm text-[#0B1026]">
          <Filter className="w-4 h-4 text-[#0055F5]" />
          <span>Filters</span>
        </div>
        <button
          type="button"
          onClick={clearAllFilters}
          className="text-xs font-semibold text-[#0055F5] hover:underline cursor-pointer"
        >
          Clear All
        </button>
      </div>

      {/* Verified Notice */}
      <div className="flex items-center gap-2 p-3 rounded-xl bg-[#F0F6FF] border border-[#DCE1FF]">
        <CheckCircle2 className="w-4 h-4 text-[#0055F5] shrink-0" />
        <span className="text-xs font-bold text-[#0B1026]">
          Admin-Verified Projects
        </span>
      </div>

      {/* Department Checkboxes */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
          Department
        </h4>
        <div className="space-y-1.5">
          {DEPARTMENTS.map((dept) => {
            const checked = selectedDepts.includes(dept.code);
            const liveCount = verifiedProjects.filter(
              (p) => p.department === dept.code
            ).length;
            return (
              <label
                key={dept.code}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition-colors ${
                  checked
                    ? 'bg-[#EBF3FF] text-[#0055F5] font-bold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleDept(dept.code)}
                    className="w-3.5 h-3.5 accent-[#0055F5] rounded"
                  />
                  <span>{dept.label}</span>
                </span>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {liveCount}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Category Checkboxes */}
      <div className="pt-2 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
          Category
        </h4>
        <div className="space-y-1.5">
          {CATEGORIES.map((cat) => {
            const checked = selectedCats.includes(cat);
            return (
              <label
                key={cat}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition-colors ${
                  checked
                    ? 'bg-[#EBF3FF] text-[#0055F5] font-bold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleCat(cat)}
                  className="w-3.5 h-3.5 accent-[#0055F5] rounded"
                />
                <span>{cat}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F3F7FC] pb-16">
      {/* Directory Hero Banner */}
      <section className="bg-gradient-to-r from-[#EBF3FF] via-white to-[#EEF5FF] border-b border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="hidden lg:block lg:col-span-3">
              <SafeImage
                src={DESIGN_IMAGES.directoryCampusLeft}
                alt="Campus Innovation Lab"
                className="w-full h-36 object-cover rounded-2xl border border-slate-200/80 shadow-sm"
              />
            </div>

            <div className="lg:col-span-6 text-center space-y-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCE1FF] text-[#0055F5] text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Projects Directory
              </span>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#0B1026]">
                Discover Campus Engineering Innovations
              </h1>
              <p className="text-sm text-slate-600 max-w-xl mx-auto">
                Filter admin-verified student projects by department, technical domain, and team structure.
              </p>

              {/* Upload Project CTA shown ONLY in Authenticated Mode */}
              {isAuthenticated && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('upload')}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold shadow-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Upload Project</span>
                  </button>
                </div>
              )}
            </div>

            <div className="hidden lg:flex lg:col-span-3 items-center justify-end gap-3">
              <SafeImage
                src={DESIGN_IMAGES.directoryPillarsBadge}
                alt="Innovation Pillars"
                className="w-20 h-20 object-contain rounded-2xl bg-white p-1.5 border border-slate-200 shadow-sm"
              />
              <SafeImage
                src={DESIGN_IMAGES.directoryTrioRight}
                alt="Student Creators"
                className="w-32 h-28 object-cover rounded-2xl border border-slate-200 shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 flex flex-col lg:flex-row gap-7">
        {/* Left Sidebar Desktop */}
        <aside className="hidden lg:block w-68 shrink-0">
          <div className="sticky top-[90px] bg-white rounded-2xl border border-slate-200/80 p-5 shadow-[0_4px_18px_rgba(11,16,38,0.03)]">
            {filterSidebarContent}
          </div>
        </aside>

        {/* Mobile Filter Drawer */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs lg:hidden flex">
            <div className="w-80 max-w-[85vw] bg-white h-full p-5 overflow-y-auto shadow-2xl">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <span className="font-display font-bold text-base">Filter Directory</span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-100 text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {filterSidebarContent}
            </div>
          </div>
        )}

        {/* Right Main Content */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Controls Bar */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-[0_4px_18px_rgba(11,16,38,0.03)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 flex-1">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#EBF3FF] text-[#0055F5] text-xs font-bold shrink-0"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filters
              </button>
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search by project name, technology tag, or student..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2.5">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'views' | 'likes' | 'score')}
                className="px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white text-slate-700 focus:outline-none"
              >
                <option value="views">Sort: Most Viewed</option>
                <option value="likes">Sort: Most Liked</option>
                <option value="score">Sort: Verification Score</option>
              </select>

              <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-white text-[#0055F5] shadow-xs'
                      : 'text-slate-500'
                  }`}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-white text-[#0055F5] shadow-xs'
                      : 'text-slate-500'
                  }`}
                  aria-label="List view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Chips */}
          {(selectedDepts.length > 0 || selectedCats.length > 0 || searchQuery.trim()) && (
            <div className="flex flex-wrap items-center gap-2">
              {selectedDepts.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => toggleDept(d)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0055F5] text-white text-xs font-semibold cursor-pointer"
                >
                  <span>{d}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
              {selectedCats.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggleCat(c)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EBF3FF] text-[#0055F5] text-xs font-semibold cursor-pointer"
                >
                  <span>{c}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          )}

          {/* Results Count */}
          <p className="text-xs font-semibold text-slate-500 tabular-nums">
            Showing {pagedProjects.length} of {filteredProjects.length} verified projects
          </p>

          {/* Cards */}
          {pagedProjects.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <p className="font-display font-bold text-lg text-[#0B1026]">
                No matching verified projects found
              </p>
              <p className="text-sm text-slate-500">
                Try clearing some department or category filters.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-5 py-2.5 rounded-xl bg-[#0055F5] text-white text-xs font-bold cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'
                  : 'space-y-4'
              }
            >
              {pagedProjects.map((project) => {
                const activeIdx = slideIndexes[project.id] ?? 0;
                const activeImg = project.images[activeIdx] ?? project.images[0];
                return (
                  <div
                    key={project.id}
                    className={`bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-[#0055F5]/40 hover:shadow-xl hover:shadow-blue-900/5 transition-all flex ${
                      viewMode === 'list' ? 'flex-col sm:flex-row' : 'flex-col'
                    }`}
                  >
                    {/* Carousel Image */}
                    <div
                      className={`relative bg-slate-100 shrink-0 group ${
                        viewMode === 'list' ? 'sm:w-64 h-48 sm:h-auto' : 'h-44'
                      }`}
                    >
                      <SafeImage
                        src={activeImg}
                        alt={project.title}
                        className="w-full h-full object-cover cursor-pointer"
                        onClick={() => onOpenProject(project)}
                      />

                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-[11px] font-bold shadow-sm">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified
                      </span>

                      {/* Bookmark button shown ONLY to authenticated students */}
                      {isAuthenticated && (
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(project.id)}
                          className={`absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
                            project.isBookmarked
                              ? 'bg-[#0055F5] text-white'
                              : 'bg-white/90 text-slate-600 hover:text-[#0055F5]'
                          }`}
                          aria-label="Bookmark"
                        >
                          <Bookmark className="w-4 h-4" />
                        </button>
                      )}

                      {isAuthenticated && project.images.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() => stepSlide(project.id, project.images.length, -1)}
                            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/45 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            aria-label="Previous image"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => stepSlide(project.id, project.images.length, 1)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/45 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            aria-label="Next image"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1">
                            {project.images.map((_, idx) => (
                              <span
                                key={idx}
                                className={`h-1.5 rounded-full transition-all ${
                                  idx === activeIdx
                                    ? 'w-4 bg-white'
                                    : 'w-1.5 bg-white/55'
                                }`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold text-[#0055F5] bg-[#EBF3FF] px-2.5 py-0.5 rounded-md">
                              {project.department}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500">
                              {project.category}
                            </span>
                          </div>
                          {isAuthenticated && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 tabular-nums">
                              <Users className="w-3.5 h-3.5 text-slate-400" />
                              {project.teamSize}{' '}
                              {project.teamSize === 1 ? 'Member' : 'Members'}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="text-left font-display font-bold text-lg text-[#0B1026] hover:text-[#0055F5] transition-colors cursor-pointer"
                        >
                          {project.title}
                        </button>

                        <p className="text-xs text-slate-600 leading-relaxed mt-1.5 line-clamp-2">
                          {project.shortDesc}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2.5 text-xs text-slate-500 tabular-nums min-w-0">
                          <SafeImage
                            src={project.authorAvatar}
                            alt={project.uploadedBy}
                            className="w-6 h-6 rounded-full object-cover shrink-0"
                          />
                          <span className="truncate font-semibold text-slate-700">
                            By {project.uploadedBy}
                          </span>
                          {isAuthenticated && (
                            <span className="inline-flex items-center gap-1 text-slate-400">
                              <Eye className="w-3.5 h-3.5" />
                              {project.views}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0055F5] hover:underline cursor-pointer shrink-0"
                        >
                          <span>View Project</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pt-4 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Prev
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const page = idx + 1;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`w-9 h-9 rounded-xl text-xs font-bold tabular-nums cursor-pointer ${
                      currentPage === page
                        ? 'bg-[#0055F5] text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 disabled:opacity-40 cursor-pointer"
              >
                Next
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
