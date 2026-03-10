import { Pipe, PipeTransform } from '@angular/core';

const MONTH_NAMES = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

@Pipe({
    name: 'monthName',
    standalone: false,
})
export class MonthNamePipe implements PipeTransform {
    transform(value: number | null | undefined): string {
        if (value === null || value === undefined || value < 0 || value > 11) return '';
        return MONTH_NAMES[value];
    }
}
