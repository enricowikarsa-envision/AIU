/* AIU background textures (website-only aura exception).
   <canvas data-bgfx="smear|fluteprism|prism|stipple|fluted|dotgrid" data-night data-layout>: a live WebGL texture in the
   pillar colours. Draws only while on screen; one still frame under reduced motion.
   smear: soft corrupted texture that heals as the visitor scrolls through its section.
   Start: the textures wait until about 2.5 s after the page has loaded, so the first seconds
   (loading, first taps) stay light. Until then the CSS aura shows; at each texture's first
   frame the canvas fades in and the aura fades out (CSS: .is-live, .has-bgfx). */
(function () {
  var cv = [].slice.call(document.querySelectorAll('canvas[data-bgfx]'));
  if (!cv.length) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var COMMON = [
    'precision highp float;',
    'uniform vec2 R; uniform float T,N,D,H;',
    'uniform vec3 BG,C1,C2,C3,C4;',
    'uniform vec4 P1,P2;',  /* blob layout: P1 = blue.xy amber.xy, P2 = coral.xy green.xy */
    'float h21(vec2 p){p=fract(p*vec2(233.34,851.73));p+=dot(p,p+23.45);return fract(p.x*p.y);}',
    'vec4 blobs(vec2 uv,float s){',
    '  vec2 sc=R/min(R.x,R.y); vec2 p=uv*sc;',  /* blob size follows the short side, so portrait screens stay calm */
    '  vec2 b1=vec2(P1.x+.08*sin(T*.21),P1.y+.10*cos(T*.17))*sc;',
    '  vec2 b2=vec2(P1.z+.07*cos(T*.19),P1.w+.08*sin(T*.23))*sc;',
    '  vec2 b3=vec2(P2.x+.09*sin(T*.13+1.),P2.y+.06*cos(T*.29))*sc;',
    '  vec2 b4=vec2(P2.z+.05*sin(T*.11+2.),P2.w+.08*sin(T*.15))*sc;',
    '  vec4 d=vec4(dot(p-b1,p-b1),dot(p-b2,p-b2),dot(p-b3,p-b3),dot(p-b4,p-b4));',
    '  return exp(-d/(vec4(.13,.08,.07,.06)*s));',
    '}',
    'vec3 mixb(vec4 g,float k){ vec3 c=BG;',
    '  c=mix(c,C4,clamp(g.w*.8*k,0.,1.)); c=mix(c,C3,clamp(g.z*.85*k,0.,1.));',
    '  c=mix(c,C2,clamp(g.y*.9*k,0.,1.)); c=mix(c,C1,clamp(g.x*.92*k,0.,1.)); return c; }',
    'vec3 aura(vec2 uv,float s){ return mixb(blobs(uv,s),mix(.8,1.,N)); }',
    'float grain(){ return h21(gl_FragCoord.xy+fract(T*7.)*vec2(91.,37.))-.5; }',
    'vec3 spec(float h){ return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); }'
  ].join('\n');

  var BODY = {
    /* Soft corrupted, healed by H (0 = torn, 1 = clean). Partial smear, soft band edges. */
    smear: [
      'float amt=(.62+.22*sin(T*.4))*(1.-H);',
      'float band=floor(gl_FragCoord.y/(44.*D)); float row=floor(gl_FragCoord.y/(4.*D));',
      'float hb=h21(vec2(band,floor(T*.9)));',
      'float w=smoothstep(1.-amt*.38,1.-amt*.38+.14,hb);',
      'vec2 s=uv; float x0=.1+.8*h21(vec2(band,7.));',
      's.x=mix(s.x,x0,.6*w);',
      's.x+=(h21(vec2(row,floor(T*5.)))-.5)*.014*amt;',
      'vec3 c=(aura(s,1.)+aura(s+vec2(.025*w,0.),1.)+aura(s-vec2(.025*w,0.),1.))/3.;',
      'c*=1.-.035*amt*step(.5,fract(gl_FragCoord.y/(3.*D)));',
      'c+=grain()*.05*amt; gl_FragColor=vec4(c,1.);'
    ].join('\n'),
    fluteprism: [
      'float fw=34.*D; float l=fract(gl_FragCoord.x/fw); float cx=(floor(gl_FragCoord.x/fw)+.5)*fw/R.x;',
      'float k=(l-.5)*fw/R.x*-3.;',
      'vec3 c; c.r=aura(vec2(cx+k*1.12,uv.y),1.1).r; c.g=aura(vec2(cx+k,uv.y),1.1).g; c.b=aura(vec2(cx+k*.88,uv.y),1.1).b;',
      'c=mix(BG,c,.78);',
      'c*=.88+.16*sin(l*3.14159);',
      'float e=smoothstep(.7,1.,l);',
      'c+=spec(1.-e)*e*e*mix(.10,.2,N)*(.4+.6*length(blobs(uv,1.2)));',
      'c+=grain()*mix(.075,.09,N); gl_FragColor=vec4(c,1.);'
    ].join('\n'),
    /* Stippled gradient: fine dots whose density follows the colour (lab option 5). */
    stipple: [
      'float cs=3.*D; vec2 cell=floor(gl_FragCoord.xy/cs); vec2 f=fract(gl_FragCoord.xy/cs)-.5;',
      'vec2 cuv=(cell+.5)*cs/R; vec4 g=blobs(cuv,1.15);',
      'float tot=g.x+g.y+g.z+g.w+1e-4; float dens=.62*pow(clamp(tot,0.,1.),1.4);',
      'float r=h21(cell), r2=h21(cell+17.31);',
      'vec3 col=C4; float acc=g.x/tot;',
      'if(r2<acc) col=C1; else { acc+=g.y/tot; if(r2<acc) col=C2; else { acc+=g.z/tot; if(r2<acc) col=C3; } }',
      'float dt=1.-smoothstep(.30,.44,length(f));',
      'vec3 c=BG; if(r<dens) c=mix(BG,col,dt);',
      'gl_FragColor=vec4(c,1.);'
    ].join('\n'),
    /* Fluted glass: vertical reeds that refract the colour field (lab option 2). */
    fluted: [
      'float fw=30.*D; float l=fract(gl_FragCoord.x/fw); float cx=(floor(gl_FragCoord.x/fw)+.5)*fw/R.x;',
      'vec2 s=vec2(cx+(l-.5)*fw/R.x*-3.2,uv.y);',
      'vec3 c=vec3(0.); for(int i=-2;i<=2;i++){ c+=aura(s+vec2(0.,float(i)*.014),1.1); } c/=5.;',
      'c*=.9+.13*sin(l*3.14159);',
      'c+=vec3(1.)*mix(.12,.07,N)*smoothstep(.82,.99,l);',
      'c-=vec3(.05)*smoothstep(.1,0.,l);',
      'c+=grain()*mix(.075,.09,N); gl_FragColor=vec4(c,1.);'
    ].join('\n'),
    /* Square dot grid: squares grow with the colour (lab option 6). */
    dotgrid: [
      'float cs=15.*D; vec2 cell=floor(gl_FragCoord.xy/cs); vec2 f=fract(gl_FragCoord.xy/cs)-.5;',
      'vec2 cuv=(cell+.5)*cs/R; vec4 g=blobs(cuv,1.); vec3 col=mixb(g,1.);',
      'float m=clamp(max(max(g.x,g.y),max(g.z,g.w)),0.,1.);',
      'float sz=.07+.38*m; float edge=(sz-max(abs(f.x),abs(f.y)))*cs;',
      'float sq=smoothstep(-.6,.6,edge);',
      'vec3 dotc=mix(BG,mix(vec3(0.),vec3(1.),N),.09);',
      'vec3 c=mix(BG,mix(dotc,col,smoothstep(.02,.35,m)),sq);',
      'c+=grain()*.04; gl_FragColor=vec4(c,1.);'
    ].join('\n'),
    prism: [
      'float a=R.x/R.y; float ang=.62+.12*sin(T*.07);',
      'vec2 dir=vec2(cos(ang),sin(ang)); vec2 p=vec2(uv.x*a,uv.y);',
      'float d=dot(p,dir); float fd=fract(d*2.2+T*.025);',
      'vec2 n=vec2(-dir.y,dir.x); n.x/=a; float o=(fd-.5)*.07;',
      'vec3 c; c.r=aura(uv+n*o*1.35,1.1).r; c.g=aura(uv+n*o,1.1).g; c.b=aura(uv+n*o*.65,1.1).b;',
      'float beam=exp(-pow(dot(p,n*vec2(a,1.))-.15-.1*sin(T*.05),2.)/.1);',
      'float rb=smoothstep(0.,.015,fd)*(1.-smoothstep(.015,.17,fd));',
      'c+=spec(fd/.17)*rb*beam*mix(.22,.42,N);',
      'c+=vec3(1.)*smoothstep(.985,1.,fd)*beam*mix(.06,.1,N);',
      'c+=grain()*mix(.075,.09,N); gl_FragColor=vec4(c,1.);'
    ].join('\n')
  };

  /* Blob layouts (uv, y up) per texture, so colour sits away from the headline. */
  var LAYOUT = {
    smear:      [[.80, .80, .52, .40], [.94, .12, .06, .06]],
    fluteprism: [[.18, .78, .62, .62], [.86, .22, .40, .12]],
    prism:      [[.10, .85, .60, .55], [.92, .12, .34, .10]],
    stipple:    [[.85, .30, .20, .08], [.95, .02, .55, -.05]],
    fluted:     [[.80, .72, .60, .25], [.96, .15, .40, .95]],
    dotgrid:    [[.80, .72, .60, .25], [.96, .15, .40, .95]],
    /* inner-page heroes (data-layout="hero"): colour sits right, behind the statue, away from the headline */
    hero:       [[.80, .72, .60, .25], [.96, .15, .42, .98]],
    /* cards and panels (data-layout="panel"): colour in the corners */
    panel:      [[.92, .88, .08, .10], [.96, .08, .10, .95]]
  };
  var hex = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16) / 255; }); };
  var C = [hex('#2f56d9'), hex('#e2a72e'), hex('#d9533f'), hex('#2e8a57')];
  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

  var items = [];
  function init(c) {
    var kind = c.getAttribute('data-bgfx'); if (!BODY[kind]) return;
    var gl = c.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return;
    var sh = function (t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, COMMON + '\nvoid main(){vec2 uv=gl_FragCoord.xy/R;\n' + BODY[kind] + '\n}'));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { if (window.console) console.warn('bgfx', kind, gl.getProgramInfoLog(pr)); return; }
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var u = {}; ['R', 'T', 'N', 'D', 'H', 'BG', 'C1', 'C2', 'C3', 'C4', 'P1', 'P2'].forEach(function (k) { u[k] = gl.getUniformLocation(pr, k); });
    var night = c.hasAttribute('data-night');
    gl.uniform3fv(u.C1, C[0]); gl.uniform3fv(u.C2, C[1]); gl.uniform3fv(u.C3, C[2]); gl.uniform3fv(u.C4, C[3]);
    gl.uniform3fv(u.BG, hex(c.getAttribute('data-bg') || (night ? '#0a0c10' : '#f1f0ec')));
    gl.uniform1f(u.N, night ? 1 : 0);
    var lay = LAYOUT[c.getAttribute('data-layout')] || LAYOUT[kind];
    gl.uniform4fv(u.P1, lay[0]); gl.uniform4fv(u.P2, lay[1]);
    var it = { c: c, gl: gl, u: u, kind: kind, vis: false, dirty: true, shown: false, heal: c.closest('[data-bgfx-heal]'), seed: +(c.getAttribute('data-seed') || 0) };
    items.push(it); io.observe(c);
  }

  function healOf(it) {
    if (!it.heal) return 0;
    var r = it.heal.getBoundingClientRect(), run = Math.max(1, r.height - innerHeight);
    /* fully healed after the first ~35% of the section's scroll */
    return Math.min(1, Math.max(0, -r.top / run / 0.35));
  }
  function draw(it, t) {
    var gl = it.gl, c = it.c, cap = it.kind === 'smear' ? 1.25 : 1;
    var dpr = Math.min(devicePixelRatio || 1, cap);
    var w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(it.u.R, w, h); gl.uniform1f(it.u.T, t + it.seed * 37); gl.uniform1f(it.u.D, dpr);
    gl.uniform1f(it.u.H, reduce ? 0.85 : healOf(it));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    it.dirty = false;
    if (!it.shown) { it.shown = true; c.classList.add('is-live'); c.parentElement.classList.add('has-bgfx'); }
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { items.forEach(function (it) { if (it.c === e.target) { it.vis = e.isIntersecting; it.dirty = true; } }); });
  }, { rootMargin: '120px 0px' });
  addEventListener('resize', function () { items.forEach(function (it) { it.dirty = true; }); });
  addEventListener('scroll', function () { items.forEach(function (it) { if (it.heal) it.dirty = true; }); }, { passive: true });

  var t0 = 0, base = 12, frozen = false;
  window.__bgfx = { items: items, freeze: function (t) { frozen = true; base = t; items.forEach(function (it) { it.dirty = true; }); }, draw: draw };
  function loop(now) {
    var still = reduce || frozen, t = base + (still ? 0 : (now - t0) / 1000);
    for (var i = 0; i < items.length; i++) { var it = items[i]; if (it.vis && (!still || it.dirty)) draw(it, t); }
    requestAnimationFrame(loop);
  }
  /* start drawing, then set up one canvas per idle slot (shader compiles stay short),
     the ones on screen first */
  var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1); };
  function onScreen(c) { var r = c.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }
  function start() {
    var queue = cv.filter(onScreen).concat(cv.filter(function (c) { return !onScreen(c); }));
    t0 = performance.now(); requestAnimationFrame(loop);
    (function next() {
      if (!queue.length) return;
      idle(function () { init(queue.shift()); next(); }, { timeout: 300 });
    })();
  }
  function later() { setTimeout(start, 2500); }
  if (document.readyState === 'complete') later(); else addEventListener('load', later);
})();
