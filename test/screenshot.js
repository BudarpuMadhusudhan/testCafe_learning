fixture('Screenshot').page('https://testautomationpractice.blogspot.com/p/download-files_25.html')
import { Selector } from 'testcafe';
test.skip('Take a screnshot', async (t)=>{
    await t.takeScreenshot();
})

test.skip('take screenshot to particular element',async (t)=>{
    const table=Selector('[name="BookTable"]')
    await t.scrollIntoView(table)
    await t.takeElementScreenshot(table)
})

test.skip('take screenshot paste in file',async (t)=>{
    const table=Selector('[name="BookTable"]')
     await t.scrollIntoView(table)
    await t.takeScreenshot('madhu.png')
})

test('take screenshot while fail',async (t)=>{
    const table=Selector('[name="BookTable"]')
     await t.expect(false).ok()
})


test('Get title',async (t)=>{
    const title=await t.eval(()=>document.title)
    console.log(await title);
})