const path =require('path')
const fs = require('fs')
const { Selector } = require('testcafe')
fixture('Download').page("https://getsamplefiles.com/sample-audio-files/mp3")
test('I am Downloading',async t=>{

await t.click(Selector('[href="https://getsamplefiles.com/download/mp3/sample-1.mp3"]'))
 const downFile=path.join(__dirname,'../downloads/sample.pdf')
})