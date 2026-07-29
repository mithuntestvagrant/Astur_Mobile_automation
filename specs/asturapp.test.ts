import { test, expect } from '@astur-mobile/test';

test('astur app', async ({ device }) => {

    await device.app.launch();

    const openmenu = device.getByTestId('home-open-menu');
    //await expect(openmenu).toBeVisible();
    await openmenu.tap();

    const forms = device.getByTestId('menu-nav-forms');
    //await expect(forms).toBeVisible();
    await forms.tap();

    const formfill = device.getByTestId('forms-main-input');
   // await expect(formfill).toBeVisible();
    await formfill.fill('Astur Mobile Automation');
});


// test.skip('drag and drop', async ({ device }) => {

//     await device.app.terminate();
//     await device.app.launch();

//     const openmenu = device.getByTestId('home-open-menu');
//     await expect(openmenu).toBeVisible();
//     await openmenu.tap();

//     const scrolldrag = device.getByTestId('menu-nav-drag');
//     await expect(scrolldrag).toBeVisible();
//     await scrolldrag.scrollIntoView();
//     await scrolldrag.tap();

//     const dragnorthwest = device.getById('drag-piece-north-west');
//     const dragnortheast = device.getById('drag-piece-north-east');
//     const dragsouthwest = device.getById('drag-piece-south-west');
//     const dragsoutheast = device.getById('drag-piece-south-east');

//     const dropnw = device.getByTestId('drag-slot-northWest');
//     const dropne = device.getByTestId('drag-slot-northEast');
//     const dropsw = device.getByTestId('drag-slot-southWest');
//     const dropse = device.getByTestId('drag-slot-southEast');

//     await expect(dragnorthwest).toBeVisible();
//     await expect(dropnw).toBeVisible();
//     await dragnorthwest.dragTo(dropnw);

//     await expect(dragnortheast).toBeVisible();
//     await expect(dropne).toBeVisible();
//     await dragnortheast.dragTo(dropne);

//     await expect(dragsouthwest).toBeVisible();
//     await expect(dropsw).toBeVisible();
//     await dragsouthwest.dragTo(dropsw);

//     await expect(dragsoutheast).toBeVisible();
//     await expect(dropse).toBeVisible();
//     await dragsoutheast.dragTo(dropse);
// });


test('dd', async ({ device }) => { 
    await device.app.terminate(); 
    await device.app.launch(); 
    const openmenu = device.getByTestId('home-open-menu'); 
   // await expect(openmenu).toBeVisible(); 
    await openmenu.tap(); 
    const ddbutton = device.getByTestId('tab-forms'); 
   // await expect(ddbutton).toBeVisible();
     await ddbutton.tap(); 
     const scroll = device.getByTestId('forms-dropdown-trigger'); 
    // await expect(scroll).toBeVisible(); 
     await scroll.scrollIntoView(); 
     //await expect(scroll).toBeVisible(); 
     await scroll.tap(); 
     const button = device.getByTestId( 'forms-dropdown-option-hybrid-context' ); 
     //await expect(button).toBeVisible();
     await button.tap(); 
    await device.app.terminate(); });