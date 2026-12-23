const tools=[
{id:"compress",icon:"🗜️",en:"JPG Compressor",te:"JPG కంప్రెసర్",hi:"JPG कंप्रेसर",desc:"Reduce image size to a target KB.",type:"compress"},
{id:"target",icon:"🎯",en:"JPEG to Target KB",te:"JPEG నిర్దిష్ట KB",hi:"JPEG लक्ष्य KB",desc:"Try to fit a JPEG under 20KB, 50KB or 100KB.",type:"target"},
{id:"png",icon:"🧩",en:"PNG Compressor",te:"PNG కంప్రెసర్",hi:"PNG कंप्रेसर",desc:"Compress PNG images in your browser.",type:"png"},
{id:"resize",icon:"📐",en:"Image Resizer",te:"ఫోటో పరిమాణం మార్చండి",hi:"इमेज आकार बदलें",desc:"Set custom width and height in pixels.",type:"resize"},
{id:"jpgpng",icon:"🔁",en:"JPG to PNG",te:"JPG నుండి PNG",hi:"JPG से PNG",desc:"Convert JPEG images to PNG.",type:"jpgpng"},
{id:"pngjpg",icon:"🔄",en:"PNG to JPG",te:"PNG నుండి JPG",hi:"PNG से JPG",desc:"Convert PNG images to JPEG.",type:"pngjpg"},
{id:"webpjpg",icon:"🌐",en:"WEBP to JPG",te:"WEBP నుండి JPG",hi:"WEBP से JPG",desc:"Convert WebP images to JPEG.",type:"webpjpg"},
{id:"jpgwebp",icon:"⚡",en:"JPG to WEBP",te:"JPG నుండి WEBP",hi:"JPG से WEBP",desc:"Convert JPEG images to WebP.",type:"jpgwebp"},
{id:"signature",icon:"✍️",en:"Signature Resizer",te:"సంతకం రీసైజర్",hi:"हस्ताक्षर रिसाइज़र",desc:"Resize signature image to exact pixels.",type:"signature"},
{id:"passport",icon:"🪪",en:"Passport Photo Sheet",te:"పాస్‌పోర్ట్ ఫోటో షీట్",hi:"पासपोर्ट फोटो शीट",desc:"Arrange multiple passport-size copies on one sheet.",type:"passport"},
  {id:"imagepdf",icon:"📄",en:"Image to PDF",te:"ఫోటో నుండి PDF",hi:"इमेज से PDF",desc:"Convert images into a PDF file.",type:"imagepdf"},
{id:"mergepdf",icon:"📚",en:"PDF Merge",te:"PDF ఫైళ్లను కలపండి",hi:"PDF मर्ज करें",desc:"Combine multiple PDF files into one.",type:"mergepdf"},
{id:"splitpdf",icon:"✂️",en:"PDF Split",te:"PDF విడగొట్టండి",hi:"PDF स्प्लिट करें",desc:"Extract selected pages from a PDF.",type:"splitpdf"},
{id:"compresspdf",icon:"🗜️",en:"PDF Compressor",te:"PDF సైజ్ తగ్గించండి",hi:"PDF कंप्रेसर",desc:"Reduce PDF size.",type:"compresspdf"},
{id:"pdfimages",icon:"🖼️",en:"PDF to Images",te:"PDF నుండి ఫోటోలు",hi:"PDF से इमेज",desc:"Convert PDF pages into JPG images.",type:"pdfimages"}
];
const dict={
en:{eyebrow:"FREE ONLINE IMAGE TOOLS",heroTitle:"Your images. Perfectly ready.",heroText:"Compress, resize and convert images in seconds. Your files stay on your device.",explore:"Explore image tools ↓",private:"Private browser processing",fast:"Fast and simple",responsive:"Mobile friendly",toolkit:"THE IMAGE TOOLKIT",toolsTitle:"10 useful tools, one place",search:"Search tools…",privacyTitle:"Your files stay yours",privacyText:"Image processing happens locally in your browser. Files are not uploaded to our server by these tools. Avoid using public or shared devices for sensitive documents.",faqTitle:"Good to know",faq1q:"Can I make an image exactly 20KB?",faq1a:"The compressor tries to get at or below your target. Some images cannot reach very small sizes without visible quality loss; dimensions may need to be reduced.",faq2q:"Which formats are supported?",faq2a:"JPEG, PNG and WebP depend on your browser. Some browsers do not support every output format.",faq3q:"Are my files uploaded?",faq3a:"No. The image tools use your browser's local processing capabilities.",footer:"Free tools for everyone."},
te:{eyebrow:"ఉచిత ఆన్‌లైన్ ఇమేజ్ టూల్స్",heroTitle:"మీ ఫోటోలు. సిద్ధంగా, సులభంగా.",heroText:"కొన్ని క్షణాల్లో ఫోటో సైజ్ తగ్గించండి, మార్చండి. మీ ఫైళ్లు మీ పరికరంలోనే ఉంటాయి.",explore:"ఇమేజ్ టూల్స్ చూడండి ↓",private:"బ్రౌజర్‌లోనే ప్రైవేట్ ప్రాసెసింగ్",fast:"వేగంగా, సులభంగా",responsive:"మొబైల్‌కు అనుకూలం",toolkit:"ఇమేజ్ టూల్స్",toolsTitle:"10 ఉపయోగకరమైన టూల్స్ – ఒకేచోట",search:"టూల్స్ వెతకండి…",privacyTitle:"మీ ఫైళ్లు మీవద్దే",privacyText:"ఈ టూల్స్ ఫోటోలను మీ బ్రౌజర్‌లోనే ప్రాసెస్ చేస్తాయి. మా సర్వర్‌కు అప్‌లోడ్ చేయవు. సున్నితమైన పత్రాల కోసం పబ్లిక్ పరికరాలను ఉపయోగించవద్దు.",faqTitle:"తెలుసుకోవాల్సిన విషయాలు",faq1q:"ఫోటోను ఖచ్చితంగా 20KB చేయవచ్చా?",faq1a:"కంప్రెసర్ లక్ష్య సైజ్‌కు సమానంగా లేదా తక్కువగా చేయడానికి ప్రయత్నిస్తుంది. నాణ్యత తగ్గకుండా ప్రతి ఫోటోను చాలా చిన్నదిగా చేయడం సాధ్యం కాకపోవచ్చు.",faq2q:"ఏ ఫార్మాట్లు పనిచేస్తాయి?",faq2a:"JPEG, PNG, WebP ఫార్మాట్లు బ్రౌజర్ మద్దతుపై ఆధారపడి ఉంటాయి.",faq3q:"నా ఫైళ్లు అప్‌లోడ్ అవుతాయా?",faq3a:"లేదు. ఈ ఇమేజ్ టూల్స్ మీ బ్రౌజర్‌లోనే పనిచేస్తాయి.",footer:"అందరికీ ఉచిత టూల్స్."},
hi:{eyebrow:"मुफ़्त ऑनलाइन इमेज टूल",heroTitle:"आपकी तस्वीरें। बिल्कुल तैयार।",heroText:"कुछ ही सेकंड में इमेज कंप्रेस, रिसाइज़ और कन्वर्ट करें। आपकी फ़ाइलें आपके डिवाइस पर रहती हैं।",explore:"इमेज टूल देखें ↓",private:"ब्राउज़र में निजी प्रोसेसिंग",fast:"तेज़ और आसान",responsive:"मोबाइल के अनुकूल",toolkit:"इमेज टूलकिट",toolsTitle:"10 उपयोगी टूल, एक जगह",search:"टूल खोजें…",privacyTitle:"आपकी फ़ाइलें आपके पास",privacyText:"इमेज प्रोसेसिंग आपके ब्राउज़र में होती है। ये टूल फ़ाइलें हमारे सर्वर पर अपलोड नहीं करते।",faqTitle:"जानने योग्य बातें",faq1q:"क्या इमेज को बिल्कुल 20KB कर सकते हैं?",faq1a:"कंप्रेसर लक्ष्य आकार तक पहुंचने की कोशिश करता है। गुणवत्ता घटाए बिना हर इमेज को बहुत छोटा करना संभव नहीं है।",faq2q:"कौन से फ़ॉर्मेट समर्थित हैं?",faq2a:"JPEG, PNG और WebP का समर्थन आपके ब्राउज़र पर निर्भर करता है।",faq3q:"क्या मेरी फ़ाइलें अपलोड होती हैं?",faq3a:"नहीं। ये टूल आपके ब्राउज़र में ही काम करते हैं।",footer:"सभी के लिए मुफ़्त टूल।"}
};
let lang="en",currentTool=null,selectedFile=null,selectedFiles=[],previewUrl=null;
const grid=document.getElementById("toolGrid"),modal=document.getElementById("modal"),content=document.getElementById("toolContent");
function renderTools(q=""){grid.innerHTML="";tools.filter(t=>(t[lang]+" "+t.desc).toLowerCase().includes(q.toLowerCase())).forEach(t=>{let b=document.createElement("button");b.className="tool-card";b.innerHTML=`<span class="tool-icon">${t.icon}</span><strong>${t[lang]}</strong><small>${t.desc}</small>`;b.onclick=()=>openTool(t);grid.appendChild(b)})}
function applyLang(){document.documentElement.lang=lang;document.querySelectorAll("[data-i18n]").forEach(el=>{let k=el.dataset.i18n;if(dict[lang][k])el.textContent=dict[lang][k]});document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{let k=el.dataset.i18nPlaceholder;if(dict[lang][k])el.placeholder=dict[lang][k]});renderTools(document.getElementById("search").value)}
function openTool(t){
currentTool=t;
selectedFile=null;
content.innerHTML=`<span class="eyebrow">SMART SAHAYAK · TOOL</span>
<h2>${t.icon} ${t[lang]}</h2>
<p class="hint">${t.desc}</p>
<div class="tool-form">
<label>Select file
<input id="file" type="file"
accept="${["mergepdf","splitpdf","compresspdf","pdfimages"].includes(t.type)?".pdf,application/pdf":t.type==="imagepdf"?"image/*": "image/jpeg,image/png,image/webp,image/*"}"
${t.type==="mergepdf"?"multiple":""}>
</label>
<div id="options"></div>
<div id="previewArea"></div>
<button id="process">Process file</button>
<div id="status" class="status" aria-live="polite">Choose a file to begin.</div>
<div id="result"></div>
</div>`;
modal.classList.add("open");
modal.setAttribute("aria-hidden","false");
document.getElementById("file").onchange=e=>{
if(t.type==="mergepdf"){
selectedFiles=Array.from(e.target.files);
setStatus(selectedFiles.length+" PDF files selected.");
}else{
if(t.type==="imagepdf"){
loadFile(e.target.files[0]);
}else{
selectedFile=e.target.files[0];
if(selectedFile){
setStatus("PDF file selected: "+selectedFile.name);
}
}
}
};
buildOptions(t);
document.getElementById("process").onclick=process;
}{currentTool=t;selectedFile=null;content.innerHTML=`<span class="eyebrow">SMART SAHAYAK · IMAGE TOOL</span><h2>${t.icon} ${t[lang]}</h2><p class="hint">${t.desc}</p><div class="tool-form"><label>Select image file<input id="file" type="file" accept="image/jpeg,image/png,image/webp,image/*"></label><div id="options"></div><div id="previewArea"></div><button id="process">Process image</button><div id="status" class="status" aria-live="polite">Choose an image to begin. Processing happens in your browser.</div><div id="result"></div></div>`;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.getElementById("file").onchange=e=>loadFile(e.target.files[0]);buildOptions(t);document.getElementById("process").onclick=process}
let o=document.getElementById("options");if(t.type==="splitpdf"){
o.innerHTML=`
<label>Start page<input id="startPage" type="number" min="1" value="1"></label>
<label>End page<input id="endPage" type="number" min="1" value="2"></label>`;
return;
}
if(t.type==="compresspdf"){
o.innerHTML=`
<label>Image quality
<input id="pdfQuality" type="range" min="0.3" max="0.9" step="0.1" value="0.6">
</label>
<p class="hint">PDF will be converted to images. Searchable text and links will not be preserved.</p>`;
return;
}
if(t.type==="pdfimages"){
o.innerHTML=`<p class="hint">Each PDF page will be converted into a JPG image.</p>`;
return;
}
if(t.type==="imagepdf"){
o.innerHTML=`<p class="hint">Select an image to create a PDF.</p>`;
return;
}
if(t.type==="mergepdf"){
o.innerHTML=`<p class="hint">Select two or more PDF files to combine them.</p>`;
return;
}{let o=document.getElementById("options");if(["compress","target","png"].includes(t.type))o.innerHTML=`<label>Target file size (KB)<input id="kb" type="number" min="5" max="10000" value="${t.type==="target"?50:200}"></label><label>Maximum quality <input id="quality" type="range" min=".1" max="1" step=".05" value=".82"></label>`;
else if(["resize","signature"].includes(t.type))o.innerHTML=`<label>Width (pixels)<input id="width" type="number" min="1" max="8000" value="${t.type==="signature"?300:800}"></label><label>Height (pixels)<input id="height" type="number" min="1" max="8000" value="${t.type==="signature"?100:600}"></label><label><input id="keep" type="checkbox" checked style="width:auto;display:inline"> Keep aspect ratio (for normal resize)</label>`;
else if(t.type==="passport")o.innerHTML=`<label>Photo width (mm)<input id="pw" type="number" min="10" max="100" value="35"></label><label>Photo height (mm)<input id="ph" type="number" min="10" max="100" value="45"></label><label>Copies on sheet<input id="copies" type="number" min="1" max="30" value="8"></label><p class="hint">Creates a printable A4-like sheet at 150 DPI.</p>`;
else o.innerHTML=`<label>JPEG quality <input id="quality" type="range" min=".1" max="1" step=".05" value=".9"></label>`}
function loadFile(file){if(!file)return;if(!file.type.startsWith("image/")){setStatus("Please select a valid image file.");return}selectedFile=file;if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=URL.createObjectURL(file);document.getElementById("previewArea").innerHTML=`<img class="preview" src="${previewUrl}" alt="Selected image preview"><p class="hint">${escapeHtml(file.name)} · ${formatBytes(file.size)}</p>`;setStatus("Image ready. Choose options and process.");}
function setStatus(s){let el=document.getElementById("status");if(el)el.textContent=s}
function formatBytes(n){return n<1024?`${n} B`:`${(n/1024).toFixed(1)} KB`}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function loadImage(file){return new Promise((res,rej)=>{let u=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);res(im)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("Could not read image."))};im.src=u})}
function canvasBlob(canvas,type,q){return new Promise((res,rej)=>canvas.toBlob(b=>b?res(b):rej(new Error("This output format is not supported by your browser.")),type,q))}
async function processPdf(){
const {PDFDocument}=PDFLib;
const t=currentTool.type;
let output,name;

if(t==="imagepdf"){
const pdf=await PDFDocument.create();
const bytes=await selectedFile.arrayBuffer();
let img;
if(selectedFile.type==="image/png"){
img=await pdf.embedPng(bytes);
}else{
img=await pdf.embedJpg(bytes);
}
const page=pdf.addPage([img.width,img.height]);
page.drawImage(img,{x:0,y:0,width:img.width,height:img.height});
output=await pdf.save();
name="image-to-pdf.pdf";
}

else if(t==="mergepdf"){
if(!selectedFiles||selectedFiles.length<2)
throw new Error("Select at least two PDF files.");
const merged=await PDFDocument.create();
for(const file of selectedFiles){
const source=await PDFDocument.load(await file.arrayBuffer());
const pages=await merged.copyPages(source,source.getPageIndices());
pages.forEach(p=>merged.addPage(p));
}
output=await merged.save();
name="merged-pdf.pdf";
}

else if(t==="splitpdf"){
const source=await PDFDocument.load(await selectedFile.arrayBuffer());
const total=source.getPageCount();
const start=Number(document.getElementById("startPage").value);
const end=Number(document.getElementById("endPage").value);
if(start<1||end<start||end>total)
throw new Error("Enter valid page numbers. Total pages: "+total);
const pdf=await PDFDocument.create();
const pages=await pdf.copyPages(source,Array.from({length:end-start+1},(_,i)=>start-1+i));
pages.forEach(p=>pdf.addPage(p));
output=await pdf.save();
name="split-pdf.pdf";
}

else if(t==="compresspdf"){
pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
const source=await pdfjsLib.getDocument({data:await selectedFile.arrayBuffer()}).promise;
const pdf=await PDFDocument.create();
const quality=Number(document.getElementById("pdfQuality").value);
for(let i=1;i<=source.numPages;i++){
const p=await source.getPage(i);
const viewport=p.getViewport({scale:1.2});
const canvas=document.createElement("canvas");
canvas.width=viewport.width;
canvas.height=viewport.height;
await p.render({canvasContext:canvas.getContext("2d"),viewport}).promise;
const blob=await canvasBlob(canvas,"image/jpeg",quality);
const jpg=await pdf.embedJpg(await blob.arrayBuffer());
const page=pdf.addPage([viewport.width,viewport.height]);
page.drawImage(jpg,{x:0,y:0,width:viewport.width,height:viewport.height});
}
output=await pdf.save();
name="compressed-pdf.pdf";
}

else if(t==="pdfimages"){
pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
const source=await pdfjsLib.getDocument({data:await selectedFile.arrayBuffer()}).promise;
const result=document.getElementById("result");
result.innerHTML="";
for(let i=1;i<=source.numPages;i++){
const p=await source.getPage(i);
const viewport=p.getViewport({scale:1.5});
const canvas=document.createElement("canvas");
canvas.width=viewport.width;
canvas.height=viewport.height;
await p.render({canvasContext:canvas.getContext("2d"),viewport}).promise;
const blob=await canvasBlob(canvas,"image/jpeg",0.9);
const url=URL.createObjectURL(blob);
const a=document.createElement("a");
a.href=url;
a.download=`pdf-page-${i}.jpg`;
a.className="download";
a.textContent="⬇ Download Page "+i;
result.appendChild(a);
}
setStatus(source.numPages+" pages converted into JPG images.");
return;
}

const blob=new Blob([output],{type:"application/pdf"});
const url=URL.createObjectURL(blob);
document.getElementById("result").innerHTML=
`<p class="status">PDF ready · ${formatBytes(blob.size)}</p>
<a class="download" href="${url}" download="${name}">⬇ Download ${name}</a>`;
setStatus("PDF processing completed successfully.");
}async function process(){if(["imagepdf","mergepdf","splitpdf","compresspdf","pdfimages"].includes(currentTool.type)){
try{
if(!selectedFile && currentTool.type!=="mergepdf")
throw new Error("Please select a file first.");
await processPdf();
}catch(e){
setStatus(e.message||"PDF processing failed.");
}
return;
}if(!selectedFile){setStatus("Please choose an image first.");return}let btn=document.getElementById("process");btn.disabled=true;btn.textContent="Processing…";document.getElementById("result").innerHTML="";try{let im=await loadImage(selectedFile),c=document.createElement("canvas"),ctx=c.getContext("2d"),type="image/jpeg",name="smart-sahayak-image.jpg",blob;
let t=currentTool.type,q=Number(document.getElementById("quality")?.value||.9);
if(t==="resize"||t==="signature"){let w=Math.max(1,Number(document.getElementById("width").value)),h=Math.max(1,Number(document.getElementById("height").value));if(t==="resize"&&document.getElementById("keep").checked){let r=Math.min(w/im.width,h/im.height);w=Math.round(im.width*r);h=Math.round(im.height*r)}c.width=w;c.height=h;ctx.drawImage(im,0,0,w,h);type=selectedFile.type==="image/png"?"image/png":"image/jpeg";name=`resized-${w}x${h}.${type.split("/")[1]}`;blob=await canvasBlob(c,type,q)}
else if(t==="passport"){let pw=Number(document.getElementById("pw").value),ph=Number(document.getElementById("ph").value),copies=Math.min(30,Math.max(1,Number(document.getElementById("copies").value)));let dpi=150,unit=dpi/25.4,tw=Math.round(pw*unit),th=Math.round(ph*unit),margin=25,gap=18,cols=3,rows=Math.ceil(copies/cols);c.width=cols*tw+(cols+1)*gap;c.height=rows*th+(rows+1)*gap;ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height);for(let i=0;i<copies;i++){let x=gap+(i%cols)*(tw+gap),y=gap+Math.floor(i/cols)*(th+gap);ctx.drawImage(im,x,y,tw,th);ctx.strokeStyle="#bbb";ctx.strokeRect(x,y,tw,th)}type="image/jpeg";name="passport-photo-sheet.jpg";blob=await canvasBlob(c,type,.92)}
else{let target=t==="jpgpng"?"image/png":t==="jpgwebp"?"image/webp":"image/jpeg";if(t==="png")target="image/png";if(t==="compress"||t==="target")target="image/jpeg";c.width=im.width;c.height=im.height;ctx.fillStyle="#fff";if(target==="image/jpeg")ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0);name=`${t}-converted.${target.split("/")[1]}`;if(["compress","target","png"].includes(t)){let kb=Math.max(5,Number(document.getElementById("kb").value)||100),limit=kb*1024,lo=.08,hi=q,best=null;for(let i=0;i<14;i++){let mid=(lo+hi)/2,b=await canvasBlob(c,target,mid);if(b.size<=limit){best=b;lo=mid}else hi=mid}blob=best||await canvasBlob(c,target,lo);if(!best&&blob.size>limit)setStatus(`Could not reach ${kb}KB at current dimensions. Output is ${formatBytes(blob.size)}; try resizing first.`)}else blob=await canvasBlob(c,target,q)}
if(!blob)throw new Error("Could not create output. Try another format.");let url=URL.createObjectURL(blob);document.getElementById("result").innerHTML=`<p class="status">Completed · ${formatBytes(selectedFile.size)} → ${formatBytes(blob.size)}</p><img class="preview" src="${url}" alt="Processed image preview"><a class="download" href="${url}" download="${name}">⬇ Download ${escapeHtml(name)}</a>`;if(t==="compress"||t==="target"||t==="png")setStatus(`Output: ${formatBytes(blob.size)}. ${blob.size<=Number(document.getElementById("kb").value)*1024?"Target achieved.":"Target not reached; reduce dimensions or allow lower quality."}`);else setStatus("Your file is ready to download.");}catch(e){setStatus(e.message||"Something went wrong.")}finally{btn.disabled=false;btn.textContent="Process image"}}
document.getElementById("closeModal").onclick=closeModal;modal.onclick=e=>{if(e.target===modal)closeModal()};function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=null}
document.getElementById("language").onchange=e=>{lang=e.target.value;applyLang()};document.getElementById("search").oninput=e=>renderTools(e.target.value);document.getElementById("themeBtn").onclick=()=>document.body.classList.toggle("dark");document.getElementById("year").textContent=new Date().getFullYear();applyLang();
