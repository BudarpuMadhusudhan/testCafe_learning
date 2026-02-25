const { Selector } = require("testcafe");
fixture("Fileupload Pop-up handling")
  .page("file:///C:/madhu/TESTCAFE/html_page/dropdown.html");
test('File Upload', async t => {
  const fileuploadButton=Selector('#uploadFile')
await t.setFilesToUpload(fileuploadButton,'../html_page/text.txt')
await t.clearUpload(fileuploadButton); // u can clear 
});


