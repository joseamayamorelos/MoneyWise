import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CameraService } from '../../../core/services/camera.service';

@Component({
    selector: 'app-photo-selector',
    templateUrl: './photo-selector.component.html',
    styleUrls: ['./photo-selector.component.scss'],
    standalone: false
})
export class PhotoSelectorComponent {
    @Input() photoUrl: string | null = null;
    @Output() photoSelected = new EventEmitter<string | null>();

    constructor(private cameraService: CameraService) { }

    async selectPhoto(): Promise<void> {
        const result = await this.cameraService.selectPhoto();
        if (result) {
            this.photoUrl = result.dataUrl;
            this.photoSelected.emit(result.dataUrl);
        }
    }

    removePhoto(): void {
        this.photoUrl = null;
        this.photoSelected.emit(null);
    }
}
