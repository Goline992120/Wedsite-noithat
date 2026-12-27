import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  BRAND_INFO,
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  onSelectProjectQuote: (project: ProjectItem) => void;
}

export function PortfolioSection({ onSelectProjectQuote }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const activeProject =
    selectedIndex !== null && filteredProjects[selectedIndex]
      ? filteredProjects[selectedIndex]
      : null;

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedIndex, filteredProjects.length]);

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredProjects.length
    );
  };

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  };

  return (
    <section id="du-an" className="py-16 sm:py-24 bg-[#F2EBE0]/65 border-y border-[#E4DACB]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#6B4423] mb-2">
              Công trình tiêu biểu
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#2A2622]">
              Thư viện dự án thực tế
            </h2>
            <p className="mt-3 text-base text-[#5C544B] leading-relaxed">
              Nhấn vào từng hình ảnh để xem chi tiết vật liệu, diện tích và thời gian thi công.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Lọc dự án theo hạng mục"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EAE0D2] p-1 self-start md:self-auto"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#2A2622] shadow-xs'
                      : 'text-[#5C544B] hover:text-[#2A2622]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="group flex flex-col bg-white border border-[#E4DACB] rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE0D2] text-left cursor-pointer focus-visible:outline-offset-[-2px]"
                aria-label={`Xem lớn dự án ${project.title}`}
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 flex items-end justify-end p-4">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-[#2A2622]">
                    <Maximize2 className="h-3.5 w-3.5" />
                    Xem chi tiết
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B4423] font-medium">
                  <span>{project.categoryLabel}</span>
                  <span aria-hidden="true" className="text-[#C8B9A3]">·</span>
                  <span className="text-[#5C544B] tabular-nums">{project.area}</span>
                  <span aria-hidden="true" className="text-[#C8B9A3]">·</span>
                  <span className="text-[#5C544B]">{project.duration}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-[#2A2622] leading-snug">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="text-left hover:text-[#6B4423] transition-colors cursor-pointer"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="mt-1.5 text-sm text-[#5C544B]">{project.location}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeProject && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-xs"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-[#FAF7F2] shadow-2xl max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E4DACB] px-5 py-3.5 bg-white">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#5C544B] tabular-nums">
                <span className="font-semibold text-[#6B4423]">
                  {activeProject.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Ảnh {selectedIndex + 1} / {filteredProjects.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Đóng cửa sổ xem ảnh"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4DACB] text-[#2A2622] hover:bg-[#F2EBE0] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto">
              <div className="relative aspect-[16/10] w-full bg-[#1F1C19]">
                <ResilientImage
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  fallbackTitle={activeProject.title}
                  loading="eager"
                  className="h-full w-full object-cover"
                />

                {filteredProjects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Xem dự án trước"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#2A2622] hover:bg-white transition-colors shadow-md cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Xem dự án tiếp theo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#2A2622] hover:bg-white transition-colors shadow-md cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 bg-[#FAF7F2]">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-xl">
                    <h3
                      id="lightbox-title"
                      className="text-xl sm:text-2xl font-bold text-[#2A2622]"
                    >
                      {activeProject.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#5C544B]">
                      <span>{activeProject.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{activeProject.area}</span>
                      <span aria-hidden="true">·</span>
                      <span>Hoàn thiện {activeProject.duration}</span>
                    </div>
                    <p className="mt-3 text-sm sm:text-base text-[#3D3731] leading-relaxed">
                      {activeProject.description}
                    </p>
                    <p className="mt-2.5 text-sm text-[#6B4423] font-medium">
                      Vật liệu: {activeProject.materials}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 shrink-0 sm:min-w-[200px]">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProjectQuote(activeProject);
                        setSelectedIndex(null);
                      }}
                      className="inline-flex h-11 items-center justify-center rounded-md bg-[#6B4423] px-5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#4F3118] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Dự toán mẫu tương tự
                    </button>
                    <a
                      href={BRAND_INFO.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center rounded-md border border-[#6B4423]/40 bg-white px-5 text-sm font-semibold text-[#6B4423] hover:bg-[#F2EBE0] transition-colors whitespace-nowrap"
                    >
                      Hỏi giá qua Zalo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
