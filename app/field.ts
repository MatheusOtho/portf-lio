export const vertexShader = `
uniform float time;
uniform float mode;
varying float light;
void main(){
 float u=position.x;
 float v=position.y;
 float a=6.283185*u+time*.08;
 float z=v*2.-1.;
 float r=sqrt(max(0.,1.-z*z));
 vec3 p=vec3(cos(a)*r,z,sin(a)*r);
 if(mode<.5){p*=1.+position.z*2.;}
 else if(mode<1.5){
 float b=6.283185*position.z;
 p=vec3(cos(a),sin(a)*.3,sin(a))*(.55+floor(v*4.)*.16);
 p.xy=mat2(cos(b*.02+floor(v*4.)),sin(floor(v*4.)),-sin(floor(v*4.)),cos(b*.02+floor(v*4.)))*p.xy;
 }
 else if(mode<2.5){p=vec3(2.*u-1.,.3*sin(12.*u+time*.4)+.015*z,z);}
 else if(mode<3.5){p=vec3(.25*cos(a+z*5.),z,.25*sin(a+z*5.));}
 else if(mode<4.5){p=vec3(u*2.-1.,z,.2*sin(time+u*7.));}
 light=.25+.38*(1.+p.z);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=1.+light;
}`;
export const fragmentShader = `
uniform vec3 tint;
varying float light;
void main(){gl_FragColor=vec4(tint,light*.48);}`;
function points() {
  const a = new Float32Array(18000);
  for (let i = 0; i < 6000; i++) {
    a[3 * i] = (i * 0.618034) % 1;
    a[3 * i + 1] = ((i * 197) % 6000) / 6000;
    a[3 * i + 2] = ((i * 127) % 6000) / 6000;
  }
  return a;
}
export const coords = points();
export const scenes: Record<string, [number, string]> = {
  home: [0, "#00ff88"],
  about: [0, "#92ffde"],
  skills: [1, "#00e5ff"],
  education: [2, "#83b3ff"],
  experience: [3, "#00ff88"],
  projects: [4, "#00e5ff"],
  certifications: [4, "#ffd277"],
  contact: [5, "#00ff88"],
};
