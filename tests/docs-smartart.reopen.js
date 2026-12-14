// The file docs-smartart.js saved: the document's language reaches SmartArt's text (txBody)
t.run("document language in SmartArt", function () {
	var logicDocument = editor.WordControl.m_oLogicDocument;
	var smartArt = logicDocument.GetAllDrawingObjects().map(function (drawing) { return drawing.GraphicObj; })
		.find(function (drawing) { return drawing instanceof AscFormat.SmartArt; });
	t.ok("SmartArt", !!smartArt);
	var paragraphs = [];
	(function text(drawing) {
		if (drawing.spTree)
			drawing.spTree.forEach(text);
		else if (drawing.txBody && drawing.txBody.content)
			drawing.txBody.content.GetAllParagraphs({ All: true }, paragraphs);
	})(smartArt);
	t.ok("text", paragraphs.length > 0);
	paragraphs.forEach(function (paragraph) { paragraph.CheckRunContent(function (run) { run.Set_Lang_Val(1049); }); });
	t.eq("applied", eoEngine.setDocumentLanguage(1036), true);
	var other = 0;
	paragraphs.forEach(function (paragraph) {
		paragraph.CheckRunContent(function (run) {
			if (run.Get_CompiledPr(false).Lang.Val !== 1036)
				other++;
		});
	});
	t.eq("SmartArt's text French", other, 0);
});
t.done();
