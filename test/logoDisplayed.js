import { Selector } from "testcafe"
fixture('Logo displayed or not').page("https://practicetestautomation.com/practice-test-login/").skipJsErrors()
test('If logo displayed print Hi otherwise Hello', async t=>{
    const logo =Selector('[alt="Practice Test Automation"]')
    const value =await logo.visible
    console.log(value);
    value? console.log('Hi'): console.log('Hello');
})