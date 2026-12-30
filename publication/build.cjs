const fs = require("node:fs");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const {chromium} = require("playwright");
const {PDFDocument, PDFName, PDFHexString} = require("pdf-lib");
const {documents, titles, filenames} = require("./content.cjs");
const author = "Nguyễn Duy Cường";
const css = fs.readFileSync(path.join(__dirname,"print.css"),"utf8");
const out = path.resolve(__dirname,"../docs/v6.3");
const num = i => String(i).padStart(2,"0");

async function publish(browser, pages, n) {
  const page = await browser.newPage();
  const html = pages.map((content,i)=>`
    <article id="p${i+1}" class="${!n && !i ? 'cover' : ''}">
      <header><b>VNU1001 &nbsp; / &nbsp; QHL4</b><span>${n?'BÀI THỰC HÀNH '+num(n):'PORTFOLIO HỌC PHẦN'}</span></header>
      <main>${content}</main>
      <footer><span><b>${author}</b> &nbsp; / &nbsp; 25063062</span><span>Trường Đại học Luật · ĐHQGHN</span><b>${num(i+1)} &nbsp; / &nbsp; ${num(pages.length)}</b></footer>
    </article>`).join("");
  // A temporary local HTML file keeps fragment links inside the PDF.
  const file = path.join(__dirname, ".proof-" + process.pid + ".html");
  fs.writeFileSync(file, `<!doctype html><html lang="vi"><meta charset="utf-8"><title>${titles[n]}</title><style>${css}</style><body>${html}</body></html>`);
  try {
    await page.goto(pathToFileURL(file).href);
    await page.emulateMedia({media:"print"});
    const proof = await page.evaluate(async()=>{
      await Promise.all([...document.images].map(i=>i.decode()));
      // Crop at native resolution before PDF embedding, excluding taskbars and sidebars.
      for (const img of document.querySelectorAll("[data-window]")) {
        const [x,y,w,h]=img.dataset.window.split(",").map(Number);
        const crop=document.createElement("canvas");
        crop.width=w; crop.height=h;
        crop.getContext("2d").drawImage(img,x,y,w,h,0,0,w,h);
        if(x===96) crop.getContext("2d").clearRect(0,18,17,h-18); // omit left navigation only
        img.src=crop.toDataURL();
        await img.decode();
      }
      await document.fonts.ready;
      return [...document.querySelectorAll("article")].map(sheet=>{
        const main=sheet.querySelector("main");
        const space=()=> {
          const style=getComputedStyle(main);
          const used=[...main.children].reduce((total,c)=>total+c.getBoundingClientRect().height,0);
          return Math.floor(main.clientHeight-used-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom)-parseFloat(style.rowGap)*(main.childElementCount-1));
        };
        if(space()<0) sheet.classList.add("tight");
        else if(space()>105 && !sheet.matches(".cover")){
          sheet.classList.add("open");
          if(space()<0) sheet.classList.remove("open");
        }
        if([...main.querySelectorAll("p,pre,table,h1,h2,td")].some(el=>el.scrollWidth>el.clientWidth+1)) throw Error("Horizontal overflow "+sheet.id);
        return space();
      });
    });
    console.log(filenames[n],proof);
    if(proof.some(v=>v<0)) throw Error("Page overflow");
    const data = await page.pdf({preferCSSPageSize:true,printBackground:true,tagged:true});
    const pdf = await PDFDocument.load(data);
    if(pdf.getPageCount()!==pages.length) throw Error("Pagination mismatch");
    const headings = await page.locator("h1").allInnerTexts();
    const ctx=pdf.context;
    const root=ctx.nextRef();
    const items=pdf.getPages().map(()=>ctx.nextRef());
    pdf.getPages().forEach((sheet,i)=>{
      ctx.assign(items[i],ctx.obj({
        Title:PDFHexString.fromText(!i ? titles[n] : headings[i].replace(/\s+/g," ")),
        Parent:root, Prev:items[i-1], Next:items[i+1], Dest:[sheet.ref,"Fit"]
      }));
    });
    ctx.assign(root,ctx.obj({Type:"Outlines",First:items[0],Last:items.at(-1),Count:items.length}));
    pdf.catalog.set(PDFName.of("Outlines"),root);
    pdf.setTitle(titles[n]); pdf.setAuthor(author);
    pdf.setSubject("VNU1001 · Nhập môn công nghệ số và ứng dụng trí tuệ nhân tạo · QHL4");
    pdf.setCreator("Portfolio Nguyễn Duy Cường | V6.3");
    pdf.setKeywords(["VNU1001","QHL4","Luật Kinh doanh",author]);
    pdf.setLanguage("vi-VN");
    fs.writeFileSync(path.join(out,filenames[n]),await pdf.save());
  } finally { fs.unlinkSync(file); await page.close(); }
}

(async()=>{
  fs.mkdirSync(out,{recursive:true});
  const browser = await chromium.launch();
  try {
    for (const [n,doc] of documents.entries()) {
      if(process.argv[2] && !process.argv[2].includes(String(n))) continue;
      try { await publish(browser,doc,n); }
      catch(e){ console.error(n,e.message); process.exitCode=1; }
    }
  } finally { await browser.close(); }
})();
