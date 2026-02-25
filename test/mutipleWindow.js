fixture("launching the url").page("https://www.facebook.com/")
console.log("FB LAUNCHED");
test('Again launching the url', async(t)=>{
await t.openWindow("https://x.com/")
await t.closeWindow()
})