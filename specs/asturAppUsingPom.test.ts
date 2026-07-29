import { test } from '@astur-mobile/test';
import { HomePage } from '../pages/HomePage';
import { FormsPage } from '../pages/FormsPage';
import { DragDropPage } from '../pages/DragDropPage';

test('Forms Test', async ({ device }) => {

    const home = new HomePage(device);
    const forms = new FormsPage(device);

    await home.launchApp();
    await home.openMenu();

    await forms.verifyFormsVisible();
    await home.clickForms();

    await forms.enterText('Astur Mobile Automation');
});

test('Drag and Drop Test', async ({ device }) => {

    const home = new HomePage(device);
    const drag = new DragDropPage(device);

    await home.closeApp();
    await home.launchApp();

    await home.openMenu();
    await home.clickDragAndDrop();


    
    await drag.waitdrag(drag.northWest, drag.dropnorthWest);
    await drag.waitdrag(drag.northEast,drag.dropnorthEast)
    await drag.waitdrag(drag.southEast,drag.dropsouthEast)
    await drag.waitdrag(drag.southWest,drag.dropsouthWest)
    
    
});