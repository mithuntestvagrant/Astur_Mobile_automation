import {  AsturDevice, expect } from '@astur-mobile/test';

export class FormsPage {

    constructor(private device: AsturDevice) {}

    async verifyFormsVisible() {
        await expect(
            this.device.getByTestId('menu-nav-forms')
        ).toBeVisible();
    }

    async enterText(text: string) {
        await this.device
            .getByTestId('forms-main-input')
            .fill(text);
    }
}