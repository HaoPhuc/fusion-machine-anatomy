await settle();
const by=id=>document.getElementById(id);
const click=id=>by(id).click();
ok(document.documentElement.dataset.theme==='lab'&&A.state.cut===!!MACHINE.start?.cut&&!A.state.explode,'the page opens in Colour, as config.js says');
ok(Object.keys(window.PART_ART?.dark||{}).length===A.docs.PARTS.length && !!document.querySelector('.ti .thumb'),'every part has generated dark thumbnail art');
ok(Object.keys(window.PART_ART?.greyscale||{}).length===A.docs.PARTS.length && Object.keys(window.PART_ART?.blueprint||{}).length===A.docs.PARTS.length,'every part has greyscale and blueprint thumbnails');
const iconEl=document.querySelector('link[rel="icon"]');
const iconHref=iconEl?.getAttribute('href')||'';
ok(iconHref.length>10 && !iconHref.startsWith('data:,'),'page ships a non-empty browser tab icon');
const tabIcon=new Image();
tabIcon.src=iconEl?.href||'';
let iconOk=false;
try{await tabIcon.decode();iconOk=tabIcon.naturalWidth>0 && tabIcon.naturalHeight>0;}catch{}
ok(iconOk,'browser tab artwork decodes');
for(const theme of ['greyscale','blueprint','dark','lab']){
 click('bLook');document.querySelector('#looks button[data-look="'+theme+'"]').click();await settle();
 ok(document.documentElement.dataset.theme===theme && A.linkOf().includes('theme='+theme),'theme menu switches to '+theme);
 const visibleArt=selector=>{
   const svg=document.querySelector(selector);
   return svg?.getBoundingClientRect().width>0 && svg.getBBox().height>0 && getComputedStyle(svg).visibility==='visible';
 };
 ok(visibleArt('.brand .coil-mark') && visibleArt('#inspBody .winding'),theme+' shows header and overview artwork');
}
by('tsDocs').onclick();
const guide=await (await fetch(by('tsDocs').href)).text();
ok(guide.includes(A.docs.IDENTITY.name)&&A.docs.PARTS.every(p=>guide.includes(p.name.replace(/&/g,'&amp;')))&&guide.includes('Awaiting owner data'),'the downloaded guide has every part and keeps its gaps');
for(const id of ['bSettings','bVoice','bHand','bHelp','tSources']){
 click(id);ok(by('dialog').open&&by('contents').children.length,id+' opens without hardware access');click('closeDialog');
}
click('bFind');by('search').value=nameOf(T.apart);by('search').dispatchEvent(new Event('input'));
ok(document.querySelector('#list [data-part="'+T.apart+'"]'),'search finds a part by name');
by('search').value='';by('search').dispatchEvent(new Event('input'));
by('compFilter').value=T.group;by('compFilter').dispatchEvent(new Event('change'));
ok(document.querySelectorAll('#list .tg').length===1 && document.querySelector('#list [data-part="'+T.apart+'"]'),'group filter limits the tree');
document.querySelector('#list [data-part="'+T.apart+'"] .eye').click();await settle();
ok(A.linkOf().includes('hide='+T.apart)&&!A.piecesOf.get(T.apart).some(p=>p.children.some(m=>m.visible)),'visibility toggles affect the model and link');
document.querySelector('#list [data-part="'+T.apart+'"] .eye').click();
click('bViews');document.querySelector('button[data-view=front]').click();await settle();
ok(A.goal.el===0&&A.goal.az===-90,'camera dock sets a front view');
click('bHome');click('bPanels');await settle();
ok(!by('openInsp').hidden,'inspector can be folded and reopened');
click('openInsp');click('tsInstall');
ok(!by('install').hidden&&!by('dialog').open&&by('install').textContent.includes(A.docs.INSTALL.note)&&by('install').textContent.includes('Awaiting owner data'),'Install opens in the study area and shows its gaps');
for(const id of [...A.install.pick]){
 A.openJoint(id);const c=by('instDoc').querySelector('[data-joint]');
 ok(c?.dataset.joint===id&&c.querySelectorAll('ol li').length>0&&/Awaiting owner data/.test(c.textContent),'Install sheet '+id+' lists its steps and gaps');
}
click('instKit');await settle();const kit=A.linkOf();A.closeInstall();await settle();A.applyLink(kit);await settle();
ok(A.install.open&&kit.startsWith('#install='),'a link reopens Install');
by('tsExplore').click();await settle();ok(!A.install.open&&by('install').hidden,'Study returns to the model');
// The run guide: every step moves the view to what it talks about.
for(let i=0;i<A.docs.RUN.length;i++){
 const x=A.docs.RUN[i];A.endInspect();click('tMachine');click('tRun');by('inspBody').querySelectorAll('button.primary')[i].click();await settle();
 ok(x.go==='part'?A.iso.part===x.part:x.go==='example'?A.iso.apart:x.go==='home'?!A.iso.part:true,'run guide step '+(i+1)+': '+x.title);
}
// The assembly mode, where this machine has one.
const G=A.docs.ASSEMBLY;
if(G){
 A.setAssembly(true);await settle();
 ok(A.iso.asm&&A.iso.apart&&G.parts.includes(A.iso.part),G.name+' comes apart as a whole');
 const first=A.iso.part;click('bNext');await settle();ok(A.iso.asm&&A.iso.part!==first,'the arrows read the next member');
 const url=A.linkOf();click('bAsm');await settle();ok(!A.iso.asm,'the button returns to one part');
 A.endInspect();A.applyLink(url);await settle();ok(A.iso.asm&&A.linkOf()===url,'a link restores the assembly');A.endInspect();await settle();
}
return out;
