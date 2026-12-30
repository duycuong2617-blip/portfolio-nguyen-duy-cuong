const fs = require("node:fs");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const {chromium} = require("playwright");
const {PDFDocument, PDFName, PDFHexString, PDFString} = require("pdf-lib");
const {documents, titles, filenames} = require("./content.cjs");
const author = "Nguyễn Duy Cường";
const css = fs.readFileSync(path.join(__dirname,"print.css"),"utf8");
const out = path.resolve(__dirname,"../docs/v7.0");
const num = i => String(i).padStart(2,"0");

async function publish(browser, pages, n, graphic=false) {
  const filename=graphic?"Infographic-AI-co-trach-nhiem.pdf":filenames[n];
  const title=graphic?"Sáu bước sử dụng AI có trách nhiệm":titles[n];
  const page = await browser.newPage();
  const html = pages.map((content,i)=>`
    <article id="p${i+1}" class="${!n && !i ? 'cover' : ''}">
      <header><b>VNU1001 &nbsp; / &nbsp; QHL4</b><span>${n?'BÀI THỰC HÀNH '+num(n):'PORTFOLIO HỌC PHẦN'}</span></header>
      <main>${content}</main>
      <footer><span><b>${author}</b> &nbsp; / &nbsp; 25063062</span><span>Trường Đại học Luật · ĐHQGHN</span>${!n && i>=2 && i<=7 ? `<a href="${require("./links.json").site}projects/bai-${i-1}.html">Web ↗</a><a href="https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/docs/v7.0/${filenames[i-1]}">PDF 0${i-1} ↗</a>` : ""}<b>${num(i+1)} &nbsp; / &nbsp; ${num(pages.length)}</b></footer>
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
        if(img.hasAttribute("data-meeting")) {
          const g=crop.getContext("2d"); g.fillStyle="#24272D";
          for(const r of [[1040,365,300,285],[55,351,175,30],[515,351,175,30],[15,615,180,30],[685,615,190,30],[795,469,99,98]]) g.fillRect(...r);
        }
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
    console.log(filename,proof);
    if(proof.some(v=>v<0)) throw Error("Page overflow");
    const data = await page.pdf({preferCSSPageSize:true,printBackground:true,tagged:true});
    const pdf = await PDFDocument.load(data);
    if(pdf.getPageCount()!==pages.length) throw Error("Pagination mismatch");
    const headings = await page.locator("h1").allInnerTexts();
    const ctx=pdf.context;
    // Relative URI targets resolve beside the portfolio in PDF readers.
    if(!n) for(const sheet of pdf.getPages()) for(const ref of sheet.node.Annots()?.asArray() || []) {
      const action=ctx.lookup(ref).lookup(PDFName.of("A"));
      const uri=action?.lookup(PDFName.of("URI"))?.decodeText();
      if(uri?.startsWith("https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/docs/v7.0/")) action.set(PDFName.of("URI"),PDFString.of(path.basename(uri)));
    }
    const root=ctx.nextRef();
    const items=pdf.getPages().map(()=>ctx.nextRef());
    pdf.getPages().forEach((sheet,i)=>{
      ctx.assign(items[i],ctx.obj({
        Title:PDFHexString.fromText(!i ? title : headings[i].replace(/\s+/g," ")),
        Parent:root, Prev:items[i-1], Next:items[i+1], Dest:[sheet.ref,"Fit"]
      }));
    });
    ctx.assign(root,ctx.obj({Type:"Outlines",First:items[0],Last:items.at(-1),Count:items.length}));
    pdf.catalog.set(PDFName.of("Outlines"),root);
    pdf.setTitle(title); pdf.setAuthor(author);
    pdf.setSubject("VNU1001 · Nhập môn công nghệ số và ứng dụng trí tuệ nhân tạo · QHL4");
    pdf.setCreator("Portfolio Nguyễn Duy Cường | V7.0");
    pdf.setKeywords(["VNU1001","QHL4","Luật Kinh doanh",author]);
    pdf.setLanguage("vi-VN");
    fs.writeFileSync(path.join(out,filename),await pdf.save());
  } finally { fs.unlinkSync(file); await page.close(); }
}

(async()=>{
  fs.mkdirSync(out,{recursive:true});
  const browser = await chromium.launch();
  try {
    for (const [n,doc] of documents.entries()) {
      if(process.argv[2] && !process.argv[2].includes(String(n))) continue;
      try { await publish(browser,doc,n); if(n===6) await publish(browser,[doc.at(-1)],n,true); }
      catch(e){ console.error(n,e.message); process.exitCode=1; }
    }
  } finally { await browser.close(); }
})();
