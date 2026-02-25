const { Selector } = require("testcafe")
fixture('suggestion printing').page("https://www.google.com/")
test('suggestion',async t=>{
    await t.typeText(Selector('[title="Search"]'),'automation')
    const suggList=Selector('[role="listbox"]').find('li')
    const listCount=await suggList.count
    for (let i = 0; i < listCount; i++) {
        console.log(`${await suggList.nth(i).innerText}`);
    }
})