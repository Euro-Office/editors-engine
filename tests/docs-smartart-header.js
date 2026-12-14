// document: document-templates/sample/sample.docx
// save: docs-smartart-header.docx
// SmartArt in the header (docs-smartart-header.reopen.js checks the saved file): sdkjs adds it in
// a promise, after this
eoEngine.editHeaderFooter(0, false);
eoEngine.insertSmartArt(Asc.c_oAscSmartArtTypes.BasicBlockList, "Basic_Block_List");
t.done();
