import{test,expect}from '@astur-mobile/test';

test('astur app',async({device})=>{
await device.app.launch();

const openmenu=await device.getByTestId('home-open-menu')
await openmenu.tap();
const forms=await device.getByTestId('menu-nav-forms')
await expect(forms).toBeVisible();  
await forms.tap();
const formfill=await device.getByTestId('forms-main-input')
await formfill.fill('Astur Mobile Automation');


})

test('drag and drop',async({device})=>{
    await device.app.terminate();
    await device.app.launch();
    const openmenu=await device.getByTestId('home-open-menu')
    await openmenu.tap();

    const dragdrop=await device.getByTestId('menu-nav-drag')
    await expect(dragdrop).toBeVisible();
    await dragdrop.tap();
    const northwest=await device.getById('drag-piece-north-west')
    const southeast=await device.getById('drag-piece-south-east')
    const northeast=await device.getById('drag-piece-north-east')
    const southwest=await device.getById('drag-piece-south-west')
})