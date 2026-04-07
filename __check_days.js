var fso = new ActiveXObject('Scripting.FileSystemObject');
var code = fso.OpenTextFile('days-data.js', 1).ReadAll();
code = code.replace(/const\s+/g, 'var ');
code = code.replace(/let\s+/g, 'var ');
eval(code);
var total = 0;
for (var i = 0; i < SECTIONS.length; i++) {
  var missing = [];
  for (var j = 0; j < SECTIONS[i].days.length; j++) {
    var n = SECTIONS[i].days[j];
    if (!DAYS[n]) missing.push(n); else total++;
  }
  WScript.Echo(SECTIONS[i].id + ': expected=' + SECTIONS[i].days.length + ' rendered=' + (SECTIONS[i].days.length - missing.length) + ' missing=' + (missing.length ? missing.join(',') : 'none'));
}
WScript.Echo('total=' + total);
