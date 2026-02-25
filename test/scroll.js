const { Selector } = require("testcafe")

fixture('Scroll').page("https://testautomationpractice.blogspot.com/p/download-files_25.html")
test.skip('Scroll into view',async (t)=>{
    const sliderText=Selector('h2').withText('Slider')
    await t.scrollIntoView(sliderText)
    console.log(await sliderText.innerText);
})

test.skip('Scroll up down',async (t)=>{
await t.scrollBy(0,500);
await t.wait(2000)
await t.scrollBy(0,-200)
})

test.skip('Scroll top bottom',async (t)=>{
await t.scrollBy(0,10000);
await t.wait(2000)
await t.scrollBy(0,10000)
})


test('scrool in table',async (t)=>{
await t.navigateTo("https://rahulshettyacademy.com/AutomationPractice/")
await t.maximizeWindow()
const table =Selector('[class="tableFixHead"]')
await t.scroll(table,"bottom")
await t.scroll(table,"top")
await t.scroll(table,"center")
await t.takeScreenshot();
})