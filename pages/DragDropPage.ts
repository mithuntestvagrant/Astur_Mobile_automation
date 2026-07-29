import { AsturDevice, expect, MobileLocator } from '@astur-mobile/test';

export class DragDropPage {

    constructor(private device: AsturDevice) {}

    async verifyDragDropVisible() {
        await expect(
            this.device.getByTestId('menu-nav-drag')
        ).toBeVisible();
    }

    get northWest() {
        return this.device.getById('drag-piece-north-west');
    }

    get northEast() {
        return this.device.getById('drag-piece-north-east');
    }

    get southWest() {
        return this.device.getById('drag-piece-south-west');
    }

    get southEast() {
        return this.device.getById('drag-piece-south-east');
    }

    get dropnorthWest(){
        return this.device.getByTestId('drag-slot-northWest')
    }
    get dropnorthEast(){
        return this.device.getByTestId('drag-slot-northEast')
    }
    get dropsouthWest(){
        return this.device.getByTestId('drag-slot-southWest')
    }
    get dropsouthEast(){
        return this.device.getByTestId('drag-slot-southEast')
    }   

    async waitdrag(from:MobileLocator,to:MobileLocator){
        await from.waitForVisible();
        await to.waitForVisible();
        await from.dragTo(to, { durationMs: 1000 });
    }
}