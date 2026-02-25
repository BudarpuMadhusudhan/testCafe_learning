fixture("launching the url").page("https://www.facebook.com/")
console.log("FB LAUNCHED");
test('Again launching the url', async(t)=>{
await t.maximizeWindow()
await t.navigateTo("https://x.com/")
console.log("Successfully navigated the URL");
})
