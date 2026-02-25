const { Selector } = require("testcafe")
fixture('Checking width Height and color').page("https://practicetestautomation.com/practice-test-login/")
test('Print width and height', async(t)=>{
    const log =Selector('[alt="Practice Test Automation"]')
    const {height,width}=await log.boundingClientRect
    const colorName =await log.getStyleProperty('color')
    console.log(height);
    console.log(width);
    console.log(`Color name: ${colorName}`);
    await t.expect(height).eql(height)
    await t.expect(width).eql(width)
})