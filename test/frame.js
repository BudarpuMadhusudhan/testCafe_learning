const { Selector } = require("testcafe")
fixture('Frame Handling').page("https://rahulshettyacademy.com/AutomationPractice/#top")
test('Frame',async (t)=>{
const iframe=Selector('#courses-iframe')
await t.switchToIframe(iframe);
const more=Selector('[data-toggle="dropdown"]').withText('More')
await t.hover(more)
await t.click(Selector('[class="dropdown-menu"]').find('li').withText('Contact'))
await t.switchToMainWindow()
})