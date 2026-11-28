import { getPageNumbers } from './pagination.utils';

describe('pagination.utils', () => {
    it('returns no page numbers when there are no pages', () => {
        expect(getPageNumbers(1, 0)).toEqual([]);
    });

    it('returns every page when there are fewer than five', () => {
        expect(getPageNumbers(2, 3)).toEqual([1, 2, 3]);
    });

    it('centers up to five page numbers around the current page', () => {
        expect(getPageNumbers(6, 12)).toEqual([4, 5, 6, 7, 8]);
    });

    it('keeps the first page at the beginning of the range', () => {
        expect(getPageNumbers(1, 12)).toEqual([1, 2, 3, 4, 5]);
    });

    it('keeps the last page at the end of the range', () => {
        expect(getPageNumbers(12, 12)).toEqual([8, 9, 10, 11, 12]);
    });
});