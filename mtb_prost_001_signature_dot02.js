/* A6.16 dot02. Case-local teaching workflow, no taxonomy or startup changes. */
(()=>{'use strict';
const ID='MTB_PROST_001_v1_3', DIR='assets/mtb_prost_001/';
const accession='MP-26-0148', block='P148-B1', cdna='NM_000059.3:c.2808_2811del', protein='p.(Ala938Profs*21)';
const phrase=(de,en)=>lang()==='en'?en:de;
function chosenLocale(){return window.MolPathI18n?.currentLang?.()||document.documentElement.lang||'de'}
function lang(){return chosenLocale()==='de'?'de':'en'}
function applies(){return activeCase?.id===ID}
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const T=(de,en)=>E(phrase(de,en));
const go=(step,de,en)=>'<button type="button" class="btn primary" onclick="gotoStep(\''+step+'\')">'+T(de,en)+'</button>';
const act=(method,de,en,disabled=false)=>'<button type="button" class="btn '+(method==='finalize'?'ok':'primary')+'" onclick="MolPathProstDossier.'+method+'()" '+(disabled?'disabled':'')+'>'+T(de,en)+'</button>';
const cells=(pairs)=>'<dl class="pr-dl">'+pairs.map(([label,value])=>'<div><dt>'+E(label)+'</dt><dd>'+E(value)+'</dd></div>').join('')+'</dl>';
const table=(heads,rows)=>'<div class="pr-table-wrap"><table class="pr-table"><thead><tr>'+heads.map(h=>'<th scope="col">'+E(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((v,i)=>i===0?'<th scope="row">'+E(v)+'</th>':'<td>'+E(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const text=(de,en)=>'<p>'+T(de,en)+'</p>';
function card(key,system,de,en,body,classes=''){
 return '<article class="pr-asset '+classes+'" data-pr-asset="'+key+'"><header><div><span class="pr-system">'+E(system)+'</span><h4>'+T(de,en)+'</h4></div><code>'+accession+'</code></header><div class="pr-asset-body">'+body+'</div><footer>'+T('Synthetische Lehrakte · keine realen Patientendaten','Synthetic teaching record · no real patient data')+'</footer></article>';
}
function page(de,en,body,buttons=''){
 return '<section class="panel section pr-page" data-i18n-skip lang="'+lang()+'"><div class="pr-page-head"><div><span class="pr-kicker">MTB · '+accession+'</span><h3>'+T(de,en)+'</h3></div><div class="pr-actions">'+buttons+'</div></div>'+(!['de','en'].includes(chosenLocale())?'<p class="pr-kicker">Case dossier shown in English</p>':'')+body+'</section>';
}
const subject=()=>phrase('Fall P148 · 69 J., m','Case P148 · 69 y, male');
const matter=()=>phrase('Stanzbiopsie Leber, Segment VI · FFPE · '+block,'Liver core biopsy, segment VI · FFPE · '+block);
const untested=()=>phrase('Nicht untersucht','Not tested');
const noBrca=()=>phrase('Kein HRR-/BRCA-Befund verfügbar.','No HRR/BRCA result available.');
function referral(){return card('referral',phrase('Uro-Onkologie · Anforderung','Urologic oncology · referral'),'Molekularpathologie','Molecular pathology',
 cells([
 [phrase('Patient','Patient'),subject()],
 [phrase('Einsender','Referrer'),phrase('Uro-Onkologie / Ambulanz','Urologic oncology / outpatient clinic')],
 [phrase('Material','Specimen'),matter()],
 [phrase('Klinische Angaben','Clinical notes'),phrase('mCRPC, Progress unter ADT + ARPI.','mCRPC, progression on ADT plus ARPI.')],
 [phrase('Untersuchung','Request'),phrase('Molekulare Untersuchung zur Therapieplanung. BRCA?','Molecular testing for treatment planning. BRCA?')],
 [phrase('Familienanamnese','Family history'),phrase('Bislang als unauffällig dokumentiert.','Previously documented as unremarkable.')]
 ]),'pr-paper');}
function ct(){return card('ct',phrase('Radiologie · Verlaufsbefund','Radiology · interval report'),'CT Thorax / Abdomen / Becken','CT chest / abdomen / pelvis',
 cells([
 [phrase('Vergleich','Comparison'),phrase('Voruntersuchung vor 12 Wochen.','Prior exam 12 weeks earlier.')],
 [phrase('Leber','Liver'),phrase('Neue Läsion in Segment VI, 21 mm. Im Verlauf gezielt biopsiert.','New segment VI lesion, 21 mm. Subsequently targeted for biopsy.')],
 [phrase('Andere Manifestationen','Other sites'),phrase('Ossäre und nodale Metastasen vorbekannt.','Known osseous and nodal metastases.')],
 [phrase('Beurteilung','Impression'),phrase('Radiologischer Progress mit neuer Lebermanifestation.','Radiologic progression with new liver involvement.')]
 ]));}
function micro(src,alt,labels){
 return '<figure class="pr-slide"><a href="'+DIR+src+'" target="_blank" rel="noopener"><img src="'+DIR+src+'" alt="'+E(alt)+'" width="1536" height="1024"></a><figcaption>'+
 labels.map(x=>'<span>'+E(x)+'</span>').join('')+'</figcaption><small>'+T('Panelreihenfolge: oben links, oben rechts, unten links, unten rechts. KI-Illustration, kein diagnostisches Präparat.','Panel order: top left, top right, bottom left, bottom right. AI illustration, not a diagnostic slide.')+'</small></figure>';
}
function morph(){return card('morph',phrase('Digitale Pathologie · Vorbefund','Digital pathology · prior findings'),'Leberbiopsie · Morphologie und Material','Liver biopsy · morphology and material',
 micro('morph.png',phrase('Synthetische H&E- und IHC-Präparate','Synthetic H&E and IHC slides'),['H&E · '+phrase('Übersicht','overview'),'H&E · '+phrase('Detail','detail'),'NKX3.1','PSA'])+cells([
 [phrase('Block','Block'),matter()],
 [phrase('Vorbefund','Prior pathology'),phrase('Metastase des bekannten Prostata-Adenokarzinoms. NKX3.1/PSA stützen die Zuordnung.','Metastasis from the known prostate adenocarcinoma. NKX3.1/PSA support the origin.')],
 [phrase('Tumorzellanteil','Tumor cell content'),phrase('Ca. 55 % im markierten Areal.','Approx. 55% in the selected area.')],
 [phrase('Schnittreserve','Section reserve'),phrase('12 Schnitte; DNA-Qualität im Lehrfall ausreichend.','12 sections; DNA quality adequate in this teaching case.')]
 ]));}
function viewer(){
 const tracks=Array.from({length:10},(_,i)=>'<div class="pr-read '+(i%5<3?'pr-del':'')+'"><i></i><b></b><i></i></div>').join('');
 const schematic='<div class="pr-track"><div class="pr-track-head"><span>5′</span><strong>Δ4 bp</strong><span>3′</span></div>'+tracks+'<small>'+
  T('Schematische Read-Ansicht zur Deletion, keine Rohsequenz.','Schematic view of the deletion reads, not raw sequence data.')+'</small></div>';
 const readbar='<div class="pr-vaf" role="img" aria-label="'+T('Variantenallelfraktion 58 Prozent','Variant allele fraction 58 percent')+'"><div></div><span>58 %</span></div>';
 return card('viewer','DNA-NGS · Variant Review','Tumor-only · Variantenansicht','Tumor-only · variant review',
 '<div class="pr-toolbar"><code>'+block+'</code><span>BRCA2</span><span>SNV / Indel</span><span>QC PASS</span></div>'+
 table([phrase('Gen / Transkript','Gene / transcript'),phrase('Veränderung','Alteration'),'VAF',phrase('Klassifikation','Classification')],[['BRCA2 · '+cdna,protein,'58 %',phrase('Pathogen','Pathogenic')]])+schematic+readbar+
 cells([[phrase('Read-Support (simuliert)','Read support (simulated)'),phrase('580 / 1.000 verwertbare Reads am Lokus','580 / 1,000 usable reads at the locus')],[phrase('Allelspezifische Auswertung','Allele-specific review'),phrase('Hinweis auf Verlust des zweiten Allels.','Evidence suggestive of loss of the second allele.')],[phrase('Probenpaar','Matched samples'),phrase('Nur Tumor-DNA; keine Normalprobe.','Tumor DNA only; no matched normal specimen.')]]),'pr-console');
}
function mmr(){return card('mmr',phrase('Digitale IHC · MMR','Digital IHC · MMR'),'MMR-Proteine','MMR proteins',
 micro('mmr.png',phrase('Synthetische MMR-Immunhistochemie','Synthetic MMR immunohistochemistry'),['MLH1','PMS2','MSH2','MSH6'])+
 cells([[phrase('Interne Kontrolle','Internal control'),phrase('Vorhanden / auswertbar.','Present / evaluable.')],[phrase('Tumorzellkerne','Tumor cell nuclei'),phrase('Nukleäre Expression aller vier Proteine erhalten (pMMR).','Nuclear expression retained for all four proteins (pMMR).')]]));}
function msi(){return card('msi','MSI · Analysis Console','Mikrosatellitenstatus','Microsatellite status',
 '<div class="pr-toolbar"><code>'+block+'</code><span>MSI</span><span>QC PASS</span></div>'+
 table([phrase('Markerlokus (Lehrdaten)','Marker locus (training data)'),phrase('Auswertung','Call')],['BAT-25','BAT-26','NR-21','NR-24','MONO-27'].map(x=>[x,phrase('Stabil','Stable')]))+
 cells([[phrase('Gesamtbefund','Overall result'),phrase('Mikrosatellitenstabil (MSS).','Microsatellite stable (MSS).')],[phrase('Hinweis','Note'),phrase('Lehransicht; vereinfacht, keine Plattform-/Kitvorgabe.','Teaching view; simplified, no mandated platform or kit.')]]),'pr-console');}
function mem(){return state.mpProst||(state.mpProst={choice:null});}
function reportData(){return state.report?.mpProst??null}
function family(){
 const m=mem(), r=reportData();
 const opts=[
 ['referral',phrase('Herkunft offen lassen; separate humangenetische Abklärung anstoßen.','Leave origin unresolved; recommend a separate clinical genetics workup.')],
 ['assume',phrase('Die Variante als erblich berichten.','Report the variant as inherited.')],
 ['omit',phrase('Den neuen Familienhinweis nicht weitergeben.','Do not pass on the new family history.')]];
 const options=opts.map(([id,label])=>'<label class="pr-option"><input type="radio" name="pr-origin" value="'+id+'" '+(m.choice===id?'checked':'')+' '+(state.finalized?'disabled':'')+' onchange="MolPathProstDossier.choose(this.value)"><span>'+E(label)+'</span></label>').join('');
 const clue=state.finalized||!isAssessment();
 const advice=m.choice&&clue?(m.choice==='referral'?text('Die Herkunft bleibt offen. Veranlassung und Ergebnis sind getrennt dokumentiert.','Origin remains unresolved. Referral and result are recorded separately.'):text('Dieser Weg klärt die Herkunft nicht. Der Befund darf sie nicht als erwiesen ausgeben.','This path does not establish origin. The report must not imply it is proven.')):'';
 return card('family',phrase('Klinischer Nachtrag · Uro-Onkologie','Clinical addendum · urologic oncology'),'Familienanamnese nach Rückfrage','Family history after follow-up',
 cells([[phrase('Neue Angabe','New information'),phrase('Bruder mit Pankreaskarzinom. Vater mit Prostatakarzinom.','Brother with pancreatic cancer. Father with prostate cancer.')],[phrase('Keimbahnprobe','Germline sample'),phrase('Keine Normalprobe liegt vor.','No matched normal sample available.')],[phrase('Anforderung','Referral'),r?.referral?phrase('Humangenetische Abklärung bereits in der Anforderung vorgemerkt.','Clinical genetics workup already indicated in the order.'):phrase('Noch nicht veranlasst.','Not yet requested.')]])+
 '<fieldset class="pr-choice"><legend>'+T('Was geben Sie ans MTB weiter?','What do you communicate to the board?')+'</legend>'+options+'</fieldset>'+advice,'pr-note');
}
function reportRows(r){
 return [
  ['HRR / BRCA',r.hrr?phrase('Pathogene BRCA2-Frameshift-Variante, VAF 58 %. Hinweis auf Allelverlust.','Pathogenic BRCA2 frameshift variant, VAF 58%. Evidence suggestive of allele loss.'):untested()],
  ['MMR-IHC',r.mmr?'pMMR':untested()],
  ['MSI',r.msi?'MSS':untested()],
  [phrase('Keimbahnstatus','Germline status'),phrase('Nicht untersucht. Aus Tumor-only-Daten nicht ableitbar.','Not tested. Cannot be established from tumor-only data.')]
 ];
}
function interpretation(r){
 const bits=[];
 if(r.hrr)bits.push(phrase('Der BRCA2-Tumorbefund ist für die Diskussion einer PARP-Option relevant. Konkrete Eignung im MTB anhand von Indikation und Vorbehandlung prüfen.','The tumor BRCA2 finding is relevant when considering a PARP option. Assess eligibility in the board with the actual indication and prior therapy.'));
 else bits.push(noBrca());
 if(r.mmr&&r.msi)bits.push(phrase('pMMR/MSS: kein MMR-/MSI-basierter Selektionsbefund in diesem Lauf.','pMMR/MSS: no MMR/MSI-based selection finding in this run.'));
 if(!r.mmr||!r.msi)bits.push(phrase('Nicht untersuchte Marker dürfen nicht als negativ gewertet werden.','Markers not tested cannot be reported as negative.'));
 return bits;
}
function lis(r,closed){
 const choice=mem().choice=== 'referral'||r.referral;
 return card('lis','MolPath LIS · '+accession,closed?'Integrierter Befund · MTB':'Vorläufiger integrierter Befund',closed?'Integrated report · tumor board':'Preliminary integrated report',
 cells([[phrase('Material','Specimen'),matter()],
 [phrase('Status','Status'),closed?phrase('Fallübung abgeschlossen','Teaching case completed'):phrase('Entwurf / noch nicht freigegeben','Draft / not released')]])+
 table([phrase('Diagnostische Ebene','Diagnostic layer'),phrase('Ergebnis / Status','Result / status')],reportRows(r))+
 (closed||!isAssessment()?interpretation(r).map(x=>'<p>'+E(x)+'</p>').join(''):'')+
 '<p class="pr-result-note">'+(choice?T('Humangenetische Abklärung empfohlen bzw. vorgemerkt; Ergebnis ausstehend.','Clinical genetics workup recommended or indicated; no result yet.'):T('Keimbahnherkunft bleibt ungeklärt; Empfehlung zur separaten Abklärung offen.','Germline origin remains unresolved; a separate evaluation has not been indicated.'))+'</p>','pr-paper');
}
function pilotQ(){
 const q=(id,de,en,a)=>({id,multi:false,prompt:phrase(de,en),options:a.map(([o,d,e,correct])=>({id:o,label:phrase(d,e),correct}))});
 return [
 q('gate_1','Welche Information fehlt für die Planung?','What is missing for planning?',[
 ['plan','Ein auf die klinische Frage zugeschnittener Testplan und dokumentierte Aussagegrenzen.','A test plan matched to the clinical question, with documented limitations.',true],
 ['all','Ein universelles Panel ohne Rücksicht auf Fragestellung oder Material.','A universal panel regardless of the question or tissue.',false],
 ['letter','Eine bereits fertig formulierte Therapieempfehlung auf dem Auftragsschein.','A final treatment recommendation written on the request form.',false]]),
 q('gate_2','Was lässt sich vor der Analytik aus der Leberbiopsie ableiten?','What can be inferred from the liver biopsy before testing?',[
 ['qc','Morphologie, Tumoranteil und Materialreserve helfen bei der Auswahl geeigneter Untersuchungen.','Morphology, tumor fraction and tissue reserve help select suitable tests.',true],
 ['neg','Der ausreichende Tumoranteil belegt einen negativen molekularen Befund.','Adequate tumor content establishes a negative molecular result.',false],
 ['assign','Die Morphologie ersetzt die eigenen Befunde für alle Therapiebiomarker.','Morphology replaces specific results for all therapy biomarkers.',false]])
 ];
}
function gateView(){
 const done=v15GateSubmitted(), reveal=done&&(!isAssessment()||isInstructor());
 const body=pilotQ().map((q,i)=>{
  const checked=v15GetAnswer(q.id)[0];
  return '<fieldset class="pr-choice"><legend>'+E((i+1)+'. '+q.prompt)+'</legend>'+
   q.options.map(o=>'<label class="pr-option '+(reveal&&checked===o.id?(o.correct?'pr-correct':'pr-wrong'):'')+'"><input type="radio" name="'+q.id+'" '+(checked===o.id?'checked':'')+
    ' onchange="v15AnswerGate(\''+q.id+'\',\''+o.id+'\',false,this.checked)"><span>'+E(o.label)+'</span></label>').join('')+
   (reveal?'<small>'+T('Gewählte Antwort: ','Selected answer: ')+(q.options.find(o=>o.id===checked)?.correct?T('stimmig','appropriate'):T('nicht stimmig','not appropriate'))+'</small>':'')+'</fieldset>';
 }).join('');
 const actions='<button type="button" class="btn primary" onclick="submitReasoningGate()" '+(!v15GateComplete()?'disabled':'')+'>'+T('Teststrategie abschließen','Complete test strategy')+'</button>'+
  '<button type="button" class="btn" onclick="v15ContinueAfterGate()" '+(!done&&!isInstructor()?'disabled':'')+'>'+T('Zur Anforderung','To ordering')+'</button>';
 return page('Teststrategie','Test strategy',body,actions);
}
function interpretationChoice(){
 const v=mem().vafChoice;
 const options=[
 ['open',phrase('Tumorbefund einordnen; Herkunft aus VAF und Allelverlust nicht ableiten.','Interpret the tumor finding; do not infer origin from VAF and allelic loss.')],
 ['inherited',phrase('58 % VAF beweisen eine Keimbahnvariante.','A 58% VAF proves a germline variant.')],
 ['somatic',phrase('Der Nachweis in der Lebermetastase beweist eine rein somatische Variante.','Detection in a liver metastasis proves a purely somatic variant.')]];
 return '<fieldset class="pr-choice" data-pr-stage="post"><legend>'+T('Welche Aussage tragen die 58 % VAF?','What does the 58% VAF establish?')+'</legend>'+
 options.map(([k,label])=>'<label class="pr-option"><input type="radio" name="pr-vaf" value="'+k+'" '+(v===k?'checked':'')+' '+(state.finalized?'disabled':'')+' onchange="MolPathProstDossier.chooseVaf(this.value)"><span>'+E(label)+'</span></label>').join('')+
 (v&&!isAssessment()?text(v==='open'?'Tumor-only reicht für die Herkunftsfrage nicht.':'Weder die VAF noch der Entnahmeort beweisen die Herkunft.',v==='open'?'Tumor-only testing is not sufficient to establish origin.':'Neither VAF nor the sampling site establishes origin.'):'')+'</fieldset>';
}
function labView(){
 const r=reportData();
 if(!r)return page('Laborlauf','Lab run',text('Noch kein Laborlauf vorhanden.','No run yet.'),go('order','Zur Anforderung','Back to ordering'));
 const docs=[r.hrr?viewer()+interpretationChoice():'',r.mmr?mmr():'',r.msi?msi():''].join('');
 return page('Laborlauf · Ergebnisse','Lab run · results',
 docs||text('Für die Fragestellung liegen aus dieser Auswahl keine HRR-, MMR- oder MSI-Messergebnisse vor.','This selection produced no HRR, MMR or MSI result for this question.'),
 act('goReport','Befund vorbereiten','Prepare report',r.hrr&&!mem().vafChoice));
}
function reportView(){
 const r=reportData();
 if(!r)return page('Befund','Report',text('Noch kein Laborlauf vorhanden.','No run yet.'),go('order','Zur Anforderung','Back to ordering'));
 if(r.hrr&&!mem().vafChoice)return page('Befund','Report',text('Zuerst den Variantenbefund im Laborlauf einordnen.','Review the variant finding in the lab run first.'),go('lab','Zur Variantenansicht','Back to variant review'));
 return page('Befund und Rückfrage','Report and follow-up',family()+lis(r,!!state.finalized),
 state.finalized?go('mtb','Zum MTB','To tumor board'):act('finalize','Fall abschließen','Complete case',!mem().choice));
}
function mtbView(){
 const r=reportData();
 if(!r||!state.finalized)return page('Molekulares Tumorboard','Molecular tumor board',text('Der Abschluss entsteht aus dem freigegebenen Befund.','The final board document follows the completed report.'),go('report','Zum Befund','To report'));
 const warning=(mem().vafChoice&&mem().vafChoice!=='open')||mem().choice!=='referral';
 return page('Molekulares Tumorboard','Molecular tumor board',
 (warning?'<div class="warnbox">'+T('Die gewählte Interpretation oder Weiterleitung deckt die Herkunftsfrage nicht sauber ab. Der LIS-Befund bleibt bei den erhobenen Daten.','The chosen interpretation or follow-up does not adequately address origin. The LIS report remains limited to observed findings.')+'</div>':'')+lis(r,true),
 '<button class="btn" type="button" onclick="openFinalReport()">'+T('Befund öffnen / drucken','Open / print report')+'</button>');
}
function install(){
 if(window.MolPathProstDossier)return;
 const originalRender=renderContent;
 renderContent=function(){
  if(!applies())return originalRender.apply(this,arguments);
  switch(state.step){
   case 'intake': return page('Eingang','Intake',referral(),go('history','Zum Vorbefund','To the prior report'));
   case 'history':return page('Klinischer Verlauf','Clinical course',ct(),go('histo','Zur Histologie','To histology'));
   case 'histo': return page('Pathologie und Material','Pathology and material',morph(),go('material','Zur Materialentscheidung','To tissue planning'));
   case 'material':return page('Materialentscheidung','Specimen planning',
    '<div class="pr-plan">'+cells([[phrase('Block','Block'),block],[phrase('Tumoranteil','Tumor cell content'),phrase('Ca. 55 %','Approx. 55%')],[phrase('Schnittreserve','Section reserve'),phrase('12 Schnitte','12 sections')]])+
    text('Welche Analytik beantwortet die klinische Frage mit der verfügbaren Probe?','Which testing addresses the clinical question using the available specimen?')+'</div>',go('reasoning','Teststrategie prüfen','Review test strategy'));
   case 'reasoning':return gateView();
   case 'lab':return labView();
   case 'report':return reportView();
   case 'mtb':return mtbView();
  }
  return originalRender.apply(this,arguments);
 };
 const originalGate=v15GateQuestions;
 v15GateQuestions=function(){return applies()?pilotQ():originalGate.apply(this,arguments)};
 const originalBuild=buildReport;
 buildReport=function(){
  if(!applies())return originalBuild.apply(this,arguments);
  const a=state.selected;
  const r={hrr:['prostate_hrr','tumor_brca_hrr','broad_pan_panel'].some(x=>a.has(x)),mmr:a.has('mmr_ihc'),msi:a.has('msi_pcr_ngs')||a.has('broad_pan_panel'),referral:a.has('germline_referral')};
  const findings=reportRows(r).filter(([id])=> (id==='HRR / BRCA'&&r.hrr)||(id==='MMR-IHC'&&r.mmr)||(id==='MSI'&&r.msi));
  return {kind:r.hrr&&r.mmr&&r.msi&&r.referral?'complete':'partial',findings,interpretation:interpretation(r),warnings:warnings(),totals:totals(),mpProst:r};
 };
 const originalRun=runLab;
 runLab=function(){
  if(applies()){state.finalized=false;state.mpProst={choice:null,vafChoice:null};state.mtb.points={};}
  return originalRun.apply(this,arguments);
 };
 const originalReport=reportDocumentHtml;
 reportDocumentHtml=function(){
  if(!applies())return originalReport.apply(this,arguments);
  const r=reportData();
  const b=r&&state.finalized?(' <h2>'+T('Molekulares Tumorboard · '+accession,'Molecular tumor board · '+accession)+'</h2>'+lis(r,true)):text('Noch kein freigegebener Fallbefund.','No completed teaching case report.');
  return v18DocumentShell(phrase('Integrierter Befund','Integrated report'),b);
 };
 window.MolPathProstDossier=Object.freeze({
  id:ID,tag:'Signature Case',assets:Object.freeze(['referral','ct','morph','viewer','mmr','msi','family','lis']),
  choose(k){if(!applies()||!reportData()||state.finalized||!['referral','assume','omit'].includes(k))return;mem().choice=k;render()},
  chooseVaf(k){if(!applies()||!reportData()?.hrr||state.finalized||!['open','inherited','somatic'].includes(k))return;mem().vafChoice=k;render()},
  goReport(){if(!applies()||!reportData()||reportData().hrr&&!mem().vafChoice)return;gotoStep('report')},
  finalize(){
   const r=reportData();
   if(!applies()||!r||!mem().choice||r.hrr&&!mem().vafChoice||state.finalized)return;
   const advised=mem().choice==='referral';
   // A referral records a follow-up action; it never creates a germline result.
   if(advised)state.selected.add('germline_referral');
   const kind=r.hrr&&r.mmr&&r.msi&&(r.referral||advised)?'complete':'partial';
   state.report={...state.report,kind,totals:totals(),warnings:warnings(),mpProst:{...r,referral:r.referral||advised,followup:advised,learnerOriginChoice:mem().choice,learnerVafChoice:mem().vafChoice||null}};
   state.mtb.points={...state.mtb.points,germline:advised&&(!r.hrr||mem().vafChoice==='open')};
   state.finalized=true;
   gotoStep('mtb');
  }
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
