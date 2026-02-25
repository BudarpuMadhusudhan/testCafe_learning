const { Selector } = require("testcafe")
fixture('Flipkart Launch and Print mobile and Prices').page("https://www.flipkart.com/")
test('Validate Url',async t=>{
    const actualURL=await t.eval(()=>document.location.href)
    await t.expect(actualURL).contains('flipkart')
})
test('Search and Print mobile',async  t=>{
const searchTextfiled=Selector('[title="Search for Products, Brands and More"]').filter('input')
await t.typeText(searchTextfiled,'I phone')
await t.click(Selector('[title="Search for Products, Brands and More"]').filter('button'))
const mobile=Selector('[class="RG5Slk"]')
const price=Selector('[class="oFEPlD"]')
const number =await mobile.count
console.log(number);
for(let i=0;i<number;i++)
{
const mobileName =await mobile.nth(i).innerText
const priceName =await price.nth(i).innerText
console.log(`${mobileName}--->${priceName}`);
}
})
