fixture("launching the url").page("https://www.facebook.com/")
console.log("FB LAUNCHED");
test('Again launching the url', async(t)=>{
await t.deleteCookies()
await t.maximizeWindow()
const twrUrl="https://x.com/"
await t.navigateTo(twrUrl)
console.log("Successfully navigated the URL");
const currentURl = await t.eval(() => window.location.href);
console.log(`The current URL is : ${currentURl}`);
await t.expect(currentURl).eql(twrUrl);
})
