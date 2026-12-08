import{a as e,s as t}from"./kit-ClAYkVVk.js";import{n,t as r}from"./gl-BjiWs92e.js";var i=`
precision mediump float;
uniform sampler2D uPicture;
uniform vec2 uCover;   // the picture's part that fills the canvas (cover)
uniform vec2 uSoft;    // a thermal sensor is coarse: how far apart it reads, in the picture
uniform float uPhase;  // where the ring of colours has turned to, 0–1
uniform float uTime;
varying vec2 vUv;

float heat(vec2 uv) {
  return dot(texture2D(uPicture, clamp(uv, 0.001, 0.999)).rgb, vec3(0.299, 0.587, 0.114));
}

// The ring: cold indigo, violet, magenta, orange, yellow, near white, then
// back through cyan and blue.
vec3 ring(float t) {
  t = fract(t) * 8.0;
  vec3 c = mix(vec3(0.03, 0.0, 0.16), vec3(0.30, 0.0, 0.52), clamp(t, 0.0, 1.0));
  c = mix(c, vec3(0.78, 0.05, 0.42), clamp(t - 1.0, 0.0, 1.0));
  c = mix(c, vec3(1.0, 0.36, 0.05), clamp(t - 2.0, 0.0, 1.0));
  c = mix(c, vec3(1.0, 0.80, 0.16), clamp(t - 3.0, 0.0, 1.0));
  c = mix(c, vec3(1.0, 0.93, 0.66), clamp(t - 4.0, 0.0, 1.0));
  c = mix(c, vec3(0.10, 0.66, 0.70), clamp(t - 5.0, 0.0, 1.0));
  c = mix(c, vec3(0.04, 0.22, 0.62), clamp(t - 6.0, 0.0, 1.0));
  return mix(c, vec3(0.03, 0.0, 0.16), clamp(t - 7.0, 0.0, 1.0));
}

void main() {
  vec2 uv = (vUv - 0.5) * uCover + 0.5;
  float h = heat(uv) * 0.4
    + (heat(uv + vec2(uSoft.x, 0.0)) + heat(uv - vec2(uSoft.x, 0.0)) + heat(uv + vec2(0.0, uSoft.y)) + heat(uv - vec2(0.0, uSoft.y))) * 0.15;
  h = pow(h, 0.7);
  // The sensor's lines and its noise.
  h += sin(vUv.y * 900.0) * 0.006 + (fract(sin(dot(vUv * 311.7 + uTime, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.02;
  gl_FragColor = vec4(ring(h * 0.62 + uPhase), 1.0);
}`;function a(a,o,s,c){let l=n(a,i,c);if(!l)return a.append(e(o,{alt:s,eager:!0})),Object.assign(()=>{},{shown:Promise.resolve()});l.canvas.setAttribute(`role`,`img`),l.canvas.setAttribute(`aria-label`,s);let u=l.texture(0,o,{first:!0});l.sampler(`uPicture`,0);let d=t(),f=!d,p=0,m=0;return l.run((e,t,n)=>{f&&m&&(p+=(e-m)/16e3),m=f?e:0;let[i,a]=r(t,n,1.5);return l.set(`uCover`,i,a),l.set(`uSoft`,i*5/t*Math.min(devicePixelRatio,2),a*5/n*Math.min(devicePixelRatio,2)),l.set(`uPhase`,p),l.set(`uTime`,f?e/1e3%10:0),f},30),Object.assign(e=>{f=e&&!d,l.wake()},{shown:u})}export{a as t};