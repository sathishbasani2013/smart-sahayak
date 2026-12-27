(() => {
"use strict";
const $ = s => document.querySelector(s);
const categories = [
 {id:"image",name:{en:"Image Tools",te:"చిత్ర సాధనాలు",hi:"इमेज टूल्स"},icon:"🖼️"},
 {id:"pdf",name:{en:"PDF Tools",te:"PDF సాధనాలు",hi:"PDF टूल्स"},icon:"📄"},
 {id:"text",name:{en:"Text Tools",te:"టెక్స్ట్ సాధనాలు",hi:"टेक्स्ट टूल्स"},icon:"✍️"},
 {id:"finance",name:{en:"Money & Finance",te:"డబ్బు & ఫైనాన్స్",hi:"धन और वित्त"},icon:"💰"},
 {id:"education",name:{en:"Education Tools",te:"విద్యా సాధనాలు",hi:"शिक्षा टूल्स"},icon:"🎓"},
 {id:"utility",name:{en:"Utility Tools",te:"యుటిలిటీ సాధనాలు",hi:"यूटिलिटी टूल्स"},icon:"⚙️"},
 {id:"converter",name:{en:"Converters",te:"కన్వర్టర్లు",hi:"कन्वर्टर"},icon:"🔄"}
];
const rawTools = [
["jpg-compressor","JPG Compressor","Reduce JPG file size with adjustable quality.","image","🗜️"],
["jpeg-target","JPEG to Target KB","Compress a JPEG to fit a target file size.","image","🎯"],
["png-compressor","PNG Compressor","Reduce PNG dimensions and export an optimized image.","image","🗜️"],
["image-resizer","Image Resizer","Resize an image by pixels or percentage.","image","↔️"],
["jpg-png","JPG to PNG","Convert JPG/JPEG images into PNG format.","image","🔁"],
["png-jpg","PNG to JPG","Convert PNG images into JPG format.","image","🔁"],
["webp-jpg","WEBP to JPG","Convert WEBP images into JPG format.","image","🔁"],
["jpg-webp","JPG to WEBP","Convert JPG images into WEBP format.","image","🔁"],
["signature-resizer","Signature Resizer","Resize a signature image to your required dimensions.","image","✒️"],
["passport-sheet","Passport Photo Sheet","Create a printable sheet of repeated passport photos.","image","🪪"],
["image-pdf","Image to PDF","Combine images into a downloadable PDF document.","pdf","🖼️"],
["pdf-merge","PDF Merge","Merge multiple PDF files into one document.","pdf","➕"],
["pdf-split","PDF Split","Split a PDF into one-page PDF files in a ZIP archive.","pdf","✂️"],
["pdf-compress","PDF Compressor","Re-save a PDF and remove unused objects where possible.","pdf","🗜️"],
["pdf-images","PDF to Images","Render every PDF page as a PNG image.","pdf","📷"],
["pdf-rotate","PDF Rotate","Rotate all or selected pages in a PDF.","pdf","🔄"],
["pdf-extract","PDF Page Extractor","Extract selected pages into a new PDF.","pdf","📑"],
["pdf-delete","PDF Page Deleter","Remove selected pages from a PDF.","pdf","🗑️"],
["pdf-number","PDF Page Numbering","Add page numbers to a PDF.","pdf","🔢"],
["pdf-watermark","PDF Watermark","Add a text watermark to every PDF page.","pdf","💧"],
["upper-lower","Uppercase / Lowercase","Convert text to uppercase or lowercase.","text","Aa"],
["title-case","Title Case","Capitalize the first letter of each word.","text","Tt"],
["sentence-case","Sentence Case","Capitalize the beginning of sentences.","text","📝"],
["capitalized-case","Capitalized Case","Capitalize each word in your text.","text","🔠"],
["alternating-case","Alternating Case","Change letters to alternating upper and lower case.","text","aB"],
["inverse-case","Inverse Case","Swap uppercase and lowercase letters.","text","⇅"],
["word-counter","Word Counter","Count words, characters, sentences and paragraphs.","text","🔢"],
["character-counter","Character Counter","Count characters with and without spaces.","text","#"],
["remove-spaces","Remove Extra Spaces","Clean repeated spaces and blank-line clutter.","text","🧹"],
["duplicate-lines","Remove Duplicate Lines","Remove repeated lines while preserving order.","text","☷"],
["text-reverser","Text Reverser","Reverse text, words or line order.","text","↶"],
["find-replace","Find & Replace","Find text and replace matching content.","text","🔎"],
["text-compare","Text Compare","Compare two text blocks and show differences.","text","⚖️"],
["text-pdf","Text to PDF","Turn typed text into a downloadable PDF.","text","📄"],
["lorem","Lorem Ipsum Generator","Generate placeholder text for layouts and designs.","text","📃"],
["line-counter","Line Counter","Count total, non-empty and blank lines.","text","☰"],
["json","JSON Formatter","Validate, format and minify JSON data.","text","{ }"],
["xml","XML Formatter","Format and validate XML text.","text","〈〉"],
["base64","Base64 Encoder / Decoder","Encode text to Base64 or decode Base64 text.","text","🔐"],
["money-count","Money Calculator","Count Indian currency notes and coins and calculate total.","finance","₹"],
["simple-interest","Simple Interest Calculator","Calculate simple interest and maturity amount.","finance","📈"],
["compound-interest","Compound Interest Calculator","Calculate compound interest and final amount.","finance","📊"],
["daily-interest","Daily Interest Calculator","Calculate interest for a number of days.","finance","📅"],
["monthly-interest","Monthly Interest Calculator","Calculate interest for a number of months.","finance","🗓️"],
["yearly-interest","Yearly Interest Calculator","Calculate yearly simple interest.","finance","📆"],
["loan","Loan Calculator","Estimate total interest and repayment for a loan.","finance","🏦"],
["emi","EMI Calculator","Calculate monthly EMI and total repayment.","finance","🧮"],
["gold-loan","Gold Loan Interest Calculator","Estimate gold-loan interest and repayment.","finance","🪙"],
["personal-loan","Personal Loan Calculator","Estimate personal loan EMI and total cost.","finance","💳"],
["savings","Savings Calculator","Project savings with regular monthly contributions.","finance","🐷"],
["profit-loss","Profit & Loss Calculator","Calculate profit or loss and percentage.","finance","💹"],
["discount","Discount Calculator","Calculate sale price after a discount.","finance","🏷️"],
["gst","GST Calculator","Add or remove GST from an amount.","finance","🧾"],
["currency","Currency Converter","Convert currencies using current rates from a public exchange-rate service.","finance","🌍"],
["age","Age Calculator","Calculate age in years, months and days from date of birth.","education","🎂"],
["percentage","Percentage Calculator","Calculate percentage, value and percentage change.","education","％"],
["marks-grade","Marks & Grade Calculator","Calculate total, average, percentage and grade.","education","🏅"],
["attendance","Attendance Calculator","Calculate attendance percentage and required classes.","education","📚"],
["exam-countdown","Exam Countdown","Count days remaining until your exam date.","education","⏳"],
["qr","QR Code Generator","Create and download a QR code from text or a URL.","utility","▦"],
["password","Password Generator","Generate a random password with chosen options.","utility","🔑"],
["random-number","Random Number Generator","Generate random integers within a selected range.","utility","🎲"],
["stopwatch","Stopwatch","Use a start, pause and reset stopwatch.","utility","⏱️"],
["timer","Digital Timer","Set a countdown timer with start, pause and reset.","utility","⏲️"],
["csv-json","CSV to JSON","Convert CSV rows into JSON objects.","converter","📋"],
["unit","Unit Converter","Convert length, weight and temperature units.","converter","📏"],
["url","URL Encoder / Decoder","Encode or decode URL text safely.","converter","🔗"],
["binary","Text to Binary","Convert text to binary and binary back to text.","converter","💻"],
["roman","Roman Numeral Converter","Convert numbers to Roman numerals and back.","converter","Ⅻ"]
];
const names = {
 "jpg-compressor":["JPG Compressor","JPG కంప్రెసర్","JPG कंप्रेसर"],"jpeg-target":["JPEG to Target KB","JPEG టార్గెట్ KB","JPEG टार्गेट KB"],"png-compressor":["PNG Compressor","PNG కంప్రెసర్","PNG कंप्रेसर"],"image-resizer":["Image Resizer","ఇమేజ్ రీసైజర్","इमेज रिसाइज़र"],"jpg-png":["JPG to PNG","JPG నుండి PNG","JPG से PNG"],"png-jpg":["PNG to JPG","PNG నుండి JPG","PNG से JPG"],"webp-jpg":["WEBP to JPG","WEBP నుండి JPG","WEBP से JPG"],"jpg-webp":["JPG to WEBP","JPG నుండి WEBP","JPG से WEBP"],"signature-resizer":["Signature Resizer","సంతకం రీసైజర్","हस्ताक्षर रिसाइज़र"],"passport-sheet":["Passport Photo Sheet","పాస్‌పోర్ట్ ఫోటో షీట్","पासपोर्ट फोटो शीट"],
 "image-pdf":["Image to PDF","చిత్రం నుండి PDF","इमेज से PDF"],"pdf-merge":["PDF Merge","PDF కలపండి","PDF मर्ज"],"pdf-split":["PDF Split","PDF విడగొట్టండి","PDF स्प्लिट"],"pdf-compress":["PDF Compressor","PDF కంప్రెసర్","PDF कंप्रेसर"],"pdf-images":["PDF to Images","PDF నుండి చిత్రాలు","PDF से इमेज"],"pdf-rotate":["PDF Rotate","PDF తిప్పండి","PDF घुमाएँ"],"pdf-extract":["PDF Page Extractor","PDF పేజీలు తీసుకోండి","PDF पेज निकालें"],"pdf-delete":["PDF Page Deleter","PDF పేజీలు తొలగించండి","PDF पेज हटाएँ"],"pdf-number":["PDF Page Numbering","PDF పేజీ నంబర్లు","PDF पेज नंबर"],"pdf-watermark":["PDF Watermark","PDF వాటర్‌మార్క్","PDF वॉटरमार्क"],
 "money-count":["Money Calculator","నోట్ల లెక్కింపు","नोट गिनती कैलकुलेटर"],"simple-interest":["Simple Interest Calculator","సాధారణ వడ్డీ","साधारण ब्याज"],"compound-interest":["Compound Interest Calculator","చక్రవడ్డీ","चक्रवृद्धि ब्याज"],"daily-interest":["Daily Interest Calculator","రోజువారీ వడ్డీ","दैनिक ब्याज"],"monthly-interest":["Monthly Interest Calculator","నెలవారీ వడ్డీ","मासिक ब्याज"],"yearly-interest":["Yearly Interest Calculator","వార్షిక వడ్డీ","वार्षिक ब्याज"],"loan":["Loan Calculator","రుణ కాలిక్యులేటర్","लोन कैलकुलेटर"],"emi":["EMI Calculator","EMI కాలిక్యులేటర్","EMI कैलकुलेटर"],"gold-loan":["Gold Loan Interest Calculator","గోల్డ్ లోన్ వడ్డీ","गोल्ड लोन ब्याज"],"personal-loan":["Personal Loan Calculator","పర్సనల్ లోన్","पर्सनल लोन"],"savings":["Savings Calculator","పొదుపు కాలిక్యులేటర్","बचत कैलकुलेटर"],"profit-loss":["Profit & Loss Calculator","లాభ నష్టాలు","लाभ और हानि"],"discount":["Discount Calculator","డిస్కౌంట్ కాలిక్యులేటర్","छूट कैलकुलेटर"],"gst":["GST Calculator","GST కాలిక్యులేటర్","GST कैलकुलेटर"],"currency":["Currency Converter","కరెన్సీ కన్వర్టర్","मुद्रा परिवर्तक"],
 "age":["Age Calculator","వయస్సు కాలిక్యులేటర్","आयु कैलकुलेटर"],"percentage":["Percentage Calculator","శాతం కాలిక్యులేటర్","प्रतिशत कैलकुलेटर"],"marks-grade":["Marks & Grade Calculator","మార్కులు & గ్రేడ్","अंक और ग्रेड"],"attendance":["Attendance Calculator","హాజరు కాలిక్యులేటర్","उपस्थिति कैलकुलेटर"],"exam-countdown":["Exam Countdown","పరీక్ష కౌంట్‌డౌన్","परीक्षा उलटी गिनती"],"qr":["QR Code Generator","QR కోడ్ జనరేటర్","QR कोड जनरेटर"],"password":["Password Generator","పాస్‌వర్డ్ జనరేటర్","पासवर्ड जनरेटर"],"random-number":["Random Number Generator","యాదృచ్ఛిక సంఖ్య","रैंडम नंबर"],"stopwatch":["Stopwatch","స్టాప్‌వాచ్","स्टॉपवॉच"],"timer":["Digital Timer","డిజిటల్ టైమర్","डिजिटल टाइमर"],"csv-json":["CSV to JSON","CSV నుండి JSON","CSV से JSON"],"unit":["Unit Converter","యూనిట్ కన్వర్టర్","यूनिट कन्वर्टर"],"url":["URL Encoder / Decoder","URL ఎన్‌కోడ్ / డీకోడ్","URL एन्कोड / डिकोड"],"binary":["Text to Binary","టెక్స్ట్ నుండి బైనరీ","टेक्स्ट से बाइनरी"],"roman":["Roman Numeral Converter","రోమన్ సంఖ్యలు","रोमन अंक"]
};
const descriptions = {
 en:{eyebrow:"YOUR FREE DIGITAL TOOLBOX",headline:"Everyday tasks, <span>made simple.</span>",subhead:"Fast, free and private tools for your documents, images, calculations and more.",free:"100% Free",private:"Browser-based processing",login:"No login required",toolbox:"EXPLORE THE TOOLBOX",alltools:"All tools",nothing:"No tools found",tryagain:"Try a different search term or category.",privacyTitle:"Your files stay on your device",privacyText:"Most tools process files locally in your browser. Your files are not uploaded to our server.",footer:"Made to make everyday digital work easier.",search:"Search 69+ free tools..."},
 te:{eyebrow:"మీ ఉచిత డిజిటల్ టూల్‌బాక్స్",headline:"రోజువారీ పనులు, <span>ఇప్పుడు సులభం.</span>",subhead:"మీ డాక్యుమెంట్లు, చిత్రాలు, లెక్కలు మరియు ఇతర పనుల కోసం వేగవంతమైన ఉచిత సాధనాలు.",free:"100% ఉచితం",private:"బ్రౌజర్‌లోనే ప్రాసెసింగ్",login:"లాగిన్ అవసరం లేదు",toolbox:"సాధనాలను అన్వేషించండి",alltools:"అన్ని సాధనాలు",nothing:"సాధనాలు కనబడలేదు",tryagain:"వేరే పదం లేదా విభాగంతో వెతకండి.",privacyTitle:"మీ ఫైళ్లు మీ పరికరంలోనే ఉంటాయి",privacyText:"చాలా సాధనాలు మీ బ్రౌజర్‌లోనే ఫైళ్లను ప్రాసెస్ చేస్తాయి. సర్వర్‌కు అప్‌లోడ్ చేయవు.",footer:"రోజువారీ డిజిటల్ పనులను సులభం చేయడానికి.",search:"69+ ఉచిత సాధనాల్లో వెతకండి..."},
 hi:{eyebrow:"आपका मुफ्त डिजिटल टूलबॉक्स",headline:"रोज़मर्रा के काम, <span>अब आसान.</span>",subhead:"आपके दस्तावेज़, इमेज, गणना और अन्य कामों के लिए तेज़ और मुफ्त टूल।",free:"100% मुफ्त",private:"ब्राउज़र में प्रोसेसिंग",login:"लॉगिन आवश्यक नहीं",toolbox:"टूलबॉक्स देखें",alltools:"सभी टूल",nothing:"कोई टूल नहीं मिला",tryagain:"दूसरा शब्द या श्रेणी खोजें।",privacyTitle:"आपकी फाइलें आपके डिवाइस पर रहती हैं",privacyText:"अधिकांश टूल फाइलों को आपके ब्राउज़र में ही प्रोसेस करते हैं।",footer:"रोज़मर्रा के डिजिटल काम आसान बनाने के लिए।",search:"69+ मुफ्त टूल खोजें..."}
};
let lang="en", activeCategory="all", currentTool=null, toastTimer;
const tools=rawTools.map(([id,name,desc,cat,icon])=>({id,name,desc,cat,icon}));
const tr=(key)=>descriptions[lang][key]||descriptions.en[key];
function toolName(t){return names[t.id]?.[lang==="en"?0:lang==="te"?1:2]||t.name}
function toolDesc(t){return t.desc}
function renderCategories(){
 const nav=$("#categoryNav");
 nav.innerHTML=`<button class="category-chip ${activeCategory==="all"?"active":""}" data-cat="all">${lang==="te"?"అన్ని":lang==="hi"?"सभी":"All tools"}</button>`+
 categories.map(c=>`<button class="category-chip ${activeCategory===c.id?"active":""}" data-cat="${c.id}">${c.icon} ${c.name[lang]}</button>`).join("");
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.cat;renderCategories();renderTools()}));
}
function renderTools(){
 const q=$("#search").value.trim().toLowerCase();
 const filtered=tools.filter(t=>(activeCategory==="all"||t.cat===activeCategory)&&[t.name,t.desc,toolName(t),t.id,categories.find(c=>c.id===t.cat).name[lang]].join(" ").toLowerCase().includes(q));
 $("#toolGrid").innerHTML=filtered.map(t=>`<button class="tool-card" data-id="${t.id}"><span class="tool-icon">${t.icon}</span><span><h3>${escapeHtml(toolName(t))}</h3><p>${escapeHtml(toolDesc(t))}</p></span></button>`).join("");
 $("#resultCount").textContent=`${filtered.length} / ${tools.length} tools`;
 $("#emptyState").hidden=filtered.length>0;
 $("#toolGrid").querySelectorAll(".tool-card").forEach(b=>b.addEventListener("click",()=>openTool(b.dataset.id)));
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function field(label,id,type="text",value="",extra=""){return `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="${type}" value="${escapeHtml(value)}" ${extra}></div>`}
function textarea(label,id,placeholder=""){return `<div class="field"><label for="${id}">${label}</label><textarea id="${id}" placeholder="${placeholder}"></textarea></div>`}
function btn(label,id="runTool"){return `<button class="action-btn" id="${id}">${label}</button>`}
function output(id="result"){return `<div class="output" id="${id}"></div>`}
function setStatus(msg,error=false){const el=$("#modalStatus");el.textContent=msg;el.classList.toggle("error",error)}
function showToast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200)}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
function downloadText(text,name,type="text/plain"){downloadBlob(new Blob([text],{type}),name)}
function getVal(id){return $("#"+id)?.value??""}
function num(id,def=0){const v=Number(getVal(id));return Number.isFinite(v)?v:def}
function money(n){return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(n)}
function openTool(id){
 currentTool=tools.find(t=>t.id===id);if(!currentTool)return;
 $("#modalCategory").textContent=categories.find(c=>c.id===currentTool.cat).name[lang];
 $("#modalTitle").textContent=toolName(currentTool);$("#modalDescription").textContent=toolDesc(currentTool);
 $("#toolBody").innerHTML=toolMarkup(id);$("#modalStatus").textContent="";$("#modalStatus").className="modal-status";
 $("#modalBackdrop").hidden=false;document.body.style.overflow="hidden";wireTool(id);
}
function closeTool(){$("#modalBackdrop").hidden=true;document.body.style.overflow="";currentTool=null}
function fileInput(label="Choose file",accept="*/*",multiple=false){return `<div class="field"><label>${label}</label><input id="files" type="file" accept="${accept}" ${multiple?"multiple":""}></div>`}
function toolMarkup(id){
 const textArea=()=>textarea("Your text","textInput","Type or paste text here...");
 if(["jpg-compressor","jpeg-target","png-compressor","image-resizer","jpg-png","png-jpg","webp-jpg","jpg-webp","signature-resizer","passport-sheet"].includes(id)){
  let controls="";
  if(["jpg-compressor","jpeg-target","png-compressor","jpg-webp"].includes(id))controls+=`<div class="field"><label for="quality">Quality: <span id="qualityLabel">75%</span></label><input id="quality" type="range" min="10" max="100" value="75"></div>`;
  if(["image-resizer","signature-resizer"].includes(id))controls+=`<div class="field-row">${field("Width (px)","width","number","300")}${field("Height (px)","height","number","100")}</div><label class="small-note"><input id="keepRatio" type="checkbox" checked> Keep aspect ratio</label>`;
  if(id==="jpeg-target")controls+=field("Target size (KB)","targetKB","number","100");
  if(id==="passport-sheet")controls+=`<div class="field-row">${field("Columns","columns","number","4")}${field("Rows","rows","number","6")}</div>${field("Photo width (mm)","photoW","number","35")}${field("Photo height (mm)","photoH","number","45")}`;
  return fileInput("Select image","image/*")+controls+btn("Process & download")+`<div id="imagePreview"></div>`+output();
 }
 if(id.startsWith("pdf-")||id==="image-pdf"){
  let accept=id==="image-pdf"?"image/*":"application/pdf";
  let extra="";
  if(id==="pdf-split"||id==="pdf-extract"||id==="pdf-delete")extra=field("Page numbers (e.g. 1,3-5)","pages","text","1,2");
  if(id==="pdf-rotate")extra=`${field("Rotation (degrees)","degrees","number","90")}<p class="hint">All pages are rotated clockwise.</p>`;
  if(id==="pdf-number")extra=field("Starting number","startNo","number","1");
  if(id==="pdf-watermark")extra=field("Watermark text","watermark","text","AV TOOL");
  return fileInput("Choose PDF / image files",accept,id==="pdf-merge"||id==="image-pdf")+extra+btn("Process & download")+output();
 }
 if(["upper-lower","title-case","sentence-case","capitalized-case","alternating-case","inverse-case","word-counter","character-counter","remove-spaces","duplicate-lines","text-reverser","find-replace","text-compare","text-pdf","lorem","line-counter","json","xml","base64"].includes(id)){
  if(id==="text-compare")return textarea("First text","textInput","Paste first text...")+textarea("Second text","textInput2","Paste second text...")+btn("Compare")+output();
  if(id==="find-replace")return textArea()+field("Find","findText")+field("Replace with","replaceText")+btn("Replace")+output();
  if(id==="lorem")return field("Paragraphs","count","number","3")+btn("Generate")+output();
  if(id==="json"||id==="xml"||id==="base64")return textArea()+`<div class="button-row">${btn(id==="base64"?"Encode":"Format","runTool")}<button class="secondary-btn" id="alternate">${id==="base64"?"Decode":"Minify"}</button></div>`+output();
  if(id==="text-pdf")return textArea()+btn("Create PDF")+output();
  return textArea()+btn("Process")+output();
 }
 if(id==="money-count")return `<div class="money-grid">${[500,200,100,50,20,10,5,2,1].map(v=>`<div class="money-cell"><label>₹${v}</label><input type="number" min="0" step="1" value="0" data-denom="${v}"></div>`).join("")}</div><p id="moneyTotal" class="output">Total: ₹0</p><button class="secondary-btn" id="resetMoney">Reset</button>`;
 if(["simple-interest","compound-interest","daily-interest","monthly-interest","yearly-interest","loan","emi","gold-loan","personal-loan"].includes(id)){
  const daily=id==="daily-interest",monthly=id==="monthly-interest",compound=id==="compound-interest";
  return `<div class="field-row">${field("Principal amount (₹)","principal","number","10000")}${field("Annual interest rate (%)","rate","number","12")}</div>${field(daily?"Number of days":monthly?"Number of months":"Time (years)","time","number",daily?"30":monthly?"12":"2")}${compound?`<div class="field"><label>Compounding frequency</label><select id="frequency"><option value="1">Yearly</option><option value="2">Half-yearly</option><option value="4">Quarterly</option><option value="12">Monthly</option></select></div>`:""}${["loan","emi","gold-loan","personal-loan"].includes(id)?field("Tenure (months)","tenure","number","24"):""}${btn("Calculate")}${output()}`;
 }
 if(id==="savings")return `<div class="field-row">${field("Monthly deposit (₹)","deposit","number","2000")}${field("Annual return (%)","rate","number","6")}</div>${field("Years","years","number","5")}${btn("Calculate")}${output()}`;
 if(id==="profit-loss")return `<div class="field-row">${field("Cost price (₹)","cost","number","1000")}${field("Selling price (₹)","sell","number","1200")}</div>${btn("Calculate")}${output()}`;
 if(id==="discount")return `<div class="field-row">${field("Original price (₹)","price","number","1000")}${field("Discount (%)","discount","number","10")}</div>${btn("Calculate")}${output()}`;
 if(id==="gst")return `<div class="field-row">${field("Amount (₹)","amount","number","1000")}${field("GST rate (%)","rate","number","18")}</div><div class="field"><label>Operation</label><select id="gstMode"><option value="add">Add GST</option><option value="remove">Remove GST (inclusive)</option></select></div>${btn("Calculate")}${output()}`;
 if(id==="currency")return `<div class="field-row">${field("Amount","amount","number","1")}${field("From currency (e.g. USD)","from","text","USD")}</div>${field("To currency (e.g. INR)","to","text","INR")}${btn("Convert")}${output()}<p class="hint">Uses a public exchange-rate API. Internet connection is required; rates may be delayed.</p>`;
 if(id==="age")return field("Date of birth","dob","date","")+btn("Calculate")+output();
 if(id==="percentage")return `<div class="field-row">${field("Value","value","number","45")}${field("Total","total","number","60")}</div>${btn("Calculate")}${output()}`;
 if(id==="marks-grade")return `<div class="field-row">${field("Marks obtained","obtained","number","420")}${field("Maximum marks","maximum","number","500")}</div>${btn("Calculate")}${output()}`;
 if(id==="attendance")return `<div class="field-row">${field("Classes attended","attended","number","75")}${field("Total classes","total","number","90")}</div>${btn("Calculate")}${output()}`;
 if(id==="exam-countdown")return field("Exam date","examDate","date","")+btn("Calculate")+output();
 if(id==="qr")return field("Text or URL","qrText","text","https://example.com")+btn("Generate QR")+`<div class="qr-wrap" id="qrWrap"></div><button class="secondary-btn" id="downloadQR">Download PNG</button>`;
 if(id==="password")return `<div class="field-row">${field("Password length","length","number","16")}${field("How many","quantity","number","1")}</div><div class="button-row"><label><input type="checkbox" id="upper" checked> Uppercase</label><label><input type="checkbox" id="lower" checked> Lowercase</label><label><input type="checkbox" id="digits" checked> Numbers</label><label><input type="checkbox" id="symbols" checked> Symbols</label></div>${btn("Generate passwords")}${output()}`;
 if(id==="random-number")return `<div class="field-row">${field("Minimum","min","number","1")}${field("Maximum","max","number","100")}</div>${field("How many numbers","quantity","number","1")}${btn("Generate")}${output()}`;
 if(id==="stopwatch")return `<div class="timer-display" id="clock">00:00:00.0</div><div class="button-row"><button class="action-btn" id="start">Start</button><button class="secondary-btn" id="pause">Pause</button><button class="secondary-btn" id="reset">Reset</button></div>`;
 if(id==="timer")return `<div class="field-row">${field("Minutes","minutes","number","1")}${field("Seconds","seconds","number","0")}</div><div class="timer-display" id="clock">01:00</div><div class="button-row"><button class="action-btn" id="start">Start</button><button class="secondary-btn" id="pause">Pause</button><button class="secondary-btn" id="reset">Reset</button></div>`;
 if(id==="csv-json")return textArea()+btn("Convert to JSON")+output();
 if(id==="unit")return `<div class="field-row">${field("Value","value","number","1")}<div class="field"><label>Conversion</label><select id="unitType"><option value="km-mi">Kilometres → Miles</option><option value="mi-km">Miles → Kilometres</option><option value="kg-lb">Kilograms → Pounds</option><option value="lb-kg">Pounds → Kilograms</option><option value="cm-in">Centimetres → Inches</option><option value="in-cm">Inches → Centimetres</option><option value="c-f">Celsius → Fahrenheit</option><option value="f-c">Fahrenheit → Celsius</option><option value="m-ft">Metres → Feet</option><option value="ft-m">Feet → Metres</option></select></div></div>${btn("Convert")}${output()}`;
 if(id==="url")return textArea()+`<div class="button-row">${btn("Encode")}<button class="secondary-btn" id="alternate">Decode</button></div>`+output();
 if(id==="binary")return textArea()+`<div class="button-row">${btn("Text to Binary")}<button class="secondary-btn" id="alternate">Binary to Text</button></div>`+output();
 if(id==="roman")return field("Number or Roman numeral","romanInput","text","2026")+btn("Convert")+output();
 return `<p>This tool is not available.</p>`;
}
function wireTool(id){
 const run=$("#runTool");
 if(run)run.addEventListener("click",()=>runTool(id));
 if($("#quality"))$("#quality").addEventListener("input",()=>$("#qualityLabel").textContent=$("#quality").value+"%");
 if(id==="money-count"){
  const inputs=[...document.querySelectorAll("[data-denom]")];const update=()=>{const total=inputs.reduce((s,i)=>s+Math.max(0,Number(i.value)||0)*Number(i.dataset.denom),0);$("#moneyTotal").textContent="Total: "+money(total)};
  inputs.forEach(i=>i.addEventListener("input",update));$("#resetMoney").onclick=()=>{inputs.forEach(i=>i.value=0);update()};
 }
 if(id==="qr")$("#downloadQR").onclick=()=>{const canvas=$("#qrWrap canvas");const img=$("#qrWrap img");const src=canvas?canvas.toDataURL("image/png"):img?.src;if(src){const a=document.createElement("a");a.href=src;a.download="av-tool-qr.png";a.click()}else setStatus("Generate a QR code first.",true)};
 if(id==="password"){}
 if(id==="stopwatch"||id==="timer")wireClock(id);
 const alt=$("#alternate");if(alt)alt.addEventListener("click",()=>runAlternate(id));
}
async function readFile(file){return new Uint8Array(await file.arrayBuffer())}
function parsePages(s,max){const set=new Set();for(const part of s.split(",")){const p=part.trim();if(!p)continue;if(p.includes("-")){const [a,b]=p.split("-").map(Number);if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<a||b>max)throw Error("Invalid page range: "+p);for(let i=a;i<=b;i++)set.add(i-1)}else{const n=Number(p);if(!Number.isInteger(n)||n<1||n>max)throw Error("Invalid page number: "+p);set.add(n-1)}}return [...set].sort((a,b)=>a-b)}
async function runTool(id){
 try{
  setStatus("Working…");
  if(["jpg-compressor","jpeg-target","png-compressor","image-resizer","jpg-png","png-jpg","webp-jpg","jpg-webp","signature-resizer","passport-sheet"].includes(id))return await imageTool(id);
  if(id.startsWith("pdf-")||id==="image-pdf")return await pdfTool(id);
  const textVal=getVal("textInput");
  let result="";
  switch(id){
   case "upper-lower":result=textVal.toUpperCase()+"\n\n"+textVal.toLowerCase();break;
   case "title-case":result=textVal.toLowerCase().replace(/\b([a-z])/g,m=>m.toUpperCase());break;
   case "sentence-case":result=textVal.toLowerCase().replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g,m=>m.toUpperCase());break;
   case "capitalized-case":result=textVal.toLowerCase().replace(/\b\w/g,m=>m.toUpperCase());break;
   case "alternating-case":{let n=0;result=[...textVal].map(c=>/[a-z]/i.test(c)?(n++%2?c.toLowerCase():c.toUpperCase()):c).join("");break}
   case "inverse-case":result=[...textVal].map(c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase()).join("");break;
   case "word-counter":result=`Words: ${(textVal.trim().match(/\S+/g)||[]).length}\nCharacters: ${textVal.length}\nCharacters (no spaces): ${textVal.replace(/\s/g,"").length}\nSentences: ${(textVal.match(/[.!?]+(?=\s|$)/g)||[]).length}\nParagraphs: ${textVal.trim()?textVal.trim().split(/\n\s*\n/).length:0}`;break;
   case "character-counter":result=`Characters: ${textVal.length}\nWithout spaces: ${textVal.replace(/\s/g,"").length}\nBytes (UTF-8): ${new TextEncoder().encode(textVal).length}`;break;
   case "remove-spaces":result=textVal.split("\n").map(x=>x.replace(/[ \t]+/g," ").trim()).join("\n").replace(/\n{3,}/g,"\n\n").trim();break;
   case "duplicate-lines":{const seen=new Set();result=textVal.split(/\r?\n/).filter(x=>{const k=x.trim();if(seen.has(k))return false;seen.add(k);return true}).join("\n");break}
   case "text-reverser":result=[...textVal].reverse().join("");break;
   case "find-replace":result=textVal.split(getVal("findText")).join(getVal("replaceText"));break;
   case "text-compare":{const a=textVal.split("\n"),b=getVal("textInput2").split("\n");result=a.map((v,i)=>(v===b[i]?"  ":"− ")+v+(v===b[i]?"":"\n"+(b[i]===undefined?"": "+ "+b[i]))).join("\n");if(b.length>a.length)result+="\n"+b.slice(a.length).map(x=>"+ "+x).join("\n");break}
   case "lorem":{const p=["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.","Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.","Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."];result=Array.from({length:Math.max(1,Math.min(50,num("count",3)))},(_,i)=>p[i%p.length]).join("\n\n");break}
   case "line-counter":{const lines=textVal.split(/\r?\n/);result=`Total lines: ${lines.length}\nNon-empty lines: ${lines.filter(x=>x.trim()).length}\nBlank lines: ${lines.filter(x=>!x.trim()).length}`;break}
   case "json":result=JSON.stringify(JSON.parse(textVal),null,2);break;
   case "xml":result=formatXml(textVal);break;
   case "base64":result=btoa(unescape(encodeURIComponent(textVal)));break;
   case "text-pdf":{const {jsPDF}=window.jspdf;const doc=new jsPDF();const lines=doc.splitTextToSize(textVal,180);let y=15;for(const line of lines){if(y>280){doc.addPage();y=15}doc.text(line,15,y);y+=7}doc.save("av-tool-text.pdf");setStatus("PDF created.");return}
   case "currency":{const amount=num("amount",1),from=getVal("from").trim().toUpperCase(),to=getVal("to").trim().toUpperCase();if(!/^[A-Z]{3}$/.test(from)||!/^[A-Z]{3}$/.test(to))throw Error("Enter valid 3-letter currency codes, such as USD and INR.");const response=await fetch(`https://open.er-api.com/v6/latest/${encodeURIComponent(from)}`);if(!response.ok)throw Error("Exchange-rate service is unavailable.");const data=await response.json();if(data.result!=="success"||!data.rates?.[to])throw Error("Currency code not supported by the rate service.");result=`${amount} ${from} = ${(amount*data.rates[to]).toFixed(4)} ${to}\\nRate: 1 ${from} = ${data.rates[to]} ${to}\\nRate date: ${data.time_last_update_utc||"Not provided"}`;break}
   case "qr":{const target=$("#qrWrap");target.innerHTML="";const value=getVal("qrText").trim();if(!value)throw Error("Enter text or a URL.");if(!window.QRCode)throw Error("QR library is still loading. Please retry.");new QRCode(target,{text:value,width:220,height:220,colorDark:"#172033",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.H});setStatus("QR code generated.");return}
   case "csv-json":result=JSON.stringify(csvToJson(textVal),null,2);break;
   case "url":result=encodeURIComponent(textVal);break;
   case "binary":result=[...new TextEncoder().encode(textVal)].map(x=>x.toString(2).padStart(8,"0")).join(" ");break;
   case "roman":result=romanConvert(getVal("romanInput"));break;
   case "percentage":result=`${num("value")}/${num("total")} = ${num("total")?num("value")/num("total")*100:0}%`;break;
   case "marks-grade":{const p=num("maximum")?num("obtained")/num("maximum")*100:0;result=`Percentage: ${p.toFixed(2)}%\nGrade: ${p>=90?"A+":p>=80?"A":p>=70?"B":p>=60?"C":p>=50?"D":p>=35?"E":"F"}`;break}
   case "attendance":{const p=num("total")?num("attended")/num("total")*100:0;result=`Attendance: ${p.toFixed(2)}%\n${p>=75?"You meet the 75% threshold.":`Classes needed to reach 75%: ${Math.max(0,Math.ceil((.75*num("total")-num("attended"))/.25))}`}`;break}
   case "age":{const d=new Date(getVal("dob")+"T00:00:00"),now=new Date();if(!getVal("dob")||isNaN(d))throw Error("Choose a valid date of birth.");if(d>now)throw Error("Date of birth cannot be in the future.");let y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),days=now.getDate()-d.getDate();if(days<0){m--;days+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}if(m<0){y--;m+=12}result=`Age: ${y} years, ${m} months and ${days} days`;break}
   case "exam-countdown":{const d=new Date(getVal("examDate")+"T00:00:00");if(!getVal("examDate")||isNaN(d))throw Error("Choose an exam date.");const diff=Math.ceil((d-new Date(new Date().toDateString()))/86400000);result=diff<0?`Exam date passed ${Math.abs(diff)} day(s) ago.`:diff===0?"Your exam is today!":`${diff} day(s) remaining until the exam.`;break}
   case "profit-loss":{const diff=num("sell")-num("cost");result=`${diff>=0?"Profit":"Loss"}: ${money(Math.abs(diff))}\nPercentage: ${num("cost")?Math.abs(diff)/num("cost")*100:0}%`;break}
   case "discount":{const d=num("price")*num("discount")/100;result=`Discount: ${money(d)}\nFinal price: ${money(num("price")-d)}`;break}
   case "gst":{const a=num("amount"),r=num("rate")/100;if(getVal("gstMode")==="add")result=`Base amount: ${money(a)}\nGST: ${money(a*r)}\nTotal: ${money(a*(1+r))}`;else result=`Base amount: ${money(a/(1+r))}\nGST included: ${money(a-a/(1+r))}\nAmount: ${money(a)}`;break}
   case "simple-interest":case "daily-interest":case "monthly-interest":case "yearly-interest":case "compound-interest":case "loan":case "emi":case "gold-loan":case "personal-loan":{const p=num("principal"),r=num("rate")/1200,years=id==="daily-interest"?num("time")/365:id==="monthly-interest"?num("time")/12:num("time"),months=num("tenure",years*12)||years*12;let interest,amount;if(id==="compound-interest"){const f=num("frequency",1);amount=p*Math.pow(1+num("rate")/100/f,f*years);interest=amount-p}else if(["loan","emi","gold-loan","personal-loan"].includes(id)){const n=months,emi=r===0?p/n:p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);amount=emi*n;interest=amount-p;result=`Monthly EMI: ${money(emi)}\nTotal interest: ${money(interest)}\nTotal repayment: ${money(amount)}`;break}else{interest=p*num("rate")/100*years;amount=p+interest}result=`Interest: ${money(interest)}\nTotal amount: ${money(amount)}`;break}
   case "savings":{const n=num("years")*12,rate=num("rate")/1200,dep=num("deposit"),fv=rate?dep*(Math.pow(1+rate,n)-1)/rate:dep*n;result=`Estimated savings: ${money(fv)}\nDeposits: ${money(dep*n)}\nEstimated growth: ${money(fv-dep*n)}`;break}
   case "unit":{const v=num("value"),t=getVal("unitType"),f={"km-mi":.621371,"mi-km":1.609344,"kg-lb":2.20462,"lb-kg":.453592,"cm-in":.393701,"in-cm":2.54,"m-ft":3.28084,"ft-m":.3048};let out;if(t==="c-f")out=v*9/5+32;else if(t==="f-c")out=(v-32)*5/9;else out=v*f[t];result=`Result: ${Number(out.toFixed(6))}`;break}
   case "random-number":{const min=num("min"),max=num("max"),q=Math.max(1,Math.min(1000,num("quantity",1)));if(max<min)throw Error("Maximum must be greater than or equal to minimum.");result=Array.from({length:q},()=>Math.floor(Math.random()*(max-min+1))+min).join(", ");break}
   case "password":{const sets=[];if($("#upper").checked)sets.push("ABCDEFGHJKLMNPQRSTUVWXYZ");if($("#lower").checked)sets.push("abcdefghijkmnopqrstuvwxyz");if($("#digits").checked)sets.push("23456789");if($("#symbols").checked)sets.push("!@#$%&*_-+=");if(!sets.length)throw Error("Select at least one character type.");const len=Math.max(4,Math.min(128,num("length",16))),q=Math.max(1,Math.min(20,num("quantity",1)));result=Array.from({length:q},()=>{let s=sets.map(x=>x[Math.floor(Math.random()*x.length)]).join("");const all=sets.join("");while(s.length<len){const r=new Uint32Array(1);crypto.getRandomValues(r);s+=all[r[0]%all.length]}const chars=[...s];for(let i=chars.length-1;i>0;i--){const r=new Uint32Array(1);crypto.getRandomValues(r);const j=r[0]%(i+1);[chars[i],chars[j]]=[chars[j],chars[i]]}return chars.join("")}).join("\n");break}
   default:throw Error("This action is not supported.");
  }
  $("#result").textContent=result;setStatus("Done.");if(["json","xml","base64","csv-json","url","binary","roman","upper-lower","title-case","sentence-case","capitalized-case","alternating-case","inverse-case","remove-spaces","duplicate-lines","text-reverser","find-replace","lorem"].includes(id))addCopyButton();
 }catch(e){setStatus(e.message||"Something went wrong. Please check your input.",true)}
}
function addCopyButton(){const out=$("#result");if(out&&!$("#copyResult")){const b=document.createElement("button");b.id="copyResult";b.className="secondary-btn";b.textContent="Copy result";b.style.marginTop="9px";b.onclick=()=>navigator.clipboard?.writeText(out.textContent).then(()=>showToast("Copied to clipboard")).catch(()=>setStatus("Clipboard access unavailable.",true));out.after(b)}}
function formatXml(xml){const formatted=xml.replace(/>\s*</g,"><").replace(/(>)(<)(\/?)/g,"$1\n$2$3").split("\n");let indent=0;return formatted.map(line=>{if(/^<\/\w/.test(line))indent=Math.max(0,indent-1);const out="  ".repeat(indent)+line;if(/^<[^!?/][^>]*[^/]?>$/.test(line)&&!/<\/[^>]+>$/.test(line))indent++;return out}).join("\n")}
function csvToJson(csv){const rows=csv.trim().split(/\r?\n/);if(!rows.length||!rows[0])return[];const parse=row=>{const out=[];let cur="",q=false;for(let i=0;i<row.length;i++){const c=row[i];if(c==='"'&&row[i+1]==='"'&&q){cur+='"';i++}else if(c==='"')q=!q;else if(c===","&&!q){out.push(cur);cur=""}else cur+=c}out.push(cur);return out};const heads=parse(rows.shift());return rows.map(r=>Object.fromEntries(heads.map((h,i)=>[h,parse(r)[i]??""])))}
function romanConvert(s){const map=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];if(/^\d+$/.test(s)){let n=Number(s);if(n<1||n>3999)throw Error("Enter a number from 1 to 3999.");let o="";for(const [v,r]of map)while(n>=v){o+=r;n-=v}return o}const v=s.toUpperCase();if(!/^[IVXLCDM]+$/.test(v))throw Error("Enter a valid number or Roman numeral.");let total=0;for(let i=0;i<v.length;i++){const a={I:1,V:5,X:10,L:50,C:100,D:500,M:1000}[v[i]],b={I:1,V:5,X:10,L:50,C:100,D:500,M:1000}[v[i+1]]||0;total+=a<b?-a:a}if(total<1||total>3999)throw Error("Roman numeral out of range.");return total}
async function runAlternate(id){try{const v=getVal("textInput");let r="";if(id==="base64")r=decodeURIComponent(escape(atob(v.trim())));else if(id==="json")r=JSON.stringify(JSON.parse(v));else if(id==="xml")r=v.replace(/>\s*</g,"><");else if(id==="url")r=decodeURIComponent(v);else if(id==="binary"){const bytes=v.trim().split(/\s+/).map(x=>{if(!/^[01]{8}$/.test(x))throw Error("Use 8-bit binary groups separated by spaces.");return parseInt(x,2)});r=new TextDecoder().decode(new Uint8Array(bytes))}$("#result").textContent=r;setStatus("Done.");addCopyButton()}catch(e){setStatus(e.message,true)}}
async function imageTool(id){
 const f=$("#files").files[0];if(!f)throw Error("Choose an image file first.");
 const img=await loadImage(f),canvas=document.createElement("canvas");let w=img.naturalWidth,h=img.naturalHeight;
 if(["image-resizer","signature-resizer"].includes(id)){w=Math.max(1,num("width",w));h=Math.max(1,num("height",h));if($("#keepRatio").checked){const ratio=img.naturalWidth/img.naturalHeight;if(w/h>ratio)w=Math.round(h*ratio);else h=Math.round(w/ratio)}}
 if(id==="passport-sheet"){const cols=Math.max(1,Math.min(10,num("columns",4))),rows=Math.max(1,Math.min(10,num("rows",6))),pw=Math.max(1,num("photoW",35))*11.81,ph=Math.max(1,num("photoH",45))*11.81;canvas.width=Math.round(cols*pw);canvas.height=Math.round(rows*ph);const c=canvas.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,canvas.width,canvas.height);for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)c.drawImage(img,x*pw,y*ph,pw,ph);return saveCanvas(canvas,"passport-photo-sheet.jpg",.95,"image/jpeg")}
 canvas.width=w;canvas.height=h;const c=canvas.getContext("2d");if(id==="png-jpg"||id==="webp-jpg") {c.fillStyle="#fff";c.fillRect(0,0,w,h)}c.drawImage(img,0,0,w,h);
 let type="image/jpeg",ext="jpg";if(id==="jpg-png"||id==="png-compressor"){type="image/png";ext="png"}if(id==="jpg-webp"){type="image/webp";ext="webp"}if(id==="png-jpg"||id==="webp-jpg")type="image/jpeg";
 const quality=$("#quality")?num("quality",75)/100:.8;
 if(id==="jpeg-target"){const target=Math.max(5,num("targetKB",100))*1024;let q=.95,blob;for(let i=0;i<12;i++){blob=await canvasBlob(canvas,"image/jpeg",q);if(blob.size<=target)break;q=Math.max(.08,q-.08)}if(blob.size>target)setStatus("Closest result is "+Math.round(blob.size/1024)+" KB; browser JPEG encoder cannot reach the requested target.",true);return downloadBlob(blob,"compressed-target.jpg")}
 const blob=await canvasBlob(canvas,type,quality);downloadBlob(blob,`av-tool-${id}.${ext}`);$("#imagePreview").innerHTML=`<img class="preview-image" src="${URL.createObjectURL(blob)}" alt="Processed image preview"><p class="small-note">Output size: ${(blob.size/1024).toFixed(1)} KB · ${w} × ${h} px</p>`;setStatus("Image processed and downloaded.");
}
function loadImage(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);res(i)};i.onerror=()=>{URL.revokeObjectURL(u);rej(Error("Could not read this image."))};i.src=u})}
function canvasBlob(c,type,q){return new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(Error("Image conversion failed.")),type,q))}
async function saveCanvas(c,name,q,type){const blob=await canvasBlob(c,type,q);downloadBlob(blob,name);setStatus("Image sheet downloaded.")}
async function pdfTool(id){
 if(!window.PDFLib)throw Error("PDF library is still loading. Please try again in a moment.");
 const {PDFDocument,rgb,StandardFonts,degrees}=PDFLib,files=[...$("#files").files];if(!files.length)throw Error("Select file(s) first.");
 if(id==="image-pdf"){const out=await PDFDocument.create();for(const f of files){const bytes=await readFile(f);let im;if(f.type==="image/png")im=await out.embedPng(bytes);else im=await out.embedJpg(bytes);const page=out.addPage([im.width,im.height]);page.drawImage(im,{x:0,y:0,width:im.width,height:im.height})}return savePdf(out,"images-combined.pdf")}
 if(id==="pdf-merge"){const out=await PDFDocument.create();for(const f of files){const src=await PDFDocument.load(await readFile(f));const pages=await out.copyPages(src,src.getPageIndices());pages.forEach(p=>out.addPage(p))}return savePdf(out,"merged.pdf")}
 const src=await PDFDocument.load(await readFile(files[0]),{ignoreEncryption:false}),count=src.getPageCount();
 if(id==="pdf-compress")return savePdf(src,"compressed.pdf");
 if(id==="pdf-rotate"){const deg=((num("degrees",90)%360)+360)%360;if(deg%90!==0)throw Error("Rotation must be a multiple of 90.");src.getPages().forEach(p=>p.setRotation(degrees((p.getRotation().angle+deg)%360)));return savePdf(src,"rotated.pdf")}
 if(id==="pdf-split"){const zip=new JSZip();for(let i=0;i<count;i++){const d=await PDFDocument.create(),[p]=await d.copyPages(src,[i]);d.addPage(p);zip.file(`page-${i+1}.pdf`,await d.save())}const blob=await zip.generateAsync({type:"blob"});downloadBlob(blob,"split-pages.zip");setStatus("Split PDF pages downloaded as ZIP.");return}
 if(id==="pdf-extract"||id==="pdf-delete"){const selected=parsePages(getVal("pages"),count);if(!selected.length)throw Error("Enter page numbers.");const keep=id==="pdf-extract"?selected:src.getPageIndices().filter(i=>!selected.includes(i));if(!keep.length)throw Error("At least one page must remain.");const out=await PDFDocument.create(),pages=await out.copyPages(src,keep);pages.forEach(p=>out.addPage(p));return savePdf(out,id==="pdf-extract"?"extracted-pages.pdf":"pages-removed.pdf")}
 if(id==="pdf-number"||id==="pdf-watermark"){const font=await src.embedFont(StandardFonts.Helvetica),pages=src.getPages();pages.forEach((p,i)=>{const {width,height}=p.getSize();if(id==="pdf-number"){const s=String(num("startNo",1)+i);p.drawText(s,{x:width/2-8,y:20,size:10,font,color:rgb(.25,.28,.35)})}else{const s=getVal("watermark")||"AV TOOL";p.drawText(s,{x:width*.18,y:height*.5,size:28,font,color:rgb(.65,.65,.65),opacity:.35,rotate:degrees(35)})}});return savePdf(src,id==="pdf-number"?"numbered.pdf":"watermarked.pdf")}
 if(id==="pdf-images"){if(!window.pdfjsLib)throw Error("PDF rendering library is loading.");pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";const data=await readFile(files[0]),pdf=await pdfjsLib.getDocument({data}).promise,zip=new JSZip();for(let n=1;n<=pdf.numPages;n++){const page=await pdf.getPage(n),vp=page.getViewport({scale:1.5}),c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;await page.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;const blob=await canvasBlob(c,"image/png");zip.file(`page-${n}.png`,await blob.arrayBuffer())}downloadBlob(await zip.generateAsync({type:"blob"}),"pdf-pages-images.zip");setStatus("PDF pages converted to PNG images.");return}
}
async function savePdf(doc,name){downloadBlob(new Blob([await doc.save()],{type:"application/pdf"}),name);setStatus("PDF created and downloaded.")}
function wireClock(id){let elapsed=0,started=0,interval=null,remaining=0;const clock=$("#clock");const render=()=>{if(id==="stopwatch"){const t=elapsed+(interval?Date.now()-started:0),ms=Math.floor(t/100),sec=Math.floor(ms/10),m=Math.floor(sec/60),s=sec%60;clock.textContent=`${String(Math.floor(m/60)).padStart(2,"0")}:${String(m%60).padStart(2,"0")}:${String(s).padStart(2,"0")}.${ms%10}`}else{const s=Math.max(0,Math.ceil(remaining/1000));clock.textContent=`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;if(s===0&&interval){clearInterval(interval);interval=null;showToast("Timer completed!")}}};
 if(id==="timer"){$("#minutes").addEventListener("input",()=>{if(!interval){remaining=(num("minutes")*60+num("seconds"))*1000;render()}});$("#seconds").addEventListener("input",()=>{if(!interval){remaining=(num("minutes")*60+num("seconds"))*1000;render()}});remaining=(num("minutes")*60+num("seconds"))*1000;render()}
 $("#start").onclick=()=>{if(interval)return;if(id==="stopwatch")started=Date.now();else{if(remaining<=0)remaining=(num("minutes")*60+num("seconds"))*1000;if(remaining<=0)return setStatus("Set a time greater than zero.",true);let last=Date.now();interval=setInterval(()=>{const now=Date.now();remaining-=now-last;last=now;render()},100);return}interval=setInterval(render,100)};
 $("#pause").onclick=()=>{if(interval){if(id==="stopwatch")elapsed+=Date.now()-started;else clearInterval(interval);clearInterval(interval);interval=null;render()}};
 $("#reset").onclick=()=>{clearInterval(interval);interval=null;elapsed=0;remaining=(num("minutes")*60+num("seconds"))*1000;render()};
}
$("#language").addEventListener("change",e=>{lang=e.target.value;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(key==="headline")el.innerHTML=tr(key);else el.textContent=tr(key)});$("#search").placeholder=tr("search");renderCategories();renderTools();if(currentTool)openTool(currentTool.id)});
$("#search").addEventListener("input",renderTools);
$("#closeModal").addEventListener("click",closeTool);
$("#modalBackdrop").addEventListener("click",e=>{if(e.target===$("#modalBackdrop"))closeTool()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeTool();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#search").focus()}});
$("#year").textContent=new Date().getFullYear();renderCategories();renderTools();
})();