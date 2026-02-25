const { Selector } = require("testcafe")

fixture('MOusehover').page("https://rahulshettyacademy.com/AutomationPractice/")
test('Mouse hover',async (t)=>{
await t.hover(Selector('#mousehover'))
await t.doubleClick(Selector('[href="#top"]'))
const urlCUrrent=await t.eval(()=>window.location.href)
await t.expect(urlCUrrent).contains('top')
})