/* ONDE – il cursore: aureola di luce e onde che deformano l’immagine (WebGL). */
const rp=new Float32Array(96).fill(0),starts=Array(24).fill(-99),sz=Array(24).fill(1);let ri=0,loc={};
if(gl){
  const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D tx;uniform vec2 res,m;uniform vec4 rp[24];uniform float hv;varying vec2 uv;
void main(){
 vec2 a=vec2(res.x/res.y,1.),d=vec2(0.);float l=0.;
 for(int i=0;i<24;i++){float g=rp[i].z;
  if(g<3.5){vec2 v=(uv-rp[i].xy)*a;float r=length(v),s=rp[i].w,f=g*.133*s+.01;
   float e=exp(-pow((r-f)*14./(1.+g*.6),2.))*exp(-g*1.1),w=sin((r-f)*60./(1.+g*.3));
   d+=normalize(v+.0001)*w*e*.012*s;l+=w*e*s;}}
 vec3 c=texture2D(tx,uv+d/a).rgb+l*.09*vec3(1.,.92,.65);
 float h=length((uv-m)*a);
 c+=hv*vec3(1.,.86,.52)*(.28*exp(-h*h*1400.)+.1*exp(-h*h*90.));
 gl_FragColor=vec4(c,1.);}`));
  gl.linkProgram(p);gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  ['res','m','rp','hv'].forEach(n=>loc[n]=gl.getUniformLocation(p,n));
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(([k,v])=>gl.texParameteri(gl.TEXTURE_2D,k,v));
}else{sc.style.cssText='position:fixed;inset:0;width:100%;height:100%';cv.replaceWith(sc)}
function ripple(u,v,s){const i=ri++%24;rp.set([u,v],i*4);starts[i]=t;sz[i]=s}
function renderWaves(){
  if(!gl)return;
    for(let i=0;i<24;i++){rp[i*4+2]=t-starts[i];rp[i*4+3]=sz[i]}
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,sc);
    gl.uniform2f(loc.res,W,H);gl.uniform2f(loc.m,mu[0],mu[1]);gl.uniform4fv(loc.rp,rp);gl.uniform1f(loc.hv,hv);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
}
