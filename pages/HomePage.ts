import { AsturDevice} from '@astur-mobile/test';

export class HomePage {

    constructor(private device: AsturDevice) {}

    async launchApp() {
        await this.device.app.launch();
    }

    async closeApp() {
        await this.device.app.terminate();
    }

    async openMenu() {
        await this.device.getByTestId('home-open-menu').tap();
    }

    async clickDragAndDrop() {
    const dragDrop = this.device.getByTestId('menu-nav-drag');

    await dragDrop.scrollIntoView();
    await dragDrop.tap();
}

    async clickForms() {
        await this.device.getByTestId('menu-nav-forms').tap();
    }

    async clickDragDrop() {
        await this.device.getByTestId('menu-nav-drag').tap();
    }
}