fixture('Childwindow').page("https://rahulshettyacademy.com/AutomationPractice/")
test("Child window",async (t)=>{
    const baseAddress=await t.getCurrentWindow()
    console.log(`Base url ${await t.eval(()=>document.title)}`);
    await t.openWindow("https://www.qaclickacademy.com/")
    const firstUrl=await  t.eval(()=>window.location.href)
    await t.expect(firstUrl).contains('qaclickacademy')
    console.log(`1st url ${await t.eval(()=>document.title)}`);
    await t.switchToWindow(baseAddress)
   console.log(`base url ${await t.eval(()=>document.title)}`);
    
})