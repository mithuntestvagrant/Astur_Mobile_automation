// import { expect, test } from '@astur-mobile/test';

// test('app launches', async ({ device }) => {
//   await device.app.launch();
//   // await expect(device.getByText('Welcome')).toBeVisible();
// });


import { test, expect } from '@astur-mobile/test';

test('recorded flow', async ({ device }) => {
  await device.app.launch();
  await device.getByRole('text', { name: 'Views' }).tap();
  await expect(device.getByRole('text', { name: 'Animation' })).toBeVisible();
  await device.getByRole('text', { name: 'Buttons' }).tap();
  await device.getByTestId('io.appium.android.apis:id/button_normal').tap();
  await device.getByTestId('io.appium.android.apis:id/button_small').tap();
  await device.getByTestId('io.appium.android.apis:id/button_toggle').tap();
  await device.getByTestId('io.appium.android.apis:id/button_toggle').tap();
});
