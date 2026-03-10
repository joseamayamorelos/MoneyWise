import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { ActionSheetController } from '@ionic/angular';

export interface CapturedPhoto {
    dataUrl: string;
    format: string;
}

@Injectable({
    providedIn: 'root'
})
export class CameraService {
    constructor(private actionSheetCtrl: ActionSheetController) { }

    async selectPhoto(): Promise<CapturedPhoto | null> {
        const actionSheet = await this.actionSheetCtrl.create({
            header: 'Agregar comprobante',
            buttons: [
                {
                    text: 'Tomar foto',
                    icon: 'camera-outline',
                    handler: () => actionSheet.dismiss('camera')
                },
                {
                    text: 'Elegir de galería',
                    icon: 'images-outline',
                    handler: () => actionSheet.dismiss('gallery')
                },
                {
                    text: 'Cancelar',
                    icon: 'close-outline',
                    role: 'cancel'
                }
            ]
        });

        await actionSheet.present();
        const { data } = await actionSheet.onDidDismiss<string>();

        if (!data || data === 'cancel') return null;

        const source = data === 'camera' ? CameraSource.Camera : CameraSource.Photos;

        try {
            const photo: Photo = await Camera.getPhoto({
                resultType: CameraResultType.DataUrl,
                source,
                quality: 80,
                allowEditing: false,
                saveToGallery: false
            });

            if (!photo.dataUrl) return null;

            return {
                dataUrl: photo.dataUrl,
                format: photo.format
            };
        } catch (error) {
        
            return null;
        }
    }
}
