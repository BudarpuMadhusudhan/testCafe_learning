const { Selector } = require("testcafe")

fixture('List Box scripts').page("file:///C:/madhu/TESTCAFE/html%20page/dropdown.html")
test('Printing all the names in dropdown',async (t)=>{
const list=Selector('#dropdown').find('option')
const listNumber=await list.count
console.log(listNumber);
for(let i=0;i<listNumber;i++){
    console.log(await list.nth(i).innerText)
}
})

test('Remove duplicate in dropdown',async (t)=>{
const list=Selector('#dropdown').find('option')
const listNumber=await list.count
console.log(listNumber);
let array = [];
let withoutDupli= [];
for(let i=0;i<listNumber;i++)
{
    const allList = (await list.nth(i).innerText).trim()
    array.push(allList)
    if(!withoutDupli.includes(allList)){
    withoutDupli.push(allList)
    }
}
console.log(withoutDupli);
withoutDupli.sort((a,b)=>a.localeCompare(b))
withoutDupli.forEach((value)=>{console.log(value);
})
})
