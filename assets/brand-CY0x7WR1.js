import{d as e,f as t,s as n,t as r,u as i}from"./kit-ChCfRk6h.js";function a(e){let t=r(`a`,`buy`,`Buy`);return t.href=`/business/${e}/shop/`,t}function o({slug:o,render:c,made:l,shop:u}){let d=t.find(e=>e.slug===o);document.title=`${d.name} – Business`;let f=r(`nav`,`demo-bar`);f.innerHTML=`
    <a class="demo-bar__back" href="/business/">← All examples</a>
    <span class="demo-bar__note">Fictional brand · content by Charles Hanil Roberge</span>
    <a class="demo-bar__mail" href="mailto:${i}">Email me</a>`;let p=r(`main`,`brand-page`),m=s(d,l);if(document.body.append(f,p,m),u){let e=a(o);e.classList.add(`buy--top`),f.after(e)}let h=new AbortController().signal;c(p,h),n(p,h),e()}function s(e,t){let n=r(`footer`,`brand-foot`);return n.innerHTML=`
    <p class="brand-foot__line"></p>
    <p class="brand-foot__made"></p>
    <div class="brand-foot__actions">
      <a class="button" href="mailto:${i}">Email me</a>
      <a class="brand-foot__back" href="/business/">← All examples</a>
      <a class="brand-foot__back" href="/">More of my work, art and commercial: hanil.garden →</a>
    </div>`,n.querySelector(`.brand-foot__line`).textContent=`${e.name} doesn't exist. The product, the name, the pictures and this page were made by Charles Hanil Roberge, art-directed and generated with AI.`,n.querySelector(`.brand-foot__made`).textContent=`In this demo: ${t}`,n}export{a as n,o as t};