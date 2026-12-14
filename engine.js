/* Enjin penjanaan RPH dan lembaran kerja setempat (tanpa AI, tanpa pelayan).
   Input: maklumat borang (subjek, SP, TP, buku teks, profil kelas, aras, kumpulan).
   Output: objek RPH dan lembaran kerja dalam format yang sama seperti aplikasi asal. */
(function(){
const {T,MORAL,BMW,BIW,MINAT,MTO,NUMW,HIJ,FAM}=window.KDG;
const rnd=n=>Math.floor(Math.random()*n),R=a=>a[rnd(a.length)];
const shuf=a=>{const r=a.slice();for(let i=r.length-1;i>0;i--){const j=rnd(i+1);[r[i],r[j]]=[r[j],r[i]]}return r};
const S=(a,n)=>shuf(a).slice(0,Math.max(0,n));
const lc=s=>s?s[0].toLowerCase()+s.slice(1):'';
const uc=s=>s?s[0].toUpperCase()+s.slice(1):'';
const nw=s=>String(s).trim().split(/\s+/).length;
const range=(a,b)=>{const r=[];for(let i=a;i<=b;i++)r.push(i);return r};
const join=(a,en)=>a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+(en?' and ':' dan ')+a[a.length-1];
const has=o=>!!(window.ILUSLIB&&window.ILUSLIB.has(o))||['apple','car','ball','star'].includes(o);

/* susunan semakan topik (yang lebih khusus dahulu) */
const ORDER={bm:['arahan','cerita','tulis','ayat','baca','sukukata','keluarga'],bi:['yesno','talk','speak','punct','write','read','listen'],psv:['batik','warna','terancang','tidakterancang','topeng','media'],muz:['nyanyi','gerak','tempo','perkusi'],pd:['pakai','adabpakai','diri','adab','keluarga','badan','basuh','luar','tandas','rumah'],pj:['manipulasi','bukanlok','tradisional','akuatik','cergas','komposisi','lokomotor']};
for(const f in ORDER)T[f].sort((a,b)=>ORDER[f].indexOf(a.id)-ORDER[f].indexOf(b.id));

/* ---------- huraian SP ---------- */
function parseSP(sp,sk,en){
 let t=String(sp||'').split(' · ')[0];
 if(/tiada dalam DSKP/i.test(t))t=String(sk||'');
 t=t.replace(/^\s*[\d.]+\s*/,'').replace(/\s+/g,' ').trim();
 t=t.replace(/\s*\((?:Contoh|Example)[^)]*\)/i,'').replace(/[.;]+$/,'').trim();
 const parts0=t.split(/\s*(?:\((?:i|ii|iii|iv|v|vi|vii|viii)\)|\b(?:i|ii|iii|iv|v|vi|vii|viii)\.)\s*/).map(x=>x.trim().replace(/[,;·.:]+$/,'').trim()).filter(Boolean);
 const parts=parts0.map((x,i)=>i&&/^[A-Z][a-z]/.test(x)&&!en?lc(x):x);
 let base=(parts[0]||t).replace(/[:\s]+$/,'');const items=parts.slice(1).map(x=>x.replace(/^"|"$/g,''));
 const glue=/(menggunakan|dalam|di|cara|terhadap|kepada|dengan|secara|by|using|in|of|on|:)$/i.test(base)?' ':(en?': ':' iaitu ');
 const mk=it=>it.length?base+glue+join(it,en):base;
 let full=mk(items);if(nw(full)>18&&items.length>2)full=mk(items.slice(0,2));
 const easy=mk(items.slice(0,Math.max(1,Math.floor(items.length/2))));
 return {base,items,full,easy}}

/* ---------- topik ---------- */
function moralTopic(I){const v=String(I.taj||'').replace(/^[\d.]+\s*/,'').trim()||'Baik hati';const vl=v.toLowerCase();
 const P=MORAL[v]||MORAL['Baik hati'];const good=P.map(p=>p[0]),bad=P.map(p=>p[1]);
 return {id:'moral',fam:'pm',unit:'situasi',demo:`bercerita tentang situasi ${vl} menggunakan gambar`,konkrit:'menunjuk gambar perlakuan baik dan menyebutnya',latih:'mengasingkan kad situasi baik dan tidak baik',aplikasi:`main peranan menunjukkan sikap ${vl}`,mudah:'menunjuk gambar perlakuan baik dengan bimbingan',bbm:['Kad situasi bergambar','Boneka tangan'],rumus:`sikap ${vl}`,nilai:[v],kaedah:'Pemerhatian',tajuk:[`Saya Murid ${uc(vl)}!`,`Jom Amalkan Sikap ${uc(vl)}`],
  ws:{type:'obj',moral:true,kategori:`perlakuan ${vl}`,set:good.map(g=>[g,'heart']),lain:bad.map(b=>[b,'heart']),fakta:[...good.map(g=>[`${g}. Betul atau salah?`,['Betul','Salah'],'Betul']),...bad.map(b=>[`${b}. Betul atau salah?`,['Betul','Salah'],'Salah'])],pasangan:P.map(p=>[p[0],'Baik']).slice(0,2).concat(P.map(p=>[p[1],'Tidak baik']).slice(0,2)),surih:[uc(vl)],jawab:[`Tulis satu contoh perlakuan ${vl}.`]}}}
function topic(I){const fam=FAM(I.sub);if(fam==='pm')return moralTopic(I);
 const list=T[fam]||T.bm;
 for(const src of [I.sp,I.sk,I.taj]){const s=String(src||'').toLowerCase();const t=list.find(x=>x.re.test(s));if(t)return {...t,fam}}
 return {...list[list.length-1],fam}}

/* ---------- konteks murid ---------- */
const AK={'Autisme (ASD)':['dengan bantuan jadual visual','with a visual schedule'],'Sindrom Down':['menggunakan objek maujud','using real objects'],'Masalah pembelajaran am (lembam)':['dalam langkah kecil berulang','in small repeated steps'],'ADHD':['dalam tugasan pendek diselangi pergerakan','in short tasks with movement breaks'],'Disleksia':['secara multisensori','using multisensory cues'],'Lewat bertutur / masalah bahasa':['dengan kad gambar berlabel','with labelled picture cards'],'Masalah pendengaran':['dengan isyarat visual','with visual signals'],'Penglihatan terhad':['dengan bahan bersaiz besar','with large-print materials'],'Kecacatan fizikal / motor halus lemah':['dengan bahan mudah dipegang','with easy-grip materials']};
const mainKat=I=>{const k=(I.kats||[]).slice().sort((a,b)=>(b.n||0)-(a.n||0));return k.map(x=>x.k)};
function minatOf(I){const n=String(I.nota||'').toLowerCase();for(const m of MINAT)if(new RegExp('\\b'+m[0]+'\\b').test(n))return {ms:m[0],o:m[1]};return null}
const lvlG=a=>/TINGGI/i.test(a)?3:/RENDAH/i.test(a)?1:2;

/* ---------- RPH ---------- */
const IND={
 mt:['Guru menunjukkan sebuah bakul berisi objek dan bertanya, "Ada berapa?"','Murid menyanyikan lagu nombor sambil menunjuk jari.','Guru menunjukkan kotak misteri dan murid meneka bilangan objek di dalamnya.'],
 bm:['Murid menyanyikan lagu suku kata bersama guru.','Guru menunjukkan kotak misteri berisi objek dan murid meneka namanya.','Guru menunjukkan gambar besar dan murid menyebut apa yang dilihat.'],
 pd:['Guru menunjukkan objek sebenar dalam kotak misteri dan murid meneka kegunaannya.','Murid menyanyikan lagu rutin harian bersama guru.','Guru menunjukkan gambar situasi harian dan bertanya soalan mudah.'],
 km:['Murid bermain permainan jari bersama guru.','Murid melakukan pergerakan ringkas mengikut lagu.','Guru menunjukkan alatan dalam kotak misteri dan murid meneka namanya.'],
 pai:['Murid membaca doa belajar bersama guru.','Guru menunjukkan gambar berkaitan dan bertanya soalan mudah.','Murid mendengar nasyid ringkas berkaitan tajuk.'],
 pm:['Guru menunjukkan gambar situasi dan murid menyatakan perasaan.','Guru bercerita pendek menggunakan boneka tangan.','Murid menyanyikan lagu nilai murni bersama guru.'],
 pj:['Murid melakukan aktiviti memanaskan badan mengikut lagu.','Murid melakukan regangan ringkas mengikut kiraan guru.'],
 psv:['Guru menunjukkan contoh hasil karya dan murid memberi respons.','Guru menunjukkan bahan seni dalam kotak misteri dan murid meneka namanya.'],
 muz:['Murid mendengar lagu dan bertepuk mengikut rentak.','Murid menyanyikan lagu kegemaran bersama guru.'],
 bi:['Pupils sing a greeting song with the teacher.','Teacher shows a mystery box and pupils guess the object inside.','Teacher shows a big picture and pupils say what they see.']};
const KBATG={bm:['Apakah perkataan lain yang bermula dengan suku kata yang sama?','Di manakah kamu boleh melihat perkataan ini di rumah?'],pd:['Apakah yang akan berlaku jika kita tidak menjaga kebersihan?','Bagaimanakah kamu boleh melakukannya sendiri di rumah?'],km:['Apakah yang perlu dilakukan supaya kita selamat semasa melakukannya?','Di manakah kamu boleh menggunakan kemahiran ini di rumah?'],pai:['Mengapakah kita perlu mengamalkannya setiap hari?','Bagaimanakah kamu boleh mengamalkannya di rumah?'],pm:['Apakah yang akan kamu lakukan jika melihat kawan dalam situasi ini?','Bagaimanakah perasaan kawan jika kita berbuat baik?'],pj:['Mengapakah kita perlu memanaskan badan sebelum bersenam?','Bagaimanakah kamu boleh bermain dengan lebih selamat?'],psv:['Apakah warna lain yang boleh kamu gunakan? Mengapa?','Bagaimanakah kamu boleh menjadikan karya ini lebih cantik?'],muz:['Bagaimanakah perasaan kamu apabila mendengar lagu ini?','Apakah bunyi lain yang boleh kamu hasilkan?'],bi:['What other words do you know that start with the same sound?','Where can you see this at home?']};
const PEM={mt:['ulang dengan objek maujud','soalan dalam lingkungan nombor lebih besar'],bm:['latih tubi kad suku kata dan gambar','membina ayat mudah'],bi:['repeat with picture cards','write a simple sentence'],pj:['latihan berulang dengan bimbingan','cabaran jarak atau masa lebih tinggi']};
const NAMES=['Ali','Siti','Amin','Mei Ling','Ravi','Aisyah','Daniel','Nurul'];
function mtKbat(t){const a=2+rnd(5),b=1+rnd(4);switch(t.id){
 case 'tambah':return `${R(NAMES)} ada ${a} biji gula-gula. Ibu beri ${b} biji lagi. Berapakah jumlahnya?`;
 case 'tolak':return `Ada ${a+b} ekor burung di atas pokok. ${b} ekor terbang. Berapa ekor tinggal?`;
 case 'wang':return 'Kamu ada RM5. Bolehkah kamu membeli buku berharga RM10? Mengapa?';
 case 'masa':return 'Pukul berapakah kamu bangun pagi? Apakah yang kamu lakukan selepas itu?';
 case 'tertib':return `Apakah nombor yang hilang: ${a}, ___, ${a+2}? Bagaimana kamu tahu?`;
 case 'ciri':return 'Antara pensel dan pembaris, yang manakah lebih panjang? Bagaimana kamu tahu?';
 case 'banding':return `Kamu ada ${a} gula-gula, kawan ada ${a+b}. Siapakah ada lebih banyak?`;
 default:return 'Berapakah bilangan kerusi di dalam kelas kita? Bagaimana kamu mengiranya?'}}
function objective(P,t,L,en,short){const ph=lc(L===1?P.easy:P.full),u=t.unit;
 if(en)return short?`By the end of the lesson, pupils will be able to ${ph}${L===1?' with guidance':' correctly'}.`:
  L===3?`By the end of the lesson, pupils will be able to ${ph} correctly and independently in at least 4 out of 5 ${u}.`:L===2?`By the end of the lesson, pupils will be able to ${ph} correctly in at least 3 out of 5 ${u}.`:`By the end of the lesson, pupils will be able to ${ph} with the teacher's guidance in at least 2 out of 3 ${u}.`;
 return short?`Pada akhir pembelajaran, murid dapat ${ph}${L===1?' dengan bimbingan guru':' dengan betul'}.`:
  L===3?`Pada akhir pembelajaran, murid dapat ${ph} dengan betul secara kendiri sekurang-kurangnya 4 daripada 5 ${u}.`:L===2?`Pada akhir pembelajaran, murid dapat ${ph} dengan betul sekurang-kurangnya 3 daripada 5 ${u}.`:`Pada akhir pembelajaran, murid dapat ${ph} dengan bimbingan guru sekurang-kurangnya 2 daripada 3 ${u}.`}
function steps(t,L,I,en,ak){const bt=I.bt;
 if(en){const btR=bt?` using the textbook (p. ${bt.ms})`:'';
  if(L===1)return [`Teacher guides pupils one to one in ${t.konkrit}.`,`Pupils ${t.mudah} ${ak}.`,R(['Pupils answer a simple worksheet; teacher gives praise and star stickers.','Pupils point to the correct answers; teacher gives praise and star stickers.'])];
  return [`Teacher ${t.demo}${btR}.`,R([`Pupils ${t.latih} in pairs.`,`Pupils ${t.latih} in small groups.`]),L===3?`Pupils ${t.aplikasi} independently; teacher checks and gives feedback.`:R([`Pupils ${t.aplikasi}; teacher gives praise.`,'Pupils complete the worksheet; teacher checks and gives praise.'])]}
 const btR=bt?` berpandukan buku teks ms ${bt.ms}`:'';
 if(L===1)return [`Guru membimbing murid secara one to one untuk ${t.konkrit}.`,`Murid ${t.mudah} ${ak}.`,R(['Murid menjawab lembaran kerja aras rendah; guru memberi pujian dan pelekat bintang.','Murid menunjuk jawapan yang betul; guru memberi pujian dan pelekat bintang.'])];
 return [`Guru ${t.demo}${btR}.`,R([`Murid ${t.latih} secara berpasangan.`,`Murid ${t.latih} dalam kumpulan kecil.`,`Murid bergilir-gilir ${t.latih}.`]),L===3?`Murid ${t.aplikasi} secara kendiri; guru menyemak dan memberi maklum balas.`:R([`Murid ${t.aplikasi}; guru memberi pujian.`,'Murid menjawab lembaran kerja; guru menyemak dan memberi pujian.'])]}
function rph(I){
 const t=topic(I),en=t.fam==='bi',P=parseSP(I.sp,I.sk,en),ks=mainKat(I),ak=(AK[ks[0]]||['dengan bimbingan guru','with guidance'])[en?1:0],mi=minatOf(I);
 const g=[I.g1||'ARAS SEDERHANA',I.g2||'ARAS RENDAH'],Ls=g.map(lvlG);
 const objektif=g.map((a,i)=>{let s=objective(P,t,Ls[i],en,false);if(nw(s)>30)s=objective(P,t,Ls[i],en,true);return {aras:a,teks:s}});
 const kriteria=g.map((a,i)=>({aras:a,teks:en?(Ls[i]===1?`Pupils succeed if they can do 2 out of 3 ${t.unit} with guidance.`:`Pupils succeed if they can do ${Ls[i]===3?4:3} out of 5 ${t.unit} correctly.`):(Ls[i]===1?`Murid berjaya jika dapat melakukan 2 daripada 3 ${t.unit} dengan bimbingan.`:`Murid berjaya jika dapat melakukan ${Ls[i]===3?4:3} daripada 5 ${t.unit} dengan betul.`)}));
 let ind=R(IND[t.fam]||IND.bm);
 if(t.fam!=='pj'){if(mi&&Math.random()<.6)ind=en?`Teacher shows a picture of a ${mi.o} (pupils' interest) and asks simple questions.`:`Guru menunjukkan gambar ${mi.ms} (minat murid) dan bertanya soalan mudah untuk menarik minat.`;
  else if(I.bt&&I.bt.watak&&Math.random()<.5)ind=en?`Teacher introduces ${I.bt.watak} from the textbook and the unit situation.`:`Guru memperkenalkan watak ${I.bt.watak} daripada buku teks dan situasi unit ini.`}
 const pen=t.fam==='pj'?'Murid melakukan aktiviti menyejukkan badan; guru membuat rumusan dan refleksi.':en?R([`Pupils say again ${t.rumus}; teacher concludes the lesson.`,`Teacher sums up ${t.rumus} and pupils colour a star of success.`]):R([`Murid menyebut semula ${t.rumus}; guru membuat rumusan.`,`Guru merumus ${t.rumus} dan murid mewarnakan bintang pencapaian.`]);
 const bbm=[I.bt?(en?`Textbook p. ${I.bt.ms}`:`Buku teks ms ${I.bt.ms}`):null,...S(t.bbm,2),en?'Worksheet':'Lembaran kerja'].filter(Boolean).slice(0,3);
 const pm=PEM[t.fam]||['bimbingan individu dengan bahan konkrit','tugasan tambahan aras lebih tinggi'];
 const pent=en?`${t.kaedah}. Remedial: ${pm[0]}. Enrichment: ${pm[1]}.`:`${t.kaedah}. Pemulihan: ${pm[0]}. Pengayaan: ${pm[1]}.`;
 const kbat=t.fam==='mt'?mtKbat(t):R(KBATG[t.fam]||KBATG.bm);
 return {objektif,kriteria,set_induksi:[ind],aktiviti:g.map((a,i)=>({aras:a,langkah:steps(t,Ls[i],I,en,ak)})),penutup:[pen],bbm,pentaksiran:pent,kbat,nilai:S(t.nilai,Math.min(2,t.nilai.length)).join(', '),emk:R(['Kreativiti dan inovasi','Nilai murni','Bahasa','Kelestarian alam sekitar','Keusahawanan']),skpmg2:[],_topik:t.id}}

/* ---------- lembaran kerja ---------- */
const NOPT=L=>L<=1?2:L===2?3:4;
const numOpts=(ans,n,lo,hi)=>{const s=new Set([ans]);let d=1;while(s.size<n&&d<30){for(const x of [ans+d,ans-d])if(s.size<n&&x>=lo&&x<=hi)s.add(x);d++}return shuf([...s]).map(String)};
const txtOpts=(ans,pool,n)=>shuf([ans,...S(pool.filter(x=>x!==ans),n-1)]);
const MTNAME=Object.fromEntries(MTO.map(([m,o])=>[o,m]));
function mtObj(c){if(c.mi&&MTNAME[c.mi.o]&&Math.random()<.5)return c.mi.o;return R(MTO)[1]}
const art=w=>/^[aeiou]/.test(w)?'an':'a';

/* Matematik */
function MT(c,j){const t=c.t,L=c.L,M=[0,5,10,15,20][L],P=Math.min(M,10),sp=c.sp,o=mtObj(c),nm=MTNAME[o]||'objek',no=NOPT(L);
 const id=t.id;
 if(id==='tambah'||id==='tolak'){const add=id==='tambah',sym=add?'+':'-';
  const vocab=/perbendaharaan/.test(sp),symb=/simbol/.test(sp),two=/dua digit/.test(sp)&&L>=2;
  const pair=()=>{if(two){const a=10+rnd(Math.min(M,19)-9);const b=add?1+rnd(Math.max(1,9-a%10)):1+rnd(Math.max(1,a%10));return [a,b]}
   if(add){const s=2+rnd(P-1);const a=1+rnd(s-1);return [a,s-a]}const a=2+rnd(P-1);return [a,1+rnd(a-1)]};
  const res=(a,b)=>add?a+b:a-b;
  switch(j){
  case 'pilihan':{if(vocab&&Math.random()<.5){const good=add?['tambah lagi','jumlah','semua','masukkan lagi']:['buang','asingkan','cari perbezaan','hapuskan'],bad=add?['buang','asingkan']:['tambah lagi','jumlah'];const g=R(good);return {jenis:'pilihan',arahan:`Bulatkan perkataan yang bermaksud ${add?'tambah':'tolak'}.`,pilihan:shuf([g,...S(bad,no-1)]),jawapan:g}}
   if(symb&&Math.random()<.5)return {jenis:'pilihan',arahan:`Bulatkan simbol ${add?'tambah':'tolak'}.`,pilihan:no<=2?shuf([sym,add?'-':'+']):shuf(['+','-','=']),jawapan:sym};
   const [a,b]=two?[1+rnd(P-1),1]:pair();const [x,y]=two?pair():[a,b];if(two)return {jenis:'pilihan',arahan:`${add?'Tambah':'Tolak'}. Bulatkan jawapan.`,teks:`${x} ${sym} ${y} = ?`,pilihan:numOpts(res(x,y),no,0,30),jawapan:String(res(x,y))};
   return {jenis:'pilihan',arahan:add?`Kira semua ${nm}. Bulatkan jawapan.`:`${a} ${nm}, buang ${b}. Berapa tinggal? Bulatkan.`,gambar:[{o,n:a},{o,n:b}],simbol:sym,pilihan:numOpts(res(a,b),no,0,20),jawapan:String(res(a,b))}}
  case 'isi':{const [a,b]=pair();const pic=!two&&L<=2;return {jenis:'isi',arahan:`${add?'Tambah':'Tolak'}. Tulis jawapan.`,gambar:pic?[{o,n:a},{o,n:b}]:[],simbol:pic?sym:'',teks:`${a} ${sym} ${b} = ___`,jawapan:String(res(a,b))}}
  case 'padan':{const ps=[],seen=new Set();for(let k=0;k<40&&ps.length<(L<=1?3:4);k++){const [a,b]=pair(),r=res(a,b);if(!seen.has(r)){seen.add(r);ps.push([a,b,r])}}
   if(ps.length<3)return null;return {jenis:'padan',arahan:'Padankan ayat matematik dengan jawapan.',kiri:ps.map(p=>`${p[0]} ${sym} ${p[1]}`),kanan:ps.map(p=>String(p[2]))}}
  case 'warna':{const n=L<=2?6:9,T0=add?3+rnd(P-2):1+rnd(P-2);const items=[],seen=new Set();
   const good=[];for(let a=0;a<=12;a++){const b=add?T0-a:a-T0;if(a>=1&&b>=(add?1:1)&&a<=Math.max(P,T0+5))good.push([a,b])}
   for(const [a,b] of S(good,Math.min(3,good.length))){const l=`${a} ${sym} ${b}`;if(!seen.has(l)){seen.add(l);items.push({label:l,o:mtObj(c),betul:true})}}
   for(let k=0;k<60&&items.length<n;k++){const [a,b]=pair();const l=`${a} ${sym} ${b}`;if(res(a,b)!==T0&&!seen.has(l)){seen.add(l);items.push({label:l,o:mtObj(c),betul:false})}}
   if(items.filter(i=>i.betul).length<1)return null;return {jenis:'warna',arahan:`Bulatkan dan warnakan kad yang jawapannya ${T0}.`,item:shuf(items)}}
  case 'surih':{const [a,b]=pair();return {jenis:'surih',arahan:'Surih ayat matematik.',teks:`${a} ${sym} ${b} = ${res(a,b)}`,jawapan:`${a} ${sym} ${b} = ${res(a,b)}`}}
  case 'jawab':{const [a,b]=two?[2+rnd(P-2),1+rnd(2)]:pair();const n1=R(c.names),n2=R(c.names.filter(x=>x!==n1));
   if(add)return {jenis:'jawab',arahan:'Baca dan jawab.',teks:`${n1} ada ${a} ${nm}. ${n2} beri ${b} ${nm} lagi. Berapakah jumlah ${nm}?`,gambar:L<=3?[{o,n:Math.min(a,10)},{o,n:Math.min(b,10)}]:[],simbol:'+',jawapan:`${a+b} ${nm}`};
   const A=Math.max(a,b+1);return {jenis:'jawab',arahan:'Baca dan jawab.',teks:`${n1} ada ${A} ${nm}. ${b} ${nm} diberi kepada ${n2}. Berapakah ${nm} yang tinggal?`,gambar:L<=3?[{o,n:Math.min(A,10)}]:[],jawapan:`${A-b} ${nm}`}}}}
 if(id==='nombor'){const words=/perkataan/.test(sp),nt=/nilai tempat|nilai nombor/.test(sp);
  const n=()=>1+rnd(P);const big=()=>11+rnd(Math.max(1,Math.max(M,15)-10));
  switch(j){
  case 'pilihan':{if(nt){const x=big();const d=R([0,1]);return {jenis:'pilihan',arahan:'Bulatkan jawapan.',teks:`Nilai tempat digit ${String(x)[d]} dalam nombor ${x} ialah?`,pilihan:shuf(['sa','puluh']),jawapan:d===0?'puluh':'sa'}}
   const k=n();if(words)return {jenis:'pilihan',arahan:`Bulatkan perkataan bagi nombor ${k}.`,pilihan:txtOpts(NUMW[k],NUMW.slice(1,P+3),no),jawapan:NUMW[k]};
   return {jenis:'pilihan',arahan:`Kira ${nm}. Bulatkan nombor yang betul.`,gambar:[{o,n:k}],pilihan:numOpts(k,no,1,20),jawapan:String(k)}}
  case 'padan':{const ks=S(range(1,P),L<=1?3:4);if(words)return {jenis:'padan',arahan:'Padankan nombor dengan perkataan.',kiri:ks.map(String),kanan:ks.map(k=>NUMW[k])};
   return {jenis:'padan',arahan:'Kira dan padankan dengan nombor.',kiri:ks.map(k=>`${o}:${k}`),kanan:ks.map(String),kiri_gambar:true}}
  case 'isi':{if(nt){const x=big();return {jenis:'isi',arahan:'Tulis nilai tempat.',teks:`${x} = ___ puluh ___ sa`,jawapan:`${Math.floor(x/10)} puluh ${x%10} sa`}}
   const k=n();return {jenis:'isi',arahan:`Kira ${nm}. Tulis nombor.`,gambar:[{o,n:k}],teks:`Ada ___ ${nm}.`,jawapan:String(k)}}
  case 'warna':{const T0=1+rnd(P),cnt=L<=2?6:9,items=[];for(let i=0;i<Math.min(3,cnt-2);i++)items.push({label:String(T0),o:mtObj(c),betul:true});
   const others=shuf(range(1,Math.max(P,6)).filter(x=>x!==T0));for(let i=0;items.length<cnt;i++)items.push({label:String(others[i%others.length]),o:mtObj(c),betul:false});
   return {jenis:'warna',arahan:`Bulatkan dan warnakan kad nombor ${T0}.`,item:shuf(items)}}
  case 'surih':{if(words){const s=1+rnd(Math.max(1,P-2));return {jenis:'surih',arahan:'Surih perkataan nombor.',teks:NUMW.slice(s,s+3).join('  '),jawapan:NUMW.slice(s,s+3).join(', ')}}
   const s=1+rnd(Math.max(1,M-5));const q=range(s,s+4).join(' ');return {jenis:'surih',arahan:'Surih nombor.',teks:q,jawapan:q}}
  default:{const k=n();if(words)return {jenis:'jawab',arahan:`Tulis nombor ${k} dalam perkataan.`,jawapan:NUMW[k]};
   return {jenis:'jawab',arahan:`Kira ${nm}. Tulis nombor.`,gambar:[{o,n:k}],jawapan:String(k)}}}}
 if(id==='tertib'){const down=/menurun/.test(sp)?true:/menaik/.test(sp)?false:Math.random()<.5,dir=down?'menurun':'menaik';
  const seq=len=>{let s=1+rnd(Math.max(1,M-len+1));const a=range(s,s+len-1);return down?a.reverse():a};
  switch(j){
  case 'isi':{const a=seq(5),k=1+rnd(3);const ans=a[k];a[k]='___';return {jenis:'isi',arahan:`Lengkapkan rangkaian nombor secara tertib ${dir}.`,teks:a.join(', '),jawapan:String(ans)}}
  case 'pilihan':{const x=2+rnd(Math.max(1,M-2));const ans=down?x-1:x+1;return {jenis:'pilihan',arahan:'Bulatkan jawapan.',teks:`Nombor ${down?'sebelum':'selepas'} ${x} ialah?`,pilihan:numOpts(ans,no,0,21),jawapan:String(ans)}}
  case 'padan':{const xs=S(range(2,Math.max(5,M-1)),L<=1?3:4);return {jenis:'padan',arahan:`Padankan nombor ${down?'sebelum':'selepas'}.`,kiri:xs.map(x=>`${down?'sebelum':'selepas'} ${x}`),kanan:xs.map(x=>String(down?x-1:x+1))}}
  case 'warna':{const x=2+rnd(Math.max(1,Math.min(M,10)-3)),cnt=L<=2?6:9;const pool=shuf(range(1,Math.max(M,10)));const items=pool.slice(0,cnt).map(v=>({label:String(v),o:mtObj(c),betul:down?v<x:v>x}));
   if(!items.some(i=>i.betul)||items.every(i=>i.betul))return null;return {jenis:'warna',arahan:`Bulatkan dan warnakan nombor yang ${down?'lebih kecil':'lebih besar'} daripada ${x}.`,item:items}}
  case 'surih':{const a=seq(L<=1?5:8);return {jenis:'surih',arahan:`Surih nombor secara tertib ${dir}.`,teks:a.join(' '),jawapan:a.join(' ')}}
  default:{const a=S(range(1,M),L<=1?3:4);const sorted=a.slice().sort((p,q)=>down?q-p:p-q);return {jenis:'jawab',arahan:`Susun nombor secara tertib ${dir}.`,teks:a.join(', '),jawapan:sorted.join(', ')}}}}
 if(id==='wang'){const V=['1','5','10'],v=R(V),words={1:'satu ringgit',5:'lima ringgit',10:'sepuluh ringgit'};
  switch(j){
  case 'pilihan':return {jenis:'pilihan',arahan:'Berapakah nilai wang kertas ini? Bulatkan.',gambar:[{o:'rm'+v,n:1}],pilihan:txtOpts('RM'+v,V.map(x=>'RM'+x),Math.min(3,no)),jawapan:'RM'+v};
  case 'padan':{const nm=/menamakan|nilai/.test(sp)&&L>=2;return {jenis:'padan',arahan:'Padankan wang kertas dengan nilainya.',kiri:shuf(V).map(x=>`rm${x}:1`),kanan:[],kiri_gambar:true,_v:nm}}
  case 'warna':{const cnt=6,items=[];for(let i=0;i<cnt;i++){const x=i<2?v:R(V.filter(y=>y!==v));items.push({label:String.fromCharCode(65+i),o:'rm'+x,betul:x===v})}
   const sh=shuf(items).map((it,i)=>({...it,label:String.fromCharCode(65+i)}));return {jenis:'warna',arahan:`Bulatkan dan warnakan wang kertas RM${v}.`,item:sh}}
  case 'isi':return {jenis:'isi',arahan:'Tulis nilai wang.',gambar:[{o:'rm'+v,n:1}],teks:'Ini wang kertas RM ___.',jawapan:v};
  case 'surih':return {jenis:'surih',arahan:'Surih.',teks:'RM1  RM5  RM10',jawapan:'RM1 RM5 RM10'};
  default:return {jenis:'jawab',arahan:'Tulis nilai wang kertas ini dalam perkataan.',gambar:[{o:'rm'+v,n:1}],jawapan:words[v]}}}
 if(id==='masa'){const h=()=>1+rnd(12),face=/nombor pada muka jam/.test(sp),lukis=/melukis jarum/.test(sp);
  switch(j){
  case 'pilihan':{if(face){const x=h();return {jenis:'pilihan',arahan:'Bulatkan jawapan.',teks:`Nombor selepas ${x} pada muka jam ialah?`,pilihan:numOpts(x%12+1,no,1,12),jawapan:String(x%12+1)}}
   const x=h();return {jenis:'pilihan',arahan:'Pukul berapa? Bulatkan.',gambar:[{o:'clock-'+x,n:1}],pilihan:numOpts(x,no,1,12).map(v=>'pukul '+v),jawapan:'pukul '+x}}
  case 'padan':{const xs=S(range(1,12),L<=1?3:4);return {jenis:'padan',arahan:'Padankan jam dengan waktunya.',kiri:xs.map(x=>`clock-${x}:1`),kanan:xs.map(x=>'pukul '+x),kiri_gambar:true}}
  case 'warna':{const xs=S(range(1,12),6);const items=xs.map((x,i)=>{const ok=i%2===0;return {label:'pukul '+(ok?x:(x%12)+1),o:'clock-'+x,betul:ok}});
   return {jenis:'warna',arahan:'Bulatkan dan warnakan jam yang betul waktunya.',item:shuf(items)}}
  case 'isi':{const x=h();if(face)return {jenis:'isi',arahan:'Lengkapkan.',gambar:[{o:'blank clock',n:1}],teks:`Nombor selepas ${x} ialah ___.`,jawapan:String(x%12+1)};
   return {jenis:'isi',arahan:'Tulis waktu.',gambar:[{o:'clock-'+x,n:1}],teks:'Sekarang pukul ___.',jawapan:String(x)}}
  case 'surih':return {jenis:'surih',arahan:'Surih nombor pada muka jam.',teks:'1 2 3 4 5 6 7 8 9 10 11 12',jawapan:'1 hingga 12'};
  default:{const x=h();if(lukis||face)return {jenis:'jawab',arahan:`Lukis jarum pendek pada pukul ${x}.`,gambar:[{o:'blank clock',n:1}],jawapan:`Jarum pendek menunjuk nombor ${x}`};
   return {jenis:'jawab',arahan:'Tulis waktu.',gambar:[{o:'clock-'+x,n:1}],jawapan:'pukul '+x}}}}
 if(id==='ciri'){const PR=[['long pencil','short pencil','panjang','pendek','Pensel'],['thick book','thin book','tebal','nipis','Buku'],['tall tree','short tree','tinggi','rendah','Pokok'],['watermelon','feather','berat','ringan','Objek']].filter(p=>sp.includes(p[2])||!/tebal|tinggi|panjang|berat/.test(sp));
  const one=()=>{const p=R(PR),k=rnd(2);return {o:p[k],w:p[2+k],other:p[3-k],noun:p[4]}};
  switch(j){
  case 'pilihan':{const x=one();return {jenis:'pilihan',arahan:`${x.noun==='Objek'?(x.o==='watermelon'?'Tembikai':'Bulu ayam'):x.noun} ini ${[x.w,x.other].sort().join(' atau ')}? Bulatkan.`,gambar:[{o:x.o,n:1}],pilihan:shuf([x.w,x.other]),jawapan:x.w}}
  case 'padan':{const ps=S(PR,Math.min(PR.length,L<=1?2:3)).map(p=>{const k=rnd(2);return [p[k],p[2+k]]});if(ps.length<2)return null;return {jenis:'padan',arahan:'Padankan gambar dengan cirinya.',kiri:ps.map(p=>p[0]+':1'),kanan:ps.map(p=>p[1]),kiri_gambar:true}}
  case 'warna':{const items=[];for(const p of S(PR,3))for(let k=0;k<2;k++){const ok=Math.random()<.5;items.push({label:ok?p[2+k]:p[3-k],o:p[k],betul:ok,_ok:p[2+k]})}
   if(!items.some(i=>i.betul)){items[0].betul=true;items[0].label=items[0]._ok}if(items.every(i=>i.betul)&&items.length>1){items[1].betul=false;const p=PR.find(p=>p.includes(items[1].o));items[1].label=p[2+(1-p.indexOf(items[1].o))]}
   return {jenis:'warna',arahan:'Bulatkan dan warnakan gambar yang betul labelnya.',item:shuf(items.map(({_ok,...r})=>r))}}
  case 'isi':{const x=one();return {jenis:'isi',arahan:'Lihat gambar. Lengkapkan.',gambar:[{o:x.o,n:1}],teks:`${x.noun==='Objek'?'Objek':x.noun} ini ___.`,jawapan:x.w}}
  case 'surih':{const p=R(PR);return {jenis:'surih',arahan:'Surih perkataan.',teks:`${p[2]}  ${p[3]}`,jawapan:`${p[2]}, ${p[3]}`}}
  default:{const p=R(PR.filter(p=>p[4]!=='Objek'))||PR[0];return {jenis:'jawab',arahan:`Lukis ${p[4].toLowerCase()} yang lebih ${p[2]} daripada gambar ini.`,gambar:[{o:p[1],n:1}],jawapan:'(semak lukisan murid)'}}}}
 if(id==='banding'){const pr=()=>{let a=1+rnd(P),b=1+rnd(P);while(b===a)b=1+rnd(P);return [a,b]};
  switch(j){
  case 'pilihan':{const [a,b]=pr(),w=R(['banyak','sedikit']);const ans=(w==='banyak')===(a>b)?'Pertama':'Kedua';return {jenis:'pilihan',arahan:`Kumpulan mana lebih ${w}? Bulatkan.`,gambar:[{o,n:a},{o,n:b}],pilihan:['Pertama','Kedua'],jawapan:ans}}
  case 'padan':{const [a,b]=pr();return {jenis:'padan',arahan:'Padankan kumpulan dengan perkataan.',kiri:[`${o}:${Math.max(a,b)}`,`${o}:${Math.min(a,b)}`],kanan:['banyak','sedikit'],kiri_gambar:true}}
  case 'isi':{const [a,b]=pr();return {jenis:'isi',arahan:'Kira dan bandingkan.',gambar:[{o,n:a},{o,n:b}],teks:`Kumpulan pertama lebih ___ daripada kumpulan kedua.`,jawapan:a>b?'banyak':'sedikit'}}
  case 'surih':return {jenis:'surih',arahan:'Surih perkataan.',teks:'banyak  sedikit  sama',jawapan:'banyak, sedikit, sama'};
  case 'jawab':{const a=1+rnd(P);return {jenis:'jawab',arahan:'Lukis bulatan sama banyak dengan gambar.',gambar:[{o,n:a}],jawapan:`${a} bulatan`}}
  default:return null}}
 return null}

/* Bahasa Melayu */
const isOpen=w=>w[1].every(s=>/[aeiou]$/.test(s));
function bmPool(c){const sp=c.sp;let p=BMW.filter(w=>has(w[2]));
 if(/kv\+kv\+kv|tiga suku kata/.test(sp))p=p.filter(w=>w[1].length===3&&isOpen(w));
 else if(/v\+kv/.test(sp)&&!/kv\+kv/.test(sp))p=p.filter(w=>/^[aeiou]$/.test(w[1][0]));
 else if(/kv|suku kata terbuka|dua suku kata/.test(sp))p=p.filter(w=>w[1].length===2&&isOpen(w));
 else if(c.L<=1)p=p.filter(w=>w[1].length===2&&isOpen(w));
 else if(c.L===2)p=p.filter(w=>w[1].length<=3);
 if(p.length<6)p=p.concat(BMW.filter(w=>w[1].length===2&&isOpen(w)&&!p.includes(w)));
 if(c.mi){const m=BMW.find(w=>w[2]===c.mi.o);if(m&&!p.includes(m))p=[m,...p]}
 return p}
function BM(c,j){const sp=c.sp,p=bmPool(c),no=NOPT(c.L),ayat=c.t.ws.ayat||(c.t.id==='tulis'&&/ayat|frasa/.test(sp)),dan=/\bdan\b/.test(sp.replace(/^[^ ]+ /,'').replace(/suku kata awal dan/,''));
 const w=R(p),others=p.filter(x=>x!==w),nm=R(c.names);
 const sent=x=>R([`Ini ${x[0]}.`,`Itu ${x[0]}.`,`${nm} ada ${x[0]}.`,`${nm} suka ${x[0]}.`]);
 const sk=/suku kata|mengeja|membatang/.test(sp)&&!ayat,awal=/awal/.test(sp),akhir=/akhir/.test(sp);
 switch(j){
 case 'pilihan':{if(ayat){const x=R(others);return {jenis:'pilihan',arahan:'Bulatkan ayat yang betul.',gambar:[{o:w[2],n:1}],pilihan:shuf([`Ini ${w[0]}.`,`Ini ${x[0]}.`]),jawapan:`Ini ${w[0]}.`}}
  if(sk){const k=akhir?w[1].length-1:0;const pool=[...new Set(p.map(x=>akhir?x[1][x[1].length-1]:x[1][0]))];return {jenis:'pilihan',arahan:`Bulatkan suku kata ${k?'akhir':'awal'} bagi gambar ini.`,gambar:[{o:w[2],n:1}],pilihan:txtOpts(w[1][k],pool,no),jawapan:w[1][k]}}
  return {jenis:'pilihan',arahan:'Apakah nama gambar ini? Bulatkan.',gambar:[{o:w[2],n:1}],pilihan:txtOpts(w[0],p.map(x=>x[0]),no),jawapan:w[0]}}
 case 'padan':{const xs=S(p,c.L<=1?3:4);if(xs.length<3)return null;return {jenis:'padan',arahan:ayat?'Padankan gambar dengan ayat.':'Padankan gambar dengan perkataan.',kiri:xs.map(x=>x[2]+':1'),kanan:xs.map(x=>ayat?`Ini ${x[0]}.`:x[0]),kiri_gambar:true}}
 case 'isi':{if(ayat){if(dan){const x=R(others);return {jenis:'isi',arahan:'Lihat gambar. Lengkapkan ayat.',gambar:[{o:w[2],n:1},{o:x[2],n:1}],teks:`${nm} ada ${w[0]} dan ___.`,jawapan:x[0]}}
   return {jenis:'isi',arahan:'Lihat gambar. Lengkapkan ayat.',gambar:[{o:w[2],n:1}],teks:`${nm} ada ___.`,jawapan:w[0]}}
  const k=akhir?w[1].length-1:awal?0:rnd(w[1].length);const t=w[1].map((s,i)=>i===k?'___':s).join('');return {jenis:'isi',arahan:'Lengkapkan suku kata yang hilang.',gambar:[{o:w[2],n:1}],teks:t,jawapan:w[1][k]}}
 case 'warna':{if(ayat){const xs=S(p,6);const items=xs.map((x,i)=>{const ok=i%2===0;const y=ok?x:R(p.filter(z=>z!==x));return {label:`Ini ${y[0]}.`,o:x[2],betul:ok}});return {jenis:'warna',arahan:'Bulatkan dan warnakan gambar yang betul ayatnya.',item:shuf(items)}}
  const cnt={};for(const x of p)cnt[x[1][0]]=(cnt[x[1][0]]||0)+1;const cands=Object.keys(cnt).filter(k=>cnt[k]>=2);if(!cands.length)return null;const X=R(cands);
  const good=S(p.filter(x=>x[1][0]===X),3),bad=S(BMW.filter(x=>x[1][0]!==X&&has(x[2])),(c.L<=2?6:9)-good.length);
  return {jenis:'warna',arahan:`Bulatkan dan warnakan gambar yang bermula dengan suku kata "${X}".`,item:shuf([...good.map(x=>({label:x[0],o:x[2],betul:true})),...bad.map(x=>({label:x[0],o:x[2],betul:false}))])}}
 case 'surih':{if(ayat){const s=dan?`${nm} ada ${w[0]} dan ${R(others)[0]}.`:sent(w);return {jenis:'surih',arahan:'Surih ayat.',teks:s,jawapan:s}}
  if(sk&&Math.random()<.6){const cons=(w[1][0].match(/^[^aeiou]+/)||['b'])[0];const t=['a','e','i','o','u'].map(v=>cons+v).join('  ');return {jenis:'surih',arahan:'Surih suku kata.',teks:t,jawapan:t}}
  return {jenis:'surih',arahan:'Surih perkataan.',teks:w[0],jawapan:w[0]}}
 default:{if(ayat){const s=dan?`${nm} ada ${w[0]} dan ${R(others)[0]}.`:sent(w);return {jenis:'jawab',arahan:'Salin ayat ini dengan kemas.',teks:s,gambar:[{o:w[2],n:1}],jawapan:s}}
  return {jenis:'jawab',arahan:'Tulis nama gambar.',gambar:[{o:w[2],n:1}],jawapan:w[0]}}}}

/* Bahasa Inggeris */
function biPool(c){let p=BIW.filter(w=>has(w[1]));if(c.L<=1)p=p.filter(w=>w[0].length<=3);else if(c.L===2)p=p.filter(w=>w[0].length<=4);
 if(c.mi){const m=BIW.find(w=>w[1]===c.mi.o);if(m&&!p.includes(m))p=[m,...p]}return p}
const FAMB=[['father','man'],['mother','woman'],['brother','boy'],['sister','girl'],['baby','baby']];
function BI(c,j){const tw=c.t.ws,p=biPool(c),w=R(p),no=NOPT(c.L);
 if(tw.talk){const f=R(FAMB);switch(j){
  case 'pilihan':return {jenis:'pilihan',arahan:'Who is this? Circle the answer.',gambar:[{o:f[1],n:1}],pilihan:txtOpts(f[0],FAMB.map(x=>x[0]),no),jawapan:f[0]};
  case 'padan':{const xs=S(FAMB,c.L<=1?3:4);return {jenis:'padan',arahan:'Match the picture to the word.',kiri:xs.map(x=>x[1]+':1'),kanan:xs.map(x=>x[0]),kiri_gambar:true}}
  case 'isi':return {jenis:'isi',arahan:'Look and complete.',gambar:[{o:f[1],n:1}],teks:'This is my ___.',jawapan:f[0]};
  case 'warna':return {jenis:'warna',arahan:'Circle and colour the family members.',item:shuf([...S(FAMB,3).map(x=>({label:x[0],o:x[1],betul:true})),...S(p,3).map(x=>({label:x[0],o:x[1],betul:false}))])};
  case 'surih':return {jenis:'surih',arahan:'Trace the greeting.',teks:R(['Good morning','Thank you','Good night','Hello']),jawapan:'-'};
  default:return {jenis:'padan',arahan:'Match the greeting to the picture.',kiri:['sun:1','moon:1'],kanan:['Good morning','Good night'],kiri_gambar:true}}}
 if(tw.punct){const s=`This is ${art(w[0])} ${w[0]}.`;switch(j){
  case 'pilihan':return {jenis:'pilihan',arahan:'Circle the correct sentence.',gambar:[{o:w[1],n:1}],pilihan:shuf([s,s.toLowerCase().replace(/\.$/,'')]),jawapan:s};
  case 'isi':return {jenis:'isi',arahan:'Write the capital letter.',gambar:[{o:w[1],n:1}],teks:'___'+s.slice(1),jawapan:'T'};
  case 'warna':{const xs=S(p,6);return {jenis:'warna',arahan:'Circle and colour the correct sentences.',item:shuf(xs.map((x,i)=>{const ok=i%2===0,t=`This is ${art(x[0])} ${x[0]}.`;return {label:ok?t:t.toLowerCase().replace(/\.$/,''),o:x[1],betul:ok}}))}}
  case 'surih':return {jenis:'surih',arahan:'Trace the sentence.',teks:s,jawapan:s};
  case 'padan':return null;
  default:return {jenis:'jawab',arahan:'Rewrite the sentence correctly.',teks:s.toLowerCase().replace(/\.$/,''),jawapan:s}}}
 if(tw.yesno&&(j==='pilihan'||j==='jawab')){const ok=Math.random()<.5,x=ok?w:R(p.filter(z=>z!==w));return {jenis:'pilihan',arahan:'Look and circle Yes or No.',gambar:[{o:w[1],n:1}],teks:`This is ${art(x[0])} ${x[0]}.`,pilihan:['Yes','No'],jawapan:ok?'Yes':'No'}}
 switch(j){
 case 'pilihan':return {jenis:'pilihan',arahan:'What is this? Circle the word.',gambar:[{o:w[1],n:1}],pilihan:txtOpts(w[0],p.map(x=>x[0]),no),jawapan:w[0]};
 case 'padan':{const xs=S(p,c.L<=1?3:4);return {jenis:'padan',arahan:'Match the picture to the word.',kiri:xs.map(x=>x[1]+':1'),kanan:xs.map(x=>x[0]),kiri_gambar:true}}
 case 'isi':{const x=p.find(z=>z[0].length>=3&&z!==w)&&w[0].length<3?R(p.filter(z=>z[0].length>=3)):w;const k=x[0].length>=3?1:0;return {jenis:'isi',arahan:'Fill in the missing letter.',gambar:[{o:x[1],n:1}],teks:x[0].slice(0,k)+'___'+x[0].slice(k+1),jawapan:x[0][k]}}
 case 'warna':{const cnt={};for(const x of BIW)if(has(x[1]))cnt[x[0][0]]=(cnt[x[0][0]]||0)+1;const L0=R(Object.keys(cnt).filter(k=>cnt[k]>=2));
  const good=S(BIW.filter(x=>x[0][0]===L0&&has(x[1])),3),bad=S(BIW.filter(x=>x[0][0]!==L0&&has(x[1])),(c.L<=2?6:9)-good.length);
  return {jenis:'warna',arahan:`Circle and colour the pictures that begin with "${L0}".`,item:shuf([...good.map(x=>({label:x[0],o:x[1],betul:true})),...bad.map(x=>({label:x[0],o:x[1],betul:false}))])}}
 case 'surih':return {jenis:'surih',arahan:'Trace the word.',teks:w[0],jawapan:w[0]};
 default:return {jenis:'jawab',arahan:'Look and write the word.',gambar:[{o:w[1],n:1}],jawapan:w[0]}}}

/* Cerita (BM) */
const STO=[['kedai','membeli',[['roti','bread'],['susu','milk'],['kek','cake'],['epal','apple'],['pisang','banana'],['telur','egg']]],['taman','melihat',[['bunga','flower'],['rama-rama','butterfly'],['burung','bird'],['itik','duck'],['pokok','tree'],['arnab','rabbit']]],['pantai','bermain dengan',[['bola','ball'],['perahu','boat'],['payung','umbrella'],['topi','hat'],['ikan','fish']]]];
function story(c){if(c.story)return c.story;const [pl,vb,items]=R(STO),teman=R(['ibu','ayah','kakak','abang']),nm=(c.I.bt&&c.I.bt.watak)||R(NAMES),xs=S(items,2);
 c.story={pl,vb,items,teman,nm,xs,text:`${nm} pergi ke ${pl} bersama ${teman}. Di sana, ${nm} ${vb} ${xs[0][0]} dan ${xs[1][0]}. ${nm} berasa gembira.`};return c.story}
function CER(c,j){const s=story(c),no=NOPT(c.L);switch(j){
 case 'pilihan':return R([{jenis:'pilihan',arahan:'Siapakah watak dalam cerita? Bulatkan.',pilihan:txtOpts(s.nm,NAMES.concat(['Hakimi']),no),jawapan:s.nm},{jenis:'pilihan',arahan:`${s.nm} pergi bersama siapa? Bulatkan.`,pilihan:txtOpts(s.teman,['ibu','ayah','kakak','abang'],no),jawapan:s.teman}]);
 case 'warna':{const lain=S(STO.filter(x=>x[0]!==s.pl).flatMap(x=>x[2]),(c.L<=2?6:9)-2);return {jenis:'warna',arahan:`Bulatkan dan warnakan apa yang ${s.nm} ${s.vb.replace(' dengan','')} dalam cerita.`,item:shuf([...s.xs.map(x=>({label:x[0],o:x[1],betul:true})),...lain.map(x=>({label:x[0],o:x[1],betul:false}))])}}
 case 'isi':return {jenis:'isi',arahan:'Lengkapkan ayat daripada cerita.',teks:`${s.nm} pergi ke ___.`,jawapan:s.pl};
 case 'padan':{const xs=S(s.items,c.L<=1?3:4);return {jenis:'padan',arahan:'Padankan gambar dengan perkataan.',kiri:xs.map(x=>x[1]+':1'),kanan:xs.map(x=>x[0]),kiri_gambar:true}}
 case 'surih':return {jenis:'surih',arahan:'Surih nama watak.',teks:s.nm,jawapan:s.nm};
 default:return {jenis:'jawab',arahan:'Bagaimanakah perasaan watak dalam cerita?',jawapan:'gembira'}}}

/* Huruf hijaiyah (nama huruf dalam rumi) */
function HJ(c,j){const N=c.L<=1?10:c.L===2?20:HIJ.length,i=rnd(N-3);switch(j){
 case 'pilihan':return {jenis:'pilihan',arahan:'Bulatkan jawapan.',teks:`Huruf selepas ${HIJ[i]} ialah ___.`,pilihan:txtOpts(HIJ[i+1],HIJ.slice(0,N),NOPT(c.L)),jawapan:HIJ[i+1]};
 case 'isi':return {jenis:'isi',arahan:'Lengkapkan susunan huruf hijaiyah.',teks:`${HIJ[i]}, ${HIJ[i+1]}, ___, ${HIJ[i+3]}`,jawapan:HIJ[i+2]};
 case 'padan':{const xs=S(range(0,N-1),c.L<=1?3:4).sort((a,b)=>a-b);return {jenis:'padan',arahan:'Padankan urutan dengan nama huruf.',kiri:xs.map(x=>`Huruf ke-${x+1}`),kanan:xs.map(x=>HIJ[x])}}
 case 'surih':return {jenis:'surih',arahan:'Surih nama huruf.',teks:HIJ.slice(i,i+3).join('  '),jawapan:HIJ.slice(i,i+3).join(', ')};
 case 'jawab':return R([{jenis:'jawab',arahan:'Tulis nama huruf hijaiyah yang pertama.',jawapan:'alif'},{jenis:'jawab',arahan:'Tulis nama huruf hijaiyah yang terakhir.',jawapan:'ya'},{jenis:'jawab',arahan:`Tulis nama huruf sebelum ${HIJ[i+1]}.`,jawapan:HIJ[i]}]);
 default:return null}}

/* Objek / fakta (subjek lain) */
function OBJ(c,j){const w=c.t.ws,no=NOPT(c.L),moral=!!w.moral;
 const set=(w.set||[]).filter(x=>has(x[1])),lain=(w.lain||[]).filter(x=>has(x[1])),all=set.concat(lain);
 const pf=()=>{const f=R(w.fakta);return {jenis:'pilihan',arahan:'Bulatkan jawapan yang betul.',teks:f[0],pilihan:f[1].length<=2?f[1].slice():txtOpts(f[2],f[1],Math.min(no,f[1].length)),jawapan:f[2]}};
 switch(j){
 case 'warna':{if(w.warnaLabel){const xs=S(set,c.L<=2?3:6);return {jenis:'warna',arahan:'Warnakan gambar mengikut warna yang ditulis.',item:xs.map(x=>({label:x[0],o:x[1],betul:true})),jawapan:'Warna mengikut label'}}
  if(set.length<1||lain.length<1||!w.kategori)return null;const k=Math.min(set.length,c.L<=2?3:4),n=Math.min(lain.length,(c.L<=2?6:9)-k);
  return {jenis:'warna',arahan:moral?`Bulatkan dan warnakan hati bagi ${w.kategori}.`:`Bulatkan dan warnakan ${w.kategori}.`,item:shuf([...S(set,k).map(x=>({label:x[0],o:moral?'heart':x[1],betul:true})),...S(lain,n).map(x=>({label:x[0],o:moral?'heart':x[1],betul:false}))])}}
 case 'pilihan':{if(w.fakta&&w.fakta.length&&(Math.random()<.65||moral||all.length<3))return pf();
  if(all.length<3)return null;const x=R(all);return {jenis:'pilihan',arahan:'Apakah nama gambar ini? Bulatkan.',gambar:[{o:x[1],n:1}],pilihan:txtOpts(x[0],all.map(y=>y[0]),no),jawapan:x[0]}}
 case 'padan':{if(w.gpasang){const gp=(w.gp||w.pasangan).filter(x=>has(x[0].split(':')[0]));if(gp.length>=2)return {jenis:'padan',arahan:'Padankan gambar dengan perkataan.',kiri:gp.map(x=>x[0]),kanan:gp.map(x=>x[1]),kiri_gambar:true}}
  if(w.pasangan&&w.pasangan.length>=2){const seen=new Set(),ps=[];for(const x of shuf(w.pasangan))if(!seen.has(x[1])){seen.add(x[1]);ps.push(x)}const xs=ps.slice(0,c.L<=1?3:4);if(xs.length>=2)return {jenis:'padan',arahan:'Padankan dengan betul.',kiri:xs.map(x=>x[0]),kanan:xs.map(x=>x[1])}}
  if(!moral&&all.length>=3){const xs=S(all,c.L<=1?3:4);return {jenis:'padan',arahan:'Padankan gambar dengan perkataan.',kiri:xs.map(x=>x[1]+':1'),kanan:xs.map(x=>x[0]),kiri_gambar:true}}return null}
 case 'isi':{if(w.isi&&w.isi.length){const x=R(w.isi);return {jenis:'isi',arahan:'Lihat gambar. Lengkapkan ayat.',gambar:x[2]&&has(x[2])?[{o:x[2],n:1}]:[],teks:x[0],jawapan:x[1]}}
  const fs=(w.fakta||[]).filter(f=>/___/.test(f[0]));if(fs.length){const f=R(fs);return {jenis:'isi',arahan:'Lengkapkan ayat.',teks:f[0],jawapan:f[2]}}
  if(!moral&&set.length){const x=R(set);return {jenis:'isi',arahan:'Lihat gambar. Lengkapkan.',gambar:[{o:x[1],n:1}],teks:'Ini ___.',jawapan:x[0]}}return null}
 case 'surih':{if(w.surih&&w.surih.length){const s=R(w.surih);return {jenis:'surih',arahan:'Surih.',teks:s,jawapan:s}}
  const xs=S(set.length?set:all,2).map(x=>x[0]);if(!xs.length||moral)return null;const s=xs.join('  ');return {jenis:'surih',arahan:'Surih perkataan.',teks:s,jawapan:s}}
 default:{if(w.jawab&&w.jawab.length)return {jenis:'jawab',arahan:R(w.jawab),jawapan:'(jawapan murid)'};
  if(!moral&&all.length){const x=R(set.length?set:all);return {jenis:'jawab',arahan:'Tulis nama gambar.',gambar:[{o:x[1],n:1}],jawapan:x[0]}}
  if(w.fakta&&w.fakta.length){const f=R(w.fakta.filter(f=>/___/.test(f[0]))||w.fakta)||w.fakta[0];return {jenis:'jawab',arahan:'Jawab soalan.',teks:f[0],jawapan:f[2]}}return null}}}

const MAKER={math:MT,bm:BM,bi:BI,obj:OBJ,cerita:CER,hijaiyah:HJ};
const keyOf=q=>[q.jenis,q.arahan,q.teks,JSON.stringify(q.gambar||[]),(q.item||[]).map(i=>i.label).join('|'),(q.kiri||[]).join('|')].join('#');
function ctxOf(I,ws){const t=topic(I);const L=I.wsObj?lvlG(I.wsObj.aras):({'Pra-asas':1,'Asas':2,'Pertengahan':3,'Lanjutan':4}[I.aras]||2);
 return {I,t,L,sp:String(I.sp||'').toLowerCase()+' '+String(I.sk||'').toLowerCase(),mi:minatOf(I),names:((I.bt&&I.bt.watak)?[I.bt.watak]:[]).concat(NAMES),story:ws&&ws._story||null}}
function finishQ(q,c){if(!q)return q;
 if(q.jenis==='padan'&&q._v!==undefined){const v=q.kiri.map(x=>x.split(':')[0].replace('rm',''));q.kanan=v.map(x=>q._v?({1:'satu ringgit',5:'lima ringgit',10:'sepuluh ringgit'}[x]):'RM'+x);delete q._v}
 if(q.jenis==='padan'&&!q.jawapan)q.jawapan=q.kiri.map((x,i)=>(q.kiri_gambar?(c.t.fam==='bi'?'picture ':'gambar ')+(i+1):x)+' = '+q.kanan[i]).join(', ');
 if(q.jenis==='warna'&&!q.jawapan)q.jawapan=q.item.filter(i=>i.betul).map(i=>i.label).join(', ');
 return q}
function makeQ(c,j,used){const fn=MAKER[c.t.ws.type]||OBJ;for(let k=0;k<12;k++){let q=null;try{q=finishQ(fn(c,j),c)}catch(e){q=null}if(!q)return null;const key=keyOf(q);if(!used.has(key)){used.add(key);return q}}return null}
function ws(I){const c=ctxOf(I),t=c.t,en=t.fam==='bi';
 const allowed=(I.jenis&&I.jenis.length?I.jenis:['warna','pilihan','padan']);
 const order=['warna','pilihan','padan','isi','surih','jawab'].filter(j=>allowed.includes(j));
 const bil=Math.max(3,Math.min(10,+I.bil||5)),soalan=[],used=new Set();
 for(let i=0;soalan.length<bil&&i<bil*4;i++){const j=order[i%order.length];let q=makeQ(c,j,used);
  if(!q)for(const j2 of order){q=makeQ(c,j2,used);if(q)break}
  if(!q)for(const j2 of ['pilihan','isi','jawab','surih']){q=makeQ(c,j2,used);if(q)break}
  if(q)soalan.push(q)}
 const P=parseSP(I.sp,I.sk,en),ks=mainKat(I),G=I.guide||{};
 const contoh=(I.akom||[]).some(a=>/contoh/.test(a));
 let arahan=t.ws.type==='cerita'?`Dengar cerita guru: "${story(c).text}"`:en?R(['Read with your teacher. Colour the pictures when you finish.','Do your best. You can do it!']):(I.bt&&I.bt.watak&&t.fam==='bm'?`Jom bantu ${I.bt.watak}! Jawab dan warnakan.`:R(['Baca arahan bersama guru. Warnakan gambar selepas menjawab.','Jawab dengan teliti. Kamu boleh!']));
 if(contoh)arahan+=en?' Question 1 is done with the teacher as an example.':' Soalan 1 dibuat bersama guru sebagai contoh.';
 const nota=[`Mulakan dengan ${t.konkrit} sebelum murid menjawab.`];
 if(ks[0]&&G[ks[0]])nota.push(`${ks[0]}: ${G[ks[0]]}.`);
 if(ks[1]&&G[ks[1]])nota.push(`${ks[1]}: ${G[ks[1]]}.`);
 if(t.ws.type==='hijaiyah')nota.push('Tunjukkan bentuk huruf hijaiyah sebenar pada kad semasa murid menjawab.');
 nota.push('Benarkan murid mewarna gambar selepas menjawab sebagai ganjaran.');
 const pm=PEM[t.fam]||['bimbingan individu dengan bahan konkrit','tugasan tambahan aras lebih tinggi'];
 const out={tajuk:R(t.tajuk),arahan_umum:arahan,objektif:I.wsObj?I.wsObj.teks:(en?`Pupils can ${lc(c.L<=1?P.easy:P.full)} correctly.`:`Murid dapat ${lc(c.L<=1?P.easy:P.full)} dengan betul.`),soalan,nota_guru:nota.slice(0,4),pengukuhan:`Ulang aktiviti: ${t.mudah}.`,pengayaan:uc(pm[1])+'.'};
 if(c.story)out._story=c.story;return out}
function oneQ(I,cur,i){const c=ctxOf(I,cur);const used=new Set((cur.soalan||[]).map(keyOf));
 const allowed=(I.jenis&&I.jenis.length?I.jenis:['warna','pilihan','padan']);
 const want=i!=null&&cur.soalan[i]?[cur.soalan[i].jenis,...shuf(allowed)]:shuf(allowed);
 for(const j of want.concat(['pilihan','isi','jawab','padan','surih','warna'])){const q=makeQ(c,j,used);if(q)return q}return null}
window.ENG={rph,ws,oneQ,topic,parseSP,_ctx:ctxOf};
})();
