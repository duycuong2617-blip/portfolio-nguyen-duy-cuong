const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const {filenames}=require("./content.cjs");
const root=process.argv[2] || "http://127.0.0.1:8763/portfolio-nguyen-duy-cuong/";
const url=file=>new URL(file,root).href;
const extra="Infographic-AI-co-trach-nhiem.pdf";
const pdfs=filenames.concat(extra).map(name=>url("docs/v7.0/"+name));
const pages=["index.html","tong-ket.html",...filenames.slice(1).map((_,i)=>"projects/bai-"+(i+1)+".html"),"tai-lieu.html"];
(async()=>{
  const browser=await chromium.launch({channel:"chromium"});
  try {
    const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:"reduce"});
    p.setDefaultTimeout(12000);
    const errors=[];
    p.on("pageerror",e=>errors.push(e.message));
    p.on("response",r=>{if(r.status()>=400 && r.url().startsWith(root)) errors.push(r.url())});
    for(const file of pages){
      const r=await p.goto(url(file)+(process.env.REVISION?"?v="+process.env.REVISION:""),{waitUntil:"load"});
      assert.equal(r.status(),200);
      const refs=await p.locator('[data-pdf],a[href$=".pdf"]').evaluateAll(els=>els.map(el=>{
        const dest=new URL(el.dataset.pdf||el.href,document.baseURI).href;
        return el.href && el.href!==dest?"inconsistent":dest;
      }));
      assert(refs.length && refs.every(ref=>pdfs.includes(ref)),file+" "+refs);
      const n=Number(file.match(/bai-(\d)/)?.[1]||0);
      if(file!=="tai-lieu.html") assert(refs.every(ref=>ref===pdfs[n] || (n===6 && ref===pdfs[7])));
      console.log(file,refs.length);
    }
    const buttons=p.locator(".archive [data-pdf]");
    assert.equal(await buttons.count(),7);
    async function download(locator,i){
      const [dl]=await Promise.all([p.waitForEvent("download"),locator.click()]);
      assert.equal(dl.suggestedFilename(),filenames.concat(extra)[i]);
      assert(fs.readFileSync(await dl.path()).equals(fs.readFileSync(path.join(__dirname,"../docs/v7.0",filenames.concat(extra)[i]))));
    }
    for(const [i,dest] of pdfs.slice(0,7).entries()){
      const [r]=await Promise.all([p.waitForResponse(res=>res.url()===dest),buttons.nth(i).click()]);
      assert.equal(r.status(),200);
      assert.match(r.headers()["content-type"],/application\/pdf/);
      const modal=p.locator("#pdfModal.open");
      for(const sel of ["iframe","a.pdf-ext[download]","a.pdf-ext[target]"])
        assert.equal(await modal.locator(sel).evaluate(el=>el.src||el.href),dest);
      if(process.env.PROOF){
        await p.waitForTimeout(800);
        await p.screenshot({path:path.join(process.env.PROOF,"viewer-"+i+".png")});
      }
      await download(modal.locator("[download]"),i);
      await modal.locator(".js-close").click();
      await download(p.locator(".archive [download]").nth(i),i);
      console.log("viewer + 2 downloads OK",dest);
    }
    await p.goto(url("projects/bai-6.html"));
    await download(p.locator("a[download][href*=Infographic]"),7);
    assert.deepEqual(errors,[]);
  } finally {await browser.close()}
})();
