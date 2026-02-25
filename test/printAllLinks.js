const { Selector } = require("testcafe")
fixture('Print all the Links').page("https://www.flipkart.com/")
test('Lunch the flipkart and Print all Links',async t=>{
    const allLinks=Selector('a')
    const countText=await allLinks.count
    console.log(`Total links: ${countText}`);
    for(let i=0;i<countText;i++)
    {
    const linksText=await allLinks.nth(i).getAttribute('href')
    console.log(linksText);
    }
})