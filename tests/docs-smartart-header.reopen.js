// The file docs-smartart-header.js saved: changing SmartArt's text in the header needs the header
// and footer lock
t.run("document language in SmartArt in the header", function () {
	var logicDocument = editor.WordControl.m_oLogicDocument;
	var types = AscCommon.c_oAscLockTypes;
	var smartArt = logicDocument.GetAllDrawingObjects().map(function (drawing) { return drawing.GraphicObj; })
		.find(function (drawing) { return drawing instanceof AscFormat.SmartArt; });
	t.ok("SmartArt in the header", !!smartArt && smartArt.IsHdrFtr(false));
	var paragraphs = [];
	(function text(drawing) {
		if (drawing.spTree)
			drawing.spTree.forEach(text);
		else if (drawing.txBody && drawing.txBody.content)
			drawing.txBody.content.GetAllParagraphs({ All: true }, paragraphs);
	})(smartArt);
	t.ok("text", paragraphs.length > 0);
	paragraphs.forEach(function (paragraph) { paragraph.CheckRunContent(function (run) { run.Set_Lang_Val(1049); }); });
	function other(lcid) {
		var count = 0;
		paragraphs.forEach(function (paragraph) {
			paragraph.CheckRunContent(function (run) {
				if (run.Get_CompiledPr(false).Lang.Val !== lcid)
					count++;
			});
		});
		return count;
	}
	var lcid = eoEngine.getDocumentLanguage();
	logicDocument.HdrFtr.Lock.Set_Type(types.kLockTypeOther, false);
	try {
		t.eq("refused", eoEngine.setDocumentLanguage(lcid), false);
		t.eq("SmartArt's text unchanged", other(1049), 0);
	} finally {
		logicDocument.HdrFtr.Lock.Set_Type(types.kLockTypeNone, false);
	}
	t.eq("applied", eoEngine.setDocumentLanguage(lcid), true);
	t.eq("SmartArt's text changed", other(lcid), 0);
});
t.done();
