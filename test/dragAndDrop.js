const { Selector } = require('testcafe')
fixture('Drag and Drop').page("https://testautomationpractice.blogspot.com/")
test('Drag and Drop',async t=>{
const source=Selector('#draggable')
const target=Selector('#droppable')
 await t.dragToElement(source,target)
 await t.expect(target.innerText).eql('Dropped!')
})