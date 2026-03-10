import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'dateFormat',
    standalone: false,
})
export class DateFormatPipe implements PipeTransform {
    transform(value: string | Date | null | undefined): string {
        if (!value) return '';

        const date = new Date(value);
        const now = new Date();
        const diff = this.daysDiff(now, date);

        if (diff === 0) return 'Hoy';
        if (diff === 1) return 'Ayer';
        if (diff < 7) return `Hace ${diff} días`;

        const day = date.getDate();
        const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
        const month = months[date.getMonth()];
        const year = date.getFullYear();

        return year === now.getFullYear() ? `${day} ${month}` : `${day} ${month} ${year}`;
    }

    private daysDiff(a: Date, b: Date): number {
        const msPerDay = 86400000;
        const aDate = new Date(a.getFullYear(), a.getMonth(), a.getDate());
        const bDate = new Date(b.getFullYear(), b.getMonth(), b.getDate());
        return Math.floor((aDate.getTime() - bDate.getTime()) / msPerDay);
    }
}
