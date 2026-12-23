/* DOT71 isolated learning walkthrough. No call to production runtime, localStorage,
   sessionStorage, fetch, or real course state. All demo data and actions are ephemeral. */
(()=>{
'use strict';
const q=id=>document.getElementById(id);
const de=new URLSearchParams(location.search).get('lang')!=='en';
document.documentElement.lang=de?'de':'en';
const t=(a,b)=>de?a:b, e=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const steps=[
 {chapter:0,sel:'free',title:t('Freies Spielen','Free play'),copy:t('Hier kannst du jeden Fall unabhängig von einem Kurs bearbeiten. Wähle „Freies Spielen“.','Here you can work through any case independently. Choose Free play.'),kind:'click'},
 {chapter:0,sel:'area',title:t('Simulationsbereich auswählen','Choose a simulation area'),copy:t('MTB = Patientenversorgung, LAB = Labor und QM, RES = Forschung. Wähle MTB / Patientenversorgung.','MTB = patient care, LAB = laboratory and quality management, RES = research. Choose MTB / Patient care.'),kind:'select',value:'patient_care'},
 {chapter:0,sel:'difficulty',title:t('Schwierigkeit einstellen','Set difficulty'),copy:t('Beginner sind kurze Einstiegsfälle; Intermediate vertieft, Advanced fordert mehr Entscheidungen, Expert umfasst komplexe Verläufe. Wähle Beginner.','Beginner cases introduce the basics; Intermediate deepens them, Advanced adds decisions, Expert covers complex scenarios. Choose Beginner.'),kind:'select',value:'beginner'},
 {chapter:0,sel:'search',title:t('Einen Fall suchen','Search for a case'),copy:t('Die Freitextsuche findet unter anderem Entitäten, Marker und Fall-IDs. Tippe NSCLC ein.','Search by entity, marker or case ID. Type NSCLC.'),kind:'input',value:'nsclc'},
 {chapter:0,sel:'signatureWrap',title:t('Signature Cases filtern','Filter Signature Cases'),copy:t('Signature umfasst besonders ausgearbeitete Vorzeigefälle und alle Kursfälle. Aktiviere den Filter.','Signature includes curated showcase cases and all course cases. Turn the filter on.'),kind:'check',input:'signature'},
 {chapter:0,sel:'mode',title:t('Den Lernmodus wählen','Choose learning mode'),copy:t('Lernmodus: Hinweise und direktes Feedback. Training: weniger Hilfe. Assessment: Bewertung erst am Ende. Dozentenmodus: Musterlösungen. Wähle Lernmodus.','Learning: guidance and immediate feedback. Training: less help. Assessment: results at the end. Instructor: model answers. Choose Learning.'),kind:'select',value:'learning'},
 {chapter:0,sel:'demoCase',title:t('Einen Fall öffnen','Open a case'),copy:t('Alle Filter wirken zusammen. Der sichtbare Übungsfall ist zusätzlich als Beginner gekennzeichnet. Öffne den Fall.','Filters work together. The visible practice case is also labelled Beginner. Open it.'),kind:'click'},
 {chapter:1,sel:'assetOpen',title:t('Klinischen Kontext und Befunde lesen','Read the clinical context and evidence'),copy:t('Jeder Fall startet mit einer Situation. Klicke auf den Befund, um ihn groß anzusehen.','Each case begins with a situation. Click the report to enlarge it.'),kind:'click'},
 {chapter:1,sel:'assetClose',title:t('Befund schließen','Close the report'),copy:t('Du kannst Befunde jederzeit erneut ansehen. Schließe diese Übungsansicht.','You can revisit evidence at any time. Close this practice view.'),kind:'click'},
 {chapter:1,sel:'materialChoice',title:t('Material auswählen','Choose material'),copy:t('Die Materialentscheidung zählt. Für diesen Übungsfall ist A1 ausreichend, das Auftragsformular folgt danach. Wähle A1.','Material choice matters. In this practice case A1 is adequate. Choose A1.'),kind:'radio',value:'a1'},
 {chapter:1,sel:'orderOpen',title:t('Auftragsschein öffnen','Open the requisition'),copy:t('Der neue Anforderungsschein bündelt die Untersuchungen. Öffne ihn.','The new requisition groups available tests. Open it.'),kind:'click'},
 {chapter:1,sel:'lungWrap',title:t('Untersuchung ankreuzen','Select a test'),copy:t('Der klinische Auftrag verlangt ein Lungen-Panel. Kreuze es an; das kombinierte Panel umfasst DNA und RNA.','The clinical request asks for a lung panel. Select it; this combined panel covers DNA and RNA.'),kind:'check',input:'lung'},
 {chapter:1,sel:'orderRelease',title:t('Auftrag absenden','Submit the requisition'),copy:t('Angeklickt ist noch nicht angefordert. Klicke „Untersuchungen anfordern“.','Selecting a test is not the same as ordering it. Click Request tests.'),kind:'click'},
 {chapter:1,sel:'orderGate',title:t('Gate abschließen','Complete the gate'),copy:t('Bestätige die Entscheidung. Bereits angeforderte Untersuchungen werden ausgegraut. „Weiter“ wird erst danach aktiv.','Confirm the decision. Ordered tests are greyed out. Next only becomes active afterwards.'),kind:'click'},
 {chapter:1,sel:'nextResult',title:t('Zum Ergebnis weitergehen','Continue to the result'),copy:t('Jetzt ist „Weiter“ verfügbar. Öffne das Ergebnis.','Next is now available. Open the result.'),kind:'click'},
 {chapter:1,sel:'answerChoice',title:t('Befund interpretieren','Interpret the finding'),copy:t('Der Bericht nennt einen EGFR-Exon-19-Deletion-Nachweis. Wähle die Antwort, die genau diesem Befund entspricht. Es geht hier um Bedienung, nicht um Vorwissen.','The report shows an EGFR exon 19 deletion. Choose the answer matching the report. This teaches the interface, not prior medical knowledge.'),kind:'radio',value:'found'},
 {chapter:1,sel:'answerGate',title:t('Antwort bestätigen','Confirm the answer'),copy:t('Nach dem Gate erhältst du im Lernmodus Feedback. Klicke „Gate abschließen“.','Learning mode provides feedback after submitting. Click Complete gate.'),kind:'click'},
 {chapter:1,sel:'nextFinal',title:t('Fall abschließen','Finish the case'),copy:t('Das Feedback zeigt, was zutrifft. Gehe zum Abschluss.','Feedback explains the correct answer. Continue to completion.'),kind:'click'},
 {chapter:1,sel:'caseReport',title:t('Fallbericht ansehen','View the case report'),copy:t('Am Ende siehst du Score, Entscheidungen und Lernhinweise. Öffne den Fallbericht.','The end shows your score, decisions and learning feedback. Open the case report.'),kind:'click'},
 {chapter:1,sel:'casePrint',title:t('Fallbericht sichern','Save the case report'),copy:t('Im echten Bericht öffnet „Drucken / als PDF speichern“ den Browser-Druckdialog. Dort kann man PDF wählen. Probiere den Button hier gefahrlos aus.','In the real report, Print / Save as PDF opens the browser print dialog. Try the button here safely.'),kind:'click'},
 {chapter:1,sel:'caseReportClose',title:t('Zurück zum Simulator','Return to the simulator'),copy:t('Im Übungsbericht wird nichts heruntergeladen oder gespeichert. Schließe ihn.','Nothing is downloaded or saved in this practice report. Close it.'),kind:'click'},
 {chapter:2,sel:'courseMode',title:t('Zum Kursmodus wechseln','Switch to course mode'),copy:t('Im Kursmodus werden ausgewählte Fälle als Lernpfad nacheinander bearbeitet. Wähle Kursmodus.','Course mode organizes selected cases into a learning pathway. Choose Course mode.'),kind:'click'},
 {chapter:2,sel:'courseSelect',title:t('Einen Kurs auswählen','Select a course'),copy:t('Wähle MTB Basics. Expert Level ist bewusst für Fortgeschrittene vorgesehen.','Choose MTB Basics. Expert Level is intentionally for advanced learners.'),kind:'select',value:'mtb'},
 {chapter:2,sel:'courseStart',title:t('Kurs starten','Start the course'),copy:t('Mit „Kurs starten“ wird der erste offene Fall geladen.','Start course loads the first unfinished case.'),kind:'click'},
 {chapter:2,sel:'courseCase',title:t('Übungsfall im Kurs bearbeiten','Work on a course case'),copy:t('Der erste Kursfall ist geöffnet. Im echten Kurs würdest du ihn vollständig lösen. Hier darfst du den Abschluss zu Übungszwecken simulieren.','The first course case is open. In a real course you would complete it. Here you can simulate completion for practice.'),kind:'click'},
 {chapter:2,sel:'courseProgress',title:t('Kursfortschritt verstehen','Understand course progress'),copy:t('Abgeschlossene Kursfälle werden lokal in diesem Browserprofil gespeichert. Kein Kontosync; der Zwischenstand mitten im Fall wird nicht wiederhergestellt. Klicke „Verstanden“.','Completed course cases are saved locally in this browser profile. No account sync; unfinished in-case progress is not restored. Click Understood.'),kind:'click'},
 {chapter:2,sel:'courseNext',title:t('Nächsten Fall öffnen','Open the next case'),copy:t('Der abgeschlossene Fall wird markiert. „Nächster Fall“ öffnet den nächsten noch offenen Fall.','The finished case is marked. Next case opens the next unfinished case.'),kind:'click'},
 {chapter:2,sel:'courseReport',title:t('Kursbericht öffnen','Open the course report'),copy:t('Der Kursbericht fasst absolvierte Fälle, Ergebnisse und Fortschritt zusammen. Öffne ihn.','The course report summarizes completed cases, results and progress. Open it.'),kind:'click'},
 {chapter:2,sel:'coursePrint',title:t('Kursbericht sichern','Save the course report'),copy:t('Hier kannst du im echten Simulator wieder drucken oder als PDF speichern. Teste den Button.','Here you can print or save as PDF in the real simulator. Try the button.'),kind:'click'},
  {chapter:2,sel:'courseReportClose',title:t('Kursbericht schließen','Close the course report'),copy:t('Schließe den Bericht, um zur Kursübersicht und den separaten Exportfunktionen zurückzukehren.','Close the report to return to the course overview and separate export controls.'),kind:'click'},
 {chapter:2,sel:'courseExport',title:t('Kursdaten exportieren','Export course data'),copy:t('Der separate Datenexport speichert Kursdaten als JSON, der Kursbericht ist die lesbare Übersicht. Klicke „Kursdaten JSON“.','The separate data export saves course data as JSON; the report is the readable summary. Click Export.'),kind:'click'}
];
const chapters=[
 {start:0,end:6,title:t('1 · Orientierung','1 · Orientation'),desc:t('Fallbibliothek, Suche, Bereiche, Schwierigkeit und Lernmodus · ca. 3 min','Library, search, areas, difficulty and learning mode · approx. 3 min')},
 {start:7,end:20,title:t('2 · Erster Übungsfall','2 · First practice case'),desc:t('Material, Auftragsschein, Gates und Fallbericht · ca. 4–5 min','Material, requisition, gates and case report · approx. 4–5 min')},
 {start:21,end:30,title:t('3 · Kurse und Fortschritt','3 · Courses and progress'),desc:t('Kursstart, Fortschritt, Berichte und Export · ca. 2–3 min','Start a course, progress, reports and export · approx. 2–3 min')}
];
let step=-1,start=0,end=steps.length-1,complete=false,chapterRun=false,menu=true,raf=0;
const btn=(id,label,cls='')=>'<button type="button" class="btn '+cls+'" id="'+id+'">'+e(label)+'</button>';
const sel=(id,options,value)=>'<select class="case-select" id="'+id+'">'+options.map(([v,l])=>'<option value="'+e(v)+'"'+(v===value?' selected':'')+'>'+e(l)+'</option>').join('')+'</select>';
const field=(label,id,content)=>'<div class="field"><label for="'+id+'">'+e(label)+'</label>'+content+'</div>';
const labels={
 free:t('Freies Spielen','Free play'),course:t('Kursmodus','Course mode'), area:t('Bereich','Area'),diff:t('Schwierigkeit','Difficulty'),search:t('Freitextsuche','Search'),mode:t('Modus','Mode'),
 report:t('Fallbericht','Case report'),courseReport:t('Kursbericht','Course report'),next:t('Weiter','Next'),gate:t('Gate abschließen','Complete gate'),
 lung:t('Lungen-Panel','Lung panel'),start:t('Kurs starten','Start course'),close:t('Schließen','Close'),practice:t('Übungsfall · NSCLC','Practice case · NSCLC')
};
const options={area:[['all',t('Alle Bereiche','All areas')],['patient_care',t('MTB / Patientenversorgung','MTB / Patient care')],['lab_qm',t('LAB / Labor und QM','LAB / Laboratory and QM')],['research',t('RES / Forschung','RES / Research')]],
 difficulty:[['all',t('Alle','All')],['beginner','Beginner'],['intermediate','Intermediate'],['advanced','Advanced'],['expert','Expert']],
 mode:[['learning',t('Lernmodus','Learning')],['training',t('Trainingsmodus','Training')],['assessment','Assessment Mode'],['instructor',t('Dozentenmodus','Instructor')]],
 course:[['choose',t('Kurs auswählen','Choose course')],['mtb','MTB Basics'],['qm','QM Basics'],['res','RES Basics'],['method',t('Methodik-Fallen','Molecular Methods Pitfalls')],['advanced','Advanced Integrated'],['expert',t('Expert Level – Realitätsnahe komplexe Fälle','Expert Level – Realistic complex cases')]]};
function box(title,inner){return '<section class="panel box"><h2>'+e(title)+'</h2>'+inner+'</section>'}
function sidebar(course=false){
 const relevant=step>=7&&step<=20; const filt=step>=3||relevant;
 const areaVal=step>=2?'patient_care':'all',diffVal=step>=3?'beginner':'all';
 const demo='<button type="button" class="mini-case tut-case" id="demoCase"><b>'+e(labels.practice)+'</b><small>'+e(t('Lungenadenokarzinom · 5–8 min (Demo)','Lung adenocarcinoma · 5–8 min (demo)'))+'</small><span class="badge mode-patient_care">MTB</span> <span class="badge">Beginner</span> <span class="badge">Signature</span></button>';
 const other=(title,badge)=>'<div class="mini-case"><b>'+e(title)+'</b><small class="muted"> · '+e(badge)+'</small></div>';
 let list=demo+(step<4?other(t('MSI im kolorektalen Karzinom','MSI in colorectal cancer'),'MTB'):'')+(step<2?other(t('Fehler im PCR-Lauf','PCR run failure'),'LAB'):'');
 if(step===4)list+=other(t('NSCLC – Probenqualität','NSCLC sample quality'),'Beginner');
 const filters=field(labels.search,'search','<input class="input" type="search" id="search" value="'+(step>=4?'NSCLC':'')+'" placeholder="NSCLC, BRCA, MSI …">')+
 field(labels.area,'area',sel('area',options.area,areaVal))+
 field(labels.diff,'difficulty',sel('difficulty',options.difficulty,diffVal))+
 '<label class="tut-signature" id="signatureWrap"><input type="checkbox" id="signature" '+(step>=5?'checked':'')+'>'+e(t('Nur Signature Cases','Signature Cases only'))+'<span class="badge">Signature</span></label>'+
 '<div class="countline">'+e(t('Übungsansicht der Fallbibliothek','Practice library view'))+'</div><div class="case-list">'+list+'</div>';
 const coursePanel='<div class="course-toggle">'+btn('free',labels.free,course?'':'primary')+btn('courseMode',labels.course,course?'primary':'')+'</div>'+
 (course?'<div style="margin-top:10px">'+field(t('Kurs auswählen','Choose course'),'courseSelect',sel('courseSelect',options.course,step>=23?'mtb':'choose'))+'<div class="course-actions">'+btn('courseStart',labels.start,'primary')+btn('courseReportSide',labels.courseReport)+btn('courseExportSide',t('Export','Export'))+'</div></div>':'');
 return '<aside class="sidebar"><div class="brand"><img src="assets/logos/logo_patho.png" alt=""><div><h1>MolPath Simulator</h1><small>'+e(t('Isolierte Übungsansicht','Isolated practice view'))+'</small></div></div>'+
 box(labels.course,coursePanel)+box(t('Fallbibliothek','Case library'),filters)+box(t('Lernumgebung','Learning environment'),field(labels.mode,'mode',sel('mode',options.mode,step>=6||relevant||course?'learning':'training'))+
 '<p class="small muted">'+e(t('Hilfen und Feedback abhängig vom gewählten Modus.','Guidance and feedback depend on selected mode.'))+'</p>')+'</aside>';
}
function paper(){return '<div class="visual-paper"><div class="tut-row"><b>'+e(t('Pathologie · Synthetischer Befund','Pathology · Synthetic report'))+'</b><span class="badge">SIM-TUT-01</span></div><hr><h3>'+e(t('Diagnostische Lungenbiopsie','Diagnostic lung biopsy'))+'</h3><table class="table"><tr><th>'+e(t('Diagnose','Diagnosis'))+'</th><td>'+e(t('Adenokarzinom der Lunge, vor Systemtherapie','Lung adenocarcinoma, pretreatment'))+'</td></tr><tr><th>FFPE A1</th><td>'+e(t('40 % vitale Tumorzellen im markierten Areal','40% viable tumor cells in marked area'))+'</td></tr><tr><th>FFPE A2</th><td>'+e(t('Kein ausreichender Tumoranteil','Insufficient tumor content'))+'</td></tr><tr><th>'+e(t('Anforderung','Request'))+'</th><td>'+e(t('NGS Lungen-Panel zur Therapieplanung','NGS lung panel for treatment planning'))+'</td></tr></table><p class="small muted">'+e(t('Rein fiktive Übungsdaten','Entirely fictional practice data'))+'</p></div>'}
function top(stage,done=false){
 const title=stage===0?t('Wähle einen Fall aus','Select a case'):labels.practice;
 return '<section class="hero"><div class="panel"><span class="badge mode-patient_care">MTB</span> <span class="badge">Beginner</span> <span class="badge">Signature</span><h2>'+e(title)+'</h2><p>'+e(t('Entscheiden, lernen, nachvollziehen.','Decide, learn, understand.'))+'</p></div><div class="panel"><div class="kpi"><div class="item"><small>Score</small><br><b>'+(done?'100 %':'—')+'</b></div><div class="item"><small>'+e(t('Material','Material'))+'</small><br><b>FFPE</b></div><div class="item"><small>'+e(t('Modus','Mode'))+'</small><br><b>'+e(t('Lernen','Learning'))+'</b></div><div class="item"><small>'+e(t('Dauer','Duration'))+'</small><br><b>5–8 min</b></div></div></div></section>'+
 '<div class="steps">'+[t('Kontext','Context'),t('Material','Material'),t('Auftrag','Order'),t('Ergebnis','Result'),t('Abschluss','Debrief')].map((x,i)=>'<div class="step '+(i===stage?'active':i<stage?'done':'')+'"><div class="n">'+(i+1)+'</div><div class="t">'+e(x)+'</div></div>').join('')+'</div>'
}
function order(){
 const checked=step>=12, released=step>=13, submitted=step>=14;
 return '<div class="tut-order"><div class="tut-order-head"><div class="small muted">MOLPATH · '+e(t('MOLEKULARPATHOLOGIE','MOLECULAR PATHOLOGY'))+'</div><h3>'+e(t('Untersuchungsanforderung','Test requisition'))+'</h3><small>'+e(t('Probe','Sample'))+': SIM-TUT-01 A1</small></div>'+
 '<section class="tut-order-sec"><h4>1. '+e(t('Histologie, IHC und FISH','Histology, IHC and FISH'))+'</h4><div class="checks"><label class="check"><input type="checkbox" disabled>HE / '+e(t('Tumorareal','Tumor area'))+'</label><label class="check"><input type="checkbox" disabled>PD-L1 (IHC)</label></div></section>'+
 '<section class="tut-order-sec"><h4>2. NGS · DNA / RNA</h4><div class="checks"><label class="check" id="lungWrap"><input id="lung" type="checkbox" '+(checked?'checked ':'')+(released?'disabled':'')+'><span>'+e(labels.lung)+'<small>DNA + RNA</small></span></label><label class="check"><input type="checkbox" disabled>Multigen (PAN)</label><label class="check"><input type="checkbox" disabled>Multigen (CCP)</label><label class="check"><input type="checkbox" disabled>HRR-Panel</label></div></section>'+
 '<section class="tut-order-sec"><h4>3. PCR</h4><div class="checks"><label class="check"><input type="checkbox" disabled>EGFR</label><label class="check"><input type="checkbox" disabled>KRAS</label></div></section>'+
 '<div class="tut-row"><span><b>'+e(released?t('Bereits angefordert','Already requested'):t('Neu ausgewählt','Newly selected'))+':</b> '+(checked?e(labels.lung):'—')+'</span>'+
 '<button class="btn primary" id="orderRelease" '+(!checked||released?'disabled':'')+'>'+e(t('Untersuchungen anfordern','Request tests'))+'</button></div><div class="gate-actions"><button class="btn '+(submitted?'secondary':'primary')+'" id="orderGate" '+(!released||submitted?'disabled':'')+'>'+e(labels.gate)+'</button><button class="btn primary" id="nextResult" '+(!submitted?'disabled':'')+'>'+e(labels.next)+'</button></div></div>'
}
function report(kind){
 const isCourse=kind==='course',printed=isCourse?step>=29:step>=20;
 return '<main class="tut-report panel section"><div class="tut-row"><span class="badge">MOLPATH · '+e(t('DEMO','DEMO'))+'</span><span class="muted small">'+e(t('Synthetische Übungsdaten','Synthetic practice data'))+'</span></div><h2>'+e(isCourse?labels.courseReport+': MTB Basics':labels.report+': '+labels.practice)+'</h2>'+
 (isCourse?'<div class="okbox">'+e(t('1 von 5 Fällen abgeschlossen · Beispielstand','1 of 5 cases completed · example progress'))+'</div><div class="course-meter"><div style="width:20%"></div></div><table class="table"><tr><th>NSCLC</th><td>100 % · '+e(t('abgeschlossen','completed'))+'</td></tr><tr><th>CRC</th><td>'+e(t('offen','open'))+'</td></tr></table>':'<div class="okbox">100 % · '+e(t('Übungsfall abgeschlossen','Practice case completed'))+'</div><table class="table"><tr><th>'+e(labels.lung)+'</th><td>'+e(t('gewählt und angefordert','selected and requested'))+'</td></tr><tr><th>EGFR</th><td>'+e(t('Exon-19-Deletion nachgewiesen','Exon 19 deletion detected'))+'</td></tr><tr><th>Gate</th><td>'+e(t('Befund richtig zugeordnet','Finding correctly identified'))+'</td></tr></table>')+
 '<p class="small muted">'+e(t('Im Simulator werden hier auch Entscheidungen und Lernhinweise dargestellt.','The real simulator also displays decisions and learning feedback here.'))+'</p>'+
 '<div class="gate-actions">'+btn(isCourse?'coursePrint':'casePrint',t('Drucken / als PDF speichern','Print / Save as PDF'),'primary')+(isCourse?btn('courseReportClose',labels.close):btn('caseReportClose',labels.close))+'</div>'+
 (printed?'<div class="okbox">'+e(t('Übung: Im echten Simulator öffnet sich der Druckdialog. Du kannst dort „Als PDF speichern“ auswählen. Hier wird keine Datei erzeugt.','Practice: the real simulator opens the print dialog; select Save as PDF there. No file is created here.'))+'</div>':'')+'</main>';
}
function simulation(){
 let main='',st=0;
 if(step===8){main=paper()+'<div class="gate-actions">'+btn('assetClose',labels.close,'primary')+'</div>'}
 else if(step<8){main='<div class="section-title"><h3>'+e(t('Fallkontext','Case context'))+'</h3></div><p>'+e(t('Ein fiktiver Patient mit vorbekanntem Lungenadenokarzinom. Die Onkologie fordert ein Lungen-Panel zur Therapieplanung an.','A fictional patient with known lung adenocarcinoma. Oncology requests a lung panel for treatment planning.'))+'</p><button id="assetOpen" class="btn secondary" type="button">'+e(t('▣  Histologischen Vorbefund öffnen','▣ Open histology report'))+'</button><p class="muted small">'+e(t('Befunde können während des Falles vergrößert werden.','Evidence can be enlarged during the case.'))+'</p>'}
 else if(step<=10){st=1;main='<h3>'+e(t('Materialbewertung','Material assessment'))+'</h3><p>'+e(t('Welche Probe ist geeignet? Der Vorbefund nennt den Tumoranteil.','Which sample is suitable? The prior report states tumor content.'))+'</p><div id="materialChoice"><label class="gate-option"><input type="radio" name="mat" value="a1" '+(step>9?'checked disabled':'')+'><span>A1 · '+e(t('40 % vitale Tumorzellen','40% viable tumor cells'))+'</span></label><label class="gate-option"><input type="radio" name="mat" value="a2" '+(step>9?'disabled':'')+'><span>A2 · '+e(t('unzureichend','insufficient'))+'</span></label></div>'+btn('orderOpen',t('Untersuchungsanforderung öffnen','Open requisition'),'primary')}
 else if(step<=14){st=2;main=order()}
 else if(step<=17){st=3;main='<div class="result"><h4>'+e(t('NGS-Befund · Lungen-Panel','NGS report · Lung panel'))+'</h4><span class="badge">QC PASS</span><p><b>EGFR</b> · '+e(t('Exon-19-Deletion nachgewiesen','Exon 19 deletion detected'))+'</p><small class="muted">'+e(t('Synthetischer, vereinfachter Übungsbefund','Synthetic simplified practice report'))+'</small></div><div class="gate-question"><h4>'+e(t('Welche Aussage entspricht dem Befund?','Which statement matches the report?'))+'</h4><div id="answerChoice"><label class="gate-option '+(step>=17?'correct':'')+'"><input type="radio" name="ans" value="found" '+(step>=16?'checked disabled':'')+'><span>'+e(t('EGFR-Exon-19-Deletion nachgewiesen.','EGFR exon 19 deletion detected.'))+'</span></label><label class="gate-option"><input type="radio" name="ans" value="negative" '+(step>=16?'disabled':'')+'><span>'+e(t('Kein EGFR-Befund.','No EGFR finding.'))+'</span></label></div>'+(step>=17?'<div class="okbox">'+e(t('Richtig: Der Befund weist eine Deletion nach.','Correct: the report identifies a deletion.'))+'</div>':'')+'</div><div class="gate-actions"><button class="btn primary" id="answerGate" '+(step!==16?'disabled':'')+'>'+e(labels.gate)+'</button><button class="btn primary" id="nextFinal" '+(step!==17?'disabled':'')+'>'+e(labels.next)+'</button></div>'}
 else{st=4;main='<h3>'+e(t('Fallabschluss / Debrief','Case completion / debrief'))+'</h3><div class="okbox">'+e(t('Alle Übungsentscheidungen abgeschlossen.','All practice decisions completed.'))+'</div><p>'+e(t('Im echten Fall sind hier die Bewertung, die Entscheidungen und der didaktische Befund verfügbar.','The real case shows assessment, decisions and the teaching report here.'))+'</p>'+btn('caseReport',labels.report,'primary')}
 if(step===19||step===20)main=report('case');
 return '<div class="app '+(step<7?'focusside':'focusmain')+'">'+sidebar(false)+'<div class="main">'+top(st,step>=18)+'<div class="layout"><section class="panel section">'+main+'</section><aside class="panel score-card"><h3>'+e(t('Didaktischer Score','Learning score'))+'</h3><div class="score-ring" style="background:conic-gradient(#0f766e '+(step>=18?'360':'0')+'deg,#e9eef5 0deg)"><span>'+(step>=18?'100%':'—')+'</span></div><p class="small muted">'+e(t('Demo: keine echte Wertung','Demo: no real score'))+'</p>'+btn('sideReport',labels.report)+'</aside></div></div></div>';
}
function course(){
 const completed=step>=25;
 let dashboard='<section class="panel section"><div class="tut-row"><h3>MTB Basics</h3><span class="badge">Intermediate</span></div><p class="muted">'+e(t('Grundlagen der molekularpathologischen Tumorboard-Entscheidung','Fundamentals of molecular tumor board decisions'))+'</p><div class="course-meter"><div style="width:'+(completed?'20':'0')+'%"></div></div><p class="small">'+(completed?'1':'0')+' / 5 '+e(t('abgeschlossen','completed'))+'</p>'+
 ['NSCLC','CRC','Ovar','Immunonkologie','NGS'].map((name,i)=>'<div class="course-row '+(completed&&i===0?'done':'')+'"><div><b>'+e(name)+'</b><div class="small muted">'+e(completed&&i===0?t('Abgeschlossen · 100 %','Completed · 100%'):t('Offen','Open'))+'</div></div>'+(i===0&&step===24?btn('courseCase',t('Übungsabschluss simulieren','Simulate practice completion'),'primary'):i===1&&step===26?btn('courseNext',t('Nächster Fall','Next case'),'primary'):'<span class="badge">'+(completed&&i===0?'✓':(i+1))+'</span>')+'</div>').join('')+
 (step===25?'<div class="okbox">'+e(t('Fortschritt im echten Simulator: abgeschlossene Fälle, lokal im Browser. Das hier ist nur ein Beispielstand.','Real progress: completed cases, saved in the browser. This is only an example.'))+'<div class="gate-actions">'+btn('courseProgress',t('Verstanden','Understood'),'primary')+'</div></div>':'')+
 (step>=27?'<div class="gate-actions">'+btn('courseReport',labels.courseReport,'primary')+btn('courseExport',t('Kursdaten JSON','Course data JSON'))+'</div>':'')+'</section>';
 if(step===28||step===29)dashboard=report('course');
 if(step<24)dashboard='<section class="panel section"><h3>'+e(t('Lernpfad wählen','Choose your learning path'))+'</h3><p>'+e(t('Kurse gruppieren Fälle nach Lernziel. Wähle im linken Menü einen Kurs.','Courses group cases by learning objective. Choose one in the left menu.'))+'</p></section>';
 return '<div class="app '+(step<24?'focusside':'focusmain')+'">'+sidebar(step>=22)+'<div class="main">'+dashboard+'</div></div>';
}
function home(){
 return '<section class="tut-chapters panel"><span class="badge" style="background:#e2f5f2;color:#0f766e">'+e(t('ÜBUNGSUMGEBUNG · KEIN ECHTER SPIELSTAND','PRACTICE ENVIRONMENT · NO REAL PROGRESS'))+'</span><h1>'+e(t('Geführtes Tutorial','Guided tutorial'))+'</h1><p>'+e(t('Entdecke den Simulator durch echte Klicks in einer sicheren Übungsansicht. Du kannst jederzeit beenden, zurückgehen oder direkt zu einem Abschnitt wechseln.','Discover the simulator by clicking through a safe practice view. Exit, go back or jump to a section at any time.'))+'</p><div class="chapter-grid">'+chapters.map((c,i)=>'<button type="button" class="chapter" data-chapter="'+i+'"><strong>'+e(c.title)+'</strong><span>'+e(c.desc)+'</span></button>').join('')+'</div><div class="gate-actions">'+btn('startAll',t('Tutorial komplett starten','Start full tutorial'),'primary')+btn('homeExit',t('Zum Home Screen','Back to Home'))+'</div></section>'
}
function finish(){
 return '<section id="finish" class="panel tut-chapters"><span class="badge" style="background:#e2f5f2;color:#0f766e">✓ '+e(t('GESCHAFFT','DONE'))+'</span><h1>'+e(chapterRun?t('Abschnitt abgeschlossen!','Section completed!'):t('Willkommen im Simulator!','Welcome to the simulator!'))+'</h1><p>'+e(chapterRun?t('Du kannst den nächsten Abschnitt auswählen oder direkt zurückkehren.','Choose another section or return to Home.'):t('Du kennst die Fallbibliothek, das Bearbeiten eines Falls und den Kursmodus. Es wurde kein echter Kursfortschritt verändert.','You know the library, case workflow and course mode. No real course progress was changed.'))+'</p><div class="gate-actions">'+btn('realStart',t('Zur echten Fallbibliothek','Go to the real case library'),'primary')+btn('homeExit',t('Zum Home Screen','Back to Home'))+btn('backMenu',t('Abschnitte wiederholen','Repeat sections'))+'</div></section>'
}
function updateBar(){
 q('sandbox-label').textContent=t('Sichere Übungsumgebung','Safe practice environment');q('prev').textContent=t('← Zurück','← Back');q('chapters').textContent=t('Abschnitte','Sections');q('exit').textContent=t('Tutorial beenden','Exit tutorial');
 q('prev').disabled=menu||complete||step<=start;
 q('progress').innerHTML=menu||complete?'':('<small>'+e(chapters[steps[step].chapter].title)+' · '+(step-start+1)+'/'+(end-start+1)+'</small><div class="meter"><div style="width:'+((step-start+1)/(end-start+1)*100)+'%"></div></div>');
}
let target=null;
function hideSpot(){q('spot').classList.remove('on');q('tip').classList.remove('on');target=null}
function measure(){
 if(!target||!target.isConnected)return;
 const r=target.getBoundingClientRect(),vw=innerWidth,vh=innerHeight;
 const top=Math.max(0,r.top-5),left=Math.max(0,r.left-5),right=Math.min(vw,r.right+5),bottom=Math.min(vh,r.bottom+5);
 const spot=q('spot'),tip=q('tip');Object.assign(spot.style,{top:top+'px',left:left+'px',width:Math.max(0,right-left)+'px',height:Math.max(0,bottom-top)+'px'});
 const w=tip.offsetWidth,h=tip.offsetHeight,gap=15,minY=q('exit').getBoundingClientRect().bottom+10;
 let x,y;
 if(right+w+gap<vw-9){x=right+gap;y=Math.max(minY,Math.min(top,vh-h-10))}
 else if(left-w-gap>9){x=left-w-gap;y=Math.max(minY,Math.min(top,vh-h-10))}
 else if(bottom+h+gap<vh-8){x=Math.max(10,Math.min(left,vw-w-10));y=bottom+gap}
 else if(top-h-gap>minY){x=Math.max(10,Math.min(left,vw-w-10));y=top-h-gap}
 else{x=Math.max(10,Math.min((vw-w)/2,vw-w-10));y=Math.max(minY,vh-h-10)}
 Object.assign(tip.style,{left:x+'px',top:y+'px'});
}
function schedule(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;measure()})}
function spotlight(){
 hideSpot();let s=steps[step];target=q(s.sel);if(!target)return;
 const tip=q('tip');tip.innerHTML='<div class="tip-kicker">'+e(chapters[s.chapter].title)+'</div><h3>'+e(s.title)+'</h3><p>'+e(s.copy)+'</p><div class="hint">'+e(t('→ Deine Aktion','→ Your action'))+'</div><span class="tip-fail" id="tipFail"></span>';
 target.setAttribute('aria-describedby','tip');target.scrollIntoView({block:innerWidth<=850?'start':'center',inline:'nearest',behavior:'instant'});
 q('spot').classList.add('on');tip.classList.add('on');measure();setTimeout(schedule,50);
 // Keyboard focus follows the current interactive element; avoid arbitrary scrolling.
 const foc=target.matches('input,button,select')?target:target.querySelector('input,button,select');if(foc)foc.focus({preventScroll:true});
}
function render(){
 hideSpot();updateBar();q('stage').innerHTML=menu?home():complete?finish():steps[step].chapter===2?course():simulation();if(!menu&&!complete)spotlight();else window.scrollTo(0,0);
}
function launch(i=null){
 chapterRun=i!==null;start=chapterRun?chapters[i].start:0;end=chapterRun?chapters[i].end:steps.length-1;step=start;menu=false;complete=false;render();
}
function advance(){if(step>=end){complete=true;render();return}step++;render()}
function previous(){if(!menu&&!complete&&step>start){step--;render()}}
function showMenu(){menu=true;complete=false;step=-1;render()}
function exit(action='home'){
 hideSpot();if(window.parent!==window){window.parent.postMessage({type:'molpath-tutorial-dot71-close',action},'*');return}
 if(action==='simulator')location.href='index.html';else location.href='index.html';
}
function fail(){if(q('tipFail'))q('tipFail').textContent=t('Versuche es noch einmal. Folge dem Hinweis oben.','Try again. Follow the hint above.');measure()}
q('prev').addEventListener('click',previous);q('chapters').addEventListener('click',showMenu);q('exit').addEventListener('click',()=>exit());
document.addEventListener('click',ev=>{
 const el=ev.target.closest('button,input,select,label,[data-chapter]');if(!el)return;
 if(el.closest('.tutbar'))return;
 if(menu||complete){if(el.id==='startAll')launch();else if(el.dataset.chapter!==undefined)launch(Number(el.dataset.chapter));else if(el.id==='homeExit')exit();else if(el.id==='realStart')exit('simulator');else if(el.id==='backMenu')showMenu();return}
 if(!target||!target.contains(el)&&target!==el){ev.preventDefault();ev.stopImmediatePropagation();fail();return}
 if(steps[step].kind==='click'){ev.preventDefault();advance()}
},true);
document.addEventListener('change',ev=>{
 if(menu||complete||!target)return;const s=steps[step];if(!target.contains(ev.target)&&target!==ev.target)return;
 if(s.kind==='select'||s.kind==='radio'){if(ev.target.value===s.value)advance();else fail()}
 else if(s.kind==='check'){if(ev.target.id===s.input&&ev.target.checked)advance();else fail()}
});
document.addEventListener('input',ev=>{if(!menu&&!complete&&steps[step].kind==='input'&&ev.target===target&&ev.target.value.trim().toLowerCase()===steps[step].value)advance()});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'){ev.preventDefault();exit();return}
 // Keep keyboard navigation available while preventing activation of unrelated controls.
 if(ev.key==='Tab'&&!menu&&!complete){const controls=[...document.querySelectorAll('.tutbar button:not(:disabled)'),...(target?.matches('input,button,select')?[target]:[...target?.querySelectorAll('input:not(:disabled),button:not(:disabled),select:not(:disabled)')||[]])];const i=controls.indexOf(document.activeElement);const next=controls[(i+(ev.shiftKey?-1:1)+controls.length)%controls.length];ev.preventDefault();next?.focus()}
});
window.addEventListener('resize',schedule);document.addEventListener('scroll',schedule,true);
render();
})();
