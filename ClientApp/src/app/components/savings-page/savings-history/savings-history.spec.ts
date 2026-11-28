import { TestBed } from '@angular/core/testing';

import { SavingsTransaction } from '../../../models/savings.model';
import { SavingsHistoryComponent } from './savings-history';

describe('SavingsHistoryComponent pagination', () => {
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [SavingsHistoryComponent],
        }).compileComponents();
    });

    it('renders a bounded page window and updates it when navigating', () => {
        const fixture = TestBed.createComponent(SavingsHistoryComponent);
        fixture.componentRef.setInput('transactions', createTransactions(120));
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

function createTransactions(count: number): SavingsTransaction[] {
    return Array.from({ length: count }, (_, index) => ({
        id: String(index + 1),
        date: '2024-01-15',
        type: 'TOP_UP',
        amount: index + 1,
        toCategoryId: 'loan',
    }));
}