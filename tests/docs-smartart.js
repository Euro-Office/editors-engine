// document: document-templates/sample/sample.docx
// save: docs-smartart.docx
// SmartArt (docs-smartart.reopen.js checks the saved file): sdkjs adds it in a promise, after this
eoEngine.keyDown(35, false, true); // Ctrl+End
eoEngine.insertSmartArt(Asc.c_oAscSmartArtTypes.BasicBlockList, "Basic_Block_List");
t.done();
