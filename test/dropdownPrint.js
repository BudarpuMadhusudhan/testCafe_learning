const { Selector } = require("testcafe")

fixture('Print, Assert and Select').page("https://rahulshettyacademy.com/AutomationPractice/")
test('Print Dropdown',async (t)=>{
const dropdown=Selector('select').withAttribute('name','dropdown-class-example')
await t.click(dropdown)

const dropdownList = Selector('#dropdown-class-example').find('option');
const count = await dropdownList.count;
console.log(count);

for (let i = 0; i < count; i++) {
	const text = await dropdownList.nth(i).innerText;
	console.log(text);
}
})

test('Assert',async(t)=>{
const dropdownList = Selector('#dropdown-class-example').find('option');
const count = await dropdownList.count;
console.log(count);

const expectedOptions = ['Select', 'Option1', 'Option2', 'Option3'];
for(let i=0; i<count;i++){
await t.expect(await dropdownList.nth(i).innerText).eql(expectedOptions[i])
}
})

test.only('Select Element',async (t)=>{
await t.click(Selector('#dropdown-class-example'))
await t.click(Selector('#dropdown-class-example').find('option').withText('Option1'))
})