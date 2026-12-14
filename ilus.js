/* Perpustakaan gambar garis hitam-putih untuk diwarna (tanpa AI).
   Setiap gambar: viewBox 0 0 120 120, garis hitam, isi putih. */
(function(){
const W=b=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="#fff" stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const D='fill="#000"';
const L={
book:`<path d="M14 30L60 38l46-8v64l-46 8-46-8z"/><path d="M60 38v64"/><path d="M24 46l26 4M24 58l26 4M24 70l26 4M70 50l26-4M70 62l26-4M70 74l26-4" stroke-width="2"/>`,
hat:`<path d="M24 76c0-28 16-46 36-46s36 18 36 46z"/><path d="M60 30v46M42 36c-6 10-8 24-8 40M78 36c6 10 8 24 8 40" stroke-width="2"/><path d="M14 76h92v10H14z"/><circle cx="60" cy="26" r="6"/>`,
shirt:`<path d="M44 16L14 30l10 26 14-6v54h44V50l14 6 10-26-30-14c-2 8-8 13-16 13s-14-5-16-13z"/><path d="M60 29v75" stroke-width="2"/><circle cx="66" cy="44" r="2.5" ${D}/><circle cx="66" cy="60" r="2.5" ${D}/><circle cx="66" cy="76" r="2.5" ${D}/><circle cx="66" cy="92" r="2.5" ${D}/>`,
table:`<rect x="20" y="52" width="8" height="52"/><rect x="92" y="52" width="8" height="52"/><rect x="10" y="40" width="100" height="14" rx="3"/><path d="M28 64h64" stroke-width="2"/>`,
chair:`<rect x="30" y="72" width="7" height="36"/><rect x="77" y="72" width="7" height="36"/><rect x="32" y="12" width="48" height="54" rx="6"/><path d="M40 28h32M40 40h32" stroke-width="2"/><rect x="24" y="62" width="66" height="12" rx="3"/>`,
spoon:`<path d="M55 54h10l2 50c0 6-14 6-14 0z"/><ellipse cx="60" cy="32" rx="17" ry="24"/><ellipse cx="60" cy="30" rx="9" ry="15" stroke-width="2"/>`,
fork:`<path d="M55 56h10l2 48c0 6-14 6-14 0z"/><path d="M44 12v30c0 10 7 16 16 16s16-6 16-16V12"/><path d="M55 12v30M65 12v30" stroke-width="2"/>`,
bread:`<path d="M22 58c-14-30 90-30 76 0-3 3-5 6-5 10v32c0 4-2 6-6 6H33c-4 0-6-2-6-6V68c0-4-2-7-5-10z"/><path d="M42 72c4 4 9 4 13 0M64 84c4 4 9 4 13 0M44 92c3 3 7 3 10 0" stroke-width="2"/>`,
milk:`<rect x="46" y="10" width="28" height="10"/><path d="M36 44l10-24h28l10 24v62H36z"/><path d="M36 44h48"/><path d="M60 58c8 10 12 16 12 22a12 12 0 0 1-24 0c0-6 4-12 12-22z"/>`,
flower:`<path d="M60 64v44"/><path d="M60 94c-10-12-26-10-28-2 8 7 22 7 28 2zM60 86c10-12 26-10 28-2-8 7-22 7-28 2z"/><circle cx="60" cy="22" r="13"/><circle cx="82" cy="38" r="13"/><circle cx="74" cy="62" r="13"/><circle cx="46" cy="62" r="13"/><circle cx="38" cy="38" r="13"/><circle cx="60" cy="44" r="12"/>`,
butterfly:`<path d="M60 42c-10-26-48-28-46-4 2 16 26 22 46 18z"/><path d="M60 42c10-26 48-28 46-4-2 16-26 22-46 18z"/><path d="M60 58c-16 0-38 10-32 28 6 12 26 4 32-12z"/><path d="M60 58c16 0 38 10 32 28-6 12-26 4-32-12z"/><circle cx="34" cy="38" r="7"/><circle cx="86" cy="38" r="7"/><path d="M57 34l-9-18M63 34l9-18" stroke-width="2"/><ellipse cx="60" cy="60" rx="6" ry="28"/>`,
turtle:`<path d="M100 70c10-6 18-2 18 6s-10 10-18 6"/><circle cx="110" cy="74" r="1.8" ${D}/><path d="M28 76v14h12V76M80 76v14h12V76"/><path d="M8 76l10-4"/><path d="M18 78c0-30 18-46 42-46s42 16 42 46z"/><path d="M40 78l6-22h28l6 22M46 56l-8-16M74 56l8-16M60 34v22" stroke-width="2"/>`,
pumpkin:`<path d="M60 34c-2-12 2-18 12-22" fill="none"/><ellipse cx="60" cy="70" rx="46" ry="34"/><path d="M60 36c-16 0-20 68 0 68M60 36c16 0 20 68 0 68M38 40c-14 6-16 56 0 62M82 40c14 6 16 56 0 62" stroke-width="2" fill="none"/>`,
rope:`<path d="M22 34c8 96 68 96 76 0" fill="none"/><rect x="14" y="10" width="15" height="28" rx="7"/><rect x="91" y="10" width="15" height="28" rx="7"/>`,
teapot:`<path d="M90 62c18-2 18 26 0 28" fill="none"/><path d="M32 66L10 46l5-5 19 15"/><path d="M30 64c0-26 60-26 60 0v18c0 14-12 22-30 22s-30-8-30-22z"/><path d="M40 50c6-8 34-8 40 0" stroke-width="2"/><circle cx="60" cy="38" r="5"/>`,
rice:`<path d="M44 98h32l-3 10H47z"/><path d="M16 60c0-22 88-22 88 0"/><path d="M12 60h96c0 26-20 40-48 40S12 86 12 60z"/><path d="M34 52h4M48 46h4M62 44h4M76 48h4M88 54h4M42 56h4M70 54h4" stroke-width="2"/>`,
eye:`<path d="M60 26v-12M38 30l-7-9M82 30l7-9" stroke-width="2"/><path d="M8 60c26-38 78-38 104 0-26 38-78 38-104 0z"/><circle cx="60" cy="60" r="19"/><circle cx="60" cy="60" r="8" ${D}/>`,
'happy face':`<circle cx="60" cy="60" r="48"/><circle cx="42" cy="48" r="5" ${D}/><circle cx="78" cy="48" r="5" ${D}/><path d="M34 68c12 20 40 20 52 0" fill="none"/>`,
'sad face':`<circle cx="60" cy="60" r="48"/><circle cx="42" cy="48" r="5" ${D}/><circle cx="78" cy="48" r="5" ${D}/><path d="M38 88c12-16 32-16 44 0" fill="none"/>`,
tooth:`<path d="M28 22c10-8 22 0 32 0s22-8 32 0c12 10 6 36 0 48-4 10-4 36-12 36s-8-26-20-26-12 26-20 26-8-26-12-36c-6-12-12-38 0-48z"/><path d="M40 34c4-4 10-4 14 0" stroke-width="2" fill="none"/>`,
cat:`<path d="M26 36l6-26 18 16h20l18-16 6 26c8 12 8 30 0 42-8 14-24 22-34 22s-26-8-34-22c-8-12-8-30 0-42z"/><path d="M34 20l4 12M86 20l-4 12" stroke-width="2"/><circle cx="46" cy="56" r="5" ${D}/><circle cx="74" cy="56" r="5" ${D}/><path d="M55 68h10l-5 6z"/><path d="M60 74c-2 6-10 6-12 1M60 74c2 6 10 6 12 1" fill="none"/><path d="M12 62l26 4M12 76l26-4M108 62l-26 4M108 76l-26-4" stroke-width="2"/>`,
fish:`<path d="M90 60l22-22v44z"/><path d="M12 60c18-28 58-34 82 0-24 34-64 28-82 0z"/><circle cx="32" cy="56" r="4" ${D}/><path d="M48 42c8 8 8 28 0 36M62 42c8 8 8 28 0 36M76 46c6 6 6 22 0 28" stroke-width="2" fill="none"/><path d="M40 30c6-8 18-10 26-4" fill="none"/>`,
bird:`<path d="M20 64L4 50l4 26z"/><path d="M46 92v16M60 92v16M40 108h12M54 108h12" stroke-width="2"/><ellipse cx="52" cy="68" rx="34" ry="26"/><path d="M34 62c10-8 32-8 38 4-10 12-30 12-38-4z"/><circle cx="84" cy="44" r="18"/><path d="M100 40l16 6-16 6z"/><circle cx="88" cy="40" r="3" ${D}/>`,
duck:`<path d="M4 112c10-6 18-6 28 0s18 6 28 0 18-6 28 0 18 6 28 0" fill="none" stroke-width="2"/><path d="M10 62c10 2 18-2 28-6 22-6 52-4 64 10 6 24-14 40-44 40S6 90 10 62z"/><path d="M40 72c10-6 28-4 34 6-10 8-26 6-34-6z"/><path d="M86 36c10-2 22 0 26 6-6 6-18 6-26 2z"/><circle cx="74" cy="38" r="17"/><circle cx="78" cy="34" r="3" ${D}/>`,
chicken:`<path d="M48 92v16M64 92v16M42 108h12M58 108h12" stroke-width="2"/><path d="M26 58c-12-6-16-24-8-30 4 10 10 16 16 20"/><ellipse cx="56" cy="68" rx="34" ry="28"/><path d="M40 64c10-8 28-6 32 6-10 10-26 8-32-6z"/><path d="M76 22c0-8 6-10 8-4 2-8 10-8 10 0 4-4 9 0 6 6z"/><circle cx="84" cy="38" r="16"/><path d="M98 34l13 5-13 5z"/><path d="M96 46c2 7-2 11-7 9"/><circle cx="88" cy="34" r="3" ${D}/>`,
rabbit:`<ellipse cx="46" cy="26" rx="9" ry="24"/><ellipse cx="74" cy="26" rx="9" ry="24"/><path d="M46 12v26M74 12v26" stroke-width="2"/><ellipse cx="60" cy="98" rx="30" ry="18"/><circle cx="60" cy="60" r="26"/><circle cx="50" cy="56" r="4" ${D}/><circle cx="70" cy="56" r="4" ${D}/><path d="M56 66h8l-4 5z"/><path d="M60 71v6M30 62l16 4M30 72l16-2M90 62l-16 4M90 72l-16-2" stroke-width="2"/>`,
egg:`<path d="M60 10c22 0 38 38 38 62 0 22-16 38-38 38S22 94 22 72c0-24 16-62 38-62z"/><path d="M40 70c0-10 4-20 10-26" stroke-width="2" fill="none"/>`,
banana:`<path d="M22 28c-6 42 20 74 64 76 12 0 20-6 22-12-30 2-62-20-66-64z"/><path d="M22 28l-4-12 9-2 3 13"/><path d="M34 42c4 26 26 48 52 54" stroke-width="2" fill="none"/>`,
orange:`<path d="M60 22c-12-12-26-6-30 2 12 6 22 4 30-2z"/><circle cx="60" cy="66" r="42"/><path d="M60 24c0-8 4-12 10-14" fill="none"/><circle cx="42" cy="58" r="1.6" ${D}/><circle cx="76" cy="52" r="1.6" ${D}/><circle cx="68" cy="82" r="1.6" ${D}/><circle cx="46" cy="84" r="1.6" ${D}/><circle cx="84" cy="74" r="1.6" ${D}/>`,
cake:`<path d="M60 12c7 7 7 13 0 16-7-3-7-9 0-16z"/><rect x="56" y="30" width="8" height="26"/><rect x="20" y="56" width="80" height="46" rx="4"/><path d="M20 70c8 9 18 9 26 0 8 9 20 9 28 0 8 9 18 9 26 0" fill="none"/><path d="M10 102h100"/>`,
cup:`<path d="M84 48c20 0 20 32-4 32" fill="none"/><path d="M24 34h60l-6 68H30z"/><path d="M40 12c-6 6 6 10 0 16M56 12c-6 6 6 10 0 16M72 12c-6 6 6 10 0 16" stroke-width="2" fill="none"/>`,
plate:`<ellipse cx="60" cy="64" rx="52" ry="30"/><ellipse cx="60" cy="64" rx="34" ry="18"/>`,
bowl:`<path d="M44 94h32l-4 12H48z"/><path d="M10 50h100c0 30-22 48-50 48S10 80 10 50z"/><ellipse cx="60" cy="50" rx="50" ry="9"/>`,
toothbrush:`<rect x="8" y="72" width="78" height="12" rx="6"/><rect x="80" y="68" width="32" height="18" rx="5"/><rect x="82" y="44" width="28" height="24" rx="2"/><path d="M89 44v24M96 44v24M103 44v24" stroke-width="2"/>`,
soap:`<circle cx="34" cy="34" r="11"/><circle cx="58" cy="24" r="8"/><circle cx="80" cy="36" r="10"/><rect x="16" y="52" width="88" height="46" rx="18"/><path d="M34 72c10-6 24-6 34 0" stroke-width="2" fill="none"/>`,
towel:`<path d="M12 16h96" stroke-width="5"/><rect x="24" y="16" width="72" height="94" rx="4"/><path d="M24 84h72M24 94h72" stroke-width="2"/><path d="M24 30h72" stroke-width="2"/>`,
comb:`<path d="M18 60v42M28 60v42M38 60v42M48 60v42M58 60v42M68 60v42M78 60v42M88 60v42M98 60v42"/><rect x="10" y="38" width="100" height="22" rx="6"/>`,
shoe:`<path d="M10 84h100v12c0 4-2 6-6 6H16c-4 0-6-2-6-6z"/><path d="M10 84c0-16 4-42 10-50h22c4 12 18 18 34 20 20 2 34 10 34 24v6z"/><path d="M44 52l10 8M54 48l10 8M64 52l8 6" stroke-width="2"/>`,
sock:`<path d="M40 10h36v56l24 18c10 8 4 28-12 22L46 92c-6-4-6-8-6-14z"/><path d="M40 22h36M40 30h36" stroke-width="2"/><path d="M88 98c0-6 4-10 10-10" stroke-width="2" fill="none"/>`,
trousers:`<path d="M30 12h60l10 96H70L60 48 50 108H20z"/><path d="M30 26h60" stroke-width="2"/><path d="M60 26v22" stroke-width="2"/>`,
umbrella:`<path d="M60 60v40c0 10-14 10-14 0" fill="none"/><path d="M10 62c0-28 22-50 50-50s50 22 50 50c-8-7-18-7-25 0-7-7-18-7-25 0-7-7-18-7-25 0-7-7-17-7-25 0z"/><path d="M60 12c-14 12-16 32-15 50M60 12c14 12 16 32 15 50" stroke-width="2" fill="none"/><path d="M60 12V6"/>`,
bag:`<path d="M42 32c0-26 36-26 36 0" fill="none"/><rect x="20" y="30" width="80" height="80" rx="14"/><rect x="32" y="62" width="56" height="32" rx="6"/><path d="M32 74h56" stroke-width="2"/>`,
pencil:`<path d="M24 80L86 18l16 16-62 62z"/><path d="M24 80l-8 24 24-8z"/><path d="M16 104l3-10 7 7z" ${D}/><path d="M86 18l6-6c3-3 7-3 10 0l6 6c3 3 3 7 0 10l-6 6"/><path d="M80 24l16 16" stroke-width="2"/>`,
crayon:`<path d="M44 40l16-28 16 28z"/><rect x="44" y="40" width="32" height="70" rx="3"/><path d="M44 54h32M44 96h32" stroke-width="2"/><path d="M52 66h16v20H52z" stroke-width="2"/>`,
scissors:`<path d="M46 76l44-66-6 32-26 36"/><path d="M74 76L30 10l6 32 26 36"/><circle cx="34" cy="90" r="15"/><circle cx="86" cy="90" r="15"/><circle cx="34" cy="90" r="6"/><circle cx="86" cy="90" r="6"/><circle cx="60" cy="62" r="3" ${D}/>`,
glue:`<path d="M54 30l4-20h4l4 20"/><path d="M46 44V30h28v14"/><rect x="34" y="44" width="52" height="64" rx="9"/><rect x="44" y="62" width="32" height="26" rx="4" stroke-width="2"/>`,
ruler:`<rect x="8" y="42" width="104" height="34" rx="3"/><path d="M18 42v14M28 42v9M38 42v14M48 42v9M58 42v14M68 42v9M78 42v14M88 42v9M98 42v14" stroke-width="2"/>`,
house:`<rect x="78" y="22" width="11" height="22"/><path d="M12 60L60 18l48 42"/><path d="M24 52v56h72V52"/><rect x="50" y="76" width="20" height="32"/><rect x="30" y="62" width="14" height="14"/><rect x="76" y="62" width="14" height="14"/><path d="M37 62v14M30 69h14M83 62v14M76 69h14" stroke-width="2"/>`,
tree:`<path d="M50 70h20v38H50z"/><path d="M60 10c-18 0-28 14-26 26-14 4-18 22-8 32 8 8 20 6 26 2 4 6 12 8 16 2 6 6 20 4 24-6 8-10 2-26-10-28 2-14-8-28-22-28z"/><path d="M60 70V56M60 60l-8-8" stroke-width="2" fill="none"/>`,
sun:`<path d="M60 6v18M60 96v18M6 60h18M96 60h18M22 22l13 13M85 85l13 13M22 98l13-13M85 35l13-13"/><circle cx="60" cy="60" r="26"/><circle cx="51" cy="55" r="3" ${D}/><circle cx="69" cy="55" r="3" ${D}/><path d="M50 67c6 7 14 7 20 0" fill="none"/>`,
moon:`<path d="M78 12c-28 4-46 26-46 48s18 44 46 48c-32 10-66-14-66-48S46 2 78 12z"/><path d="M96 34l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>`,
cloud:`<path d="M28 86c-16 0-22-20-8-28-2-18 18-28 30-18 6-18 34-18 38 2 16-4 28 10 22 24 12 4 8 20-4 20z"/>`,
leaf:`<path d="M18 102C18 52 50 18 106 14c0 54-34 88-88 88z"/><path d="M18 102L84 36M48 72l-4-18M48 72l18 4M66 54l-2-14M66 54l14 2" stroke-width="2" fill="none"/>`,
bus:`<rect x="8" y="24" width="104" height="68" rx="8"/><path d="M8 62h104" stroke-width="2"/><rect x="16" y="32" width="20" height="22" rx="2"/><rect x="42" y="32" width="20" height="22" rx="2"/><rect x="68" y="32" width="20" height="22" rx="2"/><rect x="94" y="32" width="12" height="42" rx="2"/><circle cx="30" cy="94" r="11"/><circle cx="88" cy="94" r="11"/><circle cx="30" cy="94" r="4"/><circle cx="88" cy="94" r="4"/>`,
boat:`<path d="M58 74V10"/><path d="M62 14l34 52H62z"/><path d="M54 22L24 66h30z"/><path d="M6 74h108l-16 28H22z"/><path d="M4 112c10-5 18-5 28 0s18 5 28 0 18-5 28 0 18 5 28 0" fill="none" stroke-width="2"/>`,
bicycle:`<circle cx="26" cy="80" r="20"/><circle cx="94" cy="80" r="20"/><path d="M26 80l20-34h36l12 34M46 46l16 34 20-34M62 80L44 40M36 40h16M80 34l2 12M74 34h14" fill="none"/><circle cx="62" cy="80" r="4"/>`,
drum:`<path d="M30 6l22 30M92 8L70 36" stroke-width="5"/><path d="M20 44v42c0 8 18 14 40 14s40-6 40-14V44"/><path d="M20 52l18 42M40 58l20 42M60 60l20 40M80 58l18 34" stroke-width="2"/><ellipse cx="60" cy="44" rx="40" ry="14"/>`,
bell:`<path d="M56 14V8h8v6"/><circle cx="60" cy="98" r="9"/><path d="M60 14c-20 0-30 18-30 40v24l-12 12h84L90 78V54c0-22-10-40-30-40z"/><path d="M40 60c0-12 4-22 12-28" stroke-width="2" fill="none"/>`,
guitar:`<path d="M60 48c-18 0-26 10-22 24-14 6-16 34 22 36 38-2 36-30 22-36 4-14-4-24-22-24z"/><rect x="54" y="10" width="12" height="64"/><rect x="50" y="2" width="20" height="12" rx="2"/><circle cx="60" cy="84" r="9"/><path d="M50 98h20" stroke-width="4"/><path d="M57 14v80M63 14v80" stroke-width="1"/>`,
broom:`<path d="M60 6v62" stroke-width="6"/><path d="M48 66h24l18 42H30z"/><path d="M40 84l-6 22M50 82l-4 24M60 82v24M70 82l4 24M80 84l6 22" stroke-width="2"/>`,
dustbin:`<path d="M50 24v-8h20v8"/><path d="M26 34h68l-8 74H34z"/><rect x="20" y="24" width="80" height="10" rx="3"/><path d="M46 46l2 50M60 46v50M74 46l-2 50" stroke-width="2"/>`,
bed:`<rect x="10" y="28" width="16" height="78" rx="3"/><rect x="94" y="50" width="16" height="56" rx="3"/><rect x="26" y="62" width="68" height="26"/><rect x="28" y="46" width="28" height="16" rx="7"/><path d="M56 62c10-8 28-8 38 0"/>`,
pillow:`<path d="M16 32c10-6 78-6 88 0 6 18 6 36 0 54-10 6-78 6-88 0-6-18-6-36 0-54z"/><path d="M30 48c10 6 50 6 60 0M30 72c10-6 50-6 60 0" stroke-width="2" fill="none"/>`,
lamp:`<path d="M60 58v36"/><path d="M36 106c0-16 48-16 48 0z"/><path d="M38 16h44l14 42H24z"/>`,
door:`<rect x="28" y="8" width="64" height="104" rx="2"/><rect x="38" y="20" width="34" height="36" rx="2"/><rect x="38" y="64" width="34" height="38" rx="2"/><circle cx="82" cy="62" r="4" ${D}/>`,
key:`<path d="M54 54h56v12H98v12H86V66h-8v10H66V66H54z"/><circle cx="34" cy="60" r="22"/><circle cx="34" cy="60" r="8"/>`,
mosque:`<rect x="6" y="44" width="12" height="64"/><path d="M6 44l6-16 6 16z"/><rect x="102" y="44" width="12" height="64"/><path d="M102 44l6-16 6 16z"/><path d="M60 26v-8"/><path d="M60 18c-6-2-6-10 0-12-3 3-3 9 0 12z"/><path d="M28 64c0-30 64-30 64 0z"/><rect x="22" y="64" width="76" height="44"/><path d="M52 108V88c0-10 16-10 16 0v20"/><path d="M32 80c0-6 10-6 10 0v8H32zM78 80c0-6 10-6 10 0v8H78z" stroke-width="2"/>`,
'prayer mat':`<path d="M26 112l-4 5M36 112l-2 5M46 112v5M56 112v5M66 112v5M76 112v5M86 112l2 5M94 112l4 5" stroke-width="2"/><rect x="26" y="8" width="68" height="104" rx="2"/><rect x="36" y="18" width="48" height="84"/><path d="M36 48c0-28 48-28 48 0" fill="none"/><path d="M48 70h24M48 82h24" stroke-width="2"/>`,
kettle:`<path d="M90 60c18 0 18 30 2 30" fill="none"/><path d="M30 82L8 58l6-5 20 20"/><path d="M28 100h64c4-32-2-52-32-52S24 68 28 100z"/><path d="M42 48c2-10 34-10 36 0" fill="none"/><circle cx="60" cy="36" r="5"/>`,
heart:`<path d="M60 104C24 78 10 58 12 40c2-18 20-28 34-22 6 2 10 6 14 12 4-6 8-10 14-12 14-6 32 4 34 22 2 18-12 38-48 64z"/><path d="M30 38c2-8 8-12 14-12" stroke-width="2" fill="none"/>`,
whistle:`<circle cx="98" cy="38" r="7"/><rect x="10" y="44" width="46" height="20" rx="3"/><circle cx="74" cy="70" r="30"/><circle cx="74" cy="70" r="9"/>`,
hoop:`<circle cx="60" cy="60" r="48"/><circle cx="60" cy="60" r="39"/><path d="M60 12v9M60 99v9M12 60h9M99 60h9M26 26l6 6M88 88l6 6M26 94l6-6M88 32l6-6" stroke-width="2"/>`,
'sports cone':`<path d="M48 16h24l20 78H28z"/><path d="M42 40h36M36 66h48" stroke-width="2"/><rect x="12" y="94" width="96" height="12" rx="3"/>`,
'watering can':`<path d="M38 46c0-16 34-16 34 0" fill="none"/><path d="M30 56c-20 0-20 34 0 34" fill="none"/><path d="M80 62l26-32 7 5-25 40"/><rect x="30" y="46" width="50" height="58" rx="4"/><path d="M106 30l6-6M110 34l8-2" stroke-width="2"/>`,
'potted plant':`<path d="M60 64V32"/><path d="M60 46c-16-2-26-14-24-26 14 0 24 10 24 26zM60 38c4-16 18-24 30-20-2 12-14 20-30 20z"/><path d="M34 70h52l-8 38H42z"/><rect x="28" y="62" width="64" height="12" rx="3"/>`,
bucket:`<path d="M24 42c0-36 72-36 72 0" fill="none"/><path d="M24 42h72l-10 66H34z"/><ellipse cx="60" cy="42" rx="36" ry="8"/><path d="M30 62h60" stroke-width="2"/>`,
paintbrush:`<rect x="54" y="6" width="12" height="60" rx="5"/><rect x="50" y="64" width="20" height="14"/><path d="M50 78h20c2 14-4 26-10 32-6-6-12-18-10-32z"/>`,
toilet:`<rect x="22" y="12" width="44" height="38" rx="4"/><path d="M18 54h84c0 20-14 32-32 34l4 20H44l4-20c-16-2-30-14-30-34z"/><path d="M28 54c6 10 56 10 66 0" stroke-width="2" fill="none"/>`,
watermelon:`<path d="M8 40h104c0 36-24 62-52 62S8 76 8 40z"/><path d="M18 40c0 30 18 50 42 50s42-20 42-50" fill="none"/><ellipse cx="40" cy="56" rx="2.5" ry="4" ${D}/><ellipse cx="60" cy="62" rx="2.5" ry="4" ${D}/><ellipse cx="80" cy="56" rx="2.5" ry="4" ${D}/><ellipse cx="50" cy="74" rx="2.5" ry="4" ${D}/><ellipse cx="70" cy="74" rx="2.5" ry="4" ${D}/>`,
feather:`<path d="M98 10C52 14 22 50 20 100c30-2 74-28 78-90z"/><path d="M12 110L86 26" fill="none"/><path d="M40 62l16 2M34 76l18 2M52 46l16 2M62 34l14 0" stroke-width="2"/>`,
candy:`<path d="M34 60L10 42v36zM86 60l24-18v36z"/><ellipse cx="60" cy="60" rx="28" ry="20"/><path d="M48 43l-6 34M62 40l-6 40M76 44l-6 32" stroke-width="2"/>`,
lemon:`<path d="M60 30c4-10 14-14 24-12-2 10-12 14-24 12z"/><path d="M12 64c4-10 10-12 16-12 8-22 56-22 64 0 6 0 12 2 16 12-4 10-10 12-16 12-8 22-56 22-64 0-6 0-12-2-16-12z"/><path d="M40 56c4-6 10-8 16-8" stroke-width="2" fill="none"/>`,
chili:`<path d="M84 26c2-10 8-15 16-15" fill="none"/><path d="M84 24c-8 10-6 18-2 26 10 30-18 64-70 62 40-14 56-36 56-60 0-10 4-24 16-28z"/><path d="M72 32c4-5 12-5 14 2" stroke-width="2" fill="none"/>`,
'salt shaker':`<path d="M40 42c0-28 40-28 40 0"/><path d="M40 42h40l6 66H34z"/><circle cx="52" cy="26" r="2" ${D}/><circle cx="60" cy="22" r="2" ${D}/><circle cx="68" cy="26" r="2" ${D}/><path d="M40 58h40" stroke-width="2"/>`,
hand:`<path d="M36 112V66L20 50c-6-6 2-14 8-8l14 12V24c0-8 12-8 12 0v26V16c0-8 12-8 12 0v34V22c0-8 12-8 12 0v30V32c0-8 12-8 12 0v42c0 22-12 38-32 38z"/>`,
circle:`<circle cx="60" cy="60" r="46"/>`,
square:`<rect x="16" y="16" width="88" height="88"/>`,
triangle:`<path d="M60 12l50 92H10z"/>`,
rectangle:`<rect x="6" y="30" width="108" height="60"/>`,
grapes:`<path d="M60 22c0-8 4-12 10-14" fill="none"/><path d="M62 20c6-10 22-10 28-2-10 8-22 8-28 2z"/><circle cx="46" cy="36" r="11"/><circle cx="68" cy="36" r="11"/><circle cx="36" cy="56" r="11"/><circle cx="58" cy="56" r="11"/><circle cx="80" cy="54" r="11"/><circle cx="46" cy="76" r="11"/><circle cx="68" cy="76" r="11"/><circle cx="58" cy="96" r="11"/>`,
carrot:`<path d="M70 30c-2-14 4-22 14-24M70 30c6-12 18-14 26-8M70 30c-10-8-22-6-28 2" fill="none"/><path d="M58 30c10-6 22 0 22 10 0 14-40 64-56 68-4-16 18-72 34-78z"/><path d="M46 54l10 4M38 72l10 4M50 44l8 2" stroke-width="2"/>`,
bottle:`<rect x="50" y="6" width="20" height="12" rx="2"/><path d="M50 18v14c-10 6-14 14-14 24v48c0 6 4 10 10 10h28c6 0 10-4 10-10V56c0-10-4-18-14-24V18"/><rect x="36" y="60" width="48" height="28" stroke-width="2"/>`,
clock:`<circle cx="60" cy="60" r="50"/><path d="M60 60V28M60 60l20 12"/><circle cx="60" cy="60" r="4" ${D}/><path d="M60 14v8M60 98v8M14 60h8M98 60h8" stroke-width="2"/>`,
frog:`<ellipse cx="60" cy="76" rx="40" ry="26"/><circle cx="40" cy="44" r="14"/><circle cx="80" cy="44" r="14"/><circle cx="40" cy="44" r="5" ${D}/><circle cx="80" cy="44" r="5" ${D}/><path d="M42 84c10 8 26 8 36 0" fill="none"/><path d="M20 98c-8 4-12 10-6 12h22M100 98c8 4 12 10 6 12H84"/>`,
cow:`<path d="M24 40l-14-8 4 14M96 40l14-8-4 14"/><path d="M30 36c0-14 60-14 60 0l4 30c2 20-14 34-34 34S24 86 26 66z"/><ellipse cx="60" cy="84" rx="22" ry="14"/><circle cx="52" cy="84" r="3" ${D}/><circle cx="68" cy="84" r="3" ${D}/><circle cx="46" cy="54" r="4" ${D}/><circle cx="74" cy="54" r="4" ${D}/><path d="M36 24c-6-6-6-14 0-16M84 24c6-6 6-14 0-16" fill="none"/>`,
};
/* orang (dinamik) */
function person(o){const h=o.adult?1:0.82,top=o.adult?6:24;
 const hair=o.f?`<path d="M42 ${top+22}c-6-22 42-22 36 0" fill="#000"/><path d="M40 ${top+20}c-10 6-10 22-2 28M80 ${top+20}c10 6 10 22 2 28" fill="none"/>`:`<path d="M44 ${top+16}c4-14 28-14 32 0-8-4-24-4-32 0z" fill="#000"/>`;
 const body=o.f?`<path d="M48 ${top+40}h24l20 ${o.adult?54:44}H28z"/>`:`<path d="M42 ${top+40}h36l4 ${o.adult?40:32}H38z"/><path d="M40 ${top+(o.adult?80:72)}h40l-2 ${o.adult?26:18}H64l-4-10-4 10H42z"/>`;
 const yb=o.f?top+40+(o.adult?54:44):top+(o.adult?106:90);
 return `<path d="M44 ${top+44}L28 ${top+68}M76 ${top+44}l16 24"/><path d="M50 ${yb}v${112-yb}M70 ${yb}v${112-yb}"/>${body}<circle cx="60" cy="${top+20}" r="16"/>${hair}<circle cx="54" cy="${top+20}" r="2.2" ${D}/><circle cx="66" cy="${top+20}" r="2.2" ${D}/><path d="M54 ${top+27}c4 4 8 4 12 0" fill="none" stroke-width="2"/>`}
L.boy=person({});L.girl=person({f:1});L.man=person({adult:1});L.woman=person({adult:1,f:1});
L.baby=`<ellipse cx="60" cy="82" rx="30" ry="24"/><circle cx="60" cy="44" r="22"/><path d="M60 22c4-6 10-4 8 2" fill="none"/><circle cx="52" cy="44" r="2.5" ${D}/><circle cx="68" cy="44" r="2.5" ${D}/><path d="M54 52c4 4 8 4 12 0" fill="none" stroke-width="2"/><path d="M40 78c8 8 32 8 40 0" stroke-width="2" fill="none"/>`;
/* gambar dinamik: jam, wang kertas, perbandingan */
function clock(h){h=((+h-1)%12+12)%12+1;let t='';for(let i=1;i<=12;i++){const a=(i*30-90)*Math.PI/180;t+=`<text x="${(60+38*Math.cos(a)).toFixed(1)}" y="${(60+38*Math.sin(a)+5).toFixed(1)}" font-size="14" font-family="Arial,sans-serif" text-anchor="middle" fill="#000" stroke="none">${i}</text>`}
 const a=(h*30-90)*Math.PI/180;
 return `<circle cx="60" cy="60" r="54"/>${t}<path d="M60 60L60 30" stroke-width="3"/><path d="M60 60L${(60+24*Math.cos(a)).toFixed(1)} ${(60+24*Math.sin(a)).toFixed(1)}" stroke-width="6"/><circle cx="60" cy="60" r="4" ${D}/>`}
function note(v){return `<rect x="4" y="30" width="112" height="60" rx="4"/><rect x="12" y="38" width="96" height="44" rx="2" stroke-width="1.5"/><circle cx="88" cy="60" r="14" stroke-width="2"/><text x="${v==10?40:44}" y="${v==10?68:70}" font-size="${v==10?21:26}" font-weight="700" font-family="Arial,sans-serif" text-anchor="middle" fill="#000" stroke="none">RM${v}</text><text x="88" y="66" font-size="${v==10?13:16}" font-weight="700" font-family="Arial,sans-serif" text-anchor="middle" fill="#000" stroke="none">${v}</text>`}
const pencilH=len=>{const x0=60-len/2,x1=60+len/2;return `<path d="M${x0+14} 50H${x1}v20H${x0+14}z"/><path d="M${x0+14} 50L${x0} 60l14 10z"/><path d="M${x0} 60l5-3v6z" ${D}/><path d="M${x1-8} 50v20" stroke-width="2"/>`};
const bookT=t=>`<rect x="16" y="${84-t}" width="88" height="${t}" rx="3"/><path d="M24 ${84-t/2}h72" stroke-width="2"/><rect x="16" y="84" width="88" height="0"/>`;
const treeS=s=>`<g transform="translate(60 112) scale(${s}) translate(-60 -110)">${L.tree}</g>`;
const DYN=[
 [/^clock[- ](\d+)$/,m=>clock(m[1])],[/^blank clock$/,()=>clock(0).replace(/<path d="M60 60L60 30"[^>]*\/><path[^>]*\/>/,'')],
 [/^(?:note[- ])?rm ?(1|5|10)$/,m=>note(m[1])],
 [/^long pencil$/,()=>pencilH(104)],[/^short pencil$/,()=>pencilH(44)],
 [/^thick book$/,()=>bookT(46)],[/^thin book$/,()=>bookT(10)],
 [/^tall tree$/,()=>treeS(1)],[/^short tree$/,()=>treeS(.55)],
 [/^big ball$/,()=>`<circle cx="60" cy="62" r="46"/><path d="M14 62h92M60 16c-18 14-18 78 0 92M60 16c18 14 18 78 0 92" fill="none" stroke-width="2"/>`],
 [/^small ball$/,()=>`<circle cx="60" cy="88" r="18"/><path d="M42 88h36" fill="none" stroke-width="2"/>`]];
const ALIAS={'school bag':'bag','backpack':'bag','sandal':'shoe','shoes':'shoe','socks':'sock','pants':'trousers','skirt':'trousers','t-shirt':'shirt','baju':'shirt','mug':'cup','glass':'cup','teeth':'tooth','smile':'happy face','sad':'sad face','sweet':'candy','sweets':'candy','lollipop':'candy','chilli':'chili','pepper':'chili','salt':'salt shaker','water':'bottle','sponge':'soap','shampoo':'bottle','plant':'potted plant','flower pot':'potted plant','brush':'paintbrush','paint brush':'paintbrush','pen':'pencil','colour pencil':'pencil','kitten':'cat','hen':'chicken','bunny':'rabbit','tortoise':'turtle','bike':'bicycle','ship':'boat','home':'house','sofa':'chair','cupboard':'door','mat':'prayer mat','father':'man','mother':'woman','teacher':'woman','brother':'boy','sister':'girl','friend':'boy','child':'boy','dish':'plate','pot':'kettle','tap':'bottle','rubbish bin':'dustbin','trash can':'dustbin','bin':'dustbin','cone':'sports cone','ring':'hoop','skipping rope':'rope','mango':'orange','durian':'pumpkin','fruit':'apple','biscuit':'bread','cookie':'bread','rice bowl':'rice','noodles':'bowl','soup':'bowl','money':'rm1','watch':'clock','alarm clock':'clock','wudhu':'kettle','quran':'book','sejadah':'prayer mat'};
function get(o){o=String(o||'').toLowerCase().trim();if(L[o])return W(L[o]);
 for(const [re,f] of DYN){const m=o.match(re);if(m)return W(f(m))}
 if(ALIAS[o])return get(ALIAS[o]);
 const s=o.replace(/s$/,'');if(s!==o&&L[s])return W(L[s]);
 return null}
window.ILUSLIB={get,names:()=>Object.keys(L).concat(['clock-1','rm1','rm5','rm10','long pencil','short pencil','thick book','thin book','tall tree','short tree','big ball','small ball']).sort(),has:o=>!!get(o)};
})();
