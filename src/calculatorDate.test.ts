import { calculate } from './calculatorDate';

describe('calculate', () => {
    it('Ne devrait pas permettre la soumission avant les heures de travail', () => {
        const soumDate = new Date('2025-09-29T08:59:00');
        const delai = 1;
        expect(() => calculate(soumDate, delai)).toThrow("Avant heure debut");
    });

    it('Ne devrait pas permettre la soumission après les heures de travail', () => {
        const soumDate = new Date('2025-09-29T18:34:00');
        const delai = 1;
        expect(() => calculate(soumDate, delai)).toThrow("Après heure fin");
    });

    it('Doit retourner la date plus les heures de delai', () => {
        const soumDate = new Date('2025-09-29T10:12:00');
        const delai = 5;
        const prevuDate = new Date('2025-09-29T15:12:00');
        expect(calculate(soumDate, delai)).toEqual(prevuDate);
    });

    it('Il doit calculer le nombre de jours en fonction du nombre d’heures par jour', () => {
        const soumDate = new Date('2025-09-29T10:35:00');
        const delai = 16;
        const prevuDate = new Date('2025-09-31T10:35:00');
        expect(calculate(soumDate, delai)).toEqual(prevuDate);
    });

    it('Soumission avec un délai qui dépasse le week-end', () => {
        const soumDate = new Date('2025-10-02T09:23:00');
        const delai = 19;
        const prevuDate = new Date('2025-10-06T12:23:00');
        expect(calculate(soumDate, delai)).toEqual(prevuDate);
    });

    it('Soumission dans le week-end', () => {
        const soumDate = new Date('2025-10-04T09:23:00');
        const delai = 16;
        const prevuDate = new Date('2025-10-08T09:23:00');
        expect(calculate(soumDate, delai)).toEqual(prevuDate);
    });

    it('Soumission un jour de travail', () => {
        const soumDate = new Date('2025-09-29T09:00:00');
        const delai = 8;
        const prevuDate = new Date('2025-09-30T09:00:00');
        expect(calculate(soumDate, delai)).toEqual(prevuDate);
    });

    
    it('Délai de 0 heures', () => {
        const soumDate = new Date('2025-10-01T09:15:00');
        const delai = 0;
        const prevuDate = new Date('2025-10-01T09:15:00');
        expect(calculate(soumDate, delai)).toEqual(prevuDate);
    });
});