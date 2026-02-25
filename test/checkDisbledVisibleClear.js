import { Selector, test } from "testcafe";

fixture("Check disabled visible clear").page("https://practicetestautomation.com/practice-test-login/")

test('Check URL', async (t) => {
    const currentURL = await t.eval(() => window.location.href)
    console.log(currentURL);
    await t.expect(currentURL).contains("practicetestautomation")
})

test('isEnabled', async (t) => {  
    const header=Selector('h2').withText('Test login')
    await t.expect(await header.exists).ok()
   await t.expect(await header.hasAttribute('disabled')).notOk()
})

test('visible',async t=>{
    const username=Selector('[name="username"]')
    await t.expect(username.visible).ok()
})

test.only('Remove text', async t=>{
    const pwd =Selector('#username')
    await t.typeText(pwd,'Madhu')
    const textInTextfield=await pwd.innerText
    console.log(textInTextfield);

    await t.typeText(pwd,'Archana',{replace:true})
})
