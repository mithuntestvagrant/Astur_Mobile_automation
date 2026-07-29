import{test,expect}from '@astur-mobile/test';

test('button flow',async({device})=>{
  await device.app.launch();
  const views=await device.getByRole('text', { name: 'Views' })
  await views.tap();

  const button=await device.getByRole('text', { name: 'Buttons' })
  await expect(button).toBeVisible();
  await button.tap();

  const offbutton=await device.getByTestId('io.appium.android.apis:id/button_toggle')
  await offbutton.tap();
  await expect(offbutton).toBeVisible();

})

test('date flow',async({device})=>{
    await device.app.terminate();
    await device.app.launch();
    const views=await device.getByRole('text', { name: 'Views' })
    await views.tap();
     const date=await device.getByRole('text', { name: 'Date Widgets' })
        await expect(date).toBeVisible();
        await date.tap();
        const dailog=await device.getByRole('text', { name: '1. Dialog' })
        await dailog.tap();
         const chagedate=await device.getByTestId('io.appium.android.apis:id/pickDate')
         await chagedate.tap();
         const nextmonth=await device.getByTestId('android:id/next')
         await nextmonth.tap();
          const seldate=await device.getByLabel('10 August 2026')
          await seldate.tap();
})






