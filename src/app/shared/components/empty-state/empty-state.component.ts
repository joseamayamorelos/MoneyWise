import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
    selector: 'app-empty-state',
    templateUrl: './empty-state.component.html',
    styleUrls: ['./empty-state.component.scss'],
    standalone: false,
})
export class EmptyStateComponent {
    @Input() message: string = 'No hay datos disponibles.';
    @Input() icon: string = 'folder-open-outline';
    @Input() action: string = '';
    @Output() onAction = new EventEmitter<void>();
}
