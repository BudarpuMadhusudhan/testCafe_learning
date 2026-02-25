const { Selector } = require("testcafe");
fixture("Alert Pop-up handling")
  .page("https://vinothqaacademy.com/alert-and-popup/");
test('Click on Ok', async t => {
    await t.setNativeDialogHandler(() => true); // set FIRST
    await t.click(Selector('button').withAttribute('name', 'alertbox'));
});

test('Click on cancel',async t=>{
    await t.setNativeDialogHandler(()=>false)
    await t.click(Selector('button').withAttribute('name','confirmalertbox'))
})

test('Print and Validate the Alert pop-up', async t => {
    await t.setNativeDialogHandler(() => true);
    await t.click(Selector('button').withAttribute('name', 'alertbox'));
   const dialog =await t.getNativeDialogHistory();
   console.log(dialog[0].text);
    await t.expect(dialog[0].text).eql("I am an alert box!")
});

test.only('Pass value in pop-up', async t => {
    await t.setNativeDialogHandler(() => {
        return 'Yes'; // prompt input
    });
    await t.click(Selector('button').withAttribute('name', 'promptalertbox1234'));
    const dialog = await t.getNativeDialogHistory();
    await t.expect(dialog[0].type).eql('prompt');
    console.log(dialog[0].text);
    await t.expect(dialog[0].text).contains('Do you like Automation ?');
});


