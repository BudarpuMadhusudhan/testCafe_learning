fixture('Refresh, goBack, forward').page("https://testautomationpractice.blogspot.com/")
test('refreshGoBackForward',async t=>{
    await t.eval(()=> window.location.reload())
    console.log('reloaded');
    await t.wait(5000)
    await t.eval(()=>window.history.back())
    console.log('back');
    await t.wait(5000)
    await t.eval(()=>window.history.forward())
    console.log('front');
    await t.wait(5000)
})