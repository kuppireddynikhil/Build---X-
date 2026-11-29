import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  Flame,
  HeartPulse,
  Layers,
  Leaf,
  Search,
  Shield,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { DESIGN_IMAGES } from '../assets/designImages';
import { SafeImage } from '../components/SafeImage';
import { CATEGORIES, DEPARTMENTS, DOMAIN_SPOTLIGHTS } from '../data/mockData';
import { AppRoute, DepartmentCode, Project, ProjectCategory } from '../types';

interface ExploreDiscoveryPageProps {
  projects: Project[];
  initialDepartment?: DepartmentCode | null;
  initialCategory?: ProjectCategory | null;
  initialSearch?: string;
  initialSort?: 'views' | 'likes' | 'score';
  onSyncExploreUrl?: (filters: {
    departments: DepartmentCode[];
    categories: ProjectCategory[];
    query: string;
    sort: 'views' | 'likes' | 'score';
  }) => void;
  onNavigate: (route: AppRoute) => void;
  onOpenProject: (project: Project) => void;
}

const ITEMS_PER_PAGE = 6;

export const ExploreDiscoveryPage: React.FC<ExploreDiscoveryPageProps> = ({
  projects,
  initialDepartment = null,
  initialCategory = null,
  initialSearch = '',
  initialSort = 'views',
  onSyncExploreUrl,
  onNavigate,
  onOpenProject,
}) => {
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [selectedDept, setSelectedDept] = useState<'ALL' | DepartmentCode>(
    initialDepartment ?? 'ALL'
  );
  const [selectedCat, setSelectedCat] = useState<'ALL' | ProjectCategory>(
    initialCategory ?? 'ALL'
  );
  const [sortBy, setSortBy] = useState<'views' | 'likes' | 'score'>(initialSort);
  const [currentPage, setCurrentPage] = useState(1);

  const resultsSectionRef = useRef<HTMLElement | null>(null);

  // Keep /explore URL query parameters cleanly synced without leaving /explore
  useEffect(() => {
    onSyncExploreUrl?.({
      departments: selectedDept !== 'ALL' ? [selectedDept] : [],
      categories: selectedCat !== 'ALL' ? [selectedCat] : [],
      query: searchInput,
      sort: sortBy,
    });
  }, [selectedDept, selectedCat, searchInput, sortBy, onSyncExploreUrl]);

  // Publicly accessible verified projects ONLY (no drafts, pending, or unverified projects)
  const verifiedProjects = useMemo(
    () => projects.filter((p) => p.verified),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    const base = verifiedProjects
      .filter((p) => (selectedDept === 'ALL' ? true : p.department === selectedDept))
      .filter((p) => (selectedCat === 'ALL' ? true : p.category === selectedCat))
      .filter((p) => {
        if (!searchInput.trim()) return true;
        const q = searchInput.toLowerCase();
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
  }, [verifiedProjects, selectedDept, selectedCat, searchInput, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedProjects = filteredProjects.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const trendingTags: ProjectCategory[] = [
    'AI/ML',
    'IoT',
    'Cybersecurity',
    'Healthcare',
    'Sustainability',
    'EdTech',
  ];

  const scrollToResults = () => {
    window.setTimeout(() => {
      resultsSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 40);
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    scrollToResults();
  };

  const handleSelectDepartment = (deptCode: DepartmentCode) => {
    setSelectedDept((prev) => (prev === deptCode ? 'ALL' : deptCode));
    setCurrentPage(1);
    scrollToResults();
  };

  const handleSelectCategory = (category: ProjectCategory) => {
    setSelectedCat((prev) => (prev === category ? 'ALL' : category));
    setCurrentPage(1);
    scrollToResults();
  };

  const clearAllFilters = () => {
    setSelectedDept('ALL');
    setSelectedCat('ALL');
    setSearchInput('');
    setSortBy('views');
    setCurrentPage(1);
  };

  const hasActiveFilters =
    selectedDept !== 'ALL' || selectedCat !== 'ALL' || searchInput.trim() !== '';

  const getDomainIcon = (cat: ProjectCategory) => {
    switch (cat) {
      case 'AI/ML':
        return Sparkles;
      case 'IoT':
        return Cpu;
      case 'Cybersecurity':
        return Shield;
      case 'Healthcare':
        return HeartPulse;
      case 'Robotics':
        return Wrench;
      case 'Sustainability':
        return Leaf;
      default:
        return Layers;
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F7FC] pb-16">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#EBF3FF] via-white to-[#F0F6FF] border-b border-slate-200/80 py-10 lg:py-14">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DCE1FF] text-xs font-bold text-[#0055F5] shadow-xs">
                <Compass className="w-3.5 h-3.5" />
                <span>Public Campus Innovation Discovery</span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#0B1026] leading-tight">
                Explore Verified Student Projects Across{' '}
                <span className="text-[#0055F5]">Every Department</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                Browse all verified student innovations published on Build-X. Search by keyword, select any branch, or filter by technical domain right here.
              </p>

              {/* In-Page Verified Projects Search */}
              <form
                onSubmit={handleHeroSearch}
                className="flex flex-col sm:flex-row gap-2.5 max-w-xl"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search AI chatbots, drones, IoT boards, or creators..."
                    className="w-full pl-10 pr-9 py-3 rounded-xl bg-white border border-slate-200 text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-[#0055F5]/20 focus:border-[#0055F5]"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput('');
                        setCurrentPage(1);
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-sm font-bold shadow-md shadow-blue-500/20 cursor-pointer shrink-0"
                >
                  Search Projects
                </button>
              </form>

              {/* In-Page Category Quick Filters */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 mr-1">
                  <Flame className="w-3.5 h-3.5 text-amber-500" />
                  Quick Filter:
                </span>
                {trendingTags.map((tag) => {
                  const active = selectedCat === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleSelectCategory(tag)}
                      className={`px-3 py-1 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0055F5] border-[#0055F5] text-white shadow-xs'
                          : 'bg-white border-slate-200 hover:border-[#0055F5] text-slate-700 hover:text-[#0055F5]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hero Artwork */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl bg-white p-3 border border-slate-200/80 shadow-xl shadow-blue-900/5">
                <SafeImage
                  src={DESIGN_IMAGES.exploreHeroArt}
                  alt="Explore Campus Innovation"
                  className="w-full h-64 sm:h-72 rounded-2xl object-cover"
                />
                <div className="absolute -bottom-4 left-5 bg-white rounded-2xl border border-slate-200 px-4 py-3 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-lg text-[#0B1026] leading-none tabular-nums">
                      {verifiedProjects.length} Verified
                    </p>
                    <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                      Admin-Reviewed Prototypes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        {/* Explore by Department (filters right inside /explore) */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display font-extrabold text-2xl text-[#0B1026]">
                Explore by Department
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Select any department branch to filter verified projects below on this page.
              </p>
            </div>
            {selectedDept !== 'ALL' && (
              <button
                type="button"
                onClick={() => {
                  setSelectedDept('ALL');
                  setCurrentPage(1);
                }}
                className="text-xs font-bold text-[#0055F5] hover:underline cursor-pointer self-start sm:self-end"
              >
                Show All Departments
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {DEPARTMENTS.map((dept) => {
              const liveCount = verifiedProjects.filter(
                (p) => p.department === dept.code
              ).length;
              const isSelected = selectedDept === dept.code;
              return (
                <button
                  key={dept.code}
                  type="button"
                  onClick={() => handleSelectDepartment(dept.code)}
                  className={`group text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0055F5] border-[#0055F5] shadow-lg shadow-blue-500/25'
                      : 'bg-white hover:bg-[#0055F5] border-slate-200/80 shadow-xs hover:shadow-lg hover:shadow-blue-500/15'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display font-extrabold text-base ${
                        isSelected
                          ? 'text-white'
                          : 'text-[#0B1026] group-hover:text-white'
                      }`}
                    >
                      {dept.code}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-xs font-bold tabular-nums ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-[#EBF3FF] group-hover:bg-white/20 text-[#0055F5] group-hover:text-white'
                      }`}
                    >
                      {liveCount}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1.5 truncate ${
                      isSelected
                        ? 'text-blue-100'
                        : 'text-slate-500 group-hover:text-blue-100'
                    }`}
                  >
                    {dept.fullName}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* All Public Verified Projects List (Search, Filter, Sort, Pagination) */}
        <section
          id="explore-verified-projects"
          ref={resultsSectionRef}
          className="scroll-mt-24 space-y-5"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-display font-extrabold text-2xl text-[#0B1026]">
                {selectedDept !== 'ALL'
                  ? `Verified ${selectedDept} Projects`
                  : selectedCat !== 'ALL'
                    ? `Verified ${selectedCat} Projects`
                    : 'All Verified Campus Projects'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Showing {pagedProjects.length} of {filteredProjects.length} verified projects on Build-X
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={selectedDept}
                onChange={(e) => {
                  setSelectedDept(e.target.value as 'ALL' | DepartmentCode);
                  setCurrentPage(1);
                }}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700"
              >
                <option value="ALL">All Departments</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.code} value={d.code}>
                    {d.label}
                  </option>
                ))}
              </select>

              <select
                value={selectedCat}
                onChange={(e) => {
                  setSelectedCat(e.target.value as 'ALL' | ProjectCategory);
                  setCurrentPage(1);
                }}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700"
              >
                <option value="ALL">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'views' | 'likes' | 'score')
                }
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700"
              >
                <option value="views">Sort: Most Viewed</option>
                <option value="likes">Sort: Most Liked</option>
                <option value="score">Sort: Readiness Score</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>
          </div>

          {/* Active filter badges */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2">
              {selectedDept !== 'ALL' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF3FF] text-[#0055F5] text-xs font-bold">
                  Department: {selectedDept}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDept('ALL');
                      setCurrentPage(1);
                    }}
                    className="hover:text-[#0B1026] cursor-pointer"
                    aria-label="Remove department filter"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {selectedCat !== 'ALL' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF3FF] text-[#0055F5] text-xs font-bold">
                  Category: {selectedCat}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCat('ALL');
                      setCurrentPage(1);
                    }}
                    className="hover:text-[#0B1026] cursor-pointer"
                    aria-label="Remove category filter"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {searchInput.trim() && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF3FF] text-[#0055F5] text-xs font-bold">
                  Search: &ldquo;{searchInput.trim()}&rdquo;
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      setCurrentPage(1);
                    }}
                    className="hover:text-[#0B1026] cursor-pointer"
                    aria-label="Remove search filter"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
            </div>
          )}

          {pagedProjects.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
              <p className="font-display font-bold text-lg text-[#0B1026]">
                No verified projects match your current filters
              </p>
              <p className="text-xs text-slate-500">
                Try switching departments, clearing the search term, or browsing all verified builds.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-5 py-2.5 rounded-xl bg-[#0055F5] text-white text-xs font-bold cursor-pointer"
              >
                Show All Verified Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pagedProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => onOpenProject(project)}
                  className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-[#0055F5]/40 hover:shadow-xl transition-all cursor-pointer flex flex-col"
                >
                  <div className="h-44 relative bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-[11px] font-bold shadow-xs">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified
                    </span>
                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[#0B1026] text-[11px] font-bold shadow-xs">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#0B1026] group-hover:text-[#0055F5] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 mt-1.5 leading-relaxed">
                        {project.shortDesc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <SafeImage
                          src={project.authorAvatar}
                          alt={project.uploadedBy}
                          className="w-6 h-6 rounded-full object-cover shrink-0"
                        />
                        <span className="text-xs font-semibold text-slate-700 truncate">
                          By {project.uploadedBy}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#EBF3FF] text-[#0055F5] text-[10px] font-extrabold shrink-0">
                          {project.department}
                        </span>
                      </div>

                      <span className="text-xs font-bold text-[#0055F5] whitespace-nowrap shrink-0">
                        View Project →
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pt-4 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={safePage === 1}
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
                      safePage === page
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
                disabled={safePage === totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 disabled:opacity-40 cursor-pointer"
              >
                Next
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </section>

        {/* Browse by Technical Domain (filters right inside /explore) */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display font-extrabold text-2xl text-[#0B1026]">
                Browse by Technical Domain
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Select any domain to filter verified projects directly on Explore.
              </p>
            </div>
            {selectedCat !== 'ALL' && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCat('ALL');
                  setCurrentPage(1);
                }}
                className="text-xs font-bold text-[#0055F5] hover:underline cursor-pointer self-start sm:self-end"
              >
                Show All Domains
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DOMAIN_SPOTLIGHTS.map((dom) => {
              const Icon = getDomainIcon(dom.category);
              const isSelected = selectedCat === dom.category;
              return (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => handleSelectCategory(dom.category)}
                  className={`group text-left bg-white rounded-3xl border p-6 transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? 'border-[#0055F5] ring-2 ring-[#0055F5]/20 shadow-lg'
                      : 'border-slate-200/80 hover:border-[#0055F5]/40 hover:shadow-xl hover:shadow-blue-900/5'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-2xl ${dom.accentBg} ${dom.accentText} flex items-center justify-center`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full tabular-nums">
                        {dom.countLabel}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-[#0B1026] group-hover:text-[#0055F5] transition-colors">
                      {dom.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {dom.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div className="flex gap-1.5">
                      {dom.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0055F5] group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Innovation Lab CTA Banner */}
        <section className="rounded-3xl bg-[#0B162C] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5A9BFF]">
              <Sparkles className="w-4 h-4" />
              Build-X Campus Innovation Hub
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
              Ready to Showcase Your Own Student Build?
            </h2>
            <p className="text-sm text-slate-300">
              Create your Build-X student account to publish projects, earn Admin Verification, and get direct Project Guidance from campus administrators.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('signup')}
              className="px-5 py-3 rounded-xl bg-[#0055F5] hover:bg-[#0043B3] text-white text-xs font-bold cursor-pointer"
            >
              Sign Up Free
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 cursor-pointer"
            >
              Contact Support
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
