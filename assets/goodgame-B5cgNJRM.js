import{b as e}from"./config-BokRpJtU.js";var t=(t,n)=>({title:n,src:e(`/projects/unity-capture-test/${t}.mp4`),poster:e(`/projects/unity-capture-test/${t}.jpg`)}),n=[t(`gates`,`“Pick the right gate”`),t(`rescue`,`“Save him!”`),t(`diorama`,`A calm orbit of the castle`)],r=e(`/projects/unity-capture-test/editor.jpg`),i=`f0e4c2f76c58916ec258f246851bea091d14d4247a2fc3e18694461b1816e13b`,a=document.querySelector(`.test-lock`),o=a.querySelector(`input`),s=a.querySelector(`.test-wrong`);async function c(e){let t=await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e));return[...new Uint8Array(t)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}a.addEventListener(`submit`,async e=>{e.preventDefault(),await c(o.value)===i?(document.body.classList.add(`is-open`),a.insertAdjacentHTML(`afterend`,`<div class="test-text">
      <p>A quick, rough test to show the Unity side of how I work: one small gate-runner scene with three different openings, staged and captured in-engine at 1080x1920 with Unity Recorder. Each opening is a config asset, so a new hook is a new file, not a new scene. The gameplay scripts were written with an AI coding agent, and the art is placeholder.</p>
      <p>More of my video work for AirConsole: <a href="/airconsole" target="_blank" rel="noopener">www.hanil.garden/airconsole</a></p>
    </div>
    <div class="test-films">
      ${n.map((e,t)=>`<figure>
        <video src="${e.src}" poster="${e.poster}" width="720" height="1280" muted loop autoplay playsinline controls></video>
        <figcaption><span>Opening ${t+1}</span>${e.title}</figcaption>
      </figure>`).join(``)}
    </div>
    <figure class="test-editor">
      <img src="${r}" width="1728" height="1022" alt="The scene open in the Unity Editor" />
      <figcaption>The scene in the Unity Editor, in Play mode</figcaption>
    </figure>`),a.remove()):(s.hidden=!1,o.select())});