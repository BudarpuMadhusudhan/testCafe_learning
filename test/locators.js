const { Selector } = require("testcafe")

fixture("Testing the locators").page("https://rahulshettyacademy.com/AutomationPractice/").skipJsErrors()
test('By Css', async (t)=>{
const booleanValue = await Selector('[id="radio-btn-example"]').visible;
console.log(booleanValue);
})

test('By css classname', async(t)=>{
  const macha=Selector('.left-align')
const booleanValue =macha.visible
  console.log(`classname is visible ${booleanValue}`);
})

test('With testCafe Helper function', async(t)=>{
  const homeButton= Selector('button').withText('Home')
  await t.expect(homeButton.visible).ok()
  await t.click(homeButton)
  console.log(`classname With testCafe Helper function is visible and clicked on it `);
})

test('By attribute',async (t)=>{
    await t.click(Selector('select').withAttribute('id','dropdown-class-example'))
})

test.skip('nth',async (t)=>{
await t.click(Selector('.btn.btn-primary').nth(1))
})

test('By Dome related methods',async (t)=>{
    await t.maximizeWindow()
    const image=Selector('[href="https://www.rahulshettyacademy.com/"]').find('img')
    await t.expect(image.exists).ok()
})

test('By Xpath',async(t)=>{
    const xpathOfTextfiled=Selector('//input[@name="enter-name"]')
    await t.typeText(xpathOfTextfiled,'Macha i love you')
})