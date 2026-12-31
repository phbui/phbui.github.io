import{c as Ha,R as kx,r as yt,j as le}from"./index-D5sXpwDi.js";/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vc="154",Wx=0,Wf=1,Vx=2,fd=1,Xx=2,wi=3,Qi=0,xn=1,Ri=2,Zi=0,us=1,Vf=2,Xf=3,qf=4,qx=5,as=100,Yx=101,jx=102,Yf=103,jf=104,Kx=200,$x=201,Zx=202,Jx=203,hd=204,dd=205,Qx=206,eM=207,tM=208,nM=209,iM=210,rM=0,sM=1,aM=2,lc=3,oM=4,lM=5,cM=6,uM=7,pd=0,fM=1,hM=2,Pi=0,dM=1,pM=2,mM=3,gM=4,_M=5,md=300,ds=301,ps=302,cc=303,uc=304,po=306,fc=1e3,ti=1001,hc=1002,hn=1003,Kf=1004,Pl=1005,Vn=1006,vM=1007,Ys=1008,Ji=1009,xM=1010,MM=1011,xc=1012,gd=1013,ji=1014,Ki=1015,js=1016,_d=1017,vd=1018,_r=1020,SM=1021,ni=1023,EM=1024,yM=1025,vr=1026,ms=1027,TM=1028,xd=1029,bM=1030,Md=1031,Sd=1033,Ul=33776,Il=33777,Dl=33778,Nl=33779,$f=35840,Zf=35841,Jf=35842,Qf=35843,AM=36196,eh=37492,th=37496,nh=37808,ih=37809,rh=37810,sh=37811,ah=37812,oh=37813,lh=37814,ch=37815,uh=37816,fh=37817,hh=37818,dh=37819,ph=37820,mh=37821,Fl=36492,wM=36283,gh=36284,_h=36285,vh=36286,Ed=3e3,xr=3001,RM=3200,CM=3201,LM=0,PM=1,Mr="",rt="srgb",oi="srgb-linear",yd="display-p3",Ol=7680,UM=519,IM=512,DM=513,NM=514,FM=515,OM=516,BM=517,zM=518,GM=519,xh=35044,Mh="300 es",dc=1035,Ci=2e3,fo=2001;class _s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const a=s.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bl=Math.PI/180,pc=180/Math.PI;function Ks(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]).toLowerCase()}function vn(i,e,t){return Math.max(e,Math.min(t,i))}function HM(i,e){return(i%e+e)%e}function zl(i,e,t){return(1-t)*i+t*e}function Sh(i){return(i&i-1)===0&&i!==0}function mc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ka(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Tt{constructor(e=0,t=0){Tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,a=e.elements;return this.x=a[0]*t+a[3]*s+a[6],this.y=a[1]*t+a[4]*s+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(vn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*a+e.x,this.y=l*a+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lt{constructor(e,t,s,a,l,u,c,d,h){lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,u,c,d,h)}set(e,t,s,a,l,u,c,d,h){const p=this.elements;return p[0]=e,p[1]=a,p[2]=c,p[3]=t,p[4]=l,p[5]=d,p[6]=s,p[7]=u,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,u=s[0],c=s[3],d=s[6],h=s[1],p=s[4],g=s[7],_=s[2],M=s[5],y=s[8],b=a[0],v=a[3],m=a[6],L=a[1],E=a[4],I=a[7],D=a[2],B=a[5],F=a[8];return l[0]=u*b+c*L+d*D,l[3]=u*v+c*E+d*B,l[6]=u*m+c*I+d*F,l[1]=h*b+p*L+g*D,l[4]=h*v+p*E+g*B,l[7]=h*m+p*I+g*F,l[2]=_*b+M*L+y*D,l[5]=_*v+M*E+y*B,l[8]=_*m+M*I+y*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8];return t*u*p-t*c*h-s*l*p+s*c*d+a*l*h-a*u*d}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],g=p*u-c*h,_=c*d-p*l,M=h*l-u*d,y=t*g+s*_+a*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/y;return e[0]=g*b,e[1]=(a*h-p*s)*b,e[2]=(c*s-a*u)*b,e[3]=_*b,e[4]=(p*t-a*d)*b,e[5]=(a*l-c*t)*b,e[6]=M*b,e[7]=(s*d-h*t)*b,e[8]=(u*t-s*l)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,a,l,u,c){const d=Math.cos(l),h=Math.sin(l);return this.set(s*d,s*h,-s*(d*u+h*c)+u+e,-a*h,a*d,-a*(-h*u+d*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<9;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gl=new lt;function Td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}const Eh={};function qs(i){i in Eh||(Eh[i]=!0,console.warn(i))}function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const kM=new lt().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),WM=new lt().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]);function VM(i){return i.convertSRGBToLinear().applyMatrix3(WM)}function XM(i){return i.applyMatrix3(kM).convertLinearToSRGB()}const qM={[oi]:i=>i,[rt]:i=>i.convertSRGBToLinear(),[yd]:VM},YM={[oi]:i=>i,[rt]:i=>i.convertLinearToSRGB(),[yd]:XM},$n={enabled:!0,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(i){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!i},get workingColorSpace(){return oi},set workingColorSpace(i){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const s=qM[e],a=YM[t];if(s===void 0||a===void 0)throw new Error(`Unsupported color space conversion, "${e}" to "${t}".`);return a(s(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)}};let Vr;class bd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vr===void 0&&(Vr=ho("canvas")),Vr.width=e.width,Vr.height=e.height;const s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=Vr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ho("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const a=s.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=fs(l[u]/255)*255;return s.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(fs(t[s]/255)*255):t[s]=fs(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jM=0;class Ad{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=Ks(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,c=a.length;u<c;u++)a[u].isDataTexture?l.push(kl(a[u].image)):l.push(kl(a[u]))}else l=kl(a);s.url=l}return t||(e.images[this.uuid]=s),s}}function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let KM=0;class Ln extends _s{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,s=ti,a=ti,l=Vn,u=Ys,c=ni,d=Ji,h=Ln.DEFAULT_ANISOTROPY,p=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KM++}),this.uuid=Ks(),this.name="",this.source=new Ad(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=d,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof p=="string"?this.colorSpace=p:(qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=p===xr?rt:Mr),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fc:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fc:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===rt?xr:Ed}set encoding(e){qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===xr?rt:Mr}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=md;Ln.DEFAULT_ANISOTROPY=1;class en{constructor(e=0,t=0,s=0,a=1){en.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,a){return this.x=e,this.y=t,this.z=s,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*a+u[15]*l,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,a,l;const d=e.elements,h=d[0],p=d[4],g=d[8],_=d[1],M=d[5],y=d[9],b=d[2],v=d[6],m=d[10];if(Math.abs(p-_)<.01&&Math.abs(g-b)<.01&&Math.abs(y-v)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+b)<.1&&Math.abs(y+v)<.1&&Math.abs(h+M+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(h+1)/2,I=(M+1)/2,D=(m+1)/2,B=(p+_)/4,F=(g+b)/4,K=(y+v)/4;return E>I&&E>D?E<.01?(s=0,a=.707106781,l=.707106781):(s=Math.sqrt(E),a=B/s,l=F/s):I>D?I<.01?(s=.707106781,a=0,l=.707106781):(a=Math.sqrt(I),s=B/a,l=K/a):D<.01?(s=.707106781,a=.707106781,l=0):(l=Math.sqrt(D),s=F/l,a=K/l),this.set(s,a,l,t),this}let L=Math.sqrt((v-y)*(v-y)+(g-b)*(g-b)+(_-p)*(_-p));return Math.abs(L)<.001&&(L=1),this.x=(v-y)/L,this.y=(g-b)/L,this.z=(_-p)/L,this.w=Math.acos((h+M+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sr extends _s{constructor(e=1,t=1,s={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t);const a={width:e,height:t,depth:1};s.encoding!==void 0&&(qs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),s.colorSpace=s.encoding===xr?rt:Mr),this.texture=new Ln(a,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=s.generateMipmaps!==void 0?s.generateMipmaps:!1,this.texture.internalFormat=s.internalFormat!==void 0?s.internalFormat:null,this.texture.minFilter=s.minFilter!==void 0?s.minFilter:Vn,this.depthBuffer=s.depthBuffer!==void 0?s.depthBuffer:!0,this.stencilBuffer=s.stencilBuffer!==void 0?s.stencilBuffer:!1,this.depthTexture=s.depthTexture!==void 0?s.depthTexture:null,this.samples=s.samples!==void 0?s.samples:0}setSize(e,t,s=1){(this.width!==e||this.height!==t||this.depth!==s)&&(this.width=e,this.height=t,this.depth=s,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=s,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ad(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wd extends Ln{constructor(e=null,t=1,s=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=hn,this.minFilter=hn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $M extends Ln{constructor(e=null,t=1,s=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=hn,this.minFilter=hn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $s{constructor(e=0,t=0,s=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=a}static slerpFlat(e,t,s,a,l,u,c){let d=s[a+0],h=s[a+1],p=s[a+2],g=s[a+3];const _=l[u+0],M=l[u+1],y=l[u+2],b=l[u+3];if(c===0){e[t+0]=d,e[t+1]=h,e[t+2]=p,e[t+3]=g;return}if(c===1){e[t+0]=_,e[t+1]=M,e[t+2]=y,e[t+3]=b;return}if(g!==b||d!==_||h!==M||p!==y){let v=1-c;const m=d*_+h*M+p*y+g*b,L=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){const D=Math.sqrt(E),B=Math.atan2(D,m*L);v=Math.sin(v*B)/D,c=Math.sin(c*B)/D}const I=c*L;if(d=d*v+_*I,h=h*v+M*I,p=p*v+y*I,g=g*v+b*I,v===1-c){const D=1/Math.sqrt(d*d+h*h+p*p+g*g);d*=D,h*=D,p*=D,g*=D}}e[t]=d,e[t+1]=h,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,s,a,l,u){const c=s[a],d=s[a+1],h=s[a+2],p=s[a+3],g=l[u],_=l[u+1],M=l[u+2],y=l[u+3];return e[t]=c*y+p*g+d*M-h*_,e[t+1]=d*y+p*_+h*g-c*M,e[t+2]=h*y+p*M+c*_-d*g,e[t+3]=p*y-c*g-d*_-h*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,a){return this._x=e,this._y=t,this._z=s,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const s=e._x,a=e._y,l=e._z,u=e._order,c=Math.cos,d=Math.sin,h=c(s/2),p=c(a/2),g=c(l/2),_=d(s/2),M=d(a/2),y=d(l/2);switch(u){case"XYZ":this._x=_*p*g+h*M*y,this._y=h*M*g-_*p*y,this._z=h*p*y+_*M*g,this._w=h*p*g-_*M*y;break;case"YXZ":this._x=_*p*g+h*M*y,this._y=h*M*g-_*p*y,this._z=h*p*y-_*M*g,this._w=h*p*g+_*M*y;break;case"ZXY":this._x=_*p*g-h*M*y,this._y=h*M*g+_*p*y,this._z=h*p*y+_*M*g,this._w=h*p*g-_*M*y;break;case"ZYX":this._x=_*p*g-h*M*y,this._y=h*M*g+_*p*y,this._z=h*p*y-_*M*g,this._w=h*p*g+_*M*y;break;case"YZX":this._x=_*p*g+h*M*y,this._y=h*M*g+_*p*y,this._z=h*p*y-_*M*g,this._w=h*p*g-_*M*y;break;case"XZY":this._x=_*p*g-h*M*y,this._y=h*M*g-_*p*y,this._z=h*p*y+_*M*g,this._w=h*p*g+_*M*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,a=Math.sin(s);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],a=t[4],l=t[8],u=t[1],c=t[5],d=t[9],h=t[2],p=t[6],g=t[10],_=s+c+g;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(p-d)*M,this._y=(l-h)*M,this._z=(u-a)*M}else if(s>c&&s>g){const M=2*Math.sqrt(1+s-c-g);this._w=(p-d)/M,this._x=.25*M,this._y=(a+u)/M,this._z=(l+h)/M}else if(c>g){const M=2*Math.sqrt(1+c-s-g);this._w=(l-h)/M,this._x=(a+u)/M,this._y=.25*M,this._z=(d+p)/M}else{const M=2*Math.sqrt(1+g-s-c);this._w=(u-a)/M,this._x=(l+h)/M,this._y=(d+p)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const a=Math.min(1,t/s);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,a=e._y,l=e._z,u=e._w,c=t._x,d=t._y,h=t._z,p=t._w;return this._x=s*p+u*c+a*h-l*d,this._y=a*p+u*d+l*c-s*h,this._z=l*p+u*h+s*d-a*c,this._w=u*p-s*c-a*d-l*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,a=this._y,l=this._z,u=this._w;let c=u*e._w+s*e._x+a*e._y+l*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=u,this._x=s,this._y=a,this._z=l,this;const d=1-c*c;if(d<=Number.EPSILON){const M=1-t;return this._w=M*u+t*this._w,this._x=M*s+t*this._x,this._y=M*a+t*this._y,this._z=M*l+t*this._z,this.normalize(),this._onChangeCallback(),this}const h=Math.sqrt(d),p=Math.atan2(h,c),g=Math.sin((1-t)*p)/h,_=Math.sin(t*p)/h;return this._w=u*g+this._w*_,this._x=s*g+this._x*_,this._y=a*g+this._y*_,this._z=l*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=Math.random(),t=Math.sqrt(1-e),s=Math.sqrt(e),a=2*Math.PI*Math.random(),l=2*Math.PI*Math.random();return this.set(t*Math.cos(a),s*Math.sin(l),s*Math.cos(l),t*Math.sin(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,t=0,s=0){Y.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*a,this.y=l[1]*t+l[4]*s+l[7]*a,this.z=l[2]*t+l[5]*s+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,a=this.z,l=e.x,u=e.y,c=e.z,d=e.w,h=d*t+u*a-c*s,p=d*s+c*t-l*a,g=d*a+l*s-u*t,_=-l*t-u*s-c*a;return this.x=h*d+_*-l+p*-c-g*-u,this.y=p*d+_*-u+g*-l-h*-c,this.z=g*d+_*-c+h*-u-p*-l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*a,this.y=l[1]*t+l[5]*s+l[9]*a,this.z=l[2]*t+l[6]*s+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,a=e.y,l=e.z,u=t.x,c=t.y,d=t.z;return this.x=a*d-l*c,this.y=l*u-s*d,this.z=s*c-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(vn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,a=this.z-e.z;return t*t+s*s+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const a=Math.sin(t)*e;return this.x=a*Math.sin(s),this.y=Math.cos(t)*e,this.z=a*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,s=Math.sqrt(1-e**2);return this.x=s*Math.cos(t),this.y=s*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wl=new Y,yh=new $s;class Zs{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){if(e.updateWorldMatrix(!1,!1),e.boundingBox!==void 0)e.boundingBox===null&&e.computeBoundingBox(),Xr.copy(e.boundingBox),Xr.applyMatrix4(e.matrixWorld),this.union(Xr);else{const a=e.geometry;if(a!==void 0)if(t&&a.attributes!==void 0&&a.attributes.position!==void 0){const l=a.attributes.position;for(let u=0,c=l.count;u<c;u++)Si.fromBufferAttribute(l,u).applyMatrix4(e.matrixWorld),this.expandByPoint(Si)}else a.boundingBox===null&&a.computeBoundingBox(),Xr.copy(a.boundingBox),Xr.applyMatrix4(e.matrixWorld),this.union(Xr)}const s=e.children;for(let a=0,l=s.length;a<l;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),Wa.subVectors(this.max,Bs),qr.subVectors(e.a,Bs),Yr.subVectors(e.b,Bs),jr.subVectors(e.c,Bs),Vi.subVectors(Yr,qr),Xi.subVectors(jr,Yr),cr.subVectors(qr,jr);let t=[0,-Vi.z,Vi.y,0,-Xi.z,Xi.y,0,-cr.z,cr.y,Vi.z,0,-Vi.x,Xi.z,0,-Xi.x,cr.z,0,-cr.x,-Vi.y,Vi.x,0,-Xi.y,Xi.x,0,-cr.y,cr.x,0];return!Vl(t,qr,Yr,jr,Wa)||(t=[1,0,0,0,1,0,0,0,1],!Vl(t,qr,Yr,jr,Wa))?!1:(Va.crossVectors(Vi,Xi),t=[Va.x,Va.y,Va.z],Vl(t,qr,Yr,jr,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Mi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Si=new Y,Xr=new Zs,qr=new Y,Yr=new Y,jr=new Y,Vi=new Y,Xi=new Y,cr=new Y,Bs=new Y,Wa=new Y,Va=new Y,ur=new Y;function Vl(i,e,t,s,a){for(let l=0,u=i.length-3;l<=u;l+=3){ur.fromArray(i,l);const c=a.x*Math.abs(ur.x)+a.y*Math.abs(ur.y)+a.z*Math.abs(ur.z),d=e.dot(ur),h=t.dot(ur),p=s.dot(ur);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>c)return!1}return!0}const ZM=new Zs,zs=new Y,Xl=new Y;class Mc{constructor(e=new Y,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):ZM.setFromPoints(e).getCenter(s);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);const t=zs.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),a=(s-this.radius)*.5;this.center.addScaledVector(zs,a/s),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Xl)),this.expandByPoint(zs.copy(e.center).sub(Xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new Y,ql=new Y,Xa=new Y,qi=new Y,Yl=new Y,qa=new Y,jl=new Y;class JM{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,s,a){ql.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(ql);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Xa),c=qi.dot(this.direction),d=-qi.dot(Xa),h=qi.lengthSq(),p=Math.abs(1-u*u);let g,_,M,y;if(p>0)if(g=u*d-c,_=u*c-d,y=l*p,g>=0)if(_>=-y)if(_<=y){const b=1/p;g*=b,_*=b,M=g*(g+u*_+2*c)+_*(u*g+_+2*d)+h}else _=l,g=Math.max(0,-(u*_+c)),M=-g*g+_*(_+2*d)+h;else _=-l,g=Math.max(0,-(u*_+c)),M=-g*g+_*(_+2*d)+h;else _<=-y?(g=Math.max(0,-(-u*l+c)),_=g>0?-l:Math.min(Math.max(-l,-d),l),M=-g*g+_*(_+2*d)+h):_<=y?(g=0,_=Math.min(Math.max(-l,-d),l),M=_*(_+2*d)+h):(g=Math.max(0,-(u*l+c)),_=g>0?l:Math.min(Math.max(-l,-d),l),M=-g*g+_*(_+2*d)+h);else _=u>0?-l:l,g=Math.max(0,-(u*_+c)),M=-g*g+_*(_+2*d)+h;return s&&s.copy(this.origin).addScaledVector(this.direction,g),a&&a.copy(ql).addScaledVector(Xa,_),M}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);const s=Ei.dot(this.direction),a=Ei.dot(Ei)-s*s,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),c=s-u,d=s+u;return d<0?null:c<0?this.at(d,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,a,l,u,c,d;const h=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return h>=0?(s=(e.min.x-_.x)*h,a=(e.max.x-_.x)*h):(s=(e.max.x-_.x)*h,a=(e.min.x-_.x)*h),p>=0?(l=(e.min.y-_.y)*p,u=(e.max.y-_.y)*p):(l=(e.max.y-_.y)*p,u=(e.min.y-_.y)*p),s>u||l>a||((l>s||isNaN(s))&&(s=l),(u<a||isNaN(a))&&(a=u),g>=0?(c=(e.min.z-_.z)*g,d=(e.max.z-_.z)*g):(c=(e.max.z-_.z)*g,d=(e.min.z-_.z)*g),s>d||c>a)||((c>s||s!==s)&&(s=c),(d<a||a!==a)&&(a=d),a<0)?null:this.at(s>=0?s:a,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,s,a,l){Yl.subVectors(t,e),qa.subVectors(s,e),jl.crossVectors(Yl,qa);let u=this.direction.dot(jl),c;if(u>0){if(a)return null;c=1}else if(u<0)c=-1,u=-u;else return null;qi.subVectors(this.origin,e);const d=c*this.direction.dot(qa.crossVectors(qi,qa));if(d<0)return null;const h=c*this.direction.dot(Yl.cross(qi));if(h<0||d+h>u)return null;const p=-c*qi.dot(jl);return p<0?null:this.at(p/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,t,s,a,l,u,c,d,h,p,g,_,M,y,b,v){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,u,c,d,h,p,g,_,M,y,b,v)}set(e,t,s,a,l,u,c,d,h,p,g,_,M,y,b,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=s,m[12]=a,m[1]=l,m[5]=u,m[9]=c,m[13]=d,m[2]=h,m[6]=p,m[10]=g,m[14]=_,m[3]=M,m[7]=y,m[11]=b,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,a=1/Kr.setFromMatrixColumn(e,0).length(),l=1/Kr.setFromMatrixColumn(e,1).length(),u=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=s[0]*a,t[1]=s[1]*a,t[2]=s[2]*a,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,a=e.y,l=e.z,u=Math.cos(s),c=Math.sin(s),d=Math.cos(a),h=Math.sin(a),p=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const _=u*p,M=u*g,y=c*p,b=c*g;t[0]=d*p,t[4]=-d*g,t[8]=h,t[1]=M+y*h,t[5]=_-b*h,t[9]=-c*d,t[2]=b-_*h,t[6]=y+M*h,t[10]=u*d}else if(e.order==="YXZ"){const _=d*p,M=d*g,y=h*p,b=h*g;t[0]=_+b*c,t[4]=y*c-M,t[8]=u*h,t[1]=u*g,t[5]=u*p,t[9]=-c,t[2]=M*c-y,t[6]=b+_*c,t[10]=u*d}else if(e.order==="ZXY"){const _=d*p,M=d*g,y=h*p,b=h*g;t[0]=_-b*c,t[4]=-u*g,t[8]=y+M*c,t[1]=M+y*c,t[5]=u*p,t[9]=b-_*c,t[2]=-u*h,t[6]=c,t[10]=u*d}else if(e.order==="ZYX"){const _=u*p,M=u*g,y=c*p,b=c*g;t[0]=d*p,t[4]=y*h-M,t[8]=_*h+b,t[1]=d*g,t[5]=b*h+_,t[9]=M*h-y,t[2]=-h,t[6]=c*d,t[10]=u*d}else if(e.order==="YZX"){const _=u*d,M=u*h,y=c*d,b=c*h;t[0]=d*p,t[4]=b-_*g,t[8]=y*g+M,t[1]=g,t[5]=u*p,t[9]=-c*p,t[2]=-h*p,t[6]=M*g+y,t[10]=_-b*g}else if(e.order==="XZY"){const _=u*d,M=u*h,y=c*d,b=c*h;t[0]=d*p,t[4]=-g,t[8]=h*p,t[1]=_*g+b,t[5]=u*p,t[9]=M*g-y,t[2]=y*g-M,t[6]=c*p,t[10]=b*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(QM,e,eS)}lookAt(e,t,s){const a=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Yi.crossVectors(s,Rn),Yi.lengthSq()===0&&(Math.abs(s.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Yi.crossVectors(s,Rn)),Yi.normalize(),Ya.crossVectors(Rn,Yi),a[0]=Yi.x,a[4]=Ya.x,a[8]=Rn.x,a[1]=Yi.y,a[5]=Ya.y,a[9]=Rn.y,a[2]=Yi.z,a[6]=Ya.z,a[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,u=s[0],c=s[4],d=s[8],h=s[12],p=s[1],g=s[5],_=s[9],M=s[13],y=s[2],b=s[6],v=s[10],m=s[14],L=s[3],E=s[7],I=s[11],D=s[15],B=a[0],F=a[4],K=a[8],w=a[12],U=a[1],se=a[5],me=a[9],q=a[13],$=a[2],J=a[6],fe=a[10],ie=a[14],Q=a[3],de=a[7],he=a[11],W=a[15];return l[0]=u*B+c*U+d*$+h*Q,l[4]=u*F+c*se+d*J+h*de,l[8]=u*K+c*me+d*fe+h*he,l[12]=u*w+c*q+d*ie+h*W,l[1]=p*B+g*U+_*$+M*Q,l[5]=p*F+g*se+_*J+M*de,l[9]=p*K+g*me+_*fe+M*he,l[13]=p*w+g*q+_*ie+M*W,l[2]=y*B+b*U+v*$+m*Q,l[6]=y*F+b*se+v*J+m*de,l[10]=y*K+b*me+v*fe+m*he,l[14]=y*w+b*q+v*ie+m*W,l[3]=L*B+E*U+I*$+D*Q,l[7]=L*F+E*se+I*J+D*de,l[11]=L*K+E*me+I*fe+D*he,l[15]=L*w+E*q+I*ie+D*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],a=e[8],l=e[12],u=e[1],c=e[5],d=e[9],h=e[13],p=e[2],g=e[6],_=e[10],M=e[14],y=e[3],b=e[7],v=e[11],m=e[15];return y*(+l*d*g-a*h*g-l*c*_+s*h*_+a*c*M-s*d*M)+b*(+t*d*M-t*h*_+l*u*_-a*u*M+a*h*p-l*d*p)+v*(+t*h*g-t*c*M-l*u*g+s*u*M+l*c*p-s*h*p)+m*(-a*c*p-t*d*g+t*c*_+a*u*g-s*u*_+s*d*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],g=e[9],_=e[10],M=e[11],y=e[12],b=e[13],v=e[14],m=e[15],L=g*v*h-b*_*h+b*d*M-c*v*M-g*d*m+c*_*m,E=y*_*h-p*v*h-y*d*M+u*v*M+p*d*m-u*_*m,I=p*b*h-y*g*h+y*c*M-u*b*M-p*c*m+u*g*m,D=y*g*d-p*b*d-y*c*_+u*b*_+p*c*v-u*g*v,B=t*L+s*E+a*I+l*D;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/B;return e[0]=L*F,e[1]=(b*_*l-g*v*l-b*a*M+s*v*M+g*a*m-s*_*m)*F,e[2]=(c*v*l-b*d*l+b*a*h-s*v*h-c*a*m+s*d*m)*F,e[3]=(g*d*l-c*_*l-g*a*h+s*_*h+c*a*M-s*d*M)*F,e[4]=E*F,e[5]=(p*v*l-y*_*l+y*a*M-t*v*M-p*a*m+t*_*m)*F,e[6]=(y*d*l-u*v*l-y*a*h+t*v*h+u*a*m-t*d*m)*F,e[7]=(u*_*l-p*d*l+p*a*h-t*_*h-u*a*M+t*d*M)*F,e[8]=I*F,e[9]=(y*g*l-p*b*l-y*s*M+t*b*M+p*s*m-t*g*m)*F,e[10]=(u*b*l-y*c*l+y*s*h-t*b*h-u*s*m+t*c*m)*F,e[11]=(p*c*l-u*g*l-p*s*h+t*g*h+u*s*M-t*c*M)*F,e[12]=D*F,e[13]=(p*b*a-y*g*a+y*s*_-t*b*_-p*s*v+t*g*v)*F,e[14]=(y*c*a-u*b*a-y*s*d+t*b*d+u*s*v-t*c*v)*F,e[15]=(u*g*a-p*c*a+p*s*d-t*g*d-u*s*_+t*c*_)*F,this}scale(e){const t=this.elements,s=e.x,a=e.y,l=e.z;return t[0]*=s,t[4]*=a,t[8]*=l,t[1]*=s,t[5]*=a,t[9]*=l,t[2]*=s,t[6]*=a,t[10]*=l,t[3]*=s,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,a))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),a=Math.sin(t),l=1-s,u=e.x,c=e.y,d=e.z,h=l*u,p=l*c;return this.set(h*u+s,h*c-a*d,h*d+a*c,0,h*c+a*d,p*c+s,p*d-a*u,0,h*d-a*c,p*d+a*u,l*d*d+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,a,l,u){return this.set(1,s,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,s){const a=this.elements,l=t._x,u=t._y,c=t._z,d=t._w,h=l+l,p=u+u,g=c+c,_=l*h,M=l*p,y=l*g,b=u*p,v=u*g,m=c*g,L=d*h,E=d*p,I=d*g,D=s.x,B=s.y,F=s.z;return a[0]=(1-(b+m))*D,a[1]=(M+I)*D,a[2]=(y-E)*D,a[3]=0,a[4]=(M-I)*B,a[5]=(1-(_+m))*B,a[6]=(v+L)*B,a[7]=0,a[8]=(y+E)*F,a[9]=(v-L)*F,a[10]=(1-(_+b))*F,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,s){const a=this.elements;let l=Kr.set(a[0],a[1],a[2]).length();const u=Kr.set(a[4],a[5],a[6]).length(),c=Kr.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],Zn.copy(this);const h=1/l,p=1/u,g=1/c;return Zn.elements[0]*=h,Zn.elements[1]*=h,Zn.elements[2]*=h,Zn.elements[4]*=p,Zn.elements[5]*=p,Zn.elements[6]*=p,Zn.elements[8]*=g,Zn.elements[9]*=g,Zn.elements[10]*=g,t.setFromRotationMatrix(Zn),s.x=l,s.y=u,s.z=c,this}makePerspective(e,t,s,a,l,u,c=Ci){const d=this.elements,h=2*l/(t-e),p=2*l/(s-a),g=(t+e)/(t-e),_=(s+a)/(s-a);let M,y;if(c===Ci)M=-(u+l)/(u-l),y=-2*u*l/(u-l);else if(c===fo)M=-u/(u-l),y=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=h,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=p,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=M,d[14]=y,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,s,a,l,u,c=Ci){const d=this.elements,h=1/(t-e),p=1/(s-a),g=1/(u-l),_=(t+e)*h,M=(s+a)*p;let y,b;if(c===Ci)y=(u+l)*g,b=-2*g;else if(c===fo)y=l*g,b=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-_,d[1]=0,d[5]=2*p,d[9]=0,d[13]=-M,d[2]=0,d[6]=0,d[10]=b,d[14]=-y,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<16;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const Kr=new Y,Zn=new tn,QM=new Y(0,0,0),eS=new Y(1,1,1),Yi=new Y,Ya=new Y,Rn=new Y,Th=new tn,bh=new $s;class mo{constructor(e=0,t=0,s=0,a=mo.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,a=this._order){return this._x=e,this._y=t,this._z=s,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const a=e.elements,l=a[0],u=a[4],c=a[8],d=a[1],h=a[5],p=a[9],g=a[2],_=a[6],M=a[10];switch(t){case"XYZ":this._y=Math.asin(vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,M),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(_,h),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,M),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(vn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-vn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(c,M));break;case"XZY":this._z=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,h),this._y=Math.atan2(c,l)):(this._x=Math.atan2(-p,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return Th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Th,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bh.setFromEuler(this),this.setFromQuaternion(bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mo.DEFAULT_ORDER="XYZ";class Rd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tS=0;const Ah=new Y,$r=new $s,yi=new tn,ja=new Y,Gs=new Y,nS=new Y,iS=new $s,wh=new Y(1,0,0),Rh=new Y(0,1,0),Ch=new Y(0,0,1),rS={type:"added"},Lh={type:"removed"};class Pn extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tS++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pn.DEFAULT_UP.clone();const e=new Y,t=new mo,s=new $s,a=new Y(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new tn},normalMatrix:{value:new lt}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=Pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Rd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(wh,e)}rotateY(e){return this.rotateOnAxis(Rh,e)}rotateZ(e){return this.rotateOnAxis(Ch,e)}translateOnAxis(e,t){return Ah.copy(e).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wh,e)}translateY(e){return this.translateOnAxis(Rh,e)}translateZ(e){return this.translateOnAxis(Ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?ja.copy(e):ja.set(e,t,s);const a=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Gs,ja,this.up):yi.lookAt(ja,Gs,this.up),this.quaternion.setFromRotationMatrix(yi),a&&(yi.extractRotation(a.matrixWorld),$r.setFromRotationMatrix(yi),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(rS)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lh)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(Lh)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,a=this.children.length;s<a;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t){let s=[];this[e]===t&&s.push(this);for(let a=0,l=this.children.length;a<l;a++){const u=this.children[a].getObjectsByProperty(e,t);u.length>0&&(s=s.concat(u))}return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,e,nS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,iS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,a=t.length;s<a;s++){const l=t[s];(l.matrixWorldAutoUpdate===!0||e===!0)&&l.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++){const c=a[l];c.matrixWorldAutoUpdate===!0&&c.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()));function l(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const d=c.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){const g=d[h];l(e.shapes,g)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let d=0,h=this.material.length;d<h;d++)c.push(l(e.materials,this.material[d]));a.material=c}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let c=0;c<this.children.length;c++)a.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let c=0;c<this.animations.length;c++){const d=this.animations[c];a.animations.push(l(e.animations,d))}}if(t){const c=u(e.geometries),d=u(e.materials),h=u(e.textures),p=u(e.images),g=u(e.shapes),_=u(e.skeletons),M=u(e.animations),y=u(e.nodes);c.length>0&&(s.geometries=c),d.length>0&&(s.materials=d),h.length>0&&(s.textures=h),p.length>0&&(s.images=p),g.length>0&&(s.shapes=g),_.length>0&&(s.skeletons=_),M.length>0&&(s.animations=M),y.length>0&&(s.nodes=y)}return s.object=a,s;function u(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const a=e.children[s];this.add(a.clone())}return this}}Pn.DEFAULT_UP=new Y(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new Y,Ti=new Y,Kl=new Y,bi=new Y,Zr=new Y,Jr=new Y,Ph=new Y,$l=new Y,Zl=new Y,Jl=new Y;let Ka=!1;class ei{constructor(e=new Y,t=new Y,s=new Y){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,a){a.subVectors(s,t),Jn.subVectors(e,t),a.cross(Jn);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,s,a,l){Jn.subVectors(a,t),Ti.subVectors(s,t),Kl.subVectors(e,t);const u=Jn.dot(Jn),c=Jn.dot(Ti),d=Jn.dot(Kl),h=Ti.dot(Ti),p=Ti.dot(Kl),g=u*h-c*c;if(g===0)return l.set(-2,-1,-1);const _=1/g,M=(h*d-c*p)*_,y=(u*p-c*d)*_;return l.set(1-M-y,y,M)}static containsPoint(e,t,s,a){return this.getBarycoord(e,t,s,a,bi),bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getUV(e,t,s,a,l,u,c,d){return Ka===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ka=!0),this.getInterpolation(e,t,s,a,l,u,c,d)}static getInterpolation(e,t,s,a,l,u,c,d){return this.getBarycoord(e,t,s,a,bi),d.setScalar(0),d.addScaledVector(l,bi.x),d.addScaledVector(u,bi.y),d.addScaledVector(c,bi.z),d}static isFrontFacing(e,t,s,a){return Jn.subVectors(s,t),Ti.subVectors(e,t),Jn.cross(Ti).dot(a)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,a){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,s,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Jn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,s,a,l){return Ka===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ka=!0),ei.getInterpolation(e,this.a,this.b,this.c,t,s,a,l)}getInterpolation(e,t,s,a,l){return ei.getInterpolation(e,this.a,this.b,this.c,t,s,a,l)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,a=this.b,l=this.c;let u,c;Zr.subVectors(a,s),Jr.subVectors(l,s),$l.subVectors(e,s);const d=Zr.dot($l),h=Jr.dot($l);if(d<=0&&h<=0)return t.copy(s);Zl.subVectors(e,a);const p=Zr.dot(Zl),g=Jr.dot(Zl);if(p>=0&&g<=p)return t.copy(a);const _=d*g-p*h;if(_<=0&&d>=0&&p<=0)return u=d/(d-p),t.copy(s).addScaledVector(Zr,u);Jl.subVectors(e,l);const M=Zr.dot(Jl),y=Jr.dot(Jl);if(y>=0&&M<=y)return t.copy(l);const b=M*h-d*y;if(b<=0&&h>=0&&y<=0)return c=h/(h-y),t.copy(s).addScaledVector(Jr,c);const v=p*y-M*g;if(v<=0&&g-p>=0&&M-y>=0)return Ph.subVectors(l,a),c=(g-p)/(g-p+(M-y)),t.copy(a).addScaledVector(Ph,c);const m=1/(v+b+_);return u=b*m,c=_*m,t.copy(s).addScaledVector(Zr,u).addScaledVector(Jr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let sS=0;class go extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sS++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=us,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hd,this.blendDst=dd,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=lc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=UM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ol,this.stencilZFail=Ol,this.stencilZPass=Ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(s):a&&a.isVector3&&s&&s.isVector3?a.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(s.blending=this.blending),this.side!==Qi&&(s.side=this.side),this.vertexColors&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=this.transparent),s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.stencilWrite=this.stencilWrite,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=this.alphaHash),this.alphaToCoverage===!0&&(s.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(s.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(s.wireframe=this.wireframe),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=this.flatShading),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function a(l){const u=[];for(const c in l){const d=l[c];delete d.metadata,u.push(d)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const a=t.length;s=new Array(a);for(let l=0;l!==a;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class At{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$n.toWorkingColorSpace(this,t),this}setRGB(e,t,s,a=$n.workingColorSpace){return this.r=e,this.g=t,this.b=s,$n.toWorkingColorSpace(this,a),this}setHSL(e,t,s,a=$n.workingColorSpace){if(e=HM(e,1),t=vn(t,0,1),s=vn(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=Ql(u,l,e+1/3),this.g=Ql(u,l,e),this.b=Ql(u,l,e-1/3)}return $n.toWorkingColorSpace(this,a),this}setStyle(e,t=rt){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],c=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){const s=Cd[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=Hl(e.r),this.g=Hl(e.g),this.b=Hl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return $n.fromWorkingColorSpace(on.copy(this),e),Math.round(vn(on.r*255,0,255))*65536+Math.round(vn(on.g*255,0,255))*256+Math.round(vn(on.b*255,0,255))}getHexString(e=rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$n.workingColorSpace){$n.fromWorkingColorSpace(on.copy(this),t);const s=on.r,a=on.g,l=on.b,u=Math.max(s,a,l),c=Math.min(s,a,l);let d,h;const p=(c+u)/2;if(c===u)d=0,h=0;else{const g=u-c;switch(h=p<=.5?g/(u+c):g/(2-u-c),u){case s:d=(a-l)/g+(a<l?6:0);break;case a:d=(l-s)/g+2;break;case l:d=(s-a)/g+4;break}d/=6}return e.h=d,e.s=h,e.l=p,e}getRGB(e,t=$n.workingColorSpace){return $n.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=rt){$n.fromWorkingColorSpace(on.copy(this),e);const t=on.r,s=on.g,a=on.b;return e!==rt?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(a*255)})`}offsetHSL(e,t,s){return this.getHSL(Qn),Qn.h+=e,Qn.s+=t,Qn.l+=s,this.setHSL(Qn.h,Qn.s,Qn.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL($a);const s=zl(Qn.h,$a.h,t),a=zl(Qn.s,$a.s,t),l=zl(Qn.l,$a.l,t);return this.setHSL(s,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*a,this.g=l[1]*t+l[4]*s+l[7]*a,this.b=l[2]*t+l[5]*s+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new At;At.NAMES=Cd;class Sc extends go{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new Y,Za=new Tt;class Un{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=xh,this.updateRange={offset:0,count:-1},this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[s+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Za.fromBufferAttribute(this,t),Za.applyMatrix3(e),this.setXY(t,Za.x,Za.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ka(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ka(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ka(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ka(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,a){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),s=wn(s,this.array),a=wn(a,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this}setXYZW(e,t,s,a,l){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),s=wn(s,this.array),a=wn(a,this.array),l=wn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xh&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}class Ld extends Un{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class Pd extends Un{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class Ui extends Un{constructor(e,t,s){super(new Float32Array(e),t,s)}}let aS=0;const Wn=new tn,ec=new Pn,Qr=new Y,Cn=new Zs,Hs=new Zs,$t=new Y;class Ii extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aS++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Td(e)?Pd:Ld)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new lt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,s){return Wn.makeTranslation(e,t,s),this.applyMatrix4(Wn),this}scale(e,t,s){return Wn.makeScale(e,t,s),this.applyMatrix4(Wn),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const t=[];for(let s=0,a=e.length;s<a;s++){const l=e[s];t.push(l.x,l.y,l.z||0)}return this.setAttribute("position",new Ui(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];Cn.setFromBufferAttribute(l),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new Y,1/0);return}if(e){const s=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const c=t[l];Hs.setFromBufferAttribute(c),this.morphTargetsRelative?($t.addVectors(Cn.min,Hs.min),Cn.expandByPoint($t),$t.addVectors(Cn.max,Hs.max),Cn.expandByPoint($t)):(Cn.expandByPoint(Hs.min),Cn.expandByPoint(Hs.max))}Cn.getCenter(s);let a=0;for(let l=0,u=e.count;l<u;l++)$t.fromBufferAttribute(e,l),a=Math.max(a,s.distanceToSquared($t));if(t)for(let l=0,u=t.length;l<u;l++){const c=t[l],d=this.morphTargetsRelative;for(let h=0,p=c.count;h<p;h++)$t.fromBufferAttribute(c,h),d&&(Qr.fromBufferAttribute(e,h),$t.add(Qr)),a=Math.max(a,s.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.array,a=t.position.array,l=t.normal.array,u=t.uv.array,c=a.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*c),4));const d=this.getAttribute("tangent").array,h=[],p=[];for(let U=0;U<c;U++)h[U]=new Y,p[U]=new Y;const g=new Y,_=new Y,M=new Y,y=new Tt,b=new Tt,v=new Tt,m=new Y,L=new Y;function E(U,se,me){g.fromArray(a,U*3),_.fromArray(a,se*3),M.fromArray(a,me*3),y.fromArray(u,U*2),b.fromArray(u,se*2),v.fromArray(u,me*2),_.sub(g),M.sub(g),b.sub(y),v.sub(y);const q=1/(b.x*v.y-v.x*b.y);isFinite(q)&&(m.copy(_).multiplyScalar(v.y).addScaledVector(M,-b.y).multiplyScalar(q),L.copy(M).multiplyScalar(b.x).addScaledVector(_,-v.x).multiplyScalar(q),h[U].add(m),h[se].add(m),h[me].add(m),p[U].add(L),p[se].add(L),p[me].add(L))}let I=this.groups;I.length===0&&(I=[{start:0,count:s.length}]);for(let U=0,se=I.length;U<se;++U){const me=I[U],q=me.start,$=me.count;for(let J=q,fe=q+$;J<fe;J+=3)E(s[J+0],s[J+1],s[J+2])}const D=new Y,B=new Y,F=new Y,K=new Y;function w(U){F.fromArray(l,U*3),K.copy(F);const se=h[U];D.copy(se),D.sub(F.multiplyScalar(F.dot(se))).normalize(),B.crossVectors(K,se);const q=B.dot(p[U])<0?-1:1;d[U*4]=D.x,d[U*4+1]=D.y,d[U*4+2]=D.z,d[U*4+3]=q}for(let U=0,se=I.length;U<se;++U){const me=I[U],q=me.start,$=me.count;for(let J=q,fe=q+$;J<fe;J+=3)w(s[J+0]),w(s[J+1]),w(s[J+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Un(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let _=0,M=s.count;_<M;_++)s.setXYZ(_,0,0,0);const a=new Y,l=new Y,u=new Y,c=new Y,d=new Y,h=new Y,p=new Y,g=new Y;if(e)for(let _=0,M=e.count;_<M;_+=3){const y=e.getX(_+0),b=e.getX(_+1),v=e.getX(_+2);a.fromBufferAttribute(t,y),l.fromBufferAttribute(t,b),u.fromBufferAttribute(t,v),p.subVectors(u,l),g.subVectors(a,l),p.cross(g),c.fromBufferAttribute(s,y),d.fromBufferAttribute(s,b),h.fromBufferAttribute(s,v),c.add(p),d.add(p),h.add(p),s.setXYZ(y,c.x,c.y,c.z),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(v,h.x,h.y,h.z)}else for(let _=0,M=t.count;_<M;_+=3)a.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),u.fromBufferAttribute(t,_+2),p.subVectors(u,l),g.subVectors(a,l),p.cross(g),s.setXYZ(_+0,p.x,p.y,p.z),s.setXYZ(_+1,p.x,p.y,p.z),s.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(c,d){const h=c.array,p=c.itemSize,g=c.normalized,_=new h.constructor(d.length*p);let M=0,y=0;for(let b=0,v=d.length;b<v;b++){c.isInterleavedBufferAttribute?M=d[b]*c.data.stride+c.offset:M=d[b]*p;for(let m=0;m<p;m++)_[y++]=h[M++]}return new Un(_,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ii,s=this.index.array,a=this.attributes;for(const c in a){const d=a[c],h=e(d,s);t.setAttribute(c,h)}const l=this.morphAttributes;for(const c in l){const d=[],h=l[c];for(let p=0,g=h.length;p<g;p++){const _=h[p],M=e(_,s);d.push(M)}t.morphAttributes[c]=d}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let c=0,d=u.length;c<d;c++){const h=u[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const d in s){const h=s[d];e.data.attributes[d]=h.toJSON(e.data)}const a={};let l=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],p=[];for(let g=0,_=h.length;g<_;g++){const M=h[g];p.push(M.toJSON(e.data))}p.length>0&&(a[d]=p,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const a=e.attributes;for(const h in a){const p=a[h];this.setAttribute(h,p.clone(t))}const l=e.morphAttributes;for(const h in l){const p=[],g=l[h];for(let _=0,M=g.length;_<M;_++)p.push(g[_].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,p=u.length;h<p;h++){const g=u[h];this.addGroup(g.start,g.count,g.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uh=new tn,fr=new JM,Ja=new Mc,Ih=new Y,es=new Y,ts=new Y,ns=new Y,tc=new Y,Qa=new Y,eo=new Tt,to=new Tt,no=new Tt,Dh=new Y,Nh=new Y,Fh=new Y,io=new Y,ro=new Y;class Li extends Pn{constructor(e=new Ii,t=new Sc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const c=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=l}}}}getVertexPosition(e,t){const s=this.geometry,a=s.attributes.position,l=s.morphAttributes.position,u=s.morphTargetsRelative;t.fromBufferAttribute(a,e);const c=this.morphTargetInfluences;if(l&&c){Qa.set(0,0,0);for(let d=0,h=l.length;d<h;d++){const p=c[d],g=l[d];p!==0&&(tc.fromBufferAttribute(g,e),u?Qa.addScaledVector(tc,p):Qa.addScaledVector(tc.sub(t),p))}t.add(Qa)}return t}raycast(e,t){const s=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ja.copy(s.boundingSphere),Ja.applyMatrix4(l),fr.copy(e.ray).recast(e.near),!(Ja.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Ja,Ih)===null||fr.origin.distanceToSquared(Ih)>(e.far-e.near)**2))&&(Uh.copy(l).invert(),fr.copy(e.ray).applyMatrix4(Uh),!(s.boundingBox!==null&&fr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,s){let a;const l=this.geometry,u=this.material,c=l.index,d=l.attributes.position,h=l.attributes.uv,p=l.attributes.uv1,g=l.attributes.normal,_=l.groups,M=l.drawRange;if(c!==null)if(Array.isArray(u))for(let y=0,b=_.length;y<b;y++){const v=_[y],m=u[v.materialIndex],L=Math.max(v.start,M.start),E=Math.min(c.count,Math.min(v.start+v.count,M.start+M.count));for(let I=L,D=E;I<D;I+=3){const B=c.getX(I),F=c.getX(I+1),K=c.getX(I+2);a=so(this,m,e,s,h,p,g,B,F,K),a&&(a.faceIndex=Math.floor(I/3),a.face.materialIndex=v.materialIndex,t.push(a))}}else{const y=Math.max(0,M.start),b=Math.min(c.count,M.start+M.count);for(let v=y,m=b;v<m;v+=3){const L=c.getX(v),E=c.getX(v+1),I=c.getX(v+2);a=so(this,u,e,s,h,p,g,L,E,I),a&&(a.faceIndex=Math.floor(v/3),t.push(a))}}else if(d!==void 0)if(Array.isArray(u))for(let y=0,b=_.length;y<b;y++){const v=_[y],m=u[v.materialIndex],L=Math.max(v.start,M.start),E=Math.min(d.count,Math.min(v.start+v.count,M.start+M.count));for(let I=L,D=E;I<D;I+=3){const B=I,F=I+1,K=I+2;a=so(this,m,e,s,h,p,g,B,F,K),a&&(a.faceIndex=Math.floor(I/3),a.face.materialIndex=v.materialIndex,t.push(a))}}else{const y=Math.max(0,M.start),b=Math.min(d.count,M.start+M.count);for(let v=y,m=b;v<m;v+=3){const L=v,E=v+1,I=v+2;a=so(this,u,e,s,h,p,g,L,E,I),a&&(a.faceIndex=Math.floor(v/3),t.push(a))}}}}function oS(i,e,t,s,a,l,u,c){let d;if(e.side===xn?d=s.intersectTriangle(u,l,a,!0,c):d=s.intersectTriangle(a,l,u,e.side===Qi,c),d===null)return null;ro.copy(c),ro.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(ro);return h<t.near||h>t.far?null:{distance:h,point:ro.clone(),object:i}}function so(i,e,t,s,a,l,u,c,d,h){i.getVertexPosition(c,es),i.getVertexPosition(d,ts),i.getVertexPosition(h,ns);const p=oS(i,e,t,s,es,ts,ns,io);if(p){a&&(eo.fromBufferAttribute(a,c),to.fromBufferAttribute(a,d),no.fromBufferAttribute(a,h),p.uv=ei.getInterpolation(io,es,ts,ns,eo,to,no,new Tt)),l&&(eo.fromBufferAttribute(l,c),to.fromBufferAttribute(l,d),no.fromBufferAttribute(l,h),p.uv1=ei.getInterpolation(io,es,ts,ns,eo,to,no,new Tt),p.uv2=p.uv1),u&&(Dh.fromBufferAttribute(u,c),Nh.fromBufferAttribute(u,d),Fh.fromBufferAttribute(u,h),p.normal=ei.getInterpolation(io,es,ts,ns,Dh,Nh,Fh,new Y),p.normal.dot(s.direction)>0&&p.normal.multiplyScalar(-1));const g={a:c,b:d,c:h,normal:new Y,materialIndex:0};ei.getNormal(es,ts,ns,g.normal),p.face=g}return p}class Js extends Ii{constructor(e=1,t=1,s=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:a,heightSegments:l,depthSegments:u};const c=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const d=[],h=[],p=[],g=[];let _=0,M=0;y("z","y","x",-1,-1,s,t,e,u,l,0),y("z","y","x",1,-1,s,t,-e,u,l,1),y("x","z","y",1,1,e,s,t,a,u,2),y("x","z","y",1,-1,e,s,-t,a,u,3),y("x","y","z",1,-1,e,t,s,a,l,4),y("x","y","z",-1,-1,e,t,-s,a,l,5),this.setIndex(d),this.setAttribute("position",new Ui(h,3)),this.setAttribute("normal",new Ui(p,3)),this.setAttribute("uv",new Ui(g,2));function y(b,v,m,L,E,I,D,B,F,K,w){const U=I/F,se=D/K,me=I/2,q=D/2,$=B/2,J=F+1,fe=K+1;let ie=0,Q=0;const de=new Y;for(let he=0;he<fe;he++){const W=he*se-q;for(let ce=0;ce<J;ce++){const be=ce*U-me;de[b]=be*L,de[v]=W*E,de[m]=$,h.push(de.x,de.y,de.z),de[b]=0,de[v]=0,de[m]=B>0?1:-1,p.push(de.x,de.y,de.z),g.push(ce/F),g.push(1-he/K),ie+=1}}for(let he=0;he<K;he++)for(let W=0;W<F;W++){const ce=_+W+J*he,be=_+W+J*(he+1),Ae=_+(W+1)+J*(he+1),ye=_+(W+1)+J*he;d.push(ce,be,ye),d.push(be,Ae,ye),Q+=6}c.addGroup(M,Q,w),M+=Q,_+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gs(i){const e={};for(const t in i){e[t]={};for(const s in i[t]){const a=i[t][s];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=a.clone():Array.isArray(a)?e[t][s]=a.slice():e[t][s]=a}}return e}function fn(i){const e={};for(let t=0;t<i.length;t++){const s=gs(i[t]);for(const a in s)e[a]=s[a]}return e}function lS(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ud(i){return i.getRenderTarget()===null?i.outputColorSpace:oi}const cS={clone:gs,merge:fn};var uS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Er extends go{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uS,this.fragmentShader=fS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=lS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const a in this.extensions)this.extensions[a]===!0&&(s[a]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class Id extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Xn extends Id{constructor(e=50,t=1,s=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pc*2*Math.atan(Math.tan(Bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,s,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bl*.5*this.fov)/this.zoom,s=2*t,a=this.aspect*s,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,h=u.fullHeight;l+=u.offsetX*a/d,t-=u.offsetY*s/h,a*=u.width/d,s*=u.height/h}const c=this.filmOffset;c!==0&&(l+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const is=-90,rs=1;class hS extends Pn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null;const a=new Xn(is,rs,e,t);a.layers=this.layers,this.add(a);const l=new Xn(is,rs,e,t);l.layers=this.layers,this.add(l);const u=new Xn(is,rs,e,t);u.layers=this.layers,this.add(u);const c=new Xn(is,rs,e,t);c.layers=this.layers,this.add(c);const d=new Xn(is,rs,e,t);d.layers=this.layers,this.add(d);const h=new Xn(is,rs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,a,l,u,c,d]=t;for(const h of t)this.remove(h);if(e===Ci)s.up.set(0,1,0),s.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===fo)s.up.set(0,-1,0),s.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const s=this.renderTarget;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,l,u,c,d,h]=this.children,p=e.getRenderTarget(),g=e.toneMapping,_=e.xr.enabled;e.toneMapping=Pi,e.xr.enabled=!1;const M=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0),e.render(t,a),e.setRenderTarget(s,1),e.render(t,l),e.setRenderTarget(s,2),e.render(t,u),e.setRenderTarget(s,3),e.render(t,c),e.setRenderTarget(s,4),e.render(t,d),s.texture.generateMipmaps=M,e.setRenderTarget(s,5),e.render(t,h),e.setRenderTarget(p),e.toneMapping=g,e.xr.enabled=_,s.texture.needsPMREMUpdate=!0}}class Dd extends Ln{constructor(e,t,s,a,l,u,c,d,h,p){e=e!==void 0?e:[],t=t!==void 0?t:ds,super(e,t,s,a,l,u,c,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dS extends Sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},a=[s,s,s,s,s,s];t.encoding!==void 0&&(qs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===xr?rt:Mr),this.texture=new Dd(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Js(5,5,5),l=new Er({name:"CubemapFromEquirect",uniforms:gs(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:xn,blending:Zi});l.uniforms.tEquirect.value=t;const u=new Li(a,l),c=t.minFilter;return t.minFilter===Ys&&(t.minFilter=Vn),new hS(1,10,this).update(e,u),t.minFilter=c,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,s,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,a);e.setRenderTarget(l)}}const nc=new Y,pS=new Y,mS=new lt;class dr{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,a){return this.normal.set(e,t,s),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const a=nc.subVectors(s,t).cross(pS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(nc),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||mS.getNormalMatrix(e),a=this.coplanarPoint(nc).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hr=new Mc,ao=new Y;class Nd{constructor(e=new dr,t=new dr,s=new dr,a=new dr,l=new dr,u=new dr){this.planes=[e,t,s,a,l,u]}set(e,t,s,a,l,u){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(s),c[3].copy(a),c[4].copy(l),c[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Ci){const s=this.planes,a=e.elements,l=a[0],u=a[1],c=a[2],d=a[3],h=a[4],p=a[5],g=a[6],_=a[7],M=a[8],y=a[9],b=a[10],v=a[11],m=a[12],L=a[13],E=a[14],I=a[15];if(s[0].setComponents(d-l,_-h,v-M,I-m).normalize(),s[1].setComponents(d+l,_+h,v+M,I+m).normalize(),s[2].setComponents(d+u,_+p,v+y,I+L).normalize(),s[3].setComponents(d-u,_-p,v-y,I-L).normalize(),s[4].setComponents(d-c,_-g,v-b,I-E).normalize(),t===Ci)s[5].setComponents(d+c,_+g,v+b,I+E).normalize();else if(t===fo)s[5].setComponents(c,g,b,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){return hr.center.set(0,0,0),hr.radius=.7071067811865476,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){const t=this.planes,s=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const a=t[s];if(ao.x=a.normal.x>0?e.max.x:e.min.x,ao.y=a.normal.y>0?e.max.y:e.min.y,ao.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fd(){let i=null,e=!1,t=null,s=null;function a(l,u){t(l,u),s=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(s=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){i=l}}}function gS(i,e){const t=e.isWebGL2,s=new WeakMap;function a(h,p){const g=h.array,_=h.usage,M=i.createBuffer();i.bindBuffer(p,M),i.bufferData(p,g,_),h.onUploadCallback();let y;if(g instanceof Float32Array)y=i.FLOAT;else if(g instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(g instanceof Int16Array)y=i.SHORT;else if(g instanceof Uint32Array)y=i.UNSIGNED_INT;else if(g instanceof Int32Array)y=i.INT;else if(g instanceof Int8Array)y=i.BYTE;else if(g instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:M,type:y,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version}}function l(h,p,g){const _=p.array,M=p.updateRange;i.bindBuffer(g,h),M.count===-1?i.bufferSubData(g,0,_):(t?i.bufferSubData(g,M.offset*_.BYTES_PER_ELEMENT,_,M.offset,M.count):i.bufferSubData(g,M.offset*_.BYTES_PER_ELEMENT,_.subarray(M.offset,M.offset+M.count)),M.count=-1),p.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),s.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=s.get(h);p&&(i.deleteBuffer(p.buffer),s.delete(h))}function d(h,p){if(h.isGLBufferAttribute){const _=s.get(h);(!_||_.version<h.version)&&s.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const g=s.get(h);g===void 0?s.set(h,a(h,p)):g.version<h.version&&(l(g.buffer,h,p),g.version=h.version)}return{get:u,remove:c,update:d}}class Ec extends Ii{constructor(e=1,t=1,s=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:a};const l=e/2,u=t/2,c=Math.floor(s),d=Math.floor(a),h=c+1,p=d+1,g=e/c,_=t/d,M=[],y=[],b=[],v=[];for(let m=0;m<p;m++){const L=m*_-u;for(let E=0;E<h;E++){const I=E*g-l;y.push(I,-L,0),b.push(0,0,1),v.push(E/c),v.push(1-m/d)}}for(let m=0;m<d;m++)for(let L=0;L<c;L++){const E=L+h*m,I=L+h*(m+1),D=L+1+h*(m+1),B=L+1+h*m;M.push(E,I,B),M.push(I,D,B)}this.setIndex(M),this.setAttribute("position",new Ui(y,3)),this.setAttribute("normal",new Ui(b,3)),this.setAttribute("uv",new Ui(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ec(e.width,e.height,e.widthSegments,e.heightSegments)}}var _S=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,MS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,SS=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,ES=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,TS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,AS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,RS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			 return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float R21 = R12;
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,CS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,LS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,PS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,US=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,IS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,NS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,FS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,OS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,BS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zS=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,GS=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,HS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,WS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,VS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,XS="gl_FragColor = linearToOutputTexel( gl_FragColor );",qS=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,jS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,KS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$S=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,JS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,QS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,iE=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,rE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,aE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,pE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mE=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometry, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometry.viewDir, geometry.normal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_E=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,vE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ME=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,SE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,EE=`#ifdef USE_MAP
	diffuseColor *= texture2D( map, vMapUv );
#endif`,yE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,RE=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,CE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,LE=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,PE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,UE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 geometryNormal = normal;`,IE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,DE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,OE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,BE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,zE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,HE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,VE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$E=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,ZE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,JE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,QE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ty=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,my=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Ey=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,by=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ry=`#include <common>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ly=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Py=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Iy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ny=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Oy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,By=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vy=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:_S,alphahash_pars_fragment:vS,alphamap_fragment:xS,alphamap_pars_fragment:MS,alphatest_fragment:SS,alphatest_pars_fragment:ES,aomap_fragment:yS,aomap_pars_fragment:TS,begin_vertex:bS,beginnormal_vertex:AS,bsdfs:wS,iridescence_fragment:RS,bumpmap_pars_fragment:CS,clipping_planes_fragment:LS,clipping_planes_pars_fragment:PS,clipping_planes_pars_vertex:US,clipping_planes_vertex:IS,color_fragment:DS,color_pars_fragment:NS,color_pars_vertex:FS,color_vertex:OS,common:BS,cube_uv_reflection_fragment:zS,defaultnormal_vertex:GS,displacementmap_pars_vertex:HS,displacementmap_vertex:kS,emissivemap_fragment:WS,emissivemap_pars_fragment:VS,colorspace_fragment:XS,colorspace_pars_fragment:qS,envmap_fragment:YS,envmap_common_pars_fragment:jS,envmap_pars_fragment:KS,envmap_pars_vertex:$S,envmap_physical_pars_fragment:lE,envmap_vertex:ZS,fog_vertex:JS,fog_pars_vertex:QS,fog_fragment:eE,fog_pars_fragment:tE,gradientmap_pars_fragment:nE,lightmap_fragment:iE,lightmap_pars_fragment:rE,lights_lambert_fragment:sE,lights_lambert_pars_fragment:aE,lights_pars_begin:oE,lights_toon_fragment:cE,lights_toon_pars_fragment:uE,lights_phong_fragment:fE,lights_phong_pars_fragment:hE,lights_physical_fragment:dE,lights_physical_pars_fragment:pE,lights_fragment_begin:mE,lights_fragment_maps:gE,lights_fragment_end:_E,logdepthbuf_fragment:vE,logdepthbuf_pars_fragment:xE,logdepthbuf_pars_vertex:ME,logdepthbuf_vertex:SE,map_fragment:EE,map_pars_fragment:yE,map_particle_fragment:TE,map_particle_pars_fragment:bE,metalnessmap_fragment:AE,metalnessmap_pars_fragment:wE,morphcolor_vertex:RE,morphnormal_vertex:CE,morphtarget_pars_vertex:LE,morphtarget_vertex:PE,normal_fragment_begin:UE,normal_fragment_maps:IE,normal_pars_fragment:DE,normal_pars_vertex:NE,normal_vertex:FE,normalmap_pars_fragment:OE,clearcoat_normal_fragment_begin:BE,clearcoat_normal_fragment_maps:zE,clearcoat_pars_fragment:GE,iridescence_pars_fragment:HE,opaque_fragment:kE,packing:WE,premultiplied_alpha_fragment:VE,project_vertex:XE,dithering_fragment:qE,dithering_pars_fragment:YE,roughnessmap_fragment:jE,roughnessmap_pars_fragment:KE,shadowmap_pars_fragment:$E,shadowmap_pars_vertex:ZE,shadowmap_vertex:JE,shadowmask_pars_fragment:QE,skinbase_vertex:ey,skinning_pars_vertex:ty,skinning_vertex:ny,skinnormal_vertex:iy,specularmap_fragment:ry,specularmap_pars_fragment:sy,tonemapping_fragment:ay,tonemapping_pars_fragment:oy,transmission_fragment:ly,transmission_pars_fragment:cy,uv_pars_fragment:uy,uv_pars_vertex:fy,uv_vertex:hy,worldpos_vertex:dy,background_vert:py,background_frag:my,backgroundCube_vert:gy,backgroundCube_frag:_y,cube_vert:vy,cube_frag:xy,depth_vert:My,depth_frag:Sy,distanceRGBA_vert:Ey,distanceRGBA_frag:yy,equirect_vert:Ty,equirect_frag:by,linedashed_vert:Ay,linedashed_frag:wy,meshbasic_vert:Ry,meshbasic_frag:Cy,meshlambert_vert:Ly,meshlambert_frag:Py,meshmatcap_vert:Uy,meshmatcap_frag:Iy,meshnormal_vert:Dy,meshnormal_frag:Ny,meshphong_vert:Fy,meshphong_frag:Oy,meshphysical_vert:By,meshphysical_frag:zy,meshtoon_vert:Gy,meshtoon_frag:Hy,points_vert:ky,points_frag:Wy,shadow_vert:Vy,shadow_frag:Xy,sprite_vert:qy,sprite_frag:Yy},xe={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ai={basic:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new At(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:fn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:fn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new At(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:fn([xe.points,xe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:fn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:fn([xe.common,xe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:fn([xe.sprite,xe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:fn([xe.common,xe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:fn([xe.lights,xe.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ai.physical={uniforms:fn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const oo={r:0,b:0,g:0};function jy(i,e,t,s,a,l,u){const c=new At(0);let d=l===!0?0:1,h,p,g=null,_=0,M=null;function y(v,m){let L=!1,E=m.isScene===!0?m.background:null;switch(E&&E.isTexture&&(E=(m.backgroundBlurriness>0?t:e).get(E)),E===null?b(c,d):E&&E.isColor&&(b(E,1),L=!0),i.xr.getEnvironmentBlendMode()){case"opaque":L=!0;break;case"additive":s.buffers.color.setClear(0,0,0,1,u),L=!0;break;case"alpha-blend":s.buffers.color.setClear(0,0,0,0,u),L=!0;break}(i.autoClear||L)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),E&&(E.isCubeTexture||E.mapping===po)?(p===void 0&&(p=new Li(new Js(1,1,1),new Er({name:"BackgroundCubeMaterial",uniforms:gs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(B,F,K){this.matrixWorld.copyPosition(K.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),p.material.uniforms.envMap.value=E,p.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,p.material.toneMapped=E.colorSpace!==rt,(g!==E||_!==E.version||M!==i.toneMapping)&&(p.material.needsUpdate=!0,g=E,_=E.version,M=i.toneMapping),p.layers.enableAll(),v.unshift(p,p.geometry,p.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new Li(new Ec(2,2),new Er({name:"BackgroundMaterial",uniforms:gs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=E.colorSpace!==rt,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(g!==E||_!==E.version||M!==i.toneMapping)&&(h.material.needsUpdate=!0,g=E,_=E.version,M=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function b(v,m){v.getRGB(oo,Ud(i)),s.buffers.color.setClear(oo.r,oo.g,oo.b,m,u)}return{getClearColor:function(){return c},setClearColor:function(v,m=1){c.set(v),d=m,b(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(v){d=v,b(c,d)},render:y}}function Ky(i,e,t,s){const a=i.getParameter(i.MAX_VERTEX_ATTRIBS),l=s.isWebGL2?null:e.get("OES_vertex_array_object"),u=s.isWebGL2||l!==null,c={},d=v(null);let h=d,p=!1;function g($,J,fe,ie,Q){let de=!1;if(u){const he=b(ie,fe,J);h!==he&&(h=he,M(h.object)),de=m($,ie,fe,Q),de&&L($,ie,fe,Q)}else{const he=J.wireframe===!0;(h.geometry!==ie.id||h.program!==fe.id||h.wireframe!==he)&&(h.geometry=ie.id,h.program=fe.id,h.wireframe=he,de=!0)}Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(de||p)&&(p=!1,K($,J,fe,ie),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function _(){return s.isWebGL2?i.createVertexArray():l.createVertexArrayOES()}function M($){return s.isWebGL2?i.bindVertexArray($):l.bindVertexArrayOES($)}function y($){return s.isWebGL2?i.deleteVertexArray($):l.deleteVertexArrayOES($)}function b($,J,fe){const ie=fe.wireframe===!0;let Q=c[$.id];Q===void 0&&(Q={},c[$.id]=Q);let de=Q[J.id];de===void 0&&(de={},Q[J.id]=de);let he=de[ie];return he===void 0&&(he=v(_()),de[ie]=he),he}function v($){const J=[],fe=[],ie=[];for(let Q=0;Q<a;Q++)J[Q]=0,fe[Q]=0,ie[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:fe,attributeDivisors:ie,object:$,attributes:{},index:null}}function m($,J,fe,ie){const Q=h.attributes,de=J.attributes;let he=0;const W=fe.getAttributes();for(const ce in W)if(W[ce].location>=0){const Ae=Q[ce];let ye=de[ce];if(ye===void 0&&(ce==="instanceMatrix"&&$.instanceMatrix&&(ye=$.instanceMatrix),ce==="instanceColor"&&$.instanceColor&&(ye=$.instanceColor)),Ae===void 0||Ae.attribute!==ye||ye&&Ae.data!==ye.data)return!0;he++}return h.attributesNum!==he||h.index!==ie}function L($,J,fe,ie){const Q={},de=J.attributes;let he=0;const W=fe.getAttributes();for(const ce in W)if(W[ce].location>=0){let Ae=de[ce];Ae===void 0&&(ce==="instanceMatrix"&&$.instanceMatrix&&(Ae=$.instanceMatrix),ce==="instanceColor"&&$.instanceColor&&(Ae=$.instanceColor));const ye={};ye.attribute=Ae,Ae&&Ae.data&&(ye.data=Ae.data),Q[ce]=ye,he++}h.attributes=Q,h.attributesNum=he,h.index=ie}function E(){const $=h.newAttributes;for(let J=0,fe=$.length;J<fe;J++)$[J]=0}function I($){D($,0)}function D($,J){const fe=h.newAttributes,ie=h.enabledAttributes,Q=h.attributeDivisors;fe[$]=1,ie[$]===0&&(i.enableVertexAttribArray($),ie[$]=1),Q[$]!==J&&((s.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[s.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"]($,J),Q[$]=J)}function B(){const $=h.newAttributes,J=h.enabledAttributes;for(let fe=0,ie=J.length;fe<ie;fe++)J[fe]!==$[fe]&&(i.disableVertexAttribArray(fe),J[fe]=0)}function F($,J,fe,ie,Q,de,he){he===!0?i.vertexAttribIPointer($,J,fe,Q,de):i.vertexAttribPointer($,J,fe,ie,Q,de)}function K($,J,fe,ie){if(s.isWebGL2===!1&&($.isInstancedMesh||ie.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;E();const Q=ie.attributes,de=fe.getAttributes(),he=J.defaultAttributeValues;for(const W in de){const ce=de[W];if(ce.location>=0){let be=Q[W];if(be===void 0&&(W==="instanceMatrix"&&$.instanceMatrix&&(be=$.instanceMatrix),W==="instanceColor"&&$.instanceColor&&(be=$.instanceColor)),be!==void 0){const Ae=be.normalized,ye=be.itemSize,De=t.get(be);if(De===void 0)continue;const $e=De.buffer,Oe=De.type,ht=De.bytesPerElement,nn=s.isWebGL2===!0&&(Oe===i.INT||Oe===i.UNSIGNED_INT||be.gpuType===gd);if(be.isInterleavedBufferAttribute){const Je=be.data,k=Je.stride,kt=be.offset;if(Je.isInstancedInterleavedBuffer){for(let Ue=0;Ue<ce.locationSize;Ue++)D(ce.location+Ue,Je.meshPerAttribute);$.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=Je.meshPerAttribute*Je.count)}else for(let Ue=0;Ue<ce.locationSize;Ue++)I(ce.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Ue=0;Ue<ce.locationSize;Ue++)F(ce.location+Ue,ye/ce.locationSize,Oe,Ae,k*ht,(kt+ye/ce.locationSize*Ue)*ht,nn)}else{if(be.isInstancedBufferAttribute){for(let Je=0;Je<ce.locationSize;Je++)D(ce.location+Je,be.meshPerAttribute);$.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Je=0;Je<ce.locationSize;Je++)I(ce.location+Je);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Je=0;Je<ce.locationSize;Je++)F(ce.location+Je,ye/ce.locationSize,Oe,Ae,ye*ht,ye/ce.locationSize*Je*ht,nn)}}else if(he!==void 0){const Ae=he[W];if(Ae!==void 0)switch(Ae.length){case 2:i.vertexAttrib2fv(ce.location,Ae);break;case 3:i.vertexAttrib3fv(ce.location,Ae);break;case 4:i.vertexAttrib4fv(ce.location,Ae);break;default:i.vertexAttrib1fv(ce.location,Ae)}}}}B()}function w(){me();for(const $ in c){const J=c[$];for(const fe in J){const ie=J[fe];for(const Q in ie)y(ie[Q].object),delete ie[Q];delete J[fe]}delete c[$]}}function U($){if(c[$.id]===void 0)return;const J=c[$.id];for(const fe in J){const ie=J[fe];for(const Q in ie)y(ie[Q].object),delete ie[Q];delete J[fe]}delete c[$.id]}function se($){for(const J in c){const fe=c[J];if(fe[$.id]===void 0)continue;const ie=fe[$.id];for(const Q in ie)y(ie[Q].object),delete ie[Q];delete fe[$.id]}}function me(){q(),p=!0,h!==d&&(h=d,M(h.object))}function q(){d.geometry=null,d.program=null,d.wireframe=!1}return{setup:g,reset:me,resetDefaultState:q,dispose:w,releaseStatesOfGeometry:U,releaseStatesOfProgram:se,initAttributes:E,enableAttribute:I,disableUnusedAttributes:B}}function $y(i,e,t,s){const a=s.isWebGL2;let l;function u(h){l=h}function c(h,p){i.drawArrays(l,h,p),t.update(p,l,1)}function d(h,p,g){if(g===0)return;let _,M;if(a)_=i,M="drawArraysInstanced";else if(_=e.get("ANGLE_instanced_arrays"),M="drawArraysInstancedANGLE",_===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[M](l,h,p,g),t.update(p,l,g)}this.setMode=u,this.render=c,this.renderInstances=d}function Zy(i,e,t){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const u=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=u||e.has("WEBGL_draw_buffers"),p=t.logarithmicDepthBuffer===!0,g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),b=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=_>0,I=u||e.has("OES_texture_float"),D=E&&I,B=u?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:u,drawBuffers:h,getMaxAnisotropy:a,getMaxPrecision:l,precision:c,logarithmicDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:y,maxAttributes:b,maxVertexUniforms:v,maxVaryings:m,maxFragmentUniforms:L,vertexTextures:E,floatFragmentTextures:I,floatVertexTextures:D,maxSamples:B}}function Jy(i){const e=this;let t=null,s=0,a=!1,l=!1;const u=new dr,c=new lt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const M=g.length!==0||_||s!==0||a;return a=_,s=g.length,M},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,M){const y=g.clippingPlanes,b=g.clipIntersection,v=g.clipShadows,m=i.get(g);if(!a||y===null||y.length===0||l&&!v)l?p(null):h();else{const L=l?0:s,E=L*4;let I=m.clippingState||null;d.value=I,I=p(y,_,E,M);for(let D=0;D!==E;++D)I[D]=t[D];m.clippingState=I,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=L}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function p(g,_,M,y){const b=g!==null?g.length:0;let v=null;if(b!==0){if(v=d.value,y!==!0||v===null){const m=M+b*4,L=_.matrixWorldInverse;c.getNormalMatrix(L),(v===null||v.length<m)&&(v=new Float32Array(m));for(let E=0,I=M;E!==b;++E,I+=4)u.copy(g[E]).applyMatrix4(L,c),u.normal.toArray(v,I),v[I+3]=u.constant}d.value=v,d.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,v}}function Qy(i){let e=new WeakMap;function t(u,c){return c===cc?u.mapping=ds:c===uc&&(u.mapping=ps),u}function s(u){if(u&&u.isTexture&&u.isRenderTargetTexture===!1){const c=u.mapping;if(c===cc||c===uc)if(e.has(u)){const d=e.get(u).texture;return t(d,u.mapping)}else{const d=u.image;if(d&&d.height>0){const h=new dS(d.height/2);return h.fromEquirectangularTexture(i,u),e.set(u,h),u.addEventListener("dispose",a),t(h.texture,u.mapping)}else return null}}return u}function a(u){const c=u.target;c.removeEventListener("dispose",a);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class eT extends Id{constructor(e=-1,t=1,s=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=s-e,u=s+e,c=a+t,d=a-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,u=l+h*this.view.width,c-=p*this.view.offsetY,d=c-p*this.view.height}this.projectionMatrix.makeOrthographic(l,u,c,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const os=4,Oh=[.125,.215,.35,.446,.526,.582],mr=20,ic=new eT,Bh=new At;let rc=null;const pr=(1+Math.sqrt(5))/2,ss=1/pr,zh=[new Y(1,1,1),new Y(-1,1,1),new Y(1,1,-1),new Y(-1,1,-1),new Y(0,pr,ss),new Y(0,pr,-ss),new Y(ss,0,pr),new Y(-ss,0,pr),new Y(pr,ss,0),new Y(-pr,ss,0)];class Gh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,a=100){rc=this._renderer.getRenderTarget(),this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rc),e.scissorTest=!1,lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rc=this._renderer.getRenderTarget();const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:js,format:ni,colorSpace:oi,depthBuffer:!1},a=Hh(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tT(l)),this._blurMaterial=nT(l,e,t)}return a}_compileMaterial(e){const t=new Li(this._lodPlanes[0],e);this._renderer.compile(t,ic)}_sceneToCubeUV(e,t,s,a){const c=new Xn(90,1,t,s),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,_=p.toneMapping;p.getClearColor(Bh),p.toneMapping=Pi,p.autoClear=!1;const M=new Sc({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),y=new Li(new Js,M);let b=!1;const v=e.background;v?v.isColor&&(M.color.copy(v),e.background=null,b=!0):(M.color.copy(Bh),b=!0);for(let m=0;m<6;m++){const L=m%3;L===0?(c.up.set(0,d[m],0),c.lookAt(h[m],0,0)):L===1?(c.up.set(0,0,d[m]),c.lookAt(0,h[m],0)):(c.up.set(0,d[m],0),c.lookAt(0,0,h[m]));const E=this._cubeSize;lo(a,L*E,m>2?E:0,E,E),p.setRenderTarget(a),b&&p.render(y,c),p.render(e,c)}y.geometry.dispose(),y.material.dispose(),p.toneMapping=_,p.autoClear=g,e.background=v}_textureToCubeUV(e,t){const s=this._renderer,a=e.mapping===ds||e.mapping===ps;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kh());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new Li(this._lodPlanes[0],l),c=l.uniforms;c.envMap.value=e;const d=this._cubeSize;lo(t,0,0,3*d,2*d),s.setRenderTarget(t),s.render(u,ic)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;for(let a=1;a<this._lodPlanes.length;a++){const l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=zh[(a-1)%zh.length];this._blur(e,a-1,a,l,u)}t.autoClear=s}_blur(e,t,s,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,s,a,"latitudinal",l),this._halfBlur(u,e,s,s,a,"longitudinal",l)}_halfBlur(e,t,s,a,l,u,c){const d=this._renderer,h=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,g=new Li(this._lodPlanes[a],h),_=h.uniforms,M=this._sizeLods[s]-1,y=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*mr-1),b=l/y,v=isFinite(l)?1+Math.floor(p*b):mr;v>mr&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${mr}`);const m=[];let L=0;for(let F=0;F<mr;++F){const K=F/b,w=Math.exp(-K*K/2);m.push(w),F===0?L+=w:F<v&&(L+=2*w)}for(let F=0;F<m.length;F++)m[F]=m[F]/L;_.envMap.value=e.texture,_.samples.value=v,_.weights.value=m,_.latitudinal.value=u==="latitudinal",c&&(_.poleAxis.value=c);const{_lodMax:E}=this;_.dTheta.value=y,_.mipInt.value=E-s;const I=this._sizeLods[a],D=3*I*(a>E-os?a-E+os:0),B=4*(this._cubeSize-I);lo(t,D,B,3*I,2*I),d.setRenderTarget(t),d.render(g,ic)}}function tT(i){const e=[],t=[],s=[];let a=i;const l=i-os+1+Oh.length;for(let u=0;u<l;u++){const c=Math.pow(2,a);t.push(c);let d=1/c;u>i-os?d=Oh[u-i+os-1]:u===0&&(d=0),s.push(d);const h=1/(c-2),p=-h,g=1+h,_=[p,p,g,p,g,g,p,p,g,g,p,g],M=6,y=6,b=3,v=2,m=1,L=new Float32Array(b*y*M),E=new Float32Array(v*y*M),I=new Float32Array(m*y*M);for(let B=0;B<M;B++){const F=B%3*2/3-1,K=B>2?0:-1,w=[F,K,0,F+2/3,K,0,F+2/3,K+1,0,F,K,0,F+2/3,K+1,0,F,K+1,0];L.set(w,b*y*B),E.set(_,v*y*B);const U=[B,B,B,B,B,B];I.set(U,m*y*B)}const D=new Ii;D.setAttribute("position",new Un(L,b)),D.setAttribute("uv",new Un(E,v)),D.setAttribute("faceIndex",new Un(I,m)),e.push(D),a>os&&a--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function Hh(i,e,t){const s=new Sr(i,e,t);return s.texture.mapping=po,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function lo(i,e,t,s,a){i.viewport.set(e,t,s,a),i.scissor.set(e,t,s,a)}function nT(i,e,t){const s=new Float32Array(mr),a=new Y(0,1,0);return new Er({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function kh(){return new Er({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Wh(){return new Er({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function yc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function iT(i){let e=new WeakMap,t=null;function s(c){if(c&&c.isTexture){const d=c.mapping,h=d===cc||d===uc,p=d===ds||d===ps;if(h||p)if(c.isRenderTargetTexture&&c.needsPMREMUpdate===!0){c.needsPMREMUpdate=!1;let g=e.get(c);return t===null&&(t=new Gh(i)),g=h?t.fromEquirectangular(c,g):t.fromCubemap(c,g),e.set(c,g),g.texture}else{if(e.has(c))return e.get(c).texture;{const g=c.image;if(h&&g&&g.height>0||p&&g&&a(g)){t===null&&(t=new Gh(i));const _=h?t.fromEquirectangular(c):t.fromCubemap(c);return e.set(c,_),c.addEventListener("dispose",l),_.texture}else return null}}}return c}function a(c){let d=0;const h=6;for(let p=0;p<h;p++)c[p]!==void 0&&d++;return d===h}function l(c){const d=c.target;d.removeEventListener("dispose",l);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:u}}function rT(i){const e={};function t(s){if(e[s]!==void 0)return e[s];let a;switch(s){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(s)}return e[s]=a,a}return{has:function(s){return t(s)!==null},init:function(s){s.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(s){const a=t(s);return a===null&&console.warn("THREE.WebGLRenderer: "+s+" extension not supported."),a}}}function sT(i,e,t,s){const a={},l=new WeakMap;function u(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const y in _.attributes)e.remove(_.attributes[y]);for(const y in _.morphAttributes){const b=_.morphAttributes[y];for(let v=0,m=b.length;v<m;v++)e.remove(b[v])}_.removeEventListener("dispose",u),delete a[_.id];const M=l.get(_);M&&(e.remove(M),l.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(g,_){return a[_.id]===!0||(_.addEventListener("dispose",u),a[_.id]=!0,t.memory.geometries++),_}function d(g){const _=g.attributes;for(const y in _)e.update(_[y],i.ARRAY_BUFFER);const M=g.morphAttributes;for(const y in M){const b=M[y];for(let v=0,m=b.length;v<m;v++)e.update(b[v],i.ARRAY_BUFFER)}}function h(g){const _=[],M=g.index,y=g.attributes.position;let b=0;if(M!==null){const L=M.array;b=M.version;for(let E=0,I=L.length;E<I;E+=3){const D=L[E+0],B=L[E+1],F=L[E+2];_.push(D,B,B,F,F,D)}}else{const L=y.array;b=y.version;for(let E=0,I=L.length/3-1;E<I;E+=3){const D=E+0,B=E+1,F=E+2;_.push(D,B,B,F,F,D)}}const v=new(Td(_)?Pd:Ld)(_,1);v.version=b;const m=l.get(g);m&&e.remove(m),l.set(g,v)}function p(g){const _=l.get(g);if(_){const M=g.index;M!==null&&_.version<M.version&&h(g)}else h(g);return l.get(g)}return{get:c,update:d,getWireframeAttribute:p}}function aT(i,e,t,s){const a=s.isWebGL2;let l;function u(_){l=_}let c,d;function h(_){c=_.type,d=_.bytesPerElement}function p(_,M){i.drawElements(l,M,c,_*d),t.update(M,l,1)}function g(_,M,y){if(y===0)return;let b,v;if(a)b=i,v="drawElementsInstanced";else if(b=e.get("ANGLE_instanced_arrays"),v="drawElementsInstancedANGLE",b===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}b[v](l,M,c,_*d,y),t.update(M,l,y)}this.setMode=u,this.setIndex=h,this.render=p,this.renderInstances=g}function oT(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,c){switch(t.calls++,u){case i.TRIANGLES:t.triangles+=c*(l/3);break;case i.LINES:t.lines+=c*(l/2);break;case i.LINE_STRIP:t.lines+=c*(l-1);break;case i.LINE_LOOP:t.lines+=c*l;break;case i.POINTS:t.points+=c*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:s}}function lT(i,e){return i[0]-e[0]}function cT(i,e){return Math.abs(e[1])-Math.abs(i[1])}function uT(i,e,t){const s={},a=new Float32Array(8),l=new WeakMap,u=new en,c=[];for(let h=0;h<8;h++)c[h]=[h,0];function d(h,p,g){const _=h.morphTargetInfluences;if(e.isWebGL2===!0){const M=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,y=M!==void 0?M.length:0;let b=l.get(p);if(b===void 0||b.count!==y){let $=function(){me.dispose(),l.delete(p),p.removeEventListener("dispose",$)};b!==void 0&&b.texture.dispose();const L=p.morphAttributes.position!==void 0,E=p.morphAttributes.normal!==void 0,I=p.morphAttributes.color!==void 0,D=p.morphAttributes.position||[],B=p.morphAttributes.normal||[],F=p.morphAttributes.color||[];let K=0;L===!0&&(K=1),E===!0&&(K=2),I===!0&&(K=3);let w=p.attributes.position.count*K,U=1;w>e.maxTextureSize&&(U=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const se=new Float32Array(w*U*4*y),me=new wd(se,w,U,y);me.type=Ki,me.needsUpdate=!0;const q=K*4;for(let J=0;J<y;J++){const fe=D[J],ie=B[J],Q=F[J],de=w*U*4*J;for(let he=0;he<fe.count;he++){const W=he*q;L===!0&&(u.fromBufferAttribute(fe,he),se[de+W+0]=u.x,se[de+W+1]=u.y,se[de+W+2]=u.z,se[de+W+3]=0),E===!0&&(u.fromBufferAttribute(ie,he),se[de+W+4]=u.x,se[de+W+5]=u.y,se[de+W+6]=u.z,se[de+W+7]=0),I===!0&&(u.fromBufferAttribute(Q,he),se[de+W+8]=u.x,se[de+W+9]=u.y,se[de+W+10]=u.z,se[de+W+11]=Q.itemSize===4?u.w:1)}}b={count:y,texture:me,size:new Tt(w,U)},l.set(p,b),p.addEventListener("dispose",$)}let v=0;for(let L=0;L<_.length;L++)v+=_[L];const m=p.morphTargetsRelative?1:1-v;g.getUniforms().setValue(i,"morphTargetBaseInfluence",m),g.getUniforms().setValue(i,"morphTargetInfluences",_),g.getUniforms().setValue(i,"morphTargetsTexture",b.texture,t),g.getUniforms().setValue(i,"morphTargetsTextureSize",b.size)}else{const M=_===void 0?0:_.length;let y=s[p.id];if(y===void 0||y.length!==M){y=[];for(let E=0;E<M;E++)y[E]=[E,0];s[p.id]=y}for(let E=0;E<M;E++){const I=y[E];I[0]=E,I[1]=_[E]}y.sort(cT);for(let E=0;E<8;E++)E<M&&y[E][1]?(c[E][0]=y[E][0],c[E][1]=y[E][1]):(c[E][0]=Number.MAX_SAFE_INTEGER,c[E][1]=0);c.sort(lT);const b=p.morphAttributes.position,v=p.morphAttributes.normal;let m=0;for(let E=0;E<8;E++){const I=c[E],D=I[0],B=I[1];D!==Number.MAX_SAFE_INTEGER&&B?(b&&p.getAttribute("morphTarget"+E)!==b[D]&&p.setAttribute("morphTarget"+E,b[D]),v&&p.getAttribute("morphNormal"+E)!==v[D]&&p.setAttribute("morphNormal"+E,v[D]),a[E]=B,m+=B):(b&&p.hasAttribute("morphTarget"+E)===!0&&p.deleteAttribute("morphTarget"+E),v&&p.hasAttribute("morphNormal"+E)===!0&&p.deleteAttribute("morphNormal"+E),a[E]=0)}const L=p.morphTargetsRelative?1:1-m;g.getUniforms().setValue(i,"morphTargetBaseInfluence",L),g.getUniforms().setValue(i,"morphTargetInfluences",a)}}return{update:d}}function fT(i,e,t,s){let a=new WeakMap;function l(d){const h=s.render.frame,p=d.geometry,g=e.get(d,p);if(a.get(g)!==h&&(e.update(g),a.set(g,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",c)===!1&&d.addEventListener("dispose",c),a.get(d)!==h&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),a.set(d,h))),d.isSkinnedMesh){const _=d.skeleton;a.get(_)!==h&&(_.update(),a.set(_,h))}return g}function u(){a=new WeakMap}function c(d){const h=d.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:l,dispose:u}}const Od=new Ln,Bd=new wd,zd=new $M,Gd=new Dd,Vh=[],Xh=[],qh=new Float32Array(16),Yh=new Float32Array(9),jh=new Float32Array(4);function vs(i,e,t){const s=i[0];if(s<=0||s>0)return i;const a=e*t;let l=Vh[a];if(l===void 0&&(l=new Float32Array(a),Vh[a]=l),e!==0){s.toArray(l,0);for(let u=1,c=0;u!==e;++u)c+=t,i[u].toArray(l,c)}return l}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,s=i.length;t<s;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,s=e.length;t<s;t++)i[t]=e[t]}function _o(i,e){let t=Xh[e];t===void 0&&(t=new Int32Array(e),Xh[e]=t);for(let s=0;s!==e;++s)t[s]=i.allocateTextureUnit();return t}function hT(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function pT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function mT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function gT(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,s))return;jh.set(s),i.uniformMatrix2fv(this.addr,!1,jh),Yt(t,s)}}function _T(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,s))return;Yh.set(s),i.uniformMatrix3fv(this.addr,!1,Yh),Yt(t,s)}}function vT(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,s))return;qh.set(s),i.uniformMatrix4fv(this.addr,!1,qh),Yt(t,s)}}function xT(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function MT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function ST(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function ET(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function yT(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function TT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function bT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function AT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function wT(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a),t.setTexture2D(e||Od,a)}function RT(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a),t.setTexture3D(e||zd,a)}function CT(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a),t.setTextureCube(e||Gd,a)}function LT(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a),t.setTexture2DArray(e||Bd,a)}function PT(i){switch(i){case 5126:return hT;case 35664:return dT;case 35665:return pT;case 35666:return mT;case 35674:return gT;case 35675:return _T;case 35676:return vT;case 5124:case 35670:return xT;case 35667:case 35671:return MT;case 35668:case 35672:return ST;case 35669:case 35673:return ET;case 5125:return yT;case 36294:return TT;case 36295:return bT;case 36296:return AT;case 35678:case 36198:case 36298:case 36306:case 35682:return wT;case 35679:case 36299:case 36307:return RT;case 35680:case 36300:case 36308:case 36293:return CT;case 36289:case 36303:case 36311:case 36292:return LT}}function UT(i,e){i.uniform1fv(this.addr,e)}function IT(i,e){const t=vs(e,this.size,2);i.uniform2fv(this.addr,t)}function DT(i,e){const t=vs(e,this.size,3);i.uniform3fv(this.addr,t)}function NT(i,e){const t=vs(e,this.size,4);i.uniform4fv(this.addr,t)}function FT(i,e){const t=vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function OT(i,e){const t=vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function BT(i,e){const t=vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zT(i,e){i.uniform1iv(this.addr,e)}function GT(i,e){i.uniform2iv(this.addr,e)}function HT(i,e){i.uniform3iv(this.addr,e)}function kT(i,e){i.uniform4iv(this.addr,e)}function WT(i,e){i.uniform1uiv(this.addr,e)}function VT(i,e){i.uniform2uiv(this.addr,e)}function XT(i,e){i.uniform3uiv(this.addr,e)}function qT(i,e){i.uniform4uiv(this.addr,e)}function YT(i,e,t){const s=this.cache,a=e.length,l=_o(t,a);qt(s,l)||(i.uniform1iv(this.addr,l),Yt(s,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||Od,l[u])}function jT(i,e,t){const s=this.cache,a=e.length,l=_o(t,a);qt(s,l)||(i.uniform1iv(this.addr,l),Yt(s,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||zd,l[u])}function KT(i,e,t){const s=this.cache,a=e.length,l=_o(t,a);qt(s,l)||(i.uniform1iv(this.addr,l),Yt(s,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||Gd,l[u])}function $T(i,e,t){const s=this.cache,a=e.length,l=_o(t,a);qt(s,l)||(i.uniform1iv(this.addr,l),Yt(s,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||Bd,l[u])}function ZT(i){switch(i){case 5126:return UT;case 35664:return IT;case 35665:return DT;case 35666:return NT;case 35674:return FT;case 35675:return OT;case 35676:return BT;case 5124:case 35670:return zT;case 35667:case 35671:return GT;case 35668:case 35672:return HT;case 35669:case 35673:return kT;case 5125:return WT;case 36294:return VT;case 36295:return XT;case 36296:return qT;case 35678:case 36198:case 36298:case 36306:case 35682:return YT;case 35679:case 36299:case 36307:return jT;case 35680:case 36300:case 36308:case 36293:return KT;case 36289:case 36303:case 36311:case 36292:return $T}}class JT{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.setValue=PT(t.type)}}class QT{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.size=t.size,this.setValue=ZT(t.type)}}class eb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const c=a[l];c.setValue(e,t[c.id],s)}}}const sc=/(\w+)(\])?(\[|\.)?/g;function Kh(i,e){i.seq.push(e),i.map[e.id]=e}function tb(i,e,t){const s=i.name,a=s.length;for(sc.lastIndex=0;;){const l=sc.exec(s),u=sc.lastIndex;let c=l[1];const d=l[2]==="]",h=l[3];if(d&&(c=c|0),h===void 0||h==="["&&u+2===a){Kh(t,h===void 0?new JT(c,i,e):new QT(c,i,e));break}else{let g=t.map[c];g===void 0&&(g=new eb(c),Kh(t,g)),t=g}}}class uo{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<s;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);tb(l,u,this)}}setValue(e,t,s,a){const l=this.map[t];l!==void 0&&l.setValue(e,s,a)}setOptional(e,t,s){const a=t[s];a!==void 0&&this.setValue(e,s,a)}static upload(e,t,s,a){for(let l=0,u=t.length;l!==u;++l){const c=t[l],d=s[c.id];d.needsUpdate!==!1&&c.setValue(e,d.value,a)}}static seqWithValue(e,t){const s=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&s.push(u)}return s}}function $h(i,e,t){const s=i.createShader(e);return i.shaderSource(s,t),i.compileShader(s),s}let nb=0;function ib(i,e){const t=i.split(`
`),s=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const c=u+1;s.push(`${c===e?">":" "} ${c}: ${t[u]}`)}return s.join(`
`)}function rb(i){switch(i){case oi:return["Linear","( value )"];case rt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),["Linear","( value )"]}}function Zh(i,e,t){const s=i.getShaderParameter(e,i.COMPILE_STATUS),a=i.getShaderInfoLog(e).trim();if(s&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+ib(i.getShaderSource(e),u)}else return a}function sb(i,e){const t=rb(e);return"vec4 "+i+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function ab(i,e){let t;switch(e){case dM:t="Linear";break;case pM:t="Reinhard";break;case mM:t="OptimizedCineon";break;case gM:t="ACESFilmic";break;case _M:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ob(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Vs).join(`
`)}function lb(i){const e=[];for(const t in i){const s=i[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function cb(i,e){const t={},s=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<s;a++){const l=i.getActiveAttrib(e,a),u=l.name;let c=1;l.type===i.FLOAT_MAT2&&(c=2),l.type===i.FLOAT_MAT3&&(c=3),l.type===i.FLOAT_MAT4&&(c=4),t[u]={type:l.type,location:i.getAttribLocation(e,u),locationSize:c}}return t}function Vs(i){return i!==""}function Jh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ub=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(ub,hb)}const fb=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function hb(i,e){let t=it[e];if(t===void 0){const s=fb.get(e);if(s!==void 0)t=it[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return gc(t)}const db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(i){return i.replace(db,pb)}function pb(i,e,t,s){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function td(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xx?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function gb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case ps:e="ENVMAP_TYPE_CUBE";break;case po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _b(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ps:e="ENVMAP_MODE_REFRACTION";break}return e}function vb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pd:e="ENVMAP_BLENDING_MULTIPLY";break;case fM:e="ENVMAP_BLENDING_MIX";break;case hM:e="ENVMAP_BLENDING_ADD";break}return e}function xb(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:s,maxMip:t}}function Mb(i,e,t,s){const a=i.getContext(),l=t.defines;let u=t.vertexShader,c=t.fragmentShader;const d=mb(t),h=gb(t),p=_b(t),g=vb(t),_=xb(t),M=t.isWebGL2?"":ob(t),y=lb(l),b=a.createProgram();let v,m,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Vs).join(`
`),v.length>0&&(v+=`
`),m=[M,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Vs).join(`
`),m.length>0&&(m+=`
`)):(v=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),m=[M,td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?it.tonemapping_pars_fragment:"",t.toneMapping!==Pi?ab("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,sb("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),u=gc(u),u=Jh(u,t),u=Qh(u,t),c=gc(c),c=Jh(c,t),c=Qh(c,t),u=ed(u),c=ed(c),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,v=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=L+v+u,I=L+m+c,D=$h(a,a.VERTEX_SHADER,E),B=$h(a,a.FRAGMENT_SHADER,I);if(a.attachShader(b,D),a.attachShader(b,B),t.index0AttributeName!==void 0?a.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(b,0,"position"),a.linkProgram(b),i.debug.checkShaderErrors){const w=a.getProgramInfoLog(b).trim(),U=a.getShaderInfoLog(D).trim(),se=a.getShaderInfoLog(B).trim();let me=!0,q=!0;if(a.getProgramParameter(b,a.LINK_STATUS)===!1)if(me=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,b,D,B);else{const $=Zh(a,D,"vertex"),J=Zh(a,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(b,a.VALIDATE_STATUS)+`

Program Info Log: `+w+`
`+$+`
`+J)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(U===""||se==="")&&(q=!1);q&&(this.diagnostics={runnable:me,programLog:w,vertexShader:{log:U,prefix:v},fragmentShader:{log:se,prefix:m}})}a.deleteShader(D),a.deleteShader(B);let F;this.getUniforms=function(){return F===void 0&&(F=new uo(a,b)),F};let K;return this.getAttributes=function(){return K===void 0&&(K=cb(a,b)),K},this.destroy=function(){s.releaseStatesOfProgram(this),a.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nb++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=D,this.fragmentShader=B,this}let Sb=0;class Eb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(s),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new yb(e),t.set(e,s)),s}}class yb{constructor(e){this.id=Sb++,this.code=e,this.usedTimes=0}}function Tb(i,e,t,s,a,l,u){const c=new Rd,d=new Eb,h=[],p=a.isWebGL2,g=a.logarithmicDepthBuffer,_=a.vertexTextures;let M=a.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return w===0?"uv":`uv${w}`}function v(w,U,se,me,q){const $=me.fog,J=q.geometry,fe=w.isMeshStandardMaterial?me.environment:null,ie=(w.isMeshStandardMaterial?t:e).get(w.envMap||fe),Q=ie&&ie.mapping===po?ie.image.height:null,de=y[w.type];w.precision!==null&&(M=a.getMaxPrecision(w.precision),M!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const he=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,W=he!==void 0?he.length:0;let ce=0;J.morphAttributes.position!==void 0&&(ce=1),J.morphAttributes.normal!==void 0&&(ce=2),J.morphAttributes.color!==void 0&&(ce=3);let be,Ae,ye,De;if(de){const Mn=ai[de];be=Mn.vertexShader,Ae=Mn.fragmentShader}else be=w.vertexShader,Ae=w.fragmentShader,d.update(w),ye=d.getVertexShaderID(w),De=d.getFragmentShaderID(w);const $e=i.getRenderTarget(),Oe=q.isInstancedMesh===!0,ht=!!w.map,nn=!!w.matcap,Je=!!ie,k=!!w.aoMap,kt=!!w.lightMap,Ue=!!w.bumpMap,qe=!!w.normalMap,Ye=!!w.displacementMap,mt=!!w.emissiveMap,ot=!!w.metalnessMap,tt=!!w.roughnessMap,gt=w.anisotropy>0,xt=w.clearcoat>0,Nt=w.iridescence>0,C=w.sheen>0,A=w.transmission>0,Z=gt&&!!w.anisotropyMap,ge=xt&&!!w.clearcoatMap,pe=xt&&!!w.clearcoatNormalMap,ve=xt&&!!w.clearcoatRoughnessMap,Ie=Nt&&!!w.iridescenceMap,Me=Nt&&!!w.iridescenceThicknessMap,re=C&&!!w.sheenColorMap,Ne=C&&!!w.sheenRoughnessMap,Fe=!!w.specularMap,Be=!!w.specularColorMap,Ce=!!w.specularIntensityMap,Le=A&&!!w.transmissionMap,Qe=A&&!!w.thicknessMap,St=!!w.gradientMap,O=!!w.alphaMap,Se=w.alphaTest>0,j=!!w.alphaHash,_e=!!w.extensions,Te=!!J.attributes.uv1,pt=!!J.attributes.uv2,wt=!!J.attributes.uv3;return{isWebGL2:p,shaderID:de,shaderType:w.type,shaderName:w.name,vertexShader:be,fragmentShader:Ae,defines:w.defines,customVertexShaderID:ye,customFragmentShaderID:De,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,instancing:Oe,instancingColor:Oe&&q.instanceColor!==null,supportsVertexTextures:_,outputColorSpace:$e===null?i.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:oi,map:ht,matcap:nn,envMap:Je,envMapMode:Je&&ie.mapping,envMapCubeUVHeight:Q,aoMap:k,lightMap:kt,bumpMap:Ue,normalMap:qe,displacementMap:_&&Ye,emissiveMap:mt,normalMapObjectSpace:qe&&w.normalMapType===PM,normalMapTangentSpace:qe&&w.normalMapType===LM,metalnessMap:ot,roughnessMap:tt,anisotropy:gt,anisotropyMap:Z,clearcoat:xt,clearcoatMap:ge,clearcoatNormalMap:pe,clearcoatRoughnessMap:ve,iridescence:Nt,iridescenceMap:Ie,iridescenceThicknessMap:Me,sheen:C,sheenColorMap:re,sheenRoughnessMap:Ne,specularMap:Fe,specularColorMap:Be,specularIntensityMap:Ce,transmission:A,transmissionMap:Le,thicknessMap:Qe,gradientMap:St,opaque:w.transparent===!1&&w.blending===us,alphaMap:O,alphaTest:Se,alphaHash:j,combine:w.combine,mapUv:ht&&b(w.map.channel),aoMapUv:k&&b(w.aoMap.channel),lightMapUv:kt&&b(w.lightMap.channel),bumpMapUv:Ue&&b(w.bumpMap.channel),normalMapUv:qe&&b(w.normalMap.channel),displacementMapUv:Ye&&b(w.displacementMap.channel),emissiveMapUv:mt&&b(w.emissiveMap.channel),metalnessMapUv:ot&&b(w.metalnessMap.channel),roughnessMapUv:tt&&b(w.roughnessMap.channel),anisotropyMapUv:Z&&b(w.anisotropyMap.channel),clearcoatMapUv:ge&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:pe&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:re&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&b(w.sheenRoughnessMap.channel),specularMapUv:Fe&&b(w.specularMap.channel),specularColorMapUv:Be&&b(w.specularColorMap.channel),specularIntensityMapUv:Ce&&b(w.specularIntensityMap.channel),transmissionMapUv:Le&&b(w.transmissionMap.channel),thicknessMapUv:Qe&&b(w.thicknessMap.channel),alphaMapUv:O&&b(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(qe||gt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,vertexUv1s:Te,vertexUv2s:pt,vertexUv3s:wt,pointsUvs:q.isPoints===!0&&!!J.attributes.uv&&(ht||O),fog:!!$,useFog:w.fog===!0,fogExp2:$&&$.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,skinning:q.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ce,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&se.length>0,shadowMapType:i.shadowMap.type,toneMapping:w.toneMapped?i.toneMapping:Pi,useLegacyLights:i.useLegacyLights,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ri,flipSided:w.side===xn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:_e&&w.extensions.derivatives===!0,extensionFragDepth:_e&&w.extensions.fragDepth===!0,extensionDrawBuffers:_e&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:_e&&w.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:p||s.has("EXT_frag_depth"),rendererExtensionDrawBuffers:p||s.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:p||s.has("EXT_shader_texture_lod"),customProgramCacheKey:w.customProgramCacheKey()}}function m(w){const U=[];if(w.shaderID?U.push(w.shaderID):(U.push(w.customVertexShaderID),U.push(w.customFragmentShaderID)),w.defines!==void 0)for(const se in w.defines)U.push(se),U.push(w.defines[se]);return w.isRawShaderMaterial===!1&&(L(U,w),E(U,w),U.push(i.outputColorSpace)),U.push(w.customProgramCacheKey),U.join()}function L(w,U){w.push(U.precision),w.push(U.outputColorSpace),w.push(U.envMapMode),w.push(U.envMapCubeUVHeight),w.push(U.mapUv),w.push(U.alphaMapUv),w.push(U.lightMapUv),w.push(U.aoMapUv),w.push(U.bumpMapUv),w.push(U.normalMapUv),w.push(U.displacementMapUv),w.push(U.emissiveMapUv),w.push(U.metalnessMapUv),w.push(U.roughnessMapUv),w.push(U.anisotropyMapUv),w.push(U.clearcoatMapUv),w.push(U.clearcoatNormalMapUv),w.push(U.clearcoatRoughnessMapUv),w.push(U.iridescenceMapUv),w.push(U.iridescenceThicknessMapUv),w.push(U.sheenColorMapUv),w.push(U.sheenRoughnessMapUv),w.push(U.specularMapUv),w.push(U.specularColorMapUv),w.push(U.specularIntensityMapUv),w.push(U.transmissionMapUv),w.push(U.thicknessMapUv),w.push(U.combine),w.push(U.fogExp2),w.push(U.sizeAttenuation),w.push(U.morphTargetsCount),w.push(U.morphAttributeCount),w.push(U.numDirLights),w.push(U.numPointLights),w.push(U.numSpotLights),w.push(U.numSpotLightMaps),w.push(U.numHemiLights),w.push(U.numRectAreaLights),w.push(U.numDirLightShadows),w.push(U.numPointLightShadows),w.push(U.numSpotLightShadows),w.push(U.numSpotLightShadowsWithMaps),w.push(U.shadowMapType),w.push(U.toneMapping),w.push(U.numClippingPlanes),w.push(U.numClipIntersection),w.push(U.depthPacking)}function E(w,U){c.disableAll(),U.isWebGL2&&c.enable(0),U.supportsVertexTextures&&c.enable(1),U.instancing&&c.enable(2),U.instancingColor&&c.enable(3),U.matcap&&c.enable(4),U.envMap&&c.enable(5),U.normalMapObjectSpace&&c.enable(6),U.normalMapTangentSpace&&c.enable(7),U.clearcoat&&c.enable(8),U.iridescence&&c.enable(9),U.alphaTest&&c.enable(10),U.vertexColors&&c.enable(11),U.vertexAlphas&&c.enable(12),U.vertexUv1s&&c.enable(13),U.vertexUv2s&&c.enable(14),U.vertexUv3s&&c.enable(15),U.vertexTangents&&c.enable(16),U.anisotropy&&c.enable(17),w.push(c.mask),c.disableAll(),U.fog&&c.enable(0),U.useFog&&c.enable(1),U.flatShading&&c.enable(2),U.logarithmicDepthBuffer&&c.enable(3),U.skinning&&c.enable(4),U.morphTargets&&c.enable(5),U.morphNormals&&c.enable(6),U.morphColors&&c.enable(7),U.premultipliedAlpha&&c.enable(8),U.shadowMapEnabled&&c.enable(9),U.useLegacyLights&&c.enable(10),U.doubleSided&&c.enable(11),U.flipSided&&c.enable(12),U.useDepthPacking&&c.enable(13),U.dithering&&c.enable(14),U.transmission&&c.enable(15),U.sheen&&c.enable(16),U.opaque&&c.enable(17),U.pointsUvs&&c.enable(18),w.push(c.mask)}function I(w){const U=y[w.type];let se;if(U){const me=ai[U];se=cS.clone(me.uniforms)}else se=w.uniforms;return se}function D(w,U){let se;for(let me=0,q=h.length;me<q;me++){const $=h[me];if($.cacheKey===U){se=$,++se.usedTimes;break}}return se===void 0&&(se=new Mb(i,U,w,l),h.push(se)),se}function B(w){if(--w.usedTimes===0){const U=h.indexOf(w);h[U]=h[h.length-1],h.pop(),w.destroy()}}function F(w){d.remove(w)}function K(){d.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:I,acquireProgram:D,releaseProgram:B,releaseShaderCache:F,programs:h,dispose:K}}function bb(){let i=new WeakMap;function e(l){let u=i.get(l);return u===void 0&&(u={},i.set(l,u)),u}function t(l){i.delete(l)}function s(l,u,c){i.get(l)[u]=c}function a(){i=new WeakMap}return{get:e,remove:t,update:s,dispose:a}}function Ab(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function id(){const i=[];let e=0;const t=[],s=[],a=[];function l(){e=0,t.length=0,s.length=0,a.length=0}function u(g,_,M,y,b,v){let m=i[e];return m===void 0?(m={id:g.id,object:g,geometry:_,material:M,groupOrder:y,renderOrder:g.renderOrder,z:b,group:v},i[e]=m):(m.id=g.id,m.object=g,m.geometry=_,m.material=M,m.groupOrder=y,m.renderOrder=g.renderOrder,m.z=b,m.group=v),e++,m}function c(g,_,M,y,b,v){const m=u(g,_,M,y,b,v);M.transmission>0?s.push(m):M.transparent===!0?a.push(m):t.push(m)}function d(g,_,M,y,b,v){const m=u(g,_,M,y,b,v);M.transmission>0?s.unshift(m):M.transparent===!0?a.unshift(m):t.unshift(m)}function h(g,_){t.length>1&&t.sort(g||Ab),s.length>1&&s.sort(_||nd),a.length>1&&a.sort(_||nd)}function p(){for(let g=e,_=i.length;g<_;g++){const M=i[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:s,transparent:a,init:l,push:c,unshift:d,finish:p,sort:h}}function wb(){let i=new WeakMap;function e(s,a){const l=i.get(s);let u;return l===void 0?(u=new id,i.set(s,[u])):a>=l.length?(u=new id,l.push(u)):u=l[a],u}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rb(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new At};break;case"SpotLight":t={position:new Y,direction:new Y,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new At,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new At,groundColor:new At};break;case"RectAreaLight":t={color:new At,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function Cb(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Lb=0;function Pb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ub(i,e){const t=new Rb,s=Cb(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let p=0;p<9;p++)a.probe.push(new Y);const l=new Y,u=new tn,c=new tn;function d(p,g){let _=0,M=0,y=0;for(let se=0;se<9;se++)a.probe[se].set(0,0,0);let b=0,v=0,m=0,L=0,E=0,I=0,D=0,B=0,F=0,K=0;p.sort(Pb);const w=g===!0?Math.PI:1;for(let se=0,me=p.length;se<me;se++){const q=p[se],$=q.color,J=q.intensity,fe=q.distance,ie=q.shadow&&q.shadow.map?q.shadow.map.texture:null;if(q.isAmbientLight)_+=$.r*J*w,M+=$.g*J*w,y+=$.b*J*w;else if(q.isLightProbe)for(let Q=0;Q<9;Q++)a.probe[Q].addScaledVector(q.sh.coefficients[Q],J);else if(q.isDirectionalLight){const Q=t.get(q);if(Q.color.copy(q.color).multiplyScalar(q.intensity*w),q.castShadow){const de=q.shadow,he=s.get(q);he.shadowBias=de.bias,he.shadowNormalBias=de.normalBias,he.shadowRadius=de.radius,he.shadowMapSize=de.mapSize,a.directionalShadow[b]=he,a.directionalShadowMap[b]=ie,a.directionalShadowMatrix[b]=q.shadow.matrix,I++}a.directional[b]=Q,b++}else if(q.isSpotLight){const Q=t.get(q);Q.position.setFromMatrixPosition(q.matrixWorld),Q.color.copy($).multiplyScalar(J*w),Q.distance=fe,Q.coneCos=Math.cos(q.angle),Q.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),Q.decay=q.decay,a.spot[m]=Q;const de=q.shadow;if(q.map&&(a.spotLightMap[F]=q.map,F++,de.updateMatrices(q),q.castShadow&&K++),a.spotLightMatrix[m]=de.matrix,q.castShadow){const he=s.get(q);he.shadowBias=de.bias,he.shadowNormalBias=de.normalBias,he.shadowRadius=de.radius,he.shadowMapSize=de.mapSize,a.spotShadow[m]=he,a.spotShadowMap[m]=ie,B++}m++}else if(q.isRectAreaLight){const Q=t.get(q);Q.color.copy($).multiplyScalar(J),Q.halfWidth.set(q.width*.5,0,0),Q.halfHeight.set(0,q.height*.5,0),a.rectArea[L]=Q,L++}else if(q.isPointLight){const Q=t.get(q);if(Q.color.copy(q.color).multiplyScalar(q.intensity*w),Q.distance=q.distance,Q.decay=q.decay,q.castShadow){const de=q.shadow,he=s.get(q);he.shadowBias=de.bias,he.shadowNormalBias=de.normalBias,he.shadowRadius=de.radius,he.shadowMapSize=de.mapSize,he.shadowCameraNear=de.camera.near,he.shadowCameraFar=de.camera.far,a.pointShadow[v]=he,a.pointShadowMap[v]=ie,a.pointShadowMatrix[v]=q.shadow.matrix,D++}a.point[v]=Q,v++}else if(q.isHemisphereLight){const Q=t.get(q);Q.skyColor.copy(q.color).multiplyScalar(J*w),Q.groundColor.copy(q.groundColor).multiplyScalar(J*w),a.hemi[E]=Q,E++}}L>0&&(e.isWebGL2||i.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=xe.LTC_FLOAT_1,a.rectAreaLTC2=xe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(a.rectAreaLTC1=xe.LTC_HALF_1,a.rectAreaLTC2=xe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),a.ambient[0]=_,a.ambient[1]=M,a.ambient[2]=y;const U=a.hash;(U.directionalLength!==b||U.pointLength!==v||U.spotLength!==m||U.rectAreaLength!==L||U.hemiLength!==E||U.numDirectionalShadows!==I||U.numPointShadows!==D||U.numSpotShadows!==B||U.numSpotMaps!==F)&&(a.directional.length=b,a.spot.length=m,a.rectArea.length=L,a.point.length=v,a.hemi.length=E,a.directionalShadow.length=I,a.directionalShadowMap.length=I,a.pointShadow.length=D,a.pointShadowMap.length=D,a.spotShadow.length=B,a.spotShadowMap.length=B,a.directionalShadowMatrix.length=I,a.pointShadowMatrix.length=D,a.spotLightMatrix.length=B+F-K,a.spotLightMap.length=F,a.numSpotLightShadowsWithMaps=K,U.directionalLength=b,U.pointLength=v,U.spotLength=m,U.rectAreaLength=L,U.hemiLength=E,U.numDirectionalShadows=I,U.numPointShadows=D,U.numSpotShadows=B,U.numSpotMaps=F,a.version=Lb++)}function h(p,g){let _=0,M=0,y=0,b=0,v=0;const m=g.matrixWorldInverse;for(let L=0,E=p.length;L<E;L++){const I=p[L];if(I.isDirectionalLight){const D=a.directional[_];D.direction.setFromMatrixPosition(I.matrixWorld),l.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(m),_++}else if(I.isSpotLight){const D=a.spot[y];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(m),D.direction.setFromMatrixPosition(I.matrixWorld),l.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(m),y++}else if(I.isRectAreaLight){const D=a.rectArea[b];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(m),c.identity(),u.copy(I.matrixWorld),u.premultiply(m),c.extractRotation(u),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),D.halfWidth.applyMatrix4(c),D.halfHeight.applyMatrix4(c),b++}else if(I.isPointLight){const D=a.point[M];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(m),M++}else if(I.isHemisphereLight){const D=a.hemi[v];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(m),v++}}}return{setup:d,setupView:h,state:a}}function rd(i,e){const t=new Ub(i,e),s=[],a=[];function l(){s.length=0,a.length=0}function u(g){s.push(g)}function c(g){a.push(g)}function d(g){t.setup(s,g)}function h(g){t.setupView(s,g)}return{init:l,state:{lightsArray:s,shadowsArray:a,lights:t},setupLights:d,setupLightsView:h,pushLight:u,pushShadow:c}}function Ib(i,e){let t=new WeakMap;function s(l,u=0){const c=t.get(l);let d;return c===void 0?(d=new rd(i,e),t.set(l,[d])):u>=c.length?(d=new rd(i,e),c.push(d)):d=c[u],d}function a(){t=new WeakMap}return{get:s,dispose:a}}class Db extends go{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=RM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nb extends go{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ob=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Bb(i,e,t){let s=new Nd;const a=new Tt,l=new Tt,u=new en,c=new Db({depthPacking:CM}),d=new Nb,h={},p=t.maxTextureSize,g={[Qi]:xn,[xn]:Qi,[Ri]:Ri},_=new Er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Fb,fragmentShader:Ob}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const y=new Ii;y.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Li(y,_),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fd;let m=this.type;this.render=function(D,B,F){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;const K=i.getRenderTarget(),w=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),se=i.state;se.setBlending(Zi),se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);const me=m!==wi&&this.type===wi,q=m===wi&&this.type!==wi;for(let $=0,J=D.length;$<J;$++){const fe=D[$],ie=fe.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;a.copy(ie.mapSize);const Q=ie.getFrameExtents();if(a.multiply(Q),l.copy(ie.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(l.x=Math.floor(p/Q.x),a.x=l.x*Q.x,ie.mapSize.x=l.x),a.y>p&&(l.y=Math.floor(p/Q.y),a.y=l.y*Q.y,ie.mapSize.y=l.y)),ie.map===null||me===!0||q===!0){const he=this.type!==wi?{minFilter:hn,magFilter:hn}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Sr(a.x,a.y,he),ie.map.texture.name=fe.name+".shadowMap",ie.camera.updateProjectionMatrix()}i.setRenderTarget(ie.map),i.clear();const de=ie.getViewportCount();for(let he=0;he<de;he++){const W=ie.getViewport(he);u.set(l.x*W.x,l.y*W.y,l.x*W.z,l.y*W.w),se.viewport(u),ie.updateMatrices(fe,he),s=ie.getFrustum(),I(B,F,ie.camera,fe,this.type)}ie.isPointLightShadow!==!0&&this.type===wi&&L(ie,F),ie.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(K,w,U)};function L(D,B){const F=e.update(b);_.defines.VSM_SAMPLES!==D.blurSamples&&(_.defines.VSM_SAMPLES=D.blurSamples,M.defines.VSM_SAMPLES=D.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Sr(a.x,a.y)),_.uniforms.shadow_pass.value=D.map.texture,_.uniforms.resolution.value=D.mapSize,_.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(B,null,F,_,b,null),M.uniforms.shadow_pass.value=D.mapPass.texture,M.uniforms.resolution.value=D.mapSize,M.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(B,null,F,M,b,null)}function E(D,B,F,K){let w=null;const U=F.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(U!==void 0)w=U;else if(w=F.isPointLight===!0?d:c,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const se=w.uuid,me=B.uuid;let q=h[se];q===void 0&&(q={},h[se]=q);let $=q[me];$===void 0&&($=w.clone(),q[me]=$),w=$}if(w.visible=B.visible,w.wireframe=B.wireframe,K===wi?w.side=B.shadowSide!==null?B.shadowSide:B.side:w.side=B.shadowSide!==null?B.shadowSide:g[B.side],w.alphaMap=B.alphaMap,w.alphaTest=B.alphaTest,w.map=B.map,w.clipShadows=B.clipShadows,w.clippingPlanes=B.clippingPlanes,w.clipIntersection=B.clipIntersection,w.displacementMap=B.displacementMap,w.displacementScale=B.displacementScale,w.displacementBias=B.displacementBias,w.wireframeLinewidth=B.wireframeLinewidth,w.linewidth=B.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const se=i.properties.get(w);se.light=F}return w}function I(D,B,F,K,w){if(D.visible===!1)return;if(D.layers.test(B.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&w===wi)&&(!D.frustumCulled||s.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,D.matrixWorld);const me=e.update(D),q=D.material;if(Array.isArray(q)){const $=me.groups;for(let J=0,fe=$.length;J<fe;J++){const ie=$[J],Q=q[ie.materialIndex];if(Q&&Q.visible){const de=E(D,Q,K,w);i.renderBufferDirect(F,null,me,de,D,ie)}}}else if(q.visible){const $=E(D,q,K,w);i.renderBufferDirect(F,null,me,$,D,null)}}const se=D.children;for(let me=0,q=se.length;me<q;me++)I(se[me],B,F,K,w)}}function zb(i,e,t){const s=t.isWebGL2;function a(){let O=!1;const Se=new en;let j=null;const _e=new en(0,0,0,0);return{setMask:function(Te){j!==Te&&!O&&(i.colorMask(Te,Te,Te,Te),j=Te)},setLocked:function(Te){O=Te},setClear:function(Te,pt,wt,zt,Mn){Mn===!0&&(Te*=zt,pt*=zt,wt*=zt),Se.set(Te,pt,wt,zt),_e.equals(Se)===!1&&(i.clearColor(Te,pt,wt,zt),_e.copy(Se))},reset:function(){O=!1,j=null,_e.set(-1,0,0,0)}}}function l(){let O=!1,Se=null,j=null,_e=null;return{setTest:function(Te){Te?$e(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Te){Se!==Te&&!O&&(i.depthMask(Te),Se=Te)},setFunc:function(Te){if(j!==Te){switch(Te){case rM:i.depthFunc(i.NEVER);break;case sM:i.depthFunc(i.ALWAYS);break;case aM:i.depthFunc(i.LESS);break;case lc:i.depthFunc(i.LEQUAL);break;case oM:i.depthFunc(i.EQUAL);break;case lM:i.depthFunc(i.GEQUAL);break;case cM:i.depthFunc(i.GREATER);break;case uM:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=Te}},setLocked:function(Te){O=Te},setClear:function(Te){_e!==Te&&(i.clearDepth(Te),_e=Te)},reset:function(){O=!1,Se=null,j=null,_e=null}}}function u(){let O=!1,Se=null,j=null,_e=null,Te=null,pt=null,wt=null,zt=null,Mn=null;return{setTest:function(Ct){O||(Ct?$e(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Ct){Se!==Ct&&!O&&(i.stencilMask(Ct),Se=Ct)},setFunc:function(Ct,In,Zt){(j!==Ct||_e!==In||Te!==Zt)&&(i.stencilFunc(Ct,In,Zt),j=Ct,_e=In,Te=Zt)},setOp:function(Ct,In,Zt){(pt!==Ct||wt!==In||zt!==Zt)&&(i.stencilOp(Ct,In,Zt),pt=Ct,wt=In,zt=Zt)},setLocked:function(Ct){O=Ct},setClear:function(Ct){Mn!==Ct&&(i.clearStencil(Ct),Mn=Ct)},reset:function(){O=!1,Se=null,j=null,_e=null,Te=null,pt=null,wt=null,zt=null,Mn=null}}}const c=new a,d=new l,h=new u,p=new WeakMap,g=new WeakMap;let _={},M={},y=new WeakMap,b=[],v=null,m=!1,L=null,E=null,I=null,D=null,B=null,F=null,K=null,w=!1,U=null,se=null,me=null,q=null,$=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let fe=!1,ie=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Q)[1]),fe=ie>=1):Q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),fe=ie>=2);let de=null,he={};const W=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),be=new en().fromArray(W),Ae=new en().fromArray(ce);function ye(O,Se,j,_e){const Te=new Uint8Array(4),pt=i.createTexture();i.bindTexture(O,pt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<j;wt++)s&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(Se,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Se+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return pt}const De={};De[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),s&&(De[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),$e(i.DEPTH_TEST),d.setFunc(lc),Ye(!1),mt(Wf),$e(i.CULL_FACE),Ue(Zi);function $e(O){_[O]!==!0&&(i.enable(O),_[O]=!0)}function Oe(O){_[O]!==!1&&(i.disable(O),_[O]=!1)}function ht(O,Se){return M[O]!==Se?(i.bindFramebuffer(O,Se),M[O]=Se,s&&(O===i.DRAW_FRAMEBUFFER&&(M[i.FRAMEBUFFER]=Se),O===i.FRAMEBUFFER&&(M[i.DRAW_FRAMEBUFFER]=Se)),!0):!1}function nn(O,Se){let j=b,_e=!1;if(O)if(j=y.get(Se),j===void 0&&(j=[],y.set(Se,j)),O.isWebGLMultipleRenderTargets){const Te=O.texture;if(j.length!==Te.length||j[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,wt=Te.length;pt<wt;pt++)j[pt]=i.COLOR_ATTACHMENT0+pt;j.length=Te.length,_e=!0}}else j[0]!==i.COLOR_ATTACHMENT0&&(j[0]=i.COLOR_ATTACHMENT0,_e=!0);else j[0]!==i.BACK&&(j[0]=i.BACK,_e=!0);_e&&(t.isWebGL2?i.drawBuffers(j):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(j))}function Je(O){return v!==O?(i.useProgram(O),v=O,!0):!1}const k={[as]:i.FUNC_ADD,[Yx]:i.FUNC_SUBTRACT,[jx]:i.FUNC_REVERSE_SUBTRACT};if(s)k[Yf]=i.MIN,k[jf]=i.MAX;else{const O=e.get("EXT_blend_minmax");O!==null&&(k[Yf]=O.MIN_EXT,k[jf]=O.MAX_EXT)}const kt={[Kx]:i.ZERO,[$x]:i.ONE,[Zx]:i.SRC_COLOR,[hd]:i.SRC_ALPHA,[iM]:i.SRC_ALPHA_SATURATE,[tM]:i.DST_COLOR,[Qx]:i.DST_ALPHA,[Jx]:i.ONE_MINUS_SRC_COLOR,[dd]:i.ONE_MINUS_SRC_ALPHA,[nM]:i.ONE_MINUS_DST_COLOR,[eM]:i.ONE_MINUS_DST_ALPHA};function Ue(O,Se,j,_e,Te,pt,wt,zt){if(O===Zi){m===!0&&(Oe(i.BLEND),m=!1);return}if(m===!1&&($e(i.BLEND),m=!0),O!==qx){if(O!==L||zt!==w){if((E!==as||B!==as)&&(i.blendEquation(i.FUNC_ADD),E=as,B=as),zt)switch(O){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vf:i.blendFunc(i.ONE,i.ONE);break;case Xf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}I=null,D=null,F=null,K=null,L=O,w=zt}return}Te=Te||Se,pt=pt||j,wt=wt||_e,(Se!==E||Te!==B)&&(i.blendEquationSeparate(k[Se],k[Te]),E=Se,B=Te),(j!==I||_e!==D||pt!==F||wt!==K)&&(i.blendFuncSeparate(kt[j],kt[_e],kt[pt],kt[wt]),I=j,D=_e,F=pt,K=wt),L=O,w=!1}function qe(O,Se){O.side===Ri?Oe(i.CULL_FACE):$e(i.CULL_FACE);let j=O.side===xn;Se&&(j=!j),Ye(j),O.blending===us&&O.transparent===!1?Ue(Zi):Ue(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.premultipliedAlpha),d.setFunc(O.depthFunc),d.setTest(O.depthTest),d.setMask(O.depthWrite),c.setMask(O.colorWrite);const _e=O.stencilWrite;h.setTest(_e),_e&&(h.setMask(O.stencilWriteMask),h.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),h.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),tt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?$e(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(O){U!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),U=O)}function mt(O){O!==Wx?($e(i.CULL_FACE),O!==se&&(O===Wf?i.cullFace(i.BACK):O===Vx?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),se=O}function ot(O){O!==me&&(fe&&i.lineWidth(O),me=O)}function tt(O,Se,j){O?($e(i.POLYGON_OFFSET_FILL),(q!==Se||$!==j)&&(i.polygonOffset(Se,j),q=Se,$=j)):Oe(i.POLYGON_OFFSET_FILL)}function gt(O){O?$e(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function xt(O){O===void 0&&(O=i.TEXTURE0+J-1),de!==O&&(i.activeTexture(O),de=O)}function Nt(O,Se,j){j===void 0&&(de===null?j=i.TEXTURE0+J-1:j=de);let _e=he[j];_e===void 0&&(_e={type:void 0,texture:void 0},he[j]=_e),(_e.type!==O||_e.texture!==Se)&&(de!==j&&(i.activeTexture(j),de=j),i.bindTexture(O,Se||De[O]),_e.type=O,_e.texture=Se)}function C(){const O=he[de];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function A(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ge(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Be(O){be.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),be.copy(O))}function Ce(O){Ae.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Ae.copy(O))}function Le(O,Se){let j=g.get(Se);j===void 0&&(j=new WeakMap,g.set(Se,j));let _e=j.get(O);_e===void 0&&(_e=i.getUniformBlockIndex(Se,O.name),j.set(O,_e))}function Qe(O,Se){const _e=g.get(Se).get(O);p.get(Se)!==_e&&(i.uniformBlockBinding(Se,_e,O.__bindingPointIndex),p.set(Se,_e))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),s===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),_={},de=null,he={},M={},y=new WeakMap,b=[],v=null,m=!1,L=null,E=null,I=null,D=null,B=null,F=null,K=null,w=!1,U=null,se=null,me=null,q=null,$=null,be.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:$e,disable:Oe,bindFramebuffer:ht,drawBuffers:nn,useProgram:Je,setBlending:Ue,setMaterial:qe,setFlipSided:Ye,setCullFace:mt,setLineWidth:ot,setPolygonOffset:tt,setScissorTest:gt,activeTexture:xt,bindTexture:Nt,unbindTexture:C,compressedTexImage2D:A,compressedTexImage3D:Z,texImage2D:Ne,texImage3D:Fe,updateUBOMapping:Le,uniformBlockBinding:Qe,texStorage2D:Me,texStorage3D:re,texSubImage2D:ge,texSubImage3D:pe,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ie,scissor:Be,viewport:Ce,reset:St}}function Gb(i,e,t,s,a,l,u){const c=a.isWebGL2,d=a.maxTextures,h=a.maxCubemapSize,p=a.maxTextureSize,g=a.maxSamples,_=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,M=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),y=new WeakMap;let b;const v=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function L(C,A){return m?new OffscreenCanvas(C,A):ho("canvas")}function E(C,A,Z,ge){let pe=1;if((C.width>ge||C.height>ge)&&(pe=ge/Math.max(C.width,C.height)),pe<1||A===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){const ve=A?mc:Math.floor,Ie=ve(pe*C.width),Me=ve(pe*C.height);b===void 0&&(b=L(Ie,Me));const re=Z?L(Ie,Me):b;return re.width=Ie,re.height=Me,re.getContext("2d").drawImage(C,0,0,Ie,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Ie+"x"+Me+")."),re}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function I(C){return Sh(C.width)&&Sh(C.height)}function D(C){return c?!1:C.wrapS!==ti||C.wrapT!==ti||C.minFilter!==hn&&C.minFilter!==Vn}function B(C,A){return C.generateMipmaps&&A&&C.minFilter!==hn&&C.minFilter!==Vn}function F(C){i.generateMipmap(C)}function K(C,A,Z,ge,pe=!1){if(c===!1)return A;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve=A;return A===i.RED&&(Z===i.FLOAT&&(ve=i.R32F),Z===i.HALF_FLOAT&&(ve=i.R16F),Z===i.UNSIGNED_BYTE&&(ve=i.R8)),A===i.RG&&(Z===i.FLOAT&&(ve=i.RG32F),Z===i.HALF_FLOAT&&(ve=i.RG16F),Z===i.UNSIGNED_BYTE&&(ve=i.RG8)),A===i.RGBA&&(Z===i.FLOAT&&(ve=i.RGBA32F),Z===i.HALF_FLOAT&&(ve=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ve=ge===rt&&pe===!1?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)),(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function w(C,A,Z){return B(C,Z)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==Vn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function U(C){return C===hn||C===Kf||C===Pl?i.NEAREST:i.LINEAR}function se(C){const A=C.target;A.removeEventListener("dispose",se),q(A),A.isVideoTexture&&y.delete(A)}function me(C){const A=C.target;A.removeEventListener("dispose",me),J(A)}function q(C){const A=s.get(C);if(A.__webglInit===void 0)return;const Z=C.source,ge=v.get(Z);if(ge){const pe=ge[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&$(C),Object.keys(ge).length===0&&v.delete(Z)}s.remove(C)}function $(C){const A=s.get(C);i.deleteTexture(A.__webglTexture);const Z=C.source,ge=v.get(Z);delete ge[A.__cacheKey],u.memory.textures--}function J(C){const A=C.texture,Z=s.get(C),ge=s.get(A);if(ge.__webglTexture!==void 0&&(i.deleteTexture(ge.__webglTexture),u.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++)i.deleteFramebuffer(Z.__webglFramebuffer[pe]),Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer[pe]);else{if(i.deleteFramebuffer(Z.__webglFramebuffer),Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let pe=0;pe<Z.__webglColorRenderbuffer.length;pe++)Z.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(Z.__webglColorRenderbuffer[pe]);Z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let pe=0,ve=A.length;pe<ve;pe++){const Ie=s.get(A[pe]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),u.memory.textures--),s.remove(A[pe])}s.remove(A),s.remove(C)}let fe=0;function ie(){fe=0}function Q(){const C=fe;return C>=d&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+d),fe+=1,C}function de(C){const A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function he(C,A){const Z=s.get(C);if(C.isVideoTexture&&xt(C),C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){const ge=C.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(Z,C,A);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function W(C,A){const Z=s.get(C);if(C.version>0&&Z.__version!==C.version){ht(Z,C,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function ce(C,A){const Z=s.get(C);if(C.version>0&&Z.__version!==C.version){ht(Z,C,A);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function be(C,A){const Z=s.get(C);if(C.version>0&&Z.__version!==C.version){nn(Z,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}const Ae={[fc]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},ye={[hn]:i.NEAREST,[Kf]:i.NEAREST_MIPMAP_NEAREST,[Pl]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[vM]:i.LINEAR_MIPMAP_NEAREST,[Ys]:i.LINEAR_MIPMAP_LINEAR},De={[IM]:i.NEVER,[GM]:i.ALWAYS,[DM]:i.LESS,[FM]:i.LEQUAL,[NM]:i.EQUAL,[zM]:i.GEQUAL,[OM]:i.GREATER,[BM]:i.NOTEQUAL};function $e(C,A,Z){if(Z?(i.texParameteri(C,i.TEXTURE_WRAP_S,Ae[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ae[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ae[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ye[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ye[A.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==ti||A.wrapT!==ti)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,U(A.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,U(A.minFilter)),A.minFilter!==hn&&A.minFilter!==Vn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,De[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ge=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===hn||A.minFilter!==Pl&&A.minFilter!==Ys||A.type===Ki&&e.has("OES_texture_float_linear")===!1||c===!1&&A.type===js&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||s.get(A).__currentAnisotropy)&&(i.texParameterf(C,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy)}}function Oe(C,A){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",se));const ge=A.source;let pe=v.get(ge);pe===void 0&&(pe={},v.set(ge,pe));const ve=de(A);if(ve!==C.__cacheKey){pe[ve]===void 0&&(pe[ve]={texture:i.createTexture(),usedTimes:0},u.memory.textures++,Z=!0),pe[ve].usedTimes++;const Ie=pe[C.__cacheKey];Ie!==void 0&&(pe[C.__cacheKey].usedTimes--,Ie.usedTimes===0&&$(A)),C.__cacheKey=ve,C.__webglTexture=pe[ve].texture}return Z}function ht(C,A,Z){let ge=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ge=i.TEXTURE_3D);const pe=Oe(C,A),ve=A.source;t.bindTexture(ge,C.__webglTexture,i.TEXTURE0+Z);const Ie=s.get(ve);if(ve.version!==Ie.__version||pe===!0){t.activeTexture(i.TEXTURE0+Z),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.NONE);const Me=D(A)&&I(A.image)===!1;let re=E(A.image,Me,!1,p);re=Nt(A,re);const Ne=I(re)||c,Fe=l.convert(A.format,A.colorSpace);let Be=l.convert(A.type),Ce=K(A.internalFormat,Fe,Be,A.colorSpace);$e(ge,A,Ne);let Le;const Qe=A.mipmaps,St=c&&A.isVideoTexture!==!0,O=Ie.__version===void 0||pe===!0,Se=w(A,re,Ne);if(A.isDepthTexture)Ce=i.DEPTH_COMPONENT,c?A.type===Ki?Ce=i.DEPTH_COMPONENT32F:A.type===ji?Ce=i.DEPTH_COMPONENT24:A.type===_r?Ce=i.DEPTH24_STENCIL8:Ce=i.DEPTH_COMPONENT16:A.type===Ki&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===vr&&Ce===i.DEPTH_COMPONENT&&A.type!==xc&&A.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=ji,Be=l.convert(A.type)),A.format===ms&&Ce===i.DEPTH_COMPONENT&&(Ce=i.DEPTH_STENCIL,A.type!==_r&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=_r,Be=l.convert(A.type))),O&&(St?t.texStorage2D(i.TEXTURE_2D,1,Ce,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ce,re.width,re.height,0,Fe,Be,null));else if(A.isDataTexture)if(Qe.length>0&&Ne){St&&O&&t.texStorage2D(i.TEXTURE_2D,Se,Ce,Qe[0].width,Qe[0].height);for(let j=0,_e=Qe.length;j<_e;j++)Le=Qe[j],St?t.texSubImage2D(i.TEXTURE_2D,j,0,0,Le.width,Le.height,Fe,Be,Le.data):t.texImage2D(i.TEXTURE_2D,j,Ce,Le.width,Le.height,0,Fe,Be,Le.data);A.generateMipmaps=!1}else St?(O&&t.texStorage2D(i.TEXTURE_2D,Se,Ce,re.width,re.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,Fe,Be,re.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,re.width,re.height,0,Fe,Be,re.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){St&&O&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Ce,Qe[0].width,Qe[0].height,re.depth);for(let j=0,_e=Qe.length;j<_e;j++)Le=Qe[j],A.format!==ni?Fe!==null?St?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Le.width,Le.height,re.depth,Fe,Le.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ce,Le.width,Le.height,re.depth,0,Le.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Le.width,Le.height,re.depth,Fe,Be,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Ce,Le.width,Le.height,re.depth,0,Fe,Be,Le.data)}else{St&&O&&t.texStorage2D(i.TEXTURE_2D,Se,Ce,Qe[0].width,Qe[0].height);for(let j=0,_e=Qe.length;j<_e;j++)Le=Qe[j],A.format!==ni?Fe!==null?St?t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Le.width,Le.height,Fe,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Ce,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?t.texSubImage2D(i.TEXTURE_2D,j,0,0,Le.width,Le.height,Fe,Be,Le.data):t.texImage2D(i.TEXTURE_2D,j,Ce,Le.width,Le.height,0,Fe,Be,Le.data)}else if(A.isDataArrayTexture)St?(O&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Ce,re.width,re.height,re.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Fe,Be,re.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,re.width,re.height,re.depth,0,Fe,Be,re.data);else if(A.isData3DTexture)St?(O&&t.texStorage3D(i.TEXTURE_3D,Se,Ce,re.width,re.height,re.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Fe,Be,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,re.width,re.height,re.depth,0,Fe,Be,re.data);else if(A.isFramebufferTexture){if(O)if(St)t.texStorage2D(i.TEXTURE_2D,Se,Ce,re.width,re.height);else{let j=re.width,_e=re.height;for(let Te=0;Te<Se;Te++)t.texImage2D(i.TEXTURE_2D,Te,Ce,j,_e,0,Fe,Be,null),j>>=1,_e>>=1}}else if(Qe.length>0&&Ne){St&&O&&t.texStorage2D(i.TEXTURE_2D,Se,Ce,Qe[0].width,Qe[0].height);for(let j=0,_e=Qe.length;j<_e;j++)Le=Qe[j],St?t.texSubImage2D(i.TEXTURE_2D,j,0,0,Fe,Be,Le):t.texImage2D(i.TEXTURE_2D,j,Ce,Fe,Be,Le);A.generateMipmaps=!1}else St?(O&&t.texStorage2D(i.TEXTURE_2D,Se,Ce,re.width,re.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,Be,re)):t.texImage2D(i.TEXTURE_2D,0,Ce,Fe,Be,re);B(A,Ne)&&F(ge),Ie.__version=ve.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function nn(C,A,Z){if(A.image.length!==6)return;const ge=Oe(C,A),pe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);const ve=s.get(pe);if(pe.version!==ve.__version||ge===!0){t.activeTexture(i.TEXTURE0+Z),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.NONE);const Ie=A.isCompressedTexture||A.image[0].isCompressedTexture,Me=A.image[0]&&A.image[0].isDataTexture,re=[];for(let j=0;j<6;j++)!Ie&&!Me?re[j]=E(A.image[j],!1,!0,h):re[j]=Me?A.image[j].image:A.image[j],re[j]=Nt(A,re[j]);const Ne=re[0],Fe=I(Ne)||c,Be=l.convert(A.format,A.colorSpace),Ce=l.convert(A.type),Le=K(A.internalFormat,Be,Ce,A.colorSpace),Qe=c&&A.isVideoTexture!==!0,St=ve.__version===void 0||ge===!0;let O=w(A,Ne,Fe);$e(i.TEXTURE_CUBE_MAP,A,Fe);let Se;if(Ie){Qe&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,O,Le,Ne.width,Ne.height);for(let j=0;j<6;j++){Se=re[j].mipmaps;for(let _e=0;_e<Se.length;_e++){const Te=Se[_e];A.format!==ni?Be!==null?Qe?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,0,0,Te.width,Te.height,Be,Te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,Le,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,0,0,Te.width,Te.height,Be,Ce,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,Le,Te.width,Te.height,0,Be,Ce,Te.data)}}}else{Se=A.mipmaps,Qe&&St&&(Se.length>0&&O++,t.texStorage2D(i.TEXTURE_CUBE_MAP,O,Le,re[0].width,re[0].height));for(let j=0;j<6;j++)if(Me){Qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,re[j].width,re[j].height,Be,Ce,re[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Le,re[j].width,re[j].height,0,Be,Ce,re[j].data);for(let _e=0;_e<Se.length;_e++){const pt=Se[_e].image[j].image;Qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,0,0,pt.width,pt.height,Be,Ce,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,Le,pt.width,pt.height,0,Be,Ce,pt.data)}}else{Qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Be,Ce,re[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Le,Be,Ce,re[j]);for(let _e=0;_e<Se.length;_e++){const Te=Se[_e];Qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,0,0,Be,Ce,Te.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,Le,Be,Ce,Te.image[j])}}}B(A,Fe)&&F(i.TEXTURE_CUBE_MAP),ve.__version=pe.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Je(C,A,Z,ge,pe){const ve=l.convert(Z.format,Z.colorSpace),Ie=l.convert(Z.type),Me=K(Z.internalFormat,ve,Ie,Z.colorSpace);s.get(A).__hasExternalTextures||(pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,0,Me,A.width,A.height,A.depth,0,ve,Ie,null):t.texImage2D(pe,0,Me,A.width,A.height,0,ve,Ie,null)),t.bindFramebuffer(i.FRAMEBUFFER,C),gt(A)?_.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,pe,s.get(Z).__webglTexture,0,tt(A)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,pe,s.get(Z).__webglTexture,0),t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(C,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer&&!A.stencilBuffer){let ge=i.DEPTH_COMPONENT16;if(Z||gt(A)){const pe=A.depthTexture;pe&&pe.isDepthTexture&&(pe.type===Ki?ge=i.DEPTH_COMPONENT32F:pe.type===ji&&(ge=i.DEPTH_COMPONENT24));const ve=tt(A);gt(A)?_.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ge,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ge,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,ge,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(A.depthBuffer&&A.stencilBuffer){const ge=tt(A);Z&&gt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,i.DEPTH24_STENCIL8,A.width,A.height):gt(A)?_.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{const ge=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let pe=0;pe<ge.length;pe++){const ve=ge[pe],Ie=l.convert(ve.format,ve.colorSpace),Me=l.convert(ve.type),re=K(ve.internalFormat,Ie,Me,ve.colorSpace),Ne=tt(A);Z&&gt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,re,A.width,A.height):gt(A)?_.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,re,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!s.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),he(A.depthTexture,0);const ge=s.get(A.depthTexture).__webglTexture,pe=tt(A);if(A.depthTexture.format===vr)gt(A)?_.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(A.depthTexture.format===ms)gt(A)?_.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Ue(C){const A=s.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");kt(A.__webglFramebuffer,C)}else if(Z){A.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ge]),A.__webglDepthbuffer[ge]=i.createRenderbuffer(),k(A.__webglDepthbuffer[ge],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),k(A.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(C,A,Z){const ge=s.get(C);A!==void 0&&Je(ge.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D),Z!==void 0&&Ue(C)}function Ye(C){const A=C.texture,Z=s.get(C),ge=s.get(A);C.addEventListener("dispose",me),C.isWebGLMultipleRenderTargets!==!0&&(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=A.version,u.memory.textures++);const pe=C.isWebGLCubeRenderTarget===!0,ve=C.isWebGLMultipleRenderTargets===!0,Ie=I(C)||c;if(pe){Z.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)Z.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(Z.__webglFramebuffer=i.createFramebuffer(),ve)if(a.drawBuffers){const Me=C.texture;for(let re=0,Ne=Me.length;re<Ne;re++){const Fe=s.get(Me[re]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),u.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(c&&C.samples>0&&gt(C)===!1){const Me=ve?A:[A];Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let re=0;re<Me.length;re++){const Ne=Me[re];Z.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);const Fe=l.convert(Ne.format,Ne.colorSpace),Be=l.convert(Ne.type),Ce=K(Ne.internalFormat,Fe,Be,Ne.colorSpace,C.isXRRenderTarget===!0),Le=tt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Z.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),k(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),$e(i.TEXTURE_CUBE_MAP,A,Ie);for(let Me=0;Me<6;Me++)Je(Z.__webglFramebuffer[Me],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me);B(A,Ie)&&F(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){const Me=C.texture;for(let re=0,Ne=Me.length;re<Ne;re++){const Fe=Me[re],Be=s.get(Fe);t.bindTexture(i.TEXTURE_2D,Be.__webglTexture),$e(i.TEXTURE_2D,Fe,Ie),Je(Z.__webglFramebuffer,C,Fe,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D),B(Fe,Ie)&&F(i.TEXTURE_2D)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(c?Me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Me,ge.__webglTexture),$e(Me,A,Ie),Je(Z.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,Me),B(A,Ie)&&F(Me),t.unbindTexture()}C.depthBuffer&&Ue(C)}function mt(C){const A=I(C)||c,Z=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ge=0,pe=Z.length;ge<pe;ge++){const ve=Z[ge];if(B(ve,A)){const Ie=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Me=s.get(ve).__webglTexture;t.bindTexture(Ie,Me),F(Ie),t.unbindTexture()}}}function ot(C){if(c&&C.samples>0&&gt(C)===!1){const A=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],Z=C.width,ge=C.height;let pe=i.COLOR_BUFFER_BIT;const ve=[],Ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=s.get(C),re=C.isWebGLMultipleRenderTargets===!0;if(re)for(let Ne=0;Ne<A.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ne=0;Ne<A.length;Ne++){ve.push(i.COLOR_ATTACHMENT0+Ne),C.depthBuffer&&ve.push(Ie);const Fe=Me.__ignoreDepthValues!==void 0?Me.__ignoreDepthValues:!1;if(Fe===!1&&(C.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),re&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ne]),Fe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ie]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ie])),re){const Be=s.get(A[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,Z,ge,0,0,Z,ge,pe,i.NEAREST),M&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Ne=0;Ne<A.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ne]);const Fe=s.get(A[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}}function tt(C){return Math.min(g,C.samples)}function gt(C){const A=s.get(C);return c&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xt(C){const A=u.render.frame;y.get(C)!==A&&(y.set(C,A),C.update())}function Nt(C,A){const Z=C.colorSpace,ge=C.format,pe=C.type;return C.isCompressedTexture===!0||C.format===dc||Z!==oi&&Z!==Mr&&(Z===rt?c===!1?e.has("EXT_sRGB")===!0&&ge===ni?(C.format=dc,C.minFilter=Vn,C.generateMipmaps=!1):A=bd.sRGBToLinear(A):(ge!==ni||pe!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}this.allocateTextureUnit=Q,this.resetTextureUnits=ie,this.setTexture2D=he,this.setTexture2DArray=W,this.setTexture3D=ce,this.setTextureCube=be,this.rebindTextures=qe,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=gt}function Hb(i,e,t){const s=t.isWebGL2;function a(l,u=Mr){let c;if(l===Ji)return i.UNSIGNED_BYTE;if(l===_d)return i.UNSIGNED_SHORT_4_4_4_4;if(l===vd)return i.UNSIGNED_SHORT_5_5_5_1;if(l===xM)return i.BYTE;if(l===MM)return i.SHORT;if(l===xc)return i.UNSIGNED_SHORT;if(l===gd)return i.INT;if(l===ji)return i.UNSIGNED_INT;if(l===Ki)return i.FLOAT;if(l===js)return s?i.HALF_FLOAT:(c=e.get("OES_texture_half_float"),c!==null?c.HALF_FLOAT_OES:null);if(l===SM)return i.ALPHA;if(l===ni)return i.RGBA;if(l===EM)return i.LUMINANCE;if(l===yM)return i.LUMINANCE_ALPHA;if(l===vr)return i.DEPTH_COMPONENT;if(l===ms)return i.DEPTH_STENCIL;if(l===dc)return c=e.get("EXT_sRGB"),c!==null?c.SRGB_ALPHA_EXT:null;if(l===TM)return i.RED;if(l===xd)return i.RED_INTEGER;if(l===bM)return i.RG;if(l===Md)return i.RG_INTEGER;if(l===Sd)return i.RGBA_INTEGER;if(l===Ul||l===Il||l===Dl||l===Nl)if(u===rt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(l===Ul)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(l===Il)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(l===Dl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(l===Nl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(l===Ul)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(l===Il)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(l===Dl)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(l===Nl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(l===$f||l===Zf||l===Jf||l===Qf)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(l===$f)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(l===Zf)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(l===Jf)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(l===Qf)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(l===AM)return c=e.get("WEBGL_compressed_texture_etc1"),c!==null?c.COMPRESSED_RGB_ETC1_WEBGL:null;if(l===eh||l===th)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(l===eh)return u===rt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(l===th)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(l===nh||l===ih||l===rh||l===sh||l===ah||l===oh||l===lh||l===ch||l===uh||l===fh||l===hh||l===dh||l===ph||l===mh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(l===nh)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(l===ih)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(l===rh)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(l===sh)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(l===ah)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(l===oh)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(l===lh)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(l===ch)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(l===uh)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(l===fh)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(l===hh)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(l===dh)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(l===ph)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(l===mh)return u===rt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(l===Fl)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(l===Fl)return u===rt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(l===wM||l===gh||l===_h||l===vh)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(l===Fl)return c.COMPRESSED_RED_RGTC1_EXT;if(l===gh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(l===_h)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(l===vh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return l===_r?s?i.UNSIGNED_INT_24_8:(c=e.get("WEBGL_depth_texture"),c!==null?c.UNSIGNED_INT_24_8_WEBGL:null):i[l]!==void 0?i[l]:null}return{convert:a}}class kb extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}let co=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}};const Wb={type:"move"};class ac{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new co,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new co,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new co,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let a=null,l=null,u=null;const c=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const b of e.hand.values()){const v=t.getJointPose(b,s),m=this._getHandJoint(h,b);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const p=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],_=p.position.distanceTo(g.position),M=.02,y=.005;h.inputState.pinching&&_>M+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&_<=M-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1));c!==null&&(a=t.getPose(e.targetRaySpace,s),a===null&&l!==null&&(a=l),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Wb)))}return c!==null&&(c.visible=a!==null),d!==null&&(d.visible=l!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new co;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}class Vb extends Ln{constructor(e,t,s,a,l,u,c,d,h,p){if(p=p!==void 0?p:vr,p!==vr&&p!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&p===vr&&(s=ji),s===void 0&&p===ms&&(s=_r),super(null,a,l,u,c,d,p,s,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:hn,this.minFilter=d!==void 0?d:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Xb extends _s{constructor(e,t){super();const s=this;let a=null,l=1,u=null,c="local-floor",d=1,h=null,p=null,g=null,_=null,M=null,y=null;const b=t.getContextAttributes();let v=null,m=null;const L=[],E=[],I=new Xn;I.layers.enable(1),I.viewport=new en;const D=new Xn;D.layers.enable(2),D.viewport=new en;const B=[I,D],F=new kb;F.layers.enable(1),F.layers.enable(2);let K=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ce=L[W];return ce===void 0&&(ce=new ac,L[W]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(W){let ce=L[W];return ce===void 0&&(ce=new ac,L[W]=ce),ce.getGripSpace()},this.getHand=function(W){let ce=L[W];return ce===void 0&&(ce=new ac,L[W]=ce),ce.getHandSpace()};function U(W){const ce=E.indexOf(W.inputSource);if(ce===-1)return;const be=L[ce];be!==void 0&&(be.update(W.inputSource,W.frame,h||u),be.dispatchEvent({type:W.type,data:W.inputSource}))}function se(){a.removeEventListener("select",U),a.removeEventListener("selectstart",U),a.removeEventListener("selectend",U),a.removeEventListener("squeeze",U),a.removeEventListener("squeezestart",U),a.removeEventListener("squeezeend",U),a.removeEventListener("end",se),a.removeEventListener("inputsourceschange",me);for(let W=0;W<L.length;W++){const ce=E[W];ce!==null&&(E[W]=null,L[W].disconnect(ce))}K=null,w=null,e.setRenderTarget(v),M=null,_=null,g=null,a=null,m=null,he.stop(),s.isPresenting=!1,s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){l=W,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){c=W,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return g},this.getFrame=function(){return y},this.getSession=function(){return a},this.setSession=async function(W){if(a=W,a!==null){if(v=e.getRenderTarget(),a.addEventListener("select",U),a.addEventListener("selectstart",U),a.addEventListener("selectend",U),a.addEventListener("squeeze",U),a.addEventListener("squeezestart",U),a.addEventListener("squeezeend",U),a.addEventListener("end",se),a.addEventListener("inputsourceschange",me),b.xrCompatible!==!0&&await t.makeXRCompatible(),a.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const ce={antialias:a.renderState.layers===void 0?b.antialias:!0,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(a,t,ce),a.updateRenderState({baseLayer:M}),m=new Sr(M.framebufferWidth,M.framebufferHeight,{format:ni,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil})}else{let ce=null,be=null,Ae=null;b.depth&&(Ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=b.stencil?ms:vr,be=b.stencil?_r:ji);const ye={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:l};g=new XRWebGLBinding(a,t),_=g.createProjectionLayer(ye),a.updateRenderState({layers:[_]}),m=new Sr(_.textureWidth,_.textureHeight,{format:ni,type:Ji,depthTexture:new Vb(_.textureWidth,_.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0});const De=e.properties.get(m);De.__ignoreDepthValues=_.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await a.requestReferenceSpace(c),he.setContext(a),he.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode};function me(W){for(let ce=0;ce<W.removed.length;ce++){const be=W.removed[ce],Ae=E.indexOf(be);Ae>=0&&(E[Ae]=null,L[Ae].disconnect(be))}for(let ce=0;ce<W.added.length;ce++){const be=W.added[ce];let Ae=E.indexOf(be);if(Ae===-1){for(let De=0;De<L.length;De++)if(De>=E.length){E.push(be),Ae=De;break}else if(E[De]===null){E[De]=be,Ae=De;break}if(Ae===-1)break}const ye=L[Ae];ye&&ye.connect(be)}}const q=new Y,$=new Y;function J(W,ce,be){q.setFromMatrixPosition(ce.matrixWorld),$.setFromMatrixPosition(be.matrixWorld);const Ae=q.distanceTo($),ye=ce.projectionMatrix.elements,De=be.projectionMatrix.elements,$e=ye[14]/(ye[10]-1),Oe=ye[14]/(ye[10]+1),ht=(ye[9]+1)/ye[5],nn=(ye[9]-1)/ye[5],Je=(ye[8]-1)/ye[0],k=(De[8]+1)/De[0],kt=$e*Je,Ue=$e*k,qe=Ae/(-Je+k),Ye=qe*-Je;ce.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ye),W.translateZ(qe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();const mt=$e+qe,ot=Oe+qe,tt=kt-Ye,gt=Ue+(Ae-Ye),xt=ht*Oe/ot*mt,Nt=nn*Oe/ot*mt;W.projectionMatrix.makePerspective(tt,gt,xt,Nt,mt,ot),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function fe(W,ce){ce===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ce.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(a===null)return;F.near=D.near=I.near=W.near,F.far=D.far=I.far=W.far,(K!==F.near||w!==F.far)&&(a.updateRenderState({depthNear:F.near,depthFar:F.far}),K=F.near,w=F.far);const ce=W.parent,be=F.cameras;fe(F,ce);for(let Ae=0;Ae<be.length;Ae++)fe(be[Ae],ce);be.length===2?J(F,I,D):F.projectionMatrix.copy(I.projectionMatrix),ie(W,F,ce)};function ie(W,ce,be){be===null?W.matrix.copy(ce.matrixWorld):(W.matrix.copy(be.matrixWorld),W.matrix.invert(),W.matrix.multiply(ce.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0);const Ae=W.children;for(let ye=0,De=Ae.length;ye<De;ye++)Ae[ye].updateMatrixWorld(!0);W.projectionMatrix.copy(ce.projectionMatrix),W.projectionMatrixInverse.copy(ce.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=pc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(_===null&&M===null))return d},this.setFoveation=function(W){d=W,_!==null&&(_.fixedFoveation=W),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=W)};let Q=null;function de(W,ce){if(p=ce.getViewerPose(h||u),y=ce,p!==null){const be=p.views;M!==null&&(e.setRenderTargetFramebuffer(m,M.framebuffer),e.setRenderTarget(m));let Ae=!1;be.length!==F.cameras.length&&(F.cameras.length=0,Ae=!0);for(let ye=0;ye<be.length;ye++){const De=be[ye];let $e=null;if(M!==null)$e=M.getViewport(De);else{const ht=g.getViewSubImage(_,De);$e=ht.viewport,ye===0&&(e.setRenderTargetTextures(m,ht.colorTexture,_.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(m))}let Oe=B[ye];Oe===void 0&&(Oe=new Xn,Oe.layers.enable(ye),Oe.viewport=new en,B[ye]=Oe),Oe.matrix.fromArray(De.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(De.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set($e.x,$e.y,$e.width,$e.height),ye===0&&(F.matrix.copy(Oe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ae===!0&&F.cameras.push(Oe)}}for(let be=0;be<L.length;be++){const Ae=E[be],ye=L[be];Ae!==null&&ye!==void 0&&ye.update(Ae,ce,h||u)}Q&&Q(W,ce),ce.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ce}),y=null}const he=new Fd;he.setAnimationLoop(de),this.setAnimationLoop=function(W){Q=W},this.dispose=function(){}}}function qb(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function s(v,m){m.color.getRGB(v.fogColor.value,Ud(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function a(v,m,L,E,I){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(v,m):m.isMeshToonMaterial?(l(v,m),g(v,m)):m.isMeshPhongMaterial?(l(v,m),p(v,m)):m.isMeshStandardMaterial?(l(v,m),_(v,m),m.isMeshPhysicalMaterial&&M(v,m,I)):m.isMeshMatcapMaterial?(l(v,m),y(v,m)):m.isMeshDepthMaterial?l(v,m):m.isMeshDistanceMaterial?(l(v,m),b(v,m)):m.isMeshNormalMaterial?l(v,m):m.isLineBasicMaterial?(u(v,m),m.isLineDashedMaterial&&c(v,m)):m.isPointsMaterial?d(v,m,L,E):m.isSpriteMaterial?h(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===xn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===xn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const L=e.get(m).envMap;if(L&&(v.envMap.value=L,v.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap){v.lightMap.value=m.lightMap;const E=i.useLegacyLights===!0?Math.PI:1;v.lightMapIntensity.value=m.lightMapIntensity*E,t(m.lightMap,v.lightMapTransform)}m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function u(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function c(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function d(v,m,L,E){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*L,v.scale.value=E*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function p(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function g(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function _(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),e.get(m).envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function M(v,m,L){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&v.clearcoatNormalScale.value.negate())),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=L.texture,v.transmissionSamplerSize.value.set(L.width,L.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,m){m.matcap&&(v.matcap.value=m.matcap)}function b(v,m){const L=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(L.matrixWorld),v.nearDistance.value=L.shadow.camera.near,v.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:a}}function Yb(i,e,t,s){let a={},l={},u=[];const c=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function d(L,E){const I=E.program;s.uniformBlockBinding(L,I)}function h(L,E){let I=a[L.id];I===void 0&&(y(L),I=p(L),a[L.id]=I,L.addEventListener("dispose",v));const D=E.program;s.updateUBOMapping(L,D);const B=e.render.frame;l[L.id]!==B&&(_(L),l[L.id]=B)}function p(L){const E=g();L.__bindingPointIndex=E;const I=i.createBuffer(),D=L.__size,B=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,D,B),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,I),I}function g(){for(let L=0;L<c;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(L){const E=a[L.id],I=L.uniforms,D=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let B=0,F=I.length;B<F;B++){const K=I[B];if(M(K,B,D)===!0){const w=K.__offset,U=Array.isArray(K.value)?K.value:[K.value];let se=0;for(let me=0;me<U.length;me++){const q=U[me],$=b(q);typeof q=="number"?(K.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,w+se,K.__data)):q.isMatrix3?(K.__data[0]=q.elements[0],K.__data[1]=q.elements[1],K.__data[2]=q.elements[2],K.__data[3]=q.elements[0],K.__data[4]=q.elements[3],K.__data[5]=q.elements[4],K.__data[6]=q.elements[5],K.__data[7]=q.elements[0],K.__data[8]=q.elements[6],K.__data[9]=q.elements[7],K.__data[10]=q.elements[8],K.__data[11]=q.elements[0]):(q.toArray(K.__data,se),se+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,w,K.__data)}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function M(L,E,I){const D=L.value;if(I[E]===void 0){if(typeof D=="number")I[E]=D;else{const B=Array.isArray(D)?D:[D],F=[];for(let K=0;K<B.length;K++)F.push(B[K].clone());I[E]=F}return!0}else if(typeof D=="number"){if(I[E]!==D)return I[E]=D,!0}else{const B=Array.isArray(I[E])?I[E]:[I[E]],F=Array.isArray(D)?D:[D];for(let K=0;K<B.length;K++){const w=B[K];if(w.equals(F[K])===!1)return w.copy(F[K]),!0}}return!1}function y(L){const E=L.uniforms;let I=0;const D=16;let B=0;for(let F=0,K=E.length;F<K;F++){const w=E[F],U={boundary:0,storage:0},se=Array.isArray(w.value)?w.value:[w.value];for(let me=0,q=se.length;me<q;me++){const $=se[me],J=b($);U.boundary+=J.boundary,U.storage+=J.storage}if(w.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=I,F>0){B=I%D;const me=D-B;B!==0&&me-U.boundary<0&&(I+=D-B,w.__offset=I)}I+=U.storage}return B=I%D,B>0&&(I+=D-B),L.__size=I,L.__cache={},this}function b(L){const E={boundary:0,storage:0};return typeof L=="number"?(E.boundary=4,E.storage=4):L.isVector2?(E.boundary=8,E.storage=8):L.isVector3||L.isColor?(E.boundary=16,E.storage=12):L.isVector4?(E.boundary=16,E.storage=16):L.isMatrix3?(E.boundary=48,E.storage=48):L.isMatrix4?(E.boundary=64,E.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),E}function v(L){const E=L.target;E.removeEventListener("dispose",v);const I=u.indexOf(E.__bindingPointIndex);u.splice(I,1),i.deleteBuffer(a[E.id]),delete a[E.id],delete l[E.id]}function m(){for(const L in a)i.deleteBuffer(a[L]);u=[],a={},l={}}return{bind:d,update:h,dispose:m}}function jb(){const i=ho("canvas");return i.style.display="block",i}class Hd{constructor(e={}){const{canvas:t=jb(),context:s=null,depth:a=!0,stencil:l=!0,alpha:u=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1}=e;this.isWebGLRenderer=!0;let _;s!==null?_=s.getContextAttributes().alpha:_=u;const M=new Uint32Array(4),y=new Int32Array(4);let b=null,v=null;const m=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputColorSpace=rt,this.useLegacyLights=!0,this.toneMapping=Pi,this.toneMappingExposure=1;const E=this;let I=!1,D=0,B=0,F=null,K=-1,w=null;const U=new en,se=new en;let me=null;const q=new At(0);let $=0,J=t.width,fe=t.height,ie=1,Q=null,de=null;const he=new en(0,0,J,fe),W=new en(0,0,J,fe);let ce=!1;const be=new Nd;let Ae=!1,ye=!1,De=null;const $e=new tn,Oe=new Tt,ht=new Y,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Je(){return F===null?ie:1}let k=s;function kt(R,V){for(let ee=0;ee<R.length;ee++){const H=R[ee],ne=t.getContext(H,V);if(ne!==null)return ne}return null}try{const R={alpha:!0,depth:a,stencil:l,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vc}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",j,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){const V=["webgl2","webgl","experimental-webgl"];if(E.isWebGL1Renderer===!0&&V.shift(),k=kt(V,R),k===null)throw kt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ue,qe,Ye,mt,ot,tt,gt,xt,Nt,C,A,Z,ge,pe,ve,Ie,Me,re,Ne,Fe,Be,Ce,Le,Qe;function St(){Ue=new rT(k),qe=new Zy(k,Ue,e),Ue.init(qe),Ce=new Hb(k,Ue,qe),Ye=new zb(k,Ue,qe),mt=new oT(k),ot=new bb,tt=new Gb(k,Ue,Ye,ot,qe,Ce,mt),gt=new Qy(E),xt=new iT(E),Nt=new gS(k,qe),Le=new Ky(k,Ue,Nt,qe),C=new sT(k,Nt,mt,Le),A=new fT(k,C,Nt,mt),Ne=new uT(k,qe,tt),Ie=new Jy(ot),Z=new Tb(E,gt,xt,Ue,qe,Le,Ie),ge=new qb(E,ot),pe=new wb,ve=new Ib(Ue,qe),re=new jy(E,gt,xt,Ye,A,_,d),Me=new Bb(E,A,qe),Qe=new Yb(k,mt,qe,Ye),Fe=new $y(k,Ue,mt,qe),Be=new aT(k,Ue,mt,qe),mt.programs=Z.programs,E.capabilities=qe,E.extensions=Ue,E.properties=ot,E.renderLists=pe,E.shadowMap=Me,E.state=Ye,E.info=mt}St();const O=new Xb(E,k);this.xr=O,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=Ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(R){R!==void 0&&(ie=R,this.setSize(J,fe,!1))},this.getSize=function(R){return R.set(J,fe)},this.setSize=function(R,V,ee=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=R,fe=V,t.width=Math.floor(R*ie),t.height=Math.floor(V*ie),ee===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(J*ie,fe*ie).floor()},this.setDrawingBufferSize=function(R,V,ee){J=R,fe=V,ie=ee,t.width=Math.floor(R*ee),t.height=Math.floor(V*ee),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(U)},this.getViewport=function(R){return R.copy(he)},this.setViewport=function(R,V,ee,H){R.isVector4?he.set(R.x,R.y,R.z,R.w):he.set(R,V,ee,H),Ye.viewport(U.copy(he).multiplyScalar(ie).floor())},this.getScissor=function(R){return R.copy(W)},this.setScissor=function(R,V,ee,H){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,V,ee,H),Ye.scissor(se.copy(W).multiplyScalar(ie).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(R){Ye.setScissorTest(ce=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(R=!0,V=!0,ee=!0){let H=0;if(R){let ne=!1;if(F!==null){const Re=F.texture.format;ne=Re===Sd||Re===Md||Re===xd}if(ne){const Re=F.texture.type,ze=Re===Ji||Re===ji||Re===xc||Re===_r||Re===_d||Re===vd,Ve=re.getClearColor(),We=re.getClearAlpha(),st=Ve.r,Xe=Ve.g,Ze=Ve.b;ze?(M[0]=st,M[1]=Xe,M[2]=Ze,M[3]=We,k.clearBufferuiv(k.COLOR,0,M)):(y[0]=st,y[1]=Xe,y[2]=Ze,y[3]=We,k.clearBufferiv(k.COLOR,0,y))}else H|=k.COLOR_BUFFER_BIT}V&&(H|=k.DEPTH_BUFFER_BIT),ee&&(H|=k.STENCIL_BUFFER_BIT),k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",j,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),pe.dispose(),ve.dispose(),ot.dispose(),gt.dispose(),xt.dispose(),A.dispose(),Le.dispose(),Qe.dispose(),Z.dispose(),O.dispose(),O.removeEventListener("sessionstart",Ct),O.removeEventListener("sessionend",In),De&&(De.dispose(),De=null),Zt.stop()};function Se(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const R=mt.autoReset,V=Me.enabled,ee=Me.autoUpdate,H=Me.needsUpdate,ne=Me.type;St(),mt.autoReset=R,Me.enabled=V,Me.autoUpdate=ee,Me.needsUpdate=H,Me.type=ne}function _e(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Te(R){const V=R.target;V.removeEventListener("dispose",Te),pt(V)}function pt(R){wt(R),ot.remove(R)}function wt(R){const V=ot.get(R).programs;V!==void 0&&(V.forEach(function(ee){Z.releaseProgram(ee)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,ee,H,ne,Re){V===null&&(V=nn);const ze=ne.isMesh&&ne.matrixWorld.determinant()<0,Ve=vo(R,V,ee,H,ne);Ye.setMaterial(H,ze);let We=ee.index,st=1;H.wireframe===!0&&(We=C.getWireframeAttribute(ee),st=2);const Xe=ee.drawRange,Ze=ee.attributes.position;let Lt=Xe.start*st,Ut=(Xe.start+Xe.count)*st;Re!==null&&(Lt=Math.max(Lt,Re.start*st),Ut=Math.min(Ut,(Re.start+Re.count)*st)),We!==null?(Lt=Math.max(Lt,0),Ut=Math.min(Ut,We.count)):Ze!=null&&(Lt=Math.max(Lt,0),Ut=Math.min(Ut,Ze.count));const dn=Ut-Lt;if(dn<0||dn===1/0)return;Le.setup(ne,H,Ve,ee,We);let Dn,It=Fe;if(We!==null&&(Dn=Nt.get(We),It=Be,It.setIndex(Dn)),ne.isMesh)H.wireframe===!0?(Ye.setLineWidth(H.wireframeLinewidth*Je()),It.setMode(k.LINES)):It.setMode(k.TRIANGLES);else if(ne.isLine){let ut=H.linewidth;ut===void 0&&(ut=1),Ye.setLineWidth(ut*Je()),ne.isLineSegments?It.setMode(k.LINES):ne.isLineLoop?It.setMode(k.LINE_LOOP):It.setMode(k.LINE_STRIP)}else ne.isPoints?It.setMode(k.POINTS):ne.isSprite&&It.setMode(k.TRIANGLES);if(ne.isInstancedMesh)It.renderInstances(Lt,dn,ne.count);else if(ee.isInstancedBufferGeometry){const ut=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ms=Math.min(ee.instanceCount,ut);It.renderInstances(Lt,dn,Ms)}else It.render(Lt,dn)},this.compile=function(R,V){function ee(H,ne,Re){H.transparent===!0&&H.side===Ri&&H.forceSinglePass===!1?(H.side=xn,H.needsUpdate=!0,Ar(H,ne,Re),H.side=Qi,H.needsUpdate=!0,Ar(H,ne,Re),H.side=Ri):Ar(H,ne,Re)}v=ve.get(R),v.init(),L.push(v),R.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights(E.useLegacyLights),R.traverse(function(H){const ne=H.material;if(ne)if(Array.isArray(ne))for(let Re=0;Re<ne.length;Re++){const ze=ne[Re];ee(ze,R,H)}else ee(ne,R,H)}),L.pop(),v=null};let zt=null;function Mn(R){zt&&zt(R)}function Ct(){Zt.stop()}function In(){Zt.start()}const Zt=new Fd;Zt.setAnimationLoop(Mn),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(R){zt=R,O.setAnimationLoop(R),R===null?Zt.stop():Zt.start()},O.addEventListener("sessionstart",Ct),O.addEventListener("sessionend",In),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(V),V=O.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,V,F),v=ve.get(R,L.length),v.init(),L.push(v),$e.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),be.setFromProjectionMatrix($e),ye=this.localClippingEnabled,Ae=Ie.init(this.clippingPlanes,ye),b=pe.get(R,m.length),b.init(),m.push(b),Tr(R,V,0,E.sortObjects),b.finish(),E.sortObjects===!0&&b.sort(Q,de),this.info.render.frame++,Ae===!0&&Ie.beginShadows();const ee=v.state.shadowsArray;if(Me.render(ee,R,V),Ae===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(b,R),v.setupLights(E.useLegacyLights),V.isArrayCamera){const H=V.cameras;for(let ne=0,Re=H.length;ne<Re;ne++){const ze=H[ne];Qs(b,R,ze,ze.viewport)}}else Qs(b,R,V);F!==null&&(tt.updateMultisampleRenderTarget(F),tt.updateRenderTargetMipmap(F)),R.isScene===!0&&R.onAfterRender(E,R,V),Le.resetDefaultState(),K=-1,w=null,L.pop(),L.length>0?v=L[L.length-1]:v=null,m.pop(),m.length>0?b=m[m.length-1]:b=null};function Tr(R,V,ee,H){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||be.intersectsSprite(R)){H&&ht.setFromMatrixPosition(R.matrixWorld).applyMatrix4($e);const ze=A.update(R),Ve=R.material;Ve.visible&&b.push(R,ze,Ve,ee,ht.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||be.intersectsObject(R))){const ze=A.update(R),Ve=R.material;if(H&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ht.copy(R.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),ht.copy(ze.boundingSphere.center)),ht.applyMatrix4(R.matrixWorld).applyMatrix4($e)),Array.isArray(Ve)){const We=ze.groups;for(let st=0,Xe=We.length;st<Xe;st++){const Ze=We[st],Lt=Ve[Ze.materialIndex];Lt&&Lt.visible&&b.push(R,ze,Lt,ee,ht.z,Ze)}}else Ve.visible&&b.push(R,ze,Ve,ee,ht.z,null)}}const Re=R.children;for(let ze=0,Ve=Re.length;ze<Ve;ze++)Tr(Re[ze],V,ee,H)}function Qs(R,V,ee,H){const ne=R.opaque,Re=R.transmissive,ze=R.transparent;v.setupLightsView(ee),Ae===!0&&Ie.setGlobalState(E.clippingPlanes,ee),Re.length>0&&xs(ne,Re,V,ee),H&&Ye.viewport(U.copy(H)),ne.length>0&&br(ne,V,ee),Re.length>0&&br(Re,V,ee),ze.length>0&&br(ze,V,ee),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function xs(R,V,ee,H){const ne=qe.isWebGL2;De===null&&(De=new Sr(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")?js:Ji,minFilter:Ys,samples:ne?4:0})),E.getDrawingBufferSize(Oe),ne?De.setSize(Oe.x,Oe.y):De.setSize(mc(Oe.x),mc(Oe.y));const Re=E.getRenderTarget();E.setRenderTarget(De),E.getClearColor(q),$=E.getClearAlpha(),$<1&&E.setClearColor(16777215,.5),E.clear();const ze=E.toneMapping;E.toneMapping=Pi,br(R,ee,H),tt.updateMultisampleRenderTarget(De),tt.updateRenderTargetMipmap(De);let Ve=!1;for(let We=0,st=V.length;We<st;We++){const Xe=V[We],Ze=Xe.object,Lt=Xe.geometry,Ut=Xe.material,dn=Xe.group;if(Ut.side===Ri&&Ze.layers.test(H.layers)){const Dn=Ut.side;Ut.side=xn,Ut.needsUpdate=!0,ea(Ze,ee,H,Lt,Ut,dn),Ut.side=Dn,Ut.needsUpdate=!0,Ve=!0}}Ve===!0&&(tt.updateMultisampleRenderTarget(De),tt.updateRenderTargetMipmap(De)),E.setRenderTarget(Re),E.setClearColor(q,$),E.toneMapping=ze}function br(R,V,ee){const H=V.isScene===!0?V.overrideMaterial:null;for(let ne=0,Re=R.length;ne<Re;ne++){const ze=R[ne],Ve=ze.object,We=ze.geometry,st=H===null?ze.material:H,Xe=ze.group;Ve.layers.test(ee.layers)&&ea(Ve,V,ee,We,st,Xe)}}function ea(R,V,ee,H,ne,Re){R.onBeforeRender(E,V,ee,H,ne,Re),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ne.onBeforeRender(E,V,ee,H,R,Re),ne.transparent===!0&&ne.side===Ri&&ne.forceSinglePass===!1?(ne.side=xn,ne.needsUpdate=!0,E.renderBufferDirect(ee,V,H,ne,R,Re),ne.side=Qi,ne.needsUpdate=!0,E.renderBufferDirect(ee,V,H,ne,R,Re),ne.side=Ri):E.renderBufferDirect(ee,V,H,ne,R,Re),R.onAfterRender(E,V,ee,H,ne,Re)}function Ar(R,V,ee){V.isScene!==!0&&(V=nn);const H=ot.get(R),ne=v.state.lights,Re=v.state.shadowsArray,ze=ne.state.version,Ve=Z.getParameters(R,ne.state,Re,V,ee),We=Z.getProgramCacheKey(Ve);let st=H.programs;H.environment=R.isMeshStandardMaterial?V.environment:null,H.fog=V.fog,H.envMap=(R.isMeshStandardMaterial?xt:gt).get(R.envMap||H.environment),st===void 0&&(R.addEventListener("dispose",Te),st=new Map,H.programs=st);let Xe=st.get(We);if(Xe!==void 0){if(H.currentProgram===Xe&&H.lightsStateVersion===ze)return ta(R,Ve),Xe}else Ve.uniforms=Z.getUniforms(R),R.onBuild(ee,Ve,E),R.onBeforeCompile(Ve,E),Xe=Z.acquireProgram(Ve,We),st.set(We,Xe),H.uniforms=Ve.uniforms;const Ze=H.uniforms;(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ze.clippingPlanes=Ie.uniform),ta(R,Ve),H.needsLights=Mo(R),H.lightsStateVersion=ze,H.needsLights&&(Ze.ambientLightColor.value=ne.state.ambient,Ze.lightProbe.value=ne.state.probe,Ze.directionalLights.value=ne.state.directional,Ze.directionalLightShadows.value=ne.state.directionalShadow,Ze.spotLights.value=ne.state.spot,Ze.spotLightShadows.value=ne.state.spotShadow,Ze.rectAreaLights.value=ne.state.rectArea,Ze.ltc_1.value=ne.state.rectAreaLTC1,Ze.ltc_2.value=ne.state.rectAreaLTC2,Ze.pointLights.value=ne.state.point,Ze.pointLightShadows.value=ne.state.pointShadow,Ze.hemisphereLights.value=ne.state.hemi,Ze.directionalShadowMap.value=ne.state.directionalShadowMap,Ze.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ze.spotShadowMap.value=ne.state.spotShadowMap,Ze.spotLightMatrix.value=ne.state.spotLightMatrix,Ze.spotLightMap.value=ne.state.spotLightMap,Ze.pointShadowMap.value=ne.state.pointShadowMap,Ze.pointShadowMatrix.value=ne.state.pointShadowMatrix);const Lt=Xe.getUniforms(),Ut=uo.seqWithValue(Lt.seq,Ze);return H.currentProgram=Xe,H.uniformsList=Ut,Xe}function ta(R,V){const ee=ot.get(R);ee.outputColorSpace=V.outputColorSpace,ee.instancing=V.instancing,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function vo(R,V,ee,H,ne){V.isScene!==!0&&(V=nn),tt.resetTextureUnits();const Re=V.fog,ze=H.isMeshStandardMaterial?V.environment:null,Ve=F===null?E.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:oi,We=(H.isMeshStandardMaterial?xt:gt).get(H.envMap||ze),st=H.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Xe=!!ee.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ze=!!ee.morphAttributes.position,Lt=!!ee.morphAttributes.normal,Ut=!!ee.morphAttributes.color,dn=H.toneMapped?E.toneMapping:Pi,Dn=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,It=Dn!==void 0?Dn.length:0,ut=ot.get(H),Ms=v.state.lights;if(Ae===!0&&(ye===!0||R!==w)){const jt=R===w&&H.id===K;Ie.setState(H,R,jt)}let Gt=!1;H.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==Ms.state.version||ut.outputColorSpace!==Ve||ne.isInstancedMesh&&ut.instancing===!1||!ne.isInstancedMesh&&ut.instancing===!0||ne.isSkinnedMesh&&ut.skinning===!1||!ne.isSkinnedMesh&&ut.skinning===!0||ut.envMap!==We||H.fog===!0&&ut.fog!==Re||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==Ie.numPlanes||ut.numIntersection!==Ie.numIntersection)||ut.vertexAlphas!==st||ut.vertexTangents!==Xe||ut.morphTargets!==Ze||ut.morphNormals!==Lt||ut.morphColors!==Ut||ut.toneMapping!==dn||qe.isWebGL2===!0&&ut.morphTargetsCount!==It)&&(Gt=!0):(Gt=!0,ut.__version=H.version);let ci=ut.currentProgram;Gt===!0&&(ci=Ar(H,V,ne));let Ss=!1,Di=!1,wr=!1;const Wt=ci.getUniforms(),ui=ut.uniforms;if(Ye.useProgram(ci.program)&&(Ss=!0,Di=!0,wr=!0),H.id!==K&&(K=H.id,Di=!0),Ss||w!==R){if(Wt.setValue(k,"projectionMatrix",R.projectionMatrix),qe.logarithmicDepthBuffer&&Wt.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),w!==R&&(w=R,Di=!0,wr=!0),H.isShaderMaterial||H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshStandardMaterial||H.envMap){const jt=Wt.map.cameraPosition;jt!==void 0&&jt.setValue(k,ht.setFromMatrixPosition(R.matrixWorld))}(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Wt.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial||H.isShadowMaterial||ne.isSkinnedMesh)&&Wt.setValue(k,"viewMatrix",R.matrixWorldInverse)}if(ne.isSkinnedMesh){Wt.setOptional(k,ne,"bindMatrix"),Wt.setOptional(k,ne,"bindMatrixInverse");const jt=ne.skeleton;jt&&(qe.floatVertexTextures?(jt.boneTexture===null&&jt.computeBoneTexture(),Wt.setValue(k,"boneTexture",jt.boneTexture,tt),Wt.setValue(k,"boneTextureSize",jt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const Rr=ee.morphAttributes;if((Rr.position!==void 0||Rr.normal!==void 0||Rr.color!==void 0&&qe.isWebGL2===!0)&&Ne.update(ne,ee,ci),(Di||ut.receiveShadow!==ne.receiveShadow)&&(ut.receiveShadow=ne.receiveShadow,Wt.setValue(k,"receiveShadow",ne.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ui.envMap.value=We,ui.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),Di&&(Wt.setValue(k,"toneMappingExposure",E.toneMappingExposure),ut.needsLights&&xo(ui,wr),Re&&H.fog===!0&&ge.refreshFogUniforms(ui,Re),ge.refreshMaterialUniforms(ui,H,ie,fe,De),uo.upload(k,ut.uniformsList,ui,tt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(uo.upload(k,ut.uniformsList,ui,tt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Wt.setValue(k,"center",ne.center),Wt.setValue(k,"modelViewMatrix",ne.modelViewMatrix),Wt.setValue(k,"normalMatrix",ne.normalMatrix),Wt.setValue(k,"modelMatrix",ne.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const jt=H.uniformsGroups;for(let Cr=0,So=jt.length;Cr<So;Cr++)if(qe.isWebGL2){const Es=jt[Cr];Qe.update(Es,ci),Qe.bind(Es,ci)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ci}function xo(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Mo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(R,V,ee){ot.get(R.texture).__webglTexture=V,ot.get(R.depthTexture).__webglTexture=ee;const H=ot.get(R);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=ee===void 0,H.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,V){const ee=ot.get(R);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,ee=0){F=R,D=V,B=ee;let H=!0,ne=null,Re=!1,ze=!1;if(R){const We=ot.get(R);We.__useDefaultFramebuffer!==void 0?(Ye.bindFramebuffer(k.FRAMEBUFFER,null),H=!1):We.__webglFramebuffer===void 0?tt.setupRenderTarget(R):We.__hasExternalTextures&&tt.rebindTextures(R,ot.get(R.texture).__webglTexture,ot.get(R.depthTexture).__webglTexture);const st=R.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(ze=!0);const Xe=ot.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(ne=Xe[V],Re=!0):qe.isWebGL2&&R.samples>0&&tt.useMultisampledRTT(R)===!1?ne=ot.get(R).__webglMultisampledFramebuffer:ne=Xe,U.copy(R.viewport),se.copy(R.scissor),me=R.scissorTest}else U.copy(he).multiplyScalar(ie).floor(),se.copy(W).multiplyScalar(ie).floor(),me=ce;if(Ye.bindFramebuffer(k.FRAMEBUFFER,ne)&&qe.drawBuffers&&H&&Ye.drawBuffers(R,ne),Ye.viewport(U),Ye.scissor(se),Ye.setScissorTest(me),Re){const We=ot.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,We.__webglTexture,ee)}else if(ze){const We=ot.get(R.texture),st=V||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.__webglTexture,ee||0,st)}K=-1},this.readRenderTargetPixels=function(R,V,ee,H,ne,Re,ze){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Ve=Ve[ze]),Ve){Ye.bindFramebuffer(k.FRAMEBUFFER,Ve);try{const We=R.texture,st=We.format,Xe=We.type;if(st!==ni&&Ce.convert(st)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ze=Xe===js&&(Ue.has("EXT_color_buffer_half_float")||qe.isWebGL2&&Ue.has("EXT_color_buffer_float"));if(Xe!==Ji&&Ce.convert(Xe)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xe===Ki&&(qe.isWebGL2||Ue.has("OES_texture_float")||Ue.has("WEBGL_color_buffer_float")))&&!Ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-H&&ee>=0&&ee<=R.height-ne&&k.readPixels(V,ee,H,ne,Ce.convert(st),Ce.convert(Xe),Re)}finally{const We=F!==null?ot.get(F).__webglFramebuffer:null;Ye.bindFramebuffer(k.FRAMEBUFFER,We)}}},this.copyFramebufferToTexture=function(R,V,ee=0){const H=Math.pow(2,-ee),ne=Math.floor(V.image.width*H),Re=Math.floor(V.image.height*H);tt.setTexture2D(V,0),k.copyTexSubImage2D(k.TEXTURE_2D,ee,0,0,R.x,R.y,ne,Re),Ye.unbindTexture()},this.copyTextureToTexture=function(R,V,ee,H=0){const ne=V.image.width,Re=V.image.height,ze=Ce.convert(ee.format),Ve=Ce.convert(ee.type);tt.setTexture2D(ee,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ee.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ee.unpackAlignment),V.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,H,R.x,R.y,ne,Re,ze,Ve,V.image.data):V.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,H,R.x,R.y,V.mipmaps[0].width,V.mipmaps[0].height,ze,V.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,H,R.x,R.y,ze,Ve,V.image),H===0&&ee.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),Ye.unbindTexture()},this.copyTextureToTexture3D=function(R,V,ee,H,ne=0){if(E.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Re=R.max.x-R.min.x+1,ze=R.max.y-R.min.y+1,Ve=R.max.z-R.min.z+1,We=Ce.convert(H.format),st=Ce.convert(H.type);let Xe;if(H.isData3DTexture)tt.setTexture3D(H,0),Xe=k.TEXTURE_3D;else if(H.isDataArrayTexture)tt.setTexture2DArray(H,0),Xe=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);const Ze=k.getParameter(k.UNPACK_ROW_LENGTH),Lt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ut=k.getParameter(k.UNPACK_SKIP_PIXELS),dn=k.getParameter(k.UNPACK_SKIP_ROWS),Dn=k.getParameter(k.UNPACK_SKIP_IMAGES),It=ee.isCompressedTexture?ee.mipmaps[0]:ee.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,It.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,It.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,R.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,R.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,R.min.z),ee.isDataTexture||ee.isData3DTexture?k.texSubImage3D(Xe,ne,V.x,V.y,V.z,Re,ze,Ve,We,st,It.data):ee.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(Xe,ne,V.x,V.y,V.z,Re,ze,Ve,We,It.data)):k.texSubImage3D(Xe,ne,V.x,V.y,V.z,Re,ze,Ve,We,st,It),k.pixelStorei(k.UNPACK_ROW_LENGTH,Ze),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ut),k.pixelStorei(k.UNPACK_SKIP_ROWS,dn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Dn),ne===0&&H.generateMipmaps&&k.generateMipmap(Xe),Ye.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?tt.setTextureCube(R,0):R.isData3DTexture?tt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?tt.setTexture2DArray(R,0):tt.setTexture2D(R,0),Ye.unbindTexture()},this.resetState=function(){D=0,B=0,F=null,Ye.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===rt?xr:Ed}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===xr?rt:oi}}class Kb extends Hd{}Kb.prototype.isWebGL1Renderer=!0;class $b extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}const sd={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Zb{constructor(e,t,s){const a=this;let l=!1,u=0,c=0,d;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this.itemStart=function(p){c++,l===!1&&a.onStart!==void 0&&a.onStart(p,u,c),l=!0},this.itemEnd=function(p){u++,a.onProgress!==void 0&&a.onProgress(p,u,c),u===c&&(l=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(p){a.onError!==void 0&&a.onError(p)},this.resolveURL=function(p){return d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,g){return h.push(p,g),this},this.removeHandler=function(p){const g=h.indexOf(p);return g!==-1&&h.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=h.length;g<_;g+=2){const M=h[g],y=h[g+1];if(M.global&&(M.lastIndex=0),M.test(p))return y}return null}}}const Jb=new Zb;class Tc{constructor(e){this.manager=e!==void 0?e:Jb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const s=this;return new Promise(function(a,l){s.load(e,a,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ai={};class Qb extends Error{constructor(e,t){super(e),this.response=t}}class eA extends Tc{constructor(e){super(e)}load(e,t,s,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=sd.get(e);if(l!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(l),this.manager.itemEnd(e)},0),l;if(Ai[e]!==void 0){Ai[e].push({onLoad:t,onProgress:s,onError:a});return}Ai[e]=[],Ai[e].push({onLoad:t,onProgress:s,onError:a});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,d=this.responseType;fetch(u).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const p=Ai[e],g=h.body.getReader(),_=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),M=_?parseInt(_):0,y=M!==0;let b=0;const v=new ReadableStream({start(m){L();function L(){g.read().then(({done:E,value:I})=>{if(E)m.close();else{b+=I.byteLength;const D=new ProgressEvent("progress",{lengthComputable:y,loaded:b,total:M});for(let B=0,F=p.length;B<F;B++){const K=p[B];K.onProgress&&K.onProgress(D)}m.enqueue(I),L()}})}}});return new Response(v)}else throw new Qb(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(d){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(p=>new DOMParser().parseFromString(p,c));case"json":return h.json();default:if(c===void 0)return h.text();{const g=/charset="?([^;"\s]*)"?/i.exec(c),_=g&&g[1]?g[1].toLowerCase():void 0,M=new TextDecoder(_);return h.arrayBuffer().then(y=>M.decode(y))}}}).then(h=>{sd.add(e,h);const p=Ai[e];delete Ai[e];for(let g=0,_=p.length;g<_;g++){const M=p[g];M.onLoad&&M.onLoad(h)}}).catch(h=>{const p=Ai[e];if(p===void 0)throw this.manager.itemError(e),h;delete Ai[e];for(let g=0,_=p.length;g<_;g++){const M=p[g];M.onError&&M.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vc);class tA extends Tc{constructor(e){super(e)}load(e,t,s,a){const l=this,u=new eA(this.manager);u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(c){try{t(l.parse(c))}catch(d){a?a(d):console.error(d),l.manager.itemError(e)}},s,a)}parse(e){function t(h){const p=new DataView(h),g=32/8*3+32/8*3*3+16/8,_=p.getUint32(80,!0);if(80+32/8+_*g===p.byteLength)return!0;const y=[115,111,108,105,100];for(let b=0;b<5;b++)if(s(y,p,b))return!1;return!0}function s(h,p,g){for(let _=0,M=h.length;_<M;_++)if(h[_]!==p.getUint8(g+_))return!1;return!0}function a(h){const p=new DataView(h),g=p.getUint32(80,!0);let _,M,y,b=!1,v,m,L,E,I;for(let se=0;se<70;se++)p.getUint32(se,!1)==1129270351&&p.getUint8(se+4)==82&&p.getUint8(se+5)==61&&(b=!0,v=new Float32Array(g*3*3),m=p.getUint8(se+6)/255,L=p.getUint8(se+7)/255,E=p.getUint8(se+8)/255,I=p.getUint8(se+9)/255);const D=84,B=12*4+2,F=new Ii,K=new Float32Array(g*3*3),w=new Float32Array(g*3*3),U=new At;for(let se=0;se<g;se++){const me=D+se*B,q=p.getFloat32(me,!0),$=p.getFloat32(me+4,!0),J=p.getFloat32(me+8,!0);if(b){const fe=p.getUint16(me+48,!0);(fe&32768)===0?(_=(fe&31)/31,M=(fe>>5&31)/31,y=(fe>>10&31)/31):(_=m,M=L,y=E)}for(let fe=1;fe<=3;fe++){const ie=me+fe*12,Q=se*3*3+(fe-1)*3;K[Q]=p.getFloat32(ie,!0),K[Q+1]=p.getFloat32(ie+4,!0),K[Q+2]=p.getFloat32(ie+8,!0),w[Q]=q,w[Q+1]=$,w[Q+2]=J,b&&(U.set(_,M,y).convertSRGBToLinear(),v[Q]=U.r,v[Q+1]=U.g,v[Q+2]=U.b)}}return F.setAttribute("position",new Un(K,3)),F.setAttribute("normal",new Un(w,3)),b&&(F.setAttribute("color",new Un(v,3)),F.hasColors=!0,F.alpha=I),F}function l(h){const p=new Ii,g=/solid([\s\S]*?)endsolid/g,_=/facet([\s\S]*?)endfacet/g;let M=0;const y=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,b=new RegExp("vertex"+y+y+y,"g"),v=new RegExp("normal"+y+y+y,"g"),m=[],L=[],E=new Y;let I,D=0,B=0,F=0;for(;(I=g.exec(h))!==null;){B=F;const K=I[0];for(;(I=_.exec(K))!==null;){let se=0,me=0;const q=I[0];for(;(I=v.exec(q))!==null;)E.x=parseFloat(I[1]),E.y=parseFloat(I[2]),E.z=parseFloat(I[3]),me++;for(;(I=b.exec(q))!==null;)m.push(parseFloat(I[1]),parseFloat(I[2]),parseFloat(I[3])),L.push(E.x,E.y,E.z),se++,F++;me!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+M),se!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+M),M++}const w=B,U=F-B;p.addGroup(w,U,D),D++}return p.setAttribute("position",new Ui(m,3)),p.setAttribute("normal",new Ui(L,3)),p}function u(h){return typeof h!="string"?new TextDecoder().decode(h):h}function c(h){if(typeof h=="string"){const p=new Uint8Array(h.length);for(let g=0;g<h.length;g++)p[g]=h.charCodeAt(g)&255;return p.buffer||p}else return h}const d=c(e);return t(d)?a(d):l(u(e))}}var Xs={exports:{}};/**
 * @license
 * Lodash <https://lodash.com/>
 * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
 * Released under MIT license <https://lodash.com/license>
 * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
 * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
 */var nA=Xs.exports,ad;function iA(){return ad||(ad=1,function(i,e){(function(){var t,s="4.17.21",a=200,l="Unsupported core-js use. Try https://npms.io/search?q=ponyfill.",u="Expected a function",c="Invalid `variable` option passed into `_.template`",d="__lodash_hash_undefined__",h=500,p="__lodash_placeholder__",g=1,_=2,M=4,y=1,b=2,v=1,m=2,L=4,E=8,I=16,D=32,B=64,F=128,K=256,w=512,U=30,se="...",me=800,q=16,$=1,J=2,fe=3,ie=1/0,Q=9007199254740991,de=17976931348623157e292,he=NaN,W=4294967295,ce=W-1,be=W>>>1,Ae=[["ary",F],["bind",v],["bindKey",m],["curry",E],["curryRight",I],["flip",w],["partial",D],["partialRight",B],["rearg",K]],ye="[object Arguments]",De="[object Array]",$e="[object AsyncFunction]",Oe="[object Boolean]",ht="[object Date]",nn="[object DOMException]",Je="[object Error]",k="[object Function]",kt="[object GeneratorFunction]",Ue="[object Map]",qe="[object Number]",Ye="[object Null]",mt="[object Object]",ot="[object Promise]",tt="[object Proxy]",gt="[object RegExp]",xt="[object Set]",Nt="[object String]",C="[object Symbol]",A="[object Undefined]",Z="[object WeakMap]",ge="[object WeakSet]",pe="[object ArrayBuffer]",ve="[object DataView]",Ie="[object Float32Array]",Me="[object Float64Array]",re="[object Int8Array]",Ne="[object Int16Array]",Fe="[object Int32Array]",Be="[object Uint8Array]",Ce="[object Uint8ClampedArray]",Le="[object Uint16Array]",Qe="[object Uint32Array]",St=/\b__p \+= '';/g,O=/\b(__p \+=) '' \+/g,Se=/(__e\(.*?\)|\b__t\)) \+\n'';/g,j=/&(?:amp|lt|gt|quot|#39);/g,_e=/[&<>"']/g,Te=RegExp(j.source),pt=RegExp(_e.source),wt=/<%-([\s\S]+?)%>/g,zt=/<%([\s\S]+?)%>/g,Mn=/<%=([\s\S]+?)%>/g,Ct=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,In=/^\w*$/,Zt=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,Tr=/[\\^$.*+?()[\]{}|]/g,Qs=RegExp(Tr.source),xs=/^\s+/,br=/\s/,ea=/\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/,Ar=/\{\n\/\* \[wrapped with (.+)\] \*/,ta=/,? & /,vo=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,xo=/[()=,{}\[\]\/\s]/,Mo=/\\(\\)?/g,R=/\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g,V=/\w*$/,ee=/^[-+]0x[0-9a-f]+$/i,H=/^0b[01]+$/i,ne=/^\[object .+?Constructor\]$/,Re=/^0o[0-7]+$/i,ze=/^(?:0|[1-9]\d*)$/,Ve=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,We=/($^)/,st=/['\n\r\u2028\u2029\\]/g,Xe="\\ud800-\\udfff",Ze="\\u0300-\\u036f",Lt="\\ufe20-\\ufe2f",Ut="\\u20d0-\\u20ff",dn=Ze+Lt+Ut,Dn="\\u2700-\\u27bf",It="a-z\\xdf-\\xf6\\xf8-\\xff",ut="\\xac\\xb1\\xd7\\xf7",Ms="\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf",Gt="\\u2000-\\u206f",ci=" \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",Ss="A-Z\\xc0-\\xd6\\xd8-\\xde",Di="\\ufe0e\\ufe0f",wr=ut+Ms+Gt+ci,Wt="['’]",ui="["+Xe+"]",Rr="["+wr+"]",jt="["+dn+"]",Cr="\\d+",So="["+Dn+"]",Es="["+It+"]",Ac="[^"+Xe+wr+Cr+Dn+It+Ss+"]",Eo="\\ud83c[\\udffb-\\udfff]",Vd="(?:"+jt+"|"+Eo+")",wc="[^"+Xe+"]",yo="(?:\\ud83c[\\udde6-\\uddff]){2}",To="[\\ud800-\\udbff][\\udc00-\\udfff]",Lr="["+Ss+"]",Rc="\\u200d",Cc="(?:"+Es+"|"+Ac+")",Xd="(?:"+Lr+"|"+Ac+")",Lc="(?:"+Wt+"(?:d|ll|m|re|s|t|ve))?",Pc="(?:"+Wt+"(?:D|LL|M|RE|S|T|VE))?",Uc=Vd+"?",Ic="["+Di+"]?",qd="(?:"+Rc+"(?:"+[wc,yo,To].join("|")+")"+Ic+Uc+")*",Yd="\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])",jd="\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])",Dc=Ic+Uc+qd,Kd="(?:"+[So,yo,To].join("|")+")"+Dc,$d="(?:"+[wc+jt+"?",jt,yo,To,ui].join("|")+")",Zd=RegExp(Wt,"g"),Jd=RegExp(jt,"g"),bo=RegExp(Eo+"(?="+Eo+")|"+$d+Dc,"g"),Qd=RegExp([Lr+"?"+Es+"+"+Lc+"(?="+[Rr,Lr,"$"].join("|")+")",Xd+"+"+Pc+"(?="+[Rr,Lr+Cc,"$"].join("|")+")",Lr+"?"+Cc+"+"+Lc,Lr+"+"+Pc,jd,Yd,Cr,Kd].join("|"),"g"),ep=RegExp("["+Rc+Xe+dn+Di+"]"),tp=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,np=["Array","Buffer","DataView","Date","Error","Float32Array","Float64Array","Function","Int8Array","Int16Array","Int32Array","Map","Math","Object","Promise","RegExp","Set","String","Symbol","TypeError","Uint8Array","Uint8ClampedArray","Uint16Array","Uint32Array","WeakMap","_","clearTimeout","isFinite","parseInt","setTimeout"],ip=-1,Rt={};Rt[Ie]=Rt[Me]=Rt[re]=Rt[Ne]=Rt[Fe]=Rt[Be]=Rt[Ce]=Rt[Le]=Rt[Qe]=!0,Rt[ye]=Rt[De]=Rt[pe]=Rt[Oe]=Rt[ve]=Rt[ht]=Rt[Je]=Rt[k]=Rt[Ue]=Rt[qe]=Rt[mt]=Rt[gt]=Rt[xt]=Rt[Nt]=Rt[Z]=!1;var bt={};bt[ye]=bt[De]=bt[pe]=bt[ve]=bt[Oe]=bt[ht]=bt[Ie]=bt[Me]=bt[re]=bt[Ne]=bt[Fe]=bt[Ue]=bt[qe]=bt[mt]=bt[gt]=bt[xt]=bt[Nt]=bt[C]=bt[Be]=bt[Ce]=bt[Le]=bt[Qe]=!0,bt[Je]=bt[k]=bt[Z]=!1;var rp={À:"A",Á:"A",Â:"A",Ã:"A",Ä:"A",Å:"A",à:"a",á:"a",â:"a",ã:"a",ä:"a",å:"a",Ç:"C",ç:"c",Ð:"D",ð:"d",È:"E",É:"E",Ê:"E",Ë:"E",è:"e",é:"e",ê:"e",ë:"e",Ì:"I",Í:"I",Î:"I",Ï:"I",ì:"i",í:"i",î:"i",ï:"i",Ñ:"N",ñ:"n",Ò:"O",Ó:"O",Ô:"O",Õ:"O",Ö:"O",Ø:"O",ò:"o",ó:"o",ô:"o",õ:"o",ö:"o",ø:"o",Ù:"U",Ú:"U",Û:"U",Ü:"U",ù:"u",ú:"u",û:"u",ü:"u",Ý:"Y",ý:"y",ÿ:"y",Æ:"Ae",æ:"ae",Þ:"Th",þ:"th",ß:"ss",Ā:"A",Ă:"A",Ą:"A",ā:"a",ă:"a",ą:"a",Ć:"C",Ĉ:"C",Ċ:"C",Č:"C",ć:"c",ĉ:"c",ċ:"c",č:"c",Ď:"D",Đ:"D",ď:"d",đ:"d",Ē:"E",Ĕ:"E",Ė:"E",Ę:"E",Ě:"E",ē:"e",ĕ:"e",ė:"e",ę:"e",ě:"e",Ĝ:"G",Ğ:"G",Ġ:"G",Ģ:"G",ĝ:"g",ğ:"g",ġ:"g",ģ:"g",Ĥ:"H",Ħ:"H",ĥ:"h",ħ:"h",Ĩ:"I",Ī:"I",Ĭ:"I",Į:"I",İ:"I",ĩ:"i",ī:"i",ĭ:"i",į:"i",ı:"i",Ĵ:"J",ĵ:"j",Ķ:"K",ķ:"k",ĸ:"k",Ĺ:"L",Ļ:"L",Ľ:"L",Ŀ:"L",Ł:"L",ĺ:"l",ļ:"l",ľ:"l",ŀ:"l",ł:"l",Ń:"N",Ņ:"N",Ň:"N",Ŋ:"N",ń:"n",ņ:"n",ň:"n",ŋ:"n",Ō:"O",Ŏ:"O",Ő:"O",ō:"o",ŏ:"o",ő:"o",Ŕ:"R",Ŗ:"R",Ř:"R",ŕ:"r",ŗ:"r",ř:"r",Ś:"S",Ŝ:"S",Ş:"S",Š:"S",ś:"s",ŝ:"s",ş:"s",š:"s",Ţ:"T",Ť:"T",Ŧ:"T",ţ:"t",ť:"t",ŧ:"t",Ũ:"U",Ū:"U",Ŭ:"U",Ů:"U",Ű:"U",Ų:"U",ũ:"u",ū:"u",ŭ:"u",ů:"u",ű:"u",ų:"u",Ŵ:"W",ŵ:"w",Ŷ:"Y",ŷ:"y",Ÿ:"Y",Ź:"Z",Ż:"Z",Ž:"Z",ź:"z",ż:"z",ž:"z",Ĳ:"IJ",ĳ:"ij",Œ:"Oe",œ:"oe",ŉ:"'n",ſ:"s"},sp={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ap={"&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&#39;":"'"},op={"\\":"\\","'":"'","\n":"n","\r":"r","\u2028":"u2028","\u2029":"u2029"},lp=parseFloat,cp=parseInt,Nc=typeof Ha=="object"&&Ha&&Ha.Object===Object&&Ha,up=typeof self=="object"&&self&&self.Object===Object&&self,Jt=Nc||up||Function("return this")(),Ao=e&&!e.nodeType&&e,er=Ao&&!0&&i&&!i.nodeType&&i,Fc=er&&er.exports===Ao,wo=Fc&&Nc.process,Nn=function(){try{var z=er&&er.require&&er.require("util").types;return z||wo&&wo.binding&&wo.binding("util")}catch{}}(),Oc=Nn&&Nn.isArrayBuffer,Bc=Nn&&Nn.isDate,zc=Nn&&Nn.isMap,Gc=Nn&&Nn.isRegExp,Hc=Nn&&Nn.isSet,kc=Nn&&Nn.isTypedArray;function Sn(z,te,X){switch(X.length){case 0:return z.call(te);case 1:return z.call(te,X[0]);case 2:return z.call(te,X[0],X[1]);case 3:return z.call(te,X[0],X[1],X[2])}return z.apply(te,X)}function fp(z,te,X,we){for(var je=-1,_t=z==null?0:z.length;++je<_t;){var Vt=z[je];te(we,Vt,X(Vt),z)}return we}function Fn(z,te){for(var X=-1,we=z==null?0:z.length;++X<we&&te(z[X],X,z)!==!1;);return z}function hp(z,te){for(var X=z==null?0:z.length;X--&&te(z[X],X,z)!==!1;);return z}function Wc(z,te){for(var X=-1,we=z==null?0:z.length;++X<we;)if(!te(z[X],X,z))return!1;return!0}function Ni(z,te){for(var X=-1,we=z==null?0:z.length,je=0,_t=[];++X<we;){var Vt=z[X];te(Vt,X,z)&&(_t[je++]=Vt)}return _t}function na(z,te){var X=z==null?0:z.length;return!!X&&Pr(z,te,0)>-1}function Ro(z,te,X){for(var we=-1,je=z==null?0:z.length;++we<je;)if(X(te,z[we]))return!0;return!1}function Pt(z,te){for(var X=-1,we=z==null?0:z.length,je=Array(we);++X<we;)je[X]=te(z[X],X,z);return je}function Fi(z,te){for(var X=-1,we=te.length,je=z.length;++X<we;)z[je+X]=te[X];return z}function Co(z,te,X,we){var je=-1,_t=z==null?0:z.length;for(we&&_t&&(X=z[++je]);++je<_t;)X=te(X,z[je],je,z);return X}function dp(z,te,X,we){var je=z==null?0:z.length;for(we&&je&&(X=z[--je]);je--;)X=te(X,z[je],je,z);return X}function Lo(z,te){for(var X=-1,we=z==null?0:z.length;++X<we;)if(te(z[X],X,z))return!0;return!1}var pp=Po("length");function mp(z){return z.split("")}function gp(z){return z.match(vo)||[]}function Vc(z,te,X){var we;return X(z,function(je,_t,Vt){if(te(je,_t,Vt))return we=_t,!1}),we}function ia(z,te,X,we){for(var je=z.length,_t=X+(we?1:-1);we?_t--:++_t<je;)if(te(z[_t],_t,z))return _t;return-1}function Pr(z,te,X){return te===te?Rp(z,te,X):ia(z,Xc,X)}function _p(z,te,X,we){for(var je=X-1,_t=z.length;++je<_t;)if(we(z[je],te))return je;return-1}function Xc(z){return z!==z}function qc(z,te){var X=z==null?0:z.length;return X?Io(z,te)/X:he}function Po(z){return function(te){return te==null?t:te[z]}}function Uo(z){return function(te){return z==null?t:z[te]}}function Yc(z,te,X,we,je){return je(z,function(_t,Vt,Et){X=we?(we=!1,_t):te(X,_t,Vt,Et)}),X}function vp(z,te){var X=z.length;for(z.sort(te);X--;)z[X]=z[X].value;return z}function Io(z,te){for(var X,we=-1,je=z.length;++we<je;){var _t=te(z[we]);_t!==t&&(X=X===t?_t:X+_t)}return X}function Do(z,te){for(var X=-1,we=Array(z);++X<z;)we[X]=te(X);return we}function xp(z,te){return Pt(te,function(X){return[X,z[X]]})}function jc(z){return z&&z.slice(0,Jc(z)+1).replace(xs,"")}function En(z){return function(te){return z(te)}}function No(z,te){return Pt(te,function(X){return z[X]})}function ys(z,te){return z.has(te)}function Kc(z,te){for(var X=-1,we=z.length;++X<we&&Pr(te,z[X],0)>-1;);return X}function $c(z,te){for(var X=z.length;X--&&Pr(te,z[X],0)>-1;);return X}function Mp(z,te){for(var X=z.length,we=0;X--;)z[X]===te&&++we;return we}var Sp=Uo(rp),Ep=Uo(sp);function yp(z){return"\\"+op[z]}function Tp(z,te){return z==null?t:z[te]}function Ur(z){return ep.test(z)}function bp(z){return tp.test(z)}function Ap(z){for(var te,X=[];!(te=z.next()).done;)X.push(te.value);return X}function Fo(z){var te=-1,X=Array(z.size);return z.forEach(function(we,je){X[++te]=[je,we]}),X}function Zc(z,te){return function(X){return z(te(X))}}function Oi(z,te){for(var X=-1,we=z.length,je=0,_t=[];++X<we;){var Vt=z[X];(Vt===te||Vt===p)&&(z[X]=p,_t[je++]=X)}return _t}function ra(z){var te=-1,X=Array(z.size);return z.forEach(function(we){X[++te]=we}),X}function wp(z){var te=-1,X=Array(z.size);return z.forEach(function(we){X[++te]=[we,we]}),X}function Rp(z,te,X){for(var we=X-1,je=z.length;++we<je;)if(z[we]===te)return we;return-1}function Cp(z,te,X){for(var we=X+1;we--;)if(z[we]===te)return we;return we}function Ir(z){return Ur(z)?Pp(z):pp(z)}function qn(z){return Ur(z)?Up(z):mp(z)}function Jc(z){for(var te=z.length;te--&&br.test(z.charAt(te)););return te}var Lp=Uo(ap);function Pp(z){for(var te=bo.lastIndex=0;bo.test(z);)++te;return te}function Up(z){return z.match(bo)||[]}function Ip(z){return z.match(Qd)||[]}var Dp=function z(te){te=te==null?Jt:Dr.defaults(Jt.Object(),te,Dr.pick(Jt,np));var X=te.Array,we=te.Date,je=te.Error,_t=te.Function,Vt=te.Math,Et=te.Object,Oo=te.RegExp,Np=te.String,On=te.TypeError,sa=X.prototype,Fp=_t.prototype,Nr=Et.prototype,aa=te["__core-js_shared__"],oa=Fp.toString,Mt=Nr.hasOwnProperty,Op=0,Qc=function(){var n=/[^.]+$/.exec(aa&&aa.keys&&aa.keys.IE_PROTO||"");return n?"Symbol(src)_1."+n:""}(),la=Nr.toString,Bp=oa.call(Et),zp=Jt._,Gp=Oo("^"+oa.call(Mt).replace(Tr,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),ca=Fc?te.Buffer:t,Bi=te.Symbol,ua=te.Uint8Array,eu=ca?ca.allocUnsafe:t,fa=Zc(Et.getPrototypeOf,Et),tu=Et.create,nu=Nr.propertyIsEnumerable,ha=sa.splice,iu=Bi?Bi.isConcatSpreadable:t,Ts=Bi?Bi.iterator:t,tr=Bi?Bi.toStringTag:t,da=function(){try{var n=ar(Et,"defineProperty");return n({},"",{}),n}catch{}}(),Hp=te.clearTimeout!==Jt.clearTimeout&&te.clearTimeout,kp=we&&we.now!==Jt.Date.now&&we.now,Wp=te.setTimeout!==Jt.setTimeout&&te.setTimeout,pa=Vt.ceil,ma=Vt.floor,Bo=Et.getOwnPropertySymbols,Vp=ca?ca.isBuffer:t,ru=te.isFinite,Xp=sa.join,qp=Zc(Et.keys,Et),Xt=Vt.max,rn=Vt.min,Yp=we.now,jp=te.parseInt,su=Vt.random,Kp=sa.reverse,zo=ar(te,"DataView"),bs=ar(te,"Map"),Go=ar(te,"Promise"),Fr=ar(te,"Set"),As=ar(te,"WeakMap"),ws=ar(Et,"create"),ga=As&&new As,Or={},$p=or(zo),Zp=or(bs),Jp=or(Go),Qp=or(Fr),em=or(As),_a=Bi?Bi.prototype:t,Rs=_a?_a.valueOf:t,au=_a?_a.toString:t;function S(n){if(Ft(n)&&!Ke(n)&&!(n instanceof ft)){if(n instanceof Bn)return n;if(Mt.call(n,"__wrapped__"))return lf(n)}return new Bn(n)}var Br=function(){function n(){}return function(r){if(!Dt(r))return{};if(tu)return tu(r);n.prototype=r;var o=new n;return n.prototype=t,o}}();function va(){}function Bn(n,r){this.__wrapped__=n,this.__actions__=[],this.__chain__=!!r,this.__index__=0,this.__values__=t}S.templateSettings={escape:wt,evaluate:zt,interpolate:Mn,variable:"",imports:{_:S}},S.prototype=va.prototype,S.prototype.constructor=S,Bn.prototype=Br(va.prototype),Bn.prototype.constructor=Bn;function ft(n){this.__wrapped__=n,this.__actions__=[],this.__dir__=1,this.__filtered__=!1,this.__iteratees__=[],this.__takeCount__=W,this.__views__=[]}function tm(){var n=new ft(this.__wrapped__);return n.__actions__=pn(this.__actions__),n.__dir__=this.__dir__,n.__filtered__=this.__filtered__,n.__iteratees__=pn(this.__iteratees__),n.__takeCount__=this.__takeCount__,n.__views__=pn(this.__views__),n}function nm(){if(this.__filtered__){var n=new ft(this);n.__dir__=-1,n.__filtered__=!0}else n=this.clone(),n.__dir__*=-1;return n}function im(){var n=this.__wrapped__.value(),r=this.__dir__,o=Ke(n),f=r<0,x=o?n.length:0,T=mg(0,x,this.__views__),P=T.start,N=T.end,G=N-P,ae=f?N:P-1,oe=this.__iteratees__,ue=oe.length,Ee=0,Pe=rn(G,this.__takeCount__);if(!o||!f&&x==G&&Pe==G)return Lu(n,this.__actions__);var He=[];e:for(;G--&&Ee<Pe;){ae+=r;for(var nt=-1,ke=n[ae];++nt<ue;){var ct=oe[nt],dt=ct.iteratee,bn=ct.type,un=dt(ke);if(bn==J)ke=un;else if(!un){if(bn==$)continue e;break e}}He[Ee++]=ke}return He}ft.prototype=Br(va.prototype),ft.prototype.constructor=ft;function nr(n){var r=-1,o=n==null?0:n.length;for(this.clear();++r<o;){var f=n[r];this.set(f[0],f[1])}}function rm(){this.__data__=ws?ws(null):{},this.size=0}function sm(n){var r=this.has(n)&&delete this.__data__[n];return this.size-=r?1:0,r}function am(n){var r=this.__data__;if(ws){var o=r[n];return o===d?t:o}return Mt.call(r,n)?r[n]:t}function om(n){var r=this.__data__;return ws?r[n]!==t:Mt.call(r,n)}function lm(n,r){var o=this.__data__;return this.size+=this.has(n)?0:1,o[n]=ws&&r===t?d:r,this}nr.prototype.clear=rm,nr.prototype.delete=sm,nr.prototype.get=am,nr.prototype.has=om,nr.prototype.set=lm;function fi(n){var r=-1,o=n==null?0:n.length;for(this.clear();++r<o;){var f=n[r];this.set(f[0],f[1])}}function cm(){this.__data__=[],this.size=0}function um(n){var r=this.__data__,o=xa(r,n);if(o<0)return!1;var f=r.length-1;return o==f?r.pop():ha.call(r,o,1),--this.size,!0}function fm(n){var r=this.__data__,o=xa(r,n);return o<0?t:r[o][1]}function hm(n){return xa(this.__data__,n)>-1}function dm(n,r){var o=this.__data__,f=xa(o,n);return f<0?(++this.size,o.push([n,r])):o[f][1]=r,this}fi.prototype.clear=cm,fi.prototype.delete=um,fi.prototype.get=fm,fi.prototype.has=hm,fi.prototype.set=dm;function hi(n){var r=-1,o=n==null?0:n.length;for(this.clear();++r<o;){var f=n[r];this.set(f[0],f[1])}}function pm(){this.size=0,this.__data__={hash:new nr,map:new(bs||fi),string:new nr}}function mm(n){var r=Pa(this,n).delete(n);return this.size-=r?1:0,r}function gm(n){return Pa(this,n).get(n)}function _m(n){return Pa(this,n).has(n)}function vm(n,r){var o=Pa(this,n),f=o.size;return o.set(n,r),this.size+=o.size==f?0:1,this}hi.prototype.clear=pm,hi.prototype.delete=mm,hi.prototype.get=gm,hi.prototype.has=_m,hi.prototype.set=vm;function ir(n){var r=-1,o=n==null?0:n.length;for(this.__data__=new hi;++r<o;)this.add(n[r])}function xm(n){return this.__data__.set(n,d),this}function Mm(n){return this.__data__.has(n)}ir.prototype.add=ir.prototype.push=xm,ir.prototype.has=Mm;function Yn(n){var r=this.__data__=new fi(n);this.size=r.size}function Sm(){this.__data__=new fi,this.size=0}function Em(n){var r=this.__data__,o=r.delete(n);return this.size=r.size,o}function ym(n){return this.__data__.get(n)}function Tm(n){return this.__data__.has(n)}function bm(n,r){var o=this.__data__;if(o instanceof fi){var f=o.__data__;if(!bs||f.length<a-1)return f.push([n,r]),this.size=++o.size,this;o=this.__data__=new hi(f)}return o.set(n,r),this.size=o.size,this}Yn.prototype.clear=Sm,Yn.prototype.delete=Em,Yn.prototype.get=ym,Yn.prototype.has=Tm,Yn.prototype.set=bm;function ou(n,r){var o=Ke(n),f=!o&&lr(n),x=!o&&!f&&Wi(n),T=!o&&!f&&!x&&kr(n),P=o||f||x||T,N=P?Do(n.length,Np):[],G=N.length;for(var ae in n)(r||Mt.call(n,ae))&&!(P&&(ae=="length"||x&&(ae=="offset"||ae=="parent")||T&&(ae=="buffer"||ae=="byteLength"||ae=="byteOffset")||gi(ae,G)))&&N.push(ae);return N}function lu(n){var r=n.length;return r?n[Zo(0,r-1)]:t}function Am(n,r){return Ua(pn(n),rr(r,0,n.length))}function wm(n){return Ua(pn(n))}function Ho(n,r,o){(o!==t&&!jn(n[r],o)||o===t&&!(r in n))&&di(n,r,o)}function Cs(n,r,o){var f=n[r];(!(Mt.call(n,r)&&jn(f,o))||o===t&&!(r in n))&&di(n,r,o)}function xa(n,r){for(var o=n.length;o--;)if(jn(n[o][0],r))return o;return-1}function Rm(n,r,o,f){return zi(n,function(x,T,P){r(f,x,o(x),P)}),f}function cu(n,r){return n&&ri(r,Kt(r),n)}function Cm(n,r){return n&&ri(r,gn(r),n)}function di(n,r,o){r=="__proto__"&&da?da(n,r,{configurable:!0,enumerable:!0,value:o,writable:!0}):n[r]=o}function ko(n,r){for(var o=-1,f=r.length,x=X(f),T=n==null;++o<f;)x[o]=T?t:El(n,r[o]);return x}function rr(n,r,o){return n===n&&(o!==t&&(n=n<=o?n:o),r!==t&&(n=n>=r?n:r)),n}function zn(n,r,o,f,x,T){var P,N=r&g,G=r&_,ae=r&M;if(o&&(P=x?o(n,f,x,T):o(n)),P!==t)return P;if(!Dt(n))return n;var oe=Ke(n);if(oe){if(P=_g(n),!N)return pn(n,P)}else{var ue=sn(n),Ee=ue==k||ue==kt;if(Wi(n))return Iu(n,N);if(ue==mt||ue==ye||Ee&&!x){if(P=G||Ee?{}:Ju(n),!N)return G?ag(n,Cm(P,n)):sg(n,cu(P,n))}else{if(!bt[ue])return x?n:{};P=vg(n,ue,N)}}T||(T=new Yn);var Pe=T.get(n);if(Pe)return Pe;T.set(n,P),Rf(n)?n.forEach(function(ke){P.add(zn(ke,r,o,ke,n,T))}):Af(n)&&n.forEach(function(ke,ct){P.set(ct,zn(ke,r,o,ct,n,T))});var He=ae?G?ll:ol:G?gn:Kt,nt=oe?t:He(n);return Fn(nt||n,function(ke,ct){nt&&(ct=ke,ke=n[ct]),Cs(P,ct,zn(ke,r,o,ct,n,T))}),P}function Lm(n){var r=Kt(n);return function(o){return uu(o,n,r)}}function uu(n,r,o){var f=o.length;if(n==null)return!f;for(n=Et(n);f--;){var x=o[f],T=r[x],P=n[x];if(P===t&&!(x in n)||!T(P))return!1}return!0}function fu(n,r,o){if(typeof n!="function")throw new On(u);return Fs(function(){n.apply(t,o)},r)}function Ls(n,r,o,f){var x=-1,T=na,P=!0,N=n.length,G=[],ae=r.length;if(!N)return G;o&&(r=Pt(r,En(o))),f?(T=Ro,P=!1):r.length>=a&&(T=ys,P=!1,r=new ir(r));e:for(;++x<N;){var oe=n[x],ue=o==null?oe:o(oe);if(oe=f||oe!==0?oe:0,P&&ue===ue){for(var Ee=ae;Ee--;)if(r[Ee]===ue)continue e;G.push(oe)}else T(r,ue,f)||G.push(oe)}return G}var zi=Bu(ii),hu=Bu(Vo,!0);function Pm(n,r){var o=!0;return zi(n,function(f,x,T){return o=!!r(f,x,T),o}),o}function Ma(n,r,o){for(var f=-1,x=n.length;++f<x;){var T=n[f],P=r(T);if(P!=null&&(N===t?P===P&&!Tn(P):o(P,N)))var N=P,G=T}return G}function Um(n,r,o,f){var x=n.length;for(o=et(o),o<0&&(o=-o>x?0:x+o),f=f===t||f>x?x:et(f),f<0&&(f+=x),f=o>f?0:Lf(f);o<f;)n[o++]=r;return n}function du(n,r){var o=[];return zi(n,function(f,x,T){r(f,x,T)&&o.push(f)}),o}function Qt(n,r,o,f,x){var T=-1,P=n.length;for(o||(o=Mg),x||(x=[]);++T<P;){var N=n[T];r>0&&o(N)?r>1?Qt(N,r-1,o,f,x):Fi(x,N):f||(x[x.length]=N)}return x}var Wo=zu(),pu=zu(!0);function ii(n,r){return n&&Wo(n,r,Kt)}function Vo(n,r){return n&&pu(n,r,Kt)}function Sa(n,r){return Ni(r,function(o){return _i(n[o])})}function sr(n,r){r=Hi(r,n);for(var o=0,f=r.length;n!=null&&o<f;)n=n[si(r[o++])];return o&&o==f?n:t}function mu(n,r,o){var f=r(n);return Ke(n)?f:Fi(f,o(n))}function ln(n){return n==null?n===t?A:Ye:tr&&tr in Et(n)?pg(n):wg(n)}function Xo(n,r){return n>r}function Im(n,r){return n!=null&&Mt.call(n,r)}function Dm(n,r){return n!=null&&r in Et(n)}function Nm(n,r,o){return n>=rn(r,o)&&n<Xt(r,o)}function qo(n,r,o){for(var f=o?Ro:na,x=n[0].length,T=n.length,P=T,N=X(T),G=1/0,ae=[];P--;){var oe=n[P];P&&r&&(oe=Pt(oe,En(r))),G=rn(oe.length,G),N[P]=!o&&(r||x>=120&&oe.length>=120)?new ir(P&&oe):t}oe=n[0];var ue=-1,Ee=N[0];e:for(;++ue<x&&ae.length<G;){var Pe=oe[ue],He=r?r(Pe):Pe;if(Pe=o||Pe!==0?Pe:0,!(Ee?ys(Ee,He):f(ae,He,o))){for(P=T;--P;){var nt=N[P];if(!(nt?ys(nt,He):f(n[P],He,o)))continue e}Ee&&Ee.push(He),ae.push(Pe)}}return ae}function Fm(n,r,o,f){return ii(n,function(x,T,P){r(f,o(x),T,P)}),f}function Ps(n,r,o){r=Hi(r,n),n=nf(n,r);var f=n==null?n:n[si(Hn(r))];return f==null?t:Sn(f,n,o)}function gu(n){return Ft(n)&&ln(n)==ye}function Om(n){return Ft(n)&&ln(n)==pe}function Bm(n){return Ft(n)&&ln(n)==ht}function Us(n,r,o,f,x){return n===r?!0:n==null||r==null||!Ft(n)&&!Ft(r)?n!==n&&r!==r:zm(n,r,o,f,Us,x)}function zm(n,r,o,f,x,T){var P=Ke(n),N=Ke(r),G=P?De:sn(n),ae=N?De:sn(r);G=G==ye?mt:G,ae=ae==ye?mt:ae;var oe=G==mt,ue=ae==mt,Ee=G==ae;if(Ee&&Wi(n)){if(!Wi(r))return!1;P=!0,oe=!1}if(Ee&&!oe)return T||(T=new Yn),P||kr(n)?Ku(n,r,o,f,x,T):hg(n,r,G,o,f,x,T);if(!(o&y)){var Pe=oe&&Mt.call(n,"__wrapped__"),He=ue&&Mt.call(r,"__wrapped__");if(Pe||He){var nt=Pe?n.value():n,ke=He?r.value():r;return T||(T=new Yn),x(nt,ke,o,f,T)}}return Ee?(T||(T=new Yn),dg(n,r,o,f,x,T)):!1}function Gm(n){return Ft(n)&&sn(n)==Ue}function Yo(n,r,o,f){var x=o.length,T=x,P=!f;if(n==null)return!T;for(n=Et(n);x--;){var N=o[x];if(P&&N[2]?N[1]!==n[N[0]]:!(N[0]in n))return!1}for(;++x<T;){N=o[x];var G=N[0],ae=n[G],oe=N[1];if(P&&N[2]){if(ae===t&&!(G in n))return!1}else{var ue=new Yn;if(f)var Ee=f(ae,oe,G,n,r,ue);if(!(Ee===t?Us(oe,ae,y|b,f,ue):Ee))return!1}}return!0}function _u(n){if(!Dt(n)||Eg(n))return!1;var r=_i(n)?Gp:ne;return r.test(or(n))}function Hm(n){return Ft(n)&&ln(n)==gt}function km(n){return Ft(n)&&sn(n)==xt}function Wm(n){return Ft(n)&&Ba(n.length)&&!!Rt[ln(n)]}function vu(n){return typeof n=="function"?n:n==null?_n:typeof n=="object"?Ke(n)?Su(n[0],n[1]):Mu(n):Hf(n)}function jo(n){if(!Ns(n))return qp(n);var r=[];for(var o in Et(n))Mt.call(n,o)&&o!="constructor"&&r.push(o);return r}function Vm(n){if(!Dt(n))return Ag(n);var r=Ns(n),o=[];for(var f in n)f=="constructor"&&(r||!Mt.call(n,f))||o.push(f);return o}function Ko(n,r){return n<r}function xu(n,r){var o=-1,f=mn(n)?X(n.length):[];return zi(n,function(x,T,P){f[++o]=r(x,T,P)}),f}function Mu(n){var r=ul(n);return r.length==1&&r[0][2]?ef(r[0][0],r[0][1]):function(o){return o===n||Yo(o,n,r)}}function Su(n,r){return hl(n)&&Qu(r)?ef(si(n),r):function(o){var f=El(o,n);return f===t&&f===r?yl(o,n):Us(r,f,y|b)}}function Ea(n,r,o,f,x){n!==r&&Wo(r,function(T,P){if(x||(x=new Yn),Dt(T))Xm(n,r,P,o,Ea,f,x);else{var N=f?f(pl(n,P),T,P+"",n,r,x):t;N===t&&(N=T),Ho(n,P,N)}},gn)}function Xm(n,r,o,f,x,T,P){var N=pl(n,o),G=pl(r,o),ae=P.get(G);if(ae){Ho(n,o,ae);return}var oe=T?T(N,G,o+"",n,r,P):t,ue=oe===t;if(ue){var Ee=Ke(G),Pe=!Ee&&Wi(G),He=!Ee&&!Pe&&kr(G);oe=G,Ee||Pe||He?Ke(N)?oe=N:Ot(N)?oe=pn(N):Pe?(ue=!1,oe=Iu(G,!0)):He?(ue=!1,oe=Du(G,!0)):oe=[]:Os(G)||lr(G)?(oe=N,lr(N)?oe=Pf(N):(!Dt(N)||_i(N))&&(oe=Ju(G))):ue=!1}ue&&(P.set(G,oe),x(oe,G,f,T,P),P.delete(G)),Ho(n,o,oe)}function Eu(n,r){var o=n.length;if(o)return r+=r<0?o:0,gi(r,o)?n[r]:t}function yu(n,r,o){r.length?r=Pt(r,function(T){return Ke(T)?function(P){return sr(P,T.length===1?T[0]:T)}:T}):r=[_n];var f=-1;r=Pt(r,En(Ge()));var x=xu(n,function(T,P,N){var G=Pt(r,function(ae){return ae(T)});return{criteria:G,index:++f,value:T}});return vp(x,function(T,P){return rg(T,P,o)})}function qm(n,r){return Tu(n,r,function(o,f){return yl(n,f)})}function Tu(n,r,o){for(var f=-1,x=r.length,T={};++f<x;){var P=r[f],N=sr(n,P);o(N,P)&&Is(T,Hi(P,n),N)}return T}function Ym(n){return function(r){return sr(r,n)}}function $o(n,r,o,f){var x=f?_p:Pr,T=-1,P=r.length,N=n;for(n===r&&(r=pn(r)),o&&(N=Pt(n,En(o)));++T<P;)for(var G=0,ae=r[T],oe=o?o(ae):ae;(G=x(N,oe,G,f))>-1;)N!==n&&ha.call(N,G,1),ha.call(n,G,1);return n}function bu(n,r){for(var o=n?r.length:0,f=o-1;o--;){var x=r[o];if(o==f||x!==T){var T=x;gi(x)?ha.call(n,x,1):el(n,x)}}return n}function Zo(n,r){return n+ma(su()*(r-n+1))}function jm(n,r,o,f){for(var x=-1,T=Xt(pa((r-n)/(o||1)),0),P=X(T);T--;)P[f?T:++x]=n,n+=o;return P}function Jo(n,r){var o="";if(!n||r<1||r>Q)return o;do r%2&&(o+=n),r=ma(r/2),r&&(n+=n);while(r);return o}function at(n,r){return ml(tf(n,r,_n),n+"")}function Km(n){return lu(Wr(n))}function $m(n,r){var o=Wr(n);return Ua(o,rr(r,0,o.length))}function Is(n,r,o,f){if(!Dt(n))return n;r=Hi(r,n);for(var x=-1,T=r.length,P=T-1,N=n;N!=null&&++x<T;){var G=si(r[x]),ae=o;if(G==="__proto__"||G==="constructor"||G==="prototype")return n;if(x!=P){var oe=N[G];ae=f?f(oe,G,N):t,ae===t&&(ae=Dt(oe)?oe:gi(r[x+1])?[]:{})}Cs(N,G,ae),N=N[G]}return n}var Au=ga?function(n,r){return ga.set(n,r),n}:_n,Zm=da?function(n,r){return da(n,"toString",{configurable:!0,enumerable:!1,value:bl(r),writable:!0})}:_n;function Jm(n){return Ua(Wr(n))}function Gn(n,r,o){var f=-1,x=n.length;r<0&&(r=-r>x?0:x+r),o=o>x?x:o,o<0&&(o+=x),x=r>o?0:o-r>>>0,r>>>=0;for(var T=X(x);++f<x;)T[f]=n[f+r];return T}function Qm(n,r){var o;return zi(n,function(f,x,T){return o=r(f,x,T),!o}),!!o}function ya(n,r,o){var f=0,x=n==null?f:n.length;if(typeof r=="number"&&r===r&&x<=be){for(;f<x;){var T=f+x>>>1,P=n[T];P!==null&&!Tn(P)&&(o?P<=r:P<r)?f=T+1:x=T}return x}return Qo(n,r,_n,o)}function Qo(n,r,o,f){var x=0,T=n==null?0:n.length;if(T===0)return 0;r=o(r);for(var P=r!==r,N=r===null,G=Tn(r),ae=r===t;x<T;){var oe=ma((x+T)/2),ue=o(n[oe]),Ee=ue!==t,Pe=ue===null,He=ue===ue,nt=Tn(ue);if(P)var ke=f||He;else ae?ke=He&&(f||Ee):N?ke=He&&Ee&&(f||!Pe):G?ke=He&&Ee&&!Pe&&(f||!nt):Pe||nt?ke=!1:ke=f?ue<=r:ue<r;ke?x=oe+1:T=oe}return rn(T,ce)}function wu(n,r){for(var o=-1,f=n.length,x=0,T=[];++o<f;){var P=n[o],N=r?r(P):P;if(!o||!jn(N,G)){var G=N;T[x++]=P===0?0:P}}return T}function Ru(n){return typeof n=="number"?n:Tn(n)?he:+n}function yn(n){if(typeof n=="string")return n;if(Ke(n))return Pt(n,yn)+"";if(Tn(n))return au?au.call(n):"";var r=n+"";return r=="0"&&1/n==-1/0?"-0":r}function Gi(n,r,o){var f=-1,x=na,T=n.length,P=!0,N=[],G=N;if(o)P=!1,x=Ro;else if(T>=a){var ae=r?null:ug(n);if(ae)return ra(ae);P=!1,x=ys,G=new ir}else G=r?[]:N;e:for(;++f<T;){var oe=n[f],ue=r?r(oe):oe;if(oe=o||oe!==0?oe:0,P&&ue===ue){for(var Ee=G.length;Ee--;)if(G[Ee]===ue)continue e;r&&G.push(ue),N.push(oe)}else x(G,ue,o)||(G!==N&&G.push(ue),N.push(oe))}return N}function el(n,r){return r=Hi(r,n),n=nf(n,r),n==null||delete n[si(Hn(r))]}function Cu(n,r,o,f){return Is(n,r,o(sr(n,r)),f)}function Ta(n,r,o,f){for(var x=n.length,T=f?x:-1;(f?T--:++T<x)&&r(n[T],T,n););return o?Gn(n,f?0:T,f?T+1:x):Gn(n,f?T+1:0,f?x:T)}function Lu(n,r){var o=n;return o instanceof ft&&(o=o.value()),Co(r,function(f,x){return x.func.apply(x.thisArg,Fi([f],x.args))},o)}function tl(n,r,o){var f=n.length;if(f<2)return f?Gi(n[0]):[];for(var x=-1,T=X(f);++x<f;)for(var P=n[x],N=-1;++N<f;)N!=x&&(T[x]=Ls(T[x]||P,n[N],r,o));return Gi(Qt(T,1),r,o)}function Pu(n,r,o){for(var f=-1,x=n.length,T=r.length,P={};++f<x;){var N=f<T?r[f]:t;o(P,n[f],N)}return P}function nl(n){return Ot(n)?n:[]}function il(n){return typeof n=="function"?n:_n}function Hi(n,r){return Ke(n)?n:hl(n,r)?[n]:of(vt(n))}var eg=at;function ki(n,r,o){var f=n.length;return o=o===t?f:o,!r&&o>=f?n:Gn(n,r,o)}var Uu=Hp||function(n){return Jt.clearTimeout(n)};function Iu(n,r){if(r)return n.slice();var o=n.length,f=eu?eu(o):new n.constructor(o);return n.copy(f),f}function rl(n){var r=new n.constructor(n.byteLength);return new ua(r).set(new ua(n)),r}function tg(n,r){var o=r?rl(n.buffer):n.buffer;return new n.constructor(o,n.byteOffset,n.byteLength)}function ng(n){var r=new n.constructor(n.source,V.exec(n));return r.lastIndex=n.lastIndex,r}function ig(n){return Rs?Et(Rs.call(n)):{}}function Du(n,r){var o=r?rl(n.buffer):n.buffer;return new n.constructor(o,n.byteOffset,n.length)}function Nu(n,r){if(n!==r){var o=n!==t,f=n===null,x=n===n,T=Tn(n),P=r!==t,N=r===null,G=r===r,ae=Tn(r);if(!N&&!ae&&!T&&n>r||T&&P&&G&&!N&&!ae||f&&P&&G||!o&&G||!x)return 1;if(!f&&!T&&!ae&&n<r||ae&&o&&x&&!f&&!T||N&&o&&x||!P&&x||!G)return-1}return 0}function rg(n,r,o){for(var f=-1,x=n.criteria,T=r.criteria,P=x.length,N=o.length;++f<P;){var G=Nu(x[f],T[f]);if(G){if(f>=N)return G;var ae=o[f];return G*(ae=="desc"?-1:1)}}return n.index-r.index}function Fu(n,r,o,f){for(var x=-1,T=n.length,P=o.length,N=-1,G=r.length,ae=Xt(T-P,0),oe=X(G+ae),ue=!f;++N<G;)oe[N]=r[N];for(;++x<P;)(ue||x<T)&&(oe[o[x]]=n[x]);for(;ae--;)oe[N++]=n[x++];return oe}function Ou(n,r,o,f){for(var x=-1,T=n.length,P=-1,N=o.length,G=-1,ae=r.length,oe=Xt(T-N,0),ue=X(oe+ae),Ee=!f;++x<oe;)ue[x]=n[x];for(var Pe=x;++G<ae;)ue[Pe+G]=r[G];for(;++P<N;)(Ee||x<T)&&(ue[Pe+o[P]]=n[x++]);return ue}function pn(n,r){var o=-1,f=n.length;for(r||(r=X(f));++o<f;)r[o]=n[o];return r}function ri(n,r,o,f){var x=!o;o||(o={});for(var T=-1,P=r.length;++T<P;){var N=r[T],G=f?f(o[N],n[N],N,o,n):t;G===t&&(G=n[N]),x?di(o,N,G):Cs(o,N,G)}return o}function sg(n,r){return ri(n,fl(n),r)}function ag(n,r){return ri(n,$u(n),r)}function ba(n,r){return function(o,f){var x=Ke(o)?fp:Rm,T=r?r():{};return x(o,n,Ge(f,2),T)}}function zr(n){return at(function(r,o){var f=-1,x=o.length,T=x>1?o[x-1]:t,P=x>2?o[2]:t;for(T=n.length>3&&typeof T=="function"?(x--,T):t,P&&cn(o[0],o[1],P)&&(T=x<3?t:T,x=1),r=Et(r);++f<x;){var N=o[f];N&&n(r,N,f,T)}return r})}function Bu(n,r){return function(o,f){if(o==null)return o;if(!mn(o))return n(o,f);for(var x=o.length,T=r?x:-1,P=Et(o);(r?T--:++T<x)&&f(P[T],T,P)!==!1;);return o}}function zu(n){return function(r,o,f){for(var x=-1,T=Et(r),P=f(r),N=P.length;N--;){var G=P[n?N:++x];if(o(T[G],G,T)===!1)break}return r}}function og(n,r,o){var f=r&v,x=Ds(n);function T(){var P=this&&this!==Jt&&this instanceof T?x:n;return P.apply(f?o:this,arguments)}return T}function Gu(n){return function(r){r=vt(r);var o=Ur(r)?qn(r):t,f=o?o[0]:r.charAt(0),x=o?ki(o,1).join(""):r.slice(1);return f[n]()+x}}function Gr(n){return function(r){return Co(zf(Bf(r).replace(Zd,"")),n,"")}}function Ds(n){return function(){var r=arguments;switch(r.length){case 0:return new n;case 1:return new n(r[0]);case 2:return new n(r[0],r[1]);case 3:return new n(r[0],r[1],r[2]);case 4:return new n(r[0],r[1],r[2],r[3]);case 5:return new n(r[0],r[1],r[2],r[3],r[4]);case 6:return new n(r[0],r[1],r[2],r[3],r[4],r[5]);case 7:return new n(r[0],r[1],r[2],r[3],r[4],r[5],r[6])}var o=Br(n.prototype),f=n.apply(o,r);return Dt(f)?f:o}}function lg(n,r,o){var f=Ds(n);function x(){for(var T=arguments.length,P=X(T),N=T,G=Hr(x);N--;)P[N]=arguments[N];var ae=T<3&&P[0]!==G&&P[T-1]!==G?[]:Oi(P,G);if(T-=ae.length,T<o)return Xu(n,r,Aa,x.placeholder,t,P,ae,t,t,o-T);var oe=this&&this!==Jt&&this instanceof x?f:n;return Sn(oe,this,P)}return x}function Hu(n){return function(r,o,f){var x=Et(r);if(!mn(r)){var T=Ge(o,3);r=Kt(r),o=function(N){return T(x[N],N,x)}}var P=n(r,o,f);return P>-1?x[T?r[P]:P]:t}}function ku(n){return mi(function(r){var o=r.length,f=o,x=Bn.prototype.thru;for(n&&r.reverse();f--;){var T=r[f];if(typeof T!="function")throw new On(u);if(x&&!P&&La(T)=="wrapper")var P=new Bn([],!0)}for(f=P?f:o;++f<o;){T=r[f];var N=La(T),G=N=="wrapper"?cl(T):t;G&&dl(G[0])&&G[1]==(F|E|D|K)&&!G[4].length&&G[9]==1?P=P[La(G[0])].apply(P,G[3]):P=T.length==1&&dl(T)?P[N]():P.thru(T)}return function(){var ae=arguments,oe=ae[0];if(P&&ae.length==1&&Ke(oe))return P.plant(oe).value();for(var ue=0,Ee=o?r[ue].apply(this,ae):oe;++ue<o;)Ee=r[ue].call(this,Ee);return Ee}})}function Aa(n,r,o,f,x,T,P,N,G,ae){var oe=r&F,ue=r&v,Ee=r&m,Pe=r&(E|I),He=r&w,nt=Ee?t:Ds(n);function ke(){for(var ct=arguments.length,dt=X(ct),bn=ct;bn--;)dt[bn]=arguments[bn];if(Pe)var un=Hr(ke),An=Mp(dt,un);if(f&&(dt=Fu(dt,f,x,Pe)),T&&(dt=Ou(dt,T,P,Pe)),ct-=An,Pe&&ct<ae){var Bt=Oi(dt,un);return Xu(n,r,Aa,ke.placeholder,o,dt,Bt,N,G,ae-ct)}var Kn=ue?o:this,xi=Ee?Kn[n]:n;return ct=dt.length,N?dt=Rg(dt,N):He&&ct>1&&dt.reverse(),oe&&G<ct&&(dt.length=G),this&&this!==Jt&&this instanceof ke&&(xi=nt||Ds(xi)),xi.apply(Kn,dt)}return ke}function Wu(n,r){return function(o,f){return Fm(o,n,r(f),{})}}function wa(n,r){return function(o,f){var x;if(o===t&&f===t)return r;if(o!==t&&(x=o),f!==t){if(x===t)return f;typeof o=="string"||typeof f=="string"?(o=yn(o),f=yn(f)):(o=Ru(o),f=Ru(f)),x=n(o,f)}return x}}function sl(n){return mi(function(r){return r=Pt(r,En(Ge())),at(function(o){var f=this;return n(r,function(x){return Sn(x,f,o)})})})}function Ra(n,r){r=r===t?" ":yn(r);var o=r.length;if(o<2)return o?Jo(r,n):r;var f=Jo(r,pa(n/Ir(r)));return Ur(r)?ki(qn(f),0,n).join(""):f.slice(0,n)}function cg(n,r,o,f){var x=r&v,T=Ds(n);function P(){for(var N=-1,G=arguments.length,ae=-1,oe=f.length,ue=X(oe+G),Ee=this&&this!==Jt&&this instanceof P?T:n;++ae<oe;)ue[ae]=f[ae];for(;G--;)ue[ae++]=arguments[++N];return Sn(Ee,x?o:this,ue)}return P}function Vu(n){return function(r,o,f){return f&&typeof f!="number"&&cn(r,o,f)&&(o=f=t),r=vi(r),o===t?(o=r,r=0):o=vi(o),f=f===t?r<o?1:-1:vi(f),jm(r,o,f,n)}}function Ca(n){return function(r,o){return typeof r=="string"&&typeof o=="string"||(r=kn(r),o=kn(o)),n(r,o)}}function Xu(n,r,o,f,x,T,P,N,G,ae){var oe=r&E,ue=oe?P:t,Ee=oe?t:P,Pe=oe?T:t,He=oe?t:T;r|=oe?D:B,r&=~(oe?B:D),r&L||(r&=-4);var nt=[n,r,x,Pe,ue,He,Ee,N,G,ae],ke=o.apply(t,nt);return dl(n)&&rf(ke,nt),ke.placeholder=f,sf(ke,n,r)}function al(n){var r=Vt[n];return function(o,f){if(o=kn(o),f=f==null?0:rn(et(f),292),f&&ru(o)){var x=(vt(o)+"e").split("e"),T=r(x[0]+"e"+(+x[1]+f));return x=(vt(T)+"e").split("e"),+(x[0]+"e"+(+x[1]-f))}return r(o)}}var ug=Fr&&1/ra(new Fr([,-0]))[1]==ie?function(n){return new Fr(n)}:Rl;function qu(n){return function(r){var o=sn(r);return o==Ue?Fo(r):o==xt?wp(r):xp(r,n(r))}}function pi(n,r,o,f,x,T,P,N){var G=r&m;if(!G&&typeof n!="function")throw new On(u);var ae=f?f.length:0;if(ae||(r&=-97,f=x=t),P=P===t?P:Xt(et(P),0),N=N===t?N:et(N),ae-=x?x.length:0,r&B){var oe=f,ue=x;f=x=t}var Ee=G?t:cl(n),Pe=[n,r,o,f,x,oe,ue,T,P,N];if(Ee&&bg(Pe,Ee),n=Pe[0],r=Pe[1],o=Pe[2],f=Pe[3],x=Pe[4],N=Pe[9]=Pe[9]===t?G?0:n.length:Xt(Pe[9]-ae,0),!N&&r&(E|I)&&(r&=-25),!r||r==v)var He=og(n,r,o);else r==E||r==I?He=lg(n,r,N):(r==D||r==(v|D))&&!x.length?He=cg(n,r,o,f):He=Aa.apply(t,Pe);var nt=Ee?Au:rf;return sf(nt(He,Pe),n,r)}function Yu(n,r,o,f){return n===t||jn(n,Nr[o])&&!Mt.call(f,o)?r:n}function ju(n,r,o,f,x,T){return Dt(n)&&Dt(r)&&(T.set(r,n),Ea(n,r,t,ju,T),T.delete(r)),n}function fg(n){return Os(n)?t:n}function Ku(n,r,o,f,x,T){var P=o&y,N=n.length,G=r.length;if(N!=G&&!(P&&G>N))return!1;var ae=T.get(n),oe=T.get(r);if(ae&&oe)return ae==r&&oe==n;var ue=-1,Ee=!0,Pe=o&b?new ir:t;for(T.set(n,r),T.set(r,n);++ue<N;){var He=n[ue],nt=r[ue];if(f)var ke=P?f(nt,He,ue,r,n,T):f(He,nt,ue,n,r,T);if(ke!==t){if(ke)continue;Ee=!1;break}if(Pe){if(!Lo(r,function(ct,dt){if(!ys(Pe,dt)&&(He===ct||x(He,ct,o,f,T)))return Pe.push(dt)})){Ee=!1;break}}else if(!(He===nt||x(He,nt,o,f,T))){Ee=!1;break}}return T.delete(n),T.delete(r),Ee}function hg(n,r,o,f,x,T,P){switch(o){case ve:if(n.byteLength!=r.byteLength||n.byteOffset!=r.byteOffset)return!1;n=n.buffer,r=r.buffer;case pe:return!(n.byteLength!=r.byteLength||!T(new ua(n),new ua(r)));case Oe:case ht:case qe:return jn(+n,+r);case Je:return n.name==r.name&&n.message==r.message;case gt:case Nt:return n==r+"";case Ue:var N=Fo;case xt:var G=f&y;if(N||(N=ra),n.size!=r.size&&!G)return!1;var ae=P.get(n);if(ae)return ae==r;f|=b,P.set(n,r);var oe=Ku(N(n),N(r),f,x,T,P);return P.delete(n),oe;case C:if(Rs)return Rs.call(n)==Rs.call(r)}return!1}function dg(n,r,o,f,x,T){var P=o&y,N=ol(n),G=N.length,ae=ol(r),oe=ae.length;if(G!=oe&&!P)return!1;for(var ue=G;ue--;){var Ee=N[ue];if(!(P?Ee in r:Mt.call(r,Ee)))return!1}var Pe=T.get(n),He=T.get(r);if(Pe&&He)return Pe==r&&He==n;var nt=!0;T.set(n,r),T.set(r,n);for(var ke=P;++ue<G;){Ee=N[ue];var ct=n[Ee],dt=r[Ee];if(f)var bn=P?f(dt,ct,Ee,r,n,T):f(ct,dt,Ee,n,r,T);if(!(bn===t?ct===dt||x(ct,dt,o,f,T):bn)){nt=!1;break}ke||(ke=Ee=="constructor")}if(nt&&!ke){var un=n.constructor,An=r.constructor;un!=An&&"constructor"in n&&"constructor"in r&&!(typeof un=="function"&&un instanceof un&&typeof An=="function"&&An instanceof An)&&(nt=!1)}return T.delete(n),T.delete(r),nt}function mi(n){return ml(tf(n,t,ff),n+"")}function ol(n){return mu(n,Kt,fl)}function ll(n){return mu(n,gn,$u)}var cl=ga?function(n){return ga.get(n)}:Rl;function La(n){for(var r=n.name+"",o=Or[r],f=Mt.call(Or,r)?o.length:0;f--;){var x=o[f],T=x.func;if(T==null||T==n)return x.name}return r}function Hr(n){var r=Mt.call(S,"placeholder")?S:n;return r.placeholder}function Ge(){var n=S.iteratee||Al;return n=n===Al?vu:n,arguments.length?n(arguments[0],arguments[1]):n}function Pa(n,r){var o=n.__data__;return Sg(r)?o[typeof r=="string"?"string":"hash"]:o.map}function ul(n){for(var r=Kt(n),o=r.length;o--;){var f=r[o],x=n[f];r[o]=[f,x,Qu(x)]}return r}function ar(n,r){var o=Tp(n,r);return _u(o)?o:t}function pg(n){var r=Mt.call(n,tr),o=n[tr];try{n[tr]=t;var f=!0}catch{}var x=la.call(n);return f&&(r?n[tr]=o:delete n[tr]),x}var fl=Bo?function(n){return n==null?[]:(n=Et(n),Ni(Bo(n),function(r){return nu.call(n,r)}))}:Cl,$u=Bo?function(n){for(var r=[];n;)Fi(r,fl(n)),n=fa(n);return r}:Cl,sn=ln;(zo&&sn(new zo(new ArrayBuffer(1)))!=ve||bs&&sn(new bs)!=Ue||Go&&sn(Go.resolve())!=ot||Fr&&sn(new Fr)!=xt||As&&sn(new As)!=Z)&&(sn=function(n){var r=ln(n),o=r==mt?n.constructor:t,f=o?or(o):"";if(f)switch(f){case $p:return ve;case Zp:return Ue;case Jp:return ot;case Qp:return xt;case em:return Z}return r});function mg(n,r,o){for(var f=-1,x=o.length;++f<x;){var T=o[f],P=T.size;switch(T.type){case"drop":n+=P;break;case"dropRight":r-=P;break;case"take":r=rn(r,n+P);break;case"takeRight":n=Xt(n,r-P);break}}return{start:n,end:r}}function gg(n){var r=n.match(Ar);return r?r[1].split(ta):[]}function Zu(n,r,o){r=Hi(r,n);for(var f=-1,x=r.length,T=!1;++f<x;){var P=si(r[f]);if(!(T=n!=null&&o(n,P)))break;n=n[P]}return T||++f!=x?T:(x=n==null?0:n.length,!!x&&Ba(x)&&gi(P,x)&&(Ke(n)||lr(n)))}function _g(n){var r=n.length,o=new n.constructor(r);return r&&typeof n[0]=="string"&&Mt.call(n,"index")&&(o.index=n.index,o.input=n.input),o}function Ju(n){return typeof n.constructor=="function"&&!Ns(n)?Br(fa(n)):{}}function vg(n,r,o){var f=n.constructor;switch(r){case pe:return rl(n);case Oe:case ht:return new f(+n);case ve:return tg(n,o);case Ie:case Me:case re:case Ne:case Fe:case Be:case Ce:case Le:case Qe:return Du(n,o);case Ue:return new f;case qe:case Nt:return new f(n);case gt:return ng(n);case xt:return new f;case C:return ig(n)}}function xg(n,r){var o=r.length;if(!o)return n;var f=o-1;return r[f]=(o>1?"& ":"")+r[f],r=r.join(o>2?", ":" "),n.replace(ea,`{
/* [wrapped with `+r+`] */
`)}function Mg(n){return Ke(n)||lr(n)||!!(iu&&n&&n[iu])}function gi(n,r){var o=typeof n;return r=r??Q,!!r&&(o=="number"||o!="symbol"&&ze.test(n))&&n>-1&&n%1==0&&n<r}function cn(n,r,o){if(!Dt(o))return!1;var f=typeof r;return(f=="number"?mn(o)&&gi(r,o.length):f=="string"&&r in o)?jn(o[r],n):!1}function hl(n,r){if(Ke(n))return!1;var o=typeof n;return o=="number"||o=="symbol"||o=="boolean"||n==null||Tn(n)?!0:In.test(n)||!Ct.test(n)||r!=null&&n in Et(r)}function Sg(n){var r=typeof n;return r=="string"||r=="number"||r=="symbol"||r=="boolean"?n!=="__proto__":n===null}function dl(n){var r=La(n),o=S[r];if(typeof o!="function"||!(r in ft.prototype))return!1;if(n===o)return!0;var f=cl(o);return!!f&&n===f[0]}function Eg(n){return!!Qc&&Qc in n}var yg=aa?_i:Ll;function Ns(n){var r=n&&n.constructor,o=typeof r=="function"&&r.prototype||Nr;return n===o}function Qu(n){return n===n&&!Dt(n)}function ef(n,r){return function(o){return o==null?!1:o[n]===r&&(r!==t||n in Et(o))}}function Tg(n){var r=Fa(n,function(f){return o.size===h&&o.clear(),f}),o=r.cache;return r}function bg(n,r){var o=n[1],f=r[1],x=o|f,T=x<(v|m|F),P=f==F&&o==E||f==F&&o==K&&n[7].length<=r[8]||f==(F|K)&&r[7].length<=r[8]&&o==E;if(!(T||P))return n;f&v&&(n[2]=r[2],x|=o&v?0:L);var N=r[3];if(N){var G=n[3];n[3]=G?Fu(G,N,r[4]):N,n[4]=G?Oi(n[3],p):r[4]}return N=r[5],N&&(G=n[5],n[5]=G?Ou(G,N,r[6]):N,n[6]=G?Oi(n[5],p):r[6]),N=r[7],N&&(n[7]=N),f&F&&(n[8]=n[8]==null?r[8]:rn(n[8],r[8])),n[9]==null&&(n[9]=r[9]),n[0]=r[0],n[1]=x,n}function Ag(n){var r=[];if(n!=null)for(var o in Et(n))r.push(o);return r}function wg(n){return la.call(n)}function tf(n,r,o){return r=Xt(r===t?n.length-1:r,0),function(){for(var f=arguments,x=-1,T=Xt(f.length-r,0),P=X(T);++x<T;)P[x]=f[r+x];x=-1;for(var N=X(r+1);++x<r;)N[x]=f[x];return N[r]=o(P),Sn(n,this,N)}}function nf(n,r){return r.length<2?n:sr(n,Gn(r,0,-1))}function Rg(n,r){for(var o=n.length,f=rn(r.length,o),x=pn(n);f--;){var T=r[f];n[f]=gi(T,o)?x[T]:t}return n}function pl(n,r){if(!(r==="constructor"&&typeof n[r]=="function")&&r!="__proto__")return n[r]}var rf=af(Au),Fs=Wp||function(n,r){return Jt.setTimeout(n,r)},ml=af(Zm);function sf(n,r,o){var f=r+"";return ml(n,xg(f,Cg(gg(f),o)))}function af(n){var r=0,o=0;return function(){var f=Yp(),x=q-(f-o);if(o=f,x>0){if(++r>=me)return arguments[0]}else r=0;return n.apply(t,arguments)}}function Ua(n,r){var o=-1,f=n.length,x=f-1;for(r=r===t?f:r;++o<r;){var T=Zo(o,x),P=n[T];n[T]=n[o],n[o]=P}return n.length=r,n}var of=Tg(function(n){var r=[];return n.charCodeAt(0)===46&&r.push(""),n.replace(Zt,function(o,f,x,T){r.push(x?T.replace(Mo,"$1"):f||o)}),r});function si(n){if(typeof n=="string"||Tn(n))return n;var r=n+"";return r=="0"&&1/n==-1/0?"-0":r}function or(n){if(n!=null){try{return oa.call(n)}catch{}try{return n+""}catch{}}return""}function Cg(n,r){return Fn(Ae,function(o){var f="_."+o[0];r&o[1]&&!na(n,f)&&n.push(f)}),n.sort()}function lf(n){if(n instanceof ft)return n.clone();var r=new Bn(n.__wrapped__,n.__chain__);return r.__actions__=pn(n.__actions__),r.__index__=n.__index__,r.__values__=n.__values__,r}function Lg(n,r,o){(o?cn(n,r,o):r===t)?r=1:r=Xt(et(r),0);var f=n==null?0:n.length;if(!f||r<1)return[];for(var x=0,T=0,P=X(pa(f/r));x<f;)P[T++]=Gn(n,x,x+=r);return P}function Pg(n){for(var r=-1,o=n==null?0:n.length,f=0,x=[];++r<o;){var T=n[r];T&&(x[f++]=T)}return x}function Ug(){var n=arguments.length;if(!n)return[];for(var r=X(n-1),o=arguments[0],f=n;f--;)r[f-1]=arguments[f];return Fi(Ke(o)?pn(o):[o],Qt(r,1))}var Ig=at(function(n,r){return Ot(n)?Ls(n,Qt(r,1,Ot,!0)):[]}),Dg=at(function(n,r){var o=Hn(r);return Ot(o)&&(o=t),Ot(n)?Ls(n,Qt(r,1,Ot,!0),Ge(o,2)):[]}),Ng=at(function(n,r){var o=Hn(r);return Ot(o)&&(o=t),Ot(n)?Ls(n,Qt(r,1,Ot,!0),t,o):[]});function Fg(n,r,o){var f=n==null?0:n.length;return f?(r=o||r===t?1:et(r),Gn(n,r<0?0:r,f)):[]}function Og(n,r,o){var f=n==null?0:n.length;return f?(r=o||r===t?1:et(r),r=f-r,Gn(n,0,r<0?0:r)):[]}function Bg(n,r){return n&&n.length?Ta(n,Ge(r,3),!0,!0):[]}function zg(n,r){return n&&n.length?Ta(n,Ge(r,3),!0):[]}function Gg(n,r,o,f){var x=n==null?0:n.length;return x?(o&&typeof o!="number"&&cn(n,r,o)&&(o=0,f=x),Um(n,r,o,f)):[]}function cf(n,r,o){var f=n==null?0:n.length;if(!f)return-1;var x=o==null?0:et(o);return x<0&&(x=Xt(f+x,0)),ia(n,Ge(r,3),x)}function uf(n,r,o){var f=n==null?0:n.length;if(!f)return-1;var x=f-1;return o!==t&&(x=et(o),x=o<0?Xt(f+x,0):rn(x,f-1)),ia(n,Ge(r,3),x,!0)}function ff(n){var r=n==null?0:n.length;return r?Qt(n,1):[]}function Hg(n){var r=n==null?0:n.length;return r?Qt(n,ie):[]}function kg(n,r){var o=n==null?0:n.length;return o?(r=r===t?1:et(r),Qt(n,r)):[]}function Wg(n){for(var r=-1,o=n==null?0:n.length,f={};++r<o;){var x=n[r];f[x[0]]=x[1]}return f}function hf(n){return n&&n.length?n[0]:t}function Vg(n,r,o){var f=n==null?0:n.length;if(!f)return-1;var x=o==null?0:et(o);return x<0&&(x=Xt(f+x,0)),Pr(n,r,x)}function Xg(n){var r=n==null?0:n.length;return r?Gn(n,0,-1):[]}var qg=at(function(n){var r=Pt(n,nl);return r.length&&r[0]===n[0]?qo(r):[]}),Yg=at(function(n){var r=Hn(n),o=Pt(n,nl);return r===Hn(o)?r=t:o.pop(),o.length&&o[0]===n[0]?qo(o,Ge(r,2)):[]}),jg=at(function(n){var r=Hn(n),o=Pt(n,nl);return r=typeof r=="function"?r:t,r&&o.pop(),o.length&&o[0]===n[0]?qo(o,t,r):[]});function Kg(n,r){return n==null?"":Xp.call(n,r)}function Hn(n){var r=n==null?0:n.length;return r?n[r-1]:t}function $g(n,r,o){var f=n==null?0:n.length;if(!f)return-1;var x=f;return o!==t&&(x=et(o),x=x<0?Xt(f+x,0):rn(x,f-1)),r===r?Cp(n,r,x):ia(n,Xc,x,!0)}function Zg(n,r){return n&&n.length?Eu(n,et(r)):t}var Jg=at(df);function df(n,r){return n&&n.length&&r&&r.length?$o(n,r):n}function Qg(n,r,o){return n&&n.length&&r&&r.length?$o(n,r,Ge(o,2)):n}function e_(n,r,o){return n&&n.length&&r&&r.length?$o(n,r,t,o):n}var t_=mi(function(n,r){var o=n==null?0:n.length,f=ko(n,r);return bu(n,Pt(r,function(x){return gi(x,o)?+x:x}).sort(Nu)),f});function n_(n,r){var o=[];if(!(n&&n.length))return o;var f=-1,x=[],T=n.length;for(r=Ge(r,3);++f<T;){var P=n[f];r(P,f,n)&&(o.push(P),x.push(f))}return bu(n,x),o}function gl(n){return n==null?n:Kp.call(n)}function i_(n,r,o){var f=n==null?0:n.length;return f?(o&&typeof o!="number"&&cn(n,r,o)?(r=0,o=f):(r=r==null?0:et(r),o=o===t?f:et(o)),Gn(n,r,o)):[]}function r_(n,r){return ya(n,r)}function s_(n,r,o){return Qo(n,r,Ge(o,2))}function a_(n,r){var o=n==null?0:n.length;if(o){var f=ya(n,r);if(f<o&&jn(n[f],r))return f}return-1}function o_(n,r){return ya(n,r,!0)}function l_(n,r,o){return Qo(n,r,Ge(o,2),!0)}function c_(n,r){var o=n==null?0:n.length;if(o){var f=ya(n,r,!0)-1;if(jn(n[f],r))return f}return-1}function u_(n){return n&&n.length?wu(n):[]}function f_(n,r){return n&&n.length?wu(n,Ge(r,2)):[]}function h_(n){var r=n==null?0:n.length;return r?Gn(n,1,r):[]}function d_(n,r,o){return n&&n.length?(r=o||r===t?1:et(r),Gn(n,0,r<0?0:r)):[]}function p_(n,r,o){var f=n==null?0:n.length;return f?(r=o||r===t?1:et(r),r=f-r,Gn(n,r<0?0:r,f)):[]}function m_(n,r){return n&&n.length?Ta(n,Ge(r,3),!1,!0):[]}function g_(n,r){return n&&n.length?Ta(n,Ge(r,3)):[]}var __=at(function(n){return Gi(Qt(n,1,Ot,!0))}),v_=at(function(n){var r=Hn(n);return Ot(r)&&(r=t),Gi(Qt(n,1,Ot,!0),Ge(r,2))}),x_=at(function(n){var r=Hn(n);return r=typeof r=="function"?r:t,Gi(Qt(n,1,Ot,!0),t,r)});function M_(n){return n&&n.length?Gi(n):[]}function S_(n,r){return n&&n.length?Gi(n,Ge(r,2)):[]}function E_(n,r){return r=typeof r=="function"?r:t,n&&n.length?Gi(n,t,r):[]}function _l(n){if(!(n&&n.length))return[];var r=0;return n=Ni(n,function(o){if(Ot(o))return r=Xt(o.length,r),!0}),Do(r,function(o){return Pt(n,Po(o))})}function pf(n,r){if(!(n&&n.length))return[];var o=_l(n);return r==null?o:Pt(o,function(f){return Sn(r,t,f)})}var y_=at(function(n,r){return Ot(n)?Ls(n,r):[]}),T_=at(function(n){return tl(Ni(n,Ot))}),b_=at(function(n){var r=Hn(n);return Ot(r)&&(r=t),tl(Ni(n,Ot),Ge(r,2))}),A_=at(function(n){var r=Hn(n);return r=typeof r=="function"?r:t,tl(Ni(n,Ot),t,r)}),w_=at(_l);function R_(n,r){return Pu(n||[],r||[],Cs)}function C_(n,r){return Pu(n||[],r||[],Is)}var L_=at(function(n){var r=n.length,o=r>1?n[r-1]:t;return o=typeof o=="function"?(n.pop(),o):t,pf(n,o)});function mf(n){var r=S(n);return r.__chain__=!0,r}function P_(n,r){return r(n),n}function Ia(n,r){return r(n)}var U_=mi(function(n){var r=n.length,o=r?n[0]:0,f=this.__wrapped__,x=function(T){return ko(T,n)};return r>1||this.__actions__.length||!(f instanceof ft)||!gi(o)?this.thru(x):(f=f.slice(o,+o+(r?1:0)),f.__actions__.push({func:Ia,args:[x],thisArg:t}),new Bn(f,this.__chain__).thru(function(T){return r&&!T.length&&T.push(t),T}))});function I_(){return mf(this)}function D_(){return new Bn(this.value(),this.__chain__)}function N_(){this.__values__===t&&(this.__values__=Cf(this.value()));var n=this.__index__>=this.__values__.length,r=n?t:this.__values__[this.__index__++];return{done:n,value:r}}function F_(){return this}function O_(n){for(var r,o=this;o instanceof va;){var f=lf(o);f.__index__=0,f.__values__=t,r?x.__wrapped__=f:r=f;var x=f;o=o.__wrapped__}return x.__wrapped__=n,r}function B_(){var n=this.__wrapped__;if(n instanceof ft){var r=n;return this.__actions__.length&&(r=new ft(this)),r=r.reverse(),r.__actions__.push({func:Ia,args:[gl],thisArg:t}),new Bn(r,this.__chain__)}return this.thru(gl)}function z_(){return Lu(this.__wrapped__,this.__actions__)}var G_=ba(function(n,r,o){Mt.call(n,o)?++n[o]:di(n,o,1)});function H_(n,r,o){var f=Ke(n)?Wc:Pm;return o&&cn(n,r,o)&&(r=t),f(n,Ge(r,3))}function k_(n,r){var o=Ke(n)?Ni:du;return o(n,Ge(r,3))}var W_=Hu(cf),V_=Hu(uf);function X_(n,r){return Qt(Da(n,r),1)}function q_(n,r){return Qt(Da(n,r),ie)}function Y_(n,r,o){return o=o===t?1:et(o),Qt(Da(n,r),o)}function gf(n,r){var o=Ke(n)?Fn:zi;return o(n,Ge(r,3))}function _f(n,r){var o=Ke(n)?hp:hu;return o(n,Ge(r,3))}var j_=ba(function(n,r,o){Mt.call(n,o)?n[o].push(r):di(n,o,[r])});function K_(n,r,o,f){n=mn(n)?n:Wr(n),o=o&&!f?et(o):0;var x=n.length;return o<0&&(o=Xt(x+o,0)),za(n)?o<=x&&n.indexOf(r,o)>-1:!!x&&Pr(n,r,o)>-1}var $_=at(function(n,r,o){var f=-1,x=typeof r=="function",T=mn(n)?X(n.length):[];return zi(n,function(P){T[++f]=x?Sn(r,P,o):Ps(P,r,o)}),T}),Z_=ba(function(n,r,o){di(n,o,r)});function Da(n,r){var o=Ke(n)?Pt:xu;return o(n,Ge(r,3))}function J_(n,r,o,f){return n==null?[]:(Ke(r)||(r=r==null?[]:[r]),o=f?t:o,Ke(o)||(o=o==null?[]:[o]),yu(n,r,o))}var Q_=ba(function(n,r,o){n[o?0:1].push(r)},function(){return[[],[]]});function ev(n,r,o){var f=Ke(n)?Co:Yc,x=arguments.length<3;return f(n,Ge(r,4),o,x,zi)}function tv(n,r,o){var f=Ke(n)?dp:Yc,x=arguments.length<3;return f(n,Ge(r,4),o,x,hu)}function nv(n,r){var o=Ke(n)?Ni:du;return o(n,Oa(Ge(r,3)))}function iv(n){var r=Ke(n)?lu:Km;return r(n)}function rv(n,r,o){(o?cn(n,r,o):r===t)?r=1:r=et(r);var f=Ke(n)?Am:$m;return f(n,r)}function sv(n){var r=Ke(n)?wm:Jm;return r(n)}function av(n){if(n==null)return 0;if(mn(n))return za(n)?Ir(n):n.length;var r=sn(n);return r==Ue||r==xt?n.size:jo(n).length}function ov(n,r,o){var f=Ke(n)?Lo:Qm;return o&&cn(n,r,o)&&(r=t),f(n,Ge(r,3))}var lv=at(function(n,r){if(n==null)return[];var o=r.length;return o>1&&cn(n,r[0],r[1])?r=[]:o>2&&cn(r[0],r[1],r[2])&&(r=[r[0]]),yu(n,Qt(r,1),[])}),Na=kp||function(){return Jt.Date.now()};function cv(n,r){if(typeof r!="function")throw new On(u);return n=et(n),function(){if(--n<1)return r.apply(this,arguments)}}function vf(n,r,o){return r=o?t:r,r=n&&r==null?n.length:r,pi(n,F,t,t,t,t,r)}function xf(n,r){var o;if(typeof r!="function")throw new On(u);return n=et(n),function(){return--n>0&&(o=r.apply(this,arguments)),n<=1&&(r=t),o}}var vl=at(function(n,r,o){var f=v;if(o.length){var x=Oi(o,Hr(vl));f|=D}return pi(n,f,r,o,x)}),Mf=at(function(n,r,o){var f=v|m;if(o.length){var x=Oi(o,Hr(Mf));f|=D}return pi(r,f,n,o,x)});function Sf(n,r,o){r=o?t:r;var f=pi(n,E,t,t,t,t,t,r);return f.placeholder=Sf.placeholder,f}function Ef(n,r,o){r=o?t:r;var f=pi(n,I,t,t,t,t,t,r);return f.placeholder=Ef.placeholder,f}function yf(n,r,o){var f,x,T,P,N,G,ae=0,oe=!1,ue=!1,Ee=!0;if(typeof n!="function")throw new On(u);r=kn(r)||0,Dt(o)&&(oe=!!o.leading,ue="maxWait"in o,T=ue?Xt(kn(o.maxWait)||0,r):T,Ee="trailing"in o?!!o.trailing:Ee);function Pe(Bt){var Kn=f,xi=x;return f=x=t,ae=Bt,P=n.apply(xi,Kn),P}function He(Bt){return ae=Bt,N=Fs(ct,r),oe?Pe(Bt):P}function nt(Bt){var Kn=Bt-G,xi=Bt-ae,kf=r-Kn;return ue?rn(kf,T-xi):kf}function ke(Bt){var Kn=Bt-G,xi=Bt-ae;return G===t||Kn>=r||Kn<0||ue&&xi>=T}function ct(){var Bt=Na();if(ke(Bt))return dt(Bt);N=Fs(ct,nt(Bt))}function dt(Bt){return N=t,Ee&&f?Pe(Bt):(f=x=t,P)}function bn(){N!==t&&Uu(N),ae=0,f=G=x=N=t}function un(){return N===t?P:dt(Na())}function An(){var Bt=Na(),Kn=ke(Bt);if(f=arguments,x=this,G=Bt,Kn){if(N===t)return He(G);if(ue)return Uu(N),N=Fs(ct,r),Pe(G)}return N===t&&(N=Fs(ct,r)),P}return An.cancel=bn,An.flush=un,An}var uv=at(function(n,r){return fu(n,1,r)}),fv=at(function(n,r,o){return fu(n,kn(r)||0,o)});function hv(n){return pi(n,w)}function Fa(n,r){if(typeof n!="function"||r!=null&&typeof r!="function")throw new On(u);var o=function(){var f=arguments,x=r?r.apply(this,f):f[0],T=o.cache;if(T.has(x))return T.get(x);var P=n.apply(this,f);return o.cache=T.set(x,P)||T,P};return o.cache=new(Fa.Cache||hi),o}Fa.Cache=hi;function Oa(n){if(typeof n!="function")throw new On(u);return function(){var r=arguments;switch(r.length){case 0:return!n.call(this);case 1:return!n.call(this,r[0]);case 2:return!n.call(this,r[0],r[1]);case 3:return!n.call(this,r[0],r[1],r[2])}return!n.apply(this,r)}}function dv(n){return xf(2,n)}var pv=eg(function(n,r){r=r.length==1&&Ke(r[0])?Pt(r[0],En(Ge())):Pt(Qt(r,1),En(Ge()));var o=r.length;return at(function(f){for(var x=-1,T=rn(f.length,o);++x<T;)f[x]=r[x].call(this,f[x]);return Sn(n,this,f)})}),xl=at(function(n,r){var o=Oi(r,Hr(xl));return pi(n,D,t,r,o)}),Tf=at(function(n,r){var o=Oi(r,Hr(Tf));return pi(n,B,t,r,o)}),mv=mi(function(n,r){return pi(n,K,t,t,t,r)});function gv(n,r){if(typeof n!="function")throw new On(u);return r=r===t?r:et(r),at(n,r)}function _v(n,r){if(typeof n!="function")throw new On(u);return r=r==null?0:Xt(et(r),0),at(function(o){var f=o[r],x=ki(o,0,r);return f&&Fi(x,f),Sn(n,this,x)})}function vv(n,r,o){var f=!0,x=!0;if(typeof n!="function")throw new On(u);return Dt(o)&&(f="leading"in o?!!o.leading:f,x="trailing"in o?!!o.trailing:x),yf(n,r,{leading:f,maxWait:r,trailing:x})}function xv(n){return vf(n,1)}function Mv(n,r){return xl(il(r),n)}function Sv(){if(!arguments.length)return[];var n=arguments[0];return Ke(n)?n:[n]}function Ev(n){return zn(n,M)}function yv(n,r){return r=typeof r=="function"?r:t,zn(n,M,r)}function Tv(n){return zn(n,g|M)}function bv(n,r){return r=typeof r=="function"?r:t,zn(n,g|M,r)}function Av(n,r){return r==null||uu(n,r,Kt(r))}function jn(n,r){return n===r||n!==n&&r!==r}var wv=Ca(Xo),Rv=Ca(function(n,r){return n>=r}),lr=gu(function(){return arguments}())?gu:function(n){return Ft(n)&&Mt.call(n,"callee")&&!nu.call(n,"callee")},Ke=X.isArray,Cv=Oc?En(Oc):Om;function mn(n){return n!=null&&Ba(n.length)&&!_i(n)}function Ot(n){return Ft(n)&&mn(n)}function Lv(n){return n===!0||n===!1||Ft(n)&&ln(n)==Oe}var Wi=Vp||Ll,Pv=Bc?En(Bc):Bm;function Uv(n){return Ft(n)&&n.nodeType===1&&!Os(n)}function Iv(n){if(n==null)return!0;if(mn(n)&&(Ke(n)||typeof n=="string"||typeof n.splice=="function"||Wi(n)||kr(n)||lr(n)))return!n.length;var r=sn(n);if(r==Ue||r==xt)return!n.size;if(Ns(n))return!jo(n).length;for(var o in n)if(Mt.call(n,o))return!1;return!0}function Dv(n,r){return Us(n,r)}function Nv(n,r,o){o=typeof o=="function"?o:t;var f=o?o(n,r):t;return f===t?Us(n,r,t,o):!!f}function Ml(n){if(!Ft(n))return!1;var r=ln(n);return r==Je||r==nn||typeof n.message=="string"&&typeof n.name=="string"&&!Os(n)}function Fv(n){return typeof n=="number"&&ru(n)}function _i(n){if(!Dt(n))return!1;var r=ln(n);return r==k||r==kt||r==$e||r==tt}function bf(n){return typeof n=="number"&&n==et(n)}function Ba(n){return typeof n=="number"&&n>-1&&n%1==0&&n<=Q}function Dt(n){var r=typeof n;return n!=null&&(r=="object"||r=="function")}function Ft(n){return n!=null&&typeof n=="object"}var Af=zc?En(zc):Gm;function Ov(n,r){return n===r||Yo(n,r,ul(r))}function Bv(n,r,o){return o=typeof o=="function"?o:t,Yo(n,r,ul(r),o)}function zv(n){return wf(n)&&n!=+n}function Gv(n){if(yg(n))throw new je(l);return _u(n)}function Hv(n){return n===null}function kv(n){return n==null}function wf(n){return typeof n=="number"||Ft(n)&&ln(n)==qe}function Os(n){if(!Ft(n)||ln(n)!=mt)return!1;var r=fa(n);if(r===null)return!0;var o=Mt.call(r,"constructor")&&r.constructor;return typeof o=="function"&&o instanceof o&&oa.call(o)==Bp}var Sl=Gc?En(Gc):Hm;function Wv(n){return bf(n)&&n>=-9007199254740991&&n<=Q}var Rf=Hc?En(Hc):km;function za(n){return typeof n=="string"||!Ke(n)&&Ft(n)&&ln(n)==Nt}function Tn(n){return typeof n=="symbol"||Ft(n)&&ln(n)==C}var kr=kc?En(kc):Wm;function Vv(n){return n===t}function Xv(n){return Ft(n)&&sn(n)==Z}function qv(n){return Ft(n)&&ln(n)==ge}var Yv=Ca(Ko),jv=Ca(function(n,r){return n<=r});function Cf(n){if(!n)return[];if(mn(n))return za(n)?qn(n):pn(n);if(Ts&&n[Ts])return Ap(n[Ts]());var r=sn(n),o=r==Ue?Fo:r==xt?ra:Wr;return o(n)}function vi(n){if(!n)return n===0?n:0;if(n=kn(n),n===ie||n===-1/0){var r=n<0?-1:1;return r*de}return n===n?n:0}function et(n){var r=vi(n),o=r%1;return r===r?o?r-o:r:0}function Lf(n){return n?rr(et(n),0,W):0}function kn(n){if(typeof n=="number")return n;if(Tn(n))return he;if(Dt(n)){var r=typeof n.valueOf=="function"?n.valueOf():n;n=Dt(r)?r+"":r}if(typeof n!="string")return n===0?n:+n;n=jc(n);var o=H.test(n);return o||Re.test(n)?cp(n.slice(2),o?2:8):ee.test(n)?he:+n}function Pf(n){return ri(n,gn(n))}function Kv(n){return n?rr(et(n),-9007199254740991,Q):n===0?n:0}function vt(n){return n==null?"":yn(n)}var $v=zr(function(n,r){if(Ns(r)||mn(r)){ri(r,Kt(r),n);return}for(var o in r)Mt.call(r,o)&&Cs(n,o,r[o])}),Uf=zr(function(n,r){ri(r,gn(r),n)}),Ga=zr(function(n,r,o,f){ri(r,gn(r),n,f)}),Zv=zr(function(n,r,o,f){ri(r,Kt(r),n,f)}),Jv=mi(ko);function Qv(n,r){var o=Br(n);return r==null?o:cu(o,r)}var e0=at(function(n,r){n=Et(n);var o=-1,f=r.length,x=f>2?r[2]:t;for(x&&cn(r[0],r[1],x)&&(f=1);++o<f;)for(var T=r[o],P=gn(T),N=-1,G=P.length;++N<G;){var ae=P[N],oe=n[ae];(oe===t||jn(oe,Nr[ae])&&!Mt.call(n,ae))&&(n[ae]=T[ae])}return n}),t0=at(function(n){return n.push(t,ju),Sn(If,t,n)});function n0(n,r){return Vc(n,Ge(r,3),ii)}function i0(n,r){return Vc(n,Ge(r,3),Vo)}function r0(n,r){return n==null?n:Wo(n,Ge(r,3),gn)}function s0(n,r){return n==null?n:pu(n,Ge(r,3),gn)}function a0(n,r){return n&&ii(n,Ge(r,3))}function o0(n,r){return n&&Vo(n,Ge(r,3))}function l0(n){return n==null?[]:Sa(n,Kt(n))}function c0(n){return n==null?[]:Sa(n,gn(n))}function El(n,r,o){var f=n==null?t:sr(n,r);return f===t?o:f}function u0(n,r){return n!=null&&Zu(n,r,Im)}function yl(n,r){return n!=null&&Zu(n,r,Dm)}var f0=Wu(function(n,r,o){r!=null&&typeof r.toString!="function"&&(r=la.call(r)),n[r]=o},bl(_n)),h0=Wu(function(n,r,o){r!=null&&typeof r.toString!="function"&&(r=la.call(r)),Mt.call(n,r)?n[r].push(o):n[r]=[o]},Ge),d0=at(Ps);function Kt(n){return mn(n)?ou(n):jo(n)}function gn(n){return mn(n)?ou(n,!0):Vm(n)}function p0(n,r){var o={};return r=Ge(r,3),ii(n,function(f,x,T){di(o,r(f,x,T),f)}),o}function m0(n,r){var o={};return r=Ge(r,3),ii(n,function(f,x,T){di(o,x,r(f,x,T))}),o}var g0=zr(function(n,r,o){Ea(n,r,o)}),If=zr(function(n,r,o,f){Ea(n,r,o,f)}),_0=mi(function(n,r){var o={};if(n==null)return o;var f=!1;r=Pt(r,function(T){return T=Hi(T,n),f||(f=T.length>1),T}),ri(n,ll(n),o),f&&(o=zn(o,g|_|M,fg));for(var x=r.length;x--;)el(o,r[x]);return o});function v0(n,r){return Df(n,Oa(Ge(r)))}var x0=mi(function(n,r){return n==null?{}:qm(n,r)});function Df(n,r){if(n==null)return{};var o=Pt(ll(n),function(f){return[f]});return r=Ge(r),Tu(n,o,function(f,x){return r(f,x[0])})}function M0(n,r,o){r=Hi(r,n);var f=-1,x=r.length;for(x||(x=1,n=t);++f<x;){var T=n==null?t:n[si(r[f])];T===t&&(f=x,T=o),n=_i(T)?T.call(n):T}return n}function S0(n,r,o){return n==null?n:Is(n,r,o)}function E0(n,r,o,f){return f=typeof f=="function"?f:t,n==null?n:Is(n,r,o,f)}var Nf=qu(Kt),Ff=qu(gn);function y0(n,r,o){var f=Ke(n),x=f||Wi(n)||kr(n);if(r=Ge(r,4),o==null){var T=n&&n.constructor;x?o=f?new T:[]:Dt(n)?o=_i(T)?Br(fa(n)):{}:o={}}return(x?Fn:ii)(n,function(P,N,G){return r(o,P,N,G)}),o}function T0(n,r){return n==null?!0:el(n,r)}function b0(n,r,o){return n==null?n:Cu(n,r,il(o))}function A0(n,r,o,f){return f=typeof f=="function"?f:t,n==null?n:Cu(n,r,il(o),f)}function Wr(n){return n==null?[]:No(n,Kt(n))}function w0(n){return n==null?[]:No(n,gn(n))}function R0(n,r,o){return o===t&&(o=r,r=t),o!==t&&(o=kn(o),o=o===o?o:0),r!==t&&(r=kn(r),r=r===r?r:0),rr(kn(n),r,o)}function C0(n,r,o){return r=vi(r),o===t?(o=r,r=0):o=vi(o),n=kn(n),Nm(n,r,o)}function L0(n,r,o){if(o&&typeof o!="boolean"&&cn(n,r,o)&&(r=o=t),o===t&&(typeof r=="boolean"?(o=r,r=t):typeof n=="boolean"&&(o=n,n=t)),n===t&&r===t?(n=0,r=1):(n=vi(n),r===t?(r=n,n=0):r=vi(r)),n>r){var f=n;n=r,r=f}if(o||n%1||r%1){var x=su();return rn(n+x*(r-n+lp("1e-"+((x+"").length-1))),r)}return Zo(n,r)}var P0=Gr(function(n,r,o){return r=r.toLowerCase(),n+(o?Of(r):r)});function Of(n){return Tl(vt(n).toLowerCase())}function Bf(n){return n=vt(n),n&&n.replace(Ve,Sp).replace(Jd,"")}function U0(n,r,o){n=vt(n),r=yn(r);var f=n.length;o=o===t?f:rr(et(o),0,f);var x=o;return o-=r.length,o>=0&&n.slice(o,x)==r}function I0(n){return n=vt(n),n&&pt.test(n)?n.replace(_e,Ep):n}function D0(n){return n=vt(n),n&&Qs.test(n)?n.replace(Tr,"\\$&"):n}var N0=Gr(function(n,r,o){return n+(o?"-":"")+r.toLowerCase()}),F0=Gr(function(n,r,o){return n+(o?" ":"")+r.toLowerCase()}),O0=Gu("toLowerCase");function B0(n,r,o){n=vt(n),r=et(r);var f=r?Ir(n):0;if(!r||f>=r)return n;var x=(r-f)/2;return Ra(ma(x),o)+n+Ra(pa(x),o)}function z0(n,r,o){n=vt(n),r=et(r);var f=r?Ir(n):0;return r&&f<r?n+Ra(r-f,o):n}function G0(n,r,o){n=vt(n),r=et(r);var f=r?Ir(n):0;return r&&f<r?Ra(r-f,o)+n:n}function H0(n,r,o){return o||r==null?r=0:r&&(r=+r),jp(vt(n).replace(xs,""),r||0)}function k0(n,r,o){return(o?cn(n,r,o):r===t)?r=1:r=et(r),Jo(vt(n),r)}function W0(){var n=arguments,r=vt(n[0]);return n.length<3?r:r.replace(n[1],n[2])}var V0=Gr(function(n,r,o){return n+(o?"_":"")+r.toLowerCase()});function X0(n,r,o){return o&&typeof o!="number"&&cn(n,r,o)&&(r=o=t),o=o===t?W:o>>>0,o?(n=vt(n),n&&(typeof r=="string"||r!=null&&!Sl(r))&&(r=yn(r),!r&&Ur(n))?ki(qn(n),0,o):n.split(r,o)):[]}var q0=Gr(function(n,r,o){return n+(o?" ":"")+Tl(r)});function Y0(n,r,o){return n=vt(n),o=o==null?0:rr(et(o),0,n.length),r=yn(r),n.slice(o,o+r.length)==r}function j0(n,r,o){var f=S.templateSettings;o&&cn(n,r,o)&&(r=t),n=vt(n),r=Ga({},r,f,Yu);var x=Ga({},r.imports,f.imports,Yu),T=Kt(x),P=No(x,T),N,G,ae=0,oe=r.interpolate||We,ue="__p += '",Ee=Oo((r.escape||We).source+"|"+oe.source+"|"+(oe===Mn?R:We).source+"|"+(r.evaluate||We).source+"|$","g"),Pe="//# sourceURL="+(Mt.call(r,"sourceURL")?(r.sourceURL+"").replace(/\s/g," "):"lodash.templateSources["+ ++ip+"]")+`
`;n.replace(Ee,function(ke,ct,dt,bn,un,An){return dt||(dt=bn),ue+=n.slice(ae,An).replace(st,yp),ct&&(N=!0,ue+=`' +
__e(`+ct+`) +
'`),un&&(G=!0,ue+=`';
`+un+`;
__p += '`),dt&&(ue+=`' +
((__t = (`+dt+`)) == null ? '' : __t) +
'`),ae=An+ke.length,ke}),ue+=`';
`;var He=Mt.call(r,"variable")&&r.variable;if(!He)ue=`with (obj) {
`+ue+`
}
`;else if(xo.test(He))throw new je(c);ue=(G?ue.replace(St,""):ue).replace(O,"$1").replace(Se,"$1;"),ue="function("+(He||"obj")+`) {
`+(He?"":`obj || (obj = {});
`)+"var __t, __p = ''"+(N?", __e = _.escape":"")+(G?`, __j = Array.prototype.join;
function print() { __p += __j.call(arguments, '') }
`:`;
`)+ue+`return __p
}`;var nt=Gf(function(){return _t(T,Pe+"return "+ue).apply(t,P)});if(nt.source=ue,Ml(nt))throw nt;return nt}function K0(n){return vt(n).toLowerCase()}function $0(n){return vt(n).toUpperCase()}function Z0(n,r,o){if(n=vt(n),n&&(o||r===t))return jc(n);if(!n||!(r=yn(r)))return n;var f=qn(n),x=qn(r),T=Kc(f,x),P=$c(f,x)+1;return ki(f,T,P).join("")}function J0(n,r,o){if(n=vt(n),n&&(o||r===t))return n.slice(0,Jc(n)+1);if(!n||!(r=yn(r)))return n;var f=qn(n),x=$c(f,qn(r))+1;return ki(f,0,x).join("")}function Q0(n,r,o){if(n=vt(n),n&&(o||r===t))return n.replace(xs,"");if(!n||!(r=yn(r)))return n;var f=qn(n),x=Kc(f,qn(r));return ki(f,x).join("")}function ex(n,r){var o=U,f=se;if(Dt(r)){var x="separator"in r?r.separator:x;o="length"in r?et(r.length):o,f="omission"in r?yn(r.omission):f}n=vt(n);var T=n.length;if(Ur(n)){var P=qn(n);T=P.length}if(o>=T)return n;var N=o-Ir(f);if(N<1)return f;var G=P?ki(P,0,N).join(""):n.slice(0,N);if(x===t)return G+f;if(P&&(N+=G.length-N),Sl(x)){if(n.slice(N).search(x)){var ae,oe=G;for(x.global||(x=Oo(x.source,vt(V.exec(x))+"g")),x.lastIndex=0;ae=x.exec(oe);)var ue=ae.index;G=G.slice(0,ue===t?N:ue)}}else if(n.indexOf(yn(x),N)!=N){var Ee=G.lastIndexOf(x);Ee>-1&&(G=G.slice(0,Ee))}return G+f}function tx(n){return n=vt(n),n&&Te.test(n)?n.replace(j,Lp):n}var nx=Gr(function(n,r,o){return n+(o?" ":"")+r.toUpperCase()}),Tl=Gu("toUpperCase");function zf(n,r,o){return n=vt(n),r=o?t:r,r===t?bp(n)?Ip(n):gp(n):n.match(r)||[]}var Gf=at(function(n,r){try{return Sn(n,t,r)}catch(o){return Ml(o)?o:new je(o)}}),ix=mi(function(n,r){return Fn(r,function(o){o=si(o),di(n,o,vl(n[o],n))}),n});function rx(n){var r=n==null?0:n.length,o=Ge();return n=r?Pt(n,function(f){if(typeof f[1]!="function")throw new On(u);return[o(f[0]),f[1]]}):[],at(function(f){for(var x=-1;++x<r;){var T=n[x];if(Sn(T[0],this,f))return Sn(T[1],this,f)}})}function sx(n){return Lm(zn(n,g))}function bl(n){return function(){return n}}function ax(n,r){return n==null||n!==n?r:n}var ox=ku(),lx=ku(!0);function _n(n){return n}function Al(n){return vu(typeof n=="function"?n:zn(n,g))}function cx(n){return Mu(zn(n,g))}function ux(n,r){return Su(n,zn(r,g))}var fx=at(function(n,r){return function(o){return Ps(o,n,r)}}),hx=at(function(n,r){return function(o){return Ps(n,o,r)}});function wl(n,r,o){var f=Kt(r),x=Sa(r,f);o==null&&!(Dt(r)&&(x.length||!f.length))&&(o=r,r=n,n=this,x=Sa(r,Kt(r)));var T=!(Dt(o)&&"chain"in o)||!!o.chain,P=_i(n);return Fn(x,function(N){var G=r[N];n[N]=G,P&&(n.prototype[N]=function(){var ae=this.__chain__;if(T||ae){var oe=n(this.__wrapped__),ue=oe.__actions__=pn(this.__actions__);return ue.push({func:G,args:arguments,thisArg:n}),oe.__chain__=ae,oe}return G.apply(n,Fi([this.value()],arguments))})}),n}function dx(){return Jt._===this&&(Jt._=zp),this}function Rl(){}function px(n){return n=et(n),at(function(r){return Eu(r,n)})}var mx=sl(Pt),gx=sl(Wc),_x=sl(Lo);function Hf(n){return hl(n)?Po(si(n)):Ym(n)}function vx(n){return function(r){return n==null?t:sr(n,r)}}var xx=Vu(),Mx=Vu(!0);function Cl(){return[]}function Ll(){return!1}function Sx(){return{}}function Ex(){return""}function yx(){return!0}function Tx(n,r){if(n=et(n),n<1||n>Q)return[];var o=W,f=rn(n,W);r=Ge(r),n-=W;for(var x=Do(f,r);++o<n;)r(o);return x}function bx(n){return Ke(n)?Pt(n,si):Tn(n)?[n]:pn(of(vt(n)))}function Ax(n){var r=++Op;return vt(n)+r}var wx=wa(function(n,r){return n+r},0),Rx=al("ceil"),Cx=wa(function(n,r){return n/r},1),Lx=al("floor");function Px(n){return n&&n.length?Ma(n,_n,Xo):t}function Ux(n,r){return n&&n.length?Ma(n,Ge(r,2),Xo):t}function Ix(n){return qc(n,_n)}function Dx(n,r){return qc(n,Ge(r,2))}function Nx(n){return n&&n.length?Ma(n,_n,Ko):t}function Fx(n,r){return n&&n.length?Ma(n,Ge(r,2),Ko):t}var Ox=wa(function(n,r){return n*r},1),Bx=al("round"),zx=wa(function(n,r){return n-r},0);function Gx(n){return n&&n.length?Io(n,_n):0}function Hx(n,r){return n&&n.length?Io(n,Ge(r,2)):0}return S.after=cv,S.ary=vf,S.assign=$v,S.assignIn=Uf,S.assignInWith=Ga,S.assignWith=Zv,S.at=Jv,S.before=xf,S.bind=vl,S.bindAll=ix,S.bindKey=Mf,S.castArray=Sv,S.chain=mf,S.chunk=Lg,S.compact=Pg,S.concat=Ug,S.cond=rx,S.conforms=sx,S.constant=bl,S.countBy=G_,S.create=Qv,S.curry=Sf,S.curryRight=Ef,S.debounce=yf,S.defaults=e0,S.defaultsDeep=t0,S.defer=uv,S.delay=fv,S.difference=Ig,S.differenceBy=Dg,S.differenceWith=Ng,S.drop=Fg,S.dropRight=Og,S.dropRightWhile=Bg,S.dropWhile=zg,S.fill=Gg,S.filter=k_,S.flatMap=X_,S.flatMapDeep=q_,S.flatMapDepth=Y_,S.flatten=ff,S.flattenDeep=Hg,S.flattenDepth=kg,S.flip=hv,S.flow=ox,S.flowRight=lx,S.fromPairs=Wg,S.functions=l0,S.functionsIn=c0,S.groupBy=j_,S.initial=Xg,S.intersection=qg,S.intersectionBy=Yg,S.intersectionWith=jg,S.invert=f0,S.invertBy=h0,S.invokeMap=$_,S.iteratee=Al,S.keyBy=Z_,S.keys=Kt,S.keysIn=gn,S.map=Da,S.mapKeys=p0,S.mapValues=m0,S.matches=cx,S.matchesProperty=ux,S.memoize=Fa,S.merge=g0,S.mergeWith=If,S.method=fx,S.methodOf=hx,S.mixin=wl,S.negate=Oa,S.nthArg=px,S.omit=_0,S.omitBy=v0,S.once=dv,S.orderBy=J_,S.over=mx,S.overArgs=pv,S.overEvery=gx,S.overSome=_x,S.partial=xl,S.partialRight=Tf,S.partition=Q_,S.pick=x0,S.pickBy=Df,S.property=Hf,S.propertyOf=vx,S.pull=Jg,S.pullAll=df,S.pullAllBy=Qg,S.pullAllWith=e_,S.pullAt=t_,S.range=xx,S.rangeRight=Mx,S.rearg=mv,S.reject=nv,S.remove=n_,S.rest=gv,S.reverse=gl,S.sampleSize=rv,S.set=S0,S.setWith=E0,S.shuffle=sv,S.slice=i_,S.sortBy=lv,S.sortedUniq=u_,S.sortedUniqBy=f_,S.split=X0,S.spread=_v,S.tail=h_,S.take=d_,S.takeRight=p_,S.takeRightWhile=m_,S.takeWhile=g_,S.tap=P_,S.throttle=vv,S.thru=Ia,S.toArray=Cf,S.toPairs=Nf,S.toPairsIn=Ff,S.toPath=bx,S.toPlainObject=Pf,S.transform=y0,S.unary=xv,S.union=__,S.unionBy=v_,S.unionWith=x_,S.uniq=M_,S.uniqBy=S_,S.uniqWith=E_,S.unset=T0,S.unzip=_l,S.unzipWith=pf,S.update=b0,S.updateWith=A0,S.values=Wr,S.valuesIn=w0,S.without=y_,S.words=zf,S.wrap=Mv,S.xor=T_,S.xorBy=b_,S.xorWith=A_,S.zip=w_,S.zipObject=R_,S.zipObjectDeep=C_,S.zipWith=L_,S.entries=Nf,S.entriesIn=Ff,S.extend=Uf,S.extendWith=Ga,wl(S,S),S.add=wx,S.attempt=Gf,S.camelCase=P0,S.capitalize=Of,S.ceil=Rx,S.clamp=R0,S.clone=Ev,S.cloneDeep=Tv,S.cloneDeepWith=bv,S.cloneWith=yv,S.conformsTo=Av,S.deburr=Bf,S.defaultTo=ax,S.divide=Cx,S.endsWith=U0,S.eq=jn,S.escape=I0,S.escapeRegExp=D0,S.every=H_,S.find=W_,S.findIndex=cf,S.findKey=n0,S.findLast=V_,S.findLastIndex=uf,S.findLastKey=i0,S.floor=Lx,S.forEach=gf,S.forEachRight=_f,S.forIn=r0,S.forInRight=s0,S.forOwn=a0,S.forOwnRight=o0,S.get=El,S.gt=wv,S.gte=Rv,S.has=u0,S.hasIn=yl,S.head=hf,S.identity=_n,S.includes=K_,S.indexOf=Vg,S.inRange=C0,S.invoke=d0,S.isArguments=lr,S.isArray=Ke,S.isArrayBuffer=Cv,S.isArrayLike=mn,S.isArrayLikeObject=Ot,S.isBoolean=Lv,S.isBuffer=Wi,S.isDate=Pv,S.isElement=Uv,S.isEmpty=Iv,S.isEqual=Dv,S.isEqualWith=Nv,S.isError=Ml,S.isFinite=Fv,S.isFunction=_i,S.isInteger=bf,S.isLength=Ba,S.isMap=Af,S.isMatch=Ov,S.isMatchWith=Bv,S.isNaN=zv,S.isNative=Gv,S.isNil=kv,S.isNull=Hv,S.isNumber=wf,S.isObject=Dt,S.isObjectLike=Ft,S.isPlainObject=Os,S.isRegExp=Sl,S.isSafeInteger=Wv,S.isSet=Rf,S.isString=za,S.isSymbol=Tn,S.isTypedArray=kr,S.isUndefined=Vv,S.isWeakMap=Xv,S.isWeakSet=qv,S.join=Kg,S.kebabCase=N0,S.last=Hn,S.lastIndexOf=$g,S.lowerCase=F0,S.lowerFirst=O0,S.lt=Yv,S.lte=jv,S.max=Px,S.maxBy=Ux,S.mean=Ix,S.meanBy=Dx,S.min=Nx,S.minBy=Fx,S.stubArray=Cl,S.stubFalse=Ll,S.stubObject=Sx,S.stubString=Ex,S.stubTrue=yx,S.multiply=Ox,S.nth=Zg,S.noConflict=dx,S.noop=Rl,S.now=Na,S.pad=B0,S.padEnd=z0,S.padStart=G0,S.parseInt=H0,S.random=L0,S.reduce=ev,S.reduceRight=tv,S.repeat=k0,S.replace=W0,S.result=M0,S.round=Bx,S.runInContext=z,S.sample=iv,S.size=av,S.snakeCase=V0,S.some=ov,S.sortedIndex=r_,S.sortedIndexBy=s_,S.sortedIndexOf=a_,S.sortedLastIndex=o_,S.sortedLastIndexBy=l_,S.sortedLastIndexOf=c_,S.startCase=q0,S.startsWith=Y0,S.subtract=zx,S.sum=Gx,S.sumBy=Hx,S.template=j0,S.times=Tx,S.toFinite=vi,S.toInteger=et,S.toLength=Lf,S.toLower=K0,S.toNumber=kn,S.toSafeInteger=Kv,S.toString=vt,S.toUpper=$0,S.trim=Z0,S.trimEnd=J0,S.trimStart=Q0,S.truncate=ex,S.unescape=tx,S.uniqueId=Ax,S.upperCase=nx,S.upperFirst=Tl,S.each=gf,S.eachRight=_f,S.first=hf,wl(S,function(){var n={};return ii(S,function(r,o){Mt.call(S.prototype,o)||(n[o]=r)}),n}(),{chain:!1}),S.VERSION=s,Fn(["bind","bindKey","curry","curryRight","partial","partialRight"],function(n){S[n].placeholder=S}),Fn(["drop","take"],function(n,r){ft.prototype[n]=function(o){o=o===t?1:Xt(et(o),0);var f=this.__filtered__&&!r?new ft(this):this.clone();return f.__filtered__?f.__takeCount__=rn(o,f.__takeCount__):f.__views__.push({size:rn(o,W),type:n+(f.__dir__<0?"Right":"")}),f},ft.prototype[n+"Right"]=function(o){return this.reverse()[n](o).reverse()}}),Fn(["filter","map","takeWhile"],function(n,r){var o=r+1,f=o==$||o==fe;ft.prototype[n]=function(x){var T=this.clone();return T.__iteratees__.push({iteratee:Ge(x,3),type:o}),T.__filtered__=T.__filtered__||f,T}}),Fn(["head","last"],function(n,r){var o="take"+(r?"Right":"");ft.prototype[n]=function(){return this[o](1).value()[0]}}),Fn(["initial","tail"],function(n,r){var o="drop"+(r?"":"Right");ft.prototype[n]=function(){return this.__filtered__?new ft(this):this[o](1)}}),ft.prototype.compact=function(){return this.filter(_n)},ft.prototype.find=function(n){return this.filter(n).head()},ft.prototype.findLast=function(n){return this.reverse().find(n)},ft.prototype.invokeMap=at(function(n,r){return typeof n=="function"?new ft(this):this.map(function(o){return Ps(o,n,r)})}),ft.prototype.reject=function(n){return this.filter(Oa(Ge(n)))},ft.prototype.slice=function(n,r){n=et(n);var o=this;return o.__filtered__&&(n>0||r<0)?new ft(o):(n<0?o=o.takeRight(-n):n&&(o=o.drop(n)),r!==t&&(r=et(r),o=r<0?o.dropRight(-r):o.take(r-n)),o)},ft.prototype.takeRightWhile=function(n){return this.reverse().takeWhile(n).reverse()},ft.prototype.toArray=function(){return this.take(W)},ii(ft.prototype,function(n,r){var o=/^(?:filter|find|map|reject)|While$/.test(r),f=/^(?:head|last)$/.test(r),x=S[f?"take"+(r=="last"?"Right":""):r],T=f||/^find/.test(r);x&&(S.prototype[r]=function(){var P=this.__wrapped__,N=f?[1]:arguments,G=P instanceof ft,ae=N[0],oe=G||Ke(P),ue=function(ct){var dt=x.apply(S,Fi([ct],N));return f&&Ee?dt[0]:dt};oe&&o&&typeof ae=="function"&&ae.length!=1&&(G=oe=!1);var Ee=this.__chain__,Pe=!!this.__actions__.length,He=T&&!Ee,nt=G&&!Pe;if(!T&&oe){P=nt?P:new ft(this);var ke=n.apply(P,N);return ke.__actions__.push({func:Ia,args:[ue],thisArg:t}),new Bn(ke,Ee)}return He&&nt?n.apply(this,N):(ke=this.thru(ue),He?f?ke.value()[0]:ke.value():ke)})}),Fn(["pop","push","shift","sort","splice","unshift"],function(n){var r=sa[n],o=/^(?:push|sort|unshift)$/.test(n)?"tap":"thru",f=/^(?:pop|shift)$/.test(n);S.prototype[n]=function(){var x=arguments;if(f&&!this.__chain__){var T=this.value();return r.apply(Ke(T)?T:[],x)}return this[o](function(P){return r.apply(Ke(P)?P:[],x)})}}),ii(ft.prototype,function(n,r){var o=S[r];if(o){var f=o.name+"";Mt.call(Or,f)||(Or[f]=[]),Or[f].push({name:r,func:o})}}),Or[Aa(t,m).name]=[{name:"wrapper",func:t}],ft.prototype.clone=tm,ft.prototype.reverse=nm,ft.prototype.value=im,S.prototype.at=U_,S.prototype.chain=I_,S.prototype.commit=D_,S.prototype.next=N_,S.prototype.plant=O_,S.prototype.reverse=B_,S.prototype.toJSON=S.prototype.valueOf=S.prototype.value=z_,S.prototype.first=S.prototype.head,Ts&&(S.prototype[Ts]=F_),S},Dr=Dp();er?((er.exports=Dr)._=Dr,Ao._=Dr):Jt._=Dr}).call(nA)}(Xs,Xs.exports)),Xs.exports}var od=iA(),hs=Object.freeze({Linear:Object.freeze({None:function(i){return i},In:function(i){return this.None(i)},Out:function(i){return this.None(i)},InOut:function(i){return this.None(i)}}),Quadratic:Object.freeze({In:function(i){return i*i},Out:function(i){return i*(2-i)},InOut:function(i){return(i*=2)<1?.5*i*i:-.5*(--i*(i-2)-1)}}),Cubic:Object.freeze({In:function(i){return i*i*i},Out:function(i){return--i*i*i+1},InOut:function(i){return(i*=2)<1?.5*i*i*i:.5*((i-=2)*i*i+2)}}),Quartic:Object.freeze({In:function(i){return i*i*i*i},Out:function(i){return 1- --i*i*i*i},InOut:function(i){return(i*=2)<1?.5*i*i*i*i:-.5*((i-=2)*i*i*i-2)}}),Quintic:Object.freeze({In:function(i){return i*i*i*i*i},Out:function(i){return--i*i*i*i*i+1},InOut:function(i){return(i*=2)<1?.5*i*i*i*i*i:.5*((i-=2)*i*i*i*i+2)}}),Sinusoidal:Object.freeze({In:function(i){return 1-Math.sin((1-i)*Math.PI/2)},Out:function(i){return Math.sin(i*Math.PI/2)},InOut:function(i){return .5*(1-Math.sin(Math.PI*(.5-i)))}}),Exponential:Object.freeze({In:function(i){return i===0?0:Math.pow(1024,i-1)},Out:function(i){return i===1?1:1-Math.pow(2,-10*i)},InOut:function(i){return i===0?0:i===1?1:(i*=2)<1?.5*Math.pow(1024,i-1):.5*(-Math.pow(2,-10*(i-1))+2)}}),Circular:Object.freeze({In:function(i){return 1-Math.sqrt(1-i*i)},Out:function(i){return Math.sqrt(1- --i*i)},InOut:function(i){return(i*=2)<1?-.5*(Math.sqrt(1-i*i)-1):.5*(Math.sqrt(1-(i-=2)*i)+1)}}),Elastic:Object.freeze({In:function(i){return i===0?0:i===1?1:-Math.pow(2,10*(i-1))*Math.sin((i-1.1)*5*Math.PI)},Out:function(i){return i===0?0:i===1?1:Math.pow(2,-10*i)*Math.sin((i-.1)*5*Math.PI)+1},InOut:function(i){return i===0?0:i===1?1:(i*=2,i<1?-.5*Math.pow(2,10*(i-1))*Math.sin((i-1.1)*5*Math.PI):.5*Math.pow(2,-10*(i-1))*Math.sin((i-1.1)*5*Math.PI)+1)}}),Back:Object.freeze({In:function(i){var e=1.70158;return i===1?1:i*i*((e+1)*i-e)},Out:function(i){var e=1.70158;return i===0?0:--i*i*((e+1)*i+e)+1},InOut:function(i){var e=2.5949095;return(i*=2)<1?.5*(i*i*((e+1)*i-e)):.5*((i-=2)*i*((e+1)*i+e)+2)}}),Bounce:Object.freeze({In:function(i){return 1-hs.Bounce.Out(1-i)},Out:function(i){return i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375},InOut:function(i){return i<.5?hs.Bounce.In(i*2)*.5:hs.Bounce.Out(i*2-1)*.5+.5}}),generatePow:function(i){return i===void 0&&(i=4),i=i<Number.EPSILON?Number.EPSILON:i,i=i>1e4?1e4:i,{In:function(e){return Math.pow(e,i)},Out:function(e){return 1-Math.pow(1-e,i)},InOut:function(e){return e<.5?Math.pow(e*2,i)/2:(1-Math.pow(2-e*2,i))/2+.5}}}}),ls=function(){return performance.now()},kd=function(){function i(){this._tweens={},this._tweensAddedDuringUpdate={}}return i.prototype.getAll=function(){var e=this;return Object.keys(this._tweens).map(function(t){return e._tweens[t]})},i.prototype.removeAll=function(){this._tweens={}},i.prototype.add=function(e){this._tweens[e.getId()]=e,this._tweensAddedDuringUpdate[e.getId()]=e},i.prototype.remove=function(e){delete this._tweens[e.getId()],delete this._tweensAddedDuringUpdate[e.getId()]},i.prototype.update=function(e,t){e===void 0&&(e=ls()),t===void 0&&(t=!1);var s=Object.keys(this._tweens);if(s.length===0)return!1;for(;s.length>0;){this._tweensAddedDuringUpdate={};for(var a=0;a<s.length;a++){var l=this._tweens[s[a]],u=!t;l&&l.update(e,u)===!1&&!t&&delete this._tweens[s[a]]}s=Object.keys(this._tweensAddedDuringUpdate)}return!0},i}(),gr={Linear:function(i,e){var t=i.length-1,s=t*e,a=Math.floor(s),l=gr.Utils.Linear;return e<0?l(i[0],i[1],s):e>1?l(i[t],i[t-1],t-s):l(i[a],i[a+1>t?t:a+1],s-a)},Bezier:function(i,e){for(var t=0,s=i.length-1,a=Math.pow,l=gr.Utils.Bernstein,u=0;u<=s;u++)t+=a(1-e,s-u)*a(e,u)*i[u]*l(s,u);return t},CatmullRom:function(i,e){var t=i.length-1,s=t*e,a=Math.floor(s),l=gr.Utils.CatmullRom;return i[0]===i[t]?(e<0&&(a=Math.floor(s=t*(1+e))),l(i[(a-1+t)%t],i[a],i[(a+1)%t],i[(a+2)%t],s-a)):e<0?i[0]-(l(i[0],i[0],i[1],i[1],-s)-i[0]):e>1?i[t]-(l(i[t],i[t],i[t-1],i[t-1],s-t)-i[t]):l(i[a?a-1:0],i[a],i[t<a+1?t:a+1],i[t<a+2?t:a+2],s-a)},Utils:{Linear:function(i,e,t){return(e-i)*t+i},Bernstein:function(i,e){var t=gr.Utils.Factorial;return t(i)/t(e)/t(i-e)},Factorial:function(){var i=[1];return function(e){var t=1;if(i[e])return i[e];for(var s=e;s>1;s--)t*=s;return i[e]=t,t}}(),CatmullRom:function(i,e,t,s,a){var l=(t-i)*.5,u=(s-e)*.5,c=a*a,d=a*c;return(2*e-2*t+l+u)*d+(-3*e+3*t-2*l-u)*c+l*a+e}}},bc=function(){function i(){}return i.nextId=function(){return i._nextId++},i._nextId=0,i}(),_c=new kd,rA=function(){function i(e,t){t===void 0&&(t=_c),this._object=e,this._group=t,this._isPaused=!1,this._pauseStart=0,this._valuesStart={},this._valuesEnd={},this._valuesStartRepeat={},this._duration=1e3,this._isDynamic=!1,this._initialRepeat=0,this._repeat=0,this._yoyo=!1,this._isPlaying=!1,this._reversed=!1,this._delayTime=0,this._startTime=0,this._easingFunction=hs.Linear.None,this._interpolationFunction=gr.Linear,this._chainedTweens=[],this._onStartCallbackFired=!1,this._onEveryStartCallbackFired=!1,this._id=bc.nextId(),this._isChainStopped=!1,this._propertiesAreSetUp=!1,this._goToEnd=!1}return i.prototype.getId=function(){return this._id},i.prototype.isPlaying=function(){return this._isPlaying},i.prototype.isPaused=function(){return this._isPaused},i.prototype.to=function(e,t){if(t===void 0&&(t=1e3),this._isPlaying)throw new Error("Can not call Tween.to() while Tween is already started or paused. Stop the Tween first.");return this._valuesEnd=e,this._propertiesAreSetUp=!1,this._duration=t,this},i.prototype.duration=function(e){return e===void 0&&(e=1e3),this._duration=e,this},i.prototype.dynamic=function(e){return e===void 0&&(e=!1),this._isDynamic=e,this},i.prototype.start=function(e,t){if(e===void 0&&(e=ls()),t===void 0&&(t=!1),this._isPlaying)return this;if(this._group&&this._group.add(this),this._repeat=this._initialRepeat,this._reversed){this._reversed=!1;for(var s in this._valuesStartRepeat)this._swapEndStartRepeatValues(s),this._valuesStart[s]=this._valuesStartRepeat[s]}if(this._isPlaying=!0,this._isPaused=!1,this._onStartCallbackFired=!1,this._onEveryStartCallbackFired=!1,this._isChainStopped=!1,this._startTime=e,this._startTime+=this._delayTime,!this._propertiesAreSetUp||t){if(this._propertiesAreSetUp=!0,!this._isDynamic){var a={};for(var l in this._valuesEnd)a[l]=this._valuesEnd[l];this._valuesEnd=a}this._setupProperties(this._object,this._valuesStart,this._valuesEnd,this._valuesStartRepeat,t)}return this},i.prototype.startFromCurrentValues=function(e){return this.start(e,!0)},i.prototype._setupProperties=function(e,t,s,a,l){for(var u in s){var c=e[u],d=Array.isArray(c),h=d?"array":typeof c,p=!d&&Array.isArray(s[u]);if(!(h==="undefined"||h==="function")){if(p){var g=s[u];if(g.length===0)continue;for(var _=[c],M=0,y=g.length;M<y;M+=1){var b=this._handleRelativeValue(c,g[M]);if(isNaN(b)){p=!1,console.warn("Found invalid interpolation list. Skipping.");break}_.push(b)}p&&(s[u]=_)}if((h==="object"||d)&&c&&!p){t[u]=d?[]:{};var v=c;for(var m in v)t[u][m]=v[m];a[u]=d?[]:{};var g=s[u];if(!this._isDynamic){var L={};for(var m in g)L[m]=g[m];s[u]=g=L}this._setupProperties(v,t[u],g,a[u],l)}else(typeof t[u]>"u"||l)&&(t[u]=c),d||(t[u]*=1),p?a[u]=s[u].slice().reverse():a[u]=t[u]||0}}},i.prototype.stop=function(){return this._isChainStopped||(this._isChainStopped=!0,this.stopChainedTweens()),this._isPlaying?(this._group&&this._group.remove(this),this._isPlaying=!1,this._isPaused=!1,this._onStopCallback&&this._onStopCallback(this._object),this):this},i.prototype.end=function(){return this._goToEnd=!0,this.update(1/0),this},i.prototype.pause=function(e){return e===void 0&&(e=ls()),this._isPaused||!this._isPlaying?this:(this._isPaused=!0,this._pauseStart=e,this._group&&this._group.remove(this),this)},i.prototype.resume=function(e){return e===void 0&&(e=ls()),!this._isPaused||!this._isPlaying?this:(this._isPaused=!1,this._startTime+=e-this._pauseStart,this._pauseStart=0,this._group&&this._group.add(this),this)},i.prototype.stopChainedTweens=function(){for(var e=0,t=this._chainedTweens.length;e<t;e++)this._chainedTweens[e].stop();return this},i.prototype.group=function(e){return e===void 0&&(e=_c),this._group=e,this},i.prototype.delay=function(e){return e===void 0&&(e=0),this._delayTime=e,this},i.prototype.repeat=function(e){return e===void 0&&(e=0),this._initialRepeat=e,this._repeat=e,this},i.prototype.repeatDelay=function(e){return this._repeatDelayTime=e,this},i.prototype.yoyo=function(e){return e===void 0&&(e=!1),this._yoyo=e,this},i.prototype.easing=function(e){return e===void 0&&(e=hs.Linear.None),this._easingFunction=e,this},i.prototype.interpolation=function(e){return e===void 0&&(e=gr.Linear),this._interpolationFunction=e,this},i.prototype.chain=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return this._chainedTweens=e,this},i.prototype.onStart=function(e){return this._onStartCallback=e,this},i.prototype.onEveryStart=function(e){return this._onEveryStartCallback=e,this},i.prototype.onUpdate=function(e){return this._onUpdateCallback=e,this},i.prototype.onRepeat=function(e){return this._onRepeatCallback=e,this},i.prototype.onComplete=function(e){return this._onCompleteCallback=e,this},i.prototype.onStop=function(e){return this._onStopCallback=e,this},i.prototype.update=function(e,t){if(e===void 0&&(e=ls()),t===void 0&&(t=!0),this._isPaused)return!0;var s,a,l=this._startTime+this._duration;if(!this._goToEnd&&!this._isPlaying){if(e>l)return!1;t&&this.start(e,!0)}if(this._goToEnd=!1,e<this._startTime)return!0;this._onStartCallbackFired===!1&&(this._onStartCallback&&this._onStartCallback(this._object),this._onStartCallbackFired=!0),this._onEveryStartCallbackFired===!1&&(this._onEveryStartCallback&&this._onEveryStartCallback(this._object),this._onEveryStartCallbackFired=!0),a=(e-this._startTime)/this._duration,a=this._duration===0||a>1?1:a;var u=this._easingFunction(a);if(this._updateProperties(this._object,this._valuesStart,this._valuesEnd,u),this._onUpdateCallback&&this._onUpdateCallback(this._object,a),a===1)if(this._repeat>0){isFinite(this._repeat)&&this._repeat--;for(s in this._valuesStartRepeat)!this._yoyo&&typeof this._valuesEnd[s]=="string"&&(this._valuesStartRepeat[s]=this._valuesStartRepeat[s]+parseFloat(this._valuesEnd[s])),this._yoyo&&this._swapEndStartRepeatValues(s),this._valuesStart[s]=this._valuesStartRepeat[s];return this._yoyo&&(this._reversed=!this._reversed),this._repeatDelayTime!==void 0?this._startTime=e+this._repeatDelayTime:this._startTime=e+this._delayTime,this._onRepeatCallback&&this._onRepeatCallback(this._object),this._onEveryStartCallbackFired=!1,!0}else{this._onCompleteCallback&&this._onCompleteCallback(this._object);for(var c=0,d=this._chainedTweens.length;c<d;c++)this._chainedTweens[c].start(this._startTime+this._duration,!1);return this._isPlaying=!1,!1}return!0},i.prototype._updateProperties=function(e,t,s,a){for(var l in s)if(t[l]!==void 0){var u=t[l]||0,c=s[l],d=Array.isArray(e[l]),h=Array.isArray(c),p=!d&&h;p?e[l]=this._interpolationFunction(c,a):typeof c=="object"&&c?this._updateProperties(e[l],u,c,a):(c=this._handleRelativeValue(u,c),typeof c=="number"&&(e[l]=u+(c-u)*a))}},i.prototype._handleRelativeValue=function(e,t){return typeof t!="string"?t:t.charAt(0)==="+"||t.charAt(0)==="-"?e+parseFloat(t):parseFloat(t)},i.prototype._swapEndStartRepeatValues=function(e){var t=this._valuesStartRepeat[e],s=this._valuesEnd[e];typeof s=="string"?this._valuesStartRepeat[e]=this._valuesStartRepeat[e]+parseFloat(s):this._valuesStartRepeat[e]=this._valuesEnd[e],this._valuesEnd[e]=t},i}(),sA="21.0.0",aA=bc.nextId,li=_c,oA=li.getAll.bind(li),lA=li.removeAll.bind(li),cA=li.add.bind(li),uA=li.remove.bind(li),fA=li.update.bind(li),ks={Easing:hs,Group:kd,Interpolation:gr,now:ls,Sequence:bc,nextId:aA,Tween:rA,VERSION:sA,getAll:oA,removeAll:lA,add:cA,remove:uA,update:fA};const hA=(i,e)=>{const t=[];for(let s=0;s<i.length-1;s++)for(let a=0;a<=e;a++){const l=a/e,u={x:i[s].position.x*(1-l)+i[s+1].position.x*l,y:i[s].position.y*(1-l)+i[s+1].position.y*l,z:i[s].position.z*(1-l)+i[s+1].position.z*l},c={x:i[s].rotation.x*(1-l)+i[s+1].rotation.x*l,y:i[s].rotation.y*(1-l)+i[s+1].rotation.y*l,z:i[s].rotation.z*(1-l)+i[s+1].rotation.z*l};t.push({position:u,rotation:c})}return t.push(i[i.length-1]),t},dA=kx.memo(()=>{const i=yt.useRef(null),e=yt.useRef(null),t=yt.useRef(null),s=yt.useRef(null),[a,l,u]=yt.useMemo(()=>[0,.7,1.25],[]),c=yt.useMemo(()=>[{position:{x:a,y:l,z:u},rotation:{x:0,y:0,z:0}},{position:{x:1,y:1,z:0},rotation:{x:0,y:2,z:0}},{position:{x:-1,y:1,z:0},rotation:{x:0,y:-2,z:0}},{position:{x:0,y:1,z:-2},rotation:{x:0,y:-3,z:0}}],[a,l,u]),d=10,h=yt.useMemo(()=>hA(c,d),[c,d]),[p,g]=yt.useState(0),_=60;let M=0;const y=yt.useCallback((m=0)=>{const L=m-M,E=1e3/_;L>E&&(M=m-L%E,ks.update(),s.current.render(e.current,t.current)),requestAnimationFrame(y)},[]),b=yt.useCallback(od.debounce(()=>{t.current.aspect=window.innerWidth/window.innerHeight,t.current.updateProjectionMatrix(),s.current.setSize(window.innerWidth,window.innerHeight)},10),[]),v=yt.useCallback(od.throttle(()=>{const m=window.pageYOffset||document.documentElement.scrollTop;let L=Math.floor(m/(document.body.offsetHeight/h.length));if(L=Math.max(0,L),L=Math.min(h.length-1,L),L!==p){const E={x:t.current.position.x,y:t.current.position.y,z:t.current.position.z},I={x:t.current.rotation.x,y:t.current.rotation.y,z:t.current.rotation.z};new ks.Tween(E).to(h[L].position,1e3).easing(ks.Easing.Quadratic.Out).onUpdate(()=>{t.current.position.set(E.x,E.y,E.z)}).start(),new ks.Tween(I).to(h[L].rotation,1e3).easing(ks.Easing.Quadratic.Out).onUpdate(()=>{t.current.rotation.set(I.x,I.y,I.z)}).start(),g(L)}},10),[p,h]);return yt.useEffect(()=>{let m,L,E;m=new $b,L=new Xn(75,window.innerWidth/window.innerHeight,.1,1e3),E=new Hd({antialias:!1,precision:"lowp",alpha:!1}),E.setSize(window.innerWidth,window.innerHeight),E.setClearColor(16777215,0),e.current=m,t.current=L,s.current=E,i.current&&i.current.appendChild(E.domElement);const I=new tA,D=()=>{window.archiveReady=!0,window.dispatchEvent(new Event("archive-ready"))};return fetch("/archive/robot/robot.stl").then(F=>F.arrayBuffer()).then(F=>{const K=I.parse(F),w=new Sc({color:16777215,wireframe:!0,wireframeLinewidth:10}),U=new Li(K,w);U.frustumCulled=!0,U.rotation.x=-Math.PI/2,U.scale.set(.01,.01,.01),e.current.add(U),requestAnimationFrame(D)}).catch(F=>{console.error("Error loading STL file:",F),D()}),L.position.x=a,L.position.y=l,L.position.z=u,y(),()=>{i.current&&i.current.removeChild(E.domElement)}},[y,a,l,u]),yt.useEffect(()=>(window.addEventListener("resize",b),window.addEventListener("scroll",v),()=>{window.removeEventListener("resize",b),window.removeEventListener("scroll",v)}),[b,v]),le.jsx("div",{ref:i})}),yr=({text:i})=>{const e=yt.useRef(null),t="ABCDEFGHIJKLMNOPQRSTUVWXYZ";return yt.useEffect(()=>{let s=null;const a=u=>{let c=0;clearInterval(s),s=setInterval(()=>{u.target.innerText=i.split("").map((d,h)=>h<c?d:t[Math.floor(Math.random()*26)]).join(""),c>=i.length&&clearInterval(s),c+=1/3},30)},l=e.current;return l.addEventListener("mouseover",a),()=>{clearInterval(s),l.removeEventListener("mouseover",a)}},[i,t]),le.jsx("span",{className:"links",ref:e,children:i})},$i={aboutVar:"phi_bui",greeting:["Hello, my name is Phi (Φ),","I am interested in the intersection","between humans and technology."],sections:{projects:"Check out some of my work:",about:"Some stuff about me:",contact:"Get in contact with me:"},documents:[{id:"cv",label:"cv.pdf",file:"cv",download:"Philip Bui - CV.pdf"}],pages:[{id:"academic_site",label:"Academic",href:"/academic/"}]},pA=[{id:"amazon",employer:"Amazon",role:"Operations Intern",type:"Internship",start:"2023-06",end:"2023-08",place:"Salem, Oregon",mode:"On-site",description:"Built an internal TypeScript, React and Node.js tool for Inbound Operations that optimized drop zones and cut onboarding, research and lost-inventory costs.",bullets:["Cut onboarding costs by more than $10k, a 95% reduction.","Wrote sustainable standard work procedures.","Had multiple white papers approved by senior managers and the site director.","Was deputized as a Loss Prevention Officer."],aboutLabel:"Amazon",aboutUrl:"https://www.amazon.com/",about:"Operations Intern, Jun 2023 - Aug 2023"},{id:"prosperon",employer:"ProsperOn",role:"Website Developer",type:"Internship",start:"2023-06",end:"2024-02",place:"Boston, Massachusetts",mode:"Remote",description:"Built financial simulation web pages in TypeScript and React and took over legacy code from earlier developers.",bullets:["Implemented a variety of financial simulation pages.","Updated legacy code from previous developers.","Integrated the front end and back end through RESTful APIs."],aboutLabel:"ProsperOn",about:"Website Developer, Jun 2023 - Feb 2024"},{id:"enlabel",employer:"enLabel Global Services, Inc.",role:"Full-Stack Software Engineer",type:"Full-time",start:"2024-01",end:"2025-01",place:"North End, Boston",mode:"On-site",description:"Led the technical direction of modular, adaptable products with a React and TypeScript front end over an ASP.NET API.",bullets:["Designed a modular codebase that adapts quickly to branding and localization needs.","Wrote the technical documentation for maintenance and knowledge transfer.","Resolved 50+ bugs and tickets in legacy code with little documentation."],aboutLabel:"enLabel",aboutUrl:"https://www.enlabel.com/",about:"Full-Stack Software Engineer, Jan 2024 - Jan 2025"},{id:"cyvl",employer:"Cyvl",role:"Full-Stack Software Engineer",type:"Full-time",start:"2025-08",end:"2026-08",place:"Somerville, Massachusetts",mode:"On-site",description:"Built and extended production pipelines that turn petabyte-scale LiDAR and street-level imagery into digital twins of municipal infrastructure.",bullets:["Designed the AI ingestion pipeline that turns municipal engineering documents into geospatial files. It won NYC DEP's Environmental Technology Lab Challenge.","Built a visual embedding pipeline over 500k+ street-level images per city for sub-second semantic retrieval.","Extended pipelines that find pavement distress, signs, markings and above-ground assets.","Built Model Context Protocol servers with City of Boston leadership for natural-language access to infrastructure data."],aboutLabel:"CYVL",aboutUrl:"https://www.cyvl.com/",about:"Full-Stack Software Engineer, Aug 2025 - Aug 2026"}],mA=[{id:"tufts-hilab",employer:"Tufts University",role:"Graduate Research Assistant, Human Interaction Lab",type:"Research",start:"2025-01",end:"2025-05",place:"Medford, Massachusetts",mode:"Hybrid",description:"Became lead engineer of the back-end team for GailBot, a transcription pipeline for conversation analysis.",bullets:["Contributed to a Docker-based, plugin-driven pipeline for paralinguistic annotation.","Built cross-platform back-end APIs and macOS and Linux installers.","Cut transcription and analysis times by more than 10 minutes by trimming plugin dependencies.","Wrote the documentation and led end-to-end testing."],aboutLabel:"Tufts",aboutUrl:"https://www.tufts.edu/",about:[{text:"Human Interaction Laboratory",href:"https://sites.tufts.edu/hilab/"},", Jan - May 2025"]},{id:"afrl",employer:"Air Force Research Laboratory",role:"Swarm Robotics AI Research Intern",type:"Internship",start:"2025-05",end:"2025-08",place:"Eglin Air Force Base, Florida",mode:"On-site",description:"Developed heterogeneous multi-agent reinforcement learning algorithms for swarm systems.",aboutLabel:"USRA",aboutUrl:"https://www.usra.edu/",about:[{text:"Air Force Research Laboratory",href:"https://www.afrl.af.mil/"},", May - Aug 2025"]},{id:"wpi-aifc",employer:"Worcester Polytechnic Institute",role:"Research Intern, AI Futures Collab",type:"Internship",start:"2025-05",end:"2025-09",place:"Worcester, Massachusetts",mode:"Remote",description:"Worked with Dr. Yunus Telliel on human and AI interfacing and literacy, the ethics of AI-driven media, and how faculty adopt AI in higher education.",aboutLabel:"WPI",aboutUrl:"https://www.wpi.edu/",about:"AI Futures Collab, May - Sep 2025"},{id:"nyu-fellow",employer:"NYU Tandon School of Engineering",role:"School of Engineering Fellow",type:"Full-time",start:"2026-08",end:null,place:"Brooklyn, New York",mode:"On-site",description:"Researching in the Urban Modeling Group, advised by Dr. Debra Laefer. Thesis: Quantify, Standardize, Mitigate: Uncertainty in 3D Models of Urban Environments for Autonomous Decision-Making. Presented at IROS: Full-Shift Robot Co-Workers 2026.",aboutLabel:"NYU",aboutUrl:"https://www.nyu.edu/",about:[{text:"Urban Modeling Group",href:"https://wp.nyu.edu/urbanmodeling/"},", Aug 2026 - present"]}],gA=[{id:"ywca",employer:"YWCA Central Massachusetts",role:"Lifeguard, Gym Instructor and Swim Instructor",type:"Part-time",start:"2021-08",end:"2022-06",place:"Worcester, Massachusetts",roles:[{title:"Lifeguard",start:"2021-08",end:"2022-06",place:"Worcester, Massachusetts"},{title:"Swim Instructor",start:"2021-09",end:"2022-06"},{title:"Gym Instructor",start:"2021-12",end:"2022-06",place:"Worcester, Massachusetts"}],description:"Guarded open-swim and lesson hours at a community pool and performed three lifesaving interventions.",aboutLabel:"YWCA",aboutUrl:"https://ywcacm.org/",about:"Lifeguard, Swim and Gym Instructor, Aug 2021 - Jun 2022"},{id:"untitled",employer:"Untitled LLC",role:"Co-Founder and Chief Logistics Officer",type:"Self-employed",start:"2023-12",end:"2026-05",place:"Boston, Massachusetts",mode:"On-site",description:"Co-founded an underground arts collective that secured venues, sponsors and studio space and produced sold-out fashion shows and performances.",bullets:["Managed cross-functional teams and handled legal and financial strategy.","Coordinated security and harm reduction and raised funds for underrepresented artists.","Inducted into the Honos Civicus Society for the work."],aboutLabel:"Untitled",about:"Co-Founder, Dec 2023 - May 2026"},{id:"cyvl-community",employer:"Cyvl",role:"Community Team Coordinator",type:"Community",start:"2025-09",end:"2026-08",place:"Somerville, Massachusetts",description:"Taught the Infrastructure Intelligence sessions of the Public Innovation Institute and Cyvl Summer Innovation Program and built outreach to university and data communities.",aboutLabel:"CYVL",aboutUrl:"https://www.cyvl.com/",about:"Community Team Coordinator, Sep 2025 - Aug 2026"}],_A=[{id:"wpi-bs",aboutVar:"undergrad",degree:"B.S. in Computer Science",degreeShort:"B.S. in CS",degreeUrl:"https://www.wpi.edu/academics/study/computer-science-bs",school:"WPI",schoolUrl:"https://www.wpi.edu/",start:"2021-08",end:"2023-12",gpa:"3.8/4.0",notes:"Graduated with distinction."},{id:"tufts-ms",aboutVar:"grad_1",degree:"M.S. in Computer Science: Human-Robot Interaction",degreeShort:"M.S. in CS:HRI",degreeUrl:"https://engineering.tufts.edu/cs/current-students/graduate/ms-human-robot-interaction",school:"Tufts",schoolUrl:"https://www.tufts.edu/",start:"2024-09",end:"2025-05",gpa:"3.8/4.0"},{id:"nyu-phd",aboutVar:"grad_2",degree:"Ph.D. in Urban Systems",degreeShort:"Ph.D. in Urban Systems",degreeUrl:"https://engineering.nyu.edu/academics/programs/urban-systems-phd",school:"NYU",schoolUrl:"https://www.nyu.edu/",start:"2026-09",end:null,gpa:"4.0/4.0",notes:"Advised by Dr. Debra Laefer, Urban Modeling Group. Thesis: Quantify, Standardize, Mitigate: Uncertainty in 3D Models of Urban Environments for Autonomous Decision-Making."}],vA=[{id:"scps-workshop",title:"State-Wise Constrained Policy Shaping for Zero-Shot Runtime Behavior Steering",authors:"T. Howell, P. Bui, R. McPherson, V. Sarathy",venue:"AAAI-26 Workshop on AI Governance (AIGOV)",venueUrl:"https://aigovernance.github.io/",place:"Singapore",year:"2026",status:"Published. Oral.",projectId:"metrics-driven-safe-rl-for-ai-driving",lines:[["State-Wise Constrained Policy Shaping for"],["Zero-Shot Runtime Behavior Steering"],["T. Howell, P. Bui, R. McPherson, V. Sarathy"],[{text:"AAAI-26 Workshop on AI Governance (AIGOV)",href:"https://aigovernance.github.io/"}],["Singapore, 2026. Oral."],["Collisions fell 97% in-distribution and 99% zero-shot."]]},{id:"scps-full",title:"State-Wise Constrained Policy Shaping for Runtime Normative Supervision",year:"2026",status:"Manuscript",projectId:"metrics-driven-safe-rl-for-ai-driving",lines:[["State-Wise Constrained Policy Shaping for"],["Runtime Normative Supervision"],["Full-paper manuscript that extends the AIGOV workshop paper."]]},{id:"scoring-rules",title:"Scoring Rules Certify Reporting, Not Seeking: A Dilemma for Level-Based Rewards in Sequential, Embodied Perception",authors:"P. Bui",venue:"IROS 2026 Full-Shift Robot Co-Workers workshop (non-archival)",place:"Pittsburgh",year:"2026",status:"Poster",lines:[["Scoring Rules Certify Reporting, Not Seeking:"],["A Dilemma for Level-Based Rewards in Sequential,"],["Embodied Perception"],["P. Bui"],["Poster, ",{text:"IROS 2026 Full-Shift Robot Co-Workers",href:"https://openreview.net/forum?id=y5JAU3DwZc"}],["workshop (non-archival), Pittsburgh."],["Proper scoring rules reward honest reporting, not seeking."]]},{id:"civic-honesty",title:"Do Agents Disclose What the Data Cannot Support? A Live-Data Benchmark for Abstention, Measurement-Uncertainty Caveats, and Missingness Disclosure over Municipal Open Data",authors:"P. Bui",year:"2026",status:"Under review at ACM FAccT 2027",projectId:"civic-honesty-benchmark",lines:[["Do Agents Disclose What the Data Cannot Support?"],["A Live-Data Benchmark for Abstention,"],["Measurement-Uncertainty Caveats, and Missingness"],["Disclosure over Municipal Open Data"],["P. Bui, 2026. Under review at ACM FAccT 2027."],["Code and data: ",{text:"civic-honesty-benchmark",href:"https://github.com/phbui/civic-honesty-benchmark"}],["Ten model settings from six families carry a prompted caveat"],["on 100% of answers and disclose a findable defect on 0% to 32%."]]},{id:"gailbot-icca",title:"GailBot: A PyPI-Distributed Transcription Pipeline for Conversation-Analytic Research",authors:"Lab demonstration with S. Albert, U. Muhammad, J.P. de Ruiter",venue:"ICCA-26 workshop, Using AI within CA Workflows",place:"University of Alberta",year:"2026",status:"Lab demonstration",projectId:"human-interaction-lab-gailbot",lines:[["GailBot: A PyPI-Distributed Transcription Pipeline"],["for Conversation-Analytic Research"],["Lab demonstration with S. Albert, U. Muhammad,"],["and J.P. de Ruiter."],["ICCA-26 workshop, University of Alberta."]]},{id:"pavement-rttm",title:"Regression to the Mean in Municipal Pavement Condition Panels: Why Year-over-Year Change Overstates Condition-Dependent Deterioration",authors:"P. Bui",year:"2026",status:"Manuscript",lines:[["Regression to the Mean in Municipal Pavement"],["Condition Panels: Why Year-over-Year Change"],["Overstates Condition-Dependent Deterioration"],["P. Bui, 2026. Sole-author manuscript."]]}],xA=[{id:"tandon-fellowship",title:"School of Engineering Ph.D. Fellowship",org:"NYU Tandon School of Engineering",date:"2026",detail:"Doctoral fellowship from the Tandon School of Engineering."},{id:"dep-etl",title:"NYC DEP Environmental Technology Lab Challenge",org:"Cyvl",date:"2026",detail:"Cyvl's winning submission to the Environmental Technology Lab Challenge, selected to the 2026 cohort."},{id:"honos-civicus",title:"Honos Civicus Society",org:"Tufts",date:"2025",detail:"Inducted into the Honos Civicus Society of the Jonathan M. Tisch College of Civic Life for civic impact through Untitled LLC."},{id:"upe",title:"Upsilon Pi Epsilon",org:"WPI",date:"2021-2023",detail:"Inducted into the Computer Science honor society."}],ld="https://www.linkedin.com/in/phi-bui/",MA=[{id:"gestalt-memory",title:"Gestalt",track:"academic",image:"gestaltCore",link:"https://github.com/phbui/gestalt-memory",text:"Local search over Markdown notes for coding agents. Dense vectors in SQLite with an optional reranker, scored on three public BEIR datasets.",dates:"2026",organization:"Independent project",tags:["retrieval","agent memory","benchmark"],long:"A Markdown knowledge base for Claude Code and Cursor, searched by stella_en_400M_v5 dense vectors in SQLite with BM25 as the lexical fallback and an optional Qwen3-Reranker-0.6B rerank, plus session hooks and skills. On three public BEIR benchmarks it scores nDCG@10 of 0.794 on SciFact, 0.422 on NFCorpus and 0.572 on FiQA, reported with 95% bootstrap intervals and paired permutation tests. Apache-2.0, with code, per-query results, a one-command rerun and a Zenodo DOI (10.5281/zenodo.23324594)."},{id:"human-interaction-lab-gailbot",title:"Human Interaction Lab: GailBot",track:"academic",image:"hilab",link:"https://www.gailbot.ai/",text:"PyPI-distributed transcription pipeline for conversation analysis. I led its back-end overhaul.",dates:"Jan 2025 - May 2025",organization:"Tufts University",tags:["Python","Docker","REST","PostgreSQL","React"],publicationId:"gailbot-icca",long:"GailBot adds Jeffersonian annotations for silences, overlaps, speech rate and laughter to speech-to-text transcripts. It uses a Docker-based plugin pipeline, cross-platform APIs and a CLI so researchers can build and deploy their own analysis modules. I became lead engineer of the back-end team."},{id:"llms-can-be-judgy-too",title:"LLMs Can Be Judgy Too",track:"academic",image:"tufts",link:"https://www.are.na/block/36403350",text:"Fine‑tuned LLMs can proxy human reward in PPO for facial expression RL, boosting accuracy and reducing labeling vs pure human feedback.",dates:"Dec 2024 - May 2025",organization:"Tufts University",course:"CS 138: Reinforcement Learning",tags:["PPO","LLM","reward modeling"],long:"A PPO framework that uses a fine-tuned LLM as a proxy human reward to guide an agent in generating facial Action Unit expressions for narrative characters. We compared human feedback only, LLM reward only and a hybrid under a fixed feedback budget, and evaluated them on 30 narrative situations with a blinded survey of twelve participants."},{id:"metrics-driven-safe-rl-for-ai-driving",title:"Metrics-Driven Safe RL",track:"academic",image:"tufts",link:"https://www.are.na/block/36445938",text:"A non-learned supervisor that enforces safety norms on DQN agents in HighwayEnv, built for an ethics course. The improved version is the workshop paper listed under Publications and Presentations.",dates:"Jan 2025 - May 2025",organization:"Tufts University",course:"CS 239: Ethics for AI Robotics and HRI",contributors:["Thomas Howell","Robert McPherson"],tags:["safe RL","DQN","HighwayEnv","normative supervision"],publicationId:"scps-workshop",long:"A metrics-driven normative supervisor that augments a Deep Q-Network agent. It is a non-learned policy layer in HighwayEnv with quantitative norms for speeding, tailgating, sudden braking and safe lane changes, and it corrects unsafe actions at runtime. The paper is listed under Publications and Presentations."},{id:"civic-honesty-benchmark",title:"Civic Honesty Benchmark",track:"academic",image:"hami",link:"https://github.com/phbui/civic-honesty-benchmark",text:"A live-data benchmark over a municipal open-data API, run on ten model settings from six families with the evaluation environment as a factor. The dataset and 44,541 logged episodes are public (v2.2.0). The paper is listed under Publications and Presentations.",dates:"Aug to Oct 2026",organization:"Independent research",tags:["LLM evaluation","open data","benchmark"],publicationId:"civic-honesty"},{id:"caption-enrichment-for-neurodivergent-users",title:"Caption Enrichment",track:"academic",image:"tufts",text:"LLM-augmented captions add tone, intent, emotion cues to audio subtitles, improving comprehension, reducing cognitive load for neurodivergent users.",dates:"Jan 2025 - May 2025",organization:"Tufts University",course:"CS 150: Special Topics, HCI for Disability",contributors:["Cheyanne","Katharine"],tags:["Mistral-7B","WebSocket","accessibility","Chromium extension"],long:"A real-time video captioning extension that uses a quantized Mistral-7B model to enrich transcripts with tone, sentiment and intent over a low-latency WebSocket pipeline. We ran two pilot studies with eight university students and three neurodivergent participants."},{id:"sphero-swarm-framework",title:"Sphero Swarm Framework",track:"academic",image:"tufts",link:"https://www.are.na/block/33345533",text:"A framework for Sphero swarm navigation using probabilistic methods and computer vision, developed for Tufts' human-robot interaction research.",dates:"Sep 2024 - Dec 2024",organization:"Tufts University",course:"CS 141: Probabilistic Robotics",tags:["Monte Carlo Localization","PRM","computer vision","swarms"],long:"A swarm navigation framework for Sphero Bolt robots. Monte Carlo Localization and Probabilistic Roadmaps use an overhead camera for real-time localization, mapping and obstacle detection, with feedback-driven trajectory adjustments for collision-free navigation on low-cost hardware."},{id:"robot-system-investigations",title:"Robot System Investigations",track:"academic",image:"tufts",link:"https://www.are.na/block/33345530",text:"Explored human preferences in manual vs autonomous control of Sphero robots, emphasizing trust and adaptability in navigation systems.",dates:"Sep 2024 - Dec 2024",organization:"Tufts University",course:"CS 133: Human-Robot Interaction",contributors:["Ju-Hung"],tags:["HRI","user study","Sphero Bolt"],long:"A study built on the Sphero swarm framework. Participants navigated obstacle courses by hand or watched autonomous navigation, which shows how much users value trust and control."},{id:"worcester-permitpro",title:"Worcester PermitPro",track:"academic",image:"wpi",link:"https://www.are.na/block/26865313",text:"An LLM-driven due-diligence and smart-contract platform for low-income housing in Worcester, built for WPI's Major Qualifying Project. The City of Worcester now operates it.",dates:"Aug 2023 - Dec 2023",organization:"Worcester Polytechnic Institute",course:"Major Qualifying Project",contributors:["Hasan","Jack","6 others"],tags:["GIS","LLM","blockchain","PostgreSQL","React"],long:"Built with the City of Worcester's Chief Development Officer to streamline land acquisition, zoning approval and financing for low-income housing. It joins GIS layers and open municipal data behind a real-time tracking interface and publishes records to a blockchain. A homeless shelter and rehabilitation clinic broke ground in record time as a result."},{id:"nitrocycle",title:"NitroCycle",track:"academic",image:"wpi",link:"https://github.com/IQP-NCPOGD/nitrocycle",text:"An augmented reality game about nitrogen cycles in farming made for Boys & Girls Club for the WPI's Interactive Qualifying Project program.",dates:"Oct 2022 - Mar 2023",organization:"Worcester Polytechnic Institute",course:"Interactive Qualifying Project, with the Boys & Girls Club of Fitchburg and Leominster",contributors:["Ethan","Hasan","3 others"],tags:["AR","game design","product management"],long:"An incremental augmented reality game about nitrogen fixation, sponsored by the Boys and Girls Club and the WPI STEM Education Center. I was the product manager and designed the interface, gameplay and mechanics, and I built front-end features."},{id:"ai-architecture-for-storytelling",title:"AI Architecture for Storytelling",track:"academic",image:"chatgpt",link:"https://www.are.na/block/33237601",text:"An AI-driven architecture for immersive storytelling, integrating procedural generation, large language models, and player behavior modeling."},{id:"chatgpt-how-do-i-design",title:"ChatGPT, How Do I Design?",track:"academic",image:"chatgpt",link:"https://www.are.na/block/26865380",text:"This paper advocates for harmonious human-AI co-creation in creativity, acknowledging benefits, challenges, and ethics.",dates:"Mar 2023 - May 2023",organization:"Worcester Polytechnic Institute",course:"Humanities and Arts capstone, Love, Death, and Robots",contributors:["Yunus Doğan"],tags:["ethics","generative AI","design"],long:"A capstone paper titled How Do I Design? Integrating Modern Generative AI into the Design Process. It weighs the ethical, societal and creative challenges of co-creating with AI and argues for human oversight and multidisciplinary collaboration. Professor Yunus Telliel mentored the work."},{id:"medical-service-request-system",title:"Medical Service Request System",track:"academic",image:"mgbwh",link:"https://github.com/phbui/BWH-Medical-Service-Request-System",text:"A medical service request system (MSRS) made for Brigham and Women's Hospital (BWH) during WPI's Software Engineering course.",dates:"Mar 2022 - Apr 2022",organization:"Worcester Polytechnic Institute",course:"CS3733: Software Engineering",contributors:["Ethan","Caleb","6 others"],tags:["Java","Agile","UML"],long:"An eleven-person team built a medical equipment tracking and workflow application with a hospital dashboard, a floor map editor and several service request modules. I wrote the front end and part of the back end, designed the special feature subsystems with UML diagrams and led the interactive visual simulation subgroup. We delivered it in eight weeks."},{id:"untitled",title:"Untitled",track:"misc",image:"untitled",text:"A website I made for Untitled LLC, the underground arts collective I co-founded in Boston, MA."},{id:"tarot-cards",title:"Tarot Cards",track:"misc",image:"tarot",link:"https://objectivephi.github.io/",text:"A little tarot card reader I made on my downtime at work."},{id:"main-era",title:"Main Era",track:"misc",image:"mainEra",link:"https://main-era.github.io/",text:"A website I made for a Boston-based, indie punk band."},{id:"haven",title:"Haven",track:"misc",image:"tufts",link:"https://www.are.na/block/26865372",text:"A live map for anonymous incident reporting and resource location. It won 1st place in the Health/Wellness category at the Tufts Producthon Sprint 2024.",dates:"Feb 2024",organization:"Tufts University",course:"Tufts Producthon Sprint 2024",contributors:["William","Alice"],tags:["hackathon","maps","harm reduction"],long:"A map that doubles as a harm reduction resource locator, for example where to get Narcan or Plan B, and a heatmap of anonymously reported incidents. It gives college students a safe way to warn their community and helps victims speak up."},{id:"bu-barbell-collab",title:"BU Barbell x WPI Powerlifting",track:"misc",image:"wpi",link:ld,text:"A collaborative lift with BU Barbell at Cambridge Strength & Conditioning, organized to build community among the powerlifting teams of Massachusetts.",dates:"Mar 2023 - Apr 2023",organization:"Worcester Polytechnic Institute",contributors:["Abe","Diyar","2 others"],long:"I corresponded with BU Barbell representatives to organize the lift and worked with the WPI Powerlifting executive board on transportation from Worcester to Boston."},{id:"powerlifting-empowerment-workshop",title:"Empowerment Workshop",track:"misc",image:"wpi",link:ld,text:"A panel of nationally ranked feminine-presenting powerlifters, built to welcome newcomers to powerlifting and fitness.",dates:"Mar 2023 - Apr 2023",organization:"Worcester Polytechnic Institute",contributors:["Giovanni","Celeste","2 others"]}],cd=[{key:"email",text:"phi.bui@nyu.edu",href:"mailto:phi.bui@nyu.edu"},{key:"linkedin",text:"phi-bui",href:"https://www.linkedin.com/in/phi-bui/"},{key:"github",text:"phbui",href:"https://github.com/phbui"}],SA=(i,e)=>`${i.slice(0,4)}-${e?e.slice(0,4):"present"}`,EA=({refs:i})=>{const e=yt.useCallback(a=>l=>{l.preventDefault();const{current:u}=a;u?window.scrollTo({top:u.offsetTop-window.innerHeight/2+u.offsetHeight*3,behavior:"smooth"}):console.warn("Ref is not attached to an element:",a)},[]),t=[{label:"home",ref:i.homeRef},{label:"projects",ref:i.projectsRef},{label:"about",ref:i.aboutRef},{label:"contact",ref:i.contactRef}],s=$i.pages.map(a=>({label:a.label.toLowerCase(),href:a.href}));return le.jsxs("div",{className:"accentLine",children:[t.map((a,l)=>le.jsx("pre",{className:"preText",children:le.jsx("a",{onClick:e(a.ref),className:"navBar",children:le.jsx(yr,{text:a.label})})},l)),s.map(a=>le.jsx("pre",{className:"preText",children:le.jsx("a",{href:a.href,target:"_blank",rel:"noopener noreferrer",className:"navBar",children:le.jsx(yr,{text:a.label})})},a.label))]})},yA=({children:i})=>{const[e,t]=yt.useState(0),s=u=>{u.stopPropagation(),t(c=>(c+1)%i.length)},a=u=>{u.stopPropagation(),t(c=>c===0?i.length-1:c-1)},l=(u,c)=>{u.stopPropagation(),t(c)};return le.jsxs(le.Fragment,{children:[le.jsx("button",{className:"carousel-button prev",onClick:a,children:"❮"}),le.jsx("div",{className:"carousel-content",children:i.map((u,c)=>le.jsx("div",{className:`carousel-item ${c===e?"active":""}`,children:u},c))}),le.jsx("button",{className:"carousel-button next",onClick:s,children:"❯"}),le.jsx("div",{className:"carousel-indicators",children:i.map((u,c)=>le.jsx("span",{className:`indicator ${c===e?"active":""}`,onClick:d=>l(d,c)},c))})]})},TA=({img:i,title:e,link:t,text:s,download:a})=>le.jsxs("div",{className:"projectItem",children:[t?le.jsx("a",{href:t,download:a,children:le.jsx("img",{className:"projectIMG",src:i})}):le.jsx("img",{className:"projectIMG",src:i}),le.jsxs("div",{className:"projectTextHolder",children:[le.jsx("pre",{className:"preText projectText",children:t?le.jsx("a",{href:t,download:a,children:le.jsx(yr,{text:e})}):e}),le.jsx("pre",{className:"preText projectText",children:s})]})]}),bA="/archive/robot/assets/chatgpt-oT1QLtnR.jpg",AA="/archive/robot/assets/wpi-DVbrRB4v.jpg",wA="/archive/robot/assets/mgbwh-CSX1VXj4.jpg",RA="/archive/robot/assets/main-era-CLGdNX68.jpg",CA="/archive/robot/assets/untitled-CIVNQ3L_.jpg",LA="/archive/robot/assets/tarot-CUvB3Tmr.jpg",PA="/archive/robot/assets/tufts-Cy396Adh.jpg",UA="/archive/robot/assets/hilab-DA8gS6yu.jpg",IA="/archive/robot/assets/hami-DII_fnGl.jpg",DA="/archive/robot/assets/gestalt-memory-CeH5HdQe.png",NA="/archive/robot/assets/Philip%20Bui%20-%20CV-DWQNk0_n.pdf",FA={chatgpt:bA,wpi:AA,mgbwh:wA,mainEra:RA,untitled:CA,tarot:LA,tufts:PA,hilab:UA,hami:IA,gestaltCore:DA},OA={cv:NA},ud=({className:i,title:e,track:t})=>le.jsxs("div",{className:`section ${i}`,children:[le.jsx("pre",{className:"section-title",children:e}),le.jsx("div",{className:"carousel-container",children:le.jsx(yA,{children:MA.filter(s=>s.track===t).map(s=>le.jsx(TA,{img:FA[s.image],title:s.title,link:s.link,text:s.text},s.id))})})]}),BA=()=>le.jsxs("div",{className:"projects-container",children:[le.jsx(ud,{className:"academic-section",title:"Academic",track:"academic"}),le.jsx(ud,{className:"miscellaneous-section",title:"Miscellaneous",track:"misc"})]}),zA=i=>{yt.useLayoutEffect(()=>{const e=i.current&&i.current.parentElement;if(!e)return;const s=document.createElement("canvas").getContext("2d"),a=()=>{let u=0;for(const p of e.querySelectorAll(":scope > pre")){const g=document.createRange();g.selectNodeContents(p);const _=g.getBoundingClientRect().width,M=getComputedStyle(p);s.font=`${M.fontWeight} ${M.fontSize} ${M.fontFamily}`;const y=s.measureText("<").width,b=p.querySelectorAll(".links").length,v=p.querySelectorAll(".links:hover").length;u=Math.max(u,_-v*y+b*y)}const c=getComputedStyle(e),d=c.boxSizing==="border-box"?parseFloat(c.paddingLeft)+parseFloat(c.paddingRight)+parseFloat(c.borderLeftWidth)+parseFloat(c.borderRightWidth):0,h=window.innerWidth<=480?window.innerWidth*.92:1/0;e.style.minWidth=`${Math.ceil(Math.min(u+d,h))}px`};a();const l=new MutationObserver(u=>{u.some(d=>{const h=d.target.nodeType===1?d.target:d.target.parentElement;return!(h&&h.closest(".links"))})&&a()});return l.observe(e,{childList:!0,subtree:!0}),window.addEventListener("resize",a),()=>{l.disconnect(),window.removeEventListener("resize",a),e.style.minWidth=""}},[i])},Wd=({items:i})=>(Array.isArray(i)?i:[i]).map((e,t)=>typeof e=="string"?e:le.jsx("a",{href:e.href,children:le.jsx(yr,{text:e.text})},t)),cs=({href:i,text:e,download:t})=>le.jsx("a",{href:i,download:t,children:le.jsx(yr,{text:e})}),Ws=({name:i,pad:e="",children:t})=>{const[s,a]=yt.useState(!1),l=()=>a(u=>!u);return le.jsxs(le.Fragment,{children:[le.jsxs("pre",{children:[" ","  const ",le.jsx("span",{className:"arrayToggle",role:"button",tabIndex:0,"aria-expanded":s,onClick:l,onKeyDown:u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),l())},children:le.jsx(yr,{text:i})})," = () => {"+(s?e:""),s?"":" [...] };"]}),s&&le.jsxs(le.Fragment,{children:[le.jsxs("pre",{children:[" ","    return ["]}),t,le.jsxs("pre",{children:[" ","    ];"]}),le.jsxs("pre",{children:[" ","  };"]})]})]})},oc=({list:i,lastComma:e})=>i.map((t,s)=>le.jsxs("pre",{children:[" ","      {",t.aboutUrl?le.jsx(cs,{href:t.aboutUrl,text:t.aboutLabel}):le.jsx(yr,{text:t.aboutLabel}),": '",le.jsx(Wd,{items:t.about}),"'}"+(s<i.length-1||e?",":"")]},t.id)),GA=()=>{const i=yt.useRef(null);return zA(i),le.jsxs(le.Fragment,{children:[le.jsx("pre",{ref:i,children:`const About = (${$i.aboutVar}) => {`}),$i.documents.map(e=>le.jsxs("pre",{children:[`  const ${e.id} = fetch('`,le.jsx(cs,{href:OA[e.file],text:e.label,download:e.download}),"');"]},e.id)),$i.pages.map(e=>le.jsxs("pre",{children:[`  const ${e.id} = fetch('`,le.jsx(cs,{href:e.href,text:e.label}),"');"]},e.id)),_A.map((e,t)=>le.jsxs("pre",{children:[t===0?`
`:"",`  let ${e.aboutVar} = '`,le.jsx(cs,{href:e.degreeUrl,text:e.degreeShort})," @ ",le.jsx(cs,{href:e.schoolUrl,text:e.school}),` (${SA(e.start,e.end)})';`]},e.id)),le.jsx("br",{}),le.jsx(Ws,{name:"industry_experience",pad:"           ",children:le.jsx(oc,{list:pA,lastComma:!1})}),le.jsx("br",{}),le.jsx(Ws,{name:"research_experience",children:le.jsx(oc,{list:mA,lastComma:!0})}),le.jsx("br",{}),le.jsx(Ws,{name:"community_experience",children:le.jsx(oc,{list:gA,lastComma:!0})}),le.jsx("br",{}),le.jsx(Ws,{name:"publications_presentations",children:vA.map(e=>le.jsxs(yt.Fragment,{children:[e.lines.map((t,s)=>le.jsxs("pre",{children:[s===0?"      {'":"        ",le.jsx(Wd,{items:t}),s===e.lines.length-1?"'},":""]},s)),le.jsx("br",{})]},e.id))}),le.jsx("br",{}),le.jsx(Ws,{name:"honors_awards",children:xA.map(e=>le.jsxs("pre",{children:["      '",`${e.title}, ${e.org}, ${e.date}`,"',"]},e.id))}),le.jsx("pre",{children:"}"})]})},HA=()=>le.jsxs(le.Fragment,{children:[le.jsxs("pre",{children:["const Contact = {            "," "]}),cd.map((i,e)=>le.jsxs("pre",{children:[`  {${i.key}: `,le.jsx(cs,{href:i.href,text:i.text}),"}"+(e<cd.length-1?",":"")]},i.key)),le.jsx("pre",{children:"}"})]}),VA=()=>{const i=yt.useRef(null),e=yt.useRef(null),t=yt.useRef(null),s=yt.useRef(null),[a,l]=yt.useState(!1);return yt.useEffect(()=>{i.current&&e.current&&t.current&&s.current&&l(!0)},[i,e,t,s]),le.jsxs("div",{className:"mainContainer",children:[le.jsx("div",{className:"background"}),a&&le.jsx(EA,{refs:{homeRef:i,projectsRef:e,aboutRef:t,contactRef:s}}),le.jsx("div",{className:"canvasHolder",children:le.jsx(dA,{})}),le.jsxs("div",{className:"accentHolder",children:[le.jsx("div",{className:"topLeft",children:le.jsx("p",{className:"accentText verticalText",children:"+---|=============-"})}),le.jsx("div",{className:"topLeft",children:le.jsx("p",{className:"accentText",children:"+---|=============-"})}),le.jsx("div",{className:"bottomRight rightSword",children:le.jsx("p",{className:"accentText verticalText",children:"-=============|---+"})}),le.jsx("div",{className:"bottomRight",children:le.jsx("p",{className:"accentText",children:"-=============|---+"})})]}),le.jsx("div",{ref:i,className:"textBox",style:{margin:"0 25vw 10vh 0"},children:$i.greeting.map(u=>le.jsx("pre",{children:u},u))}),le.jsx("div",{ref:e,className:"textBox",style:{margin:"0 15vw -25vh 0"},children:le.jsx("pre",{children:$i.sections.projects})}),le.jsx(BA,{}),le.jsx("div",{ref:t,className:"textBox",style:{margin:"10vh 30vw 5vh 0"},children:le.jsx("pre",{children:$i.sections.about})}),le.jsx("div",{className:"textBox aboutCode",style:{margin:"0 -12.5vw 10vh 0"},children:le.jsx(GA,{})}),le.jsx("div",{ref:s,className:"textBox",style:{margin:"0 32.5vw 10vh 0"},children:le.jsx("pre",{children:$i.sections.contact})}),le.jsx("div",{className:"textBox",children:le.jsx(HA,{})})]})};export{VA as default};
