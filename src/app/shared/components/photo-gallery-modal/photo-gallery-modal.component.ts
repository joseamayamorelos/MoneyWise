import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
    selector: 'app-photo-gallery-modal',
    templateUrl: './photo-gallery-modal.component.html',
    styleUrls: ['./photo-gallery-modal.component.scss'],
    standalone: false
})
export class PhotoGalleryModalComponent {
    @Input() fotos: string[] = [];
    @Input() fotoInicial: number = 0;

    currentIndex: number = 0;

    constructor(private modalCtrl: ModalController) { }

    ngOnInit(): void {
        this.currentIndex = this.fotoInicial;
    }

    get currentPhoto(): string {
        return this.fotos[this.currentIndex] || '';
    }

    prev(): void {
        if (this.currentIndex > 0) this.currentIndex--;
    }

    next(): void {
        if (this.currentIndex < this.fotos.length - 1) this.currentIndex++;
    }

    close(): void {
        this.modalCtrl.dismiss();
    }
}
