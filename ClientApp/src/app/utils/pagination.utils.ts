export function getPageNumbers(currentPage: number, totalPages: number): number[] {
    if (totalPages <= 0) return [];

    const visiblePageCount = Math.min(5, totalPages);
    const firstPage = Math.max(1, Math.min(currentPage - 2, totalPages - visiblePageCount + 1));

    return Array.from({ length: visiblePageCount }, (_, index) => firstPage + index);
}