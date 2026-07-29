import{test,expect}from '@astur-mobile/test';

test('astur app',async({device})=>{
await device.app.launch();

const openmenu = device.getByTestId('home-open-menu');
await expect(openmenu).toBeVisible();
await openmenu.tap();

const forms = device.getByTestId('menu-nav-forms');
await expect(forms).toBeVisible();
await forms.tap();

const formfill = device.getByTestId('forms-main-input');
await expect(formfill).toBeVisible();
await formfill.fill('Astur Mobile Automation');


})

test('drag and drop',async({device})=>{
    await device.app.terminate();
    await device.app.launch();
    const openmenu=await device.getByTestId('home-open-menu')
    await openmenu.tap();

    const scrolldrag= device.getByTestId('menu-nav-drag')
    await scrolldrag.scrollIntoView();
    await scrolldrag.tap();

    
    const dragnorthwest= device.getById('drag-piece-north-west')
    const dragsoutheast=device.getById('drag-piece-south-east')
    const dragnortheast= device.getById('drag-piece-north-east')
    const dragsouthwest= device.getById('drag-piece-south-west')


    const dropnw=device.getByTestId('drag-slot-northWest')
    
   const dropne=device.getByTestId('drag-slot-northEast')
    
   const dropsw=device.getByTestId('drag-slot-southWest')
    
   const dropse=device.getByTestId('drag-slot-southEast')
    

   await dragnorthwest.waitFor({ state: 'visible', timeout: 10000 });
   await dropnw.waitFor({ state: 'visible', timeout: 10000 });
   await dragnorthwest.dragTo(dropnw);

   await dragnortheast.waitFor({ state: 'visible', timeout: 10000 });
   await dropne.waitFor({ state: 'visible', timeout: 10000 });
   await dragnortheast.dragTo(dropne);

   await dragsouthwest.waitFor({ state: 'visible', timeout: 10000 });
   await dropsw.waitFor({ state: 'visible', timeout: 10000 });
   await dragsouthwest.dragTo(dropsw);

   await dragsoutheast.waitFor({ state: 'visible', timeout: 10000 });
   await dropse.waitFor({ state: 'visible', timeout: 10000 });
   await dragsoutheast.dragTo(dropse);
  
      

})

test('dd',async({device})=>{
    await device.app.terminate();
    await device.app.launch();
    const openmenu=await device.getByTestId('home-open-menu')
    await openmenu.tap();
    const ddbutton=device.getByTestId('tab-forms')
    await ddbutton.tap();
    const scroll= device.getByTestId('forms-dropdown-trigger')
    await scroll.scrollIntoView();
    await scroll.tap();
    const button=device.getByTestId('forms-dropdown-option-hybrid-context')
    await button.tap();

    await device.app.terminate();
});