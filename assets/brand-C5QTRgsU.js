import{f as e,l as t,m as n,n as r,p as i,t as a}from"./kit-BGY6Yy0G.js";function o(e){let t=a(`a`,`buy`,`Buy`);return t.href=`/business/${e}/shop/`,t}function s({slug:s,render:l,made:u,shop:d}){let f=n.find(e=>e.slug===s);document.title=`${f.name} – Business`;let p=a(`nav`,`demo-bar`);p.innerHTML=`
    <a class="demo-bar__back" href="/business/">← All examples</a>
    <span class="demo-bar__note">Fictional brand · content by Charles Hanil Roberge</span>
    <a class="demo-bar__mail" href="mailto:${e}">Email me</a>`;let m=a(`main`,`brand-page`),h=c(f,u);if(document.body.append(p,m,h),d){let e=o(s);e.classList.add(`buy--top`),p.after(e)}let g=new AbortController().signal;l(m,g),t(m,g),r(m,g),i()}function c(t,n){let r=a(`footer`,`brand-foot`);return r.innerHTML=`
    <p class="brand-foot__line"></p>
    <p class="brand-foot__made"></p>
    <div class="brand-foot__actions">
      <a class="button" href="mailto:${e}">Email me</a>
      <a class="brand-foot__back" href="/business/">← All examples</a>
      <a class="brand-foot__back" href="/">More of my work, art and commercial: hanil.garden →</a>
    </div>`,r.querySelector(`.brand-foot__line`).textContent=`${t.name} doesn't exist. The product, the name, the pictures and this page were made by Charles Hanil Roberge, art-directed and generated with AI.`,r.querySelector(`.brand-foot__made`).textContent=`In this demo: ${n}`,r}export{o as n,s as t};