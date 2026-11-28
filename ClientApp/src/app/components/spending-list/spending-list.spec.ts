import { TestBed } from '@angular/core/testing';

import { Category, Spending } from '../../models/spending.model';
import { SpendingListComponent } from './spending-list';

describe('SpendingListComponent pagination', () => {
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [SpendingListComponent],
        }).compileComponents();
    });

    it('renders a bounded page window and updates it when navigating', () => {
        const fixture = TestBed.createComponent(SpendingListComponent);
        fixture.componentRef.setInput('spendings', createSpendings(120));
        fixture.detectChanges();
        const element = fixture.nativeElement as HTMLElement;

        expect(pageLabels(element)).toEqual(['1', '2', '3', '4', '5']);
        expect(pageStatus(element)).toBe('Page 1 of 12');

        const pageFiveButton = [...element.querySelectorAll<HTMLButtonElement>('.page-number')]
            .find((button) => button.textContent?.trim() === '5');
        pageFiveButton?.click();
        fixture.detectChanges();

        expect(pageLabels(element)).toEqual(['3', '4', '5', '6', '7']);
        expect(pageStatus(element)).toBe('Page 5 of 12');

        const nextButton = [...element.querySelectorAll<HTMLButtonElement>('.pagination > button')]
            .find((button) => button.textContent?.trim() === 'Next');
        nextButton?.click();
        fixture.detectChanges();

        expect(pageLabels(element)).toEqual(['4', '5', '6', '7', '8']);
        expect(pageStatus(element)).toBe('Page 6 of 12');
    });
});

function pageLabels(element: HTMLElement): string[] {
    return [...element.querySelectorAll<HTMLButtonElement>('.page-number')]
        .map((button) => button.textContent?.trim() ?? '');
}

function pageStatus(element: HTMLElement): string | null {
    return element.querySelector('.page-status')?.textContent?.trim() ?? null;
}

function createSpendings(count: number): Spending[] {
    return Array.from({ length: count }, (_, index) => ({
        id: String(index + 1),
        amount: index + 1,
        category: Category.HOUSING,
        subcategory: 'Rent',
        date: '2024-01-15',
        createdAt: '2024-01-15T10:00:00.000Z',
    }));
}