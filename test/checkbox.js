const { Selector } = require("testcafe")
fixture('Checkbox Scripts').page("https://rahulshettyacademy.com/AutomationPractice/")
test('Print all the check box name', async(t)=>{
 const checkboxes=Selector('[id="checkbox-example"]').find('label').find('[type="checkbox"]')
 const countNum=await checkboxes.count
 for(let i=0;i<countNum;i++)
 {
    await t.click(checkboxes.nth(i))
    
 }
await t.wait(2000)
 for(let i=countNum-1;i>=0;i--)
 {
    if(await checkboxes.checked)
    await t.click(checkboxes.nth(i))
    
 }

})