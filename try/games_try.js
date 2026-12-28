var GAMES3D=(()=>{var Ga=Object.defineProperty;var nd=Object.getOwnPropertyDescriptor;var id=Object.getOwnPropertyNames;var sd=Object.prototype.hasOwnProperty;var rd=(n,t)=>{for(var e in t)Ga(n,e,{get:t[e],enumerable:!0})},od=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of id(t))!sd.call(n,s)&&s!==e&&Ga(n,s,{get:()=>t[s],enumerable:!(i=nd(t,s))||i.enumerable});return n};var ad=n=>od(Ga({},"__esModule",{value:!0}),n);var cv={};rd(cv,{TOYS:()=>cs,arena:()=>vh,balance:()=>hh,curl:()=>Lf,escape:()=>Qf,ice:()=>_h,lay:()=>ph,lounge:()=>ed,machine:()=>dh,pair:()=>Df,poe:()=>Af,push:()=>Ef,read:()=>mh,slam:()=>yf,spin:()=>Cf,stack:()=>Mf,tally:()=>Na,toy:()=>Sf,wish:()=>Uf});var ld=0,Ch=1,cd=2;var Hu=1,ao=2,Ai=3,Qi=0,yn=1,ze=2,Ki=0,or=1,Bn=2,Rh=3,Ph=4,hd=5,_s=100,ud=101,fd=102,dd=103,pd=104,md=200,gd=201,xd=202,vd=203,El=204,Al=205,yd=206,_d=207,Md=208,bd=209,wd=210,Sd=211,Td=212,Ed=213,Ad=214,Cl=0,Rl=1,Pl=2,hr=3,Il=4,Ll=5,Dl=6,Ul=7,Gu=0,Cd=1,Rd=2,ji=0,Pd=1,Id=2,Ld=3,lo=4,Dd=5,Ud=6,zd=7;var Wu=300,ur=301,fr=302,Ss=303,zl=304,wa=306,ni=1e3,bs=1001,Nl=1002,kn=1003,Nd=1004;var _o=1005;var di=1006,Wa=1007;var ws=1008;var Ii=1009,Xu=1010,qu=1011,Yr=1012,Kc=1013,Ts=1014,pi=1015,co=1016,jc=1017,Qc=1018,dr=1020,$u=35902,Yu=1021,Zu=1022,ei=1023,Ku=1024,ju=1025,ar=1026,pr=1027,Jc=1028,th=1029,Qu=1030,eh=1031;var nh=1033,jo=33776,Qo=33777,Jo=33778,ta=33779,Fl=35840,Ol=35841,kl=35842,Bl=35843,Vl=36196,Hl=37492,Gl=37496,Wl=37808,Xl=37809,ql=37810,$l=37811,Yl=37812,Zl=37813,Kl=37814,jl=37815,Ql=37816,Jl=37817,tc=37818,ec=37819,nc=37820,ic=37821,ea=36492,sc=36494,rc=36495,Ju=36283,oc=36284,ac=36285,lc=36286;var na=2300,cc=2301,Xa=2302,Ih=2400,Lh=2401,Dh=2402;var Fd=3200,Od=3201;var tf=0,kd=1,Yi="",ge="srgb",Sr="srgb-linear",Sa="linear",Ie="srgb";var ks=7680;var Uh=519,Bd=512,Vd=513,Hd=514,ef=515,Gd=516,Wd=517,Xd=518,qd=519,hc=35044;var zh="300 es",Ci=2e3,ia=2001,Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qa=Math.PI/180,sa=180/Math.PI;function Ri(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function gn(n,t,e){return Math.max(t,Math.min(e,n))}function $d(n,t){return(n%t+t)%t}function $a(n,t,e){return(1-e)*n+e*t}function fi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var St=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],p=i[2],d=i[5],g=i[8],y=s[0],m=s[3],u=s[6],w=s[1],_=s[4],x=s[7],I=s[2],E=s[5],L=s[8];return r[0]=o*y+a*w+l*I,r[3]=o*m+a*_+l*E,r[6]=o*u+a*x+l*L,r[1]=c*y+f*w+h*I,r[4]=c*m+f*_+h*E,r[7]=c*u+f*x+h*L,r[2]=p*y+d*w+g*I,r[5]=p*m+d*_+g*E,r[8]=p*u+d*x+g*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=f*o-a*c,p=a*l-f*r,d=c*r-o*l,g=e*h+i*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=h*y,t[1]=(s*c-f*i)*y,t[2]=(a*i-s*o)*y,t[3]=p*y,t[4]=(f*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ya.makeScale(t,e)),this}rotate(t){return this.premultiply(Ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ya=new ae;function nf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yd(){let n=Zr("canvas");return n.style.display="block",n}var Nh={};function Hr(n){n in Nh||(Nh[n]=!0,console.warn(n))}function Zd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Kd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(n.r=Pi(n.r),n.g=Pi(n.g),n.b=Pi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(n.r=lr(n.r),n.g=lr(n.g),n.b=lr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Yi?Sa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fh=[.64,.33,.3,.6,.15,.06],Oh=[.2126,.7152,.0722],kh=[.3127,.329],Bh=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[Sr]:{primaries:Fh,whitePoint:kh,transfer:Sa,toXYZ:Bh,fromXYZ:Vh,luminanceCoefficients:Oh,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:Fh,whitePoint:kh,transfer:Ie,toXYZ:Bh,fromXYZ:Vh,luminanceCoefficients:Oh,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}});var Bs,uc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bs===void 0&&(Bs=Zr("canvas")),Bs.width=t.width,Bs.height=t.height;let i=Bs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qd=0,ra=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Za(s[o].image)):r.push(Za(s[o]))}else r=Za(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Za(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jd=0,An=class n extends Ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=bs,s=bs,r=di,o=ws,a=ei,l=Ii,c=n.DEFAULT_ANISOTROPY,f=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ri(),this.name="",this.source=new ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ni:t.x=t.x-Math.floor(t.x);break;case bs:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ni:t.y=t.y-Math.floor(t.y);break;case bs:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Wu;An.DEFAULT_ANISOTROPY=1;var Ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],p=l[1],d=l[5],g=l[9],y=l[2],m=l[6],u=l[10];if(Math.abs(f-p)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+p)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,x=(d+1)/2,I=(u+1)/2,E=(f+p)/4,L=(h+y)/4,A=(g+m)/4;return _>x&&_>I?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=L/i):x>I?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=A/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=L/r,s=A/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(p-f)*(p-f));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-y)/w,this.z=(p-f)/w,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends Ji{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new An(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ra(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},oa=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],p=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(h!==y||l!==p||c!==d||f!==g){let m=1-a,u=l*p+c*d+f*g+h*y,w=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let I=Math.sqrt(_),E=Math.atan2(I,u*w);m=Math.sin(m*E)/I,a=Math.sin(a*E)/I}let x=a*w;if(l=l*m+p*x,c=c*m+d*x,f=f*m+g*x,h=h*m+y*x,m===1-a){let I=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=I,c*=I,f*=I,h*=I}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+f*h+l*d-c*p,t[e+1]=l*g+f*p+c*h-a*d,t[e+2]=c*g+f*d+a*p-l*h,t[e+3]=f*g-a*h-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),h=a(r/2),p=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*f*h+c*d*g,this._y=c*d*h-p*f*g,this._z=c*f*g+p*d*h,this._w=c*f*h-p*d*g;break;case"YXZ":this._x=p*f*h+c*d*g,this._y=c*d*h-p*f*g,this._z=c*f*g-p*d*h,this._w=c*f*h+p*d*g;break;case"ZXY":this._x=p*f*h-c*d*g,this._y=c*d*h+p*f*g,this._z=c*f*g+p*d*h,this._w=c*f*h-p*d*g;break;case"ZYX":this._x=p*f*h-c*d*g,this._y=c*d*h+p*f*g,this._z=c*f*g-p*d*h,this._w=c*f*h+p*d*g;break;case"YZX":this._x=p*f*h+c*d*g,this._y=c*d*h+p*f*g,this._z=c*f*g-p*d*h,this._w=c*f*h-p*d*g;break;case"XZY":this._x=p*f*h-c*d*g,this._y=c*d*h-p*f*g,this._z=c*f*g+p*d*h,this._w=c*f*h+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],h=e[10],p=i+a+h;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-e)*f)/c,p=Math.sin(e*f)/c;return this._w=o*h+this._w*p,this._x=i*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*f,this.y=i+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ka=new G,Hh=new fn,Di=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mo.copy(i.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),bo.subVectors(this.max,Lr),Vs.subVectors(t.a,Lr),Hs.subVectors(t.b,Lr),Gs.subVectors(t.c,Lr),Hi.subVectors(Hs,Vs),Gi.subVectors(Gs,Hs),ds.subVectors(Vs,Gs);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-ds.z,ds.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,ds.z,0,-ds.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-ds.y,ds.x,0];return!ja(e,Vs,Hs,Gs,bo)||(e=[1,0,0,0,1,0,0,0,1],!ja(e,Vs,Hs,Gs,bo))?!1:(wo.crossVectors(Hi,Gi),e=[wo.x,wo.y,wo.z],ja(e,Vs,Hs,Gs,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},bi=[new G,new G,new G,new G,new G,new G,new G,new G],Qn=new G,Mo=new Di,Vs=new G,Hs=new G,Gs=new G,Hi=new G,Gi=new G,ds=new G,Lr=new G,bo=new G,wo=new G,ps=new G;function ja(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ps.fromArray(n,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),f=i.dot(ps);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var tp=new Di,Dr=new G,Qa=new G,ts=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Dr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(Qa)),this.expandByPoint(Dr.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new G,Ja=new G,So=new G,Wi=new G,tl=new G,To=new G,el=new G,Kr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ja.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(Ja);let r=t.distanceTo(e)*.5,o=-this.direction.dot(So),a=Wi.dot(this.direction),l=-Wi.dot(So),c=Wi.lengthSq(),f=Math.abs(1-o*o),h,p,d,g;if(f>0)if(h=o*l-a,p=o*a-l,g=r*f,h>=0)if(p>=-g)if(p<=g){let y=1/f;h*=y,p*=y,d=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+p*(p+2*l)+c);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ja).addScaledVector(So,p),d}intersectSphere(t,e){wi.subVectors(t.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),f>=0?(r=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-p.z)*h,l=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,l=(t.min.z-p.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,i,s,r){tl.subVectors(e,t),To.subVectors(i,t),el.crossVectors(tl,To);let o=this.direction.dot(el),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);let l=a*this.direction.dot(To.crossVectors(Wi,To));if(l<0)return null;let c=a*this.direction.dot(tl.cross(Wi));if(c<0||l+c>o)return null;let f=-a*Wi.dot(el);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class n{constructor(t,e,i,s,r,o,a,l,c,f,h,p,d,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,f,h,p,d,g,y,m)}set(t,e,i,s,r,o,a,l,c,f,h,p,d,g,y,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=h,u[14]=p,u[3]=d,u[7]=g,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let p=o*f,d=o*h,g=a*f,y=a*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*f,d=l*h,g=c*f,y=c*h;e[0]=p+y*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-g,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*f,d=l*h,g=c*f,y=c*h;e[0]=p-y*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*f,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*f,d=o*h,g=a*f,y=a*h;e[0]=l*f,e[4]=g*c-d,e[8]=p*c+y,e[1]=l*h,e[5]=y*c+p,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*f,e[4]=y-p*h,e[8]=g*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*h+g,e[10]=p-y*h}else if(t.order==="XZY"){let p=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=p*h+y,e[5]=o*f,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*f,e[10]=y*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,i){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Xi.crossVectors(i,Nn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Xi.crossVectors(i,Nn)),Xi.normalize(),Eo.crossVectors(Nn,Xi),s[0]=Xi.x,s[4]=Eo.x,s[8]=Nn.x,s[1]=Xi.y,s[5]=Eo.y,s[9]=Nn.y,s[2]=Xi.z,s[6]=Eo.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],p=i[9],d=i[13],g=i[2],y=i[6],m=i[10],u=i[14],w=i[3],_=i[7],x=i[11],I=i[15],E=s[0],L=s[4],A=s[8],v=s[12],b=s[1],R=s[5],O=s[9],D=s[13],F=s[2],Z=s[6],k=s[10],st=s[14],J=s[3],H=s[7],P=s[11],U=s[15];return r[0]=o*E+a*b+l*F+c*J,r[4]=o*L+a*R+l*Z+c*H,r[8]=o*A+a*O+l*k+c*P,r[12]=o*v+a*D+l*st+c*U,r[1]=f*E+h*b+p*F+d*J,r[5]=f*L+h*R+p*Z+d*H,r[9]=f*A+h*O+p*k+d*P,r[13]=f*v+h*D+p*st+d*U,r[2]=g*E+y*b+m*F+u*J,r[6]=g*L+y*R+m*Z+u*H,r[10]=g*A+y*O+m*k+u*P,r[14]=g*v+y*D+m*st+u*U,r[3]=w*E+_*b+x*F+I*J,r[7]=w*L+_*R+x*Z+I*H,r[11]=w*A+_*O+x*k+I*P,r[15]=w*v+_*D+x*st+I*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],h=t[6],p=t[10],d=t[14],g=t[3],y=t[7],m=t[11],u=t[15];return g*(+r*l*h-s*c*h-r*a*p+i*c*p+s*a*d-i*l*d)+y*(+e*l*d-e*c*p+r*o*p-s*o*d+s*c*f-r*l*f)+m*(+e*c*h-e*a*d-r*o*h+i*o*d+r*a*f-i*c*f)+u*(-s*a*f-e*l*h+e*a*p+s*o*h-i*o*p+i*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=t[9],p=t[10],d=t[11],g=t[12],y=t[13],m=t[14],u=t[15],w=h*m*c-y*p*c+y*l*d-a*m*d-h*l*u+a*p*u,_=g*p*c-f*m*c-g*l*d+o*m*d+f*l*u-o*p*u,x=f*y*c-g*h*c+g*a*d-o*y*d-f*a*u+o*h*u,I=g*h*l-f*y*l-g*a*p+o*y*p+f*a*m-o*h*m,E=e*w+i*_+s*x+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return t[0]=w*L,t[1]=(y*p*r-h*m*r-y*s*d+i*m*d+h*s*u-i*p*u)*L,t[2]=(a*m*r-y*l*r+y*s*c-i*m*c-a*s*u+i*l*u)*L,t[3]=(h*l*r-a*p*r-h*s*c+i*p*c+a*s*d-i*l*d)*L,t[4]=_*L,t[5]=(f*m*r-g*p*r+g*s*d-e*m*d-f*s*u+e*p*u)*L,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*u-e*l*u)*L,t[7]=(o*p*r-f*l*r+f*s*c-e*p*c-o*s*d+e*l*d)*L,t[8]=x*L,t[9]=(g*h*r-f*y*r-g*i*d+e*y*d+f*i*u-e*h*u)*L,t[10]=(o*y*r-g*a*r+g*i*c-e*y*c-o*i*u+e*a*u)*L,t[11]=(f*a*r-o*h*r-f*i*c+e*h*c+o*i*d-e*a*d)*L,t[12]=I*L,t[13]=(f*y*s-g*h*s+g*i*p-e*y*p-f*i*m+e*h*m)*L,t[14]=(g*a*s-o*y*s-g*i*l+e*y*l+o*i*m-e*a*m)*L,t[15]=(o*h*s-f*a*s+f*i*l-e*h*l-o*i*p+e*a*p)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,h=a+a,p=r*c,d=r*f,g=r*h,y=o*f,m=o*h,u=a*h,w=l*c,_=l*f,x=l*h,I=i.x,E=i.y,L=i.z;return s[0]=(1-(y+u))*I,s[1]=(d+x)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(d-x)*E,s[5]=(1-(p+u))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(g+_)*L,s[9]=(m-w)*L,s[10]=(1-(p+y))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let c=1/r,f=1/o,h=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=f,Jn.elements[5]*=f,Jn.elements[6]*=f,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,e.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ci){let l=this.elements,c=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),p=(i+s)/(i-s),d,g;if(a===Ci)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ia)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ci){let l=this.elements,c=1/(e-t),f=1/(i-s),h=1/(o-r),p=(e+t)*c,d=(i+s)*f,g,y;if(a===Ci)g=(o+r)*h,y=-2*h;else if(a===ia)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ws=new G,Jn=new Re,ep=new G(0,0,0),np=new G(1,1,1),Xi=new G,Eo=new G,Nn=new G,Gh=new Re,Wh=new fn,mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ip=0,Xh=new G,Xs=new fn,Si=new Re,Ao=new G,Ur=new G,sp=new G,rp=new fn,qh=new G(1,0,0),$h=new G(0,1,0),Yh=new G(0,0,1),Zh={type:"added"},op={type:"removed"},qs={type:"childadded",child:null},nl={type:"childremoved",child:null},Ze=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new mi,i=new fn,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ae}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis($h,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis($h,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ao.copy(t):Ao.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Ur,Ao,this.up):Si.lookAt(Ao,Ur,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Si),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),qs.child=t,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new G(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new G,Ti=new G,il=new G,Ei=new G,$s=new G,Ys=new G,Kh=new G,sl=new G,rl=new G,ol=new G,al=new Ee,ll=new Ee,cl=new Ee,Zi=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ti.subVectors(s,e),Ti.subVectors(i,e),il.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Ti),l=ti.dot(il),c=Ti.dot(Ti),f=Ti.dot(il),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,d=(c*l-a*f)*p,g=(o*f-a*l)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return al.setScalar(0),ll.setScalar(0),cl.setScalar(0),al.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,i),cl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(ll,r.y),o.addScaledVector(cl,r.z),o}static isFrontFacing(t,e,i,s){return ti.subVectors(i,e),Ti.subVectors(t,e),ti.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ti.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,i),Ys.subVectors(r,i),sl.subVectors(t,i);let l=$s.dot(sl),c=Ys.dot(sl);if(l<=0&&c<=0)return e.copy(i);rl.subVectors(t,s);let f=$s.dot(rl),h=Ys.dot(rl);if(f>=0&&h<=f)return e.copy(s);let p=l*h-f*c;if(p<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector($s,o);ol.subVectors(t,r);let d=$s.dot(ol),g=Ys.dot(ol);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ys,a);let m=f*g-d*h;if(m<=0&&h-f>=0&&d-g>=0)return Kh.subVectors(r,s),a=(h-f)/(h-f+(d-g)),e.copy(s).addScaledVector(Kh,a);let u=1/(m+y+p);return o=y*u,a=p*u,e.copy(i).addScaledVector($s,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Co={h:0,s:0,l:0};function hl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=$d(t,1),e=gn(e,0,1),i=gn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=hl(o,r,t+1/3),this.g=hl(o,r,t),this.b=hl(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=ge){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let i=sf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return me.fromWorkingColorSpace(bn.copy(this),t),Math.round(gn(bn.r*255,0,255))*65536+Math.round(gn(bn.g*255,0,255))*256+Math.round(gn(bn.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(bn.copy(this),e);let i=bn.r,s=bn.g,r=bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=ge){me.fromWorkingColorSpace(bn.copy(this),t);let e=bn.r,i=bn.g,s=bn.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Co);let i=$a(qi.h,Co.h,e),s=$a(qi.s,Co.s,e),r=$a(qi.l,Co.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new ee;ee.NAMES=sf;var ap=0,Ui=class extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Ri(),this.name="",this.blending=or,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Al,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==El&&(i.blendSrc=this.blendSrc),this.blendDst!==Al&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},nn=class extends Ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new G,Ro=new St,Qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hc,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}};var aa=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var la=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},lp=0,Xn=new Re,ul=new Ze,Zs=new G,Fn=new Di,zr=new Di,mn=new G,Be=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nf(t)?la:aa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Fn.min,zr.min),Fn.expandByPoint(mn),mn.addVectors(Fn.max,zr.max),Fn.expandByPoint(mn)):(Fn.expandByPoint(zr.min),Fn.expandByPoint(zr.max))}Fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)mn.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(t,c),mn.add(Zs)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new G,l[A]=new G;let c=new G,f=new G,h=new G,p=new St,d=new St,g=new St,y=new G,m=new G;function u(A,v,b){c.fromBufferAttribute(i,A),f.fromBufferAttribute(i,v),h.fromBufferAttribute(i,b),p.fromBufferAttribute(r,A),d.fromBufferAttribute(r,v),g.fromBufferAttribute(r,b),f.sub(c),h.sub(c),d.sub(p),g.sub(p);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(y.copy(f).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(R),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(R),a[A].add(y),a[v].add(y),a[b].add(y),l[A].add(m),l[v].add(m),l[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,v=w.length;A<v;++A){let b=w[A],R=b.start,O=b.count;for(let D=R,F=R+O;D<F;D+=3)u(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new G,x=new G,I=new G,E=new G;function L(A){I.fromBufferAttribute(s,A),E.copy(I);let v=a[A];_.copy(v),_.sub(I.multiplyScalar(I.dot(v))).normalize(),x.crossVectors(E,v);let R=x.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,v=w.length;A<v;++A){let b=w[A],R=b.start,O=b.count;for(let D=R,F=R+O;D<F;D+=3)L(t.getX(D+0)),L(t.getX(D+1)),L(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,f=new G,h=new G;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),y=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(p+0,f.x,f.y,f.z),i.setXYZ(p+1,f.x,f.y,f.z),i.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,h=a.normalized,p=new c.constructor(l.length*f),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*f;for(let u=0;u<f;u++)p[g++]=c[d++]}return new Qe(p,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let p=c[f],d=t(p,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,p=c.length;h<p;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let p=0,d=h.length;p<d;p++)f.push(h[p].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new Re,ms=new Kr,Po=new ts,Qh=new G,Io=new G,Lo=new G,Do=new G,fl=new G,Uo=new G,Jh=new G,zo=new G,zt=class extends Ze{constructor(t=new Be,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],h=r[l];f!==0&&(fl.fromBufferAttribute(h,t),o?Uo.addScaledVector(fl,f):Uo.addScaledVector(fl.sub(e),f))}e.add(Uo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Po.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Po,Qh)===null||ms.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(jh.copy(r).invert(),ms.copy(t.ray).applyMatrix4(jh),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],u=o[m.materialIndex],w=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=w,I=_;x<I;x+=3){let E=a.getX(x),L=a.getX(x+1),A=a.getX(x+2);s=No(this,u,t,i,c,f,h,E,L,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,u=y;m<u;m+=3){let w=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);s=No(this,o,t,i,c,f,h,w,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],u=o[m.materialIndex],w=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=w,I=_;x<I;x+=3){let E=x,L=x+1,A=x+2;s=No(this,u,t,i,c,f,h,E,L,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,u=y;m<u;m+=3){let w=m,_=m+1,x=m+2;s=No(this,o,t,i,c,f,h,w,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function cp(n,t,e,i,s,r,o,a){let l;if(t.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Qi,a),l===null)return null;zo.copy(a),zo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(zo);return c<e.near||c>e.far?null:{distance:c,point:zo.clone(),object:n}}function No(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Io),n.getVertexPosition(l,Lo),n.getVertexPosition(c,Do);let f=cp(n,t,e,i,Io,Lo,Do,Jh);if(f){let h=new G;Zi.getBarycoord(Jh,Io,Lo,Do,h),s&&(f.uv=Zi.getInterpolatedAttribute(s,a,l,c,h,new St)),r&&(f.uv1=Zi.getInterpolatedAttribute(r,a,l,c,h,new St)),o&&(f.normal=Zi.getInterpolatedAttribute(o,a,l,c,h,new G),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new G,materialIndex:0};Zi.getNormal(Io,Lo,Do,p.normal),f.face=p,f.barycoord=h}return f}var te=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],p=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(h,2));function g(y,m,u,w,_,x,I,E,L,A,v){let b=x/L,R=I/A,O=x/2,D=I/2,F=E/2,Z=L+1,k=A+1,st=0,J=0,H=new G;for(let P=0;P<k;P++){let U=P*R-D;for(let Y=0;Y<Z;Y++){let V=Y*b-O;H[y]=V*w,H[m]=U*_,H[u]=F,c.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[u]=E>0?1:-1,f.push(H.x,H.y,H.z),h.push(Y/L),h.push(1-P/A),st+=1}}for(let P=0;P<A;P++)for(let U=0;U<L;U++){let Y=p+U+Z*P,V=p+U+Z*(P+1),W=p+(U+1)+Z*(P+1),Q=p+(U+1)+Z*P;l.push(Y,V,Q),l.push(V,W,Q),J+=6}a.addGroup(d,J,v),d+=J,p+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function mr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=mr(n[e]);for(let s in i)t[s]=i[s]}return t}function hp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var up={clone:mr,merge:En},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ca=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new G,tu=new St,eu=new St,un=class extends ca{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ks=-90,js=1,pc=class extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Ks,js,t,e);s.layers=this.layers,this.add(s);let r=new un(Ks,js,t,e);r.layers=this.layers,this.add(r);let o=new un(Ks,js,t,e);o.layers=this.layers,this.add(o);let a=new un(Ks,js,t,e);a.layers=this.layers,this.add(a);let l=new un(Ks,js,t,e);l.layers=this.layers,this.add(l);let c=new un(Ks,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,p,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ha=class extends An{constructor(t,e,i,s,r,o,a,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:ur,super(t,e,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mc=class extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ha(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new te(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Ki});r.uniforms.tEquirect.value=e;let o=new zt(s,r),a=e.minFilter;return e.minFilter===ws&&(e.minFilter=di),new pc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},dl=new G,pp=new G,mp=new ae,On=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dl.subVectors(i,e).cross(pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(dl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||mp.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new ts,Fo=new G,Qr=class{constructor(t=new On,e=new On,i=new On,s=new On,r=new On,o=new On){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],h=s[6],p=s[7],d=s[8],g=s[9],y=s[10],m=s[11],u=s[12],w=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-r,p-c,m-d,x-u).normalize(),i[1].setComponents(l+r,p+c,m+d,x+u).normalize(),i[2].setComponents(l+o,p+f,m+g,x+w).normalize(),i[3].setComponents(l-o,p-f,m-g,x-w).normalize(),i[4].setComponents(l-a,p-h,m-y,x-_).normalize(),e===Ci)i[5].setComponents(l+a,p+h,m+y,x+_).normalize();else if(e===ia)i[5].setComponents(a,h,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function of(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function gp(n){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<h.length;d++){let g=h[p],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,h[p]=y)}h.length=p+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];n.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Je=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,h=t/a,p=e/l,d=[],g=[],y=[],m=[];for(let u=0;u<f;u++){let w=u*p-o;for(let _=0;_<c;_++){let x=_*h-r;g.push(x,-w,0),y.push(0,0,1),m.push(_/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<a;w++){let _=w+c*u,x=w+c*(u+1),I=w+1+c*(u+1),E=w+1+c*u;d.push(_,x,E),d.push(x,I,E)}this.setIndex(d),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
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
#endif`,Hp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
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
#endif`,cm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,gm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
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
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometryPosition, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,u0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,S0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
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
}`,T0=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P0=`#include <common>
#include <batching_pars_vertex>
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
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
}`,I0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,L0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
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
}`,D0=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,U0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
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
}`,z0=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,N0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,F0=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,O0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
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
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,k0=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,B0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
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
}`,V0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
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
}`,G0=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,W0=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,X0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,q0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,$0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,Z0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,ce={alphahash_fragment:xp,alphahash_pars_fragment:vp,alphamap_fragment:yp,alphamap_pars_fragment:_p,alphatest_fragment:Mp,alphatest_pars_fragment:bp,aomap_fragment:wp,aomap_pars_fragment:Sp,batching_pars_vertex:Tp,batching_vertex:Ep,begin_vertex:Ap,beginnormal_vertex:Cp,bsdfs:Rp,iridescence_fragment:Pp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Up,clipping_planes_vertex:zp,color_fragment:Np,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:kp,common:Bp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Wp,emissivemap_fragment:Xp,emissivemap_pars_fragment:qp,colorspace_fragment:$p,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:cm,envmap_vertex:Jp,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:om,lights_lambert_pars_fragment:am,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:fm,lights_phong_pars_fragment:dm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:vm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:bm,map_fragment:wm,map_pars_fragment:Sm,map_particle_fragment:Tm,map_particle_pars_fragment:Em,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Rm,morphcolor_vertex:Pm,morphnormal_vertex:Im,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Um,normal_fragment_maps:zm,normal_pars_fragment:Nm,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Gm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:$m,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:Jm,shadowmap_vertex:t0,shadowmask_pars_fragment:e0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:o0,specularmap_pars_fragment:a0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:f0,uv_pars_vertex:d0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:x0,backgroundCube_vert:v0,backgroundCube_frag:y0,cube_vert:_0,cube_frag:M0,depth_vert:b0,depth_frag:w0,distanceRGBA_vert:S0,distanceRGBA_frag:T0,equirect_vert:E0,equirect_frag:A0,linedashed_vert:C0,linedashed_frag:R0,meshbasic_vert:P0,meshbasic_frag:I0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:U0,meshmatcap_frag:z0,meshnormal_vert:N0,meshnormal_frag:F0,meshphong_vert:O0,meshphong_frag:k0,meshphysical_vert:B0,meshphysical_frag:V0,meshtoon_vert:H0,meshtoon_frag:G0,points_vert:W0,points_frag:X0,shadow_vert:q0,shadow_frag:$0,sprite_vert:Y0,sprite_frag:Z0},Ut={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ui={basic:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:En([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:En([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:En([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:En([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:En([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:En([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:En([Ut.common,Ut.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:En([Ut.lights,Ut.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ui.physical={uniforms:En([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Oo={r:0,b:0,g:0},xs=new mi,K0=new Re;function j0(n,t,e,i,s,r,o){let a=new ee(0),l=r===!0?0:1,c,f,h=null,p=0,d=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?e:t).get(_)),_}function y(w){let _=!1,x=g(w);x===null?u(a,l):x&&x.isColor&&(u(x,1),_=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,_){let x=g(_);x&&(x.isCubeTexture||x.mapping===wa)?(f===void 0&&(f=new zt(new te(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:mr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(I,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),xs.copy(_.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),f.material.uniforms.envMap.value=x,f.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(xs)),f.material.toneMapped=me.getTransfer(x.colorSpace)!==Ie,(h!==x||p!==x.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=x,p=x.version,d=n.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new zt(new Je(2,2),new qn({name:"BackgroundMaterial",uniforms:mr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=me.getTransfer(x.colorSpace)!==Ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function u(w,_){w.getRGB(Oo,rf(n)),i.buffers.color.setClear(Oo.r,Oo.g,Oo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),l=_,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,u(a,l)},render:y,addToRenderList:m}}function Q0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(b,R,O,D,F){let Z=!1,k=h(D,O,R);r!==k&&(r=k,c(r.object)),Z=d(b,D,O,F),Z&&g(b,D,O,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(b,R,O,D),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function f(b){return n.deleteVertexArray(b)}function h(b,R,O){let D=O.wireframe===!0,F=i[b.id];F===void 0&&(F={},i[b.id]=F);let Z=F[R.id];Z===void 0&&(Z={},F[R.id]=Z);let k=Z[D];return k===void 0&&(k=p(l()),Z[D]=k),k}function p(b){let R=[],O=[],D=[];for(let F=0;F<e;F++)R[F]=0,O[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,R,O,D){let F=r.attributes,Z=R.attributes,k=0,st=O.getAttributes();for(let J in st)if(st[J].location>=0){let P=F[J],U=Z[J];if(U===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(U=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(U=b.instanceColor)),P===void 0||P.attribute!==U||U&&P.data!==U.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(b,R,O,D){let F={},Z=R.attributes,k=0,st=O.getAttributes();for(let J in st)if(st[J].location>=0){let P=Z[J];P===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(P=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(P=b.instanceColor));let U={};U.attribute=P,P&&P.data&&(U.data=P.data),F[J]=U,k++}r.attributes=F,r.attributesNum=k,r.index=D}function y(){let b=r.newAttributes;for(let R=0,O=b.length;R<O;R++)b[R]=0}function m(b){u(b,0)}function u(b,R){let O=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;O[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),F[b]!==R&&(n.vertexAttribDivisor(b,R),F[b]=R)}function w(){let b=r.newAttributes,R=r.enabledAttributes;for(let O=0,D=R.length;O<D;O++)R[O]!==b[O]&&(n.disableVertexAttribArray(O),R[O]=0)}function _(b,R,O,D,F,Z,k){k===!0?n.vertexAttribIPointer(b,R,O,F,Z):n.vertexAttribPointer(b,R,O,D,F,Z)}function x(b,R,O,D){y();let F=D.attributes,Z=O.getAttributes(),k=R.defaultAttributeValues;for(let st in Z){let J=Z[st];if(J.location>=0){let H=F[st];if(H===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),H!==void 0){let P=H.normalized,U=H.itemSize,Y=t.get(H);if(Y===void 0)continue;let V=Y.buffer,W=Y.type,Q=Y.bytesPerElement,nt=W===n.INT||W===n.UNSIGNED_INT||H.gpuType===Kc;if(H.isInterleavedBufferAttribute){let j=H.data,ot=j.stride,ht=H.offset;if(j.isInstancedInterleavedBuffer){for(let dt=0;dt<J.locationSize;dt++)u(J.location+dt,j.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let dt=0;dt<J.locationSize;dt++)m(J.location+dt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let dt=0;dt<J.locationSize;dt++)_(J.location+dt,U/J.locationSize,W,P,ot*Q,(ht+U/J.locationSize*dt)*Q,nt)}else{if(H.isInstancedBufferAttribute){for(let j=0;j<J.locationSize;j++)u(J.location+j,H.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let j=0;j<J.locationSize;j++)m(J.location+j);n.bindBuffer(n.ARRAY_BUFFER,V);for(let j=0;j<J.locationSize;j++)_(J.location+j,U/J.locationSize,W,P,U*Q,U/J.locationSize*j*Q,nt)}}else if(k!==void 0){let P=k[st];if(P!==void 0)switch(P.length){case 2:n.vertexAttrib2fv(J.location,P);break;case 3:n.vertexAttrib3fv(J.location,P);break;case 4:n.vertexAttrib4fv(J.location,P);break;default:n.vertexAttrib1fv(J.location,P)}}}}w()}function I(){A();for(let b in i){let R=i[b];for(let O in R){let D=R[O];for(let F in D)f(D[F].object),delete D[F];delete R[O]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let O in R){let D=R[O];for(let F in D)f(D[F].object),delete D[F];delete R[O]}delete i[b.id]}function L(b){for(let R in i){let O=i[R];if(O[b.id]===void 0)continue;let D=O[b.id];for(let F in D)f(D[F].object),delete D[F];delete O[b.id]}}function A(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function J0(n,t,e){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),e.update(f,i,h))}function a(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let g=0;g<h;g++)d+=f[g];e.update(d,i,1)}function l(c,f,h,p){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],f[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,p,0,h);let g=0;for(let y=0;y<h;y++)g+=f[y]*p[y];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function tg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==ei&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let A=L===co&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Ii&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==pi&&!A)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:I,maxSamples:E}}function eg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new On,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||i!==0||s;return s=p,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){e=f(h,p,0)},this.setState=function(h,p,d){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,u=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let w=r?0:i,_=w*4,x=u.clippingState||null;l.value=x,x=f(g,p,_,d);for(let I=0;I!==_;++I)x[I]=e[I];u.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,p,d,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let u=d+y*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<u)&&(m=new Float32Array(u));for(let _=0,x=d;_!==y;++_,x+=4)o.copy(h[_]).applyMatrix4(w,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function ng(n){let t=new WeakMap;function e(o,a){return a===Ss?o.mapping=ur:a===zl&&(o.mapping=fr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ss||a===zl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ua=class extends ca{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sr=4,nu=[.125,.215,.35,.446,.526,.582],Ms=20,pl=new ua,iu=new ee,ml=null,gl=0,xl=0,vl=!1,ys=(1+Math.sqrt(5))/2,Qs=1/ys,su=[new G(-ys,Qs,0),new G(ys,Qs,0),new G(-Qs,0,ys),new G(Qs,0,ys),new G(0,ys,-Qs),new G(0,ys,Qs),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],es=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ml,gl,xl),this._renderer.xr.enabled=vl,t.scissorTest=!1,ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ur||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:co,format:ei,colorSpace:Sr,depthBuffer:!1},s=ru(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ig(r)),this._blurMaterial=sg(r,t,e)}return s}_compileMaterial(t){let e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,pl)}_sceneToCubeUV(t,e,i,s){let a=new un(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(iu),f.toneMapping=ji,f.autoClear=!1;let d=new nn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new zt(new te,d),y=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,y=!0):(d.color.copy(iu),y=!0);for(let u=0;u<6;u++){let w=u%3;w===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):w===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let _=this._cubeSize;ko(s,w*_,u>2?_:0,_,_),f.setRenderTarget(s),y&&f.render(g,a),f.render(t,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=h,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ur||t.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ko(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,pl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=su[(s-r-1)%su.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new zt(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ms-1),y=r/g,m=isFinite(r)?1+Math.floor(f*y):Ms;m>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let u=[],w=0;for(let L=0;L<Ms;++L){let A=L/y,v=Math.exp(-A*A/2);u.push(v),L===0?w+=v:L<m&&(w+=2*v)}for(let L=0;L<u.length;L++)u[L]=u[L]/w;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-i;let x=this._sizeLods[s],I=3*x*(s>_-sr?s-_+sr:0),E=4*(this._cubeSize-x);ko(e,I,E,3*x,2*x),l.setRenderTarget(e),l.render(h,pl)}};function ig(n){let t=[],e=[],i=[],s=n,r=n-sr+1+nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-sr?l=nu[o-n+sr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),f=-c,h=1+c,p=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,g=6,y=3,m=2,u=1,w=new Float32Array(y*g*d),_=new Float32Array(m*g*d),x=new Float32Array(u*g*d);for(let E=0;E<d;E++){let L=E%3*2/3-1,A=E>2?0:-1,v=[L,A,0,L+2/3,A,0,L+2/3,A+1,0,L,A,0,L+2/3,A+1,0,L,A+1,0];w.set(v,y*g*E),_.set(p,m*g*E);let b=[E,E,E,E,E,E];x.set(b,u*g*E)}let I=new Be;I.setAttribute("position",new Qe(w,y)),I.setAttribute("uv",new Qe(_,m)),I.setAttribute("faceIndex",new Qe(x,u)),t.push(I),s>sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ru(n,t,e){let i=new Li(n,t,e);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ko(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function sg(n,t,e){let i=new Float32Array(Ms),s=new G(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function ou(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function au(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function ih(){return`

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
	`}function rg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ss||l===zl,f=l===ur||l===fr;if(c||f){let h=t.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new es(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new es(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function og(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ag(n,t,e,i){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let y=p.morphAttributes[g];for(let m=0,u=y.length;m<u;m++)t.remove(y[m])}p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(h){let p=h.attributes;for(let g in p)t.update(p[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let y=d[g];for(let m=0,u=y.length;m<u;m++)t.update(y[m],n.ARRAY_BUFFER)}}function c(h){let p=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let w=d.array;y=d.version;for(let _=0,x=w.length;_<x;_+=3){let I=w[_+0],E=w[_+1],L=w[_+2];p.push(I,E,E,L,L,I)}}else if(g!==void 0){let w=g.array;y=g.version;for(let _=0,x=w.length/3-1;_<x;_+=3){let I=_+0,E=_+1,L=_+2;p.push(I,E,E,L,L,I)}}else return;let m=new(nf(p)?la:aa)(p,1);m.version=y;let u=r.get(h);u&&t.remove(u),r.set(h,m)}function f(h){let p=r.get(h);if(p){let d=h.index;d!==null&&p.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function lg(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function c(p,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,p*o,g),e.update(d,i,g))}function f(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,g);let m=0;for(let u=0;u<g;u++)m+=d[u];e.update(m,i,1)}function h(p,d,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)c(p[u]/o,d[u],y[u]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,y,0,g);let u=0;for(let w=0;w<g;w++)u+=d[w]*y[w];e.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function cg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function hg(n,t,e){let i=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,p=i.get(a);if(p===void 0||p.count!==h){let v=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let x=a.attributes.position.count*_,I=1;x>t.maxTextureSize&&(I=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*I*4*h),L=new oa(E,x,I,h);L.type=pi,L.needsUpdate=!0;let A=_*4;for(let b=0;b<h;b++){let R=m[b],O=u[b],D=w[b],F=x*I*4*b;for(let Z=0;Z<R.count;Z++){let k=Z*A;d===!0&&(s.fromBufferAttribute(R,Z),E[F+k+0]=s.x,E[F+k+1]=s.y,E[F+k+2]=s.z,E[F+k+3]=0),g===!0&&(s.fromBufferAttribute(O,Z),E[F+k+4]=s.x,E[F+k+5]=s.y,E[F+k+6]=s.z,E[F+k+7]=0),y===!0&&(s.fromBufferAttribute(D,Z),E[F+k+8]=s.x,E[F+k+9]=s.y,E[F+k+10]=s.z,E[F+k+11]=D.itemSize===4?s.w:1)}}p={count:h,texture:L,size:new St(x,I)},i.set(a,p),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function ug(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var fa=class extends An{constructor(t,e,i,s,r,o,a,l,c,f=ar){if(f!==ar&&f!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===ar&&(i=Ts),i===void 0&&f===pr&&(i=dr),super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:kn,this.minFilter=l!==void 0?l:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},af=new An,lu=new fa(1,1),lf=new oa,cf=new dc,hf=new ha,cu=[],hu=[],uu=new Float32Array(16),fu=new Float32Array(9),du=new Float32Array(4);function Tr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cu[s];if(r===void 0&&(r=new Float32Array(s),cu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function pn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ta(n,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2fv(this.addr,t),pn(e,t)}}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;n.uniform3fv(this.addr,t),pn(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4fv(this.addr,t),pn(e,t)}}function gg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;du.set(i),n.uniformMatrix2fv(this.addr,!1,du),pn(e,i)}}function xg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;fu.set(i),n.uniformMatrix3fv(this.addr,!1,fu),pn(e,i)}}function vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;uu.set(i),n.uniformMatrix4fv(this.addr,!1,uu),pn(e,i)}}function yg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2iv(this.addr,t),pn(e,t)}}function Mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3iv(this.addr,t),pn(e,t)}}function bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4iv(this.addr,t),pn(e,t)}}function wg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2uiv(this.addr,t),pn(e,t)}}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3uiv(this.addr,t),pn(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4uiv(this.addr,t),pn(e,t)}}function Ag(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(lu.compareFunction=ef,r=lu):r=af,e.setTexture2D(t||r,s)}function Cg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||cf,s)}function Rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||hf,s)}function Pg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||lf,s)}function Ig(n){switch(n){case 5126:return fg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return _g;case 35668:case 35672:return Mg;case 35669:case 35673:return bg;case 5125:return wg;case 36294:return Sg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Pg}}function Lg(n,t){n.uniform1fv(this.addr,t)}function Dg(n,t){let e=Tr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ug(n,t){let e=Tr(t,this.size,3);n.uniform3fv(this.addr,e)}function zg(n,t){let e=Tr(t,this.size,4);n.uniform4fv(this.addr,e)}function Ng(n,t){let e=Tr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fg(n,t){let e=Tr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Og(n,t){let e=Tr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function kg(n,t){n.uniform1iv(this.addr,t)}function Bg(n,t){n.uniform2iv(this.addr,t)}function Vg(n,t){n.uniform3iv(this.addr,t)}function Hg(n,t){n.uniform4iv(this.addr,t)}function Gg(n,t){n.uniform1uiv(this.addr,t)}function Wg(n,t){n.uniform2uiv(this.addr,t)}function Xg(n,t){n.uniform3uiv(this.addr,t)}function qg(n,t){n.uniform4uiv(this.addr,t)}function $g(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||af,r[o])}function Yg(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cf,r[o])}function Zg(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hf,r[o])}function Kg(n,t,e){let i=this.cache,s=t.length,r=Ta(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lf,r[o])}function jg(n){switch(n){case 5126:return Lg;case 35664:return Dg;case 35665:return Ug;case 35666:return zg;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return kg;case 35667:case 35671:return Bg;case 35668:case 35672:return Vg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Kg}}var gc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ig(e.type)}},xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},yl=/(\w+)(\])?(\[|\.)?/g;function pu(n,t){n.seq.push(t),n.map[t.id]=t}function Qg(n,t,e){let i=n.name,s=i.length;for(yl.lastIndex=0;;){let r=yl.exec(i),o=yl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){pu(e,c===void 0?new gc(a,n,t):new xc(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new vc(a),pu(e,h)),e=h}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qg(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function mu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Jg=37297,t1=0;function e1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var gu=new ae;function n1(n){me._getMatrix(gu,me.workingColorSpace,n);let t=`mat3( ${gu.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case Sa:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+e1(n.getShaderSource(t),o)}else return s}function i1(n,t){let e=n1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function s1(n,t){let e;switch(t){case Pd:e="Linear";break;case Id:e="Reinhard";break;case Ld:e="Cineon";break;case lo:e="ACESFilmic";break;case Ud:e="AgX";break;case zd:e="Neutral";break;case Dd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new G;function r1(){me.getLuminanceCoefficients(Bo);let n=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function a1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function l1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Gr(n){return n!==""}function vu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(n){return n.replace(c1,u1)}var h1=new Map;function u1(n,t){let e=ce[t];if(e===void 0){let i=h1.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(n){return n.replace(f1,d1)}function d1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function p1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ao?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function m1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ur:case fr:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function g1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fr&&(t="ENVMAP_MODE_REFRACTION"),t}function x1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gu:t="ENVMAP_BLENDING_MULTIPLY";break;case Cd:t="ENVMAP_BLENDING_MIX";break;case Rd:t="ENVMAP_BLENDING_ADD";break}return t}function v1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function y1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=p1(e),c=m1(e),f=g1(e),h=x1(e),p=v1(e),d=o1(e),g=a1(r),y=s.createProgram(),m,u,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),u.length>0&&(u+=`
`)):(m=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),u=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?ce.tonemapping_pars_fragment:"",e.toneMapping!==ji?s1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,i1("linearToOutputTexel",e.outputColorSpace),r1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),o=yc(o),o=vu(o,e),o=yu(o,e),a=yc(a),a=vu(a,e),a=yu(a,e),o=_u(o),a=_u(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=w+m+o,x=w+u+a,I=mu(s,s.VERTEX_SHADER,_),E=mu(s,s.FRAGMENT_SHADER,x);s.attachShader(y,I),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function L(R){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(y).trim(),D=s.getShaderInfoLog(I).trim(),F=s.getShaderInfoLog(E).trim(),Z=!0,k=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,I,E);else{let st=xu(s,I,"vertex"),J=xu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+st+`
`+J)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||F==="")&&(k=!1);k&&(R.diagnostics={runnable:Z,programLog:O,vertexShader:{log:D,prefix:m},fragmentShader:{log:F,prefix:u}})}s.deleteShader(I),s.deleteShader(E),A=new cr(s,y),v=l1(s,y)}let A;this.getUniforms=function(){return A===void 0&&L(this),A};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Jg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=E,this}var _1=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mc(t),e.set(t,i)),i}},Mc=class{constructor(t){this.id=_1++,this.code=t,this.usedTimes=0}};function M1(n,t,e,i,s,r,o){let a=new jr,l=new _c,c=new Set,f=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,R,O,D){let F=O.fog,Z=D.geometry,k=v.isMeshStandardMaterial?O.environment:null,st=(v.isMeshStandardMaterial?e:t).get(v.envMap||k),J=st&&st.mapping===wa?st.image.height:null,H=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let P=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,U=P!==void 0?P.length:0,Y=0;Z.morphAttributes.position!==void 0&&(Y=1),Z.morphAttributes.normal!==void 0&&(Y=2),Z.morphAttributes.color!==void 0&&(Y=3);let V,W,Q,nt;if(H){let pt=ui[H];V=pt.vertexShader,W=pt.fragmentShader}else V=v.vertexShader,W=v.fragmentShader,l.update(v),Q=l.getVertexShaderID(v),nt=l.getFragmentShaderID(v);let j=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),ht=D.isInstancedMesh===!0,dt=D.isBatchedMesh===!0,yt=!!v.map,et=!!v.matcap,ft=!!st,B=!!v.aoMap,T=!!v.lightMap,C=!!v.bumpMap,$=!!v.normalMap,tt=!!v.displacementMap,K=!!v.emissiveMap,q=!!v.metalnessMap,S=!!v.roughnessMap,M=v.anisotropy>0,N=v.clearcoat>0,X=v.dispersion>0,it=v.iridescence>0,lt=v.sheen>0,_t=v.transmission>0,ut=M&&!!v.anisotropyMap,vt=N&&!!v.clearcoatMap,Tt=N&&!!v.clearcoatNormalMap,Mt=N&&!!v.clearcoatRoughnessMap,Rt=it&&!!v.iridescenceMap,Bt=it&&!!v.iridescenceThicknessMap,Zt=lt&&!!v.sheenColorMap,Vt=lt&&!!v.sheenRoughnessMap,Kt=!!v.specularMap,re=!!v.specularColorMap,Ce=!!v.specularIntensityMap,at=_t&&!!v.transmissionMap,Lt=_t&&!!v.thicknessMap,xt=!!v.gradientMap,wt=!!v.alphaMap,Ot=v.alphaTest>0,Ft=!!v.alphaHash,ie=!!v.extensions,Fe=ji;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let sn={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:V,fragmentShader:W,defines:v.defines,customVertexShaderID:Q,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:dt,batchingColor:dt&&D._colorsTexture!==null,instancing:ht,instancingColor:ht&&D.instanceColor!==null,instancingMorph:ht&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Sr,alphaToCoverage:!!v.alphaToCoverage,map:yt,matcap:et,envMap:ft,envMapMode:ft&&st.mapping,envMapCubeUVHeight:J,aoMap:B,lightMap:T,bumpMap:C,normalMap:$,displacementMap:p&&tt,emissiveMap:K,normalMapObjectSpace:$&&v.normalMapType===kd,normalMapTangentSpace:$&&v.normalMapType===tf,metalnessMap:q,roughnessMap:S,anisotropy:M,anisotropyMap:ut,clearcoat:N,clearcoatMap:vt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Mt,dispersion:X,iridescence:it,iridescenceMap:Rt,iridescenceThicknessMap:Bt,sheen:lt,sheenColorMap:Zt,sheenRoughnessMap:Vt,specularMap:Kt,specularColorMap:re,specularIntensityMap:Ce,transmission:_t,transmissionMap:at,thicknessMap:Lt,gradientMap:xt,opaque:v.transparent===!1&&v.blending===or&&v.alphaToCoverage===!1,alphaMap:wt,alphaTest:Ot,alphaHash:Ft,combine:v.combine,mapUv:yt&&y(v.map.channel),aoMapUv:B&&y(v.aoMap.channel),lightMapUv:T&&y(v.lightMap.channel),bumpMapUv:C&&y(v.bumpMap.channel),normalMapUv:$&&y(v.normalMap.channel),displacementMapUv:tt&&y(v.displacementMap.channel),emissiveMapUv:K&&y(v.emissiveMap.channel),metalnessMapUv:q&&y(v.metalnessMap.channel),roughnessMapUv:S&&y(v.roughnessMap.channel),anisotropyMapUv:ut&&y(v.anisotropyMap.channel),clearcoatMapUv:vt&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&y(v.sheenRoughnessMap.channel),specularMapUv:Kt&&y(v.specularMap.channel),specularColorMapUv:re&&y(v.specularColorMap.channel),specularIntensityMapUv:Ce&&y(v.specularIntensityMap.channel),transmissionMapUv:at&&y(v.transmissionMap.channel),thicknessMapUv:Lt&&y(v.thicknessMap.channel),alphaMapUv:wt&&y(v.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&($||M),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Z.attributes.uv&&(yt||wt),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ot,skinning:D.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:Y,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:yt&&v.map.isVideoTexture===!0&&me.getTransfer(v.map.colorSpace)===Ie,decodeVideoTextureEmissive:K&&v.emissiveMap.isVideoTexture===!0&&me.getTransfer(v.emissiveMap.colorSpace)===Ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ze,flipSided:v.side===yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return sn.vertexUv1s=c.has(1),sn.vertexUv2s=c.has(2),sn.vertexUv3s=c.has(3),c.clear(),sn}function u(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(w(b,v),_(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function w(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function _(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){let b=g[v.type],R;if(b){let O=ui[b];R=up.clone(O.uniforms)}else R=v.uniforms;return R}function I(v,b){let R;for(let O=0,D=f.length;O<D;O++){let F=f[O];if(F.cacheKey===b){R=F,++R.usedTimes;break}}return R===void 0&&(R=new y1(n,b,v,r),f.push(R)),R}function E(v){if(--v.usedTimes===0){let b=f.indexOf(v);f[b]=f[f.length-1],f.pop(),v.destroy()}}function L(v){l.remove(v)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:I,releaseProgram:E,releaseShaderCache:L,programs:f,dispose:A}}function b1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function w1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function bu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,p,d,g,y,m){let u=n[t];return u===void 0?(u={id:h.id,object:h,geometry:p,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},n[t]=u):(u.id=h.id,u.object=h,u.geometry=p,u.material=d,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=y,u.group=m),t++,u}function a(h,p,d,g,y,m){let u=o(h,p,d,g,y,m);d.transmission>0?i.push(u):d.transparent===!0?s.push(u):e.push(u)}function l(h,p,d,g,y,m){let u=o(h,p,d,g,y,m);d.transmission>0?i.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function c(h,p){e.length>1&&e.sort(h||w1),i.length>1&&i.sort(p||bu),s.length>1&&s.sort(p||bu)}function f(){for(let h=t,p=n.length;h<p;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function S1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new wu,n.set(i,[o])):s>=r.length?(o=new wu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function T1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new ee};break;case"SpotLight":e={position:new G,direction:new G,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function E1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var A1=0;function C1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function R1(n){let t=new T1,e=E1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new Re,o=new Re;function a(c){let f=0,h=0,p=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let d=0,g=0,y=0,m=0,u=0,w=0,_=0,x=0,I=0,E=0,L=0;c.sort(C1);for(let v=0,b=c.length;v<b;v++){let R=c[v],O=R.color,D=R.intensity,F=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=O.r*D,h+=O.g*D,p+=O.b*D;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],D);L++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let st=R.shadow,J=e.get(R);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=Z,i.directionalShadowMatrix[d]=R.shadow.matrix,w++}i.directional[d]=k,d++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(O).multiplyScalar(D),k.distance=F,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[y]=k;let st=R.shadow;if(R.map&&(i.spotLightMap[I]=R.map,I++,st.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[y]=st.matrix,R.castShadow){let J=e.get(R);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,i.spotShadow[y]=J,i.spotShadowMap[y]=Z,x++}y++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(O).multiplyScalar(D),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=k,m++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let st=R.shadow,J=e.get(R);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,J.shadowCameraNear=st.camera.near,J.shadowCameraFar=st.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=R.shadow.matrix,_++}i.point[g]=k,g++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(D),k.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[u]=k,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=p;let A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==m||A.hemiLength!==u||A.numDirectionalShadows!==w||A.numPointShadows!==_||A.numSpotShadows!==x||A.numSpotMaps!==I||A.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+I-E,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=L,A.directionalLength=d,A.pointLength=g,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=u,A.numDirectionalShadows=w,A.numPointShadows=_,A.numSpotShadows=x,A.numSpotMaps=I,A.numLightProbes=L,i.version=A1++)}function l(c,f){let h=0,p=0,d=0,g=0,y=0,m=f.matrixWorldInverse;for(let u=0,w=c.length;u<w;u++){let _=c[u];if(_.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(_.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function Su(n){let t=new R1(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function P1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Su(n),t.set(s,[a])):r>=o.length?(a=new Su(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var bc=class extends Ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wc=class extends Ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},I1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L1=`uniform sampler2D shadow_pass;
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
}`;function D1(n,t,e){let i=new Qr,s=new St,r=new St,o=new Ee,a=new bc({depthPacking:Od}),l=new wc,c={},f=e.maxTextureSize,h={[Qi]:yn,[yn]:Qi,[ze]:ze},p=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:I1,fragmentShader:L1}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new zt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let u=this.type;this.render=function(E,L,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let v=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ki),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=u!==Ai&&this.type===Ai,F=u===Ai&&this.type!==Ai;for(let Z=0,k=E.length;Z<k;Z++){let st=E[Z],J=st.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let H=J.getFrameExtents();if(s.multiply(H),r.copy(J.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/H.x),s.x=r.x*H.x,J.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/H.y),s.y=r.y*H.y,J.mapSize.y=r.y)),J.map===null||D===!0||F===!0){let U=this.type!==Ai?{minFilter:kn,magFilter:kn}:{};J.map!==null&&J.map.dispose(),J.map=new Li(s.x,s.y,U),J.map.texture.name=st.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let P=J.getViewportCount();for(let U=0;U<P;U++){let Y=J.getViewport(U);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(o),J.updateMatrices(st,U),i=J.getFrustum(),x(L,A,J.camera,st,this.type)}J.isPointLightShadow!==!0&&this.type===Ai&&w(J,A),J.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(v,b,R)};function w(E,L){let A=t.update(y);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Li(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(L,null,A,p,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(L,null,A,d,y,null)}function _(E,L,A,v){let b=null,R=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let O=b.uuid,D=L.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let Z=F[D];Z===void 0&&(Z=b.clone(),F[D]=Z,L.addEventListener("dispose",I)),b=Z}if(b.visible=L.visible,b.wireframe=L.wireframe,v===Ai?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:h[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=n.properties.get(b);O.light=A}return b}function x(E,L,A,v,b){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Ai)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let D=t.update(E),F=E.material;if(Array.isArray(F)){let Z=D.groups;for(let k=0,st=Z.length;k<st;k++){let J=Z[k],H=F[J.materialIndex];if(H&&H.visible){let P=_(E,H,v,b);E.onBeforeShadow(n,E,L,A,D,P,J),n.renderBufferDirect(A,null,D,P,E,J),E.onAfterShadow(n,E,L,A,D,P,J)}}}else if(F.visible){let Z=_(E,F,v,b);E.onBeforeShadow(n,E,L,A,D,Z,null),n.renderBufferDirect(A,null,D,Z,E,null),E.onAfterShadow(n,E,L,A,D,Z,null)}}let O=E.children;for(let D=0,F=O.length;D<F;D++)x(O[D],L,A,v,b)}function I(E){E.target.removeEventListener("dispose",I);for(let A in c){let v=c[A],b=E.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var U1={[Cl]:Rl,[Pl]:Dl,[Il]:Ul,[hr]:Ll,[Rl]:Cl,[Dl]:Pl,[Ul]:Il,[Ll]:hr};function z1(n,t){function e(){let at=!1,Lt=new Ee,xt=null,wt=new Ee(0,0,0,0);return{setMask:function(Ot){xt!==Ot&&!at&&(n.colorMask(Ot,Ot,Ot,Ot),xt=Ot)},setLocked:function(Ot){at=Ot},setClear:function(Ot,Ft,ie,Fe,sn){sn===!0&&(Ot*=Fe,Ft*=Fe,ie*=Fe),Lt.set(Ot,Ft,ie,Fe),wt.equals(Lt)===!1&&(n.clearColor(Ot,Ft,ie,Fe),wt.copy(Lt))},reset:function(){at=!1,xt=null,wt.set(-1,0,0,0)}}}function i(){let at=!1,Lt=!1,xt=null,wt=null,Ot=null;return{setReversed:function(Ft){if(Lt!==Ft){let ie=t.get("EXT_clip_control");Lt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);let Fe=Ot;Ot=null,this.setClear(Fe)}Lt=Ft},getReversed:function(){return Lt},setTest:function(Ft){Ft?j(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(Ft){xt!==Ft&&!at&&(n.depthMask(Ft),xt=Ft)},setFunc:function(Ft){if(Lt&&(Ft=U1[Ft]),wt!==Ft){switch(Ft){case Cl:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Pl:n.depthFunc(n.LESS);break;case hr:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Ll:n.depthFunc(n.GEQUAL);break;case Dl:n.depthFunc(n.GREATER);break;case Ul:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=Ft}},setLocked:function(Ft){at=Ft},setClear:function(Ft){Ot!==Ft&&(Lt&&(Ft=1-Ft),n.clearDepth(Ft),Ot=Ft)},reset:function(){at=!1,xt=null,wt=null,Ot=null,Lt=!1}}}function s(){let at=!1,Lt=null,xt=null,wt=null,Ot=null,Ft=null,ie=null,Fe=null,sn=null;return{setTest:function(pt){at||(pt?j(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(pt){Lt!==pt&&!at&&(n.stencilMask(pt),Lt=pt)},setFunc:function(pt,At,bt){(xt!==pt||wt!==At||Ot!==bt)&&(n.stencilFunc(pt,At,bt),xt=pt,wt=At,Ot=bt)},setOp:function(pt,At,bt){(Ft!==pt||ie!==At||Fe!==bt)&&(n.stencilOp(pt,At,bt),Ft=pt,ie=At,Fe=bt)},setLocked:function(pt){at=pt},setClear:function(pt){sn!==pt&&(n.clearStencil(pt),sn=pt)},reset:function(){at=!1,Lt=null,xt=null,wt=null,Ot=null,Ft=null,ie=null,Fe=null,sn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,f={},h={},p=new WeakMap,d=[],g=null,y=!1,m=null,u=null,w=null,_=null,x=null,I=null,E=null,L=new ee(0,0,0),A=0,v=!1,b=null,R=null,O=null,D=null,F=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,st=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(J)[1]),k=st>=1):J.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),k=st>=2);let H=null,P={},U=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),V=new Ee().fromArray(U),W=new Ee().fromArray(Y);function Q(at,Lt,xt,wt){let Ot=new Uint8Array(4),Ft=n.createTexture();n.bindTexture(at,Ft),n.texParameteri(at,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(at,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<xt;ie++)at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?n.texImage3D(Lt,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,Ot):n.texImage2D(Lt+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ot);return Ft}let nt={};nt[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(hr),C(!1),$(Ch),j(n.CULL_FACE),B(Ki);function j(at){f[at]!==!0&&(n.enable(at),f[at]=!0)}function ot(at){f[at]!==!1&&(n.disable(at),f[at]=!1)}function ht(at,Lt){return h[at]!==Lt?(n.bindFramebuffer(at,Lt),h[at]=Lt,at===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Lt),at===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Lt),!0):!1}function dt(at,Lt){let xt=d,wt=!1;if(at){xt=p.get(Lt),xt===void 0&&(xt=[],p.set(Lt,xt));let Ot=at.textures;if(xt.length!==Ot.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let Ft=0,ie=Ot.length;Ft<ie;Ft++)xt[Ft]=n.COLOR_ATTACHMENT0+Ft;xt.length=Ot.length,wt=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,wt=!0);wt&&n.drawBuffers(xt)}function yt(at){return g!==at?(n.useProgram(at),g=at,!0):!1}let et={[_s]:n.FUNC_ADD,[ud]:n.FUNC_SUBTRACT,[fd]:n.FUNC_REVERSE_SUBTRACT};et[dd]=n.MIN,et[pd]=n.MAX;let ft={[md]:n.ZERO,[gd]:n.ONE,[xd]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[wd]:n.SRC_ALPHA_SATURATE,[Md]:n.DST_COLOR,[yd]:n.DST_ALPHA,[vd]:n.ONE_MINUS_SRC_COLOR,[Al]:n.ONE_MINUS_SRC_ALPHA,[bd]:n.ONE_MINUS_DST_COLOR,[_d]:n.ONE_MINUS_DST_ALPHA,[Sd]:n.CONSTANT_COLOR,[Td]:n.ONE_MINUS_CONSTANT_COLOR,[Ed]:n.CONSTANT_ALPHA,[Ad]:n.ONE_MINUS_CONSTANT_ALPHA};function B(at,Lt,xt,wt,Ot,Ft,ie,Fe,sn,pt){if(at===Ki){y===!0&&(ot(n.BLEND),y=!1);return}if(y===!1&&(j(n.BLEND),y=!0),at!==hd){if(at!==m||pt!==v){if((u!==_s||x!==_s)&&(n.blendEquation(n.FUNC_ADD),u=_s,x=_s),pt)switch(at){case or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.ONE,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",at);break}else switch(at){case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",at);break}w=null,_=null,I=null,E=null,L.set(0,0,0),A=0,m=at,v=pt}return}Ot=Ot||Lt,Ft=Ft||xt,ie=ie||wt,(Lt!==u||Ot!==x)&&(n.blendEquationSeparate(et[Lt],et[Ot]),u=Lt,x=Ot),(xt!==w||wt!==_||Ft!==I||ie!==E)&&(n.blendFuncSeparate(ft[xt],ft[wt],ft[Ft],ft[ie]),w=xt,_=wt,I=Ft,E=ie),(Fe.equals(L)===!1||sn!==A)&&(n.blendColor(Fe.r,Fe.g,Fe.b,sn),L.copy(Fe),A=sn),m=at,v=!1}function T(at,Lt){at.side===ze?ot(n.CULL_FACE):j(n.CULL_FACE);let xt=at.side===yn;Lt&&(xt=!xt),C(xt),at.blending===or&&at.transparent===!1?B(Ki):B(at.blending,at.blendEquation,at.blendSrc,at.blendDst,at.blendEquationAlpha,at.blendSrcAlpha,at.blendDstAlpha,at.blendColor,at.blendAlpha,at.premultipliedAlpha),o.setFunc(at.depthFunc),o.setTest(at.depthTest),o.setMask(at.depthWrite),r.setMask(at.colorWrite);let wt=at.stencilWrite;a.setTest(wt),wt&&(a.setMask(at.stencilWriteMask),a.setFunc(at.stencilFunc,at.stencilRef,at.stencilFuncMask),a.setOp(at.stencilFail,at.stencilZFail,at.stencilZPass)),K(at.polygonOffset,at.polygonOffsetFactor,at.polygonOffsetUnits),at.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function C(at){b!==at&&(at?n.frontFace(n.CW):n.frontFace(n.CCW),b=at)}function $(at){at!==ld?(j(n.CULL_FACE),at!==R&&(at===Ch?n.cullFace(n.BACK):at===cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),R=at}function tt(at){at!==O&&(k&&n.lineWidth(at),O=at)}function K(at,Lt,xt){at?(j(n.POLYGON_OFFSET_FILL),(D!==Lt||F!==xt)&&(n.polygonOffset(Lt,xt),D=Lt,F=xt)):ot(n.POLYGON_OFFSET_FILL)}function q(at){at?j(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function S(at){at===void 0&&(at=n.TEXTURE0+Z-1),H!==at&&(n.activeTexture(at),H=at)}function M(at,Lt,xt){xt===void 0&&(H===null?xt=n.TEXTURE0+Z-1:xt=H);let wt=P[xt];wt===void 0&&(wt={type:void 0,texture:void 0},P[xt]=wt),(wt.type!==at||wt.texture!==Lt)&&(H!==xt&&(n.activeTexture(xt),H=xt),n.bindTexture(at,Lt||nt[at]),wt.type=at,wt.texture=Lt)}function N(){let at=P[H];at!==void 0&&at.type!==void 0&&(n.bindTexture(at.type,null),at.type=void 0,at.texture=void 0)}function X(){try{n.compressedTexImage2D.apply(n,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function lt(){try{n.texSubImage2D.apply(n,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function _t(){try{n.texSubImage3D.apply(n,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function ut(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function vt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Tt(){try{n.texStorage2D.apply(n,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Mt(){try{n.texStorage3D.apply(n,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Rt(){try{n.texImage2D.apply(n,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Bt(){try{n.texImage3D.apply(n,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Zt(at){V.equals(at)===!1&&(n.scissor(at.x,at.y,at.z,at.w),V.copy(at))}function Vt(at){W.equals(at)===!1&&(n.viewport(at.x,at.y,at.z,at.w),W.copy(at))}function Kt(at,Lt){let xt=c.get(Lt);xt===void 0&&(xt=new WeakMap,c.set(Lt,xt));let wt=xt.get(at);wt===void 0&&(wt=n.getUniformBlockIndex(Lt,at.name),xt.set(at,wt))}function re(at,Lt){let wt=c.get(Lt).get(at);l.get(Lt)!==wt&&(n.uniformBlockBinding(Lt,wt,at.__bindingPointIndex),l.set(Lt,wt))}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},H=null,P={},h={},p=new WeakMap,d=[],g=null,y=!1,m=null,u=null,w=null,_=null,x=null,I=null,E=null,L=new ee(0,0,0),A=0,v=!1,b=null,R=null,O=null,D=null,F=null,V.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ot,bindFramebuffer:ht,drawBuffers:dt,useProgram:yt,setBlending:B,setMaterial:T,setFlipSided:C,setCullFace:$,setLineWidth:tt,setPolygonOffset:K,setScissorTest:q,activeTexture:S,bindTexture:M,unbindTexture:N,compressedTexImage2D:X,compressedTexImage3D:it,texImage2D:Rt,texImage3D:Bt,updateUBOMapping:Kt,uniformBlockBinding:re,texStorage2D:Tt,texStorage3D:Mt,texSubImage2D:lt,texSubImage3D:_t,compressedTexSubImage2D:ut,compressedTexSubImage3D:vt,scissor:Zt,viewport:Vt,reset:Ce}}function Tu(n,t,e,i){let s=N1(i);switch(e){case Yu:return n*t;case Ku:return n*t;case ju:return n*t*2;case Jc:return n*t/s.components*s.byteLength;case th:return n*t/s.components*s.byteLength;case Qu:return n*t*2/s.components*s.byteLength;case eh:return n*t*2/s.components*s.byteLength;case Zu:return n*t*3/s.components*s.byteLength;case ei:return n*t*4/s.components*s.byteLength;case nh:return n*t*4/s.components*s.byteLength;case jo:case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jo:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:case Bl:return Math.max(n,16)*Math.max(t,8)/4;case Fl:case kl:return Math.max(n,8)*Math.max(t,8)/2;case Vl:case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ea:case sc:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ju:case oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ac:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N1(n){switch(n){case Ii:case Xu:return{byteLength:1,components:1};case Yr:case qu:case co:return{byteLength:2,components:1};case jc:case Qc:return{byteLength:2,components:4};case Ts:case Kc:case pi:return{byteLength:4,components:1};case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function F1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,f=new WeakMap,h,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,M){return d?new OffscreenCanvas(S,M):Zr("canvas")}function y(S,M,N){let X=1,it=q(S);if((it.width>N||it.height>N)&&(X=N/Math.max(it.width,it.height)),X<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let lt=Math.floor(X*it.width),_t=Math.floor(X*it.height);h===void 0&&(h=g(lt,_t));let ut=M?g(lt,_t):h;return ut.width=lt,ut.height=_t,ut.getContext("2d").drawImage(S,0,0,lt,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+lt+"x"+_t+")."),ut}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),S;return S}function m(S){return S.generateMipmaps}function u(S){n.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(S,M,N,X,it=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let lt=M;if(M===n.RED&&(N===n.FLOAT&&(lt=n.R32F),N===n.HALF_FLOAT&&(lt=n.R16F),N===n.UNSIGNED_BYTE&&(lt=n.R8)),M===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(lt=n.R8UI),N===n.UNSIGNED_SHORT&&(lt=n.R16UI),N===n.UNSIGNED_INT&&(lt=n.R32UI),N===n.BYTE&&(lt=n.R8I),N===n.SHORT&&(lt=n.R16I),N===n.INT&&(lt=n.R32I)),M===n.RG&&(N===n.FLOAT&&(lt=n.RG32F),N===n.HALF_FLOAT&&(lt=n.RG16F),N===n.UNSIGNED_BYTE&&(lt=n.RG8)),M===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(lt=n.RG8UI),N===n.UNSIGNED_SHORT&&(lt=n.RG16UI),N===n.UNSIGNED_INT&&(lt=n.RG32UI),N===n.BYTE&&(lt=n.RG8I),N===n.SHORT&&(lt=n.RG16I),N===n.INT&&(lt=n.RG32I)),M===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),N===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),N===n.UNSIGNED_INT&&(lt=n.RGB32UI),N===n.BYTE&&(lt=n.RGB8I),N===n.SHORT&&(lt=n.RGB16I),N===n.INT&&(lt=n.RGB32I)),M===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),N===n.UNSIGNED_INT&&(lt=n.RGBA32UI),N===n.BYTE&&(lt=n.RGBA8I),N===n.SHORT&&(lt=n.RGBA16I),N===n.INT&&(lt=n.RGBA32I)),M===n.RGB&&N===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),M===n.RGBA){let _t=it?Sa:me.getTransfer(X);N===n.FLOAT&&(lt=n.RGBA32F),N===n.HALF_FLOAT&&(lt=n.RGBA16F),N===n.UNSIGNED_BYTE&&(lt=_t===Ie?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(S,M){let N;return S?M===null||M===Ts||M===dr?N=n.DEPTH24_STENCIL8:M===pi?N=n.DEPTH32F_STENCIL8:M===Yr&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ts||M===dr?N=n.DEPTH_COMPONENT24:M===pi?N=n.DEPTH_COMPONENT32F:M===Yr&&(N=n.DEPTH_COMPONENT16),N}function I(S,M){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==kn&&S.minFilter!==di?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function E(S){let M=S.target;M.removeEventListener("dispose",E),A(M),M.isVideoTexture&&f.delete(M)}function L(S){let M=S.target;M.removeEventListener("dispose",L),b(M)}function A(S){let M=i.get(S);if(M.__webglInit===void 0)return;let N=S.source,X=p.get(N);if(X){let it=X[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&v(S),Object.keys(X).length===0&&p.delete(N)}i.remove(S)}function v(S){let M=i.get(S);n.deleteTexture(M.__webglTexture);let N=S.source,X=p.get(N);delete X[M.__cacheKey],o.memory.textures--}function b(S){let M=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let it=0;it<M.__webglFramebuffer[X].length;it++)n.deleteFramebuffer(M.__webglFramebuffer[X][it]);else n.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)n.deleteFramebuffer(M.__webglFramebuffer[X]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let N=S.textures;for(let X=0,it=N.length;X<it;X++){let lt=i.get(N[X]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),o.memory.textures--),i.remove(N[X])}i.remove(S)}let R=0;function O(){R=0}function D(){let S=R;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),R+=1,S}function F(S){let M=[];return M.push(S.wrapS),M.push(S.wrapT),M.push(S.wrapR||0),M.push(S.magFilter),M.push(S.minFilter),M.push(S.anisotropy),M.push(S.internalFormat),M.push(S.format),M.push(S.type),M.push(S.generateMipmaps),M.push(S.premultiplyAlpha),M.push(S.flipY),M.push(S.unpackAlignment),M.push(S.colorSpace),M.join()}function Z(S,M){let N=i.get(S);if(S.isVideoTexture&&tt(S),S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){let X=S.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(N,S,M);return}}e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+M)}function k(S,M){let N=i.get(S);if(S.version>0&&N.__version!==S.version){W(N,S,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+M)}function st(S,M){let N=i.get(S);if(S.version>0&&N.__version!==S.version){W(N,S,M);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+M)}function J(S,M){let N=i.get(S);if(S.version>0&&N.__version!==S.version){Q(N,S,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+M)}let H={[ni]:n.REPEAT,[bs]:n.CLAMP_TO_EDGE,[Nl]:n.MIRRORED_REPEAT},P={[kn]:n.NEAREST,[Nd]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Wa]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},U={[Bd]:n.NEVER,[qd]:n.ALWAYS,[Vd]:n.LESS,[ef]:n.LEQUAL,[Hd]:n.EQUAL,[Xd]:n.GEQUAL,[Gd]:n.GREATER,[Wd]:n.NOTEQUAL};function Y(S,M){if(M.type===pi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===di||M.magFilter===Wa||M.magFilter===_o||M.magFilter===ws||M.minFilter===di||M.minFilter===Wa||M.minFilter===_o||M.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,H[M.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,H[M.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,H[M.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,P[M.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,P[M.minFilter]),M.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,U[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===kn||M.minFilter!==_o&&M.minFilter!==ws||M.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");n.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function V(S,M){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",E));let X=M.source,it=p.get(X);it===void 0&&(it={},p.set(X,it));let lt=F(M);if(lt!==S.__cacheKey){it[lt]===void 0&&(it[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,N=!0),it[lt].usedTimes++;let _t=it[S.__cacheKey];_t!==void 0&&(it[S.__cacheKey].usedTimes--,_t.usedTimes===0&&v(M)),S.__cacheKey=lt,S.__webglTexture=it[lt].texture}return N}function W(S,M,N){let X=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=n.TEXTURE_3D);let it=V(S,M),lt=M.source;e.bindTexture(X,S.__webglTexture,n.TEXTURE0+N);let _t=i.get(lt);if(lt.version!==_t.__version||it===!0){e.activeTexture(n.TEXTURE0+N);let ut=me.getPrimaries(me.workingColorSpace),vt=M.colorSpace===Yi?null:me.getPrimaries(M.colorSpace),Tt=M.colorSpace===Yi||ut===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Mt=y(M.image,!1,s.maxTextureSize);Mt=K(M,Mt);let Rt=r.convert(M.format,M.colorSpace),Bt=r.convert(M.type),Zt=_(M.internalFormat,Rt,Bt,M.colorSpace,M.isVideoTexture);Y(X,M);let Vt,Kt=M.mipmaps,re=M.isVideoTexture!==!0,Ce=_t.__version===void 0||it===!0,at=lt.dataReady,Lt=I(M,Mt);if(M.isDepthTexture)Zt=x(M.format===pr,M.type),Ce&&(re?e.texStorage2D(n.TEXTURE_2D,1,Zt,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,Zt,Mt.width,Mt.height,0,Rt,Bt,null));else if(M.isDataTexture)if(Kt.length>0){re&&Ce&&e.texStorage2D(n.TEXTURE_2D,Lt,Zt,Kt[0].width,Kt[0].height);for(let xt=0,wt=Kt.length;xt<wt;xt++)Vt=Kt[xt],re?at&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Vt.width,Vt.height,Rt,Bt,Vt.data):e.texImage2D(n.TEXTURE_2D,xt,Zt,Vt.width,Vt.height,0,Rt,Bt,Vt.data);M.generateMipmaps=!1}else re?(Ce&&e.texStorage2D(n.TEXTURE_2D,Lt,Zt,Mt.width,Mt.height),at&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Rt,Bt,Mt.data)):e.texImage2D(n.TEXTURE_2D,0,Zt,Mt.width,Mt.height,0,Rt,Bt,Mt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){re&&Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Zt,Kt[0].width,Kt[0].height,Mt.depth);for(let xt=0,wt=Kt.length;xt<wt;xt++)if(Vt=Kt[xt],M.format!==ei)if(Rt!==null)if(re){if(at)if(M.layerUpdates.size>0){let Ot=Tu(Vt.width,Vt.height,M.format,M.type);for(let Ft of M.layerUpdates){let ie=Vt.data.subarray(Ft*Ot/Vt.data.BYTES_PER_ELEMENT,(Ft+1)*Ot/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,Ft,Vt.width,Vt.height,1,Rt,ie)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Vt.width,Vt.height,Mt.depth,Rt,Vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,Zt,Vt.width,Vt.height,Mt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?at&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Vt.width,Vt.height,Mt.depth,Rt,Bt,Vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,Zt,Vt.width,Vt.height,Mt.depth,0,Rt,Bt,Vt.data)}else{re&&Ce&&e.texStorage2D(n.TEXTURE_2D,Lt,Zt,Kt[0].width,Kt[0].height);for(let xt=0,wt=Kt.length;xt<wt;xt++)Vt=Kt[xt],M.format!==ei?Rt!==null?re?at&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,Vt.width,Vt.height,Rt,Vt.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,Zt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?at&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Vt.width,Vt.height,Rt,Bt,Vt.data):e.texImage2D(n.TEXTURE_2D,xt,Zt,Vt.width,Vt.height,0,Rt,Bt,Vt.data)}else if(M.isDataArrayTexture)if(re){if(Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Zt,Mt.width,Mt.height,Mt.depth),at)if(M.layerUpdates.size>0){let xt=Tu(Mt.width,Mt.height,M.format,M.type);for(let wt of M.layerUpdates){let Ot=Mt.data.subarray(wt*xt/Mt.data.BYTES_PER_ELEMENT,(wt+1)*xt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,wt,Mt.width,Mt.height,1,Rt,Bt,Ot)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Rt,Bt,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Zt,Mt.width,Mt.height,Mt.depth,0,Rt,Bt,Mt.data);else if(M.isData3DTexture)re?(Ce&&e.texStorage3D(n.TEXTURE_3D,Lt,Zt,Mt.width,Mt.height,Mt.depth),at&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Rt,Bt,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,Zt,Mt.width,Mt.height,Mt.depth,0,Rt,Bt,Mt.data);else if(M.isFramebufferTexture){if(Ce)if(re)e.texStorage2D(n.TEXTURE_2D,Lt,Zt,Mt.width,Mt.height);else{let xt=Mt.width,wt=Mt.height;for(let Ot=0;Ot<Lt;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,Zt,xt,wt,0,Rt,Bt,null),xt>>=1,wt>>=1}}else if(Kt.length>0){if(re&&Ce){let xt=q(Kt[0]);e.texStorage2D(n.TEXTURE_2D,Lt,Zt,xt.width,xt.height)}for(let xt=0,wt=Kt.length;xt<wt;xt++)Vt=Kt[xt],re?at&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Rt,Bt,Vt):e.texImage2D(n.TEXTURE_2D,xt,Zt,Rt,Bt,Vt);M.generateMipmaps=!1}else if(re){if(Ce){let xt=q(Mt);e.texStorage2D(n.TEXTURE_2D,Lt,Zt,xt.width,xt.height)}at&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,Bt,Mt)}else e.texImage2D(n.TEXTURE_2D,0,Zt,Rt,Bt,Mt);m(M)&&u(X),_t.__version=lt.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function Q(S,M,N){if(M.image.length!==6)return;let X=V(S,M),it=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+N);let lt=i.get(it);if(it.version!==lt.__version||X===!0){e.activeTexture(n.TEXTURE0+N);let _t=me.getPrimaries(me.workingColorSpace),ut=M.colorSpace===Yi?null:me.getPrimaries(M.colorSpace),vt=M.colorSpace===Yi||_t===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Tt=M.isCompressedTexture||M.image[0].isCompressedTexture,Mt=M.image[0]&&M.image[0].isDataTexture,Rt=[];for(let wt=0;wt<6;wt++)!Tt&&!Mt?Rt[wt]=y(M.image[wt],!0,s.maxCubemapSize):Rt[wt]=Mt?M.image[wt].image:M.image[wt],Rt[wt]=K(M,Rt[wt]);let Bt=Rt[0],Zt=r.convert(M.format,M.colorSpace),Vt=r.convert(M.type),Kt=_(M.internalFormat,Zt,Vt,M.colorSpace),re=M.isVideoTexture!==!0,Ce=lt.__version===void 0||X===!0,at=it.dataReady,Lt=I(M,Bt);Y(n.TEXTURE_CUBE_MAP,M);let xt;if(Tt){re&&Ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Kt,Bt.width,Bt.height);for(let wt=0;wt<6;wt++){xt=Rt[wt].mipmaps;for(let Ot=0;Ot<xt.length;Ot++){let Ft=xt[Ot];M.format!==ei?Zt!==null?re?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot,0,0,Ft.width,Ft.height,Zt,Ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot,Kt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot,0,0,Ft.width,Ft.height,Zt,Vt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot,Kt,Ft.width,Ft.height,0,Zt,Vt,Ft.data)}}}else{if(xt=M.mipmaps,re&&Ce){xt.length>0&&Lt++;let wt=q(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Kt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Mt){re?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Rt[wt].width,Rt[wt].height,Zt,Vt,Rt[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Kt,Rt[wt].width,Rt[wt].height,0,Zt,Vt,Rt[wt].data);for(let Ot=0;Ot<xt.length;Ot++){let ie=xt[Ot].image[wt].image;re?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot+1,0,0,ie.width,ie.height,Zt,Vt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot+1,Kt,ie.width,ie.height,0,Zt,Vt,ie.data)}}else{re?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Zt,Vt,Rt[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Kt,Zt,Vt,Rt[wt]);for(let Ot=0;Ot<xt.length;Ot++){let Ft=xt[Ot];re?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot+1,0,0,Zt,Vt,Ft.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot+1,Kt,Zt,Vt,Ft.image[wt])}}}m(M)&&u(n.TEXTURE_CUBE_MAP),lt.__version=it.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function nt(S,M,N,X,it,lt){let _t=r.convert(N.format,N.colorSpace),ut=r.convert(N.type),vt=_(N.internalFormat,_t,ut,N.colorSpace),Tt=i.get(M),Mt=i.get(N);if(Mt.__renderTarget=M,!Tt.__hasExternalTextures){let Rt=Math.max(1,M.width>>lt),Bt=Math.max(1,M.height>>lt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,lt,vt,Rt,Bt,M.depth,0,_t,ut,null):e.texImage2D(it,lt,vt,Rt,Bt,0,_t,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,S),$(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,it,Mt.__webglTexture,0,C(M)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,it,Mt.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function j(S,M,N){if(n.bindRenderbuffer(n.RENDERBUFFER,S),M.depthBuffer){let X=M.depthTexture,it=X&&X.isDepthTexture?X.type:null,lt=x(M.stencilBuffer,it),_t=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=C(M);$(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,lt,M.width,M.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,lt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,lt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,S)}else{let X=M.textures;for(let it=0;it<X.length;it++){let lt=X[it],_t=r.convert(lt.format,lt.colorSpace),ut=r.convert(lt.type),vt=_(lt.internalFormat,_t,ut,lt.colorSpace),Tt=C(M);N&&$(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,vt,M.width,M.height):$(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,vt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,vt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(S,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,S),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);let it=X.__webglTexture,lt=C(M);if(M.depthTexture.format===ar)$(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(M.depthTexture.format===pr)$(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ht(S){let M=i.get(S),N=S.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==S.depthTexture){let X=S.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",it)};X.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=X}if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");ot(M.__webglFramebuffer,S)}else if(N){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=n.createRenderbuffer(),j(M.__webglDepthbuffer[X],S,!1);else{let it=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),j(M.__webglDepthbuffer,S,!1);else{let X=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(S,M,N){let X=i.get(S);M!==void 0&&nt(X.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&ht(S)}function yt(S){let M=S.texture,N=i.get(S),X=i.get(M);S.addEventListener("dispose",L);let it=S.textures,lt=S.isWebGLCubeRenderTarget===!0,_t=it.length>1;if(_t||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=M.version,o.memory.textures++),lt){N.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[ut]=[];for(let vt=0;vt<M.mipmaps.length;vt++)N.__webglFramebuffer[ut][vt]=n.createFramebuffer()}else N.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)N.__webglFramebuffer[ut]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(_t)for(let ut=0,vt=it.length;ut<vt;ut++){let Tt=i.get(it[ut]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(S.samples>0&&$(S)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){let vt=it[ut];N.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[ut]);let Tt=r.convert(vt.format,vt.colorSpace),Mt=r.convert(vt.type),Rt=_(vt.internalFormat,Tt,Mt,vt.colorSpace,S.isXRRenderTarget===!0),Bt=C(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Rt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,N.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),j(N.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Y(n.TEXTURE_CUBE_MAP,M);for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)nt(N.__webglFramebuffer[ut][vt],S,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,vt);else nt(N.__webglFramebuffer[ut],S,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(M)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ut=0,vt=it.length;ut<vt;ut++){let Tt=it[ut],Mt=i.get(Tt);e.bindTexture(n.TEXTURE_2D,Mt.__webglTexture),Y(n.TEXTURE_2D,Tt),nt(N.__webglFramebuffer,S,Tt,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,0),m(Tt)&&u(n.TEXTURE_2D)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ut=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,X.__webglTexture),Y(ut,M),M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)nt(N.__webglFramebuffer[vt],S,M,n.COLOR_ATTACHMENT0,ut,vt);else nt(N.__webglFramebuffer,S,M,n.COLOR_ATTACHMENT0,ut,0);m(M)&&u(ut),e.unbindTexture()}S.depthBuffer&&ht(S)}function et(S){let M=S.textures;for(let N=0,X=M.length;N<X;N++){let it=M[N];if(m(it)){let lt=w(S),_t=i.get(it).__webglTexture;e.bindTexture(lt,_t),u(lt),e.unbindTexture()}}}let ft=[],B=[];function T(S){if(S.samples>0){if($(S)===!1){let M=S.textures,N=S.width,X=S.height,it=n.COLOR_BUFFER_BIT,lt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(S),ut=M.length>1;if(ut)for(let vt=0;vt<M.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);let Tt=i.get(M[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,N,X,0,0,N,X,it,n.NEAREST),l===!0&&(ft.length=0,B.length=0,ft.push(n.COLOR_ATTACHMENT0+vt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(ft.push(lt),B.push(lt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let vt=0;vt<M.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);let Tt=i.get(M[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let M=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function C(S){return Math.min(s.maxSamples,S.samples)}function $(S){let M=i.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function tt(S){let M=o.render.frame;f.get(S)!==M&&(f.set(S,M),S.update())}function K(S,M){let N=S.colorSpace,X=S.format,it=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==Sr&&N!==Yi&&(me.getTransfer(N)===Ie?(X!==ei||it!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}function q(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=k,this.setTexture3D=st,this.setTextureCube=J,this.rebindTextures=dt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=T,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=$}function O1(n,t){function e(i,s=Yi){let r,o=me.getTransfer(s);if(i===Ii)return n.UNSIGNED_BYTE;if(i===jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xu)return n.BYTE;if(i===qu)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===Kc)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===co)return n.HALF_FLOAT;if(i===Yu)return n.ALPHA;if(i===Zu)return n.RGB;if(i===ei)return n.RGBA;if(i===Ku)return n.LUMINANCE;if(i===ju)return n.LUMINANCE_ALPHA;if(i===ar)return n.DEPTH_COMPONENT;if(i===pr)return n.DEPTH_STENCIL;if(i===Jc)return n.RED;if(i===th)return n.RED_INTEGER;if(i===Qu)return n.RG;if(i===eh)return n.RG_INTEGER;if(i===nh)return n.RGBA_INTEGER;if(i===jo||i===Qo||i===Jo||i===ta)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fl||i===Ol||i===kl||i===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vl||i===Hl||i===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vl||i===Hl)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===Zl||i===Kl||i===jl||i===Ql||i===Jl||i===tc||i===ec||i===nc||i===ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ql)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$l)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ql)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ic)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ea||i===sc||i===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ea)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ju||i===oc||i===ac||i===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ea)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Sc=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qt=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},k1={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),u=this._getHandJoint(c,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=f.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qn({vertexShader:B1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new Je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ec=class extends Ji{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,p=null,d=null,g=null,y=new Tc,m=e.getContextAttributes(),u=null,w=null,_=[],x=[],I=new St,E=null,L=new un;L.viewport=new Ee;let A=new un;A.viewport=new Ee;let v=[L,A],b=new Sc,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=_[W];return Q===void 0&&(Q=new Wr,_[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=_[W];return Q===void 0&&(Q=new Wr,_[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=_[W];return Q===void 0&&(Q=new Wr,_[W]=Q),Q.getHandSpace()};function D(W){let Q=x.indexOf(W.inputSource);if(Q===-1)return;let nt=_[Q];nt!==void 0&&(nt.update(W.inputSource,W.frame,c||o),nt.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Z);for(let W=0;W<_.length;W++){let Q=x[W];Q!==null&&(x[W]=null,_[W].disconnect(Q))}R=null,O=null,y.reset(),t.setRenderTarget(u),d=null,p=null,h=null,s=null,w=null,V.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Li(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,nt=null,j=null;m.depth&&(j=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?pr:ar,nt=m.stencil?dr:Ts);let ot={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};h=new XRWebGLBinding(s,e),p=h.createProjectionLayer(ot),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),w=new Li(p.textureWidth,p.textureHeight,{format:ei,type:Ii,depthTexture:new fa(p.textureWidth,p.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Z(W){for(let Q=0;Q<W.removed.length;Q++){let nt=W.removed[Q],j=x.indexOf(nt);j>=0&&(x[j]=null,_[j].disconnect(nt))}for(let Q=0;Q<W.added.length;Q++){let nt=W.added[Q],j=x.indexOf(nt);if(j===-1){for(let ht=0;ht<_.length;ht++)if(ht>=x.length){x.push(nt),j=ht;break}else if(x[ht]===null){x[ht]=nt,j=ht;break}if(j===-1)break}let ot=_[j];ot&&ot.connect(nt)}}let k=new G,st=new G;function J(W,Q,nt){k.setFromMatrixPosition(Q.matrixWorld),st.setFromMatrixPosition(nt.matrixWorld);let j=k.distanceTo(st),ot=Q.projectionMatrix.elements,ht=nt.projectionMatrix.elements,dt=ot[14]/(ot[10]-1),yt=ot[14]/(ot[10]+1),et=(ot[9]+1)/ot[5],ft=(ot[9]-1)/ot[5],B=(ot[8]-1)/ot[0],T=(ht[8]+1)/ht[0],C=dt*B,$=dt*T,tt=j/(-B+T),K=tt*-B;if(Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(K),W.translateZ(tt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ot[10]===-1)W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let q=dt+tt,S=yt+tt,M=C-K,N=$+(j-K),X=et*yt/S*q,it=ft*yt/S*q;W.projectionMatrix.makePerspective(M,N,X,it,q,S),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function H(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Q=W.near,nt=W.far;y.texture!==null&&(y.depthNear>0&&(Q=y.depthNear),y.depthFar>0&&(nt=y.depthFar)),b.near=A.near=L.near=Q,b.far=A.far=L.far=nt,(R!==b.near||O!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,O=b.far),L.layers.mask=W.layers.mask|2,A.layers.mask=W.layers.mask|4,b.layers.mask=L.layers.mask|A.layers.mask;let j=W.parent,ot=b.cameras;H(b,j);for(let ht=0;ht<ot.length;ht++)H(ot[ht],j);ot.length===2?J(b,L,A):b.projectionMatrix.copy(L.projectionMatrix),P(W,b,j)};function P(W,Q,nt){nt===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(nt.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=sa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let U=null;function Y(W,Q){if(f=Q.getViewerPose(c||o),g=Q,f!==null){let nt=f.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let j=!1;nt.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let ht=0;ht<nt.length;ht++){let dt=nt[ht],yt=null;if(d!==null)yt=d.getViewport(dt);else{let ft=h.getViewSubImage(p,dt);yt=ft.viewport,ht===0&&(t.setRenderTargetTextures(w,ft.colorTexture,p.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(w))}let et=v[ht];et===void 0&&(et=new un,et.layers.enable(ht),et.viewport=new Ee,v[ht]=et),et.matrix.fromArray(dt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(dt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(yt.x,yt.y,yt.width,yt.height),ht===0&&(b.matrix.copy(et.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(et)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")){let ht=h.getDepthInformation(nt[0]);ht&&ht.isValid&&ht.texture&&y.init(t,ht,s.renderState)}}for(let nt=0;nt<_.length;nt++){let j=x[nt],ot=_[nt];j!==null&&ot!==void 0&&ot.update(j,Q,c||o)}U&&U(W,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let V=new of;V.setAnimationLoop(Y),this.setAnimationLoop=function(W){U=W},this.dispose=function(){}}},vs=new mi,H1=new Re;function G1(n,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,rf(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,w,_,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),h(m,u)):u.isMeshPhongMaterial?(r(m,u),f(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&d(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,w,_):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===yn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===yn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let w=t.get(u),_=w.envMap,x=w.envMapRotation;_&&(m.envMap.value=_,vs.copy(x),vs.x*=-1,vs.y*=-1,vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(vs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,w,_){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*w,m.scale.value=_*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,w){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===yn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){let w=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,_){let x=_.program;i.uniformBlockBinding(w,x)}function c(w,_){let x=s[w.id];x===void 0&&(g(w),x=f(w),s[w.id]=x,w.addEventListener("dispose",m));let I=_.program;i.updateUBOMapping(w,I);let E=t.render.frame;r[w.id]!==E&&(p(w),r[w.id]=E)}function f(w){let _=h();w.__bindingPointIndex=_;let x=n.createBuffer(),I=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,I,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let _=s[w.id],x=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,L=x.length;E<L;E++){let A=Array.isArray(x[E])?x[E]:[x[E]];for(let v=0,b=A.length;v<b;v++){let R=A[v];if(d(R,E,v,I)===!0){let O=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],F=0;for(let Z=0;Z<D.length;Z++){let k=D[Z],st=y(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,O+F,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,F),F+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,_,x,I){let E=w.value,L=_+"_"+x;if(I[L]===void 0)return typeof E=="number"||typeof E=="boolean"?I[L]=E:I[L]=E.clone(),!0;{let A=I[L];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return I[L]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(w){let _=w.uniforms,x=0,I=16;for(let L=0,A=_.length;L<A;L++){let v=Array.isArray(_[L])?_[L]:[_[L]];for(let b=0,R=v.length;b<R;b++){let O=v[b],D=Array.isArray(O.value)?O.value:[O.value];for(let F=0,Z=D.length;F<Z;F++){let k=D[F],st=y(k),J=x%I,H=J%st.boundary,P=J+H;x+=H,P!==0&&I-P<st.storage&&(x+=I-P),O.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=st.storage}}}let E=x%I;return E>0&&(x+=I-E),w.__size=x,w.__cache={},this}function y(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function m(w){let _=w.target;_.removeEventListener("dispose",m);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var gr=class{constructor(t={}){let{canvas:e=Yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,u=null,w=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ge,this.toneMapping=ji,this.toneMappingExposure=1;let x=this,I=!1,E=0,L=0,A=null,v=-1,b=null,R=new Ee,O=new Ee,D=null,F=new ee(0),Z=0,k=e.width,st=e.height,J=1,H=null,P=null,U=new Ee(0,0,k,st),Y=new Ee(0,0,k,st),V=!1,W=new Qr,Q=!1,nt=!1,j=new Re,ot=new Re,ht=new G,dt=new Ee,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function ft(){return A===null?J:1}let B=i;function T(z,rt){return e.getContext(z,rt)}try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),B===null){let rt="webgl2";if(B=T(rt,z),B===null)throw T(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let C,$,tt,K,q,S,M,N,X,it,lt,_t,ut,vt,Tt,Mt,Rt,Bt,Zt,Vt,Kt,re,Ce,at;function Lt(){C=new og(B),C.init(),re=new O1(B,C),$=new tg(B,C,t,re),tt=new z1(B,C),$.reverseDepthBuffer&&p&&tt.buffers.depth.setReversed(!0),K=new cg(B),q=new b1,S=new F1(B,C,tt,q,$,re,K),M=new ng(x),N=new rg(x),X=new gp(B),Ce=new Q0(B,X),it=new ag(B,X,K,Ce),lt=new ug(B,it,X,K),Zt=new hg(B,$,S),Mt=new eg(q),_t=new M1(x,M,N,C,$,Ce,Mt),ut=new G1(x,q),vt=new S1,Tt=new P1(C),Bt=new j0(x,M,N,tt,lt,d,l),Rt=new D1(x,lt,$),at=new W1(B,K,$,tt),Vt=new J0(B,C,K),Kt=new lg(B,C,K),K.programs=_t.programs,x.capabilities=$,x.extensions=C,x.properties=q,x.renderLists=vt,x.shadowMap=Rt,x.state=tt,x.info=K}Lt();let xt=new Ec(x,B);this.xr=xt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let z=C.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=C.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(z){z!==void 0&&(J=z,this.setSize(k,st,!1))},this.getSize=function(z){return z.set(k,st)},this.setSize=function(z,rt,mt=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=z,st=rt,e.width=Math.floor(z*J),e.height=Math.floor(rt*J),mt===!0&&(e.style.width=z+"px",e.style.height=rt+"px"),this.setViewport(0,0,z,rt)},this.getDrawingBufferSize=function(z){return z.set(k*J,st*J).floor()},this.setDrawingBufferSize=function(z,rt,mt){k=z,st=rt,J=mt,e.width=Math.floor(z*mt),e.height=Math.floor(rt*mt),this.setViewport(0,0,z,rt)},this.getCurrentViewport=function(z){return z.copy(R)},this.getViewport=function(z){return z.copy(U)},this.setViewport=function(z,rt,mt,gt){z.isVector4?U.set(z.x,z.y,z.z,z.w):U.set(z,rt,mt,gt),tt.viewport(R.copy(U).multiplyScalar(J).round())},this.getScissor=function(z){return z.copy(Y)},this.setScissor=function(z,rt,mt,gt){z.isVector4?Y.set(z.x,z.y,z.z,z.w):Y.set(z,rt,mt,gt),tt.scissor(O.copy(Y).multiplyScalar(J).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(z){tt.setScissorTest(V=z)},this.setOpaqueSort=function(z){H=z},this.setTransparentSort=function(z){P=z},this.getClearColor=function(z){return z.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(z=!0,rt=!0,mt=!0){let gt=0;if(z){let ct=!1;if(A!==null){let It=A.texture.format;ct=It===nh||It===eh||It===th}if(ct){let It=A.texture.type,kt=It===Ii||It===Ts||It===Yr||It===dr||It===jc||It===Qc,Gt=Bt.getClearColor(),Wt=Bt.getClearAlpha(),se=Gt.r,oe=Gt.g,Xt=Gt.b;kt?(g[0]=se,g[1]=oe,g[2]=Xt,g[3]=Wt,B.clearBufferuiv(B.COLOR,0,g)):(y[0]=se,y[1]=oe,y[2]=Xt,y[3]=Wt,B.clearBufferiv(B.COLOR,0,y))}else gt|=B.COLOR_BUFFER_BIT}rt&&(gt|=B.DEPTH_BUFFER_BIT),mt&&(gt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),vt.dispose(),Tt.dispose(),q.dispose(),M.dispose(),N.dispose(),lt.dispose(),Ce.dispose(),at.dispose(),_t.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Et),xt.removeEventListener("sessionend",Pt),Jt.stop()};function wt(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let z=K.autoReset,rt=Rt.enabled,mt=Rt.autoUpdate,gt=Rt.needsUpdate,ct=Rt.type;Lt(),K.autoReset=z,Rt.enabled=rt,Rt.autoUpdate=mt,Rt.needsUpdate=gt,Rt.type=ct}function Ft(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function ie(z){let rt=z.target;rt.removeEventListener("dispose",ie),Fe(rt)}function Fe(z){sn(z),q.remove(z)}function sn(z){let rt=q.get(z).programs;rt!==void 0&&(rt.forEach(function(mt){_t.releaseProgram(mt)}),z.isShaderMaterial&&_t.releaseShaderCache(z))}this.renderBufferDirect=function(z,rt,mt,gt,ct,It){rt===null&&(rt=yt);let kt=ct.isMesh&&ct.matrixWorld.determinant()<0,Gt=cn(z,rt,mt,gt,ct);tt.setMaterial(gt,kt);let Wt=mt.index,se=1;if(gt.wireframe===!0){if(Wt=it.getWireframeAttribute(mt),Wt===void 0)return;se=2}let oe=mt.drawRange,Xt=mt.attributes.position,ye=oe.start*se,Ue=(oe.start+oe.count)*se;It!==null&&(ye=Math.max(ye,It.start*se),Ue=Math.min(Ue,(It.start+It.count)*se)),Wt!==null?(ye=Math.max(ye,0),Ue=Math.min(Ue,Wt.count)):Xt!=null&&(ye=Math.max(ye,0),Ue=Math.min(Ue,Xt.count));let Oe=Ue-ye;if(Oe<0||Oe===1/0)return;Ce.setup(ct,gt,Gt,mt,Wt);let Pn,Se=Vt;if(Wt!==null&&(Pn=X.get(Wt),Se=Kt,Se.setIndex(Pn)),ct.isMesh)gt.wireframe===!0?(tt.setLineWidth(gt.wireframeLinewidth*ft()),Se.setMode(B.LINES)):Se.setMode(B.TRIANGLES);else if(ct.isLine){let Yt=gt.linewidth;Yt===void 0&&(Yt=1),tt.setLineWidth(Yt*ft()),ct.isLineSegments?Se.setMode(B.LINES):ct.isLineLoop?Se.setMode(B.LINE_LOOP):Se.setMode(B.LINE_STRIP)}else ct.isPoints?Se.setMode(B.POINTS):ct.isSprite&&Se.setMode(B.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)Se.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(C.get("WEBGL_multi_draw"))Se.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let Yt=ct._multiDrawStarts,Mi=ct._multiDrawCounts,Te=ct._multiDrawCount,jn=Wt?X.get(Wt).bytesPerElement:1,Os=q.get(gt).currentProgram.getUniforms();for(let zn=0;zn<Te;zn++)Os.setValue(B,"_gl_DrawID",zn),Se.render(Yt[zn]/jn,Mi[zn])}else if(ct.isInstancedMesh)Se.renderInstances(ye,Oe,ct.count);else if(mt.isInstancedBufferGeometry){let Yt=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Mi=Math.min(mt.instanceCount,Yt);Se.renderInstances(ye,Oe,Mi)}else Se.render(ye,Oe)};function pt(z,rt,mt){z.transparent===!0&&z.side===ze&&z.forceSinglePass===!1?(z.side=yn,z.needsUpdate=!0,he(z,rt,mt),z.side=Qi,z.needsUpdate=!0,he(z,rt,mt),z.side=ze):he(z,rt,mt)}this.compile=function(z,rt,mt=null){mt===null&&(mt=z),u=Tt.get(mt),u.init(rt),_.push(u),mt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(u.pushLight(ct),ct.castShadow&&u.pushShadow(ct))}),z!==mt&&z.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(u.pushLight(ct),ct.castShadow&&u.pushShadow(ct))}),u.setupLights();let gt=new Set;return z.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let It=ct.material;if(It)if(Array.isArray(It))for(let kt=0;kt<It.length;kt++){let Gt=It[kt];pt(Gt,mt,ct),gt.add(Gt)}else pt(It,mt,ct),gt.add(It)}),_.pop(),u=null,gt},this.compileAsync=function(z,rt,mt=null){let gt=this.compile(z,rt,mt);return new Promise(ct=>{function It(){if(gt.forEach(function(kt){q.get(kt).currentProgram.isReady()&&gt.delete(kt)}),gt.size===0){ct(z);return}setTimeout(It,10)}C.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let At=null;function bt(z){At&&At(z)}function Et(){Jt.stop()}function Pt(){Jt.start()}let Jt=new of;Jt.setAnimationLoop(bt),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(z){At=z,xt.setAnimationLoop(z),z===null?Jt.stop():Jt.start()},xt.addEventListener("sessionstart",Et),xt.addEventListener("sessionend",Pt),this.render=function(z,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(rt),rt=xt.getCamera()),z.isScene===!0&&z.onBeforeRender(x,z,rt,A),u=Tt.get(z,_.length),u.init(rt),_.push(u),ot.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),W.setFromProjectionMatrix(ot),nt=this.localClippingEnabled,Q=Mt.init(this.clippingPlanes,nt),m=vt.get(z,w.length),m.init(),w.push(m),xt.enabled===!0&&xt.isPresenting===!0){let It=x.xr.getDepthSensingMesh();It!==null&&jt(It,rt,-1/0,x.sortObjects)}jt(z,rt,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(H,P),et=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,et&&Bt.addToRenderList(m,z),this.info.render.frame++,Q===!0&&Mt.beginShadows();let mt=u.state.shadowsArray;Rt.render(mt,z,rt),Q===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let gt=m.opaque,ct=m.transmissive;if(u.setupLights(),rt.isArrayCamera){let It=rt.cameras;if(ct.length>0)for(let kt=0,Gt=It.length;kt<Gt;kt++){let Wt=It[kt];qt(gt,ct,z,Wt)}et&&Bt.render(z);for(let kt=0,Gt=It.length;kt<Gt;kt++){let Wt=It[kt];de(m,z,Wt,Wt.viewport)}}else ct.length>0&&qt(gt,ct,z,rt),et&&Bt.render(z),de(m,z,rt);A!==null&&(S.updateMultisampleRenderTarget(A),S.updateRenderTargetMipmap(A)),z.isScene===!0&&z.onAfterRender(x,z,rt),Ce.resetDefaultState(),v=-1,b=null,_.pop(),_.length>0?(u=_[_.length-1],Q===!0&&Mt.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function jt(z,rt,mt,gt){if(z.visible===!1)return;if(z.layers.test(rt.layers)){if(z.isGroup)mt=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(rt);else if(z.isLight)u.pushLight(z),z.castShadow&&u.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||W.intersectsSprite(z)){gt&&dt.setFromMatrixPosition(z.matrixWorld).applyMatrix4(ot);let kt=lt.update(z),Gt=z.material;Gt.visible&&m.push(z,kt,Gt,mt,dt.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||W.intersectsObject(z))){let kt=lt.update(z),Gt=z.material;if(gt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),dt.copy(z.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),dt.copy(kt.boundingSphere.center)),dt.applyMatrix4(z.matrixWorld).applyMatrix4(ot)),Array.isArray(Gt)){let Wt=kt.groups;for(let se=0,oe=Wt.length;se<oe;se++){let Xt=Wt[se],ye=Gt[Xt.materialIndex];ye&&ye.visible&&m.push(z,kt,ye,mt,dt.z,Xt)}}else Gt.visible&&m.push(z,kt,Gt,mt,dt.z,null)}}let It=z.children;for(let kt=0,Gt=It.length;kt<Gt;kt++)jt(It[kt],rt,mt,gt)}function de(z,rt,mt,gt){let ct=z.opaque,It=z.transmissive,kt=z.transparent;u.setupLightsView(mt),Q===!0&&Mt.setGlobalState(x.clippingPlanes,mt),gt&&tt.viewport(R.copy(gt)),ct.length>0&&Ht(ct,rt,mt),It.length>0&&Ht(It,rt,mt),kt.length>0&&Ht(kt,rt,mt),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function qt(z,rt,mt,gt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[gt.id]===void 0&&(u.state.transmissionRenderTarget[gt.id]=new Li(1,1,{generateMipmaps:!0,type:C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float")?co:Ii,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let It=u.state.transmissionRenderTarget[gt.id],kt=gt.viewport||R;It.setSize(kt.z,kt.w);let Gt=x.getRenderTarget();x.setRenderTarget(It),x.getClearColor(F),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),et&&Bt.render(mt);let Wt=x.toneMapping;x.toneMapping=ji;let se=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),u.setupLightsView(gt),Q===!0&&Mt.setGlobalState(x.clippingPlanes,gt),Ht(z,mt,gt),S.updateMultisampleRenderTarget(It),S.updateRenderTargetMipmap(It),C.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Xt=0,ye=rt.length;Xt<ye;Xt++){let Ue=rt[Xt],Oe=Ue.object,Pn=Ue.geometry,Se=Ue.material,Yt=Ue.group;if(Se.side===ze&&Oe.layers.test(gt.layers)){let Mi=Se.side;Se.side=yn,Se.needsUpdate=!0,fe(Oe,mt,gt,Pn,Se,Yt),Se.side=Mi,Se.needsUpdate=!0,oe=!0}}oe===!0&&(S.updateMultisampleRenderTarget(It),S.updateRenderTargetMipmap(It))}x.setRenderTarget(Gt),x.setClearColor(F,Z),se!==void 0&&(gt.viewport=se),x.toneMapping=Wt}function Ht(z,rt,mt){let gt=rt.isScene===!0?rt.overrideMaterial:null;for(let ct=0,It=z.length;ct<It;ct++){let kt=z[ct],Gt=kt.object,Wt=kt.geometry,se=gt===null?kt.material:gt,oe=kt.group;Gt.layers.test(mt.layers)&&fe(Gt,rt,mt,Wt,se,oe)}}function fe(z,rt,mt,gt,ct,It){z.onBeforeRender(x,rt,mt,gt,ct,It),z.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ct.onBeforeRender(x,rt,mt,gt,z,It),ct.transparent===!0&&ct.side===ze&&ct.forceSinglePass===!1?(ct.side=yn,ct.needsUpdate=!0,x.renderBufferDirect(mt,rt,gt,ct,z,It),ct.side=Qi,ct.needsUpdate=!0,x.renderBufferDirect(mt,rt,gt,ct,z,It),ct.side=ze):x.renderBufferDirect(mt,rt,gt,ct,z,It),z.onAfterRender(x,rt,mt,gt,ct,It)}function he(z,rt,mt){rt.isScene!==!0&&(rt=yt);let gt=q.get(z),ct=u.state.lights,It=u.state.shadowsArray,kt=ct.state.version,Gt=_t.getParameters(z,ct.state,It,rt,mt),Wt=_t.getProgramCacheKey(Gt),se=gt.programs;gt.environment=z.isMeshStandardMaterial?rt.environment:null,gt.fog=rt.fog,gt.envMap=(z.isMeshStandardMaterial?N:M).get(z.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&z.envMap===null?rt.environmentRotation:z.envMapRotation,se===void 0&&(z.addEventListener("dispose",ie),se=new Map,gt.programs=se);let oe=se.get(Wt);if(oe!==void 0){if(gt.currentProgram===oe&&gt.lightsStateVersion===kt)return Dt(z,Gt),oe}else Gt.uniforms=_t.getUniforms(z),z.onBeforeCompile(Gt,x),oe=_t.acquireProgram(Gt,Wt),se.set(Wt,oe),gt.uniforms=Gt.uniforms;let Xt=gt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Xt.clippingPlanes=Mt.uniform),Dt(z,Gt),gt.needsLights=hn(z),gt.lightsStateVersion=kt,gt.needsLights&&(Xt.ambientLightColor.value=ct.state.ambient,Xt.lightProbe.value=ct.state.probe,Xt.directionalLights.value=ct.state.directional,Xt.directionalLightShadows.value=ct.state.directionalShadow,Xt.spotLights.value=ct.state.spot,Xt.spotLightShadows.value=ct.state.spotShadow,Xt.rectAreaLights.value=ct.state.rectArea,Xt.ltc_1.value=ct.state.rectAreaLTC1,Xt.ltc_2.value=ct.state.rectAreaLTC2,Xt.pointLights.value=ct.state.point,Xt.pointLightShadows.value=ct.state.pointShadow,Xt.hemisphereLights.value=ct.state.hemi,Xt.directionalShadowMap.value=ct.state.directionalShadowMap,Xt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Xt.spotShadowMap.value=ct.state.spotShadowMap,Xt.spotLightMatrix.value=ct.state.spotLightMatrix,Xt.spotLightMap.value=ct.state.spotLightMap,Xt.pointShadowMap.value=ct.state.pointShadowMap,Xt.pointShadowMatrix.value=ct.state.pointShadowMatrix),gt.currentProgram=oe,gt.uniformsList=null,oe}function ve(z){if(z.uniformsList===null){let rt=z.currentProgram.getUniforms();z.uniformsList=cr.seqWithValue(rt.seq,z.uniforms)}return z.uniformsList}function Dt(z,rt){let mt=q.get(z);mt.outputColorSpace=rt.outputColorSpace,mt.batching=rt.batching,mt.batchingColor=rt.batchingColor,mt.instancing=rt.instancing,mt.instancingColor=rt.instancingColor,mt.instancingMorph=rt.instancingMorph,mt.skinning=rt.skinning,mt.morphTargets=rt.morphTargets,mt.morphNormals=rt.morphNormals,mt.morphColors=rt.morphColors,mt.morphTargetsCount=rt.morphTargetsCount,mt.numClippingPlanes=rt.numClippingPlanes,mt.numIntersection=rt.numClipIntersection,mt.vertexAlphas=rt.vertexAlphas,mt.vertexTangents=rt.vertexTangents,mt.toneMapping=rt.toneMapping}function cn(z,rt,mt,gt,ct){rt.isScene!==!0&&(rt=yt),S.resetTextureUnits();let It=rt.fog,kt=gt.isMeshStandardMaterial?rt.environment:null,Gt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Sr,Wt=(gt.isMeshStandardMaterial?N:M).get(gt.envMap||kt),se=gt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,oe=!!mt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),Xt=!!mt.morphAttributes.position,ye=!!mt.morphAttributes.normal,Ue=!!mt.morphAttributes.color,Oe=ji;gt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=x.toneMapping);let Pn=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Se=Pn!==void 0?Pn.length:0,Yt=q.get(gt),Mi=u.state.lights;if(Q===!0&&(nt===!0||z!==b)){let Wn=z===b&&gt.id===v;Mt.setState(gt,z,Wn)}let Te=!1;gt.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Mi.state.version||Yt.outputColorSpace!==Gt||ct.isBatchedMesh&&Yt.batching===!1||!ct.isBatchedMesh&&Yt.batching===!0||ct.isBatchedMesh&&Yt.batchingColor===!0&&ct.colorTexture===null||ct.isBatchedMesh&&Yt.batchingColor===!1&&ct.colorTexture!==null||ct.isInstancedMesh&&Yt.instancing===!1||!ct.isInstancedMesh&&Yt.instancing===!0||ct.isSkinnedMesh&&Yt.skinning===!1||!ct.isSkinnedMesh&&Yt.skinning===!0||ct.isInstancedMesh&&Yt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Yt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Yt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Yt.instancingMorph===!1&&ct.morphTexture!==null||Yt.envMap!==Wt||gt.fog===!0&&Yt.fog!==It||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Mt.numPlanes||Yt.numIntersection!==Mt.numIntersection)||Yt.vertexAlphas!==se||Yt.vertexTangents!==oe||Yt.morphTargets!==Xt||Yt.morphNormals!==ye||Yt.morphColors!==Ue||Yt.toneMapping!==Oe||Yt.morphTargetsCount!==Se)&&(Te=!0):(Te=!0,Yt.__version=gt.version);let jn=Yt.currentProgram;Te===!0&&(jn=he(gt,rt,ct));let Os=!1,zn=!1,Pr=!1,ke=jn.getUniforms(),hi=Yt.uniforms;if(tt.useProgram(jn.program)&&(Os=!0,zn=!0,Pr=!0),gt.id!==v&&(v=gt.id,zn=!0),Os||b!==z){tt.buffers.depth.getReversed()?(j.copy(z.projectionMatrix),Kd(j),jd(j),ke.setValue(B,"projectionMatrix",j)):ke.setValue(B,"projectionMatrix",z.projectionMatrix),ke.setValue(B,"viewMatrix",z.matrixWorldInverse);let Bi=ke.map.cameraPosition;Bi!==void 0&&Bi.setValue(B,ht.setFromMatrixPosition(z.matrixWorld)),$.logarithmicDepthBuffer&&ke.setValue(B,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&ke.setValue(B,"isOrthographic",z.isOrthographicCamera===!0),b!==z&&(b=z,zn=!0,Pr=!0)}if(ct.isSkinnedMesh){ke.setOptional(B,ct,"bindMatrix"),ke.setOptional(B,ct,"bindMatrixInverse");let Wn=ct.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),ke.setValue(B,"boneTexture",Wn.boneTexture,S))}ct.isBatchedMesh&&(ke.setOptional(B,ct,"batchingTexture"),ke.setValue(B,"batchingTexture",ct._matricesTexture,S),ke.setOptional(B,ct,"batchingIdTexture"),ke.setValue(B,"batchingIdTexture",ct._indirectTexture,S),ke.setOptional(B,ct,"batchingColorTexture"),ct._colorsTexture!==null&&ke.setValue(B,"batchingColorTexture",ct._colorsTexture,S));let Ir=mt.morphAttributes;if((Ir.position!==void 0||Ir.normal!==void 0||Ir.color!==void 0)&&Zt.update(ct,mt,jn),(zn||Yt.receiveShadow!==ct.receiveShadow)&&(Yt.receiveShadow=ct.receiveShadow,ke.setValue(B,"receiveShadow",ct.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(hi.envMap.value=Wt,hi.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&rt.environment!==null&&(hi.envMapIntensity.value=rt.environmentIntensity),zn&&(ke.setValue(B,"toneMappingExposure",x.toneMappingExposure),Yt.needsLights&&De(hi,Pr),It&&gt.fog===!0&&ut.refreshFogUniforms(hi,It),ut.refreshMaterialUniforms(hi,gt,J,st,u.state.transmissionRenderTarget[z.id]),cr.upload(B,ve(Yt),hi,S)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(cr.upload(B,ve(Yt),hi,S),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&ke.setValue(B,"center",ct.center),ke.setValue(B,"modelViewMatrix",ct.modelViewMatrix),ke.setValue(B,"normalMatrix",ct.normalMatrix),ke.setValue(B,"modelMatrix",ct.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){let Wn=gt.uniformsGroups;for(let Bi=0,Vi=Wn.length;Bi<Vi;Bi++){let Ah=Wn[Bi];at.update(Ah,jn),at.bind(Ah,jn)}}return jn}function De(z,rt){z.ambientLightColor.needsUpdate=rt,z.lightProbe.needsUpdate=rt,z.directionalLights.needsUpdate=rt,z.directionalLightShadows.needsUpdate=rt,z.pointLights.needsUpdate=rt,z.pointLightShadows.needsUpdate=rt,z.spotLights.needsUpdate=rt,z.spotLightShadows.needsUpdate=rt,z.rectAreaLights.needsUpdate=rt,z.hemisphereLights.needsUpdate=rt}function hn(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(z,rt,mt){q.get(z.texture).__webglTexture=rt,q.get(z.depthTexture).__webglTexture=mt;let gt=q.get(z);gt.__hasExternalTextures=!0,gt.__autoAllocateDepthBuffer=mt===void 0,gt.__autoAllocateDepthBuffer||C.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),gt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,rt){let mt=q.get(z);mt.__webglFramebuffer=rt,mt.__useDefaultFramebuffer=rt===void 0},this.setRenderTarget=function(z,rt=0,mt=0){A=z,E=rt,L=mt;let gt=!0,ct=null,It=!1,kt=!1;if(z){let Wt=q.get(z);if(Wt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(B.FRAMEBUFFER,null),gt=!1;else if(Wt.__webglFramebuffer===void 0)S.setupRenderTarget(z);else if(Wt.__hasExternalTextures)S.rebindTextures(z,q.get(z.texture).__webglTexture,q.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Xt=z.depthTexture;if(Wt.__boundDepthTexture!==Xt){if(Xt!==null&&q.has(Xt)&&(z.width!==Xt.image.width||z.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(z)}}let se=z.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(kt=!0);let oe=q.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(oe[rt])?ct=oe[rt][mt]:ct=oe[rt],It=!0):z.samples>0&&S.useMultisampledRTT(z)===!1?ct=q.get(z).__webglMultisampledFramebuffer:Array.isArray(oe)?ct=oe[mt]:ct=oe,R.copy(z.viewport),O.copy(z.scissor),D=z.scissorTest}else R.copy(U).multiplyScalar(J).floor(),O.copy(Y).multiplyScalar(J).floor(),D=V;if(tt.bindFramebuffer(B.FRAMEBUFFER,ct)&&gt&&tt.drawBuffers(z,ct),tt.viewport(R),tt.scissor(O),tt.setScissorTest(D),It){let Wt=q.get(z.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Wt.__webglTexture,mt)}else if(kt){let Wt=q.get(z.texture),se=rt||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.__webglTexture,mt||0,se)}v=-1},this.readRenderTargetPixels=function(z,rt,mt,gt,ct,It,kt){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=q.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&kt!==void 0&&(Gt=Gt[kt]),Gt){tt.bindFramebuffer(B.FRAMEBUFFER,Gt);try{let Wt=z.texture,se=Wt.format,oe=Wt.type;if(!$.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=z.width-gt&&mt>=0&&mt<=z.height-ct&&B.readPixels(rt,mt,gt,ct,re.convert(se),re.convert(oe),It)}finally{let Wt=A!==null?q.get(A).__webglFramebuffer:null;tt.bindFramebuffer(B.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(z,rt,mt,gt,ct,It,kt){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=q.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&kt!==void 0&&(Gt=Gt[kt]),Gt){let Wt=z.texture,se=Wt.format,oe=Wt.type;if(!$.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(rt>=0&&rt<=z.width-gt&&mt>=0&&mt<=z.height-ct){tt.bindFramebuffer(B.FRAMEBUFFER,Gt);let Xt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Xt),B.bufferData(B.PIXEL_PACK_BUFFER,It.byteLength,B.STREAM_READ),B.readPixels(rt,mt,gt,ct,re.convert(se),re.convert(oe),0);let ye=A!==null?q.get(A).__webglFramebuffer:null;tt.bindFramebuffer(B.FRAMEBUFFER,ye);let Ue=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Zd(B,Ue,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Xt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,It),B.deleteBuffer(Xt),B.deleteSync(Ue),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,rt=null,mt=0){z.isTexture!==!0&&(Hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),rt=arguments[0]||null,z=arguments[1]);let gt=Math.pow(2,-mt),ct=Math.floor(z.image.width*gt),It=Math.floor(z.image.height*gt),kt=rt!==null?rt.x:0,Gt=rt!==null?rt.y:0;S.setTexture2D(z,0),B.copyTexSubImage2D(B.TEXTURE_2D,mt,0,0,kt,Gt,ct,It),tt.unbindTexture()},this.copyTextureToTexture=function(z,rt,mt=null,gt=null,ct=0){z.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture function signature has changed."),gt=arguments[0]||null,z=arguments[1],rt=arguments[2],ct=arguments[3]||0,mt=null);let It,kt,Gt,Wt,se,oe,Xt,ye,Ue,Oe=z.isCompressedTexture?z.mipmaps[ct]:z.image;mt!==null?(It=mt.max.x-mt.min.x,kt=mt.max.y-mt.min.y,Gt=mt.isBox3?mt.max.z-mt.min.z:1,Wt=mt.min.x,se=mt.min.y,oe=mt.isBox3?mt.min.z:0):(It=Oe.width,kt=Oe.height,Gt=Oe.depth||1,Wt=0,se=0,oe=0),gt!==null?(Xt=gt.x,ye=gt.y,Ue=gt.z):(Xt=0,ye=0,Ue=0);let Pn=re.convert(rt.format),Se=re.convert(rt.type),Yt;rt.isData3DTexture?(S.setTexture3D(rt,0),Yt=B.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(S.setTexture2DArray(rt,0),Yt=B.TEXTURE_2D_ARRAY):(S.setTexture2D(rt,0),Yt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,rt.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,rt.unpackAlignment);let Mi=B.getParameter(B.UNPACK_ROW_LENGTH),Te=B.getParameter(B.UNPACK_IMAGE_HEIGHT),jn=B.getParameter(B.UNPACK_SKIP_PIXELS),Os=B.getParameter(B.UNPACK_SKIP_ROWS),zn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Oe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Oe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Wt),B.pixelStorei(B.UNPACK_SKIP_ROWS,se),B.pixelStorei(B.UNPACK_SKIP_IMAGES,oe);let Pr=z.isDataArrayTexture||z.isData3DTexture,ke=rt.isDataArrayTexture||rt.isData3DTexture;if(z.isRenderTargetTexture||z.isDepthTexture){let hi=q.get(z),Ir=q.get(rt),Wn=q.get(hi.__renderTarget),Bi=q.get(Ir.__renderTarget);tt.bindFramebuffer(B.READ_FRAMEBUFFER,Wn.__webglFramebuffer),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let Vi=0;Vi<Gt;Vi++)Pr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(z).__webglTexture,ct,oe+Vi),z.isDepthTexture?(ke&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(rt).__webglTexture,ct,Ue+Vi),B.blitFramebuffer(Wt,se,It,kt,Xt,ye,It,kt,B.DEPTH_BUFFER_BIT,B.NEAREST)):ke?B.copyTexSubImage3D(Yt,ct,Xt,ye,Ue+Vi,Wt,se,It,kt):B.copyTexSubImage2D(Yt,ct,Xt,ye,Ue+Vi,Wt,se,It,kt);tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ke?z.isDataTexture||z.isData3DTexture?B.texSubImage3D(Yt,ct,Xt,ye,Ue,It,kt,Gt,Pn,Se,Oe.data):rt.isCompressedArrayTexture?B.compressedTexSubImage3D(Yt,ct,Xt,ye,Ue,It,kt,Gt,Pn,Oe.data):B.texSubImage3D(Yt,ct,Xt,ye,Ue,It,kt,Gt,Pn,Se,Oe):z.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ct,Xt,ye,It,kt,Pn,Se,Oe.data):z.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ct,Xt,ye,Oe.width,Oe.height,Pn,Oe.data):B.texSubImage2D(B.TEXTURE_2D,ct,Xt,ye,It,kt,Pn,Se,Oe);B.pixelStorei(B.UNPACK_ROW_LENGTH,Mi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Te),B.pixelStorei(B.UNPACK_SKIP_PIXELS,jn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Os),B.pixelStorei(B.UNPACK_SKIP_IMAGES,zn),ct===0&&rt.generateMipmaps&&B.generateMipmap(Yt),tt.unbindTexture()},this.copyTextureToTexture3D=function(z,rt,mt=null,gt=null,ct=0){return z.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),mt=arguments[0]||null,gt=arguments[1]||null,z=arguments[2],rt=arguments[3],ct=arguments[4]||0),Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,rt,mt,gt,ct)},this.initRenderTarget=function(z){q.get(z).__webglFramebuffer===void 0&&S.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?S.setTextureCube(z,0):z.isData3DTexture?S.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?S.setTexture2DArray(z,0):S.setTexture2D(z,0),tt.unbindTexture()},this.resetState=function(){E=0,L=0,A=null,tt.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var xr=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ac=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hc,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new G,da=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Es=class extends Ui{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Js,Nr=new G,tr=new G,er=new G,nr=new St,Fr=new St,uf=new Re,Vo=new G,Or=new G,Ho=new G,Eu=new St,_l=new St,Au=new St,vr=class extends Ze{constructor(t=new Es){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ac(e,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new da(i,3,0,!1)),Js.setAttribute("uv",new da(i,2,3,!1))}this.geometry=Js,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),uf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Go(Vo.set(-.5,-.5,0),er,o,tr,s,r),Go(Or.set(.5,-.5,0),er,o,tr,s,r),Go(Ho.set(.5,.5,0),er,o,tr,s,r),Eu.set(0,0),_l.set(1,0),Au.set(1,1);let a=t.ray.intersectTriangle(Vo,Or,Ho,!1,Nr);if(a===null&&(Go(Or.set(-.5,.5,0),er,o,tr,s,r),_l.set(0,1),a=t.ray.intersectTriangle(Vo,Ho,Or,!1,Nr),a===null))return;let l=t.ray.origin.distanceTo(Nr);l<t.near||l>t.far||e.push({distance:l,point:Nr.clone(),uv:Zi.getInterpolation(Nr,Vo,Or,Ho,Eu,_l,Au,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Go(n,t,e,i,s,r){nr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Fr.x=r*nr.x-s*nr.y,Fr.y=s*nr.x+r*nr.y):Fr.copy(nr),n.copy(t),n.x+=Fr.x,n.y+=Fr.y,n.applyMatrix4(uf)}var Cc=class extends An{constructor(t=null,e=1,i=1,s,r,o,a,l,c=kn,f=kn,h,p){super(null,o,a,l,c,f,s,r,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pa=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new Re,Cu=new Re,Wo=[],Ru=new Di,X1=new Re,kr=new zt,Br=new ts,yr=class extends zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,X1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ir),Ru.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(Ru)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ir),Br.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(i),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),Cu.multiplyMatrices(i,ir),kr.matrixWorld=Cu,kr.raycast(t,Wo);for(let o=0,a=Wo.length;o<a;o++){let l=Wo[o];l.instanceId=r,l.object=this,e.push(l)}Wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cc(new Float32Array(s*this.count),s,this.count,Jc,pi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ii=class extends Ui{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pu=new Re,Rc=new Kr,Xo=new ts,qo=new G,gi=class extends Ze{constructor(t=new Be,e=new ii){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;Pu.copy(s).invert(),Rc.copy(t.ray).applyMatrix4(Pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=p,y=d;g<y;g++){let m=c.getX(g);qo.fromBufferAttribute(h,m),Iu(qo,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=p,y=d;g<y;g++)qo.fromBufferAttribute(h,g),Iu(qo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Iu(n,t,e,i,s,r,o){let a=Rc.distanceSqToPoint(n);if(a<e){let l=new G;Rc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tn=class extends An{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],p=i[s+1]-f,d=(o-f)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new G,s=[],r=[],o=[],a=new G,l=new Re;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(gn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(gn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jr=class extends $n{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*f-d*h+this.aX,c=p*h+d*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends Jr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let p=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+h)+(l-a)/h;p*=f,d*=f,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var $o=new G,Ml=new sh,bl=new sh,wl=new sh,zi=class extends $n{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new G){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:($o.subVectors(s[0],s[1]).add(s[0]),c=$o);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:($o.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=$o),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(f),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Ml.initNonuniformCatmullRom(c.x,h.x,p.x,f.x,g,y,m),bl.initNonuniformCatmullRom(c.y,h.y,p.y,f.y,g,y,m),wl.initNonuniformCatmullRom(c.z,h.z,p.z,f.z,g,y,m)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(c.x,h.x,p.x,f.x,this.tension),bl.initCatmullRom(c.y,h.y,p.y,f.y,this.tension),wl.initCatmullRom(c.z,h.z,p.z,f.z,this.tension));return i.set(Ml.calc(l),bl.calc(l),wl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function q1(n,t){let e=1-n;return e*e*t}function $1(n,t){return 2*(1-n)*n*t}function Y1(n,t){return n*n*t}function Xr(n,t,e,i){return q1(n,t)+$1(n,e)+Y1(n,i)}function Z1(n,t){let e=1-n;return e*e*e*t}function K1(n,t){let e=1-n;return 3*e*e*n*t}function j1(n,t){return 3*(1-n)*n*n*t}function Q1(n,t){return n*n*n*t}function qr(n,t,e,i,s){return Z1(n,t)+K1(n,e)+j1(n,i)+Q1(n,s)}var ma=class extends $n{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ic=class extends $n{constructor(t=new G,e=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y),qr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends $n{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends $n{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends $n{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends $n{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y),Xr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Lu(a,l.x,c.x,f.x,h.x),Lu(a,l.y,c.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},_a=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:zi,CubicBezierCurve:ma,CubicBezierCurve3:Ic,EllipseCurve:Jr,LineCurve:ga,LineCurve3:Lc,QuadraticBezierCurve:xa,QuadraticBezierCurve3:va,SplineCurve:ya}),Dc=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _a[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new _a[s.type]().fromJSON(s))}return this}},to=class extends Dc{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ga(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new xa(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ma(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ya(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Jr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cn=class n extends Be{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=gn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,h=new G,p=new St,d=new G,g=new G,y=new G,m=0,u=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,u=t[w+1].y-t[w].y,d.x=u*1,d.y=-m,d.z=u*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[w+1].x-t[w].x,u=t[w+1].y-t[w].y,d.x=u*1,d.y=-m,d.z=u*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let w=0;w<=e;w++){let _=i+w*f*s,x=Math.sin(_),I=Math.cos(_);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*x,h.y=t[E].y,h.z=t[E].x*I,o.push(h.x,h.y,h.z),p.x=w/e,p.y=E/(t.length-1),a.push(p.x,p.y);let L=l[3*E+0]*x,A=l[3*E+1],v=l[3*E+0]*I;c.push(L,A,v)}}for(let w=0;w<e;w++)for(let _=0;_<t.length-1;_++){let x=_+w*t.length,I=x,E=x+t.length,L=x+t.length+1,A=x+1;r.push(I,E,A),r.push(L,A,E)}this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("uv",new _e(a,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},eo=class n extends Cn{constructor(t=1,e=1,i=4,s=8){let r=new to;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Xe=class n extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,f=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=e;h++,p+=3){let d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[p]/t+1)/2,f.y=(o[p+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$t=class n extends Be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],p=[],d=[],g=0,y=[],m=i/2,u=0;w(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(p,3)),this.setAttribute("uv",new _e(d,2));function w(){let x=new G,I=new G,E=0,L=(e-t)/i;for(let A=0;A<=r;A++){let v=[],b=A/r,R=b*(e-t)+t;for(let O=0;O<=s;O++){let D=O/s,F=D*l+a,Z=Math.sin(F),k=Math.cos(F);I.x=R*Z,I.y=-b*i+m,I.z=R*k,h.push(I.x,I.y,I.z),x.set(Z,L,k).normalize(),p.push(x.x,x.y,x.z),d.push(D,1-b),v.push(g++)}y.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let b=y[v][A],R=y[v+1][A],O=y[v+1][A+1],D=y[v][A+1];(t>0||v!==0)&&(f.push(b,R,D),E+=3),(e>0||v!==r-1)&&(f.push(R,O,D),E+=3)}c.addGroup(u,E,0),u+=E}function _(x){let I=g,E=new St,L=new G,A=0,v=x===!0?t:e,b=x===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*b,0),p.push(0,b,0),d.push(.5,.5),g++;let R=g;for(let O=0;O<=s;O++){let F=O/s*l+a,Z=Math.cos(F),k=Math.sin(F);L.x=v*k,L.y=m*b,L.z=v*Z,h.push(L.x,L.y,L.z),p.push(0,b,0),E.x=Z*.5+.5,E.y=k*.5*b+.5,d.push(E.x,E.y),g++}for(let O=0;O<s;O++){let D=I+O,F=R+O;x===!0?f.push(F,F+1,D):f.push(F+1,F,D),A+=3}c.addGroup(u,A,x===!0?1:2),u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ns=class n extends $t{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var In=class extends to{constructor(t){super(t),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new to().fromJSON(s))}return this}},J1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ff(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,f,h,p,d;if(i&&(r=sx(n,t,r,e)),n.length>80*e){a=c=n[0],l=f=n[1];for(let g=e;g<s;g+=e)h=n[g],p=n[g+1],h<a&&(a=h),p<l&&(l=p),h>c&&(c=h),p>f&&(f=p);d=Math.max(c-a,f-l),d=d!==0?32767/d:0}return no(r,o,e,a,l,d,0),o}};function ff(n,t,e,i,s){let r,o;if(s===mx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Du(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Du(r,n[r],n[r+1],o);return o&&Ea(o,o.next)&&(so(o),o=o.next),o}function As(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ea(e,e.next)||Ye(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function no(n,t,e,i,s,r,o){if(!n)return;!o&&r&&cx(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?ex(n,i,s,r):tx(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),so(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=nx(As(n),t,e),no(n,t,e,i,s,r,2)):o===2&&ix(n,t,e,i,s,r):no(As(n),t,e,i,s,r,1);break}}}function tx(n){let t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=p&&g.y>=h&&g.y<=d&&rr(s,a,r,l,o,c,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ex(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,p=o.y,d=a<l?a<c?a:c:l<c?l:c,g=f<h?f<p?f:p:h<p?h:p,y=a>l?a>c?a:c:l>c?l:c,m=f>h?f>p?f:p:h>p?h:p,u=Uc(d,g,t,e,i),w=Uc(y,m,t,e,i),_=n.prevZ,x=n.nextZ;for(;_&&_.z>=u&&x&&x.z<=w;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&rr(a,f,l,h,c,p,_.x,_.y)&&Ye(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&rr(a,f,l,h,c,p,x.x,x.y)&&Ye(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=u;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&rr(a,f,l,h,c,p,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=w;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&rr(a,f,l,h,c,p,x.x,x.y)&&Ye(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function nx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ea(s,r)&&df(s,i,i.next,r)&&io(s,r)&&io(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),so(i),so(i.next),i=n=r),i=i.next}while(i!==n);return As(i)}function ix(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fx(o,a)){let l=pf(o,a);o=As(o,o.next),l=As(l,l.next),no(o,t,e,i,s,r,0),no(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function sx(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=ff(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(ux(c));for(s.sort(rx),r=0;r<s.length;r++)e=ox(s[r],e);return e}function rx(n,t){return n.x-t.x}function ox(n,t){let e=ax(n,t);if(!e)return t;let i=pf(e,n);return As(i,i.next),As(e,e.next)}function ax(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,f=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&rr(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),io(e,n)&&(h<f||h===f&&(e.x>s.x||e.x===s.x&&lx(s,e)))&&(s=e,f=h)),e=e.next;while(e!==a);return s}function lx(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function cx(n,t,e,i){let s=n;do s.z===0&&(s.z=Uc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,hx(s)}function hx(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Uc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ux(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function rr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function fx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!dx(n,t)&&(io(n,t)&&io(t,n)&&px(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||Ea(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ea(n,t){return n.x===t.x&&n.y===t.y}function df(n,t,e,i){let s=Zo(Ye(n,t,e)),r=Zo(Ye(n,t,i)),o=Zo(Ye(e,i,n)),a=Zo(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Yo(n,e,t)||r===0&&Yo(n,i,t)||o===0&&Yo(e,n,i)||a===0&&Yo(e,t,i))}function Yo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Zo(n){return n>0?1:n<0?-1:0}function dx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function io(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function px(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function pf(n,t){let e=new zc(n.i,n.x,n.y),i=new zc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Du(n,t,e,i){let s=new zc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function so(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var $r=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Uu(t),zu(i,t);let o=t.length;e.forEach(Uu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,zu(i,e[l]);let a=J1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Uu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function zu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ln=class n extends Be{constructor(t=new In([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:gx,_,x=!1,I,E,L,A;u&&(_=u.getSpacedPoints(f),x=!0,p=!1,I=u.computeFrenetFrames(f,!1),E=new G,L=new G,A=new G),p||(m=0,d=0,g=0,y=0);let v=a.extractPoints(c),b=v.shape,R=v.holes;if(!$r.isClockWise(b)){b=b.reverse();for(let et=0,ft=R.length;et<ft;et++){let B=R[et];$r.isClockWise(B)&&(R[et]=B.reverse())}}let D=$r.triangulateShape(b,R),F=b;for(let et=0,ft=R.length;et<ft;et++){let B=R[et];b=b.concat(B)}function Z(et,ft,B){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ft,B)}let k=b.length,st=D.length;function J(et,ft,B){let T,C,$,tt=et.x-ft.x,K=et.y-ft.y,q=B.x-et.x,S=B.y-et.y,M=tt*tt+K*K,N=tt*S-K*q;if(Math.abs(N)>Number.EPSILON){let X=Math.sqrt(M),it=Math.sqrt(q*q+S*S),lt=ft.x-K/X,_t=ft.y+tt/X,ut=B.x-S/it,vt=B.y+q/it,Tt=((ut-lt)*S-(vt-_t)*q)/(tt*S-K*q);T=lt+tt*Tt-et.x,C=_t+K*Tt-et.y;let Mt=T*T+C*C;if(Mt<=2)return new St(T,C);$=Math.sqrt(Mt/2)}else{let X=!1;tt>Number.EPSILON?q>Number.EPSILON&&(X=!0):tt<-Number.EPSILON?q<-Number.EPSILON&&(X=!0):Math.sign(K)===Math.sign(S)&&(X=!0),X?(T=-K,C=tt,$=Math.sqrt(M)):(T=tt,C=K,$=Math.sqrt(M/2))}return new St(T/$,C/$)}let H=[];for(let et=0,ft=F.length,B=ft-1,T=et+1;et<ft;et++,B++,T++)B===ft&&(B=0),T===ft&&(T=0),H[et]=J(F[et],F[B],F[T]);let P=[],U,Y=H.concat();for(let et=0,ft=R.length;et<ft;et++){let B=R[et];U=[];for(let T=0,C=B.length,$=C-1,tt=T+1;T<C;T++,$++,tt++)$===C&&($=0),tt===C&&(tt=0),U[T]=J(B[T],B[$],B[tt]);P.push(U),Y=Y.concat(U)}for(let et=0;et<m;et++){let ft=et/m,B=d*Math.cos(ft*Math.PI/2),T=g*Math.sin(ft*Math.PI/2)+y;for(let C=0,$=F.length;C<$;C++){let tt=Z(F[C],H[C],T);j(tt.x,tt.y,-B)}for(let C=0,$=R.length;C<$;C++){let tt=R[C];U=P[C];for(let K=0,q=tt.length;K<q;K++){let S=Z(tt[K],U[K],T);j(S.x,S.y,-B)}}}let V=g+y;for(let et=0;et<k;et++){let ft=p?Z(b[et],Y[et],V):b[et];x?(L.copy(I.normals[0]).multiplyScalar(ft.x),E.copy(I.binormals[0]).multiplyScalar(ft.y),A.copy(_[0]).add(L).add(E),j(A.x,A.y,A.z)):j(ft.x,ft.y,0)}for(let et=1;et<=f;et++)for(let ft=0;ft<k;ft++){let B=p?Z(b[ft],Y[ft],V):b[ft];x?(L.copy(I.normals[et]).multiplyScalar(B.x),E.copy(I.binormals[et]).multiplyScalar(B.y),A.copy(_[et]).add(L).add(E),j(A.x,A.y,A.z)):j(B.x,B.y,h/f*et)}for(let et=m-1;et>=0;et--){let ft=et/m,B=d*Math.cos(ft*Math.PI/2),T=g*Math.sin(ft*Math.PI/2)+y;for(let C=0,$=F.length;C<$;C++){let tt=Z(F[C],H[C],T);j(tt.x,tt.y,h+B)}for(let C=0,$=R.length;C<$;C++){let tt=R[C];U=P[C];for(let K=0,q=tt.length;K<q;K++){let S=Z(tt[K],U[K],T);x?j(S.x,S.y+_[f-1].y,_[f-1].x+B):j(S.x,S.y,h+B)}}}W(),Q();function W(){let et=s.length/3;if(p){let ft=0,B=k*ft;for(let T=0;T<st;T++){let C=D[T];ot(C[2]+B,C[1]+B,C[0]+B)}ft=f+m*2,B=k*ft;for(let T=0;T<st;T++){let C=D[T];ot(C[0]+B,C[1]+B,C[2]+B)}}else{for(let ft=0;ft<st;ft++){let B=D[ft];ot(B[2],B[1],B[0])}for(let ft=0;ft<st;ft++){let B=D[ft];ot(B[0]+k*f,B[1]+k*f,B[2]+k*f)}}i.addGroup(et,s.length/3-et,0)}function Q(){let et=s.length/3,ft=0;nt(F,ft),ft+=F.length;for(let B=0,T=R.length;B<T;B++){let C=R[B];nt(C,ft),ft+=C.length}i.addGroup(et,s.length/3-et,1)}function nt(et,ft){let B=et.length;for(;--B>=0;){let T=B,C=B-1;C<0&&(C=et.length-1);for(let $=0,tt=f+m*2;$<tt;$++){let K=k*$,q=k*($+1),S=ft+T+K,M=ft+C+K,N=ft+C+q,X=ft+T+q;ht(S,M,N,X)}}}function j(et,ft,B){l.push(et),l.push(ft),l.push(B)}function ot(et,ft,B){dt(et),dt(ft),dt(B);let T=s.length/3,C=w.generateTopUV(i,s,T-3,T-2,T-1);yt(C[0]),yt(C[1]),yt(C[2])}function ht(et,ft,B,T){dt(et),dt(ft),dt(T),dt(ft),dt(B),dt(T);let C=s.length/3,$=w.generateSideWallUV(i,s,C-6,C-3,C-2,C-1);yt($[0]),yt($[1]),yt($[3]),yt($[1]),yt($[2]),yt($[3])}function dt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function yt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return xx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _a[s.type]().fromJSON(s)),new n(i,t.options)}},gx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],f=t[s*3+1];return[new St(r,o),new St(a,l),new St(c,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],f=t[i*3+1],h=t[i*3+2],p=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],u=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-h),new St(p,1-g),new St(y,1-u)]:[new St(a,1-l),new St(f,1-h),new St(d,1-g),new St(m,1-u)]}};function xx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cs=class n extends Be{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],f=[],h=t,p=(e-t)/s,d=new G,g=new St;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let u=r+m/i*o;d.x=h*Math.cos(u),d.y=h*Math.sin(u),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,f.push(g.x,g.y)}h+=p}for(let y=0;y<s;y++){let m=y*(i+1);for(let u=0;u<i;u++){let w=u+m,_=w,x=w+i+1,I=w+i+2,E=w+1;a.push(_,x,E),a.push(x,I,E)}}this.setIndex(a),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ke=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new G,p=new G,d=[],g=[],y=[],m=[];for(let u=0;u<=i;u++){let w=[],_=u/i,x=0;u===0&&o===0?x=.5/e:u===i&&l===Math.PI&&(x=-.5/e);for(let I=0;I<=e;I++){let E=I/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),y.push(p.x,p.y,p.z),m.push(E+x,1-_),w.push(c++)}f.push(w)}for(let u=0;u<i;u++)for(let w=0;w<e;w++){let _=f[u][w+1],x=f[u][w],I=f[u+1][w],E=f[u+1][w+1];(u!==0||o>0)&&d.push(_,x,E),(u!==i-1||l<Math.PI)&&d.push(x,I,E)}this.setIndex(d),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Me=class n extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new G,h=new G,p=new G;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(y),h.y=(t+e*Math.cos(m))*Math.sin(y),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(h,f).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,u=(s+1)*(d-1)+g,w=(s+1)*d+g;o.push(y,m,w),o.push(m,u,w)}this.setIndex(o),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var is=class n extends Be{constructor(t=new va(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new St,f=new G,h=[],p=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(p,3)),this.setAttribute("uv",new _e(d,2));function y(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),w(),u()}function m(_){f=t.getPointAt(_/e,f);let x=o.normals[_],I=o.binormals[_];for(let E=0;E<=s;E++){let L=E/s*Math.PI*2,A=Math.sin(L),v=-Math.cos(L);l.x=v*x.x+A*I.x,l.y=v*x.y+A*I.y,l.z=v*x.z+A*I.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,h.push(a.x,a.y,a.z)}}function u(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){let I=(s+1)*(_-1)+(x-1),E=(s+1)*_+(x-1),L=(s+1)*_+x,A=(s+1)*(_-1)+x;g.push(I,E,A),g.push(E,L,A)}}function w(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)c.x=_/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new _a[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ne=class extends Ui{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tf,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ve=class extends ne{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ko(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function vx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _r=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nc=class extends _r{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,a=2*e-i;break;case Dh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:o=t,l=2*i-e;break;case Dh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,u=-p*m+2*p*y-p*g,w=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,_=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let I=0;I!==a;++I)r[I]=u*o[f+I]+w*o[c+I]+_*o[l+I]+x*o[h+I];return r}},Fc=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(i-e)/(s-e),h=1-f;for(let p=0;p!==a;++p)r[p]=o[c+p]*h+o[l+p]*f;return r}},Oc=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ko(e,this.TimeBufferType),this.values=Ko(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ko(t.times,Array),values:Ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case cc:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&vx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,p=h-i,d=h+i;for(let g=0;g!==i;++g){let y=e[h+g];if(y!==e[p+g]||y!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=cc;var Rs=class extends si{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=na;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends si{};kc.prototype.ValueTypeName="color";var Bc=class extends si{};Bc.prototype.ValueTypeName="number";var Vc=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ma=class extends si{InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends si{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=na;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends si{};Hc.prototype.ValueTypeName="vector";var Nu={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Gc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,p=c.length;h<p;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null}}},yx=new Gc,ro=class{constructor(t){this.manager=t!==void 0?t:yx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wc=class extends ro{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Nu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Zr("img");function l(){f(),Nu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){f(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Mr=class extends ro{constructor(t){super(t)}load(t,e,i,s){let r=new An,o=new Wc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},br=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ss=class extends br{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sl=new Re,Fu=new G,Ou=new G,oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xc=class extends oo{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=sa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},wr=class extends br{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ku=new Re,Vr=new G,Tl=new G,qc=class extends oo{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Vr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Vr),Tl.copy(i.position),Tl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Tl),i.updateMatrixWorld(),s.makeTranslation(-Vr.x,-Vr.y,-Vr.z),ku.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku)}},rs=class extends br{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},$c=class extends oo{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new $c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var rh="\\[\\]\\.:\\/",_x=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",Mx="[^"+rh.replace("\\.","")+"]",bx=/((?:WC+[\/:])*)/.source.replace("WC",oh),wx=/(WCOD+)?/.source.replace("WCOD",Mx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Ex=new RegExp("^"+bx+wx+Sx+Tx+"$"),Ax=["material","materials","bones","map"],Yc=class{constructor(t,e,i){let s=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_x,"")}static parseTrackName(t){let e=Ex.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ax.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Yc;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uv=new Float32Array(1);var Bu=new Re,xi=class{constructor(t,e,i=0,s=1/0){this.ray=new Kr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(t,e=!0,i=[]){return Zc(t,this,i,e),i.sort(Vu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Zc(t[s],this,i,e);return i.sort(Vu),i}};function Vu(n,t){return n.distance-t.distance}function Zc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Zc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Nt=(n,t=document)=>t.querySelector(n),ue=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),be=matchMedia("(prefers-reduced-motion:reduce)").matches,le=n=>new Promise(t=>setTimeout(t,n)),as=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random()),je=n=>{n=n.slice();for(let t=n.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[n[t],n[e]]=[n[e],n[t]]}return n},Ge=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},Cx='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',pe=null,os=Ge("mg-battle-mute")==="1";function Ct(n,t=1,e=0){if(!os)try{pe=pe||new(window.AudioContext||window.webkitAudioContext),pe.state==="suspended"&&pe.resume();let i=pe.currentTime,s=pe.createGain();s.connect(pe.destination),s.gain.value=.5*t;let r=(o,a,l,c=0,f="sine")=>{let h=pe.createOscillator(),p=pe.createGain();h.type=f,h.frequency.value=o,p.gain.setValueAtTime(0,i+c),p.gain.linearRampToValueAtTime(a,i+c+.003),p.gain.exponentialRampToValueAtTime(1e-4,i+c+l),h.connect(p),p.connect(s),h.start(i+c),h.stop(i+c+l+.02)};if(n==="slam"){let o=pe.createBufferSource(),a=pe.createBuffer(1,pe.sampleRate*.16,pe.sampleRate),l=a.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=(Math.random()*2-1)*Math.pow(1-f/l.length,3);o.buffer=a;let c=pe.createBiquadFilter();c.type="lowpass",c.frequency.value=900,o.connect(c),c.connect(s),o.start(i),r(92,.9,.16);for(let[f,h,p]of[[2480,.13,.5],[3710,.09,.36],[5230,.06,.25]])r(f,h,p)}if(n==="clink"){let o=.94+Math.random()*.12;for(let[a,l,c]of[[3150,.2,.6],[4720,.13,.45],[6900,.07,.3]])r(a*o,l,c)}if(n==="bang"){let o=pe.createBufferSource(),a=pe.createBuffer(1,pe.sampleRate*.2,pe.sampleRate),l=a.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=(Math.random()*2-1)*Math.pow(1-f/l.length,5);o.buffer=a;let c=pe.createBiquadFilter();c.type="lowpass",c.frequency.value=2600,o.connect(c),c.connect(s),o.start(i),r(150,.7,.12),r(70,.6,.16)}n==="thud"&&(r(190,.35,.09,0,"triangle"),r(95,.4,.13)),n==="step"&&r(58,.5*e,.13),n==="see"&&(r(740,.3,.12,0,"square"),r(988,.3,.3,.11,"square")),n==="hop"&&r(420,.16,.12,0,"triangle"),n==="up"&&r(523*Math.pow(2,Math.min(e,24)/12),.16,.35,0,"triangle"),n==="win"&&[523,659,784,1047].forEach((o,a)=>r(o,.22,.5,a*.1,"triangle")),n==="lose"&&[392,330,262].forEach((o,a)=>r(o,.2,.4,a*.14,"triangle"))}catch{}}function lh(n){let t=null,e=null,i=null,s=null,r=()=>{pe=pe||new(window.AudioContext||window.webkitAudioContext),pe.state==="suspended"&&pe.resume();let o=pe.createBuffer(1,pe.sampleRate*2,pe.sampleRate),a=o.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=Math.random()*2-1;if(i=pe.createBufferSource(),i.buffer=o,i.loop=!0,e=pe.createBiquadFilter(),e.type="bandpass",e.Q.value=n==="roll"?3.5:.8,t=pe.createGain(),t.gain.value=0,i.connect(e),e.connect(t),t.connect(pe.destination),i.start(),n!=="roll"){s=pe.createOscillator(),s.type="sawtooth",s.frequency.value=116;let l=pe.createGain();l.gain.value=.16,s.connect(l),l.connect(t),s.start()}};return{set(o,a){try{if(!t){if(o<.01||os)return;r()}t.gain.setTargetAtTime(os?0:o,pe.currentTime,.06),e.frequency.setTargetAtTime(a,pe.currentTime,.06)}catch{}},stop(){try{i&&i.stop(),s&&s.stop(),t&&t.disconnect()}catch{}t=null}}}var we=n=>{if(navigator.vibrate)try{navigator.vibrate(n)}catch{}},Rx=()=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z"/>${os?'<path d="M16 9.500l5 5M21 9.500l-5 5"/>':'<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'}</svg>`;function on(){let n=document.createElement("button");n.type="button",n.className="mu";let t=()=>{n.innerHTML=Rx(),n.setAttribute("aria-label",os?"\u958B\u555F\u8072\u97F3":"\u95DC\u9589\u8072\u97F3")};return t(),n.onclick=()=>{os=!os,Ge("mg-battle-mute",os?"1":"0"),t()},n}function an(n){if(Nt("#bt"))return null;let t=document.createElement("dialog");t.id="bt",t.className="g3",t.setAttribute("aria-label",n),t.innerHTML='<canvas></canvas><div class="hud"></div><p class="msg" role="status"></p><div class="set"></div><button type="button" class="px" aria-label="\u95DC\u9589\u904A\u6232">'+Cx+"</button>",document.body.append(t),document.documentElement.classList.add("lock");let e={D:t,cv:Nt("canvas",t),hud:Nt(".hud",t),msg:Nt(".msg",t),set:Nt(".set",t),alive:!0,gone:[]};return e.say=(i,s="",r="")=>{let o=e.msg;o.className="msg "+s,o.innerHTML=i?`<b>${i}</b>${r?`<small>${r}</small>`:""}`:"",i&&(o.style.animation="none",o.offsetWidth,o.style.animation="")},e.card=(i,s)=>(e.set.hidden=!i,e.set.innerHTML=i?`<div class="bx2${s?" end":""}">${i}</div>`:"",e.set),t.onclose=()=>{e.alive=!1,e.gone.forEach(i=>{try{i()}catch(s){console.warn(s)}}),t.remove(),document.documentElement.classList.remove("lock")},Nt(".px",t).onclick=()=>t.close(),t.showModal(),e}var ah=1.3,He=n=>n==="jett"?ah:1,ln=(n,t)=>n.jett&&Ge("mg-coin")==="jett"?"jett":t,Aa=(n,t)=>n.jett?`<button type="button" class="jk" aria-pressed="${ln(n,"")==="jett"}">${n.mini("jett")}<span><b>\u63DB\u4E0A\u300C\u5168\u54E1\u5230\u9F4A\u300D\u786C\u5E63</b><small>\u6BD4\u4E00\u822C\u5927 ${ah} \u500D\uFF0C${t}</small></span><i></i></button>`:`<div class="jk no"><span class="gm q">\uFF1F</span><span><b>\u300C\u5168\u54E1\u5230\u9F4A\u300D\u786C\u5E63\uFF0C\u9084\u6C92\u89E3\u9396</b><small>\u770B\u5B8C ${n.hosts.length} \u652F\u5F71\u7247\u5C31\u80FD\u7528\uFF0C\u6BD4\u4E00\u822C\u5927 ${ah} \u500D\uFF0C${t}</small></span></div>`,Ca=n=>{let t=Nt("button.jk",n.set);t&&(t.onclick=()=>{let e=t.getAttribute("aria-pressed")!=="true";Ge("mg-coin",e?"jett":""),t.setAttribute("aria-pressed",String(e)),Ct("clink",.4)})};function ls(n,t,e){let i=new ne({color:"#0d2a21",roughness:.85,metalness:.1}),s=document.createElement("canvas");s.width=s.height=1024;let r=s.getContext("2d"),o=r.createRadialGradient(512,470,60,512,512,540);o.addColorStop(0,"#275f4d"),o.addColorStop(.7,"#1a4738"),o.addColorStop(1,"#113226"),r.fillStyle=o,r.fillRect(0,0,1024,1024);let a=r.getImageData(0,0,1024,1024);for(let d=0;d<a.data.length;d+=4){let g=(Math.random()-.5)*15;a.data[d]+=g,a.data[d+1]+=g,a.data[d+2]+=g}r.putImageData(a,0,0),r.translate(512,512),r.strokeStyle="rgba(230,196,120,.75)",r.lineWidth=3,r.beginPath(),r.arc(0,0,440,0,7),r.stroke(),r.lineWidth=1.5,r.beginPath(),r.arc(0,0,424,0,7),r.stroke();for(let d=0;d<60;d++)r.rotate(Math.PI/30),r.fillStyle="rgba(230,196,120,.7)",r.fillRect(-1,-420,2,d%5===4?16:8);let l=new tn(s);l.colorSpace=ge,l.anisotropy=8;let c=new Qt,f=new zt(new Xe(e,96),new ne({map:l,roughness:.95}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0;let h=new zt(new Me(e+.1,.17,20,120),t);h.rotation.x=Math.PI/2,h.position.y=.05,h.castShadow=h.receiveShadow=!0;let p=new zt(new $t(e+.24,e+.1,.5,96),i);return p.position.y=-.27,c.add(f,h,p),n.add(c),c}var ho={};function xn(n,t,e={}){let{R:i=1,T:s=.17,floor:r=-.52,light:o=[0,19,.9]}=e,a=n.cv,l=new gr({canvas:a,antialias:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(devicePixelRatio||1,2)),l.toneMapping=lo,l.toneMappingExposure=1.05,l.shadowMap.enabled=!0,l.shadowMap.type=ao;let c=new xr;c.background=new ee("#071a15");let f=new un(38,1,.1,120),h=document.createElement("canvas");h.width=512,h.height=256;let p=h.getContext("2d"),d=p.createLinearGradient(0,0,0,256);d.addColorStop(0,"#fff3d6"),d.addColorStop(.22,"#7d8b78"),d.addColorStop(.5,"#1d3a30"),d.addColorStop(1,"#06120e"),p.fillStyle=d,p.fillRect(0,0,512,256),p.fillStyle="#fff8e4";for(let[j,ot,ht,dt]of[[40,40,70,26],[210,24,110,22],[400,52,60,30]])p.fillRect(j,ot,ht,dt);let g=new tn(h);g.mapping=Ss,g.colorSpace=ge;let y=new es(l);c.environment=y.fromEquirectangular(g).texture,y.dispose(),g.dispose(),c.environmentIntensity=.75;let m=new wr("#ffedc8",2.05*o[1]*o[1],60,e.cone||.34,.6,2);m.position.set(...o),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.shadow.camera.near=2,m.shadow.bias=-4e-4,m.shadow.normalBias=.01,m.shadow.radius=4,c.add(m,m.target,new ss("#dfe9d8","#0b231b",.75));let u=new ne({color:"#e2b862",metalness:1,roughness:.26}),w=new zt(new Je(90,90),new ne({color:"#0a231c",roughness:.7,metalness:.15}));w.rotation.x=-Math.PI/2,w.position.y=r,w.receiveShadow=!0,c.add(w);let _=new ne({color:"#d9ab52",metalness:1,roughness:.3});{let j=document.createElement("canvas");j.width=512,j.height=8;let ot=j.getContext("2d");for(let dt=0;dt<512;dt++)ot.fillStyle=dt%4<2?"#fff":"#9a9a9a",ot.fillRect(dt,0,1,8);let ht=new tn(j);ht.wrapS=ni,ht.colorSpace=ge,_.map=_.emissiveMap=ht,_.emissive.set("#b98a35"),_.emissiveIntensity=.55}let x=new $t(i,i,s,e.seg||96,1,!0),I=new Xe(i,e.seg||96);{let j=I.attributes.uv;for(let ot=0;ot<j.count;ot++)j.setXY(ot,.5+(j.getX(ot)-.5)*.97,.5+(j.getY(ot)-.5)*.97)}let E={},L=j=>E[j]=E[j]||new ne({metalness:.42,roughness:.38,envMapIntensity:.75}),A=(j,ot=!0)=>{let ht=new Qt,dt=new zt(x,_),yt=new zt(I,L(j||"x")),et=new zt(I,L("b"));yt.rotation.x=-Math.PI/2,yt.position.y=s/2,et.rotation.x=Math.PI/2,et.position.y=-s/2;for(let ft of[dt,yt,et])ft.castShadow=ft.receiveShadow=ot;return ht.add(dt,yt,et),ht.wear=ft=>{yt.material=L(ft),ht.scale.set(He(ft),1,He(ft))},ht.scale.set(He(j),1,He(j)),c.add(ht),ht},v=j=>(ho[j]=ho[j]||Promise.resolve(j==="b"?t.back:t.emblem(j)).then(ot=>new Mr().loadAsync(ot)).then(ot=>(ot.colorSpace=ge,ot.anisotropy=8,ot)).catch(ot=>{throw delete ho[j],ot})).then(ot=>{let ht=L(j);ht.map!==ot&&(ht.map=ot,ht.needsUpdate=!0)}),b=70,R=new Be,O=new Float32Array(b*3),D=[];R.setAttribute("position",new Qe(O,3));let F=document.createElement("canvas");F.width=F.height=64;let Z=F.getContext("2d"),k=Z.createRadialGradient(32,32,2,32,32,30);k.addColorStop(0,"rgba(255,240,205,1)"),k.addColorStop(1,"rgba(255,240,205,0)"),Z.fillStyle=k,Z.fillRect(0,0,64,64);let st=new gi(R,new ii({map:new tn(F),size:.3*i,transparent:!0,opacity:0,depthWrite:!1}));st.frustumCulled=!1,c.add(st);let J=0,H=0,P=!0,U=0,Y=0,V=performance.now(),W=new G,Q={rd:l,sc:c,cam:f,gold:u,mk:A,load:v,job:null,each:null,fit:null,spot:m,puff(j,ot,ht=0,dt=1){if(!be){J=dt;for(let yt=0;yt<b;yt++){let et=Math.random()*6.283,ft=(1.6+Math.random()*2.6)*i;O[yt*3]=j+Math.cos(et)*i*.95,O[yt*3+1]=ht+.04,O[yt*3+2]=ot+Math.sin(et)*i*.95,D[yt]=[Math.cos(et)*ft,.5+Math.random()*1.3,Math.sin(et)*ft]}}},shake(j){H=be?0:j},anim:(j,ot)=>new Promise(ht=>{let dt=0;Q.job=yt=>{dt+=yt*1e3;let et=Math.min(1,dt/j);ot(et,dt/1e3),et===1&&(Q.job=null,ht())}}),stop(){P=!1,Q.job=Q.each=null,c.traverse(j=>{j.geometry&&j.geometry.dispose(),j.material&&j.material.map&&j.material.map.dispose()});for(let j in ho)delete ho[j];c.environment&&c.environment.dispose(),l.dispose(),l.forceContextLoss()}},nt=j=>{if(!P)return;requestAnimationFrame(nt);let ot=Math.min(.04,(j-V)/1e3);if(V=j,document.hidden)return;let ht=a.clientWidth,dt=a.clientHeight;if(ht&&dt&&(ht!==U||dt!==Y)&&(U=ht,Y=dt,l.setSize(ht,dt,!1),f.aspect=ht/dt,Q.fit&&Q.fit(f,ht/dt),f.updateProjectionMatrix()),Q.each&&Q.each(ot,j/1e3),Q.job&&Q.job(ot,j/1e3),J>0){J-=ot*1.7;for(let yt=0;yt<b;yt++){let et=D[yt];et[0]*=1-3*ot,et[2]*=1-3*ot,et[1]-=2.6*ot,O[yt*3]+=et[0]*ot,O[yt*3+1]=Math.max(r,O[yt*3+1]+et[1]*ot),O[yt*3+2]+=et[2]*ot}R.attributes.position.needsUpdate=!0,st.material.opacity=Math.max(0,J)*.55}W.copy(f.position),H>.002&&(H*=Math.exp(-9*ot),f.position.x+=(Math.random()-.5)*H,f.position.y+=(Math.random()-.5)*H),l.render(c,f),f.position.copy(W)};return requestAnimationFrame(nt),n.gone.push(()=>Q.stop()),Q}function wn(n,t,{title:e,text:i,extra:s="",perk:r,label:o="\u958B\u59CB",first:a,go:l}){let f=(g=>t.hosts.some(y=>y.no===g))(t.me)?t.me:"";n.hud.innerHTML="",n.say(""),n.card(`<h2>${e}</h2><p>${i}</p>${f?"":`<div class="who"><select aria-label="\u9078\u81EA\u5DF1\u7684\u786C\u5E63"><option value="">\u9078\u81EA\u5DF1\u7684\u786C\u5E63\uFF08\u53EF\u4EE5\u4E0D\u9078\uFF09</option>${t.hosts.map(g=>`<option value="${g.no}">${ue(g.name)}</option>`).join("")}</select></div>`}${s}${Aa(t,r)}<button type="button" class="gv">${o}</button><p class="er2" role="alert"></p>`),Ca(n);let h=Nt(".who select",n.set),p=Nt(".gv",n.set),d=Nt(".er2",n.set);h&&(h.onchange=()=>{f=h.value,f&&t.onMe&&(t.onMe(f),t.me=f)}),p.onclick=async()=>{if(!(a&&!a(d))){Ct("clink",.25),p.disabled=!0,p.textContent="\u6E96\u5099\u4E2D\u22EF\u22EF";try{let g=await l(f||je(t.hosts)[0].no,!!f);n.alive&&g&&(n.card(""),g())}catch(g){if(console.warn(g),!n.alive)return;d.textContent="\u904A\u6232\u6C92\u6709\u8F09\u5165\u6210\u529F\uFF0C\u8ACB\u63DB\u4E00\u500B\u700F\u89BD\u5668\u6216\u7A0D\u5F8C\u518D\u8A66\u3002",p.disabled=!1,p.textContent=o}}}}var Vn=1,mf=.17,Is=3.95,xf=n=>Is-n-.12,Ra=3,Px=new G(0,1,0),uo={easy:["\u7C21\u55AE",.5,2.6,1.7,.2],mid:["\u666E\u901A",.9,1.8,1.3,.4],hard:["\u56F0\u96E3",1.3,1.1,1,.6]},Er=(n,t=Vn)=>Math.max(0,Math.min(1,(Math.hypot(n.x,n.z)-xf(t)+.3)/.24)),Ls=(n,t=Vn)=>{let e=Math.hypot(n.x,n.z),i=xf(t);return e>i?(n.x*=i/e,n.z*=i/e,!0):!1},vf=n=>2+8.5*n,Ix=n=>vf(n)**2/18;function ch(n,t,e,i,s=Vn,r=Vn){let o=[{x:e.x,z:e.z,r:s},{x:i.x,z:i.z,r}],a=o.map(g=>g.r*g.r),l=s+r,c=vf(t.s),f=1/120,h=[],p=[];o.forEach((g,y)=>{g.vx=y===n?t.dx*c:0,g.vz=y===n?t.dz*c:0});let d=!1;for(let g=0;g<360;g++){g%2===0&&h.push([o[0].x,o[0].z,o[1].x,o[1].z]);let y=!1;for(let x of o){let I=Math.hypot(x.vx,x.vz);if(I<.02){x.vx=x.vz=0;continue}y=!0;let E=Math.max(0,I-9*f)/I;if(x.vx*=E,x.vz*=E,x.x+=x.vx*f,x.z+=x.vz*f,Ls(x,x.r)){let L=Math.hypot(x.x,x.z)||1,A=x.x/L,v=x.z/L,b=x.vx*A+x.vz*v;if(b>0){b>1&&p.push([g/120,b*.6]);let R=b>1?1.25:1;x.vx-=A*b*R,x.vz-=v*b*R}}}let m=o[1].x-o[0].x,u=o[1].z-o[0].z,w=Math.hypot(m,u)||1e-6,_=l-w;if(_>0){let x=m/w,I=u/w,E=(o[0].vx-o[1].vx)*x+(o[0].vz-o[1].vz)*I;if(o[0].x-=x*_/2,o[0].z-=I*_/2,o[1].x+=x*_/2,o[1].z+=I*_/2,Ls(o[0],s),Ls(o[1],r),E>0){let L=1.8*E/(1/a[0]+1/a[1]);o[0].vx-=x*L/a[0],o[0].vz-=I*L/a[0],o[1].vx+=x*L/a[1],o[1].vz+=I*L/a[1],E>.3&&(d=!0,p.push([g/120,E]))}}if(!y&&_<=0)break}return h.push([o[0].x,o[0].z,o[1].x,o[1].z]),{f:h,hits:p,knock:d,p:o.map(g=>({x:g.x,z:g.z}))}}var Lx=.82,Dx=.62;function gf(n,t,e,i=Vn,s=Vn){let r=[{x:t.x,z:t.z,r:i},{x:e.x,z:e.z,r:s}],o=i+s;for(let c of r){let f=c.x-n.x,h=c.z-n.z,p=Math.hypot(f,h)||1e-6;c.pin=p<c.r*.85,c.F=c.pin?0:Math.max(0,n.p*(1-Math.max(0,p-c.r)/3)),c.vx=f/p*c.F*4.6,c.vz=h/p*c.F*4.6,c.nx=f/p,c.nz=h/p,c.need=(Er(c,c.r)>=1?Dx:Lx)+(c.r>Vn?.07:0),c.flip=c.F>=c.need}let a=[],l=1/60;for(let c=0;c<90;c++){a.push([r[0].x,r[0].z,r[1].x,r[1].z]);let f=!1;for(let h of r){let p=Math.hypot(h.vx,h.vz);if(p>.02){f=!0;let d=Math.max(0,p-9*l)/p;h.vx*=d,h.vz*=d,h.x+=h.vx*l,h.z+=h.vz*l,Ls(h,h.r)&&(h.vx*=-.3,h.vz*=-.3)}}for(let h=0;h<4;h++){let p=r[1].x-r[0].x,d=r[1].z-r[0].z,g=Math.hypot(p,d)||1e-6,y=o+.02-g;if(y<=0)break;r[0].x-=p/g*y/2,r[0].z-=d/g*y/2,r[1].x+=p/g*y/2,r[1].z+=d/g*y/2,Ls(r[0],i),Ls(r[1],s)}if(!f)break}return a.push([r[0].x,r[0].z,r[1].x,r[1].z]),{f:a,c:r}}async function yf(n){let t=an("\u5C2A\u4ED4\u5E63");if(!t)return;let{D:e,hud:i,set:s,say:r}=t,o=A=>n.hosts.find(v=>v.no===A),a=o(n.me)?n.me:"",l="",c=uo[Ge("mg-battle-lv")]?Ge("mg-battle-lv"):"mid",f=null,h=()=>{let A=n.hosts.filter(v=>v.no!==a);return A[Math.floor(Math.random()*A.length)].no},p=(A,v)=>`<select>${v}${n.hosts.map(b=>`<option value="${b.no}"${b.no===A?" selected":""}>${ue(b.name)}</option>`).join("")}</select>`,d=A=>n.duel?`<div class="seg two" role="group" aria-label="\u5C0D\u624B"><button type="button" data-v="0" aria-pressed="${!A}">\u8DDF\u96FB\u8166\u73A9</button><button type="button" data-v="1" aria-pressed="${!!A}">\u7DDA\u4E0A\u5C0D\u6C7A</button></div>`:"",g=()=>{let A=Nt(".seg.two",s);A&&(A.onclick=v=>{let b=v.target.closest("button");b&&(b.dataset.v==="1"?_:I)()})},y=`<p><b>\u5F48</b>\uFF1A\u6309\u4F4F\u81EA\u5DF1\u786C\u5E63\u7684\u908A\u908A\uFF0C\u653E\u958B\u5C31\u5F80\u53E6\u4E00\u908A\u6ED1\u3002<br><b>\u62CD\u684C\u5B50</b>\uFF1A\u6309\u4F4F\u5C0D\u65B9\u786C\u5E63\u65C1\u908A\u7684\u684C\u9762\uFF0C\u529B\u9053\u6EFF\u7684\u6642\u5019\u653E\u958B\uFF0C\u9707\u5230\u7FFB\u9762\u5F97\u4E00\u5206\u3002<br>\u6BCF\u8F2A\u53EF\u4EE5\u5148\u5F48\u4E00\u6B21\u518D\u62CD\u3002\u628A\u5C0D\u65B9\u649E\u5230\u684C\u908A\u7FF9\u8D77\u4F86\uFF0C\u6703\u66F4\u597D\u7FFB\u3002\u5C0F\u5FC3\u5225\u62CD\u7FFB\u81EA\u5DF1\u7684\uFF0C\u5148\u62FF ${Ra} \u5206\u7684\u8D0F\u3002</p>`,m=null,u=()=>{m&&(m(),m=null),n.duel&&n.duel.cancel()};t.gone.push(u);let w=async(A,v)=>{f||(f=Ux(t,n),n.probe&&n.probe(f),t.gone.push(()=>f.cancel())),await f.coins(A,v)},_=A=>{f&&f.idle(!0),i.innerHTML="",r("");let v=n.duel,b="";t.card(`<h2>\u5C2A\u4ED4\u5E63</h2>${d(1)}${y}<div class="me2">${n.mini(a||"?")}${p(a,a?"":'<option value="">\u9078\u64C7\u81EA\u5DF1\u7684\u540D\u5B57</option>')}</div><div class="ls"></div>${Aa(n,"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u62CD\u7FFB")}<p class="er2" role="alert"></p>`),Ca(t),g(),Nt(".me2 select",s).onchange=k=>{k.target.value&&(a=k.target.value,n.onMe&&n.onMe(a),u(),_())};let R=Nt(".ls",s),O=Nt(".er2",s),D=!1,F=()=>{if(D||!R.isConnected)return;let k=Object.keys(v.on).filter(H=>H!==a&&o(H)),st=H=>v.live.find(P=>P.w.includes(H)),J=a?k.length?`<ul class="on">${k.map(H=>`<li>${n.mini(H)}<b>${ue(o(H).name)}${st(H)?"<small>\u5C0D\u6C7A\u4E2D</small>":v.on[H]==="b"?"<small>\u5FD9\u788C\u4E2D</small>":""}</b>${st(H)||v.on[H]==="b"?"":`<button type="button" data-n="${H}">\u9080\u8ACB</button>`}</li>`).join("")}</ul>`:'<p class="emp2">\u73FE\u5728\u6C92\u6709\u5176\u4ED6\u4EBA\u5728\u7DDA\u4E0A\u3002\u7559\u5728\u9019\u500B\u756B\u9762\uFF0C\u6709\u4EBA\u9032\u4F86\u5C31\u6703\u51FA\u73FE\u3002</p>':'<p class="emp2">\u5148\u9078\u81EA\u5DF1\u7684\u540D\u5B57\uFF0C\u624D\u770B\u5F97\u5230\u8AB0\u5728\u7DDA\u4E0A\u3002</p>';J!==b&&(b=J,R.innerHTML=J)},Z=async k=>{D=!0,b="",O.textContent="",R.innerHTML=`<p class="emp2">\u7B49 ${ue(o(k).name)} \u56DE\u8986\u22EF\u22EF</p><button type="button" class="nx2">\u53D6\u6D88\u9080\u8ACB</button>`;let st=null;try{if(st=await v.invite(k,J=>{let H=Nt(".nx2",R);H&&(H.onclick=J)}),st&&t.alive)return R.innerHTML='<p class="emp2">\u5C0D\u65B9\u63A5\u53D7\u4E86\uFF0C\u6E96\u5099\u4E2D\u22EF\u22EF</p>',x(st);st&&st.close()}catch(J){t.alive&&(O.textContent=v.why(J))}D=!1,F()};R.onclick=k=>{let st=k.target.closest("[data-n]");st&&Z(st.dataset.n)},F(),m&&m(),m=v.watch(F),A&&Z(A)},x=async A=>{m&&(m(),m=null),t.gone.push(()=>A.close()),l=A.foe;try{await w(A.big[0]?"jett":a,A.big[1]?"jett":l)}catch(v){if(console.warn(v),A.close(),!t.alive)return;_(),Nt(".er2",s).textContent="\u904A\u6232\u6C92\u6709\u8F09\u5165\u6210\u529F\uFF0C\u8ACB\u518D\u7D04\u4E00\u6B21\u3002";return}t.alive&&(s.hidden=!0,L(A))},I=()=>{u(),(!l||l===a)&&(l=h()),f&&f.idle(!0),i.innerHTML="",r(""),t.card(`<h2>\u5C2A\u4ED4\u5E63</h2>${d(0)}${y}<div class="vs"><label><span>\u6211\u7684\u786C\u5E63</span>${n.mini(a||"?")}${p(a,a?"":'<option value="">\u9078\u64C7\u540D\u5B57</option>')}</label><b>\u5C0D</b><label><span>\u96FB\u8166\u7528</span>${n.mini(l)}${p(l,"")}</label></div>
    <div class="seg" role="group" aria-label="\u96E3\u5EA6">${Object.keys(uo).map(R=>`<button type="button" data-l="${R}" aria-pressed="${R===c}">${uo[R][0]}</button>`).join("")}</div>${Aa(n,"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u62CD\u7FFB")}<button type="button" class="gv">\u958B\u59CB</button><p class="er2" role="alert"></p>${n.trial?"<small>\u9019\u662F\u8DDF\u96FB\u8166\u5C0D\u6253\u7684\u7DF4\u7FD2\u7248\uFF0C\u7DDA\u4E0A\u5C0D\u6C7A\u6703\u7B49\u6B63\u5F0F\u7248\u518D\u958B\u653E\u3002</small>":""}`),Ca(t),g();let[A,v]=s.querySelectorAll("select");A.onchange=()=>{A.value&&(a=A.value,n.onMe&&n.onMe(a)),I()},v.onchange=()=>{l=v.value,l===a&&(l=h()),I()},Nt(".seg[aria-label=\u96E3\u5EA6]",s).onclick=R=>{let O=R.target.closest("button");O&&(c=O.dataset.l,Ge("mg-battle-lv",c),s.querySelectorAll(".seg button").forEach(D=>D.setAttribute("aria-pressed",String(D===O))))};let b=Nt(".gv",s);b.onclick=async()=>{let R=Nt(".er2",s);if(!a){R.textContent="\u8ACB\u5148\u9078\u64C7\u81EA\u5DF1\u7684\u540D\u5B57\u3002";return}Ct("clink",.25),b.disabled=!0,b.textContent="\u6E96\u5099\u4E2D\u22EF\u22EF";try{await w(ln(n,a),l)}catch(O){console.warn(O),R.textContent="\u904A\u6232\u6C92\u6709\u8F09\u5165\u6210\u529F\uFF0C\u8ACB\u63DB\u4E00\u500B\u700F\u89BD\u5668\u6216\u7A0D\u5F8C\u518D\u8A66\u3002",b.disabled=!1,b.textContent="\u958B\u59CB";return}t.alive&&(s.hidden=!0,L())}},E=(A,v,b,R=A)=>`<div class="pl${b?" "+b:""}">${n.mini(R)}<span><b>${ue(o(A).name)}</b><i aria-label="${v} \u5206">${[...Array(Ra)].map((O,D)=>`<u class="${D<v?"on":""}"></u>`).join("")}</i></span></div>`;async function L(A){let v=[0,0],b=A&&A.seat?1:0,R=f,O=a,D=l,F=A?A.big[0]?"jett":a:ln(n,a),Z=A&&A.big[1]?"jett":D,k=A?uo.mid:uo[c],st=()=>{if(!t.alive)return;let V=A.over;A.close(),r(""),t.card(`<h2>${V==="lost"?"\u9023\u7DDA\u4E2D\u65B7\u4E86":"\u5C0D\u65B9\u96E2\u958B\u4E86"}</h2><p>\u9019\u5834\u4E0D\u7B97\u52DD\u8CA0\u3002</p><button type="button" class="gv">\u56DE\u5230\u7DDA\u4E0A\u540D\u55AE</button>`,!0),Nt(".gv",s).onclick=()=>_()};A&&(A.onEnd=()=>{b===0&&R.cancel()});let J=(V,W)=>{if(A&&!V){let Q=R.calc(W);A.send(W,Q.p,Q.f)}},H=()=>{i.innerHTML=E(O,v[0],b===0?"cur":"",F)+E(D,v[1],"r"+(b===1?" cur":""),Z),i.firstChild.after(on())};R.reset(A&&A.p);let P=!0,U=null;for(;t.alive&&f===R&&s.hidden&&Math.max(...v)<Ra;){H();let V,W=!1;for(;;){if(R.turn(b,W),b===0)r(W?"\u63DB\u62CD\u684C\u5B50":P?"\u6309\u4F4F\u786C\u5E63\u7684\u908A\u908A\uFF0C\u653E\u958B\u5C31\u5F48\u51FA\u53BB":"\u63DB\u6211","tip",W?"\u6309\u4F4F\u5C0D\u65B9\u65C1\u908A\u7684\u684C\u9762":P?"\u6216\u6309\u4F4F\u5C0D\u65B9\u65C1\u908A\u7684\u684C\u9762\uFF0C\u653E\u958B\u5C31\u62CD\u684C\u5B50":"\u5F48\u908A\u908A\uFF0C\u6216\u76F4\u63A5\u62CD\u684C\u5B50"),V=await R.aim(k[1],k[3],W,()=>r(""),ht=>r(ht,"tip")),V&&J(0,V);else if(A){r(W?"\u5C0D\u65B9\u6E96\u5099\u62CD\u684C\u5B50":"\u5C0D\u65B9\u51FA\u624B","tip");let ht="";U=await A.next(dt=>{dt!==ht&&(ht=dt,r(dt==="away"?"\u5C0D\u65B9\u9023\u7DDA\u4E0D\u7A69\uFF0C\u7B49\u4E00\u4E0B\u22EF\u22EF":dt==="think"?"\u5C0D\u65B9\u9084\u5728\u60F3":"\u5C0D\u65B9\u51FA\u624B","tip"))}),V=U&&U.h,V&&t.alive&&(r(""),await R.tell(V))}else W||(r("\u5C0D\u65B9\u51FA\u624B","tip"),await le(550)),V=t.alive&&await R.auto(k[2],W?0:k[4],W);if(!t.alive)return;if(!V)return A&&A.over?st():void 0;if(P=!1,V.p!==void 0)break;let ot=await R.slide(b,V,b&&U);if(!t.alive||(W=!0,ot.up?r(b?"\u88AB\u649E\u5230\u684C\u908A\uFF0C\u7FF9\u8D77\u4F86\u4E86":"\u5C0D\u65B9\u7FF9\u8D77\u4F86\u4E86\uFF0C\u5FEB\u62CD\uFF01",b?"":"good"):ot.knock&&r(b?"\u88AB\u649E\u958B\u4E86":"\u649E\u958B\u4E86"),ot.knock&&await le(750),!t.alive))return}let Q=await R.slam(V,b&&U);if(!t.alive)return;let nt=Q.c[b].flip,j=Q.c[1-b].flip;if(nt!==j){let ot=j?b:1-b;v[ot]++,H(),Ct(ot?"lose":"win",.7),r(b?j?"\u88AB\u62CD\u7FFB\u4E86":"\u5C0D\u65B9\u62CD\u7FFB\u81EA\u5DF1\u7684\uFF0C\u5F97\u5206\uFF01":j?"\u62CD\u7FFB\u4E86\uFF01":"\u62CD\u7FFB\u81EA\u5DF1\u7684\uFF0C\u5C0D\u65B9\u5F97\u5206",ot?"bad":"good"),!ot&&n.burst&&n.burst(),await le(1300),Math.max(...v)<Ra&&await R.right([Q.c[0].flip,Q.c[1].flip])}else if(nt)r("\u5169\u679A\u90FD\u7FFB\u4E86\uFF0C\u4E0D\u7B97\u5206"),await le(1200),await R.right([!0,!0]);else{let ot=Q.c[1-b];r(ot.pin?"\u58D3\u5728\u786C\u5E63\u4E0A\u4E86\uFF0C\u8981\u62CD\u65C1\u908A":ot.F>ot.need-.35?"\u5F48\u8D77\u4F86\u4E86\uFF0C\u5DEE\u4E00\u9EDE\u7FFB\u9762":"\u62CD\u4E86\u4E00\u4E0B\uFF0C\u6C92\u6709\u7FFB"),await le(1e3)}if(!t.alive)return;b=1-b}if(!t.alive)return;A&&A.close();let Y=v[0]>v[1];if(H(),r(""),await le(200),!!t.alive){if(t.card(`<div class="bw">${n.mini(Y?F:Z)}</div><h2>${Y?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86"}</h2><p>${ue(o(O).name)} <b>${v[0]}\uFF1A${v[1]}</b> ${ue(o(D).name)}</p>${A&&n.duel.tryout?"<small>\u6E2C\u8A66\u7248\u7684\u52DD\u5834\u4E0D\u6703\u8A18\u9032\u6392\u884C\u699C\u3002</small>":n.score("slam",Y?1:0)}<button type="button" class="gv">${A?"\u518D\u7D04\u4E00\u5834":"\u518D\u4F86\u4E00\u5834"}</button><button type="button" class="nx2">${A?"\u627E\u5225\u4EBA\u5C0D\u6C7A":"\u63DB\u786C\u5E63\u6216\u5C0D\u624B"}</button>`,!0),Y&&n.burst&&(n.burst(),Ct("win")),A){Nt(".gv",s).onclick=()=>_(D),Nt(".nx2",s).onclick=()=>_();return}Nt(".gv",s).onclick=()=>{s.hidden=!0,L()},Nt(".nx2",s).onclick=I}}n.join?(t.card("<h2>\u5C2A\u4ED4\u5E63</h2><p>\u6E96\u5099\u4E2D\u22EF\u22EF</p>"),x(n.join)):I()}function Ux(n,t){let e=xn(n,t),{sc:i,cam:s,gold:r,anim:o,puff:a}=e,l=n.cv,c=ls(i,r,Is);e.fit=(P,U)=>{let Y=U<.85,V=Y?new G(0,.88,.47):new G(0,.8,.6),W=Math.tan(P.fov*Math.PI/360);V.normalize(),P.position.set(0,0,.1).addScaledVector(V,Math.max((Is+.35)/(W*U),(Is+.9)*1.12/W)+(Y?.9:1.4)),P.lookAt(0,0,.1)};let f=[e.mk(),e.mk()],h=[{x:0,z:0},{x:0,z:0}],p=[Vn,Vn],d=new zt(new Cs(Vn*.94,Vn*1.02,72),new nn({color:"#ffe9ae",transparent:!0,opacity:.95,depthWrite:!1,side:ze})),g=new zt(new Xe(.07,24),d.material);for(let P of[d,g])P.rotation.x=-Math.PI/2,P.visible=!1,P.renderOrder=5,i.add(P);d.material.depthTest=!1;let y=!1;e.each=(P,U)=>{y&&(f[0].position.set(-1.35,1+Math.sin(U*1.3)*.09,-1.4),f[1].position.set(1.35,1+Math.sin(U*1.3+2)*.09,-1.4),f.forEach((Y,V)=>Y.rotation.set(.75,U*.5*(V?-1:1),0)))};let m=new G,u=new fn,w=(P,U,Y=1)=>{let V=Er(U,p[P])*.17*Y,W=Math.hypot(U.x,U.z)||1;return m.set(-U.z/W,0,U.x/W),[u.setFromAxisAngle(m,V),mf/2+Math.sin(V)*p[P]]},_=(P,U)=>{let[Y,V]=w(P,U);f[P].quaternion.copy(Y),f[P].position.set(U.x,V,U.z)},x=Array.from({length:9},()=>{let P=new zt(new Xe(.055,16),d.material);return P.rotation.x=-Math.PI/2,P.visible=!1,P.renderOrder=5,i.add(P),P}),I=new zt(new Cs(Vn*1.05,Vn*1.1,72),new nn({color:"#ffe9ae",transparent:!0,opacity:.8,depthWrite:!1,side:ze}));I.rotation.x=-Math.PI/2,I.visible=!1,i.add(I);let E=(P,U)=>{if(d.visible=g.visible=!!U,x.forEach(nt=>{nt.visible=!!U}),!U)return;let Y=h[P],V=p[P],W=Ix(U.s);x.forEach((nt,j)=>{let ot=V+.12+W*(j+1)/10;nt.position.set(Y.x+U.dx*ot,.03,Y.z+U.dz*ot),nt.visible=Math.hypot(nt.position.x,nt.position.z)<Is});let Q=L({x:Y.x+U.dx*W,z:Y.z+U.dz*W},V);d.position.set(Q.x,.03,Q.z),d.scale.setScalar(V),g.position.set(Y.x-U.dx*V*1.02,mf+.03,Y.z-U.dz*V*1.02),g.scale.setScalar(1.8+U.s*1.6)},L=(P,U)=>(Ls(P,U),P),A=new nn({color:"#ffcf6a",transparent:!0,opacity:.75,depthWrite:!1,depthTest:!1}),v=new zt(new Cs(1.1,1.2,64),new nn({color:"#fff2cf",transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1})),b=new zt(new Xe(1.1,64),A),R=[0,1].map(()=>new zt(new Cs(.93,1,72),new nn({color:"#ffe9ae",transparent:!0,opacity:0,depthWrite:!1,side:ze})));for(let P of[v,b,...R])P.rotation.x=-Math.PI/2,P.visible=!1,P.renderOrder=6,i.add(P);let O=(P,U)=>{v.visible=b.visible=!!P,P&&(v.position.set(P.x,.05,P.z),b.position.set(P.x,.04,P.z),b.scale.setScalar(Math.max(.04,U)),A.color.set(U>=.88?"#ff7a4a":"#ffcf6a"))},D=(P,U)=>{let Y=P/U%1;return Y<.5?Y*2:2-Y*2},F=new xi,Z=new On(Px,0),k=new St,st=new G,J=null,H=P=>{let U=l.getBoundingClientRect();return k.set((P.clientX-U.left)/U.width*2-1,-((P.clientY-U.top)/U.height*2-1)),F.setFromCamera(k,s),F.ray.intersectPlane(Z,st)?{x:st.x,z:st.z}:null};return{async coins(P,U){await Promise.all([e.load(P),e.load(U),e.load("b")]),f[0].wear(P),f[1].wear(U),p[0]=He(P),p[1]=He(U),d.scale.setScalar(1)},idle(P){y=P,P&&(e.job=null,E(0,null),I.visible=!1)},reset(P){y=!1,e.job=null,O(null),P?(h[0]={...P[0]},h[1]={...P[1]}):(h[0]={x:(Math.random()-.5)*1.4,z:2},h[1]={x:(Math.random()-.5)*2,z:-1.4-Math.random()*.6}),_(0,h[0]),_(1,h[1])},turn(P,U){I.visible=!U,I.scale.setScalar(p[P]),I.position.set(h[P].x,.02,h[P].z)},aim(P,U,Y,V,W){return new Promise(Q=>{let nt=null,j=null,ot=0,ht="",dt=null,yt=Math.random()*6,et=C=>{if(j!==null||C.button)return;let $=H(C);if(!$)return;C.preventDefault();let tt=Math.hypot($.x-h[0].x,$.z-h[0].z),K=tt<p[0]*1.15;if(K&&Y)return W("\u9019\u8F2A\u5F48\u904E\u4E86\uFF0C\u63DB\u62CD\u684C\u5B50");if(K&&tt<p[0]*.35)return W("\u8981\u6309\u786C\u5E63\u7684\u908A\u908A");if(!(!K&&Math.hypot($.x,$.z)>=Is)){j=C.pointerId;try{l.setPointerCapture(j)}catch{}nt=$,ot=0,dt=null,ht=K?"flick":"slap",V()}},ft=C=>{if(C.pointerId!==j)return;let $=H(C);$&&ht==="flick"&&(nt=$)},B=()=>{l.onpointerdown=l.onpointermove=l.onpointerup=l.onpointercancel=null,e.job=null,O(null),E(0,null),J=null};J=()=>{B(),Q(null)};let T=C=>{if(C.pointerId!==j)return;j=null;let $=ht;if(ht="",C.type==="pointercancel"||ot<=.15||$==="flick"&&!dt){O(null),E(0,null),C.type!=="pointercancel"&&W("\u6309\u4E45\u4E00\u9EDE\uFF0C\u529B\u9053\u5920\u4E86\u518D\u653E\u958B");return}B(),Q($==="flick"?dt:{x:nt.x,z:nt.z,p:D(ot,U)})};l.onpointerdown=et,l.onpointermove=ft,l.onpointerup=l.onpointercancel=T,e.job=(C,$)=>{if(I.material.opacity=.5+.35*Math.sin($*5),!ht)return;ot+=C;let tt=D(ot,U);if(ht==="slap")return O(nt,tt);let K=h[0].x-nt.x,q=h[0].z-nt.z;if(Math.hypot(K,q)>p[0]*.3||!dt){let S=Math.atan2(K,q)+Math.sin($*2.7+yt)*P*.07;dt={dx:Math.sin(S),dz:Math.cos(S)}}dt.s=tt,E(0,dt)}})},async auto(P,U,Y){let V=h[1],W=h[0],Q=Math.hypot(V.x-W.x,V.z-W.z),nt=null;if(!Y){let et=Q<p[0]+p[1]+.35;if(Math.random()<U&&Er(W,p[0])<1){let ft=Math.atan2(W.x-V.x,W.z-V.z)+as()*P*.09;nt={dx:Math.sin(ft),dz:Math.cos(ft),s:.75+Math.random()*.25}}else if(et&&Math.random()<.6){let ft=0;for(let B=0;B<12;B++){let T=B*Math.PI/6,C={dx:Math.sin(T),dz:Math.cos(T),s:.35+Math.random()*.4},$=ch(1,C,W,V,p[0],p[1]).p,tt=Math.hypot($[0].x-$[1].x,$[0].z-$[1].z)-Er($[1],p[1])*1.5;tt>ft&&(ft=tt,nt=C)}}}if(nt)return await o(900,et=>E(1,{...nt,s:Math.max(.05,nt.s*Math.min(1,et*1.15))})),E(1,null),nt;let j=p[0]+.12+Math.abs(as())*P*.25,ot=Math.atan2(W.x-V.x,W.z-V.z)+as()*.5,ht=null,dt=9;for(let et=0;et<12;et++){let ft=ot+(et%2?1:-1)*Math.ceil(et/2)*Math.PI/6,B={x:W.x+Math.sin(ft)*j,z:W.z+Math.cos(ft)*j};if(Math.hypot(B.x,B.z)>Is-.1)continue;let T=Math.max(0,1-Math.max(0,Math.hypot(B.x-V.x,B.z-V.z)-p[1])/3)+et*.03;T<dt&&(dt=T,ht=B)}ht||(ht={x:W.x*.5,z:W.z*.5});let yt=Math.max(.35,1-Math.abs(as())*P*.11);return await o(1300,et=>O(ht,et<.6?D(et/.6,1)*.9:(et-.6)/.4*yt)),O(null),{...ht,p:yt}},calc(P){if(P.p===void 0)return{p:ch(0,P,h[0],h[1],p[0],p[1]).p,f:null};let U=gf(P,h[0],h[1],p[0],p[1]);return{p:U.c.map(Y=>({x:Y.x,z:Y.z})),f:U.c.map(Y=>Y.flip)}},async tell(P){P.p===void 0?(await o(700,U=>E(1,{...P,s:Math.max(.05,P.s*Math.min(1,U*1.15))})),E(1,null)):(await o(800,U=>O(P,U*P.p)),O(null))},async slide(P,U,Y){E(P,null),I.visible=!1;let V=Er(h[1-P],p[1-P]),W=ch(P,U,h[0],h[1],p[0],p[1]),Q=W.f.length-1,nt=W.hits.slice();return Ct("clink",.3+U.s*.3),we(10),await o(Math.max(Q/60,.2)*1e3,(j,ot)=>{let ht=Math.min(Q,ot*60),dt=Math.floor(ht),yt=ht-dt,et=W.f[dt],ft=W.f[Math.min(Q,dt+1)];for(let B=0;B<2;B++)_(B,{x:et[B*2]+(ft[B*2]-et[B*2])*yt,z:et[B*2+1]+(ft[B*2+1]-et[B*2+1])*yt});for(;nt.length&&nt[0][0]<=ot;){let B=nt.shift()[1];Ct("clink",Math.min(.8,.15+B*.08)),B>3&&(e.shake(.05+B*.012),we(20))}}),Y&&(W.p=Y.p),h[0]=W.p[0],h[1]=W.p[1],_(0,h[0]),_(1,h[1]),{knock:W.knock,up:V<1&&Er(h[1-P],p[1-P])>=1}},async slam(P,U){I.visible=!1,E(0,null);let Y=gf(P,h[0],h[1],p[0],p[1]);U&&Y.c.forEach((ot,ht)=>{ot.x=U.p[ht].x,ot.z=U.p[ht].z,ot.flip=U.f[ht]});let V=Y.f.length-1,W=[{...h[0]},{...h[1]}];e.shake(.12+P.p*.34),a(P.x,P.z,0,1),Ct("slam",.6+P.p*.5),Ct("thud",.4+P.p*.5),we(P.p>.8?[50,20,30]:30),R.forEach(ot=>{ot.visible=!0,ot.position.set(P.x,.03,P.z)});let Q=.3+Math.max(Y.c[0].F,Y.c[1].F)*.5,nt=Math.max(V/60,Q+.25),j=[0,0];return await o(nt*1e3,(ot,ht)=>{let dt=Math.min(V,ht*60),yt=Math.floor(dt),et=dt-yt,ft=Y.f[yt],B=Y.f[Math.min(V,yt+1)];c.position.y=-.16*P.p*Math.exp(-9*ht)*Math.cos(ht*34),R.forEach((T,C)=>{let $=Math.max(0,Math.min(1,(ht-C*.09)/.45));T.scale.setScalar(.2+$*3.2),T.material.opacity=(1-$)*.8*P.p}),Y.c.forEach((T,C)=>{let $=C*2,tt=.3+T.F*.5,K=Math.min(1,ht/tt),q=T.F*2.1*4*K*(1-K),S=ht>tt?Math.exp(-9*(ht-tt)):0,M=T.flip?Math.PI*K+(K<1?0:.12*S*Math.sin((ht-tt)*40)):Math.sin(K*Math.PI*2)*T.F*.55*(1-K)+.08*T.F*S*Math.sin((ht-tt)*42),N=ft[$]+(B[$]-ft[$])*et,X=ft[$+1]+(B[$+1]-ft[$+1])*et,[it,lt]=w(C,{x:N,z:X});f[C].position.set(N,lt+q+Math.abs(Math.sin(M))*(ht>tt?.5:0),X),f[C].quaternion.copy(it),m.set(T.nz,0,-T.nx),f[C].quaternion.multiply(u.setFromAxisAngle(m,M)),K===1&&!j[C]&&T.F>.12&&(j[C]=1,Ct("clink",.3+T.F*.5))})}),c.position.y=0,R.forEach(ot=>{ot.visible=!1}),Y.c.forEach((ot,ht)=>{h[ht]={x:ot.x,z:ot.z},_(ht,h[ht]),ot.flip&&(m.set(ot.nz,0,-ot.nx),f[ht].quaternion.multiply(u.setFromAxisAngle(m,Math.PI)))}),Y},async right(P){I.visible=!1;let U=f.map(V=>V.quaternion.clone()),Y=h.map((V,W)=>{let[Q,nt]=w(W,V);return[Q.clone(),nt]});await o(480,V=>{let W=V*V*(3-2*V);f.forEach((Q,nt)=>{P[nt]&&(Q.position.set(h[nt].x,Y[nt][1]+Math.sin(V*Math.PI)*1.1,h[nt].z),Q.quaternion.slerpQuaternions(U[nt],Y[nt][0],W))})}),_(0,h[0]),_(1,h[1]),Ct("clink",.3)},cancel(){J&&J()},at:(P,U)=>{let Y=new G(P,.03,U).project(s),V=l.getBoundingClientRect();return[V.left+(Y.x+1)/2*V.width,V.top+(1-Y.y)/2*V.height]},P:h,get up(){return f.map(P=>P.position.y>-1&&new G(0,1,0).applyQuaternion(P.quaternion).y)}}}var fo=1,vi=.26,_f="mg-stack-best";function hh(n){let t=0,e=0,i=0,s=-1,r=0;for(let o=n.length-1;o>0;o--){t+=n[o].x,e+=n[o].z,i++;let a=Math.hypot(t/i-n[o-1].x,e/i-n[o-1].z)/fo;r=Math.max(r,a/(n[o-1].r||1)),a>.98*(n[o-1].r||1)&&(s=o)}return{at:s,risk:r}}function Mf(n){let t=an("\u786C\u5E63\u758A\u758A\u6A02");if(!t)return;let{hud:e,say:i}=t,s=null,r=[],o=[],a=0,l=0,c=0,f=0,h=null,p=null,d=null,g=1,y=new G,m=new G,u=new fn,w=()=>r.length*vi,_=()=>+Ge(_f)||0,x=()=>{e.innerHTML=`<div class="cnt"><b>${r.length}</b><small>\u6700\u9AD8 ${Math.max(_(),r.length)}</small></div>`,e.append(on())},I=()=>{s=xn(t,n,{R:fo,T:vi,floor:-.52,cone:.42}),ls(s.sc,s.gold,2.5),s.fit=(A,v)=>{g=v<1?3.05/(Math.tan(A.fov*Math.PI/360)*v):9.6},s.each=A=>{let v=w(),b=d?v*.46:Math.max(.5,v-.9),R=d?Math.max(g,v*1.9+4):g;a+=(b-a)*(1-Math.exp(-4*A)),l+=(R-l)*(1-Math.exp(-3*A)),s.cam.position.set(0,a+l*.42,l*.92),s.cam.lookAt(0,a,0),s.spot.position.y=19+v,s.spot.target.position.y=v,f+=A,c*=Math.exp(-2.4*A),r.forEach((O,D)=>{if(O.g.off)return;let F=r.length>1?D/(r.length-1):0;O.g.position.set(O.x+Math.sin(f*7)*c*F*F,vi/2+D*vi,O.z)});for(let O of o){if(O.t-=A,O.t>0||O.done)continue;let D=O.g.position;O.v.y-=17*A,D.addScaledVector(O.v,A),m.set(0,1,0).applyQuaternion(O.g.quaternion);let F=Math.sqrt(Math.max(0,1-m.y*m.y));O.lay===void 0?O.g.rotateOnWorldAxis(O.ax,O.w*A):(u.setFromUnitVectors(m,y.set(0,m.y<0?-1:1,0)),u.multiply(O.g.quaternion),O.g.quaternion.slerp(u,1-Math.exp(-7*A)));let Z=J=>o.filter(H=>H!==O&&H.lay===J&&Math.hypot(H.g.position.x-D.x,H.g.position.z-D.z)<1.25*fo).length+(r.some((H,P)=>P===J&&Math.hypot(H.x-D.x,H.z-D.z)<1.5*fo)?1:0),k=O.lay;if(k===void 0)for(k=0;k<30&&Z(k);)k++;let st=(Math.hypot(D.x,D.z)<2.6?0:-.52)+vi/2+k*vi+F*fo*.8;D.y<st&&(D.y=st,O.lay===void 0&&(O.lay=k,Ct("clink",.35)),O.v.y<-2?(O.v.y*=-.28,O.v.x*=.55,O.v.z*=.55):(O.v.multiplyScalar(.7),F<.02&&O.v.length()<.3&&(O.done=!0)))}p&&p(A)}},E=(A,v,b,R,O)=>{A.off=!0;let D=Math.atan2(b,v)+(Math.random()-.5)*1.5,F=1;v=Math.cos(D),b=Math.sin(D),o.push({g:A,t:R,v:new G(v/F*O,.6,b/F*O),ax:new G(b/F,0,-v/F),w:O*1.5})};async function L(A){for(let k of r)s.sc.remove(k.g);for(let k of o)s.sc.remove(k.g);h&&s.sc.remove(h),r=[],o=[],d=null,h=null,c=0,i("");let v=[A,...je(n.hosts.map(k=>k.no).filter(k=>k!==A))];if(ln(n,A)==="jett"){if(await s.load("jett"),!t.alive)return;v=v.flatMap((k,st)=>st%5?[k]:["jett",k])}let b=k=>k==="jett"?"\u5168\u54E1\u5230\u9F4A":n.hosts.find(st=>st.no===k).name,R=_(),O=s.mk(v[0]);O.position.y=vi/2,r.push({g:O,x:0,z:0,no:v[0],r:He(v[0])}),x(),i("\u9EDE\u4E00\u4E0B\u756B\u9762\uFF0C\u628A\u786C\u5E63\u653E\u4E0B","tip","\u758A\u5F97\u8D8A\u6B63\uFF0C\u8D8A\u4E0D\u5BB9\u6613\u5012");let D=0;for(let k=1;k<v.length;k++){for(let T of v.slice(k,k+4))s.load(T).catch(()=>{});if(await s.load(v[k]).catch(()=>{}),!t.alive)return;let st=h=s.mk(v[k]),J=r[r.length-1],H=k%2?1:-1,P=.86,U=.5*H,Y=Math.min(4.7,2.05+k*.095),V=w()+vi/2+.75,W=-Math.PI/2*H,Q=0,nt=await new Promise(T=>{let C=$=>{if($.type==="keydown"){if($.key!==" "&&$.key!=="Enter"||$.repeat||$.target.closest("button"))return;$.preventDefault()}else if($.button)return;t.cv.onpointerdown=null,t.D.onkeydown=null,p=null,T(Q)};t.gone.push(()=>T(null)),t.cv.onpointerdown=C,t.D.onkeydown=C,p=$=>{W+=Y*$,Q=Math.sin(W)*2.35,st.position.set(J.x+Q*P,V,J.z+Q*U)},p(0)});if(nt===null||!t.alive)return;let j=Math.abs(nt)<.085,ot=j?J.x:J.x+nt*P,ht=j?J.z:J.z+nt*U,dt=j?0:Math.abs(nt),yt=w()+vi/2;if(dt>=J.r+He(v[k])){E(st,ot-J.x,ht-J.z,0,.6),h=null,o[o.length-1].v.y=0,o[o.length-1].g=st,d="\u6389\u4E0B\u53BB\u4E86";break}let et=st.position.y,ft=0;if(await new Promise(T=>{t.gone.push(T),p=C=>{ft=Math.min(1,ft+C/.13),st.position.set(ot,et+(yt-et)*ft*ft,ht),ft===1&&(p=null,T())}}),!t.alive)return;r.push({g:st,x:ot,z:ht,no:v[k],r:He(v[k])}),h=null;let B=hh(r);if(Ct("clink",.75),s.puff(ot,ht,yt-vi/2,j?1:.5),we(j?[12,30,12]:14),D=j?D+1:0,j&&Ct("up",1,D*2),B.at>0){let T=r.length,C=r.slice(B.at-1).slice(1),$=C.reduce((S,M)=>[S[0]+M.x/C.length,S[1]+M.z/C.length],[0,0]),tt=r[B.at-1];if(i("\u8981\u5012\u4E86\u22EF\u22EF"),await le(be?100:380),!t.alive)return;let K=$[0]-tt.x,q=$[1]-tt.z;r.length=B.at,d=T-1,C.forEach((S,M)=>{E(S.g,K,q,(C.length-1-M)*.03,1.6+Math.random()*1.4+M*.4)}),Ct("slam"),s.shake(.25);break}c=be?0:Math.max(0,B.risk-.35)*.5,x(),i(ue(b(v[k])),j?"good mid":"tip",j?D>1?`\u6B63\u4E2D\u9593 \u9023\u7E8C ${D} \u6B21`:"\u6B63\u4E2D\u9593":B.risk>.8?"\u6416\u6416\u6B32\u589C\uFF0C\u4E0B\u4E00\u679A\u8981\u5F80\u56DE\u653E":"")}let F=typeof d=="number"?d:r.length,Z=F>=v.length&&d===null;d===null&&(d=F),Z?(Ct("win"),n.burst()):(typeof d=="string"&&i(d),await le(1500)),t.alive&&(F>R&&Ge(_f,F),i(""),Z&&await le(2200),t.alive&&(t.card(`<div class="bw">${n.mini(v[Math.max(0,F-1)])}</div><h2>${Z?"\u5168\u90E8\u758A\u5B8C\u4E86\uFF01":`\u758A\u4E86 ${F} \u679A`}</h2><p>${F>R&&R?`\u6253\u7834\u81EA\u5DF1\u7684\u7D00\u9304\uFF0C\u4E4B\u524D\u662F ${R} \u679A`:F>R?"\u7B2C\u4E00\u7B46\u7D00\u9304":`\u81EA\u5DF1\u7684\u6700\u9AD8\u7D00\u9304\u662F ${R} \u679A`}</p>${n.score("stack",F)}<button type="button" class="gv">\u518D\u758A\u4E00\u6B21</button>`,!0),F>R&&!Z&&F>4&&(Ct("win",.7),n.burst()),Nt(".gv",t.set).onclick=()=>{t.card(""),L(A)}))}wn(t,n,{title:"\u786C\u5E63\u758A\u758A\u6A02",perk:"\u6BCF\u758A 5 \u679A\u51FA\u73FE\u4E00\u6B21\uFF0C\u5E95\u76E4\u66F4\u7A69",text:"\u786C\u5E63\u6703\u5DE6\u53F3\u64FA\u52D5\uFF0C\u9EDE\u4E00\u4E0B\u5C31\u653E\u4E0B\u3002\u91CD\u5FC3\u6B6A\u6389\u6574\u758A\u6703\u5012\uFF0C\u770B\u80FD\u4E0D\u80FD\u628A\u5168\u90E8\u4E3B\u6301\u4EBA\u90FD\u758A\u4E0A\u53BB\u3002",async go(A){return s||I(),await Promise.all([s.load(A),s.load("b")]),()=>L(A)}})}var cs=[["1","\u8FCE\u8CD3\u5091\u7279","\u6B61\u8FCE\u5149\u81E8\uFF0C\u8ACB\u6309\u9234"],["2","\u5C0E\u89BD\u5091\u7279","\u5730\u5716\u62FF\u597D\uFF0C\u5225\u8D70\u6563\u4E86"],["3","\u665A\u5B89\u5091\u7279","\u62B1\u8457\u6708\u4EAE\u624D\u7761\u5F97\u8457"],["4","\u6176\u795D\u5091\u7279","\u4ECA\u5929\u4E5F\u6709\u597D\u6D88\u606F"],["5","\u4E3B\u6301\u5091\u7279","\u5404\u4F4D\u73A9\u5BB6\uFF0C\u8ACB\u5C31\u5EA7"],["6","\u552E\u7968\u5091\u7279","\u5165\u5834\u8ACB\u5148\u6495\u7968"],["7","\u9A0E\u58EB\u5091\u7279","\u96B1\u85CF\u7248\uFF0C\u5F88\u96E3\u9047\u5230"]],po=n=>(cs.find(t=>t[0]===n)||[])[1],zx={1:{u:[.14,0,-.18,.1,0,-.07],h:[.06,-.1,-.14],f:[[-.16,.32,-.08],[.48,.32,.02,0,.5]]},2:{u:[0,.1,0,.05,0,.1],h:[-.05,.1,.05],f:[[-.26,.32,.02],[.46,.62,.42,-.6,.2]]},3:{u:[.06,.3,.1,-.12,0,.42],h:[.12,.1,.24],f:[[-.12,.98,.72,-1.15,-.1],[.42,.84,.72,-1.15,.2]]},4:{u:[0,.36,0,.02,0,0],h:[-.02,0,.1],f:[[-.62,.56,.1,-.3,-.75],[.62,.56,.1,-.3,.75]]},5:{u:[.1,0,0,0,0,-.24],h:[0,-.15,.14],f:[[-.16,.32,-.02],[.4,.34,.36,0,.5]]},6:{u:[0,.12,-.14,.26,0,0],h:[-.2,0,.16],f:[[-.31,.32,-.1],[.31,.32,-.1]]},7:{u:[0,-.24,-.12,.2,0,0],h:[.16,0,0],f:[[-.42,.3,-.42,.9,0],[.38,.34,.4]]},w:{u:[0,0,0,0,0,0],h:[0,0,0],f:[[-.3,.2,.04],[.3,.2,.04]]}},bf=(n,t,e,i,s)=>{let r=new Qt;r.position.set(e,i,s);for(let o of n.children.slice(t))o.position.sub(r.position),r.add(o);return n.add(r),r},wf=null,Nx=()=>wf=wf||(()=>{let n=(t,e={})=>new Ve({color:t,roughness:.42,metalness:0,clearcoat:.55,clearcoatRoughness:.25,envMapIntensity:.8,...e});return{fur:n("#f1dfb9"),pale:n("#fff6e2"),tan:n("#d9ab62"),dark:n("#10352a"),ink:n("#0b1f19",{roughness:.2}),white:n("#ffffff"),gold:n("#e9bd5c",{metalness:.72,roughness:.3,clearcoat:.3,envMapIntensity:1.1,emissive:"#6b4710",emissiveIntensity:.55}),steel:n("#c9d2cf",{metalness:1,roughness:.28,clearcoat:0,envMapIntensity:1.1}),red:n("#a8432f"),green:n("#2f7a60")}})();function ri(n,t=!0){let e=Nx(),i=new Qt,s=new Qt,r=zx[n],o=i,a=(u,w,_)=>new G(u,w,_),l=(u,w,_=0,x=0,I=0,E=1,L=1,A=1,v=o)=>{let b=new zt(u,w);return b.position.set(_,x,I),b.scale.set(E,L,A),b.castShadow=u!==f,b.receiveShadow=u!==f,v.add(b),b},c=new Ke(1,28,20),f=new Ke(1,14,10),h=(u,w,_,x,I,E=I,L=I,A=o)=>l(I>.12?c:f,u,w,_,x,I,E,L,A),p=n==="7";t&&(l(new $t(.84,.88,.14,48),e.gold,0,.07),l(new $t(.78,.78,.02,48),e.dark,0,.15));let d=[];r.f.forEach(([u,w,_,x=0,I=0],E)=>{let L=i.children.length,A=new Qt,v=p?e.steel:e.fur;A.position.set(u,w,_),A.rotation.set(x,I,0),i.add(A),h(v,0,0,0,.27,.2,.36,A);for(let D of[-1.5,-.5,.5,1.5])h(v,D*.095,-.05,.32,.075,.075,.075,A);let b=a(r.u[0]+(E?.25:-.25),r.u[1]+.62,r.u[2]),R=a(u,w,_-.08*Math.cos(x)),O=R.clone().sub(b);if(O.length()>.36){let D=l(new eo(.2,O.length(),8,18),v);D.position.copy(b).addScaledVector(O,.5),D.quaternion.setFromUnitVectors(a(0,1,0),O.normalize())}n==="w"&&d.push(bf(i,L,E?.28:-.28,.66,0))}),s.position.set(r.u[0],r.u[1]+.5,r.u[2]),s.rotation.set(...r.u.slice(3)),i.add(s);let g=new Qt;if(g.position.y=-.5,s.add(g),o=g,h(p?e.steel:e.dark,0,.93,0,.64,.68,.54),!p){let u=new In;u.moveTo(-.24,.2),u.lineTo(.24,.2),u.lineTo(0,-.22),u.closePath();let w=l(new Ln(u,{depth:.03,bevelEnabled:!1}),e.pale,0,1.22,.42);w.rotation.x=-.42;for(let _ of[.96,.76])h(e.gold,0,_,.545,.045);for(let _ of[-1,1]){let x=l(new ns(.13,.24,20),e.gold,_*.15,1.36,.5,1,1,.6);x.rotation.z=_*Math.PI/2}h(e.gold,0,1.36,.53,.075)}let y=new Qt;y.position.y=1.98,y.rotation.set(...r.h),o.add(y),h(e.fur,0,0,0,.76,.68,.67,y),h(e.pale,0,-.19,.55,.31,.23,.21,y),h(e.ink,0,-.09,.75,.105,.075,.06,y);{let u=new Me(.075,.016,8,18,Math.PI);for(let w of[-1,1]){let _=l(u,e.ink,w*.075,-.2,.755,1,1,1,y);_.rotation.z=Math.PI}}for(let u of[-1,1])n==="3"?l(new Me(.085,.018,8,18,Math.PI),e.ink,u*.27,.08,.65,1,1,1,y).rotation.set(.1,u*.35,Math.PI):(h(e.ink,u*.27,.07,.615,.08,.1,.05,y),h(e.white,u*.27-.02,.11,.66,.026,.026,.02,y)),h(e.fur,u*.62,.42,-.04,.22,.22,.15,y),h(e.tan,u*.62,.42,.07,.13,.13,.07,y);{let u=l(new Me(.18,.028,12,36),e.gold,.27,.07,.655,1,1,1,y);u.rotation.y=.22,y.updateMatrix();let w=a(.2,1.38,.55).applyMatrix4(y.matrix.clone().invert()),_=(x,I,E=1.045)=>a(x*E,I*E,.67*E*Math.sqrt(Math.max(0,1-(x/.76)**2-(I/.68)**2)));l(new is(new zi([a(.44,.02,.62),_(.535,-.08,1.06),_(.575,-.24,1.06),_(.52,-.4,1.07),_(.4,-.52,1.1),w]),60,.0135,8),e.gold,0,0,0,1,1,1,y)}if(p){l(new Ke(.79,36,18,0,Math.PI*2,0,Math.PI*.46),e.steel,0,.09,-.03,1,1,.95,y);let u=l(new Me(.765,.05,12,48),e.gold,0,.2,-.03,1,.95,1,y);u.rotation.x=Math.PI/2;for(let w=0;w<9;w++){let _=.52+w*.115;h(e.gold,0,.09+Math.sin(_)*.8,-.03+Math.cos(_)*.76,.05,.05,.05,y)}for(let w=0;w<6;w++)h(e.red,0,.93+Math.sin(w*.55)*.18,.1-w*.13,.13-.008*w,.15,.13,y)}else{let u=new Qt;u.position.set(0,.5,-.02),u.rotation.z=-.06,y.add(u),l(new Ke(.52,36,18,0,Math.PI*2,0,Math.PI/2),e.dark,0,.05,0,1,.92,1,u),l(new $t(.74,.76,.055,48),e.dark,0,.05,0,1,1,.95,u);let w=l(new Me(.755,.026,10,48),e.gold,0,.05,0,1,.95,1,u);w.rotation.x=Math.PI/2;let _=l(new Me(.525,.035,10,48),e.gold,0,.12,0,1,1,1,u);_.rotation.x=Math.PI/2;let x=new Qt;x.position.set(0,.3,.485),x.rotation.x=-.33,u.add(x);let I=l(new Me(.075,.014,8,18,Math.PI),e.gold,0,.03,0,1,1,1,x);for(let[E,L,A,v]of[[-.075,-.03,.026,.13],[.075,-.03,.026,.13],[0,0,.022,.2],[0,-.09,.17,.026],[0,.02,.15,.02]])l(new te(A,v,.024),e.gold,E,L,0,1,1,1,x)}let m=(u,w,_,x)=>{let I=a(u*.52,1.2,.06),E=a(w,_,x),L=E.clone().sub(I),A=l(new eo(.14,L.length(),8,18),p?e.steel:e.fur);A.position.copy(I).addScaledVector(L,.5),A.quaternion.setFromUnitVectors(a(0,1,0),L.clone().normalize()),h(e.pale,w-L.x*.16,_-L.y*.16,x-L.z*.16,.165),h(e.fur,w,_,x,.18);let v=L.clone().normalize(),b=a(1,0,0).addScaledVector(v,-v.x).normalize();b.lengthSq()<.5&&b.set(0,1,0);for(let R of[-1.5,-.5,.5,1.5]){let O=E.clone().addScaledVector(v,.13).addScaledVector(b,R*.085);h(e.fur,O.x,O.y,O.z,.068)}};if(n==="w"){let u=[-1,1].map(w=>{let _=g.children.length;return m(w,w*.76,.76,.26),bf(g,_,w*.52,1.2,.06)});i.parts={legs:d,arms:u,up:s,head:y}}if(n==="1"){m(-1,-.66,1.44,.6),m(1,1.02,1.5,.28),o=i;let u=-.4,w=.46;l(new $t(.3,.34,.42,36),e.dark,u,.36,w);for(let I of[.17,.57]){let E=l(new Me(I<.3?.34:.3,.025,10,40),e.gold,u,I,w);E.rotation.x=Math.PI/2}l(new $t(.27,.29,.05,36),e.ink,u,.6,w);let _=[[.25,0],[.25,.05],[.235,.11],[.2,.18],[.14,.235],[.06,.262],[0,.265]].map(I=>new St(...I));l(new Cn(_,40),e.gold,u,.64,w);let x=l(new Me(.25,.02,10,40),e.gold,u,.655,w);x.rotation.x=Math.PI/2,l(new $t(.022,.022,.12,12),e.ink,u,.94,w),h(e.gold,u,1,w,.06,.04);for(let I of[-1,1])for(let E of[0,1]){let L=l(new Me(.4+E*.12,.017,8,16,.6),e.gold,u,.8,w);L.rotation.z=I<0?Math.PI-.3:-.3}}if(n==="2"){m(-1,-.66,1.08,.6),m(1,.92,1.98,.2);{let I=new Qt;I.position.set(.95,2,.26),I.rotation.z=-.12,o.add(I),l(new $t(.026,.026,1.5,14),e.gold,0,.35,0,1,1,1,I),h(e.gold,0,1.13,0,.06,.06,.06,I);let E=new In;E.moveTo(0,.24),E.lineTo(.62,0),E.lineTo(0,-.24),E.closePath();let L=l(new Ln(E,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),e.green,.02,.83,-.015,1,1,1,I);L.rotation.y=-.2}let u=new Qt;u.position.set(-.72,.32,.18),u.rotation.set(0,-.12,.1),u.scale.setScalar(.82),o.add(u);let w=document.createElement("canvas");w.width=384,w.height=220;let _=w.getContext("2d");_.fillStyle="#fbf0d2",_.fillRect(0,0,384,220),_.strokeStyle="#2f7a60",_.lineWidth=7,_.setLineDash([15,12]),_.beginPath(),_.moveTo(45,165),_.bezierCurveTo(130,60,210,220,330,70),_.stroke(),_.setLineDash([]),_.fillStyle="#10352a",_.beginPath(),_.arc(45,165,13,0,7),_.fill(),_.fillStyle="#a8432f",_.beginPath(),_.arc(330,55,19,0,7),_.fill(),_.beginPath(),_.moveTo(313,64),_.lineTo(347,64),_.lineTo(330,98),_.fill();let x=new tn(w);x.colorSpace=ge,x.anisotropy=4;for(let I=0;I<3;I++){let E=new Je(.4,.62),L=E.attributes.uv;for(let v=0;v<4;v++)L.setX(v,(L.getX(v)+I)/3);let A=l(E,new Ve({map:x,roughness:.7,side:ze}),(I-1)*.38,.93,.88,1,1,1,u);A.rotation.y=(I%2?-1:1)*.32*1,A.rotation.x=-.18}}if(n==="3"){m(-1,-.3,.98,.66),m(1,.3,.92,.66),o=i;let u=new In,w=1.18,_=[.36,.4],x=.93,I=Math.hypot(..._),E=Math.atan2(_[1],_[0]),L=(w*w-x*x+I*I)/(2*I),A=Math.sqrt(w*w-L*L),v=Math.atan2(A,L),b=Math.atan2(A,L-I);u.absarc(0,0,w,E+v,E-v+Math.PI*2,!1),u.absarc(_[0],_[1],x,E-b,E+b,!0);let R=l(new Ln(u,{depth:.34,bevelEnabled:!0,bevelSize:.07,bevelThickness:.08,bevelSegments:5,curveSegments:40}),e.gold,-.12,1.36,-.2),O=new In;for(let F=0;F<10;F++){let Z=F%2?.075:.17,k=F*Math.PI/5+Math.PI/2;O[F?"lineTo":"moveTo"](Math.cos(k)*Z,Math.sin(k)*Z)}let D=new Ln(O,{depth:.04,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2});l(D,e.gold,-.55,2.72,0),l(new $t(.009,.009,.42,8),e.gold,-.55,2.42,.02)}if(n==="4"){m(-1,-1.02,1.86,.2),m(1,.98,1.8,.28);let u=new Qt;u.position.set(1.08,1.98,.32),u.rotation.z=-.5,u.rotation.x=.25,o.add(u),l(new $t(.23,.06,.62,28),e.pale,0,.12,0,1,1,1,u);for(let[_,x]of[[-.05,.128],[.13,.175],[.31,.218]]){let I=l(new Me(x,.026,8,30),e.green,0,_,0,1,1,1,u);I.rotation.x=Math.PI/2}let w=[e.gold,e.red,e.green,e.pale];for(let _=0;_<13;_++){let x=_*2.4,I=.08+_%4*.09,E=l(_%3?new te(.075,.075,.02):f,w[_%4],Math.cos(x)*I,.56+_%5*.12,Math.sin(x)*I,..._%3?[1,1,1]:[.04,.04,.04],u);_%3&&E.rotation.set(x,x*1.7,x*.6)}o=i,l(new $t(.05,.05,.62,16),e.gold,0,.42,-.12);for(let _=0;_<14;_++){let x=_*2.4,I=.2+_%5*.12,E=l(new te(.1,.02,.08),w[_%4],Math.cos(x)*I,.175,Math.sin(x)*I);E.rotation.y=x}}if(n==="5"){m(-1,-.76,1.2,.5),m(1,1.04,1.62,.3),o=i;let u=new Qt;u.position.set(-.5,.16,.5),u.rotation.z=.13,i.add(u),l(new $t(.26,.29,.06,32),e.ink,0,.03,0,1,1,1,u),l(new $t(.03,.03,1.5,16),e.gold,0,.78,0,1,1,1,u);let w=new Qt;w.position.set(0,1.56,.02),w.rotation.set(.35,0,-.35),u.add(w),l(new $t(.08,.055,.3,20),e.ink,0,-.02,0,1,1,1,w),h(e.gold,0,.2,0,.155,.165,.155,w);let _=l(new Me(.14,.025,8,28),e.dark,0,.15,0,1,1,1,w);_.rotation.x=Math.PI/2}if(n==="6"){m(-1,-.52,1.1,.56),m(1,.62,1.34,.72),o=i;{l(new te(1.36,.74,.36),e.dark,0,.52,.42),l(new te(1.52,.075,.5),e.gold,0,.92,.42),l(new te(1.42,.07,.42),e.gold,0,.185,.42);for(let A of[-.43,0,.43])for(let[v,b,R,O]of[[.38,.018,0,.22],[.38,.018,0,-.22],[.018,.46,-.19,0],[.018,.46,.19,0]])l(new te(v,b,.012),e.gold,A+R,.54+O,.605);let E=l(new $t(.15,.15,.16,30),e.gold,-.12,1.1,.46);E.rotation.x=Math.PI/2;let L=l(new $t(.05,.05,.18,20),e.ink,-.12,1.1,.46);L.rotation.x=Math.PI/2}let u=new In,w=.44,_=.24;u.moveTo(-w,-_),u.lineTo(w,-_),u.lineTo(w,-.08),u.absarc(w,0,.08,-Math.PI/2,Math.PI/2,!0),u.lineTo(w,_),u.lineTo(-w,_),u.lineTo(-w,.08),u.absarc(-w,0,.08,Math.PI/2,-Math.PI/2,!0),u.closePath();let x=l(new Ln(u,{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),e.gold,.74,1.7,.82);x.rotation.set(-.1,-.15,.42);for(let E=-2;E<3;E++)h(e.dark,.12,E*.085,.055,.02,.02,.012,x);let I=l(new te(.3,.028,.01),e.dark,-.16,.06,.055,1,1,1,x);l(new te(.22,.028,.01),e.dark,-.2,-.05,.055,1,1,1,x)}if(p){m(-1,-.13,1.12,.74),m(1,.13,1.12,.74);for(let x of[-1,1])h(e.steel,x*.56,1.24,.04,.25,.2,.25);o=i;let u=new Qt;u.position.set(0,.88,.9),i.add(u),l(new te(.15,.7,.05),e.steel,0,-.36,0,1,1,1,u),l(new te(.5,.08,.11),e.gold,0,.02,0,1,1,1,u),l(new $t(.045,.045,.22,16),e.dark,0,.14,0,1,1,1,u),h(e.gold,0,.28,0,.08,.08,.08,u),h(e.steel,.38,.6,.42,.2,.2,.2);let w=new In;w.moveTo(-.3,.36),w.quadraticCurveTo(0,.44,.3,.36),w.quadraticCurveTo(.32,-.16,0,-.42),w.quadraticCurveTo(-.32,-.16,-.3,.36);let _=new Qt;_.position.set(-.74,.62,.38),_.rotation.set(-.12,-.35,.1),_.scale.setScalar(1.05),i.add(_),l(new Ln(w,{depth:.05,bevelEnabled:!0,bevelSize:.035,bevelThickness:.03,bevelSegments:3}),e.gold,0,0,0,1,1,1,_),l(new Ln(w,{depth:.03,bevelEnabled:!1}),e.dark,0,.005,.07,.9,.9,1,_),l(new te(.045,.56,.02),e.gold,0,0,.11,1,1,1,_),l(new te(.4,.045,.02),e.gold,0,.12,.11,1,1,1,_)}return i}function Sf(n,t){let e=cs.find(h=>h[0]===t),i=e&&an(e[1]);if(!i)return;i.card(""),i.hud.innerHTML=`<div class="cnt nm"><b>${e[1]}</b><small>${e[2]}${n.toys[t]>1?`\uFF0C\u6536\u96C6\u5230 ${n.toys[t]} \u96BB`:""}</small></div>`;let s=xn(i,n,{cone:.42});ls(s.sc,s.gold,2.2);let r=ri(t);r.scale.setScalar(1.05),s.sc.add(r),s.fit=(h,p)=>{let d=Math.tan(h.fov*Math.PI/360);h.position.set(0,3.1,Math.max(2.9/(d*p),2.35/d)),h.lookAt(0,1.35,0)};let o=be?0:.5,a=-.35,l=null,c=0,f=1;i.cv.onpointerdown=h=>{l=h.pointerId,c=h.clientX,o=0;try{i.cv.setPointerCapture(l)}catch{}},i.cv.onpointermove=h=>{if(h.pointerId!==l)return;let p=h.clientX-c;c=h.clientX,a+=p*.011,o=p*.55},i.cv.onpointerup=i.cv.onpointercancel=()=>{l=null},i.D.onkeydown=h=>{h.key==="ArrowLeft"&&(o=-2),h.key==="ArrowRight"&&(o=2)},s.each=h=>{l===null&&(a+=o*h,o+=((be?0:.5)-o)*(1-Math.exp(-1.6*h))),r.rotation.y=a,f>0&&(f-=h*1.6,r.position.y=be?0:Math.max(0,Math.sin(f*Math.PI))*.35)},i.say("\u5DE6\u53F3\u6ED1\u52D5\uFF0C\u8F49\u8457\u770B","tip")}var ai=.47,hs=.13,qe=2.7,Rn=-3.1,oi=2.75,yi=1.2,Ni=.42,uh=20,Tf="mg-push-best",Pa=5,fh=[["quake","\u5730\u9707","\u6574\u53F0\u4E00\u8D77\u5F80\u524D\u6ED1"],["giant","\u5DE8\u7121\u9738\u786C\u5E63","\u4E0B\u4E00\u679A\u8B8A\u8D85\u5927"],["rush","\u63A8\u677F\u66B4\u885D","\u63A8\u677F\u885D\u5F97\u66F4\u524D\u9762"],["more","\u52A0\u78BC 3 \u679A","\u624B\u4E0A\u591A\u4E86 3 \u679A\u786C\u5E63"],["wall","\u8B77\u6B04\u5347\u8D77","\u5169\u5074\u66AB\u6642\u4E0D\u6703\u6389\u4E0B\u53BB"],["toy","\u516C\u4ED4\u4F86\u4E86","\u53F0\u4E0A\u591A\u4E86\u4E00\u96BB\u5091\u7279\u516C\u4ED4"]],Ia=(n,t=0)=>-1.15+.72*Math.sin(n*1.75)+t*(.5+.5*Math.sin(n*1.75));function dh(){let n=[],t=0,e=0,i=.4,s={C:n,toys:[],rush:0,wall:0,quake:0},r=(a,l,c,f,h=1)=>{let p={k:a,x:l,z:c,up:f,f:h,r:ai*Math.max(He(a),h),y:f?Ni:0};return n.push(p),p},o=(a,l,c)=>{for(let f=0;f<c;f++){for(let h=0;h<a.length;h++)for(let p=h+1;p<a.length;p++){let d=a[h],g=a[p],y=g.x-d.x,m=g.z-d.z,u=y*y+m*m,w=d.r+g.r;if(u>=w*w)continue;u=Math.sqrt(u),u<1e-4&&(y=.01,m=.01,u=.0141);let _=Math.min(.05,(w-u)/2*.9),x=y/u,I=m/u;d.x-=x*_,d.z-=I*_,g.x+=x*_,g.z+=I*_}for(let h of a)h.z<l+h.r&&(h.z=l+h.r),(h.up||h.z<yi||s.wall>0&&Math.abs(h.x)<qe+.05)&&(h.x=Math.max(-qe+h.r,Math.min(qe-h.r,h.x)))}};return Object.assign(s,{add:r,at:()=>Ia(t,e),step(a){for(let d of n)d.px=d.x,d.pz=d.z;let l=Ia(t,e);if(t+=a,s.wall-=a,s.rush-=a,e+=((s.rush>0?.95:0)-e)*(1-Math.exp(-3*a)),s.quake>0){s.quake-=a;for(let d of s.toys)d.z+=.3*a,d.x+=(Math.random()-.5)*1.5*a;for(let d of n)d.z+=(d.up?.35:.62)*a*(.6+Math.random()*.8),d.x+=(Math.random()-.5)*2.4*a}let c=Ia(t,e),f=n.filter(d=>d.up),h=n.filter(d=>!d.up);for(let d of f)d.z+=c-l;o(f,Rn,5);for(let d of f)d.z>c+.02&&(d.up=!1,d.z=Math.max(d.z,c+d.r*.4),d.v=0,h.push(d));o(h,c,8);let p=[];for(let d=s.toys.length-1;d>=0;d--){let g=s.toys[d],y=0,m=0,u=0,w=0,_=0;for(let E of n)!!E.up===g.up&&Math.hypot(E.x-g.x,E.z-g.z)<E.r+.2&&(y++,m+=E.x-E.px,u+=E.z-E.pz,w+=E.x-g.x,_+=E.z-g.z);if(y&&g.on)g.x+=Math.max(-.05,Math.min(.05,m/y)),g.z+=Math.max(-.05,Math.min(.05,u/y)),g.tx=w/y,g.tz=_/y;else{g.on=!1,g.tx=g.tz=0,g.up&&(g.z+=c-l);for(let E of n)if(!!E.up===g.up){let L=g.x-E.x,A=g.z-E.z,v=Math.hypot(L,A)||.01,b=E.r+i;v<b&&(g.x+=L/v*Math.min(.05,b-v),g.z+=A/v*Math.min(.05,b-v))}}g.z=Math.max(g.z,(g.up?Rn:c)+i),g.up&&g.z>c+.05&&(g.up=!1,g.on=n.some(E=>!E.up&&Math.hypot(E.x-g.x,E.z-g.z)<E.r+.2)),(g.up||g.z<yi||s.wall>0)&&(g.x=Math.max(-qe+i,Math.min(qe-i,g.x)));let x=g.z>oi+.08,I=Math.abs(g.x)>qe+.08;(x||I)&&(g.win=x,g.toy=!0,s.toys.splice(d,1),p.push(g))}for(let d=n.length-1;d>=0;d--){let g=n[d];if(g.up)continue;let y=Math.abs(g.x)>qe,m=g.z>oi;(y||m)&&(g.win=m,n.splice(d,1),p.push(g))}return p}})}function ph(n,t){let e=t.slice();e.splice(0,8).forEach((s,r)=>n.add(s,-qe+ai+.08+r%5*1.12+(r>4?.5:0),Rn+ai+(r>4?.9:.05),!0)),e.forEach((s,r)=>{let o=Math.floor(r/5),a=o%2;n.add(s,-qe+ai+.1+r%5*1.05+(a?.42:0)+(Math.random()-.5)*.08,oi-.28-o*.86+(Math.random()-.5)*.1,!1)});for(let s=0;s<420;s++)n.step(1/60).forEach(r=>{r.toy||n.add(r.k,(Math.random()-.5)*3,Ia(0)+1.2,!1)})}function Ef(n){let t=an("\u63A8\u5E63\u6A5F");if(!t)return;let{hud:e,say:i}=t,s=null,r=null,o,a,l,c,f=0,h=[],p=[],d=[],g=!1,y=0,m=0,u=0,w=!1,_=0,x=0,I=[],E=0,L=!1,A=0,v=0,b=0,R=9,O=[],D=0,F=[],Z=[],k=[],st=0,J=!1,H=new Map,P=S=>n.hosts.find(M=>M.no===S).name,U=()=>{e.innerHTML=`<div class="cnt sm"><span><b>${f}</b><small>\u624B\u4E0A</small></span><span><b>${h.length}<i>\uFF0F${n.hosts.length-1}</i></b><small>\u63A8\u4E0B</small></span><span class="lk5"><i>${[...Array(Pa)].map((S,M)=>`<u class="${M<x?"on":""}"></u>`).join("")}</i><small>\u96C6\u6EFF\u62BD\u9A5A\u559C</small></span></div>`,e.append(on())},Y=()=>{s=xn(t,n,{R:ai,T:hs,floor:-2.2,light:[0,17,3.4],cone:.4,seg:56});let{sc:S,gold:M}=s,N=new ne({color:"#1c4d3d",roughness:.9}),X=new ne({color:"#0e3126",roughness:.8,metalness:.1}),it=(_t,ut,vt,Tt,Mt,Rt,Bt)=>{let Zt=new zt(new te(_t,ut,vt),Bt);return Zt.position.set(Tt,Mt,Rt),Zt.castShadow=Zt.receiveShadow=!0,S.add(Zt),Zt};it(qe*2,.5,oi-Rn+1,0,-.25,(oi+Rn-1)/2,N),it(qe*2+.5,1.7,.3,0,-1.35,oi-.25,X),it(qe*2,.07,.08,0,-.03,oi+.01,M);for(let _t of[-1,1])it(.22,1.25,yi-Rn+.6,_t*(qe+.11),.3,(yi+Rn-.6)/2,X),it(.26,.07,yi-Rn+.6,_t*(qe+.11),.95,(yi+Rn-.6)/2,M),it(.06,.05,oi-yi,_t*(qe-.03),-.01,(oi+yi)/2,M);O=[-1,1].map(_t=>{let ut=it(.12,.42,oi-yi-.1,_t*(qe+.06),-.4,(oi+yi)/2,M);return ut.visible=!1,ut}),it(qe*2+.44,2.2,.3,0,.75,Rn-.15,X),it(qe*2+.5,.08,.36,0,1.87,Rn-.15,M),o=it(qe*2-.02,Ni-.02,3,0,Ni/2-.01,-2.6,new ne({color:"#2a6552",roughness:.75,metalness:.1}));let lt=new zt(new te(qe*2-.02,.06,.05),M);lt.position.set(0,Ni/2-.03,1.49),o.add(lt),s.fit=(_t,ut)=>{let vt=new G(0,.86,.72).normalize(),Tt=Math.tan(_t.fov*Math.PI/360);_t.position.set(0,-.1,.1).addScaledVector(vt,Math.max((qe+.45)/(Tt*ut)+1.3,ut<1?0:4.9/Tt*.86)),_t.lookAt(0,-.1,ut<1?-.35:.1)},s.each=_t=>{if(!(!r||J)){if(k.length&&!A&&(st-=_t)<0){j(k.shift());return}for(m+=_t;m>=1/60;)m-=1/60,dt(1/60);if(_-=_t,v-=_t,D+=((r.wall>0?1:0)-D)*(1-Math.exp(-9*_t)),O.forEach(ut=>{ut.visible=D>.02,ut.position.y=-.25+D*.42}),o.position.z=r.at()-1.5,g&&I.length&&!d.length&&(E-=_t)<0){E=1.6;let ut=I.shift(),vt=s.mk(ut);vt.position.set((Math.random()-.5)*3.6,2.6,Rn+ai+.2),d.push({g:vt,v:0,k:ut})}for(let ut of r.C){let vt=H.get(ut),Tt=ut.up?Ni:0;if(!ut.up){let Mt=0;for(let Rt of r.C)Rt!==ut&&!Rt.up&&Rt.id<ut.id&&Math.hypot(Rt.x-ut.x,Rt.z-ut.z)<ut.r+Rt.r-.03&&(Mt=Math.max(Mt,1));Tt=Mt*hs}ut.y+=(Tt-ut.y)*(1-Math.exp(-13*_t)),vt.position.set(ut.x,hs/2+ut.y+.002,ut.z),vt.rotation.x*=.86,vt.rotation.z*=.86}for(let ut=d.length-1;ut>=0;ut--){let vt=d[ut];if(vt.v+=22*_t,vt.g.position.y-=vt.v*_t,vt.g.position.y<Ni+hs/2){let Tt=r.add(vt.k||c,vt.g.position.x,vt.g.position.z,!0,vt.f||1);vt.f&&(s.shake(.35),Ct("slam",1),we([20,30,50])),Tt.id=++ht,H.set(Tt,vt.g),d.splice(ut,1),Ct("clink",.5),s.puff(Tt.x,Tt.z,Ni,.4),u=0}}for(let ut=p.length-1;ut>=0;ut--){let vt=p[ut];vt.v.y-=15*_t,vt.g.position.addScaledVector(vt.v,_t),vt.g.rotateX(5*_t),vt.g.position.y<-2&&(s.sc.remove(vt.g),p.splice(ut,1),Ct("clink",vt.win?.9:.25))}for(let ut of r.toys){let vt=H.get(ut),Tt=(ut.up?Ni:0)+(ut.on?hs:0);ut.y+=(Tt-ut.y)*(1-Math.exp(-12*_t)),vt.position.set(ut.x,ut.y+.01,ut.z),ut.wx+=((ut.tz||0)*.22-ut.wx)*.12,ut.wz+=(-(ut.tx||0)*.22-ut.wz)*.12,vt.rotation.set(ut.wx,ut.ry,ut.wz)}for(let ut=Z.length-1;ut>=0;ut--){let vt=Z[ut];vt.v+=16*_t,vt.g.position.y-=vt.v*_t,vt.g.position.y<hs&&(Z.splice(ut,1),V(vt.y,vt.g),s.puff(vt.y.x,vt.y.z,hs,.7),s.shake(.15),Ct("slam",.7))}a.visible=g&&f>0&&_<=0;{let ut=L?1.9:He(c),vt=a.scale.x+(ut-a.scale.x)*.18;a.scale.set(vt,1,vt)}a.position.x+=(y-a.position.x)*(1-Math.exp(-18*_t)),a.position.y=1.75+Math.sin(performance.now()/300)*.04}}},V=(S,M)=>{S.on=!0,r.toys.push(S),H.set(S,M)},W=()=>{let S=[...r.toys,...Z.map(N=>N.y)].map(N=>N.k);if(!S.includes("7")&&Math.random()<.07)return"7";let M=cs.slice(0,6).map(N=>N[0]).filter(N=>!S.includes(N)).flatMap(N=>n.toys[N]?[N]:[N,N,N]);return M[Math.floor(Math.random()*M.length)]},Q=(S,M,N)=>{let X=W(),it=ri(X),lt={k:X,x:S,z:M,up:!1,y:hs,wx:0,wz:0,ry:(Math.random()-.5)*.9};it.scale.setScalar(X==="7"?.5:.46),it.rotation.y=lt.ry,s.sc.add(it),N?(it.position.set(S,3.6,M),Z.push({g:it,y:lt,v:0})):V(lt,it)},nt=(S,M="tip",N="")=>{v<=0&&i(S,M,N)};function j(S){J=!0,w=!1,i("");let M=Object.keys(n.toys).length-k.length,N=cs.length,X=document.createElement("div");X.className="nt",X.setAttribute("role","status"),X.innerHTML=`<i class="ry"></i><p class="n1">\u7372\u5F97\u65B0\u516C\u4ED4\uFF01</p><div class="n2"><img src="${n.toyImg(S)}" alt=""></div><b class="n3">${po(S)}</b><p class="n4">${cs.find(ut=>ut[0]===S)[2]}</p><p class="n5"><span>\u5DF2\u6536\u9032\u6536\u96C6\u518A</span><b>${M}\uFF0F${N}</b></p>${M>=N?'<p class="n6">\u4E03\u96BB\u5091\u7279\u5168\u90E8\u5230\u9F4A\uFF01</p>':""}<small>\u9EDE\u4E00\u4E0B\u7E7C\u7E8C</small>`,t.D.append(X),Ct("win",.8),we([30,40,60,40,90]),n.burst();let it=performance.now(),lt=0,_t=()=>{!J||X.classList.contains("out")||(clearTimeout(lt),X.classList.add("out"),Ct("clink",.6),setTimeout(()=>{X.remove(),J=!1,st=.3,u=0,_=.3},480))};lt=setTimeout(_t,4200),t.gone.push(()=>clearTimeout(lt)),X.onclick=()=>performance.now()-it>700&&_t()}async function ot(){A++,v=9;let S=fh.filter(lt=>!(lt[0]==="wall"&&r.wall>0||lt[0]==="toy"&&(!n.dolls||r.toys.length>2))),M=S[Math.floor(Math.random()*S.length)],N=r,X=()=>t.alive&&g&&r===N;for(let lt=0;lt<9&&X();lt++)i(fh[lt%fh.length][1],"roll"),Ct("up",.35,lt),await le(70+lt*12);if(!X()){A--,v=0;return}i(M[1],"good mid2",M[2]),Ct("win",.55),we([20,30,40]);let it=M[0];it==="quake"&&(r.quake=1.3,s.shake(.5),setTimeout(()=>X()&&s.shake(.45),380),setTimeout(()=>X()&&s.shake(.35),760),Ct("slam",1)),it==="giant"&&(L=!0),it==="rush"&&(r.rush=7),it==="more"&&(f+=3),it==="wall"&&(r.wall=12),it==="toy"&&Q((Math.random()-.5)*2.6,.2+Math.random()*.8,!0),it==="giant"&&f<1&&(f=1),u=0,U(),await le(1500),X()&&(v=0,i("")),A--,u=0}let ht=0,dt=S=>{let M=r.step(S);u+=S,R+=S;let N=0;for(let X of M){u=0;let it=H.get(X);if(H.delete(X),X.toy){if(p.push({g:it,win:X.win,v:new G(X.win?0:Math.sign(X.x)*1.1,1.6,X.win?1.7:0)}),!g)continue;if(X.win){F.push(X.k);let lt=!n.toys[X.k];if(n.gotToy(X.k),lt){k.push(X.k),st=.55,U();continue}v=1.8,i(`\u63A8\u4E0B ${po(X.k)}\uFF01`,"good mid2","\u53C8\u4E00\u96BB\uFF0C\u6536\u9032\u6536\u96C6\u518A\u4E86"),Ct("win",.7),we([30,40,60]),n.burst()}else nt(`${po(X.k)}\u6389\u5230\u65C1\u908A\u4E86`);continue}p.push({g:it,win:X.win,v:new G(X.win?0:Math.sign(X.x)*1.1,.4,X.win?1.5:0)}),g&&(X.win?X.k===c?(f++,nt("\u81EA\u5DF1\u7684\u786C\u5E63\u56DE\u4F86\u4E86")):(h.push(X.k),N++,b=R<1.5?b+1:1,R=0,Ct("up",.9,h.length%12),we(18),b===3&&(x+=2),x++,b>2?(nt(`\u4E00\u53E3\u6C23 ${b} \u679A\uFF01`,"good mid2",b===3?"\u9A5A\u559C\u591A\u96C6 2 \u683C":""),s.shake(.12)):nt(`\u63A8\u4E0B ${ue(P(X.k))}`)):X.k===c?nt("\u81EA\u5DF1\u7684\u786C\u5E63\u6EFE\u5230\u65C1\u908A\u4E86"):(I.push(X.k),E=Math.max(E,1.2),nt(`${ue(P(X.k))}\u6EFE\u5230\u65C1\u908A\uFF0C\u7B49\u4E00\u4E0B\u6703\u518D\u6389\u56DE\u4F86`)),U())}g&&!A&&!k.length&&x>=Pa&&h.length<n.hosts.length-1&&(x-=Pa,U(),ot()),g&&!A&&!k.length&&!d.length&&(h.length>=n.hosts.length-1||f===0&&u>3.8)&&K()},yt=new xi,et=new On(new G(0,0,1),2.35),ft=new St,B=new G,T=qe-ai*1.3-.05,C=S=>{let M=t.cv.getBoundingClientRect();ft.set((S.clientX-M.left)/M.width*2-1,-((S.clientY-M.top)/M.height*2-1));let N=Math.tan(s.cam.fov*Math.PI/360)*s.cam.aspect*s.cam.position.distanceTo(new G(0,1,Rn+.9));y=Math.max(-T,Math.min(T,ft.x*N))},$=()=>{if(!g||J||f<1||_>0)return;f--,_=.42;let S=L?1.9:0,M=s.mk(c),N=S||He(c);L=!1,M.scale.set(N,S?1.5:1,N);let X=Math.max(-qe+ai*N,Math.min(qe-ai*N,y));M.position.set(X,1.75,Rn+ai*N+.12),d.push({g:M,v:0,f:S}),U(),f===0?nt("\u6700\u5F8C\u4E00\u679A"):f===uh-1&&v<=0&&i("")},tt=()=>{let S=t.cv;S.onpointerdown=M=>{if(!M.button){w=!0;try{S.setPointerCapture(M.pointerId)}catch{}C(M)}},S.onpointermove=M=>{(w||M.pointerType==="mouse")&&C(M)},S.onpointerup=M=>{w&&(w=!1,C(M),$())},S.onpointercancel=()=>{w=!1},t.D.onkeydown=M=>{M.key==="ArrowLeft"?y=Math.max(-T,y-.3):M.key==="ArrowRight"?y=Math.min(T,y+.3):M.key===" "&&!M.target.closest("button")&&!M.repeat&&(M.preventDefault(),$())}};async function K(){if(g=!1,await le(900),!t.alive)return;if(f>0&&h.length<n.hosts.length-1){g=!0;return}let S=+Ge(Tf)||0,M=h.length,N=M===n.hosts.length-1;M>S&&Ge(Tf,M),i(""),M&&(Ct("win",.7),M>=S&&n.burst()),t.card(`<h2>${N?"\u5168\u90E8\u63A8\u4E0B\u4F86\u4E86\uFF01":M?`\u63A8\u4E0B ${M} \u679A`:"\u4E00\u679A\u90FD\u6C92\u6389\u4E0B\u4F86"}</h2><p>${M>S&&S?`\u6253\u7834\u81EA\u5DF1\u7684\u7D00\u9304\uFF0C\u4E4B\u524D\u662F ${S} \u679A`:M>S?"\u7B2C\u4E00\u7B46\u7D00\u9304":`\u81EA\u5DF1\u7684\u6700\u9AD8\u7D00\u9304\u662F ${S} \u679A`}</p>${F.length?`<div class="tys">${F.map(X=>`<span><img src="${n.toyImg(X)}" alt="">${po(X)}</span>`).join("")}</div>`:""}${M?`<div class="loot">${h.map(X=>n.mini(X)).join("")}</div>`:""}${n.score("push",M)}<button type="button" class="gv">\u518D\u73A9\u4E00\u6B21</button>`),Nt(".gv",t.set).onclick=()=>{t.card(""),q()}}function q(){for(let S of H.values())s.sc.remove(S);for(let S of[...p,...d])s.sc.remove(S.g);H.clear(),p=[],d=[],h=[],x=0,I=[],L=!1,v=0,b=0,D=0;for(let S of Z)s.sc.remove(S.g);Z=[],F=[],k=[],f=uh,u=0,r=dh(),ph(r,je(n.hosts.map(S=>S.no).filter(S=>S!==l)));for(let S of r.C){S.id=++ht,S.y=S.up?Ni:0;let M=s.mk(S.k);M.children[1].rotation.z=(Math.random()-.5)*.6,H.set(S,M),s.load(S.k).catch(()=>{})}n.dolls&&(Q(-1.15+(Math.random()-.5)*.8,.75+Math.random()*.7),Q(1.15+(Math.random()-.5)*.8,.1+Math.random()*.8)),g=!0,y=0,tt(),U(),i("\u5DE6\u53F3\u62D6\u66F3\u9078\u4F4D\u7F6E\uFF0C\u653E\u958B\u5C31\u6295\u4E0B\u53BB","tip",`\u6BCF\u63A8\u4E0B ${Pa} \u679A\uFF0C\u62BD\u4E00\u6B21\u9A5A\u559C`)}wn(t,n,{title:"\u63A8\u5E63\u6A5F",text:`\u6295\u81EA\u5DF1\u7684\u786C\u5E63\uFF0C\u628A\u5176\u4ED6\u4E3B\u6301\u4EBA\u7684${n.dolls?"\u786C\u5E63\u548C\u5091\u7279\u516C\u4ED4":""}\u63A8\u4E0B\u4F86\u3002\u4E00\u6B21\u6709 ${uh} \u679A\uFF0C\u81EA\u5DF1\u7684\u6389\u4E0B\u4F86\u6703\u56DE\u5230\u624B\u4E0A\u3002`,perk:"\u63A8\u5F97\u66F4\u591A",async go(S){return l=S,c=ln(n,l),s||Y(),await Promise.all([s.load(c),s.load("b"),...n.hosts.slice(0,8).map(M=>s.load(M.no))]),a||(a=s.mk(c)),a.wear(c),a.position.set(0,1.75,Rn+ai+.12),a.rotation.x=.35,q}})}var Fx=1,La=.17,Da={yes:["\u8056\u7B4A","\u53EF\u4EE5","\u4E00\u6B63\u4E00\u53CD"],maybe:["\u7B11\u7B4A","\u518D\u554F\u4E00\u6B21\uFF0C\u554F\u984C\u8AAA\u6E05\u695A\u4E00\u9EDE","\u5169\u679A\u90FD\u662F\u6B63\u9762"],no:["\u9670\u7B4A","\u4E0D\u884C","\u5169\u679A\u90FD\u662F\u53CD\u9762"]},mh=(n,t)=>n!==t?"yes":n?"maybe":"no";function Af(n){let t=an("\u64F2\u7B4A\u554F\u4E8B");if(!t)return;let{hud:e,say:i}=t,s=null,r=[],o="",a=0,l=!0,c="",f=()=>{s=xn(t,n,{R:Fx,T:La}),ls(s.sc,s.gold,3.95),r=[s.mk(),s.mk()],s.fit=(u,w)=>{let _=Math.tan(u.fov*Math.PI/360),x=w<.85?new G(0,.86,.5):new G(0,.74,.67);u.position.set(0,.2,.1).addScaledVector(x.normalize(),Math.max(4.35/(_*w),5.4/_)+.8),u.lookAt(0,.2,.1)},s.each=(u,w)=>{l&&r.forEach((_,x)=>{let I=x?1:-1;_.position.set(I*(r[0].scale.x+.08),1.9+Math.sin(w*1.8+x)*.07,1.5),_.quaternion.setFromAxisAngle(h,.55),_.rotateZ(-I*.16)})}},h=new G(1,0,0),p=new G(0,1,0),d=()=>{e.innerHTML=`<div class="ask"><small>\u60F3\u554F\u7684\u4E8B</small><b>${ue(o)}</b></div>`,e.append(on())};async function g(){let u=[Math.random()<.5,Math.random()<.5],w=Math.random()*.7-.35,_=[{x:-1.6+(Math.random()-.5)*.7,z:-.3+w+(Math.random()-.5)},{x:1.6+(Math.random()-.5)*.7,z:-.3-w+(Math.random()-.5)}],x=r.map(b=>[b.position.clone(),b.quaternion.clone()]);l=!1,i("");let I=r.map((b,R)=>{let O=Math.random()*Math.PI*2,D=new G(Math.cos(O)*.5+.8,0,Math.sin(O)*.6).normalize(),F=new fn().setFromAxisAngle(D,u[R]?0:Math.PI).multiply(new fn().setFromAxisAngle(p,(Math.random()-.5)*1.4));return{ax:D,end:F,t1:.78+Math.random()*.16,turn:be?0:(3+Math.floor(Math.random()*2))*Math.PI*2,h:4.4+Math.random()*.8,hit:0}}),E=2.1,L=new fn;if(await s.anim(be?700:E*1e3,(b,R)=>{be&&(R=b*E),r.forEach((O,D)=>{let F=I[D],Z=x[D],k=_[D],st,J=F.t1,H=Math.min(1,R/J);if(R<J)st=Z[0].y+(La/2-Z[0].y)*H+F.h*4*H*(1-H)*.62,O.quaternion.copy(Z[1]).slerp(F.end,H),L.setFromAxisAngle(F.ax,-F.turn*(1-H)),O.quaternion.premultiply(L);else{let U=R-J,Y=[.34,.2,.12],V=0,W=0;for(;W<3&&U>V+Y[W];)V+=Y[W++];let Q=W<3?(U-V)/Y[W]:1,nt=[.75,.24,.07][W]||0;st=La/2+nt*4*Q*(1-Q);let j=(W<3?[.42,.22,.1][W]:0)*Math.sin(Q*Math.PI)+0;L.setFromAxisAngle(F.ax,j*(D?1:-1)),O.quaternion.copy(F.end).premultiply(L),F.hit<=W&&W<3&&(F.hit=W+1,Ct(W?"clink":"slam",W?.5/W:.55),Ct("clink",.5/(W+1)),W||(s.puff(k.x,k.z,0,.8),s.shake(.12),we(20)))}let P=R<J?H*.86:.86+.14*Math.min(1,(R-J)/.6);O.position.set(Z[0].x+(k.x-Z[0].x)*P,st,Z[0].z+(k.z-Z[0].z)*P)})}),!t.alive)return;r.forEach((b,R)=>{b.position.set(_[R].x,La/2,_[R].z),b.quaternion.copy(I[R].end)});let A=mh(...u);if(a=A==="yes"?a+1:0,await le(250),!t.alive)return;let v=a>0&&a%3===0;i(Da[A][0],A==="yes"?"good ans":"ans",Da[A][1]),A==="yes"?(Ct("win",.6),v&&n.burst()):Ct("up",.5,0),await le(be?300:1300),t.alive&&(t.set.hidden=!1,t.set.innerHTML=`<div class="bx2 low"><p>${v?`<b>\u9023\u7E8C ${a} \u6B21\u8056\u7B4A\uFF0C\u7B54\u6848\u5F88\u80AF\u5B9A</b>`:`${Da[A][2]}\uFF0C\u662F${Da[A][0]}${a>1?`\uFF0C\u5DF2\u7D93\u9023\u7E8C ${a} \u6B21`:""}`}</p>${a>1?n.score("poe",a):""}<button type="button" class="gv">\u518D\u64F2\u4E00\u6B21</button><button type="button" class="nx2">\u63DB\u4E00\u500B\u554F\u984C</button></div>`,Nt(".gv",t.set).onclick=()=>{t.card(""),y()},Nt(".nx2",t.set).onclick=()=>{t.card(""),m()})}let y=()=>{l=!0,d(),i("\u5FC3\u88E1\u60F3\u8457\u554F\u984C\uFF0C\u9EDE\u4E00\u4E0B\u756B\u9762","tip");let u=w=>{w.type==="keydown"&&(w.key!=="Enter"&&w.key!==" "||w.repeat||w.target.closest("button"))||(w.type==="keydown"&&w.preventDefault(),t.cv.onpointerdown=null,t.D.onkeydown=null,g())};t.cv.onpointerdown=u,setTimeout(()=>{t.cv.onpointerdown===u&&(t.D.onkeydown=u)},300)},m=()=>{a=0,l=!0,wn(t,n,{title:"\u64F2\u7B4A\u554F\u4E8B",text:"\u5148\u8F38\u5165\u60F3\u554F\u7684\u4E8B\uFF0C\u518D\u7528\u5169\u679A\u786C\u5E63\u64F2\u7B4A\u3002\u554F\u984C\u53EA\u6709\u81EA\u5DF1\u770B\u5F97\u5230\uFF0C\u4E0D\u6703\u5B58\u4E0B\u4F86\u3002",extra:'<div class="who"><input type="text" maxlength="40" placeholder="\u4F8B\u5982\uFF1A\u4ECA\u5929\u6703\u4E0D\u6703\u9047\u5230\u96F7\u968A\u53CB" aria-label="\u60F3\u554F\u7684\u4E8B" autocomplete="off"></div>',perk:"\u64F2\u8D77\u4F86\u66F4\u6709\u4EFD\u91CF",label:"\u958B\u59CB\u64F2\u7B4A",first(u){return o=Nt("input",t.set).value.trim(),o||(u.textContent="\u8ACB\u5148\u8F38\u5165\u60F3\u554F\u7684\u4E8B\u3002"),!!o},async go(u){return c=ln(n,u),s||f(),await Promise.all([s.load(c),s.load("b")]),r.forEach(w=>w.wear(c)),y}}),Nt("input",t.set).onkeydown=u=>{u.key==="Enter"&&!u.isComposing&&(u.preventDefault(),Nt(".gv",t.set).click())}};m()}var Us=.62,Ox=.15,en=3.85,gh=3,Ua=[Math.PI*.25,Math.PI*.75,-Math.PI/2],xh=.25,Ds=n=>-.95*(1-Math.min(1,(n/en)**2)),kx=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function vh(n){let t=kx(n),e=[],i=[],s=0,r={A:e,ev:i,add(o,a,l,c=1){let f=Us*c*He(o),h=2.35,p={k:o,r:f,m:f*f/(Us*Us),s:c,x:Math.cos(l)*h,z:Math.sin(l)*h,w:.42+.7*a,rail:.6,dash:3,live:!0},d=1.8+2.2*a;return p.vx=-Math.sin(l)*d+(t()-.5),p.vz=Math.cos(l)*d+(t()-.5),e.push(p),p},live:()=>e.filter(o=>o.live),dash(o){if(!o.live||o.dash<1||o.hold>0)return!1;let a=r.live().filter(h=>h!==o).sort((h,p)=>Math.hypot(h.x-o.x,h.z-o.z)-Math.hypot(p.x-o.x,p.z-o.z))[0];if(!a)return!1;let l=a.x+a.vx*.18-o.x,c=a.z+a.vz*.18-o.z,f=Math.hypot(l,c)||1;return o.vx=o.vx*.3+l/f*8.2,o.vz=o.vz*.3+c/f*8.2,o.w-=.025,o.dash--,o.hold=.5,o.rush=.55,i.push(["dash",o]),!0},step(o){s+=o;let a=r.live();for(let l of a){let c=Math.hypot(l.x,l.z)||.01,f=-l.z/c,h=l.x/c;l.hold=(l.hold||0)-o,l.rush=(l.rush||0)-o,l.rail-=o,l.vx+=(-l.x*7+f*1.5*l.w+(t()-.5)*16*l.w)*o,l.vz+=(-l.z*7+h*1.5*l.w+(t()-.5)*16*l.w)*o;let p=Math.exp(-(.22+.5*(1-Math.min(1,l.w)))*o);if(l.vx*=p,l.vz*=p,l.x+=l.vx*o,l.z+=l.vz*o,l.w-=o*(.03+.0045*Math.hypot(l.vx,l.vz)*.5),l.rail<0&&l.w>.5&&c>2.55&&c<3.05){l.rail=2.6;let g=l.vx*f+l.vz*h>=0?1:-1;l.vx+=f*g*3.6,l.vz+=h*g*3.6,i.push(["rail",l])}let d=Math.hypot(l.x,l.z);if(d+l.r*.85>en){let g=l.x/d,y=l.z/d,m=l.vx*g+l.vz*y;if(m>0){let u=Math.atan2(l.z,l.x);if(m>5.6&&Ua.some(w=>Math.abs(Math.atan2(Math.sin(u-w),Math.cos(u-w)))<xh)){l.live=!1,l.out=!0,i.push(["out",l]);continue}l.vx-=1.6*m*g,l.vz-=1.6*m*y,l.w-=.006*m,m>1.5&&i.push(["wall",l,m])}l.x=g*(en-l.r*.85),l.z=y*(en-l.r*.85)}l.w<.13&&(l.live=!1,l.w=0,i.push(["stop",l]))}for(let l=0;l<a.length;l++)for(let c=l+1;c<a.length;c++){let f=a[l],h=a[c];if(!f.live||!h.live)continue;let p=h.x-f.x,d=h.z-f.z,g=Math.hypot(p,d)||.01,y=f.r+h.r;if(g>=y)continue;let m=p/g,u=d/g,w=(y-g)/2;f.x-=m*w,f.z-=u*w,h.x+=m*w,h.z+=u*w;let _=(f.vx-h.vx)*m+(f.vz-h.vz)*u;if(_<=0)continue;let x=(1.8*_+1.3*(f.w+h.w))/(1/f.m+1/h.m),I=f.rush>0?1.35:1,E=h.rush>0?1.35:1;f.vx-=m*x/f.m*E,f.vz-=u*x/f.m*E,h.vx+=m*x/h.m*I,h.vz+=u*x/h.m*I;let L=.008+.0085*_;f.w-=L*h.m/f.m*(f.rush>0?.45:1)*E,h.w-=L*f.m/h.m*(h.rush>0?.45:1)*I,i.push(["hit",(f.x+h.x)/2,(f.z+h.z)/2,_])}}};return r}function Cf(n){let t=an("\u6230\u9B25\u786C\u5E63");if(!t)return;let{hud:e,say:i,D:s}=t,r=H=>n.hosts.find(P=>P.no===H).name,o={easy:["\u7C21\u55AE",.45,.25],mid:["\u666E\u901A",.68,.55],hard:["\u56F0\u96E3",.92,1]},a=null,l=null,c,f,h="",p=Ge("mg-spin-mode")||"duel",d="mid",g=null,y=[],m=0,u=null,w=null,_=null,x=document.createElement("button");x.type="button",x.className="dsh",x.hidden=!0,s.append(x);let I={duel:"\u4E00\u5C0D\u4E00",ten:"\u5341\u4EBA\u4E82\u9B25",all:`${n.hosts.length} \u4EBA\u4E82\u9B25`};I[p]||(p="duel");let E=()=>{a=xn(t,n,{R:Us,T:Ox,floor:-1.7,light:[0,18,2.5],cone:.42,seg:64});let{sc:H,gold:P}=a;H.background.set("#07130f");let U=new Ve({color:"#174a3a",roughness:.38,metalness:.15,clearcoat:.6,side:ze}),Y=new Ve({color:"#0c241c",roughness:.45,clearcoat:.4,flatShading:!0,side:ze}),V=(N,X,it=0,lt=0,_t=0,ut=H)=>{let vt=new zt(N,X);return vt.position.set(it,lt,_t),vt.castShadow=vt.receiveShadow=!0,ut.add(vt),vt},W=[];for(let N=0;N<=36;N++){let X=en*N/36;W.push(new St(X,Ds(X)))}W.push(new St(en+.06,.22),new St(en+.2,.26)),V(new Cn(W,96),U).castShadow=!1;for(let[N,X,it]of[[2.8,.045,.02],[.95,.022,.01],[en+.13,.075,.27]]){let lt=V(new Me(N,X,12,120),P,0,(N<en?Ds(N):0)+it);lt.rotation.x=Math.PI/2}for(let N=0;N<48;N++){let X=N*Math.PI/24,it=V(new te(.05,.03,.17),P,Math.cos(X)*2.8,Ds(2.8)+.025,Math.sin(X)*2.8);it.rotation.y=-X+Math.PI/2,it.castShadow=!1}let Q=V(new Cn([new St(en+.42,.3),new St(en+.42,.62),new St(en+.75,.62),new St(en+1.05,-.62)],8),Y,0,-1.06);Q.rotation.y=Math.PI/8,V(new Me(en+.72,.07,10,8),P,0,-.42).rotation.set(Math.PI/2,0,Math.PI/8);let j=new ne({color:"#020806",roughness:1});for(let N of Ua){let X=new Qt;X.position.set(Math.cos(N)*(en+.12),.12,Math.sin(N)*(en+.12)),X.rotation.y=-N+Math.PI/2,H.add(X),V(new te(1.75,.5,.62),j,0,.05,.12,X);for(let it of[-.95,.95])V(new $t(.1,.12,.72,16),P,it,.1,.05,X);V(new te(1.9,.05,.08),P,0,-.21,-.2,X)}let ot=new Ve({color:"#dff3e8",transparent:!0,opacity:.13,roughness:.05,side:ze,depthWrite:!1});Ua.forEach((N,X)=>{let it=[...Ua].sort((vt,Tt)=>vt-Tt),lt=it.indexOf(N),_t=(it[(lt+1)%3]-N+Math.PI*2)%(Math.PI*2)-xh*2-.08,ut=V(new $t(en+.2,en+.2,.85,48,1,!0,Math.PI/2-N-xh-.04-_t,_t),ot,0,.66);ut.castShadow=ut.receiveShadow=!1}),l=new Qt,H.add(l);let ht=new Ve({color:"#1f6a52",roughness:.35,clearcoat:.7}),dt=new Ve({color:"#0b1f19",roughness:.7});V(new $t(.82,.72,.36,40),ht,0,.42,0,l);let yt=V(new Me(.8,.055,12,60),P,0,.6,0,l);yt.rotation.x=Math.PI/2,l.dial=V(new $t(.56,.62,.17,12),P,0,.68,0,l);for(let N=0;N<6;N++){let X=N*Math.PI/3;V(new te(.1,.08,.34),dt,Math.cos(X)*.3,.78,Math.sin(X)*.3,l.dial).position.set(Math.cos(X)*.32,.1,Math.sin(X)*.32)}V(new te(.62,.34,1.1),ht,0,.42,.95,l);let et=V(new $t(.26,.3,1.5,28),dt,0,-.1,1.62,l);et.rotation.x=-.5;for(let N=0;N<4;N++){let X=V(new Me(.29,.03,8,30),P,0,.32-N*.27,1.4+N*.148,l);X.rotation.x=Math.PI/2-.5}let ft=V(new te(.13,.34,.16),P,0,.12,1.14,l);ft.rotation.x=.3,V(new $t(.3,.24,.32,24),dt,0,.1,0,l);for(let N=0;N<3;N++){let X=N*Math.PI*2/3,it=V(new te(.09,.3,.16),P,Math.cos(X)*.26,-.02,Math.sin(X)*.26,l);it.rotation.y=-X}l.port=V(new $t(.13,.16,.2,20),P,.86,.42,.25,l),l.port.rotation.z=Math.PI/2,l.cord=V(new $t(.022,.022,1,8),new ne({color:"#fff2cf",roughness:.8}),0,0,0,l),l.pull=new Qt,l.add(l.pull);let B=V(new Me(.25,.065,14,36),P,0,0,0,l.pull);B.rotation.x=Math.PI/2,V(new $t(.07,.07,.5,14),ht,-0,0,-0,l.pull).rotation.z=Math.PI/2;let T=160,C=new Float32Array(T*3).fill(-99),$=new Be;$.setAttribute("position",new Qe(C,3));let tt=new gi($,new ii({color:"#ffd98a",size:.1,transparent:!0,blending:Bn,depthWrite:!1}));tt.frustumCulled=!1,H.add(tt),w={pp:C,pg:$,q:Array.from({length:T},()=>null),i:0,go(N,X,it,lt){if(!be)for(let _t=0;_t<lt;_t++){let ut=Math.random()*6.28,vt=1.5+Math.random()*4;this.q[this.i]=[Math.cos(ut)*vt,1.5+Math.random()*3.5,Math.sin(ut)*vt,.45+Math.random()*.3],C[this.i*3]=N,C[this.i*3+1]=X,C[this.i*3+2]=it,this.i=(this.i+1)%T}},tick(N){this.q.forEach((X,it)=>{if(X){if(X[3]-=N,X[3]<0){this.q[it]=null,C[it*3+1]=-99;return}X[1]-=11*N,C[it*3]+=X[0]*N,C[it*3+1]+=X[1]*N,C[it*3+2]+=X[2]*N}}),$.attributes.position.needsUpdate=!0}};let K=new G,q=new G,S=new G,M=new G;a.each=(N,X)=>{let it=a.cam.aspect,lt=Math.tan(a.cam.fov*Math.PI/360),_t=Math.max((en+.75)/(lt*it),(en+.9)*1.02/lt);K.set(0,.84,.55).normalize().multiplyScalar(_t+.6),q.set(0,-.35,.1),S.set(it<1?-1.1:-1.6,it<1?4.6:4.3,it<1?11.6:9.4),M.set(.35,1.25,1.5);let ut=m;a.cam.position.lerpVectors(K,S,ut),a.cam.lookAt(q.lerp(M,ut)),w.tick(N),u&&u(N,X);for(let vt of y)A(vt,N,X)}},L=(H,P)=>{let U=new Qt,Y=a.mk(H);a.sc.remove(Y),Y.scale.multiplyScalar(P),Y.scale.y=P,Y.position.y=.36*P,U.add(Y);let V=P*He(H),W=new zt(new ns(.2*P,.3*P,20),a.gold);W.rotation.x=Math.PI,W.position.y=.15*P,U.add(W);for(let Q=0;Q<3;Q++){let nt=Q*Math.PI*2/3,j=new zt(new te(.34*V,.09*P,.13*V),a.gold);j.position.set(Math.cos(nt)*Us*.98*V,.36*P,Math.sin(nt)*Us*.98*V),j.rotation.y=-nt+.7,j.castShadow=!0,U.add(j)}return a.sc.add(U),U},A=(H,P,U)=>{let Y=H.g;if(!Y)return;if(H.out){H.f=(H.f||0)+P,H.vy=(H.vy??5)-13*P,Y.position.x+=H.vx*.8*P,Y.position.z+=H.vz*.8*P,Y.position.y+=H.vy*P,Y.rotation.x+=7*P,Y.rotation.z+=5*P,Y.position.y<-3&&(Y.visible=!1);return}let V=Math.hypot(H.x,H.z)||.01,W=Ds(V),Q=1.9*V/(en*en);H.a=(H.a||0)+(H.live?Math.min(24,8+H.w*17):0)*P,H.down=(H.down||0)+((H.live?0:1)-(H.down||0))*(1-Math.exp(-5*P));let nt=H.live?Math.max(0,.55-H.w)*.62:0,j=U*(6+H.w*8)+H.x;Y.position.set(H.x,W+.03-H.down*.2*H.s,H.z),Y.rotation.order="ZXY",Y.rotation.set(H.z/V*Q*-(.55+H.down*.45)+Math.cos(j)*nt,-H.a,H.x/V*Q*(.55+H.down*.45)+Math.sin(j)*nt)},v=(H,P,U)=>{let Y=new G(.95,.42,.25),V=new G(H,P,U),W=V.clone().sub(Y),Q=Math.max(.05,W.length());l.cord.scale.set(1,Q,1),l.cord.position.copy(Y).addScaledVector(W,.5),l.cord.quaternion.setFromUnitVectors(new G(0,1,0),W.normalize()),l.pull.position.copy(V)},b=()=>new Promise(async H=>{l.visible=!0,l.position.set(0,1.9,2.2),l.rotation.set(.1,-.5,0);let P=L(f,1);l.held=P,a.sc.remove(P),l.add(P),P.position.set(0,-.86,0);let U=0,Y=0,V=null,W=0,Q=0,nt=0,j=0,ot=!1,ht=[.75,.66],dt=0,yt=t.cv,et=Math.min(innerWidth,innerHeight)*.42;t.gone.push(()=>{ot=!0,H(null)}),u=B=>{U+=(Y-U)*(1-Math.exp(-30*B));let T=.25+U*2.7;v(.95+ht[0]*T,.42-U*.25,.25+ht[1]*T),dt+=(Y-U)*9+U*0,l.dial.rotation.y=-U*9,P.rotation.y=U*9,l.position.x=Math.sin(performance.now()/400)*.03+U*.12};let ft=()=>{if(ot)return;ot=!0;let B=performance.now(),T=B-nt,C=Math.max(.15,Math.min(1,1.18-T/420)),$=j?B-j:-1,tt=!j,K=tt?C*.5:Math.max(.12,C*($<450?1:$<1100?.88:.72));yt.onpointerdown=yt.onpointermove=yt.onpointerup=yt.onpointercancel=null,s.onkeydown=null,Y=1,Ct("slam",.7),Ct("up",.6,10),we([15,20,40]),i(tt?"\u592A\u65E9\u4E86\uFF01":K>.85?"\u5B8C\u7F8E\u767C\u5C04\uFF01":K>.55?"\u767C\u5C04\uFF01":"\u529B\u9053\u4E0D\u592A\u5920",K>.85?"good":"",`\u529B\u9053 ${Math.round(K*100)}`);let q=0,S=P.getWorldPosition(new G);l.remove(P),P.position.copy(S),a.sc.add(P),H({p:K,g:P})};yt.onpointerdown=B=>{if(V===null){V=B.pointerId,W=B.clientX,Q=B.clientY,nt=performance.now();try{yt.setPointerCapture(V)}catch{}}},yt.onpointermove=B=>{if(B.pointerId!==V||ot)return;let T=B.clientX-W,C=B.clientY-Q,$=Math.hypot(T,C);if($>6){let K=Math.max(.35,Math.abs(T/$));ht=[Math.max(.15,T/$),Math.max(.1,C/$)]}let tt=Math.min(1,$/et);Y<.06&&tt>=.06&&(nt=performance.now()),Y=tt,tt>=.98&&ft()},yt.onpointerup=yt.onpointercancel=B=>{if(B.pointerId===V&&(V=null,!ot)){if(Y>.6)return ft();Y=0}},s.onkeydown=B=>{(B.key===" "||B.key==="Enter")&&!B.repeat&&!B.target.closest("button")&&(B.preventDefault(),nt=performance.now()-90,ft())},v(1.1,.42,.35),i("\u6293\u4F4F\u62C9\u74B0\uFF0C\u6E96\u5099","tip","\u558A\u300C\u767C\u5C04\u300D\u7684\u6642\u5019\uFF0C\u7528\u529B\u5F80\u65C1\u908A\u62C9\u958B"),await le(1700);for(let B of["\u4E09","\u4E8C","\u4E00"]){if(ot||!t.alive)return;i(B),Ct("clink",.5),await le(620)}ot||!t.alive||(j=performance.now(),i("\u767C\u5C04\uFF01","good"),Ct("win",.35))}),R=(H,P,U,Y)=>`<div class="pl ${Y}">${n.mini(U)}<span><b>${ue(r(H))}</b><i aria-label="${P} \u5206">${[...Array(gh)].map((V,W)=>`<u class="${W<P?"on":""}"></u>`).join("")}</i></span></div>`,O=[0,0],D=()=>{if(p==="duel")e.innerHTML=R(c,O[0],f,"")+R(h,O[1],h,"r");else{let H=g?g.live().length:0;e.innerHTML=`<div class="cnt"><b>${H}</b><small>\u9084\u5728\u8F49\u7684\u786C\u5E63</small></div>`}p==="duel"?e.firstChild.after(on()):e.append(on())},F=H=>{x.hidden=!H||!H.live,H&&(x.innerHTML=`<b>\u885D\u523A</b><i>${[...Array(p==="duel"?3:5)].map((P,U)=>`<u class="${U<H.dash?"on":""}"></u>`).join("")}</i>`),x.disabled=!H||H.dash<1};async function Z(){for(let et of y)a.sc.remove(et.g);l.held&&(l.remove(l.held),a.sc.remove(l.held)),y=[],g=null,D(),x.hidden=!0,m=1,t.gone.length>40&&t.gone.splice(5,t.gone.length-20);let H=await b();if(!H||!t.alive)return null;g=vh(Math.floor(Math.random()*1e9));let P=p==="duel"?[h]:je(n.hosts.map(et=>et.no).filter(et=>et!==c)).slice(0,p==="ten"?9:99),U=p==="duel"?1:p==="ten"?.82:.56,Y=g.add(f,H.p,Math.PI/2,U);if(Y.g=H.g,U!==1&&(a.sc.remove(H.g),Y.g=L(f,U)),Y.me=!0,p!=="duel"){Y.dash=5;let et=new zt(new Me(Us*U*He(f)*1.26,.03,10,48),new ne({color:"#fff1c2",emissive:"#ffd36b",emissiveIntensity:1.1}));et.rotation.x=Math.PI/2,et.position.y=.4*U,Y.g.add(et)}P.forEach((et,ft)=>{let B=Math.max(.1,Math.min(1,o[d][1]+(Math.random()-.5)*.4)),T=g.add(et,B,Math.PI/2+(ft+1)*Math.PI*2/(P.length+1),U);if(P.length>12){let C=1+ft%3*.62;T.x*=C/2.35,T.z*=C/2.35}T.g=L(et,U),T.ai=1+Math.random()*3,a.load(et).catch(()=>{})}),y=g.A;let V=y.map((et,ft)=>ft?[et.x*1.25,5.5,et.z*1.25]:[Y.g.position.x,Y.g.position.y,Y.g.position.z]),W=y.map(et=>et.g);u=null;let Q=0;for(let et of y)et.g=null;if(await new Promise(et=>{t.gone.push(et),u=ft=>{Q=Math.min(1,Q+ft/.55);let B=Q*Q;m=1-Q*Q*(3-2*Q),l.position.y=1.9+Q*4,W.forEach((T,C)=>{let $=y[C];T.position.set(V[C][0]+($.x-V[C][0])*Q,V[C][1]+(Ds(Math.hypot($.x,$.z))-V[C][1])*B,V[C][2]+($.z-V[C][2])*Q),T.rotation.y-=20*ft}),Q===1&&(u=null,et())}}),!t.alive)return null;l.visible=!1,y.forEach((et,ft)=>et.g=W[ft]),a.shake(.35),Ct("slam"),i(""),F(Y),D();let nt=()=>{g&&g.dash(Y)&&(F(Y),we(20))};x.onclick=nt,t.cv.onpointerdown=et=>{et.button||nt()},s.onkeydown=et=>{et.key===" "&&!et.repeat&&!et.target.closest("button")&&(et.preventDefault(),nt())};let j=0,ot=y.length,ht=0,dt=await new Promise(et=>{t.gone.push(()=>et(null)),u=ft=>{for(j+=ft,ht-=ft;j>=1/120;)j-=1/120,g.step(1/120);for(let T of g.live())T.ai&&(T.ai-=ft,T.ai<0&&(T.ai=3+Math.random()*4,Math.random()<o[d][2]&&g.dash(T)));for(let T of g.ev.splice(0))if(T[0]==="hit"){let C=Ds(Math.hypot(T[1],T[2]))+.4;w.go(T[1],C,T[2],Math.min(16,3+Math.round(T[3]*1.6))),ht<0&&(ht=.05,Ct("clink",Math.min(.9,.2+T[3]*.09))),T[3]>5&&(a.shake(Math.min(.3,T[3]*.028)),we(12))}else if(T[0]==="rail")w.go(T[1].x,Ds(2.8)+.1,T[1].z,7),T[1].me&&Ct("up",.3,14);else if(T[0]==="wall")ht<0&&(ht=.05,Ct("clink",.16));else if(T[0]==="dash")w.go(T[1].x,-.2,T[1].z,10),Ct("up",.5,T[1].me?9:4);else{let C=T[1],$=ue(r(C.k==="jett"?c:C.k));T[0]==="out"&&(a.shake(.35),Ct("slam")),p!=="duel"&&g.live().length>1&&i(C.me?C.out?"\u81EA\u5DF1\u98DB\u51FA\u53BB\u4E86":"\u81EA\u5DF1\u505C\u4E0B\u4F86\u4E86":`${$} ${C.out?"\u98DB\u51FA\u53BB\u4E86":"\u505C\u4E0B\u4F86\u4E86"}`,"tip"),C.me&&(x.hidden=!0),D()}let B=g.live();if(B.length<=1){u=null;let T=B[0]||null;setTimeout(()=>et({last:T,by:y.filter(C=>!C.live).pop(),mc:Y,rank:0}),350)}}});if(!dt)return null;x.hidden=!0,t.cv.onpointerdown=null;let yt=0;return u=et=>{for(j+=et;j>=1/120;){j-=1/120;for(let ft of g.live())ft.w=Math.max(ft.w,.4);g.step(1/120)}g.ev.length=0},dt}async function k(){for(O=[0,0];;){let H=await Z();if(!H||!t.alive)return;if(p!=="duel"){let P=H.last&&H.last.me;return await le(700),t.alive?st(P,H.last?H.last.me?f:H.last.k:h,P?"\u6490\u5230\u6700\u5F8C\u4E86\uFF01":"\u5927\u4E82\u9B25\u7D50\u675F",H.last?`\u6700\u5F8C\u9084\u5728\u8F49\u7684\u662F ${ue(r(H.last.me?c:H.last.k))}`:"\u6700\u5F8C\u5169\u679A\u540C\u6642\u505C\u4E0B\u4F86"):void 0}if(!H.last)i("\u540C\u6642\u505C\u4E0B\u4F86\uFF0C\u518D\u4F86\u4E00\u6B21");else{let P=H.last.me?0:1,U=y.find(V=>V!==H.last),Y=U.out?2:1;O[P]=Math.min(gh,O[P]+Y),D(),i(U.out?P?"\u88AB\u649E\u51FA\u5834\u4E86":"\u649E\u51FA\u5834\u4E86\uFF01":P?"\u5148\u505C\u4E0B\u4F86\u4E86":"\u6490\u5230\u6700\u5F8C\uFF01",P?"bad":"good",`${P?"\u5C0D\u65B9":"\u81EA\u5DF1"} \u5F97 ${Y} \u5206`),Ct(P?"lose":"win",.7),P||n.burst()}if(await le(2100),!t.alive)return;if(Math.max(...O)>=gh){let P=O[0]>O[1];return st(P,P?f:h,P?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86",`${ue(r(c))} <b>${O[0]}\uFF1A${O[1]}</b> ${ue(r(h))}`)}}}let st=(H,P,U,Y)=>{i(""),H&&(n.burst(),Ct("win")),t.card(`<div class="bw">${n.mini(P)}</div><h2>${U}</h2><p>${Y}</p>${n.score("spin",H?1:0)}<button type="button" class="gv">\u518D\u4F86\u4E00\u5834</button><button type="button" class="nx2">\u63DB\u6A21\u5F0F\u6216\u5C0D\u624B</button>`,!0),Nt(".gv",t.set).onclick=()=>{t.card(""),k()},Nt(".nx2",t.set).onclick=J},J=()=>{u=null,x.hidden=!0,(!h||h===n.me)&&(h=je(n.hosts.filter(H=>H.no!==n.me))[0].no),wn(t,n,{title:"\u6230\u9B25\u786C\u5E63",text:"\u62C9\u7E69\u628A\u786C\u5E63\u767C\u5C04\u9032\u5834\uFF0C\u518D\u7528\u885D\u523A\u649E\u5C0D\u65B9\u3002\u5C0D\u65B9\u5148\u505C\u4E0B\u4F86\u5F97 1 \u5206\uFF0C\u649E\u51FA\u5834\u5F97 2 \u5206\uFF0C\u5148\u62FF 3 \u5206\u7684\u8D0F\u3002",perk:"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u649E\u98DB",label:"\u6E96\u5099\u767C\u5C04",extra:`<div class="seg" role="group" aria-label="\u6A21\u5F0F" data-q="mode">${Object.keys(I).map(H=>`<button type="button" data-v="${H}" aria-pressed="${H===p}">${I[H]}</button>`).join("")}</div><div class="seg" role="group" aria-label="\u96E3\u5EA6" data-q="lv">${Object.keys(o).map(H=>`<button type="button" data-v="${H}" aria-pressed="${H===d}">${o[H][0]}</button>`).join("")}</div>`,async go(H){return c=H,f=ln(n,c),h===c&&(h=je(n.hosts.filter(P=>P.no!==c))[0].no),a||E(),await Promise.all([a.load(f),a.load(h),a.load("b")]),Ge("mg-spin-mode",p),k}}),t.set.querySelectorAll(".seg").forEach(H=>H.onclick=P=>{let U=P.target.closest("button");U&&(H.dataset.q==="mode"?p=U.dataset.v:d=U.dataset.v,H.querySelectorAll("button").forEach(Y=>Y.setAttribute("aria-pressed",String(Y===U))))})};J()}var Rf=.56,za=.19,us=2.6,Hn=7,Yn=-8.6,Ar=-12,If=1.5,zs=4,yh=2.25,Pf=n=>Math.sqrt(2*If*Math.max(0,n));function _h(n,t,e=0,i=null){let s=[],r=n.filter(o=>o.live);for(let o of r){let a=Math.hypot(o.vx,o.vz);if(!a)continue;let l=If*(o===i?1-.32*e:1),c=Math.max(0,a-l*t)/a;o.vx*=c,o.vz*=c,o.x+=o.vx*t,o.z+=o.vz*t,Math.hypot(o.vx,o.vz)<.02&&(o.vx=o.vz=0),(Math.abs(o.x)>us-o.r*.4||o.z<Ar)&&(o.live=!1,s.push(["out",o]))}for(let o=0;o<r.length;o++)for(let a=o+1;a<r.length;a++){let l=r[o],c=r[a];if(!l.live||!c.live)continue;let f=c.x-l.x,h=c.z-l.z,p=Math.hypot(f,h)||.01,d=l.r+c.r;if(p>=d)continue;let g=f/p,y=h/p,m=(d-p)/2;l.x-=g*m,l.z-=y*m,c.x+=g*m,c.z+=y*m;let u=(l.vx-c.vx)*g+(l.vz-c.vz)*y;if(u<=0)continue;let w=1.9*u/(1/l.m+1/c.m);l.vx-=g*w/l.m,l.vz-=y*w/l.m,c.vx+=g*w/c.m,c.vz+=y*w/c.m,s.push(["hit",c,u])}return s}function Na(n){let t=s=>n.filter(r=>r.live&&r.s===s).map(r=>Math.hypot(r.x,r.z-Yn)-r.r).filter(r=>r<yh).sort((r,o)=>r-o),e=t(0),i=t(1);return!e.length&&!i.length?[0,0]:(e[0]??99)<(i[0]??99)?[e.filter(s=>s<(i[0]??99)).length,0]:[0,i.filter(s=>s<(e[0]??99)).length]}function Lf(n){let t=an("\u7AF6\u6280\u51B0\u5E63");if(!t)return;t.D.classList.add("ice");let{hud:e,say:i}=t,s=D=>n.hosts.find(F=>F.no===D).name,r={easy:["\u7C21\u55AE",1.7],mid:["\u666E\u901A",.95],hard:["\u56F0\u96E3",.45]},o=null,a,l,c="",f="mid",h=[],p,d={x:0,y:4.4,z:Hn+6.2,tx:0,ty:0,tz:Hn-5.5},g=null,y=null,m=0,u,w={...d},_=()=>{o=xn(t,n,{R:Rf,T:za,floor:-.6,light:[0,22,-6],cone:.62});let{sc:D,gold:F}=o;o.spot.target.position.set(0,0,-4);let Z=document.createElement("canvas");Z.width=512,Z.height=2048;let k=Z.getContext("2d"),st=Hn+2-Ar+.6,J=512/(us*2),H=2048/st,P=dt=>(dt-(Ar-.6))*H,U=k.createLinearGradient(0,0,0,2048);U.addColorStop(0,"#cfe5d8"),U.addColorStop(1,"#a9cbbb"),k.fillStyle=U,k.fillRect(0,0,512,2048);for(let dt=0;dt<5200;dt++)k.fillStyle=`rgba(255,255,255,${Math.random()*.35})`,k.fillRect(Math.random()*512,Math.random()*2048,1+Math.random()*2,1+Math.random()*2);for(let dt=0;dt<60;dt++){k.strokeStyle="rgba(255,255,255,.22)",k.lineWidth=1,k.beginPath();let yt=Math.random()*512;k.moveTo(yt,Math.random()*2048),k.lineTo(yt+(Math.random()-.5)*40,Math.random()*2048),k.stroke()}k.strokeStyle="rgba(23,74,58,.55)",k.lineWidth=2.5,k.beginPath(),k.moveTo(256,0),k.lineTo(256,2048),k.stroke();for(let dt of[Yn,Hn-2.4])k.lineWidth=dt===Yn?2.5:6,k.beginPath(),k.moveTo(0,P(dt)),k.lineTo(512,P(dt)),k.stroke();for(let[dt,yt]of[[yh,"#174a3a"],[1.55,"#dcefe4"],[.95,"#c79a45"],[.36,"#fff6df"]])k.fillStyle=yt,k.beginPath(),k.ellipse(256,P(Yn),dt*J,dt*H,0,0,7),k.fill(),k.strokeStyle="rgba(214,168,82,.95)",k.lineWidth=4,k.stroke();let Y=new tn(Z);Y.colorSpace=ge,Y.anisotropy=16;let V=new zt(new Je(us*2,st),new Ve({map:Y,roughness:.62,clearcoat:.25,clearcoatRoughness:.45,color:"#9fb3a9",envMapIntensity:.5}));V.rotation.x=-Math.PI/2,V.position.z=(Hn+2+Ar-.6)/2,V.receiveShadow=!0,D.add(V);let W=new Ve({color:"#123b2e",roughness:.45,clearcoat:.5});for(let dt of[-1,1]){let yt=new zt(new te(.5,.5,st+1),W);yt.position.set(dt*(us+.4),-.12,V.position.z),yt.castShadow=yt.receiveShadow=!0,D.add(yt);let et=new zt(new te(.08,.05,st+1),F);et.position.set(dt*(us+.19),.15,V.position.z),D.add(et)}let Q=new zt(new te(us*2+1.3,.7,.4),W);Q.position.set(0,-.02,Ar-.7),D.add(Q);let nt=new zt(new te(us*2+1.3,.06,.1),F);nt.position.set(0,.35,Ar-.52),D.add(nt),p=new Qt;let j=new nn({color:"#c08a2c",transparent:!0,opacity:.95});for(let dt=0;dt<12;dt++){let yt=new zt(new Xe(.075,20),j);yt.rotation.x=-Math.PI/2,p.add(yt)}p.visible=!1,D.add(p),u=new Qt;let ot=new zt(new te(.9,.12,.24),new ne({color:"#f3e6c4",roughness:.9})),ht=new zt(new $t(.045,.045,2.6,12),F);ot.position.y=.08,ht.position.set(.5,1.05,.75),ht.rotation.set(.62,0,-.42),u.add(ot,ht),u.traverse(dt=>dt.castShadow=!0),u.visible=!1,D.add(u),o.each=(dt,yt)=>{y&&y(dt,yt);for(let ft in d)d[ft]+=(w[ft]-d[ft])*(1-Math.exp(-(be?20:4)*dt));let et=o.cam.aspect>1?.82:1;o.cam.position.set(d.x,d.y*et,d.tz+(d.z-d.tz)*et),o.cam.lookAt(d.tx,d.ty,d.tz)}},x=(D,F)=>{if(F){let Z=o.cam.aspect<.85?3.15/(.344*o.cam.aspect):10.6;Object.assign(w,{x:0,y:Z*.93,z:Yn+.5+Z*.37,tz:Yn+.5})}else Object.assign(w,{x:0,y:4.4,z:D+6.2,tz:D-5.5})},I=[zs,zs],E=()=>{let D=(F,Z,k,st)=>`<div class="pl ${st}${g===Z?" cur":""}">${n.mini(k)}<span><b>${ue(s(F))}</b><i aria-label="\u5269 ${I[Z]} \u679A">${[...Array(zs)].map((J,H)=>`<u class="${H<I[Z]?"on":""}"></u>`).join("")}</i></span></div>`;e.innerHTML=D(a,0,l,"")+D(c,1,c,"r"),e.firstChild.after(on())},L=D=>{let F=D?c:l,Z={s:D,k:F,r:Rf*He(F),m:He(F)**2,x:0,z:Hn,vx:0,vz:0,live:!0,a:0};return Z.g=o.mk(F),Z.g.position.set(0,za/2,Hn),h.push(Z),Z},A=(D,F)=>new Promise(Z=>{t.gone.push(Z);let k=0,st=null,J=0,H=1;m=0,D.spin=F?1.2:-1.2,u.visible=F,Ct("up",.35,2);let P=t.cv;F&&(i("\u5DE6\u53F3\u64E6\u87A2\u5E55\u5237\u51B0","tip","\u6ED1\u5F97\u66F4\u9060"),P.onpointerdown=U=>{st=U.clientX},P.onpointermove=U=>{st!==null&&(J=Math.min(1,J+Math.abs(U.clientX-st)/170),st=U.clientX)},P.onpointerup=P.onpointercancel=()=>{st=null},t.D.onkeydown=U=>{U.key===" "&&(U.preventDefault(),J=Math.min(1,J+.35))}),y=(U,Y)=>{for(J*=Math.exp(-2.6*U),m=J,k+=U;k>=1/120;){k-=1/120;for(let V of _h(h,1/120,m,D))if(V[0]==="hit")Ct("clink",Math.min(1,.25+V[2]*.12)),V[2]>2&&(o.shake(Math.min(.25,V[2]*.04)),we(20)),F&&(u.visible=!1);else{let W=V[1];W.fall=0,Ct("slam",.35)}}for(let V of h)if(V.live){let W=Math.hypot(V.vx,V.vz);V.a+=(V.spin||.6)*Math.min(1,W)*U,V.g.position.set(V.x,za/2,V.z),V.g.rotation.y=V.a}else V.fall!==void 0&&V.fall<1.2&&(V.fall+=U,V.g.position.x+=Math.sign(V.x)*1.6*U*(Math.abs(V.x)>us-.6?1:0),V.g.position.y-=(1+V.fall*7)*U,V.g.rotation.z-=Math.sign(V.x)*3*U,V.fall>.9&&(V.g.visible=!1));u.visible&&(u.position.set(D.x+Math.sin(Y*26)*.32*Math.min(1,m*2),0,D.z-D.r-.32),Math.hypot(D.vx,D.vz)<.25&&(u.visible=!1)),x(Math.max(Yn+3,D.z),D.z<Yn+6),h.every(V=>!V.live||!V.vx&&!V.vz)&&!h.some(V=>V.fall!==void 0&&V.fall<.9)&&(y=null,u.visible=!1,P.onpointerdown=P.onpointermove=P.onpointerup=null,t.D.onkeydown=null,Z())}}),v=D=>new Promise(F=>{t.gone.push(()=>F(!1));let Z=t.cv,k=null,st=0,J=0,H=0,P=0,U=!1,Y=()=>Math.min(innerWidth,innerHeight)*.5;i("\u63DB\u6211","tip","\u5F80\u524D\u63A8\u6216\u5F80\u5F8C\u62C9\uFF0C\u653E\u958B\u6ED1\u51FA\u53BB");let V=()=>{let nt=H*20.5;p.visible=H>.06,p.children.forEach((ot,ht)=>{let dt=D.r+.25+ht*.42;ot.visible=dt<D.r+nt*.4,ot.position.set(Math.sin(P)*dt,.012,Hn-Math.cos(P)*dt)});let j=U?-.25:.7;D.g.position.set(-Math.sin(P)*H*j,za/2,Hn+Math.cos(P)*H*j)},W=(nt,j)=>{let ot=Math.hypot(nt,j);H=Math.min(1,ot/Y()),U=j<0;let ht=Math.abs(j);P=ht>4?Math.max(-.22,Math.min(.22,(U?nt:-nt)/Math.max(40,ht)*.42)):0,ht<=4&&(H=0),V(),H>.06&&i(`\u529B\u9053 ${Math.round(H*100)}`,"tip")},Q=()=>{if(p.visible=!1,H<.12){H=0,V(),i("\u518D\u6ED1\u9577\u4E00\u9EDE","tip");return}Z.onpointerdown=Z.onpointermove=Z.onpointerup=Z.onpointercancel=null,t.D.onkeydown=null;let nt=Pf(H*20.5);D.x=0,D.z=Hn,D.vx=Math.sin(P)*nt,D.vz=-Math.cos(P)*nt,we(15),F(!0)};Z.onpointerdown=nt=>{if(!(k!==null&&!nt.isPrimary)){k=nt.pointerId,st=nt.clientX,J=nt.clientY;try{Z.setPointerCapture(k)}catch{}}},Z.onpointermove=nt=>{nt.pointerId===k&&W(nt.clientX-st,nt.clientY-J)},Z.onpointerup=Z.onpointercancel=nt=>{nt.pointerId===k&&(k=null,Q())},t.D.onkeydown=nt=>{if(nt.target.closest("button"))return;let j=nt.key;if(j==="ArrowDown")H=Math.min(1,H+.02);else if(j==="ArrowUp")H=Math.max(0,H-.02);else if(j==="ArrowLeft")P=Math.max(-.22,P-.008);else if(j==="ArrowRight")P=Math.min(.22,P+.008);else return j===" "||j==="Enter"?(nt.preventDefault(),Q()):void 0;nt.preventDefault(),V(),i(`\u529B\u9053 ${Math.round(H*100)}`,"tip")}}),b=async D=>{if(i(`${ue(s(c))} \u51FA\u624B`,"tip"),await le(850),!t.alive)return!1;let F=r[f][1],Z=V=>Math.hypot(V.x,V.z-Yn),k=h.filter(V=>V!==D&&V.live&&Z(V)<yh).sort((V,W)=>Z(V)-Z(W))[0],st=0,J=Yn,H=0;k&&k.s===0?(st=k.x,J=k.z,H=3.4):k&&(st=(k.x>0?-1:1)*.7);let P=Math.hypot(st,Hn-J),U=Pf(P+H+as()*F*.75),Y=Math.atan2(st,Hn-J)+as()*F*.022;return D.vx=Math.sin(Y)*U,D.vz=-Math.cos(Y)*U,!0};async function R(){for(let k of h)o.sc.remove(k.g);if(h=[],I[0]=I[1]=zs,Object.assign(d,{y:9,z:Yn+6,tz:Yn}),x(0,!0),g=null,E(),i("\u6ED1\u9032\u9776\u5FC3\uFF0C\u96E2\u4E2D\u5FC3\u8D8A\u8FD1\u8D8A\u597D","tip"),await le(1500),!t.alive)return;for(let k=0;k<zs*2;k++){g=k%2?0:1;let st=L(g);if(await o.load(st.k).catch(()=>{}),x(Hn),I[g]--,E(),await le(350),!t.alive||!await(g?b(st):v(st))||!t.alive||(g&&i(""),await A(st,!g),!t.alive))return;x(0,!0);let J=Na(h);if(i(J[0]?`\u76EE\u524D\u9818\u5148 ${J[0]} \u5206`:J[1]?`\u5C0D\u65B9\u9818\u5148 ${J[1]} \u5206`:"\u9776\u4E0A\u9084\u6C92\u6709\u786C\u5E63","tip"),await le(k<zs*2-1?1150:1500),!t.alive)return}g=null,E(),i("");let D=Na(h),F=D[0]>D[1],Z=!D[0]&&!D[1];F&&(n.burst(),Ct("win")),t.card(`<div class="bw">${n.mini(F||Z?l:c)}</div><h2>${Z?"\u5E73\u624B":F?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86"}</h2><p>${ue(s(a))} <b>${D[0]}\uFF1A${D[1]}</b> ${ue(s(c))}</p>${n.score("curl",F?1:0)}<button type="button" class="gv">\u518D\u4F86\u4E00\u5834</button><button type="button" class="nx2">\u63DB\u96E3\u5EA6\u6216\u5C0D\u624B</button>`,!0),Nt(".gv",t.set).onclick=()=>{t.card(""),R()},Nt(".nx2",t.set).onclick=O}let O=()=>{y=null,c=je(n.hosts.filter(F=>F.no!==n.me))[0].no,wn(t,n,{title:"\u7AF6\u6280\u51B0\u5E63",text:`\u8F2A\u6D41\u628A\u786C\u5E63\u6ED1\u5411\u9776\u5FC3\uFF0C\u4E5F\u53EF\u4EE5\u628A\u5C0D\u65B9\u649E\u958B\u3002\u6BCF\u4EBA ${zs} \u679A\uFF0C\u6700\u5F8C\u96E2\u9776\u5FC3\u8FD1\u7684\u4E00\u65B9\u5F97\u5206\u3002`,perk:"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u649E\u958B",label:"\u958B\u59CB",extra:`<div class="seg" role="group" aria-label="\u96E3\u5EA6">${Object.keys(r).map(F=>`<button type="button" data-v="${F}" aria-pressed="${F===f}">${r[F][0]}</button>`).join("")}</div>`,async go(F){return a=F,l=ln(n,a),c===a&&(c=je(n.hosts.filter(Z=>Z.no!==a))[0].no),o||_(),await Promise.all([o.load(l),o.load(c),o.load("b")]),R}});let D=Nt(".seg",t.set);D.onclick=F=>{let Z=F.target.closest("button");Z&&(f=Z.dataset.v,D.querySelectorAll("button").forEach(k=>k.setAttribute("aria-pressed",String(k===Z))))}};O()}var Mh=[["\u5165\u9580",6],["\u666E\u901A",12],["\u56F0\u96E3",20],["\u5168\u54E1",30]],Bx=n=>n<60?`${n.toFixed(1)} \u79D2`:`${Math.floor(n/60)} \u5206 ${String(Math.floor(n%60)).padStart(2,"0")} \u79D2`;function Df(n){let t=an("\u7FFB\u5E63\u914D\u5C0D");if(!t)return;t.D.classList.add("flat");let{hud:e,say:i}=t,s=document.createElement("div");s.className="prs",t.cv.replaceWith(s);let r=+(Ge("mg-pair-lv")||0),o=!1,a,l,c,f=0,h=y=>n.hosts.find(m=>m.no===y).name,p=()=>{let y=s.children.length;if(!y)return;let m=innerWidth-20,u=innerHeight-148,w=[0,1];for(let _=3;_<=15;_++){let x=Math.min(m/_,u/Math.ceil(y/_));x>w[0]+.01&&(w=[x,_])}s.style.setProperty("--s",Math.floor(Math.min(w[0],136))+"px"),s.style.gridTemplateColumns=`repeat(${w[1]},var(--s))`};addEventListener("resize",p),t.gone.push(()=>{removeEventListener("resize",p),f++});async function d(){let y=++f,m=()=>t.alive&&y===f,u=Math.min(Mh[r][1],n.hosts.length),w=je(n.hosts.map(U=>U.no).filter(U=>U!==a)).slice(0,u-1).concat(a),_=je(w.concat(w)),x=[0,0],I=new Map,E=[],L=!0,A=0,v=0,b=0,R=0,O=null;t.gone.push(()=>clearInterval(O)),s.innerHTML=_.map((U,Y)=>`<button type="button" data-i="${Y}" aria-label="\u7B2C ${Y+1} \u679A\uFF0C\u84CB\u8457" style="--d:${Math.min(Y*14,700)}ms"><span><i class="bk0"><img src="${n.back}" alt=""></i><i class="fr0">${n.mini(U==="x"?a:U===a?l:U)}</i></span></button>`).join(""),p();let D=U=>s.children[U],F=U=>D(U).setAttribute("aria-label",D(U).classList.contains("up")?h(_[U]):`\u7B2C ${U+1} \u679A\uFF0C\u84CB\u8457`),Z=()=>{if(o){let U=(Y,V,W,Q)=>`<div class="pl ${Q}${A===V&&v?" cur":""}">${n.mini(W)}<span><b>${ue(h(Y))}</b><small class="ct">${x[V]} \u5C0D</small></span></div>`;e.innerHTML=U(a,0,l,"")+U(c,1,c,"r"),e.firstChild.after(on())}else e.innerHTML=`<div class="cnt sm"><span><b class="tm">0.0</b><small>\u79D2</small></span><span><b>${R}<i>\uFF0F${u}</i></b><small>\u914D\u5C0D</small></span></div>`,e.append(on()),k()},k=()=>{let U=Nt(".tm",e);if(U&&v){let Y=(performance.now()-v)/1e3;U.textContent=Y<60?Y.toFixed(1):`${Math.floor(Y/60)}:${String(Math.floor(Y%60)).padStart(2,"0")}`}},st=(U,Y)=>{D(U).classList.toggle("up",Y),F(U),Ct("clink",Y?.35:.12)};if(Z(),await le(be?100:500),!m()||(i("\u5148\u770B\u4E00\u773C","tip"),[...s.children].forEach((U,Y)=>U.classList.add("up")),await le(1100+u*60),!m())||([...s.children].forEach(U=>U.classList.remove("up")),i(""),await le(450),!m()))return;v=performance.now(),o||(O=setInterval(k,100)),L=!1,Z(),o&&i("\u63DB\u6211","tip");let J=()=>{let U=(performance.now()-v)/1e3;clearInterval(O);let Y=!o||x[0]>x[1],V=o&&x[0]===x[1];setTimeout(()=>{m()&&(Y&&(n.burst(),Ct("win")),t.card(`<div class="bw">${n.mini(Y||V?l:c)}</div><h2>${o?V?"\u5E73\u624B":Y?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86":Bx(U)}</h2><p>${o?`${ue(h(a))} <b>${x[0]}\uFF1A${x[1]}</b> ${ue(h(c))}`:`${Mh[r][0]}\uFF0C${u} \u5C0D\u90FD\u627E\u5230\u4E86\uFF0C\u7FFB\u4E86 ${b} \u6B21`}</p>${o?"":n.score("pair"+r,U)}<button type="button" class="gv">\u518D\u73A9\u4E00\u6B21</button><button type="button" class="nx2">\u63DB\u96E3\u5EA6</button>`,!0),Nt(".gv",t.set).onclick=()=>{t.card(""),d()},Nt(".nx2",t.set).onclick=g)},800)},H=async U=>{if(D(U).classList.contains("up")||(st(U,!0),I.set(U,_[U]),E.push(U),E.length<2))return;L=!0,b++;let[V,W]=E;if(E=[],_[V]===_[W]){if(await le(330),!m())return;for(let Q of[V,W])D(Q).classList.add("ok"),I.delete(Q);if(Ct("up",.7,R%12),we(15),R++,x[A]++,Z(),R===u)return J();A?await P():L=!1}else{if(await le(o?950:700),!m())return;if(st(V,!1),st(W,!1),o)if(A=1-A,Z(),A){if(i(`${ue(h(c))} \u7FFB\u5E63`,"tip"),await le(600),!m())return;await P()}else i("\u63DB\u6211","tip"),L=!1;else L=!1}},P=async()=>{if(!m())return;L=!0;let U=[.35,.5,.62,.7][r],Y=[...s.children].map((j,ot)=>ot).filter(j=>!D(j).classList.contains("up")),V=Y.filter(j=>I.has(j)&&Math.random()<U),W={},Q=null,nt=null;for(let j of V){if(W[_[j]]!==void 0){Q=W[_[j]],nt=j;break}W[_[j]]=j}Q===null&&(Q=je(Y.filter(ot=>!I.has(ot)))[0]??je(Y)[0],nt=V.find(ot=>ot!==Q&&_[ot]===_[Q])??je(Y.filter(ot=>ot!==Q&&!I.has(ot)))[0]??je(Y.filter(ot=>ot!==Q))[0]),await le(500),m()&&(await H(Q),await le(650),m()&&await H(nt))};s.onclick=U=>{let Y=U.target.closest("button");!Y||L||A||H(+Y.dataset.i)}}let g=()=>{f++,c=je(n.hosts.filter(y=>y.no!==n.me))[0].no,wn(t,n,{title:"\u7FFB\u5E63\u914D\u5C0D",text:"\u4E00\u6B21\u7FFB\u5169\u679A\uFF0C\u628A\u4E00\u6A23\u7684\u786C\u5E63\u627E\u51FA\u4F86\u3002\u958B\u59CB\u524D\u6703\u5148\u4EAE\u4E00\u4E0B\uFF0C\u770B\u6E05\u695A\u518D\u8A18\u3002",perk:"\u81EA\u5DF1\u7684\u90A3\u4E00\u5C0D\u6703\u63DB\u6210\u96B1\u85CF\u7248\u5716\u6848",label:"\u958B\u59CB",extra:`<div class="seg two" role="group" aria-label="\u73A9\u6CD5" data-q="m"><button type="button" data-v="0" aria-pressed="${!o}">\u81EA\u5DF1\u6311\u6230</button><button type="button" data-v="1" aria-pressed="${o}">\u8DDF\u96FB\u8166\u5C0D\u6C7A</button></div><div class="seg four" role="group" aria-label="\u96E3\u5EA6" data-q="l">${Mh.map(([y,m],u)=>`<button type="button" data-v="${u}" aria-pressed="${u===r}">${y}<small>${Math.min(m,n.hosts.length)} \u5C0D</small></button>`).join("")}</div>`,async go(y){return a=y,l=ln(n,a),c===a&&(c=je(n.hosts.filter(m=>m.no!==a))[0].no),Ge("mg-pair-lv",String(r)),d}}),t.set.querySelectorAll(".seg").forEach(y=>y.onclick=m=>{let u=m.target.closest("button");u&&(y.dataset.q==="m"?o=u.dataset.v==="1":r=+u.dataset.v,y.querySelectorAll("button").forEach(w=>w.setAttribute("aria-pressed",String(w===u))))})};g()}var Vx=.42,Hx=.1,_n=6.2,Gx=8.6;function Uf(n){let t=an("\u8A31\u9858\u6C60");if(!t)return;let{hud:e,say:i}=t,s=null,r,o,a="",l=null,c,f,h,p=[],d=0,g=()=>{s=xn(t,n,{R:Vx,T:Hx,floor:-1.9,light:[-3,20,5],cone:.5,seg:56});let{sc:x,gold:I}=s;x.background.set("#05140f");let E=new Ve({color:"#2b5a49",roughness:.55,clearcoat:.35}),L=new ne({color:"#0d3529",roughness:.9}),A=new zt(new Xe(_n,80),L);A.rotation.x=-Math.PI/2,A.position.y=-1.15,A.receiveShadow=!0,x.add(A);let v=new zt(new Cn([[_n,-1.2],[_n,.12],[_n+.1,.3],[_n+.75,.34],[_n+.86,.2],[_n+.86,-.05],[_n+.62,-.2],[_n+.7,-1.9]].map(U=>new St(...U)),96),E);v.castShadow=v.receiveShadow=!0,x.add(v);for(let[U,Y]of[[_n+.12,.33],[_n+.8,.31]]){let V=new zt(new Me(U,.045,10,120),I);V.rotation.x=Math.PI/2,V.position.y=Y,x.add(V)}for(let U=0;U<30;U++){let Y=U/30*Math.PI*2,V=new zt(new Ke(.085,16,12),I);V.position.set(Math.cos(Y)*(_n+.45),.36,Math.sin(Y)*(_n+.45)),x.add(V)}let b=new Qt;b.position.z=-1.4,x.add(b);let R=new zt(new Cn([[.5,-1.2],[.42,-.2],[.62,.25],[1.35,.62],[1.62,.98],[1.56,1.02],[1.25,.78],[0,.72]].map(U=>new St(...U)),64),E);R.castShadow=R.receiveShadow=!0,b.add(R);let O=new zt(new Me(1.59,.05,10,80),I);O.rotation.x=Math.PI/2,O.position.y=1,b.add(O);let D=ri("3",!1);D.position.y=.66,D.scale.setScalar(.92),D.rotation.y=-.2,b.add(D);let F=new rs("#ffdf9a",14,9,1.6);F.position.set(0,2.2,1.6),b.add(F);for(let U=0;U<34;U++){let Y=Math.random()*6.28,V=1.9+Math.random()*(_n-2.4),W=new zt(new $t(.2,.2,.05,24),I);W.position.set(Math.cos(Y)*V,-1.1,Math.sin(Y)*V),W.rotation.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.3),x.add(W)}c=new qn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},k:{value:Array.from({length:12},()=>new Ee(0,0,-99,0))},e:{value:new G}},vertexShader:"varying vec3 p;void main(){vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 p;uniform float t;uniform vec4 k[12];uniform vec3 e;
vec2 g(vec2 q){vec2 s=vec2(0.);for(int i=0;i<4;i++){float a=float(i)*1.7+.4,f=1.3+float(i)*.9;vec2 d=vec2(cos(a),sin(a));s+=d*cos(dot(q,d)*f+t*(.8+float(i)*.35))*.022;}
for(int i=0;i<12;i++){float a=t-k[i].z;if(a>0.&&a<5.){vec2 d=q-k[i].xy;float r=length(d)+.001,x=r-a*1.75;s+=d/r*sin(x*7.)*exp(-x*x*2.6)*k[i].w*exp(-a*.85)*.5;}}return s;}
void main(){vec2 s=g(p.xz);vec3 n=normalize(vec3(-s.x,1.,-s.y)),v=normalize(e-p),r=reflect(-v,n);float f=.06+.94*pow(1.-max(dot(n,v),0.),4.);vec3 sky=mix(vec3(.02,.085,.065),vec3(.10,.27,.21),smoothstep(0.,.9,r.y));vec3 l=normalize(vec3(-.35,.8,-.55));float sp=pow(max(dot(r,l),0.),110.)*1.6+pow(max(dot(r,normalize(vec3(.5,.7,-.5))),0.),220.)*1.3;float d=length(p.xz-vec2(0.,-1.4));vec3 c=mix(vec3(.02,.15,.115),sky,f*.8+.15)+vec3(1.,.82,.5)*(sp+.10*exp(-d*.55)+length(s)*.32);gl_FragColor=vec4(c,.62+f*.3+sp*.3);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});let Z=new zt(new Xe(_n+.02,96),c);Z.rotation.x=-Math.PI/2,Z.renderOrder=2,x.add(Z);let k=220,st=new Float32Array(k*3).fill(-99),J=new Be;J.setAttribute("position",new Qe(st,3));let H=new gi(J,new ii({color:"#d9f3e4",size:.075,transparent:!0,opacity:.9,depthWrite:!1,blending:Bn}));H.frustumCulled=!1,H.renderOrder=3,x.add(H),h={q:Array(k).fill(null),i:0,go(U,Y,V,W=1,Q=.02){be&&(V=Math.min(V,8));for(let nt=0;nt<V;nt++){let j=Math.random()*6.28,ot=(.4+Math.random()*1.3)*W;this.q[this.i]=[Math.cos(j)*ot,(1.6+Math.random()*2.6)*W,Math.sin(j)*ot],st.set([U,Q,Y],this.i*3),this.i=(this.i+1)%k}},tick(U){this.q.forEach((Y,V)=>{if(Y){Y[1]-=9*U;for(let W=0;W<3;W++)st[V*3+W]+=Y[W]*U;st[V*3+1]<0&&(this.q[V]=null,st[V*3+1]=-99)}}),J.attributes.position.needsUpdate=!0}},f=s.mk(),s.fit=(U,Y)=>{let V=Math.tan(U.fov*Math.PI/360);if(Y<1){let W=Math.max(17.5,4.1/(V*Y));U.position.set(0,W*.66,.4+W*.75),U.lookAt(0,.5,.4)}else U.position.set(0,8.4,14.2),U.lookAt(0,.6,.6)};let P=0;s.each=(U,Y)=>{if(c.uniforms.t.value=Y,c.uniforms.e.value.copy(s.cam.position),h.tick(U),P-=U,P<0){P=.09;let V=Math.random()*6.28;h.go(Math.cos(V)*1.55,-1.4+Math.sin(V)*1.55,1,.32,.98),Math.random()<.25&&y(Math.cos(V)*1.8,-1.4+Math.sin(V)*1.8,.1)}l&&l(U,Y)}},y=(x,I,E)=>{let L=c.uniforms;L.k.value[d].set(x,-I,L.t.value,E),L.k.value[d].y=I,d=(d+1)%12},m=()=>{e.innerHTML=`<div class="ask"><small>\u6211\u7684\u9858\u671B</small><b>${ue(a)}</b></div>`,e.append(on())},u=()=>{m(),f.visible=!0,f.wear(o),i("\u5C0D\u8457\u6C60\u5B50\u5F80\u4E0A\u6ED1\uFF0C\u628A\u786C\u5E63\u6295\u51FA\u53BB","tip","\u6ED1\u5F97\u8D8A\u5FEB\uFF0C\u6C34\u9762\u8DF3\u8D8A\u591A\u4E0B");let x=new G(0,2.55,Gx-.4);l=(R,O)=>{f.position.set(0,x.y+Math.sin(O*1.7)*.07,x.z),f.rotation.set(1,Math.sin(O*.9)*.3,0)};let I=null,E=0,L=0,A=[],v=t.cv,b=()=>{v.onpointerdown=v.onpointermove=v.onpointerup=v.onpointercancel=null,t.D.onkeydown=null};v.onpointerdown=R=>{I=R.pointerId,E=R.clientX,L=R.clientY,A=[[performance.now(),E,L]]},v.onpointermove=R=>{R.pointerId===I&&(A.push([performance.now(),R.clientX,R.clientY]),A.length>9&&A.shift())},v.onpointercancel=()=>{I=null},v.onpointerup=R=>{if(R.pointerId!==I)return;I=null,A.push([performance.now(),R.clientX,R.clientY]);let O=A[A.length-1],D=A.find(J=>O[0]-J[0]<130)||A[0],F=Math.max(16,O[0]-D[0]),Z=(D[2]-O[2])/F/innerHeight*1e3,k=O[1]-E,st=L-O[2];if(st<30){i("\u5F80\u4E0A\u6ED1\uFF0C\u628A\u786C\u5E63\u6295\u51FA\u53BB","tip");return}b(),w(Math.max(.05,Math.min(1,Z/3.2)),Math.max(-.32,Math.min(.32,Math.atan2(k,st)*.6)))},t.D.onkeydown=R=>{(R.key===" "||R.key==="Enter")&&!R.repeat&&!R.target.closest("button")&&(R.preventDefault(),b(),w(.4+Math.random()*.6,(Math.random()-.5)*.3))}};async function w(x,I){i(""),we(12);let E=Math.max(0,Math.min(9,Math.floor(x*6.2+Math.random()*2.6-.5))),L=I||(Math.random()-.5)*.1,A=[],v=f.position.x,b=f.position.z,R=E?3.1:4.6+x,O=[Math.sin(L*2.2),-Math.cos(L*2.2)],D=f.position.clone();for(let Q=0;Q<=E;Q++){let nt=v+O[0]*R,j=b+O[1]*R;if(Math.hypot(nt,j+1.4)<2.1){let ot=nt>=0?1:-1;nt=ot*2.3,O=[ot*.55,-.83]}if(Math.hypot(nt,j)>_n-.6){let ot=(_n-.8)/Math.hypot(nt,j);nt*=ot,j*=ot;let ht=Math.hypot(nt,j),dt=[nt/ht,j/ht],yt=O[0]*dt[0]+O[1]*dt[1];O=[O[0]-1.7*yt*dt[0],O[1]-1.7*yt*dt[1]]}A.push([nt,j]),v=nt,b=j,R=Math.max(.75,R*.76)}let F=0,Z=0,k=D.y,st=D.x,J=D.z,H=.62;if(await new Promise(Q=>{t.gone.push(Q),l=nt=>{Z=Math.min(1,Z+nt/H);let j=A[F],ot=F?Math.max(.22,1.05*Math.pow(.8,F)):1.1;f.position.set(st+(j[0]-st)*Z,k*(1-Z)+ot*4*Z*(1-Z),J+(j[1]-J)*Z),f.rotation.set(.22*(F<E?1:1+Z*2),f.rotation.y+19*nt,.1),Z===1&&(y(j[0],j[1],F<E?.5:1),h.go(j[0],j[1],F<E?14:46,F<E?.75:1.25),Ct(F<E?"up":"slam",F<E?.55:.4,F),F<E&&(Ct("clink",.2),i(`${F+1} \u4E0B`,"good")),we(F<E?10:25),[st,J]=j,k=0,Z=0,H=Math.max(.2,F?H*.86:.44),F++===E&&(l=null,Q()))}}),!t.alive)return;let P=A[A.length-1],U=0,Y=f;f=s.mk(o),f.visible=!1,p.push(Y),l=Q=>{U=Math.min(1,U+Q/1.5),Y.position.set(P[0]+Math.sin(U*7)*.12,-1.07*U,P[1]),Y.rotation.set(Math.sin(U*8)*.5*(1-U),Y.rotation.y+2*Q*(1-U),0),U===1&&(l=null)};let V=document.createElement("p");V.className="wsh",V.setAttribute("aria-hidden","true");let W=new G(P[0],.2,P[1]).project(s.cam);V.style.left=Math.max(90,Math.min(innerWidth-90,(W.x+1)/2*innerWidth))+"px",V.style.top=(1-W.y)/2*innerHeight+"px",V.innerHTML=[...a].map((Q,nt)=>`<span style="--i:${nt};--r:${(Math.random()-.5).toFixed(2)}">${ue(Q)}</span>`).join(""),t.D.append(V),setTimeout(()=>V.remove(),5200),i(E?`\u8DF3\u4E86 ${E} \u4E0B`:"\u64B2\u901A\uFF01",E>4?"good":""),E>4&&(n.burst(),Ct("win",.6)),await le(be?900:3e3),t.alive&&(i("\u9858\u671B\u6295\u9032\u6C60\u5B50\u88E1\u4E86","mid"),t.set.hidden=!1,t.set.innerHTML=`<div class="bx2 low"><p>${E?`\u786C\u5E63\u5728\u6C34\u9762\u8DF3\u4E86 <b>${E}</b> \u4E0B`:"\u786C\u5E63\u76F4\u63A5\u6C89\u4E0B\u53BB\u4E86\uFF0C\u6ED1\u5FEB\u4E00\u9EDE\u6703\u8DF3\u8D77\u4F86"}</p>${n.score("wish",E)}<button type="button" class="gv">\u518D\u6295\u4E00\u679A</button><button type="button" class="nx2">\u63DB\u4E00\u500B\u9858\u671B</button></div>`,Nt(".gv",t.set).onclick=()=>{t.card(""),u()},Nt(".nx2",t.set).onclick=()=>{t.card(""),_()})}let _=()=>{l=null,wn(t,n,{title:"\u8A31\u9858\u6C60",text:"\u5BEB\u4E0B\u9858\u671B\uFF0C\u628A\u81EA\u5DF1\u7684\u786C\u5E63\u6295\u9032\u6C60\u5B50\u3002\u9858\u671B\u53EA\u6709\u81EA\u5DF1\u770B\u5F97\u5230\uFF0C\u4E0D\u6703\u5B58\u4E0B\u4F86\u3002",extra:'<div class="who"><input type="text" maxlength="30" placeholder="\u4F8B\u5982\uFF1A\u9019\u500B\u6708\u5834\u5834\u6EFF\u5718" aria-label="\u6211\u7684\u9858\u671B" autocomplete="off"></div>',perk:"\u6295\u9032\u53BB\u66F4\u6709\u4EFD\u91CF",label:"\u8A31\u9858",first(x){return a=Nt("input",t.set).value.trim(),a||(x.textContent="\u8ACB\u5148\u5BEB\u4E0B\u9858\u671B\u3002"),!!a},async go(x){return r=x,o=ln(n,x),s||g(),await Promise.all([s.load(o),s.load("b")]),u}}),Nt("input",t.set).onkeydown=x=>{x.key==="Enter"&&!x.isComposing&&(x.preventDefault(),Nt(".gv",t.set).click())}};_()}var mo=new G;function Zn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;mo.copy(t),mo[i]=0,mo.normalize();let c=.5*o/(o+a),f=1-mo.angleTo(n)/l;return Math.sign(mo[e])===1?f*c:a/(o+a)+c+c*(1-f)}var Ns=class extends te{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new G,l=new G,c=new G(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,d=f.length/6,g=new G,y=.5/s;for(let m=0,u=0;m<f.length;m+=3,u+=2)switch(a.fromArray(f,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),f[m+0]=c.x*Math.sign(a.x)+l.x*r,f[m+1]=c.y*Math.sign(a.y)+l.y*r,f[m+2]=c.z*Math.sign(a.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),p[u+0]=Zn(g,l,"z","y",r,i),p[u+1]=1-Zn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),p[u+0]=1-Zn(g,l,"z","y",r,i),p[u+1]=1-Zn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),p[u+0]=1-Zn(g,l,"x","z",r,t),p[u+1]=Zn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),p[u+0]=1-Zn(g,l,"x","z",r,t),p[u+1]=1-Zn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),p[u+0]=1-Zn(g,l,"x","y",r,t),p[u+1]=1-Zn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),p[u+0]=Zn(g,l,"x","y",r,t),p[u+1]=1-Zn(g,l,"y","x",r,e);break}}};var $e={x:22,z:17},ci=.5,Fs=.12,Wx=7.3,go=(n,t,e,i,s,r,o=.5)=>[-1,1].flatMap(a=>[-1,1].map(l=>[n+"\u8173",t+a*(i/2-o),e+l*(s/2-o),o,o,0,r])),xo=[["\u6C99\u767C",0,-13.5,16,6.4,1.5,4.4],["\u6C99\u767C\u80CC",0,-15.8,16,1.8,1.5,8.4],["\u6C99\u767C\u624B",-7.3,-13.5,1.5,6.4,1.5,6],["\u6C99\u767C\u624B",7.3,-13.5,1.5,6.4,1.5,6],...go("\u6C99\u767C",0,-13.5,16,6.4,1.5),["\u55AE\u6905",14.6,-8,7,7,1.4,4.2],["\u55AE\u6905\u80CC",17.4,-8,1.5,7,1.4,8],["\u55AE\u6905\u624B",14.6,-10.9,7,1.2,1.4,5.6],["\u55AE\u6905\u624B",14.6,-5.1,7,1.2,1.4,5.6],...go("\u55AE\u6905",14.6,-8,7,7,1.4),["\u8336\u51E0",0,-2.6,9.6,4.8,3,3.4],...go("\u8336\u51E0",0,-2.6,9.6,4.8,3),["\u96FB\u8996\u6AC3",0,15,15,3.6,.62,4.2],["\u96FB\u8996",0,15.6,11.5,.5,4.2,10.8],...go("\u96FB\u8996\u6AC3",0,15,15,3.6,.62,.7),["\u77EE\u6AC3",20.2,7,3.4,9,.62,6],...go("\u77EE\u6AC3",20.2,7,3.4,9,.62,.6),["\u66F8\u6AC3",-20.2,-7,3.4,11,0,15],["\u908A\u684C",20,-15,3.4,3.4,4.8,5.2],["\u908A\u684C\u67F1",20,-15,.7,.7,0,4.8],["\u908A\u684C\u5E95",20,-15,2.2,2.2,0,.2],["\u76C6\u683D",-19.6,-15,3,3,0,3],["\u7ACB\u71C8",10.4,-15.2,1.9,1.9,0,.3],["\u7ACB\u71C8\u67F1",10.4,-15.2,.3,.3,.3,12],["\u7D19\u7BB1",-18.8,12.6,.2,5.2,0,4],["\u7D19\u7BB1",-16.2,10.1,5.4,.2,0,4],["\u7D19\u7BB1",-16.2,15.1,5.4,.2,0,4],["\u7D19\u7BB1",-16.2,12.6,5.4,5.2,4,4.2],["\u66F8",11.8,12.8,3.4,2.6,0,.75],["\u66F8",12,12.7,2.8,2.1,.75,1.4],["\u62D6\u978B",-11.9,-13,1.5,3.4,0,.6],["\u62D6\u978B",-9.9,-12.7,1.5,3.4,0,.6]].map(([n,t,e,i,s,r,o])=>({n,x0:t-i/2,x1:t+i/2,z0:e-s/2,z1:e+s/2,y0:r,y1:o})),Sn=[{n:"\u6C99\u767C\u5E95\u4E0B",x:0,z:-13.5,w:16.4,d:6.8,a:[-5.5,-7],b:[5.5,-7],f:[0,-1]},{n:"\u55AE\u6905\u5E95\u4E0B",x:14.8,z:-8,w:7.6,d:7.4,a:[7.6,-9.6],b:[7.6,-6.4],f:[1,0]},{n:"\u8336\u51E0\u5E95\u4E0B",x:0,z:-2.6,w:10,d:5.2,a:[-3,3.2],b:[3,3.2],f:[0,-1]},{n:"\u96FB\u8996\u6AC3\u5E95\u4E0B",x:0,z:15,w:15.4,d:4,a:[-5.5,9.9],b:[5.5,9.9],f:[0,1]},{n:"\u77EE\u6AC3\u5E95\u4E0B",x:20.2,z:7,w:3.8,d:9.4,a:[15,4.4],b:[15,9.6],f:[1,0]},{n:"\u7D19\u7BB1\u88E1\u9762",x:-16.2,z:12.6,w:5.8,d:5.6,a:[-10.4,12],b:[-10.4,13.2],f:[-1,0]},{n:"\u908A\u684C\u5E95\u4E0B",x:20,z:-15,w:3.8,d:3.8,a:[14.6,-14.6],b:[15.4,-13.6],f:[1,0]}],Cr=n=>Sn.findIndex(t=>Math.abs(n.x-t.x)<t.w/2&&Math.abs(n.z-t.z)<t.d/2&&n.y<1),Sh=(n,t,e,i)=>t>n.x0-i&&t<n.x1+i&&e>n.z0-i&&e<n.z1+i,Oi=(n,t,e,i=.3)=>{let s=99;for(let r of xo)r.y0>e+.01&&Sh(r,n,t,i)&&(s=Math.min(s,r.y0-e));return s};function Rr(n,t){let e=1,i=[t[0]-n[0],t[1]-n[1],t[2]-n[2]];for(let s of xo){let r=0,o=e,a=!0;for(let[l,c,f]of[[0,s.x0,s.x1],[1,s.y0,s.y1],[2,s.z0,s.z1]]){if(Math.abs(i[l])<1e-6){if(n[l]<c||n[l]>f){a=!1;break}continue}let h=(c-n[l])/i[l],p=(f-n[l])/i[l];if(h>p&&([h,p]=[p,h]),r=Math.max(r,h),o=Math.min(o,p),r>o){a=!1;break}}a&&r<e&&(e=r)}return e}var Xx=7.6,qx=3,$x=6.4,Yx=18,zf=.24,Ba=(n,t)=>({x:n,z:t,y:0,vx:0,vy:0,vz:0,stand:0,h:Fs,face:1,flip:0,air:!1,yaw:0,roll:0,noise:0,still:0,near:null,big:1});function Oa(n,t,e=0,i=0,s=0,r=!1){n.noise=0;let o=Oi(n.x,n.z,n.y)<2*ci*n.big+.04;n.flip>0&&(n.flip=Math.max(0,n.flip-t),s=0);let a=Math.hypot(e,i)||1,l=s>.72&&!o,c=l?Xx*(n.fast?1.08:1):qx*Math.min(1,s*1.5),f=n.air?2.2:l?6:9,h=1-Math.exp(-f*t);n.vx+=((s?e/a*c:0)-n.vx)*h,n.vz+=((s?i/a*c:0)-n.vz)*h;let p=Math.hypot(n.vx,n.vz);n.stand+=((l||p>4&&!o?1:0)-n.stand)*(1-Math.exp(-(o?30:11)*t)),o&&n.stand<.5&&(n.stand=0),n.h=Fs+(2*ci*n.big-Fs)*(n.stand>.4?1:0),r&&!n.air&&!n.flip&&(n.vy=$x,n.air=!0),n.vy-=Yx*t,n.y+=n.vy*t,n.x+=n.vx*t,n.z+=n.vz*t;let d=ci*.86*n.big,g=0;for(let y=0;y<2;y++)for(let m of xo){if(n.y>=m.y1-zf||n.y+n.h<=m.y0)continue;let u=Math.max(m.x0,Math.min(n.x,m.x1)),w=Math.max(m.z0,Math.min(n.z,m.z1)),_=n.x-u,x=n.z-w,I=Math.hypot(_,x);if(!(I>=d)){if(m.y0>.4&&n.y<m.y0&&n.h>1&&n.vy>0&&I<.01){n.y=m.y0-n.h,n.vy=0;continue}if(I>.001){n.x=u+_/I*d,n.z=w+x/I*d;let E=(n.vx*_+n.vz*x)/I;E<0&&(n.vx-=E*_/I,n.vz-=E*x/I)}else{let E=[[n.x-m.x0,-1,0],[m.x1-n.x,1,0],[n.z-m.z0,0,-1],[m.z1-n.z,0,1]].sort((L,A)=>L[0]-A[0])[0];n.x+=E[1]*(E[0]+d),n.z+=E[2]*(E[0]+d)}}}n.x=Math.max(-$e.x+d,Math.min($e.x-d,n.x)),n.z=Math.max(-$e.z+d,Math.min($e.z-d,n.z));for(let y of xo)Sh(y,n.x,n.z,d*.5)&&(y.y1<=n.y+zf+Math.max(0,-n.vy*t)?g=Math.max(g,y.y1):n.vy>0&&y.y0>=n.y&&n.y+n.h>y.y0&&(n.vy=0,n.y=y.y0-n.h));if(n.y<=g?(n.air&&n.vy<-3&&(n.noise=Math.max(n.noise,.8),n.land=!0),n.y=g,n.vy=0,n.air=!1):n.y>g+.05&&(n.air=!0),p>.3&&(s||p>1)){let m=Math.atan2(n.vx,n.vz)-n.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),n.turn=m,n.yaw+=m*(1-Math.exp(-14*t))}else n.turn=0;return n.roll+=p*t/(ci*n.big),n.stand>.5&&p>4&&!n.air&&(n.noise=Math.max(n.noise,.55)),n.still=p<.35?n.still+t:0,n}var Ae=$e.x*2,Fi=$e.z*2,kf=(n,t,e)=>{let i=new Uint8Array(Ae*Fi);for(let s=0;s<Ae;s++)for(let r=0;r<Fi;r++){let o=s-$e.x+.5,a=r-$e.z+.5;i[r*Ae+s]=Math.abs(o)>$e.x-n||Math.abs(a)>$e.z-n||xo.some(l=>l.y0<e&&l.y1>t&&Sh(l,o,a,n))?1:0}return i},Zx=n=>{let t=Math.floor(6+$e.z)*Ae+Math.floor(5+$e.x),e=new Uint8Array(Ae*Fi),i=[t];for(e[t]=1;i.length;){let s=i.pop(),r=s%Ae,o=Math.floor(s/Ae);for(let[a,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=r+a,f=o+l,h=f*Ae+c;c<0||f<0||c>=Ae||f>=Fi||n[h]||e[h]||(e[h]=1,i.push(h))}}return n.map((s,r)=>s||!e[r]?1:0)},Kx=Zx(kf(1.9,.7,11)),Nf=kf(.55,.3,.5),ka=(n,t)=>[Math.max(0,Math.min(Ae-1,Math.floor(n+$e.x))),Math.max(0,Math.min(Fi-1,Math.floor(t+$e.z)))],Ff=(n,t,e)=>{let[i,s]=ka(t,e);if(!n[s*Ae+i])return[t,e];let r=null,o=1e9;for(let a=0;a<Ae*Fi;a++)if(!n[a]){let l=a%Ae-$e.x+.5,c=Math.floor(a/Ae)-$e.z+.5,f=(l-t)**2+(c-e)**2;f<o&&(o=f,r=[l,c])}return r},jx=(n,t,e)=>{let i=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.ceil(i*2);for(let r=0;r<=s;r++){let[o,a]=ka(t[0]+(e[0]-t[0])*r/(s||1),t[1]+(e[1]-t[1])*r/(s||1));if(n[a*Ae+o])return!1}return!0};function wh(n,t,e,i,s){let r=Ff(n,t,e),o=Ff(n,i,s),[a,l]=ka(...r),[c,f]=ka(...o),h=l*Ae+a,p=f*Ae+c,d=new Float32Array(Ae*Fi).fill(1e9),g=new Int32Array(Ae*Fi).fill(-1),y=[h];d[h]=0;let m=x=>Math.hypot(x%Ae-c,Math.floor(x/Ae)-f);for(;y.length;){let x=0;for(let A=1;A<y.length;A++)d[y[A]]+m(y[A])<d[y[x]]+m(y[x])&&(x=A);let I=y.splice(x,1)[0];if(I===p)break;let E=I%Ae,L=Math.floor(I/Ae);for(let A=-1;A<2;A++)for(let v=-1;v<2;v++){if(!A&&!v)continue;let b=E+A,R=L+v;if(b<0||R<0||b>=Ae||R>=Fi||n[R*Ae+b]||n[L*Ae+b]||n[R*Ae+E])continue;let O=R*Ae+b,D=d[I]+Math.hypot(A,v);D<d[O]-1e-6&&(d[O]>1e8&&y.push(O),d[O]=D,g[O]=I)}}if(g[p]<0&&p!==h)return[];let u=[];for(let x=p;x!==h&&x>=0;x=g[x])u.unshift([x%Ae-$e.x+.5,Math.floor(x/Ae)-$e.z+.5]);u.length&&(u[u.length-1]=o);let w=[],_=r;for(let x=0;x<u.length;){let I=x;for(let E=u.length-1;E>x;E--)if(jx(n,_,u[E])){I=E;break}w.push(u[I]),_=u[I],x=I+1}return w}var Dn=(n,t)=>n+Math.random()*(t-n),Fa=(n,t,e)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n))*e,Th=(n,t)=>({x:n,z:t,yaw:Math.PI/2,head:0,v:0,st:"look",t:1.2,way:[],m:0,see:!1,hunt:null,last:null,zone:null,vac:!1,vt:0,hx:0,hz:0,suck:!1,cd:{vac:24,sit:18},nag:0,camp:Sn.map(()=>0),time:0,ev:[]}),Qx=n=>1+Math.min(.7,n/260);function Of(n,t,e=27){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s);if(r>e||n.st==="sit"&&r>9)return 0;let o=Math.atan2(i,s)-n.yaw-n.head,a=Math.abs(Math.atan2(Math.sin(o),Math.cos(o)));if(a>.95&&r>2.6||n.st==="vac"&&a>.5&&r>5)return 0;let l=t.y+t.h*.75;return Rr([n.x,Wx,n.z],[t.x,l,t.z])>.985?1:0}var li=(n,t,e)=>{n.way=wh(Kx,n.x,n.z,t,e)},fs=(n,t,e)=>{if(!n.way.length)return n.v+=(0-n.v)*Math.min(1,t*8),!0;let[i,s]=n.way[0],r=i-n.x,o=s-n.z,a=Math.hypot(r,o);if(a<.35)return n.way.shift(),!n.way.length;let l=Math.atan2(r,o),c=Math.abs(Math.atan2(Math.sin(l-n.yaw),Math.cos(l-n.yaw)));n.yaw=Fa(n.yaw,l,1-Math.exp(-6*t)),n.v+=(e*(c>1?.25:1)-n.v)*Math.min(1,t*5);let f=Math.min(a,n.v*t);return n.x+=r/a*f,n.z+=o/a*f,!1},Ne=(n,t,e=0)=>{n.st=t,n.t=e,t!=="vac"&&(n.suck=!1),n.ev.push(t)};function Eh(n,t,e,i,s=18){if(n.time<4||n.see||!["walk","look","sit"].includes(n.st)||Math.hypot(t-n.x,e-n.z)>(n.st==="sit"?s*.5:s))return 0;n.fool=(n.fool||0)+1;let r=n.fool>2.4;return r&&(n.fool=0),n.last=r?[i.x,i.z]:[t,e],n.way=[],Ne(n,"hear",.9),r?2:1}var bh=16;function Bf(n,t,e,i=[]){n.time+=t,n.fool=Math.max(0,(n.fool||0)-t/14);let s=Qx(n.time),r=Math.hypot(e.x-n.x,e.z-n.z),o=Cr(e);for(let d=0;d<Sn.length;d++)n.camp[d]=Math.max(0,n.camp[d]+(d===o?t:-t*.35));for(let d in n.cd)n.cd[d]-=t;!n.spot||Math.hypot(e.x-n.spot[0],e.z-n.spot[1])>4?n.spot=[e.x,e.z,0]:n.spot[2]+=t,["walk","look","sit"].includes(n.st)&&n.time>9&&(o>=0&&n.camp[o]>bh/s?(n.zone=o,n.cd.vac=30/s,n.way=[],li(n,17.4,-1.2),Ne(n,"fetch")):o<0&&n.spot[2]>bh*1.3/s&&!(n.nag>0)&&(n.last=[e.x,e.z],n.way=[],n.nag=6,Ne(n,"hear",.9))),n.nag-=t;let a=Of(n,e)||(o<0&&n.spot[2]>bh*2/s&&r<13&&Oi(e.x,e.z,e.y,.1)>=6?1:0);n.see=!!a;let l=n.st==="chase"||n.st==="grab";if(a){let d=e.still>.4?.42:e.stand>.5?1.15:.6,g=e.face<0?.55:1;n.m=Math.min(1,n.m+t*(n.time<9?.3:1.5)*s*Math.max(.28,Math.min(1.2,1.3-r/20))*d*g)}else n.m=Math.max(0,n.m-t*(l?.12:.32));let c=(n.st==="fetch"||n.vac)&&n.zone===o&&n.st!=="back";if(n.st!=="chase"&&n.st!=="spot"&&n.st!=="grab"&&!c&&n.m>=1?(n.by=0,n.hunt=e,n.vac=!1,n.last=[e.x,e.z],n.way=[],Ne(n,"spot",.75)):(n.st==="walk"||n.st==="look"||n.st==="sit")&&n.time>9&&e.noise&&r<(n.st==="sit"?6:e.noise>.7?13:9.5)&&!a?(n.last=[e.x,e.z],n.way=[],Ne(n,"hear",.9)):(n.st==="walk"||n.st==="look")&&n.m>.4&&a&&(n.last=[e.x,e.z],n.way=[],Ne(n,"hear",.7)),(n.st==="walk"||n.st==="look")&&n.time>14){for(let d of i)if(!d.gone&&!d.cover&&Math.hypot(d.x-n.x,d.z-n.z)<11&&Of(n,d)){n.hunt=d,n.last=[d.x,d.z],n.t2=6,Ne(n,"grab",0);break}}let f=(d,g,y=5)=>{n.yaw=Fa(n.yaw,Math.atan2(d-n.x,g-n.z),1-Math.exp(-y*t))};n.t-=t;let h=0,p=()=>{let d=n.camp.reduce((u,w,_)=>w>n.camp[u]?_:u,0),g=Math.random();if(n.cd.vac<0&&(n.camp[d]>16||g<.4)){n.zone=n.camp[d]>5?d:Math.floor(Math.random()*Sn.length),n.cd.vac=30/s,li(n,17.4,-1.2),Ne(n,"fetch");return}if(n.cd.sit<0&&g>.72){n.cd.sit=48,li(n,(Math.random()<.5?-1:1)*3.2,-7.6),Ne(n,"tosit");return}if(n.time<9){li(n,Dn(10,14),Dn(4,8)),Ne(n,"walk");return}let y=Dn(-19,19),m=Dn(-10,13);Math.random()<Math.min(.55,.22+n.time/400)&&(y=e.x+Dn(-7,7),m=e.z+Dn(-7,7)),li(n,y,m),Ne(n,"walk")};switch(n.st){case"walk":h=Math.sin(n.time*1.3)*.5,fs(n,t,5.4*s)&&Ne(n,"look",Dn(1.6,2.8));break;case"look":n.v=0,h=Math.sin(n.time*2.2)*.95,n.t<0&&p();break;case"hear":n.v=0,f(...n.last,4),n.t<0&&(li(n,...n.last),Ne(n,"check"));break;case"check":(fs(n,t,6.2*s)||Math.hypot(n.last[0]-n.x,n.last[1]-n.z)<3.4)&&(n.way=[],Ne(n,"look",2.2));break;case"spot":n.v=0,f(e.x,e.z,9),n.last=[e.x,e.z],n.t<0&&(n.t2=0,n.rt=0,Ne(n,"chase"));break;case"chase":{let d=Oi(e.x,e.z,e.y,.1)<6;if(a&&!(d&&(r<4.5||n.v<3))?(n.last=[e.x,e.z],n.t2=0):n.t2+=t,n.rt-=t,n.rt<0&&(n.rt=.3,li(n,...n.last)),(fs(n,t,Math.min(8.6,7.2*s))||r<3)&&f(...n.last,8),n.by=r<11&&!d&&a&&n.v<3?(n.by||0)+t:0,(r<2.3||n.by>(r<4.8?.6:1.8))&&!d&&a&&e.y<5)return"hand";if(n.t2>1.8){n.way=[],n.m=.2;let g=Cr(e);g>=0&&(n.camp[g]>7||n.cd.vac<18&&Math.random()<.5)?(n.zone=g,n.cd.vac=30/s,li(n,17.4,-1.2),n.ev.push("lost"),Ne(n,"fetch")):(n.ev.push("lost"),Ne(n,"look",2.6))}break}case"grab":{let d=n.hunt;n.t2-=t,n.rt=(n.rt||0)-t,n.rt<0&&(n.rt=.3,li(n,d.x,d.z)),fs(n,t,6.8*s);let g=Math.hypot(d.x-n.x,d.z-n.z);d.cover||n.t2<0||d.gone?(n.way=[],Ne(n,"look",1.6)):g<2.3&&(d.gone=!0,n.way=[],n.ev.push(["got",d]),Ne(n,"bend",1.3));break}case"bend":n.v=0,n.t<0&&Ne(n,"look",1);break;case"fetch":if(fs(n,t,5.8*s)){n.vac=!0;let d=Sn[n.zone];n.pt=0,li(n,...d.a),Ne(n,"carry")}break;case"carry":fs(n,t,5.4*s)&&(n.vt=0,n.arm=3.4,Ne(n,"vac",9));break;case"vac":{let d=Sn[n.zone],g=o===n.zone;n.vt+=t;let y=Math.min(1,n.vt/8.5),m=(1-Math.cos(y*Math.PI*2))/2,u=(A,v,b)=>Math.max(Math.min(A,v),Math.min(Math.max(A,v),b)),w=g?u(d.a[0],d.b[0],e.x):d.a[0]+(d.b[0]-d.a[0])*m,_=g?u(d.a[1],d.b[1],e.z):d.a[1]+(d.b[1]-d.a[1])*m,x=Math.hypot(w-n.x,_-n.z)||1,I=Math.min(x,(g?4.2:6)*t);n.x+=(w-n.x)/x*I,n.z+=(_-n.z)/x*I,n.v=1;let E=g?Math.atan2(e.x-n.x,e.z-n.z):Math.atan2(d.f[0],d.f[1]);n.yaw=Fa(n.yaw,E,1-Math.exp(-(g?3:7)*t));let L=g?Math.min(12,Math.hypot(e.x-n.x,e.z-n.z)):4.6+Math.sin(n.vt*3.1)*1.7;n.arm+=Math.max(-5*t,Math.min((2.2+n.vt*.25)*s*t,L-n.arm)),n.suck=!0,n.t<0&&(!g||n.vt>22)&&(n.suck=!1,n.camp[n.zone]=0,li(n,17.4,-1.2),Ne(n,"back"));break}case"back":fs(n,t,5.4*s)&&(n.vac=!1,Ne(n,"look",1.4));break;case"tosit":fs(n,t,5)&&Ne(n,"sit",Dn(7,11));break;case"sit":n.v=0,n.yaw=Fa(n.yaw,0,1-Math.exp(-5*t)),h=Math.sin(n.time*.7)*.3,n.t<0&&Ne(n,"look",1.2);break}if(n.head+=(h-n.head)*(1-Math.exp(-6*t)),n.vac){let d=n.st==="vac"?n.arm:3.4;if(n.hx=n.x+Math.sin(n.yaw)*d,n.hz=n.z+Math.cos(n.yaw)*d,n.reach=d,n.suck){let g=n.hx-e.x,y=n.hz-e.z,m=Math.hypot(g,y);if(m<4.4&&e.y<1.5){let u=30*(1-m/4.4);if(e.vx+=g/m*u*t,e.vz+=y/m*u*t,e.pull=1-m/4.4,m<.95)return"vac"}else e.pull=0}else e.pull=0}else e.pull=0;return null}var Vf=(n,t)=>{let e=Sn[t%Sn.length],i=Ba(e.x+Dn(-1,1)*e.w*.3,e.z+Dn(-1,1)*e.d*.25);return Object.assign(i,{k:n,way:[],t:Dn(4,16),cover:!0,gone:!1})};function Hf(n,t,e){if(n.gone)return;if(n.cover=Oi(n.x,n.z,n.y,.1)<6,n.t-=t,n.hurt>0){n.hurt-=t,Oa(n,t);return}let i=e.hunt===n&&e.st==="grab";if(i&&!n.run){n.run=!0;let a=Sn.map(l=>[Math.hypot(l.x-n.x,l.z-n.z),l]).sort((l,c)=>l[0]-c[0])[0][1];n.way=wh(Nf,n.x,n.z,a.x,a.z)}if(i||(n.run=!1),!n.way.length&&n.t<0&&!e.suck){n.t=Dn(9,22);let a=Sn[Math.floor(Math.random()*Sn.length)];n.way=wh(Nf,n.x,n.z,a.x+Dn(-.35,.35)*a.w,a.z+Dn(-.3,.3)*a.d)}let s=0,r=0,o=0;n.way.length&&(s=n.way[0][0]-n.x,r=n.way[0][1]-n.z,Math.hypot(s,r)<.5?n.way.shift():o=n.run?.9:.6),Oa(n,t,s,r,o)}var vo=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new tn(i);return s.colorSpace=ge,s.anisotropy=8,s};function Gf(n,t){let e=(v,b={})=>new ne({color:v,roughness:.8,...b}),i=e("#5b3622",{roughness:.55}),s=e("#33201a",{roughness:.6}),r=e("#1f6450",{roughness:.95}),o=e("#2a7a62",{roughness:.95}),a=e("#a5492f",{roughness:.95}),l=e("#bb5a3c",{roughness:.95}),c=e("#ecdcb8"),f=e("#0c1f19",{roughness:.35}),h=e("#2f7a50",{roughness:.7,side:2}),p=e("#b88a55",{roughness:.95,side:2}),d=new Qt;n.add(d);let g=(v,b,R,O,D,F=d)=>{let Z=new zt(v,b);return Z.position.set(R,O,D),Z.castShadow=Z.receiveShadow=!0,F.add(Z),Z},y=(v,b,R,O,D,F,Z,k=0,st=d)=>g(k?new Ns(O,Z-F,D,3,k):new te(O,Z-F,D),v,b,(F+Z)/2,R,st),m=(v,b,R,O,D,F,Z,k=24)=>g(new $t(D,F,Z,k),v,b,R,O),u=vo(1024,1024,(v,b)=>{for(let R=0;R<8;R++){let O=R*397%700;for(let D=-1;D<2;D++){let F=O+D*700;v.fillStyle=`hsl(${22+(R*7+D*5)%6},${40+R*13%9}%,${26+(R*5+D*3+9)%5*1.7}%)`,v.fillRect(R*128,F,128,700);for(let Z=0;Z<26;Z++){v.strokeStyle=`rgba(${Z%2?"20,8,2":"230,170,110"},.10)`,v.lineWidth=1+Math.random()*2,v.beginPath();let k=R*128+Math.random()*128;v.moveTo(k,F),v.bezierCurveTo(k+6,F+230,k-6,F+460,k+3,F+700),v.stroke()}v.fillStyle="rgba(12,5,2,.75)",v.fillRect(R*128,F,128,3)}v.fillStyle="rgba(12,5,2,.75)",v.fillRect(R*128,0,3,b)}});u.wrapS=u.wrapT=ni,u.repeat.set(3,2.4);let w=new zt(new Je($e.x*2,$e.z*2),new ne({map:u,roughness:.42,metalness:.05}));w.rotation.x=-Math.PI/2,w.receiveShadow=!0,d.add(w);let _=vo(1024,680,(v,b,R)=>{v.fillStyle="#7d2f24",v.fillRect(0,0,b,R);for(let[D,F,Z]of[[22,"#e2b862",10],[46,"#e2b862",3],[78,"#1f5a47",26]])v.strokeStyle=F,v.lineWidth=Z,v.strokeRect(D,D,b-D*2,R-D*2);v.save(),v.translate(b/2,R/2);for(let D=0;D<36;D++)v.rotate(Math.PI/18),v.fillStyle=D%2?"rgba(226,184,98,.8)":"rgba(236,220,184,.22)",v.beginPath(),v.moveTo(-5,-92),v.lineTo(0,-190),v.lineTo(5,-92),v.fill();v.strokeStyle="#e2b862",v.lineWidth=5;for(let D of[80,205])v.beginPath(),v.arc(0,0,D,0,7),v.stroke();v.restore();let O=v.getImageData(0,0,b,R);for(let D=0;D<O.data.length;D+=4){let F=(Math.random()-.5)*30;O.data[D]+=F,O.data[D+1]+=F,O.data[D+2]+=F}v.putImageData(O,0,0)}),x=new zt(new te(18,.05,12),[c,c,new ne({map:_,roughness:1}),c,c,c]);x.position.set(0,.012,-2),x.receiveShadow=!0,d.add(x);let I=vo(512,1024,(v,b,R)=>{v.fillStyle="#1b4b3c",v.fillRect(0,0,b,R),v.strokeStyle="rgba(226,184,98,.13)",v.lineWidth=3;for(let O=-1;O<9;O++)for(let D=0;D<4;D++){v.save(),v.translate(D*128+(O%2?64:0)+32,O*82+40);for(let F of[38,28,18])v.beginPath(),v.arc(0,0,F,Math.PI,0),v.stroke();v.restore()}v.fillStyle="#3d251a",v.fillRect(0,690,b,R-690),v.fillStyle="#e2b862",v.fillRect(0,684,b,7),v.strokeStyle="rgba(0,0,0,.45)",v.lineWidth=6,v.strokeRect(34,740,b-68,190),v.strokeStyle="rgba(226,184,98,.3)",v.lineWidth=2,v.strokeRect(42,748,b-84,174),v.fillStyle="#28170f",v.fillRect(0,968,b,56)});I.wrapS=ni;let E=(v,b,R,O)=>{let D=I.clone();D.needsUpdate=!0,D.repeat.set(v/11,1);let F=new zt(new Je(v,22),new ne({map:D,roughness:.9}));F.position.set(b,11,R),F.rotation.y=O,F.receiveShadow=!0,d.add(F)};E(44,0,-17,0),E(44,0,17,Math.PI),E(34,-22,0,Math.PI/2),E(34,22,0,-Math.PI/2);{let v=new zt(new Je(44,34),e("#14382d"));v.rotation.x=Math.PI/2,v.position.y=22,d.add(v)}let L=(v,b,R,O,D,F=.5,Z=t)=>{for(let k of[-1,1])for(let st of[-1,1])m(Z,v+k*(R/2-F),D/2,b+st*(O/2-F),F*.5,F*.36,D,14)};L(0,-13.5,16,6.4,1.5),y(r,0,-13.5,15.6,6.4,1.5,2.7,.18);for(let v of[-3.3,3.3])y(o,v,-12.7,6.5,4.7,2.6,4.4,.5);y(r,0,-15.8,15.8,1.7,1.5,8.4,.5);for(let v of[-3.4,3.4])y(o,v,-14.7,6.5,1.2,4.2,7.7,.5);for(let v of[-7.3,7.3])y(r,v,-13.5,1.5,6.4,1.5,6,.6);y(l,5,-13.4,2.6,.9,4.4,7,.4).rotation.set(-.3,-.3,.1),y(c,-5.2,-13.5,2.4,.9,4.4,6.8,.4).rotation.set(-.3,.35,-.08),L(14.6,-8,7,7,1.4),y(a,14.6,-8,6.8,7,1.4,2.6,.18),y(l,13.9,-8,5.4,4.6,2.5,4.2,.45),y(a,17.4,-8,1.5,6.8,1.4,8,.6);for(let v of[-10.9,-5.1])y(a,14.5,v,6.7,1.2,1.4,5.6,.5);L(0,-2.6,9.6,4.8,3,.5,i),y(i,0,-2.6,9.6,4.8,3,3.4,.12),y(t,0,-2.6,9.7,4.9,3.12,3.2),m(c,2.6,3.85,-2.4,.55,.42,.9);{let v=g(new Me(.28,.08,10,24),c,3.2,3.85,-2.4);v.rotation.y=0}y(f,-2.2,-2.9,1.1,2.6,3.4,3.62,.1),L(0,15,15,3.6,.62,.7),y(i,0,15,15,3.6,.62,4.2,.1);for(let v of[-5,0,5])y(s,v,13.17,4.4,.08,1,3.8),g(new Ke(.16,14,10),t,v,2.4,13.05);y(f,0,15.6,11.5,.5,4.6,10.8,.15),y(t,0,15.6,3,1.4,4.2,4.4);{let v=vo(512,280,(R,O,D)=>{let F=R.createRadialGradient(256,140,20,256,140,300);F.addColorStop(0,"#2d6f5a"),F.addColorStop(1,"#071a15"),R.fillStyle=F,R.fillRect(0,0,O,D),R.fillStyle="#e9c878",R.font="900 44px serif",R.textAlign="center",R.fillText("MURDER GENTLE",256,155)}),b=new zt(new Je(11,5.7),new ne({map:v,emissive:"#fff",emissiveMap:v,emissiveIntensity:.7,roughness:.3}));b.position.set(0,7.7,15.33),b.rotation.y=Math.PI,d.add(b)}L(20.2,7,3.4,9,.62,.6),y(i,20.2,7,3.4,9,.62,6,.1);for(let v of[4.9,9.1])for(let b of[1,3.4])y(s,18.47,v,.08,3.7,b,b+2.1),g(new Ke(.15,14,10),t,18.37,b+1.05,v);y(s,-21.7,-7,.3,11,0,15);for(let v of[-12.4,-1.6])y(i,-20.2,v,3.4,.3,0,15);for(let v of[0,3.6,7.2,10.8,14.7])y(i,-20.2,-7,3.4,11,v,v+.4);{let b=new yr(new te(1,1,1),new ne({roughness:.75}),100),R=new Ze,O=["#7d2f24","#1f5a47","#c99b46","#22384a","#d9c69c","#4a2b3c"].map(F=>new ee(F)),D=0;for(let F=0;F<4;F++){let Z=-12.1;for(;Z<-2.2&&D<100;){let k=.28+D*37%10/22,st=2+D*53%10/9;(D*7+F)%11!==3?(R.position.set(-19.9,F*3.6+.4+st/2,Z+k/2),R.scale.set(2.2,st,k*.93),R.updateMatrix(),b.setMatrixAt(D,R.matrix),b.setColorAt(D,O[(D*5+F)%6])):(R.scale.setScalar(0),R.updateMatrix(),b.setMatrixAt(D,R.matrix)),Z+=k,D++}}b.count=D,b.castShadow=!0,d.add(b)}m(i,20,2.4,-15,.3,.38,4.8),m(t,20,.1,-15,1.1,1.15,.2,36),m(i,20,5,-15,1.7,1.7,.4,40);let A=new Qt;A.position.set(20,5.2,-15),A.rotation.y=-.75,d.add(A);{let v=e("#e39a86",{roughness:.3});g(new Ke(1,28,20),v,0,1.15,0,A).scale.set(.95,.85,1.15);let R=m(v,0,0,0,.34,.38,.4);A.add(R),R.position.set(0,1.1,1.2),R.rotation.x=Math.PI/2;for(let O of[-1,1]){g(new Ke(.09,12,8),f,O*.36,1.42,.93,A),g(new Ke(.06,10,8),f,O*.13,1.1,1.41,A);let D=g(new ns(.24,.42,14),v,O*.45,1.98,.5,A);D.rotation.z=-O*.35;for(let F of[-.55,.55]){let Z=m(v,0,0,0,.2,.18,.5);A.add(Z),Z.position.set(O*.45,.25,F)}}g(new te(.14,.05,.75),f,0,1.99,-.05,A)}m(c,-19.6,1.5,-15,1.5,1.1,3,32),m(s,-19.6,2.95,-15,1.35,1.35,.1,32);for(let v=0;v<11;v++){let b=v*2.4,R=g(new Ke(1,14,8),h,-19.6+Math.cos(b)*(.7+v*.09),5+v%5*1.15,-15+Math.sin(b)*(.6+v*.05));R.scale.set(.75,1.9,.12),R.rotation.set(Math.sin(b)*.6,-b,-Math.cos(b)*.6)}m(h,-19.6,4.6,-15,.09,.12,3.6,8),m(t,10.4,.15,-15.2,.9,.95,.3,36),m(t,10.4,6,-15.2,.12,.12,12,12);{let v=g(new $t(1.1,1.9,2.6,36,1,!0),e("#f3dca6",{emissive:"#ffcf80",emissiveIntensity:.9,side:2}),10.4,12.4,-15.2);v.castShadow=!1;let b=new rs("#ffce85",160,30,2);b.position.set(10.4,11,-14),n.add(b)}y(p,-18.8,12.6,.15,5.2,0,4);for(let v of[10.1,15.1])y(p,-16.2,v,5.4,.12,0,4);y(p,-16.2,12.6,5.4,5.2,4,4.12);for(let[v,b]of[[9.5,.9],[15.7,-.9]]){let R=y(p,-13,v,1.6,.1,0,4);R.rotation.y=b}{let v=vo(256,128,R=>{R.fillStyle="#b88a55",R.fillRect(0,0,256,128),R.fillStyle="#4b2d14",R.font="900 44px sans-serif",R.textAlign="center",R.fillText("\u4E0D\u8981\u6253\u958B",128,78)}),b=new zt(new Je(4,2),new ne({map:v,roughness:.95}));b.position.set(-16.2,2.1,10.02),b.rotation.y=Math.PI,d.add(b)}y(e("#22384a"),11.8,12.8,3.4,2.6,.1,.65),y(c,11.85,12.8,3.3,2.45,.02,.6);{let v=y(e("#7d2f24"),12,12.7,2.8,2.1,.75,1.4,.04);v.rotation.y=.12}for(let[v,b,R]of[[-11.9,-13,.08],[-9.9,-12.7,-.1]]){let O=new Qt;O.position.set(v,0,b),O.rotation.y=R,d.add(O),y(s,0,0,1.4,3.3,0,.22,.1,O),g(new Ke(1,20,12,0,6.3,0,1.57),o,0,.2,-.75,O).scale.set(.72,.62,.9)}return y(s,-21.9,5,.3,7.4,0,15),y(i,-21.75,5,.3,6.4,0,14.4),g(new Ke(.35,18,12),t,-21.3,6.6,7.4),y(e("#4d5b3a",{roughness:1}),-18.7,5,3.6,5,0,.05),y(f,21.6,-1.2,.6,1.6,0,.3),y(f,21.8,-1.2,.3,.8,0,8),{g:d,pig:A}}function Wf(n){let t=new Qt,e=new Qt,i=new ne({color:"#a8432f",roughness:.35}),s=new ne({color:"#14231e",roughness:.4}),r=new ne({color:"#cfd6d2",metalness:.9,roughness:.3}),o=(f,h,p,d,g,y)=>{let m=new zt(f,h);return m.position.set(p,d,g),m.castShadow=!0,y.add(m),m};o(new Ns(3.4,.55,1.3,3,.2),i,0,.42,0,e),o(new te(3.1,.16,1.1),s,0,.13,.05,e),o(new te(3.2,.08,.1),n,0,.45,.64,e);let a=o(new $t(.17,.17,1,14),r,0,0,0,t),l=o(new $t(.62,.62,2,24),i,0,0,0,t),c=o(new $t(.64,.64,.3,24),n,0,0,0,t);return t.add(e),t.head=e,t.tube=a,t.body=l,t.cap=c,t}var Xf=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n/2);let i=new tn(e);return i.colorSpace=ge,i},Jx=new G(0,1,0),tv=new G(0,0,1);function qf(n,t){let e=new Qt;n.add(e);let i=new xi,s=[],r=new Map,o=new vr(new Es({map:Xf(128,(E,L)=>{E.translate(L,L);let A=E.createRadialGradient(0,0,2,0,0,L);A.addColorStop(0,"#fffbe6"),A.addColorStop(.35,"#ffc655"),A.addColorStop(1,"rgba(255,110,30,0)"),E.fillStyle=A,E.beginPath();for(let v=0;v<18;v++){let b=v*Math.PI/9,R=v%2?L*.38:L*(v%4?.72:1);E.lineTo(Math.cos(b)*R,Math.sin(b)*R)}E.fill()}),transparent:!0,depthWrite:!1,blending:Bn}));o.visible=!1,e.add(o);let a=0,l=Array.from({length:6},()=>{let E=new zt(new $t(.045,.02,1.5,8),new nn({color:"#ffe9a8"}));return E.visible=!1,e.add(E),E}),c=Xf(64,(E,L)=>{E.translate(L,L),E.fillStyle="rgba(226,184,98,.55)",E.beginPath();for(let A=0;A<14;A++){let v=A*Math.PI/7,b=L*(A%2?.62:.95);E.lineTo(Math.cos(v)*b,Math.sin(v)*b)}E.fill(),E.fillStyle="#120b07",E.beginPath(),E.arc(0,0,L*.45,0,7),E.fill()}),f=new nn({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),h=new Xe(.17,16),p=Array.from({length:40},()=>{let E=new zt(h,f);return E.visible=!1,e.add(E),E}),d=0,g=0,y=90,m=new Float32Array(y*3).fill(-50),u=Array.from({length:y},()=>[0,0,0,0]),w=new Be;w.setAttribute("position",new Qe(m,3));let _=new gi(w,new ii({color:"#ffd27a",size:.13,transparent:!0,depthWrite:!1,blending:Bn}));_.frustumCulled=!1,e.add(_);let x=0,I=(E,L,A=12)=>{for(let v=0;v<A;v++){let b=x++%y;m[b*3]=E.x,m[b*3+1]=E.y,m[b*3+2]=E.z;let R=2+Math.random()*4;u[b]=[L.x*R+(Math.random()-.5)*4,L.y*R+Math.random()*3,L.z*R+(Math.random()-.5)*4,.35+Math.random()*.3]}};return{fire(E,L,A,v){i.set(E,L),i.far=60;let b=null;for(let[Z,k]of[[t.g,"room"],...A]){let st=i.intersectObject(Z,!0).find(J=>J.object.visible);st&&(!b||st.distance<b.h.distance)&&(b={h:st,k})}let R=b?b.h.point.clone():E.clone().addScaledVector(L,40),O=E.distanceTo(R),D=l[g++%l.length];D.quaternion.setFromUnitVectors(Jx,L),D.scale.y=Math.min(1,O/1.6),D.visible=!0,o.position.copy(E),o.material.rotation=Math.random()*6.28,a=.09;let F=b&&b.h.face?b.h.face.normal.clone().transformDirection(b.h.object.matrixWorld):L.clone().negate();F.dot(L)>0&&F.negate();for(let Z=s.length;Z--;)s[Z].m===D&&s.splice(Z,1);s.push({m:D,from:E.clone(),dir:L.clone(),L:O,d:0,done(){if(b){if(I(R,F,b.k==="room"?12:18),b.k==="room"){let Z=p[d++%p.length];Z.position.copy(R).addScaledVector(F,.012),Z.quaternion.setFromUnitVectors(tv,F),Z.visible=!0;let k=b.h.object;!k.isInstancedMesh&&k.geometry.type!=="PlaneGeometry"&&!r.has(k)&&r.set(k,{p:k.position.clone(),t:0,d:L.clone()})}v(b.k,R)}}})},tick(E){a>0&&(a-=E,o.visible=a>0,o.scale.setScalar(.7+a*9));for(let A=s.length;A--;){let v=s[A];v.d+=E*75,v.d>=v.L?(v.m.visible=!1,s.splice(A,1),v.done()):v.m.position.copy(v.from).addScaledVector(v.dir,Math.max(.4,v.d-.4))}for(let[A,v]of r)v.t+=E,v.t>.4?(A.position.copy(v.p),r.delete(A)):A.position.copy(v.p).addScaledVector(v.d,Math.sin(v.t*48)*.1*(1-v.t/.4));let L=!1;for(let A=0;A<y;A++){let v=u[A];v[3]<=0||(L=!0,v[3]-=E,v[1]-=14*E,m[A*3]+=v[0]*E,m[A*3+1]=Math.max(.03,m[A*3+1]+v[1]*E),m[A*3+2]+=v[2]*E,v[3]<=0&&(m[A*3+1]=-50))}L&&(w.attributes.position.needsUpdate=!0)},clear(){s.length=0;for(let E of[...l,...p])E.visible=!1;for(let[E,L]of r)E.position.copy(L.p);r.clear()}}}var Va=n=>Oi(n.x,n.z,n.y,.1)>=6,yo=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),Ha={x:0,z:-2.6},$f={open:()=>({text:"\u5728\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9\u5F85\u6EFF 30 \u79D2",need:30,time:60,step:(n,t,e)=>{Va(e.C)&&(n.n+=t)},off:n=>Va(n.C)?"":"\u8981\u5230\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9"}),shoot:()=>({text:"\u958B\u706B\u6253\u4E2D\u5176\u4ED6\u786C\u5E63 3 \u6B21",need:3,time:30,step:(n,t,e)=>{n.n+=e.hits},at:n=>{let t=n.pals.filter(e=>!e.gone).sort((e,i)=>yo(e,n.C)-yo(i,n.C))[0];return t&&["\u786C\u5E63",t.x,t.z]}}),lap:()=>({text:"\u7E5E\u8336\u51E0\u8DD1\u4E00\u5708",need:100,time:25,a:null,sum:0,unit:"%",step:(n,t,e)=>{let i=e.C.x-Ha.x,s=e.C.z-Ha.z;if(!(Math.hypot(i,s)<11&&!(Math.abs(i)<4.8&&Math.abs(s)<2.4))){n.a=null;return}let o=Math.atan2(i,s);n.a!==null&&(n.sum+=Math.atan2(Math.sin(o-n.a),Math.cos(o-n.a))),n.a=o,n.n=Math.max(n.n,Math.abs(n.sum)/(Math.PI*2)*100)},at:()=>["\u8336\u51E0",Ha.x,Ha.z]}),go:n=>{let t=Sn.map((s,r)=>[r,yo(s,n.C)]).filter(s=>s[1]>13&&s[0]!==Cr(n.C)),e=t[Math.floor(Math.random()*t.length)][0],i=Sn[e];return{text:`\u8DD1\u5230${i.n}`,need:1,time:e===3||e===4?24:18,off:s=>(e===3||e===4)&&yo(i,s.C)<9&&Cr(s.C)!==e?"\u653E\u6162\u624D\u6ED1\u5F97\u9032\u53BB":"",step:(s,r,o)=>{Cr(o.C)===e&&(s.n=1)},at:()=>[i.n.slice(0,-2),i.x,i.z]}},flip:()=>({text:"\u5728\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9\u7FFB\u9762 5 \u6B21",need:5,time:20,was:0,step:(n,t,e)=>{e.C.flip>n.was&&Va(e.C)&&n.n++,n.was=e.C.flip},off:n=>Va(n.C)?"":"\u8981\u5230\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9"}),near:()=>({text:"\u5230\u5091\u7279\u8173\u908A\u5F85 3 \u79D2",need:3,time:30,step:(n,t,e)=>{yo(e.J,e.C)<6.5&&(n.n+=t)},at:n=>["\u5091\u7279",n.J.x,n.J.z]})};function Yf(){let n=20,t=null,e="",i=[],s="";return{get now(){return t},hits:0,force(r){s=r,t=null,n=0},tick(r,o,a,l,c){let f={C:o,J:a,pals:l,hits:this.hits};if(this.hits=0,!t){if(n-=r,n>0||a.st==="chase"||a.st==="spot")return"";let h=Object.keys($f).filter(y=>y!==e&&(y!=="shoot"||l.filter(m=>!m.gone).length>1)&&(y!=="near"||c>60)),p=h.filter(y=>!i.includes(y)),d=p.length?p:h,g=s||d[Math.floor(Math.random()*d.length)];return s="",e=g,p.length||(i.length=0),i.push(g),t={...$f[g](f),kind:g,n:0},t.left=t.time,"new"}return t.left-=r,t.step(t,r,f),t.tip=t.off?t.off(f):"",t.goal=t.at?t.at(f):null,t.n>=t.need-1e-6?(t=null,n=12+Math.random()*8,"done"):t.left<=0?"fail":""}}}var ev=3.6,nv=.26,Zf=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),Un=n=>n*n*(3-2*n),xe=(n,t,e)=>n+(t-n)*e,Kf=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=128;let i=e.getContext("2d");i.font="900 118px sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineWidth=14,i.strokeStyle="#071a15",i.strokeText(n,64,68),i.fillStyle=t,i.fillText(n,64,68);let s=new tn(e);s.colorSpace=ge;let r=new vr(new Es({map:s,depthTest:!1,transparent:!0}));return r.scale.setScalar(2.6),r.visible=!1,r},jf=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function Qf(n){let t=an("\u786C\u5E63\u751F\u5B58\u6230");if(!t)return;t.D.classList.add("esc");let{hud:e,say:i,D:s}=t,r=pt=>(n.hosts.find(At=>At.no===pt)||{}).name||"",o=null,a,l,c=null,f,h=null,p,d,g=[],y=!1,m=null,u=0,w=0,_=.3,x=5,I=0,E=null,L=[0,0],A=!1,v={},b=0,R=0,O=0,D=0,F=0,Z=0,k,st,J=null,H=0,P=null,U=0,Y=!1,V=null,W=-9,Q=null,nt=new G,j=new G,ot=new fn,ht=new fn,dt=new G(1,0,0),yt=new G(0,1,0),et=new G(0,0,1),ft=new G,B=new G,T=new G,C=lh("roll"),$=lh("vac");t.gone.push(()=>{C.stop(),$.stop()});let tt=(pt,At,bt,Et)=>{let Pt=At.stand,Jt=At.big||1,jt=Pt*(Math.PI/2-.2-Math.max(-.3,Math.min(.3,(At.turn||0)*.5)));pt.quaternion.setFromAxisAngle(yt,At.yaw).multiply(ot.setFromAxisAngle(et,jt)).multiply(ht.setFromAxisAngle(yt,-bt)).multiply(ot.setFromAxisAngle(dt,Et)),pt.position.set(At.x,At.y+xe(Fs/2,ci*Jt*Math.sin(Math.max(.2,jt)),Pt)+(At.hop||0),At.z)},K=()=>{o=xn(t,n,{R:ci,T:Fs,floor:-.03,light:[4,42,10],cone:.62,seg:64});let{sc:pt,gold:At}=o;o.spot.color.set("#ffe2b4"),o.spot.intensity*=1.25,o.spot.shadow.mapSize.set(2048,2048),o.spot.shadow.normalBias=.04,pt.environmentIntensity=.95,pt.add(new ss("#ffeccb","#8a5a38",1.5));{let bt=new ba("#ffd9a0",.9);bt.position.set(-6,3,9),pt.add(bt)}o.room=Gf(pt,At),P=qf(pt,o.room),p=ri("w",!1),p.scale.setScalar(ev);{let bt=new zt(new $t(.44,.44,2.9,12),new nn({colorWrite:!1,depthWrite:!1}));bt.position.y=1.45,p.add(bt)}pt.add(p),d=Wf(At),pt.add(d),k=Kf("!","#ff6a4a"),st=Kf("?","#ffe08a"),pt.add(k,st),o.fit=(bt,Et)=>{bt.fov=Et<1?64:50},o.each=bt=>{u+=bt,m&&m(bt),y&&ut(bt),P.tick(bt),q(bt)}},q=pt=>{if(!h)return;let At=p.parts,bt=Math.min(1,h.v/3.4);b+=h.v*pt*.95;let Et=Math.sin(b);At.legs[0].rotation.x=-Et*.75*bt,At.legs[1].rotation.x=Et*.75*bt;let Pt=h.vac?1:0;At.arms[0].rotation.x=xe(Et*.6*bt,-.75,Pt)-F*1.1,At.arms[1].rotation.x=xe(-Et*.6*bt,-.75,Pt)-F*1.1;let Jt=h.st==="vac"?.24:0;At.up.rotation.x+=(Jt+F*.95-At.up.rotation.x)*(1-Math.exp(-7*pt)),At.up.rotation.z=Et*.05*bt,At.head.rotation.y=h.head,At.head.rotation.x=.16-F*.3;let jt=h.st==="sit"?1:0;h.up=(h.up||0)+(jt-(h.up||0))*(1-Math.exp(-5*pt));for(let Ht of At.legs)Ht.rotation.x-=h.up*1.35;p.position.set(h.x,Math.abs(Math.cos(b))*.22*bt+h.up*4.05,h.z-h.up*5.3),p.rotation.y=h.yaw;let de=Math.floor(b/Math.PI);if(de!==R){R=de;let Ht=c?Math.hypot(c.x-h.x,c.z-h.z):12;bt>.4&&Ht<26&&(Ct("step",.9*(1-Ht/30),1),Ht<8&&y&&o.shake(.05*(1-Ht/8)))}for(let[Ht,fe]of[[k,h.st==="spot"||h.st==="chase"],[st,h.st==="hear"||h.st==="check"]])Ht.visible=fe,Ht.position.set(h.x,12.4+Math.sin(u*9)*.18,h.z);if(h.vac){let Ht=h.reach||3.4;d.position.set(h.hx,0,h.hz),d.rotation.y=h.yaw;let fe=Math.min(-.7,-Ht+2.4),he=T.set(0,1,fe);N(d.tube,0,.4,-.4,0,he.y,he.z),N(d.body,0,1,fe,0,3.7,-Ht+1.5),d.cap.position.set(0,3.75,-Ht+1.5),d.head.position.y=h.suck?Math.abs(Math.sin(u*38))*.04:0}else d.position.set(20.6,0,-1.2),d.rotation.y=Math.PI/2,N(d.tube,0,.4,0,0,4,.6),N(d.body,0,4,.6,0,6.4,.75),d.cap.position.set(0,6.4,.75);let qt=c?Math.hypot(h.hx-c.x,h.hz-c.z):20;$.set(h.vac&&(h.suck||h.st==="carry")&&(y||m)?(h.suck?.32:.12)*Math.max(.12,1-qt/26):0,h.suck?900:520)},S=new G,M=new G,N=(pt,At,bt,Et,Pt,Jt,jt)=>{S.set(At,bt,Et),M.set(Pt,Jt,jt).sub(S);let de=M.length();pt.scale.y=pt===d.body?de/2:de,pt.position.copy(S).addScaledVector(M,.5),pt.quaternion.setFromUnitVectors(yt,M.normalize())},X=(pt,At)=>{let bt=c.y+(c.stand>.5?.75:.35),Et=Oi(c.x,c.z,c.y,.2)+c.y,Pt=5.2,Jt=.5+Math.sin(_)*Pt,jt=Math.cos(_)*Pt;Et<8&&(Jt=Math.min(Jt,Math.max(.12,Et-bt-.42)));let de=c.x-Math.sin(w)*jt,qt=c.z-Math.cos(w)*jt,Ht=bt+Jt,fe=Rr([c.x,bt,c.z],[de,Ht,qt]);for(let[he,ve,Dt]of[[c.x,de,$e.x-.4],[c.z,qt,$e.z-.4]])Math.abs(ve)>Dt&&(fe=Math.min(fe,(Math.sign(ve)*Dt-he)/(ve-he)));fe=Math.max(.2,fe*.93),x+=(fe-x)*(At?1:1-Math.exp(-(fe<x?16:3.5)*pt)),x>1&&(x=fe),ft.set(xe(c.x,de,x),xe(bt,Ht,x),xe(c.z,qt,x)),B.set(c.x+Math.sin(w)*2.2,bt+.35+(Et<8?0:.5),c.z+Math.cos(w)*2.2),o.cam.position.lerp(ft,At?1:1-Math.exp(-18*pt)),o.cam.lookAt(B)},it=()=>{let pt=c.y+Math.max(.12,c.h*.6);j.set(c.x,pt,c.z),V=null;let At=.26;for(let bt of g){if(bt.gone)continue;let Et=bt.x-c.x,Pt=bt.z-c.z,Jt=Math.hypot(Et,Pt);if(Jt>28||Jt<.8)continue;let jt=Math.abs(Zf(w,Math.atan2(Et,Pt)))+Jt*.002;jt<At&&Rr([c.x,pt,c.z],[bt.x,bt.y+Math.max(.1,bt.h*.5),bt.z])>.985&&(At=jt,V=bt)}if(V)nt.set(V.x-c.x,V.y+Math.max(.06,V.h*.5)-pt,V.z-c.z).normalize();else{let bt=Math.max(-.35,Math.min(.75,(.34-_)*1.5));nt.set(Math.sin(w)*Math.cos(bt),Math.sin(bt),Math.cos(w)*Math.cos(bt))}},lt=()=>{U=nv,Ct("bang",.42),we(18),o.shake(.05),j.addScaledVector(nt,.62*(c.big||1)),c.vx-=nt.x*2.4,c.vz-=nt.z*2.4,c.bang=!0,I=.8,P.fire(j,nt,[[p,"jett"],...g.filter(pt=>!pt.gone).map(pt=>[pt.g,pt])],(pt,At)=>{if(t.alive)if(pt==="room")Ct("thud",.5),y&&Eh(h,At.x,At.z,c)===2&&_t("\u5091\u7279\u767C\u73FE\u8072\u97F3\u662F\u5F9E\u9019\u908A\u4F86\u7684");else if(pt==="jett"){if(Ct("clink",.25),!y)return;_t("\u5C0D\u5091\u7279\u6C92\u6709\u7528\uFF0C\u53EA\u6703\u8B93\u5091\u7279\u6709\u9EDE\u7662"),Eh(h,c.x,c.z,c,60)}else{Ct("clink",.8);let bt=Math.hypot(pt.x-c.x,pt.z-c.z)||1;pt.vx=(pt.x-c.x)/bt*9,pt.vz=(pt.z-c.z)/bt*9,pt.vy=4.6,pt.air=!0,pt.hurt=.9,pt.spin=2,pt.way=[],pt.t=0,y&&Q.hits++,y&&!(Q.now&&Q.now.kind==="shoot")&&_t(`\u6253\u4E2D${ue(r(pt.k))}\u7684\u786C\u5E63\uFF0C\u5687\u5F97\u63DB\u5730\u65B9\u8EB2`)}})},_t=pt=>{u-W<1.6||(W=u,Mt(pt))},ut=pt=>{Z+=pt;let[At,bt]=L,Et=Math.hypot(At,bt);Et||(At=(v.ArrowRight||v.d?1:0)-(v.ArrowLeft||v.a?1:0),bt=(v.ArrowUp||v.w?1:0)-(v.ArrowDown||v.s?1:0),Et=At||bt?v.Shift?.55:1:0);let Pt=Math.sin(w),Jt=Math.cos(w),jt=Pt*bt-Jt*At,de=Jt*bt+Pt*At,qt=c.air;Oa(c,pt,jt,de,Et,A),c.bang&&(c.bang=!1,c.noise=1),A&&!qt&&c.air&&Ct("hop",.5),A=!1,c.land&&(c.land=!1,Ct("clink",.35),o.puff(c.x,c.z,c.y,.35)),c.pull>.02&&o.shake(.05+c.pull*.12);let Ht=Math.hypot(c.vx,c.vz);if(c.stand>.4&&(D+=Ht*pt/(ci*c.big)),c.stand>.5&&Ht>3&&!c.air?C.set(.1*Ht/7.6,700+Ht*90):C.set(Et&&Ht>.5&&!c.air?.018:0,1500),I-=pt,I<0&&Ht>1){let Dt=Zf(w,Math.atan2(c.vx,c.vz));Math.abs(Dt)<2.3&&(w+=Dt*(1-Math.exp(-1.5*Math.min(1,Ht/5)*pt)))}let fe=c.face<0?Math.PI:0;if(c.flip>0){let Dt=1-c.flip/.45;O=xe(fe?0:Math.PI,fe?Math.PI:2*Math.PI,Un(Dt)),c.hop=Math.sin(Dt*Math.PI)*.7}else O=fe,c.hop=0;tt(f,c,D,O);for(let Dt of g)if(Hf(Dt,pt,h),!Dt.gone){let cn=Math.hypot(Dt.vx,Dt.vz);Dt.sp=(Dt.sp||0)+(Dt.stand>.4?cn*pt/ci:0),Dt.spin=Math.max(0,(Dt.spin||0)-pt*2.4),tt(Dt.g,Dt,Dt.sp,Dt.spin*Math.PI*2);let De=c.x-Dt.x,hn=c.z-Dt.z,z=Math.hypot(De,hn)||.01,rt=ci*(c.big+1)*.9;if(z<rt&&Math.abs(c.y-Dt.y)<.6){let mt=((Dt.vx-c.vx)*De+(Dt.vz-c.vz)*hn)/z;Dt.x-=De/z*(rt-z),Dt.z-=hn/z*(rt-z),mt>1.2&&Ct("clink",.35),mt>0&&(Dt.vx-=De/z*mt,Dt.vz-=hn/z*mt,c.vx+=De/z*mt*.6,c.vz+=hn/z*mt*.6)}}let he=Bf(h,pt,c,g);for(let Dt of h.ev.splice(0))if(Dt==="spot")Ct("see",.5),we([40,40,40]),H++,Mt("\u88AB\u770B\u5230\u4E86\uFF0C\u5FEB\u8EB2\u8D77\u4F86\uFF01","bad");else if(Dt==="lost")Mt("\u54A6\uFF0C\u8DD1\u53BB\u54EA\u88E1\u4E86\uFF1F");else if(Dt==="carry")Mt(`\u5091\u7279\u62FF\u5438\u5875\u5668\u8981\u5438${Sn[h.zone].n.replace("\u88E1\u9762","")}`);else if(Dt==="sit")Mt("\u5091\u7279\u5750\u4E0B\u4F86\u4F11\u606F\u4E86");else if(Array.isArray(Dt)&&Dt[0]==="got"){let cn=Dt[1];Ct("lose",.35),Mt(`${ue(r(cn.k))}\u7684\u786C\u5E63\u88AB\u64BF\u8D70\u4E86`);let De=cn.g,hn=0,z=De.position.clone();cn.up=rt=>{hn+=rt*1.4,De.position.set(xe(z.x,h.x,Un(Math.min(1,hn))),xe(z.y,4,Un(Math.min(1,hn))),xe(z.z,h.z,Un(Math.min(1,hn)))),De.rotation.y+=rt*9,hn>=1&&(De.visible=!1,cn.up=null)}}for(let Dt of g)Dt.up&&Dt.up(pt);F+=((h.st==="bend"?1:0)-F)*(1-Math.exp(-8*pt)),X(pt),U-=pt,it(),Y&&U<0&&lt(),Tt&&(Y=Tt=!1);let ve=Q.tick(pt,c,h,g,Z);ve==="new"?(Ct("hop",.7),Ct("up",.5,7),we([20,40,20]),Mt("\u9650\u6642\u4EFB\u52D9","good")):ve==="done"&&(Ct("up",.6,16),Mt("\u4EFB\u52D9\u5B8C\u6210","good")),re(),he?sn(he):ve==="fail"&&sn("late")},vt=0,Tt=!1,Mt=(pt,At="")=>{clearTimeout(vt),i(pt,"tip mid "+At),vt=setTimeout(()=>i(""),2300)};t.gone.push(()=>clearTimeout(vt));let Rt=()=>{e.innerHTML='<div class="cnt et"><b>0:00</b><small>\u8EB2\u4E86\u591A\u4E45</small></div>',e.append(on()),J=J||(()=>{let Pt=document.createElement("div");return Pt.className="eui",Pt.innerHTML='<div class="alr" role="status"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16c4-7 8-10 13-10s9 3 13 10c-4 7-8 10-13 10S7 23 3 16z"/><circle cx="16" cy="16" r="4.500"/></svg><i><i></i></i><b>\u5B89\u5168</b></div><div class="tsk" hidden><small></small><b></b><span></span><i><i></i></i></div><div class="arw tg"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l11 16H9z"/></svg><b></b></div><div class="arw jt"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l11 16H9z"/></svg><b>\u5091\u7279</b></div><div class="joy"><i></i></div><div class="aim"></div><button type="button" class="ab fr"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l3 8 8-3-4 7 7 4-8 2 1 8-7-5-7 5 1-8-8-2 7-4-4-7 8 3z"/></svg><b>\u958B\u706B</b></button><button type="button" class="ab fl"><svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="20" rx="11" ry="5"/><path d="M6 11c3-6 16-7 20-1M27 4v6h-6"/></svg><b>\u7FFB\u9762</b></button><button type="button" class="ab jp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 21V5M9 12l7-7 7 7"/><path d="M6 27h20"/></svg><b>\u8DF3</b></button>',s.append(Pt),Pt})(),J.hidden=!1;let pt=Nt(".jp",J),At=Nt(".fl",J);pt.onpointerdown=Pt=>{Pt.preventDefault(),A=!0},At.onpointerdown=Pt=>{Pt.preventDefault(),Bt()};let bt=Nt(".fr",J),Et=null;bt.onpointerdown=Pt=>{Pt.preventDefault();try{bt.setPointerCapture(Pt.pointerId)}catch{}Et=[Pt.clientX,Pt.clientY],y&&(Y=!0)},bt.onpointermove=Pt=>{Et&&(w-=(Pt.clientX-Et[0])*.0062,_=Math.max(-.12,Math.min(.85,_+(Pt.clientY-Et[1])*.004)),I=1.6,Et=[Pt.clientX,Pt.clientY])},bt.onpointerup=bt.onpointercancel=()=>{Et=null,Tt=!0},bt.onclick=Pt=>{!Pt.detail&&y&&(Y=Tt=!0)},pt.onclick=Pt=>{Pt.detail||(A=!0)},At.onclick=Pt=>{Pt.detail||Bt()}},Bt=()=>{!y||c.flip>0||c.air||(c.face*=-1,c.flip=.45,Ct("clink",.3),Ge("mg-esc-flip")||(Ge("mg-esc-flip","1"),Mt(c.face<0?"\u6697\u9762\u671D\u4E0A\uFF0C\u6BD4\u8F03\u4E0D\u53CD\u5149":"\u4EAE\u9762\u671D\u4E0A")))},Zt="",Vt="",Kt=(pt,At,bt)=>{pt["_"+At]!==bt&&(pt["_"+At]=bt,At==="t"?pt.textContent=bt:At==="c"?pt.className=bt:pt.style[At]=bt)},re=()=>{Kt(Nt(".et b",e),"t",jf(Z));let pt=Nt(".alr",J),At=h.st,bt=At==="chase"||At==="spot"?"\u88AB\u767C\u73FE\u4E86":c.pull>.05?"\u88AB\u5438\u4F4F\u4E86\uFF0C\u5FEB\u9003":h.see&&h.m>.4?"\u5FEB\u88AB\u767C\u73FE\u4E86":h.see?"\u5091\u7279\u770B\u5F97\u5230":At==="hear"||At==="check"?"\u5091\u7279\u807D\u5230\u8072\u97F3":Oi(c.x,c.z,c.y,.1)<6?"\u8EB2\u597D\u4E86":"\u5C0F\u5FC3";Kt(pt,"c","alr "+(At==="chase"||At==="spot"||c.pull>.05?"r":h.see||At==="hear"||At==="check"?"y":"")),Kt(Nt("b",pt),"t",bt),Kt(Nt("i i",pt),"width",Math.round(h.m*100)+"%");{let Jt=Nt(".aim",J),jt=V?Math.hypot(V.x-c.x,V.z-c.z):38*Rr([c.x,c.y+.3,c.z],[c.x+nt.x*38,c.y+.3+nt.y*38,c.z+nt.z*38]);T.set(c.x,c.y+Math.max(.12,c.h*.6),c.z).addScaledVector(nt,jt).project(o.cam),Kt(Jt,"c","aim"+(V?" on":"")),Kt(Jt,"transform",`translate(${Math.round((T.x+1)/2*t.cv.clientWidth)}px,${Math.round((1-T.y)/2*t.cv.clientHeight)}px)`),Kt(Jt,"opacity",T.z<1?"1":"0")}{let Jt=Nt(".tsk",J),jt=Q.now;if(Jt.hidden!==!jt&&(Jt.hidden=!jt),jt){let de=jt.unit?Math.floor(jt.n)+jt.unit:jt.need>1?`${Math.floor(jt.n)}\uFF0F${jt.need}`:"";Kt(Nt("small",Jt),"t",`\u9650\u6642\u4EFB\u52D9\u30FB\u5269 ${Math.max(0,Math.ceil(jt.left))} \u79D2`),Kt(Nt("b",Jt),"t",jt.text),Kt(Nt("span",Jt),"t",jt.tip||de),Kt(Nt("i i",Jt),"width",Math.round(jt.left/jt.time*100)+"%"),Kt(Jt,"c","tsk"+(jt.left<8?" hot":""))}}o.cam.matrixWorldInverse.copy(o.cam.matrixWorld).invert(),Ce(Nt(".jt",J),h.x,h.z,0,Math.max(.35,1.15-Math.hypot(h.x-c.x,h.z-c.z)/36));let Et=Q.now&&Q.now.goal,Pt=Nt(".tg",J);!Et||Et[0]==="\u5091\u7279"?Kt(Pt,"opacity","0"):(Kt(Nt("b",Pt),"t",Et[0]),Ce(Pt,Et[1],Et[2],1,1))},Ce=(pt,At,bt,Et,Pt)=>{T.set(At,Et?1:5,bt).applyMatrix4(o.cam.matrixWorldInverse);let Jt=T.z<0,jt=t.cv.clientWidth,de=t.cv.clientHeight,qt=1/Math.tan(o.cam.fov*Math.PI/360),Ht=T.x/-T.z*qt/o.cam.aspect;if(!(!Jt||Math.abs(Ht)>1.02)&&!Et){Kt(pt,"opacity","0");return}let he=Math.atan2(T.x,-T.z),ve=Math.max(-1,Math.min(1,Math.sin(he)*1.6)),Dt=Math.cos(he);Kt(pt,"opacity",String(Math.round(Pt*20)/20)),Kt(pt,"transform",`translate(${Math.round(jt/2+ve*(jt/2-38)-32)}px,${Math.round(de*(Et?.5:.46)-Dt*de*(Et?.14:.2))}px)`),Kt(Nt("svg",pt),"transform",`rotate(${Math.round(he*57.3)}deg)`)},at=()=>{let pt=t.cv,At={};pt.onpointerdown=Et=>{if(y){try{pt.setPointerCapture(Et.pointerId)}catch{}if(!E&&Et.clientX<pt.clientWidth*.5&&Et.pointerType!=="mouse"){E={id:Et.pointerId,x:Et.clientX,y:Et.clientY};let Pt=Nt(".joy",J);Pt.classList.add("on"),Pt.style.left=Et.clientX+"px",Pt.style.top=Et.clientY+"px",Pt.firstChild.style.transform=""}else At[Et.pointerId]=[Et.clientX,Et.clientY,Et.clientX,Et.clientY]}},pt.onpointermove=Et=>{if(E&&Et.pointerId===E.id){let Pt=Et.clientX-E.x,Jt=Et.clientY-E.y,jt=Math.hypot(Pt,Jt),de=52;jt>de&&(Pt*=de/jt,Jt*=de/jt),L=jt<7?[0,0]:[Pt/de,-Jt/de];let qt=Nt(".joy",J);qt.firstChild.style.transform=`translate(${Pt}px,${Jt}px)`,qt.classList.toggle("run",jt>de*.72)}else if(At[Et.pointerId]){let Pt=At[Et.pointerId];w-=(Et.clientX-Pt[0])*.0062,_=Math.max(-.12,Math.min(.85,_+(Et.clientY-Pt[1])*.004)),I=1.6,Pt[0]=Et.clientX,Pt[1]=Et.clientY}},pt.onpointerup=pt.onpointercancel=Et=>{E&&Et.pointerId===E.id&&(E=null,L=[0,0],Nt(".joy",J).className="joy");let Pt=At[Et.pointerId];Pt&&Et.type==="pointerup"&&Et.pointerType==="mouse"&&y&&Math.hypot(Et.clientX-Pt[2],Et.clientY-Pt[3])<5&&(Y=Tt=!0),delete At[Et.pointerId]};let bt=Et=>Et.key.length===1?Et.key.toLowerCase():Et.key;s.onkeydown=Et=>{if(!y)return;let Pt=bt(Et);Pt===" "?(Et.preventDefault(),Et.repeat||(A=!0)):Pt==="f"?Et.repeat||Bt():Pt==="x"?Et.repeat||(Y=!0):(Pt.startsWith("Arrow")&&Et.preventDefault(),v[Pt]=!0)},s.onkeyup=Et=>{bt(Et)==="x"&&(Tt=!0),delete v[bt(Et)]},window.addEventListener("blur",Lt),t.gone.push(()=>window.removeEventListener("blur",Lt))},Lt=()=>{Y=Tt=!1,v={},L=[0,0],E=null},xt=pt=>At=>new Promise(bt=>{let Et=0;m=Pt=>{Et+=Pt*1e3/pt,At(Math.min(1,Et),Pt),(Et>=1||wt)&&(At(1,Pt),m=null,bt())}}),wt=!1,Ot=async()=>{wt=!1,c=Ba(-1.2,-12.8),c.big=He(l),c.k=l,h=Th(-19,5),h.st="x",h.yaw=Math.PI/2,f.visible=!1,J&&(J.hidden=!0),e.innerHTML="";let pt=!Ge("mg-esc-intro");Ge("mg-esc-intro","1"),be&&(wt=!0),t.cv.onpointerdown=()=>{wt=!0},s.onkeydown=qt=>{(qt.key===" "||qt.key==="Enter")&&(wt=!0)},wt||i("\u5091\u7279\u56DE\u5BB6\u4E86","tip",pt?"":"\u9EDE\u4E00\u4E0B\u8DF3\u904E");let At=(qt,Ht,fe,he,ve,Dt)=>{o.cam.position.set(qt,Ht,fe),o.cam.lookAt(he,ve,Dt)};if(await xt(2600)((qt,Ht)=>{h.v=qt<1?3.6:0,h.x=xe(-19,-10,qt),At(xe(3,1,qt),1.1,xe(11,10,qt),h.x,xe(6.8,5.6,qt),h.z)}),!t.alive)return;h.v=3.6,wt||i("");let bt=[[-9.2,3.2,5.6],[-8.4,0,5],[-7.2,0,-1],[-6,0,-6.5],[-3.6,0,-10.5],[-1.2,0,-12.8]];f.visible=!0;let Et=0,Pt=qt=>{let fe=Math.min(3.9999,qt*4),he=Math.floor(fe),ve=fe-he,Dt=bt[Math.max(1,he)],cn=bt[he+1],De=bt[Math.min(5,he+2)],hn=bt[Math.min(5,he+3)],z=rt=>.5*(2*cn[rt]+(De[rt]-Dt[rt])*ve+(2*Dt[rt]-5*cn[rt]+4*De[rt]-hn[rt])*ve*ve+(3*cn[rt]-Dt[rt]-3*De[rt]+hn[rt])*ve*ve*ve);return[z(0),z(2)]};if(await xt(1100)((qt,Ht)=>{h.x=xe(-10,-6,qt);let fe=qt<.42?3.2*(1-(qt/.42)**2):Math.abs(Math.sin((qt-.42)/.58*Math.PI*1.5))*.9*(1-qt);qt>.42&&!Et&&(Et=1,wt||(Ct("clink",.9),o.puff(bt[1][0],bt[1][2],0,.5))),c.stand=1,c.yaw=2.6,c.turn=0,tt(f,{...c,x:xe(bt[0][0],bt[1][0],qt),z:xe(bt[0][2],bt[1][2],qt),y:fe},qt*14,0),At(xe(1,-2.5,Un(qt)),xe(1.1,.8,qt),xe(10,8.5,qt),f.position.x,xe(5.2,.7,Math.min(1,qt*2)),f.position.z)}),!t.alive)return;let Jt=0,jt=bt[1][0],de=bt[1][2];if(await xt(2700)((qt,Ht)=>{h.x=xe(-6,12,qt),h.v=qt<1?3.8:0;let fe=1-(1-qt)**1.7,[he,ve]=Pt(fe);Math.hypot(he-jt,ve-de)>.001&&(c.yaw=Math.atan2(he-jt,ve-de)),Jt+=Math.hypot(he-jt,ve-de)/ci,jt=he,de=ve,c.stand=qt<.9?1:1-(qt-.9)*10,c.turn=qt>.75?Math.sin(qt*46)*.5:0,tt(f,{...c,x:he,z:ve,y:0},Jt,0),wt||C.set(.09*(1-qt),900);let Dt=Math.min(1,qt*2.2);o.cam.position.lerp(T.set(he-Math.sin(c.yaw)*4,xe(1.5,.95,qt),ve-Math.cos(c.yaw)*4),1-Math.exp(-5*Ht)),o.cam.lookAt(he,.45,ve)}),C.set(0,900),!!t.alive){if(c.stand=0,c.yaw=0,c.turn=0,!wt){if(i("",""),await xt(700)(()=>{}),!t.alive)return;let qt=o.cam.position.clone();if(Ct("hop",.6),i("\u54A6\uFF1F","tip mid"),await xt(1500)(Ht=>{c.hop=Math.max(0,Math.sin(Ht*Math.PI*3))*(Ht<.67?.28:.5),tt(f,c,0,0),o.cam.position.lerpVectors(qt,T.set(c.x,.95,c.z-3),Un(Ht)),o.cam.lookAt(c.x,.35,xe(c.z,c.z+1.5,Ht))}),!t.alive)return;i("\u6211\u6703\u52D5\u4E86\uFF01","tip mid"),Ct("up",.6,12),await xt(900)(Ht=>{c.hop=Math.sin(Ht*Math.PI)*.4,tt(f,c,0,Ht*Math.PI*2),o.cam.lookAt(c.x,.35,c.z+1.5)})}c.hop=0,h.x=12,h.z=5,t.cv.onpointerdown=null}},Ft=()=>{for(let pt of g)o.sc.remove(pt.g);return g=je(n.hosts.filter(pt=>pt.no!==l&&pt.no!==a)).slice(0,4).map((pt,At)=>{let bt=Vf(pt.no,At+1);return bt.g=o.mk(pt.no),bt.g.visible=!0,bt}),f&&o.sc.remove(f),f=o.mk(l),P.clear(),Q=Yf(),Z=0,D=0,U=0,W=-9,O=0,F=0,H=0,w=0,_=.3,y=!1,Lt(),p.visible=!0,Promise.all([l,"b",...g.map(pt=>pt.k)].map(pt=>o.load(pt)))},ie=async()=>{t.card("");for(let bt of g)tt(bt.g,bt,0,0);if(await Ot(),!t.alive)return;m=null;let pt=c;c=Ba(pt.x,pt.z),c.big=He(l),c.fast=l==="jett",h=Th(12,5),h.yaw=Math.PI/2,Rt(),at(),X(0,!0),y=!0,s.focus();let At=matchMedia("(pointer:coarse)").matches;i(At?"\u5DE6\u908A\u62D6\u66F3\u79FB\u52D5\uFF0C\u63A8\u5230\u5E95\u6703\u6EFE":"\u65B9\u5411\u9375\u79FB\u52D5\uFF0C\u7A7A\u767D\u9375\u8DF3\uFF0CF \u7FFB\u9762\uFF0CX \u958B\u706B","tip",At?"\u53F3\u908A\u62D6\u66F3\u770B\u56DB\u5468\uFF0C\u6309\u300C\u958B\u706B\u300D\u53EF\u4EE5\u5C04\u64CA":"\u6309\u4F4F Shift \u6162\u6162\u6ED1\uFF0C\u62D6\u66F3\u6ED1\u9F20\u770B\u56DB\u5468"),clearTimeout(vt),vt=setTimeout(()=>i(""),4600),n.probe&&n.probe({get C(){return c},get J(){return h},get TK(){return Q},get cam(){return o.cam},pals:g,set yaw(bt){w=bt,I=9},S:o,end:sn,fire(){Y=Tt=!0},get aim(){return V}})},Fe={hand:[["\u88AB\u64BF\u56DE\u53E3\u888B\u4E86","\u5091\u7279\u4EE5\u70BA\u81EA\u5DF1\u53EA\u662F\u6389\u4E86\u4E00\u679A\u786C\u5E63\u3002<br>\u4E0B\u8F29\u5B50\u505A\u500B\u597D\u786C\u5E63\u3002"],["\u53C8\u56DE\u5230\u53E3\u888B\u88E1","\u53E3\u888B\u88E1\u6709\u4E00\u9846\u7CD6\u548C\u4E00\u5F35\u767C\u7968\u3002<br>\u4E0B\u8F29\u5B50\u505A\u500B\u597D\u786C\u5E63\u3002"]],pig:[["\u88AB\u6295\u9032\u5B58\u9322\u7B52","\u88E1\u9762\u5F88\u64E0\uFF0C\u5927\u5BB6\u90FD\u8AAA\u81EA\u5DF1\u672C\u4F86\u6703\u52D5\u3002"]],late:[["\u6642\u9593\u5230\u4E86","\u9650\u6642\u4EFB\u52D9\u6C92\u505A\u5B8C\uFF0C\u53C8\u8B8A\u56DE\u4E00\u679A\u666E\u901A\u7684\u786C\u5E63\u3002"]],vac:[["\u88AB\u5438\u5875\u5668\u5438\u8D70\u4E86","\u8DDF\u6BDB\u7403\u548C\u4E00\u96BB\u896A\u5B50\u5F85\u5728\u4E00\u8D77\u3002"]]},sn=async pt=>{if(!y)return;y=!1,Lt(),J.hidden=!0,C.set(0,900);let At=pt==="vac"||pt==="late"?pt:Math.random()<.4?"pig":"hand";clearTimeout(vt),i(""),Ct("lose",.5),we(120);let bt=f.position.clone(),Et=o.cam.position.clone(),Pt=f.quaternion.clone();if(pt==="vac")await xt(700)(Ht=>{f.position.set(xe(bt.x,h.hx,Un(Ht)),xe(bt.y,.35,Ht),xe(bt.z,h.hz,Un(Ht))),f.rotation.y+=.5,f.scale.setScalar(1-Ht*.85)}),f.visible=!1,h.suck=!1;else if(pt==="late")h.v=0,await xt(1500)(Ht=>{let fe=Un(Math.min(1,Ht*1.3)),he=Math.sin(Math.min(1,Ht*1.3)*Math.PI)*1.1;f.position.set(bt.x,xe(bt.y,Fs/2+c.y,fe)+he*.5,bt.z),f.quaternion.copy(Pt).slerp(ht.identity(),fe),Ht<.75&&f.quaternion.premultiply(ot.setFromAxisAngle(yt,Ht*14)),o.cam.lookAt(f.position)});else{h.st="bend",h.v=0;let Ht=Math.sin(h.yaw),fe=Math.cos(h.yaw),he=(()=>{let Dt=null,cn=-1;for(let De=0;De<12;De++){let hn=h.yaw+(De%2?1:-1)*Math.ceil(De/2)*.45,z=Math.max(-21,Math.min(21,h.x+Math.sin(hn)*14)),rt=Math.max(-16,Math.min(16,h.z+Math.cos(hn)*14)),mt=Math.hypot(z-h.x,rt-h.z)*Rr([h.x+Ht*2.6,5,h.z+fe*2.6],[z,6,rt])-De*.35;mt>cn&&(cn=mt,Dt=[z,6,rt])}return Dt})(),ve=()=>{o.cam.position.set(...he),o.cam.lookAt(h.x,5.4,h.z)};if(await xt(650)(Dt=>{F=Un(Dt),ve()}),Ct("clink",.6),await xt(1e3)(Dt=>{F=1-Un(Dt),f.position.set(xe(bt.x,h.x+Ht*2.3,Un(Math.min(1,Dt*1.6))),xe(bt.y,4.3,Un(Dt)),xe(bt.z,h.z+fe*2.3,Un(Math.min(1,Dt*1.6)))),f.quaternion.copy(Pt).multiply(ot.setFromAxisAngle(dt,Dt*7)),ve()}),At==="pig"&&t.alive){let Dt=o.room.pig.position;await xt(1500)(cn=>{o.cam.position.set(Dt.x-4.6,8.3,Dt.z+4.6),o.cam.lookAt(Dt.x,6.8,Dt.z),f.rotation.set(Math.PI/2,0,0),f.quaternion.setFromAxisAngle(yt,-.75).multiply(ot.setFromAxisAngle(et,Math.PI/2));let De=Math.min(1,cn*1.5);f.position.set(Dt.x,xe(9.6,6.5,De*De),Dt.z),De>=1&&f.visible&&(f.visible=!1,Ct("clink",.8),o.shake(.12)),o.room.pig.scale.setScalar(1+Math.max(0,Math.sin((cn-.66)*18))*.05*(cn>.66?1:0))})}else await xt(420)(Dt=>{f.scale.setScalar(1-Dt*.9),f.position.y=xe(4.3,3,Dt)});f.visible=!1}if(!t.alive||(await le(350),!t.alive))return;let[Jt,jt]=Fe[At][Math.floor(Math.random()*Fe[At].length)],de=Math.floor(Z),qt=g.filter(Ht=>!Ht.gone).length;e.innerHTML="",t.card(`<div class="bw">${n.mini(l)}</div><h2>${Jt}</h2><p>${jt}<br>\u8EB2\u4E86<b>${jf(de)}</b>\uFF0C\u88AB\u770B\u5230 ${H} \u6B21\uFF0C\u5BB6\u88E1\u9084\u6709 ${qt} \u679A\u786C\u5E63\u6C92\u88AB\u64BF\u8D70\u3002</p>${n.score("escape",de)||""}<button type="button" class="gv">\u518D\u8EB2\u4E00\u6B21</button><button type="button" class="nx2">\u73A9\u5225\u7684</button>`,!0),Nt(".gv",t.set).onclick=async Ht=>{Ht.target.disabled=!0,m=null,await Ft(),t.alive&&ie()},Nt(".nx2",t.set).onclick=()=>{s.close(),n.again&&n.again()}};wn(t,n,{title:"\u786C\u5E63\u751F\u5B58\u6230",text:"\u786C\u5E63\u5F9E\u5091\u7279\u7684\u53E3\u888B\u6389\u51FA\u4F86\uFF0C\u7A81\u7136\u6703\u52D5\u4E86\u3002\u5728\u5BA2\u5EF3\u88E1\u627E\u5730\u65B9\u8EB2\uFF0C\u4E0D\u8981\u88AB\u64BF\u56DE\u53BB\uFF0C\u8EB2\u8D8A\u4E45\u8D8A\u597D\u3002<br>\u6EFE\u5F97\u5FEB\u6703\u6709\u8072\u97F3\uFF0C\u6162\u6162\u6ED1\u5F88\u5B89\u975C\u3002<br>\u9084\u53EF\u4EE5\u6191\u7A7A\u958B\u706B\uFF0C\u6253\u5F97\u5230\u5176\u4ED6\u786C\u5E63\u548C\u5BB6\u5177\uFF0C<b>\u5C0D\u5091\u7279\u6C92\u6709\u7528</b>\u3002<br>\u4E0D\u6642\u6703\u6709\u9650\u6642\u4EFB\u52D9\uFF0C\u6642\u9593\u5167\u6C92\u505A\u5B8C\u4E5F\u7B97\u8F38\u3002\u540C\u4E00\u500B\u5730\u65B9\u8EB2\u592A\u4E45\uFF0C\u5091\u7279\u6703\u627E\u904E\u4F86\u3002",perk:"\u6EFE\u5F97\u6BD4\u8F03\u5FEB",label:"\u958B\u59CB",go:async pt=>(a=pt,l=ln(n,pt),o||K(),await Ft(),ie)})}var Jf=[{id:"snack1",art:"steam",title:"\u9EDE\u5FC3\u591C",day:"1/27",wk:"\u4E09",bg:["#17503f","#0a2b22"],ink:"#f4ddaa",hot:"#c4512f"},{id:"spring",art:"toast",title:"\u6625\u9152",day:"2/11",wk:"\u56DB",bg:["#8f2a1c","#4a120c"],ink:"#f7dfa8",hot:"#e9b64f"},{id:"snack2",art:"tea",title:"\u9EDE\u5FC3\u591C",day:"3/9",wk:"\u4E8C",bg:["#ecd9ab","#cfae6c"],ink:"#143c30",hot:"#a63a25"},{id:"nye",art:"nye",title:"\u8DE8\u5E74\u591C\u805A\u6703",day:"12/31",wk:"\u56DB",sub:"\u73FE\u5834\u4EA4\u63DB\u5EE2\u7269",wide:!0,bg:["#123f4a","#071d28"],ink:"#f7dfa8",hot:"#d9603a"}],iv='"Noto Serif TC","Noto Serif CJK TC","Songti TC",serif',ki=Math.PI;function td(n){let t=n.wide?1440:800,e=n.wide?960:1200,i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d"),r=(u,w)=>{s.fillStyle=u,s.beginPath(),w(),s.fill()},o=(u,w,_)=>{s.strokeStyle=u,s.lineWidth=w,s.lineCap=s.lineJoin="round",s.beginPath(),_(),s.stroke()},a=(u,w,_,x,I=0)=>s.ellipse(u,w,_,x,I,0,ki*2),l=(u,w,_,x,I)=>{s.save(),s.translate(u,w),s.rotate(_),s.scale(x,x),I(),s.restore()},c=(u,w,_,x,I,E=0,L=900)=>{s.fillStyle=I,s.font=`${L} ${x}px ${iv}`,s.textAlign="center",s.textBaseline="alphabetic",s.letterSpacing=E+"px",s.fillText(u,w+E/2,_),s.letterSpacing="0px"},f=s.createLinearGradient(0,0,0,e);f.addColorStop(0,n.bg[0]),f.addColorStop(1,n.bg[1]),s.fillStyle=f,s.fillRect(0,0,t,e);let h=t/2,p=n.wide?e*.98:e*.43;s.save(),s.globalAlpha=n.art==="tea"?.3:.13;for(let u=0;u<36;u+=2)r(n.art==="tea"?"#fff3cf":"#ffe2a0",()=>{s.moveTo(h,p),s.arc(h,p,1500,u*ki/18,(u+1)*ki/18)});if(s.restore(),n.art==="steam"){r("#e9b64f",()=>a(400,500,300,300)),r("#d99a38",()=>a(400,500,268,268));for(let[u,w]of[[270,1],[400,-1],[530,1]])o("rgba(255,246,220,.92)",17,()=>{s.moveTo(u,345),s.bezierCurveTo(u-46*w,300,u+46*w,255,u,208)});for(let u of[700,600]){r("#a86a33",()=>s.roundRect(165,u-6,470,104,16)),r("#c98a48",()=>s.roundRect(165,u-6,470,82,16));for(let w=0;w<12;w++)o("rgba(92,48,18,.5)",3,()=>{s.moveTo(185+w*39,u+2),s.lineTo(185+w*39,u+72)});r("#7c4820",()=>s.rect(165,u+28,470,9)),o("#efc98a",5,()=>{s.moveTo(180,u-1),s.lineTo(620,u-1)})}r("#7c4820",()=>a(400,590,238,62)),r("#e6bd7d",()=>a(400,584,218,51));for(let[u,w,_]of[[300,535,.95],[500,535,.95],[400,552,1.12]])l(u,w,0,_,()=>{r("#e7d9ba",()=>a(0,14,88,56)),r("#fff6e2",()=>{s.moveTo(-86,14),s.bezierCurveTo(-88,-46,-40,-70,0,-76),s.bezierCurveTo(40,-70,88,-46,86,14),s.bezierCurveTo(60,46,-60,46,-86,14)});for(let x of[-1,-.5,0,.5,1])o("rgba(170,132,78,.75)",4,()=>{s.moveTo(x*9,-68),s.quadraticCurveTo(x*36,-42,x*50,-14)});r(n.hot,()=>a(0,-70,9,7))});l(642,640,.32,1,()=>{for(let u of[0,26])r("#8f2a1c",()=>s.roundRect(u,-250,13,420,6)),r("#e9b64f",()=>s.rect(u,-226,13,16))})}if(n.art==="toast"){for(let[w,_,x]of[[150,215,.95],[650,215,.95],[400,170,1.15]])l(w,_,0,x,()=>{o("#e9b64f",5,()=>{s.moveTo(0,-220),s.lineTo(0,-74)}),r("#e4552f",()=>a(0,0,92,70));for(let I of[30,62])o("rgba(255,205,120,.65)",4,()=>a(0,0,I,70));r("#e9b64f",()=>s.roundRect(-38,-82,76,17,5)),r("#e9b64f",()=>s.roundRect(-38,65,76,17,5));for(let I of[-16,0,16])o("#e9b64f",5,()=>{s.moveTo(I,84),s.lineTo(I,140)})});let u=()=>{r("rgba(255,244,214,.3)",()=>{s.moveTo(-86,-210),s.bezierCurveTo(-98,-60,-60,0,0,6),s.bezierCurveTo(60,0,98,-60,86,-210),s.closePath()}),r("#f0b440",()=>{s.moveTo(-90,-142),s.bezierCurveTo(-90,-46,-54,-8,0,-6),s.bezierCurveTo(54,-8,90,-46,90,-142),s.closePath()}),r("#ffd77d",()=>a(0,-142,90,15));for(let[w,_,x]of[[-38,-80,8],[10,-108,6],[36,-62,9],[-8,-44,6],[-56,-116,5]])r("rgba(255,250,225,.75)",()=>a(w,_,x,x));o("#ffeec4",7,()=>{s.moveTo(-86,-210),s.bezierCurveTo(-98,-60,-60,0,0,6),s.bezierCurveTo(60,0,98,-60,86,-210)}),o("#ffeec4",11,()=>{s.moveTo(0,8),s.lineTo(0,150)}),r("#ffeec4",()=>a(0,156,72,14))};l(300,598,.3,1.02,u),l(500,598,-.3,1.02,u);for(let w=0;w<9;w++){let _=-ki/2+(w-4)*.32;o("#ffe6a4",9,()=>{s.moveTo(400+Math.cos(_)*85,382+Math.sin(_)*60),s.lineTo(400+Math.cos(_)*(w%2?128:152),382+Math.sin(_)*(w%2?94:112))})}}if(n.art==="tea"){r("#a63a25",()=>a(400,470,285,285)),r("#b94a30",()=>a(400,470,252,252)),r("#f7ecd0",()=>a(400,705,300,54)),r("#d9c08a",()=>a(400,700,256,38)),l(355,560,0,1.12,()=>{o("#1d5a48",26,()=>{s.moveTo(-112,-46),s.bezierCurveTo(-212,-70,-202,70,-100,58)}),r("#1d5a48",()=>{s.moveTo(98,24),s.bezierCurveTo(150,18,150,-60,196,-84),s.lineTo(222,-64),s.bezierCurveTo(190,-20,180,60,92,76)}),r("#1d5a48",()=>a(0,20,136,108)),r("#2b7a62",()=>a(-26,-8,86,58)),r("#1d5a48",()=>a(-14,-12,96,62)),r("#164636",()=>a(0,-78,76,20)),r("#e9b64f",()=>a(0,-108,17,17)),o("#e9b64f",7,()=>s.arc(0,20,60,.25,ki-.25))}),l(602,640,0,1.05,()=>{r("#8a4a24",()=>{s.moveTo(-56,-10),s.lineTo(56,-10),s.lineTo(40,66),s.lineTo(-40,66),s.closePath()});for(let u of[-30,-10,10,30])o("#c98a48",5,()=>{s.moveTo(u*1.25,-6),s.lineTo(u*.95,62)});for(let[u,w,_]of[[-14,66,28],[-44,50,26],[-70,31,22]])r(u===-44?"#fff1d2":"#ffe2ba",()=>a(0,u,w,_));r("#c4402a",()=>a(0,-98,16,16))});for(let[u,w]of[[228,694],[300,712]]){r("#b9793a",()=>a(u,w,48,20)),r("#d79a55",()=>a(u,w-7,48,20));for(let[_,x]of[[-20,-8],[6,-13],[22,-3],[-4,2]])r("#5a2f16",()=>a(u+_,w-5+x,5,4))}for(let[u,w]of[[600,1],[640,-1]])o("rgba(255,244,214,.9)",11,()=>{s.moveTo(u,420),s.bezierCurveTo(u-30*w,390,u+30*w,360,u,326)})}if(n.art==="nye"){let u=(x,I,E,L,A)=>{for(let v=0;v<A;v++){let b=v/A*ki*2;o(L,6,()=>{s.moveTo(x+Math.cos(b)*E*.3,I+Math.sin(b)*E*.3),s.lineTo(x+Math.cos(b)*E*.82,I+Math.sin(b)*E*.82)}),r(L,()=>a(x+Math.cos(b)*E,I+Math.sin(b)*E,7,7)),r("#fff1cc",()=>a(x+Math.cos(b+ki/A)*E*.58,I+Math.sin(b+ki/A)*E*.58,4.5,4.5))}};u(235,205,150,"#f1bd55",16),u(1215,190,165,"#e8683f",18),u(1010,95,72,"#7fd0b4",12),u(560,96,46,"#7fd0b4",12),s.save();let w=3,_=()=>(w=w*16807%2147483647)/2147483647;for(let x=0;x<t;x+=68){let I=70+_()*150;if(!(x>610&&x<800)){r("#0a2a31",()=>s.rect(x,770-I,64,I+60));for(let E=770-I+16;E<760;E+=25)for(let L=0;L<3;L++)_()>.45&&r("rgba(255,214,130,.8)",()=>s.rect(x+10+L*17,E,9,12))}}r("#0a2a31",()=>{s.moveTo(704,420),s.lineTo(716,420),s.lineTo(724,500),s.lineTo(752,520);for(let x=0;x<5;x++)s.lineTo(764,520+x*52),s.lineTo(750,570+x*52);s.lineTo(752,790),s.lineTo(668,790),s.lineTo(670,778);for(let x=4;x>=0;x--)s.lineTo(670,570+x*52),s.lineTo(656,520+x*52);s.lineTo(696,500)});for(let x=0;x<5;x++)r("rgba(255,214,130,.7)",()=>s.rect(680,536+x*52,60,7));s.restore(),r("#06171d",()=>s.rect(0,768,t,e)),l(255,765,0,1.1,()=>{r("#f3c23c",()=>a(0,0,82,50)),r("#f3c23c",()=>a(44,-56,43,40)),r("#dba52b",()=>a(-14,-4,42,24,-.2)),r("#e8683f",()=>{s.moveTo(80,-60),s.lineTo(118,-50),s.lineTo(80,-38)}),r("#13262b",()=>a(56,-66,6,7)),r("#f3c23c",()=>{s.moveTo(-70,-10),s.lineTo(-108,-44),s.lineTo(-52,-36)})}),l(470,745,-.1,1.05,()=>{r("#c4512f",()=>a(-42,-72,26,20,-.6)),r("#c4512f",()=>a(42,-72,26,20,.6)),o("#c4512f",13,()=>{s.moveTo(-38,56),s.lineTo(-54,78),s.moveTo(38,56),s.lineTo(54,78)}),r("#d9603a",()=>a(0,0,76,76)),r("#fdf1d4",()=>a(0,0,57,57)),o("#17323a",8,()=>{s.moveTo(0,-36),s.lineTo(0,0),s.lineTo(24,15)})}),l(975,800,.18,1.05,()=>{o("#efe0bb",10,()=>{s.moveTo(0,-150),s.lineTo(0,22),s.arc(-20,22,20,0,ki*.9)}),r("#2f8a72",()=>{s.moveTo(-128,-70),s.quadraticCurveTo(-90,-168,0,-170),s.quadraticCurveTo(66,-168,98,-118),s.lineTo(66,-104),s.lineTo(92,-78),s.lineTo(62,-66),s.quadraticCurveTo(38,-92,16,-66),s.quadraticCurveTo(-20,-94,-50,-66),s.quadraticCurveTo(-90,-94,-128,-70)}),o("#1f6252",5,()=>{s.moveTo(0,-168),s.quadraticCurveTo(-44,-130,-50,-68),s.moveTo(0,-168),s.quadraticCurveTo(24,-120,16,-68)})}),l(1190,765,0,1.1,()=>{r("#3b9a72",()=>s.roundRect(-30,-120,60,132,30)),o("#3b9a72",25,()=>{s.moveTo(-26,-36),s.quadraticCurveTo(-66,-36,-64,-78),s.moveTo(26,-50),s.quadraticCurveTo(66,-50,64,-96)});for(let[x,I]of[[-10,-96],[10,-76],[-10,-52],[12,-34]])o("#d5f0da",4,()=>{s.moveTo(x,I),s.lineTo(x+7,I-9)});r("#e8683f",()=>a(0,-122,15,11)),r("#c4512f",()=>{s.moveTo(-50,0),s.lineTo(50,0),s.lineTo(36,60),s.lineTo(-36,60)}),r("#e07a4c",()=>s.roundRect(-56,-6,112,19,6))});for(let[x,I]of[[1,712],[-1,772]])l(720,I,0,1,()=>{s.scale(x,1),o("#f1bd55",13,()=>{s.moveTo(-92,8),s.quadraticCurveTo(0,-34,84,2)}),o("#f1bd55",13,()=>{s.moveTo(58,-22),s.lineTo(88,4),s.lineTo(52,22)})})}if(n.wide)c(n.title,t/2,250,118,n.ink,16),c(n.day,t/2-52,408,150,n.hot==="#d9603a"?"#ffcf6e":n.hot,2),c(`\uFF08${n.wk}\uFF09`,t/2+232,396,62,n.ink),c(n.sub,t/2,908,66,n.ink,14);else{let u=n.art==="tea";c(n.title,t/2,918,n.title.length>2?132:158,n.ink,n.title.length>2?22:46),c(n.day,t/2-58,1086,158,u?n.hot:"#ffcf6e",2),c(`\uFF08${n.wk}\uFF09`,t/2+(n.day.length>3?212:178),1074,64,n.ink)}let d=n.art==="tea"?"#8a5a24":"#e2b45c";o(d,7,()=>s.roundRect(24,24,t-48,e-48,26)),o(d,2.5,()=>s.roundRect(40,40,t-80,e-80,18));let g=document.createElement("canvas");g.width=g.height=256;let y=g.getContext("2d"),m=y.createImageData(256,256);for(let u=0;u<m.data.length;u+=4)m.data[u]=m.data[u+1]=m.data[u+2]=Math.random()*255,m.data[u+3]=15;return y.putImageData(m,0,0),s.fillStyle=s.createPattern(g,"repeat"),s.fillRect(0,0,t,e),i}var _i=["slam","spin","curl","push","pair","wish","poe","stack","escape"],vn=Math.PI*2/9,Pe=7.4,Kn=4.7,sv={slam:[3.3,0],spin:[3.65,0],curl:[3.3,0],push:[5.1,0],pair:[5.5,0],wish:[3.55,0],poe:[4.6,0],stack:[4.35,0],escape:[4.5,0]},Gn=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new tn(i);return s.colorSpace=ge,s.anisotropy=16,s},rv='"Noto Serif TC","Noto Serif CJK TC","Songti TC",serif';function ov(n,t){let e=(T,C={})=>new ne({color:T,roughness:.7,...C}),i=(T,C=1,$={})=>new ne({color:T,emissive:T,emissiveIntensity:C,roughness:.6,...$}),s=Gn(256,512,(T,C,$)=>{T.fillStyle="#6b4029",T.fillRect(0,0,C,$);for(let tt=0;tt<150;tt++){T.strokeStyle=`rgba(${tt%3?"28,12,6":"178,112,70"},${.05+Math.random()*.13})`,T.lineWidth=.6+Math.random()*2.2;let K=Math.random()*C,q=Math.random()*9;T.beginPath();for(let S=0;S<=$;S+=16)T.lineTo(K+Math.sin(S/70+q)*5,S);T.stroke()}}),r=e("#dcae58",{metalness:1,roughness:.27}),o=new ne({map:s,roughness:.42}),a=e("#2a1812",{roughness:.5}),l=e("#0c1c17",{roughness:.45}),c=e("#efe4c8"),f=e("#e9e4d4",{roughness:.22}),h=e("#124537",{roughness:.3,metalness:.1}),p=new Ve({color:"#124a3a",roughness:.9,sheen:.7,sheenRoughness:.45,sheenColor:new ee("#6fcaa8")}),d=new Ve({color:"#6d2419",roughness:.9,sheen:.6,sheenRoughness:.45,sheenColor:new ee("#e79a7c")}),g=i("#ffdf9c",2.2),y=e("#2f7a55",{roughness:.6,side:ze}),m=(T,C,$,tt=0,K=0,q=0,S=!0)=>{let M=new zt(C,$);return M.position.set(tt,K,q),M.castShadow=S,M.receiveShadow=!0,T.add(M),M},u=(T,C,$,tt,K,q,S,M,N=0)=>m(T,N?new Ns(q,S,M,3,N):new te(q,S,M),C,$,tt+S/2,K),w=(T,C,$,tt,K,q,S,M,N=40)=>m(T,new $t(q,S,M,N),C,$,tt+M/2,K),_=(T,C,$,tt,K,q)=>m(T,new Ke(q,24,16),C,$,tt,K),x=(T,C,$,tt,K,q,S,M=!0)=>{let N=m(T,new Me(q,S,12,64),C,$,tt,K);return M&&(N.rotation.x=Math.PI/2),N},I=new Mr,E={},L=T=>{if(!E[T]){let C=E[T]=new ne({color:"#17463a",metalness:.4,roughness:.36,envMapIntensity:.9});Promise.resolve(t.coin(T)).then($=>I.loadAsync($)).then($=>{$.colorSpace=ge,$.anisotropy=16,C.map=$,C.color.set("#fff"),C.needsUpdate=!0}).catch(()=>{})}return E[T]},A=(T,C,$,tt,K,q,S=0,M=0)=>{let N=new Qt,X=$*.17;m(N,new $t($,$,X,48,1,!0),r);for(let it of[1,-1]){let lt=m(N,new Xe($*.99,48),L(it>0?C:"back"),0,it*X/2,0);lt.rotation.x=-it*Math.PI/2}return N.position.set(tt,K+(S?$:X/2),q),N.rotation.set(S?Math.PI/2:0,0,0),M&&(S?N.rotation.z=M:N.rotation.y=M),T.add(N),N},v=(T,C,$,tt,K,q,S,M=.9)=>m(T,new Je($,tt),new ne({map:C,emissive:"#fff",emissiveMap:C,emissiveIntensity:M,roughness:.8}),K,q,S,!1),b=(T,C,$,tt,K="#f6e3b4",q="#12382d",S=.08)=>Gn(T,C,M=>{let N=M.createRadialGradient(T/2,C/2,10,T/2,C/2,T*.6);N.addColorStop(0,"#fff6d9"),N.addColorStop(1,K),M.fillStyle=K==="dark"?"#0c241d":N,M.fillRect(0,0,T,C),M.fillStyle=q,M.font=`900 ${tt}px ${rv}`,M.textAlign="center",M.textBaseline="middle",M.letterSpacing=tt*S+"px",M.fillText($,T/2+tt*S/2,C/2+tt*.04)}),R=Math.min(t.fine?4096:3072,t.max||4096),O=Gn(R,R,(T,C)=>{T.fillStyle="#0b2a21",T.fillRect(0,0,C,C),T.translate(C/2,C/2);let $=C/2/Pe;for(let S=26;S>2;S--){let M=S*.3*$,N=Math.max(12,Math.round(M/$*8/2)*2);for(let X=0;X<N;X++){let it=(X+S%2/2)*Math.PI*2/N,lt=Math.PI*M/N*1.02;T.save(),T.rotate(it),T.translate(0,-M);for(let[_t,ut]of[[1,"#7d6433"],[.955,S%3?"#0f3a2d":"#4a1d16"],[.68,"#6b562d"],[.64,"#0b2a21"],[.34,"#7d6433"],[.29,S%3?"#14493a":"#5c241a"]])T.fillStyle=ut,T.beginPath(),T.arc(0,0,lt*_t,Math.PI,0),T.lineTo(0,lt*_t*.95),T.closePath(),T.fill();T.restore()}}T.fillStyle="#0f3429",T.beginPath(),T.arc(0,0,1.05*$,0,7),T.fill(),T.strokeStyle="#a8843f";for(let[S,M]of[[1.05,9],[.98,3],[.42,5]])T.lineWidth=M*C/2048,T.beginPath(),T.arc(0,0,S*$,0,7),T.stroke();for(let S=0;S<18;S++)T.rotate(Math.PI/9),T.beginPath(),T.moveTo(0,-.46*$),T.lineTo(.07*$,-.7*$),T.lineTo(0,-.93*$),T.lineTo(-.07*$,-.7*$),T.closePath(),T.fillStyle=S%2?"#a8843f":"#642a1f",T.fill();T.setTransform(1,0,0,1,0,0);let tt=document.createElement("canvas");tt.width=tt.height=512;let K=tt.getContext("2d"),q=K.createImageData(512,512);for(let S=0;S<q.data.length;S+=4)q.data[S]=q.data[S+1]=q.data[S+2]=Math.random()*255,q.data[S+3]=26;K.putImageData(q,0,0),T.fillStyle=T.createPattern(tt,"repeat"),T.fillRect(0,0,C,C)}),D=m(n,new Xe(Pe+.1,72),new ne({map:O,color:"#b4b4b4",roughness:.96}),0,0,0,!1);D.rotation.x=-Math.PI/2;let F=Gn(2048,2048,(T,C,$)=>{T.scale(2,2),C=$=1024,T.fillStyle="#0f3a2d",T.fillRect(0,0,C,$),T.strokeStyle="rgba(222,178,96,.34)";for(let K=-1;K<10;K++)for(let q=0;q<=8;q++){T.save(),T.translate(q*128+(K%2?64:0),K*118+70);for(let S of[58,44,30,15])T.lineWidth=S===58?3.4:1.8,T.beginPath(),T.arc(0,0,S,Math.PI,0),T.stroke();T.beginPath();for(let S of[-.6,-.3,0,.3,.6])T.moveTo(0,0),T.lineTo(Math.sin(S)*58,-Math.cos(S)*58);T.lineWidth=1.3,T.stroke(),T.restore()}T.globalCompositeOperation="lighter";for(let K of[0,C]){let q=T.createRadialGradient(K,$*.4,10,K,$*.4,430);q.addColorStop(0,"rgba(255,196,110,.72)"),q.addColorStop(.35,"rgba(214,140,62,.3)"),q.addColorStop(1,"rgba(160,90,30,0)"),T.fillStyle=q,T.fillRect(0,0,C,$)}T.globalCompositeOperation="multiply";let tt=T.createLinearGradient(0,0,0,$);tt.addColorStop(0,"#8a8a8a"),tt.addColorStop(.25,"#fff"),tt.addColorStop(1,"#c4c4c4"),T.fillStyle=tt,T.fillRect(0,0,C,$)});F.wrapS=ni,F.repeat.set(-9,1);let Z=m(n,new $t(Pe,Pe,Kn-1.15,108,1,!0,vn/2+Math.PI),new ne({map:F,emissive:"#fff",emissiveMap:F,emissiveIntensity:.24,roughness:.9,side:yn}),0,1.15+(Kn-1.15)/2,0,!1),k=Gn(1024,512,(T,C,$)=>{T.scale(2,2),C=512,$=256,T.drawImage(s.image,0,0,C,$);for(let tt=0;tt<3;tt++){let K=tt*C/3+14,q=C/3-28;for(let[S,M,N]of[[0,"rgba(20,8,4,.8)",7],[6,"rgba(226,178,96,.85)",2.4],[14,"rgba(20,8,4,.45)",4]])T.strokeStyle=M,T.lineWidth=N,T.beginPath(),T.roundRect(K+S,30+S,q-S*2,$-74-S*2,10),T.stroke()}T.fillStyle="rgba(18,8,4,.75)",T.fillRect(0,$-26,C,26)});k.wrapS=ni,k.repeat.set(27,1),m(n,new $t(Pe-.05,Pe-.05,1.15,108,1,!0),new ne({map:k,roughness:.45,side:yn}),0,.575,0,!1);for(let[T,C]of[[1.16,.045],[Kn-.42,.05],[Kn-.3,.025]])x(n,r,0,T,0,Pe-.07,C);let st=Gn(2048,2048,(T,C)=>{T.scale(2,2),C=1024,T.fillStyle="#0d2c23",T.fillRect(0,0,C,C),T.translate(C/2,C/2);for(let $=0;$<72;$++)T.rotate(Math.PI/36),T.fillStyle=$%2?"#123d30":"#0d2c23",T.beginPath(),T.moveTo(0,0),T.arc(0,0,C*.47,-.0436,.0436),T.fill(),T.strokeStyle="rgba(222,178,96,.5)",T.lineWidth=1.6,T.beginPath(),T.moveTo(90,0),T.lineTo(C*.47,0),T.stroke();for(let[$,tt]of[[90,8],[104,2],[250,4],[C*.47,9]])T.strokeStyle="#cfa04c",T.lineWidth=tt,T.beginPath(),T.arc(0,0,$,0,7),T.stroke()}),J=m(n,new Xe(Pe+.1,72),new ne({map:st,emissive:"#fff",emissiveMap:st,emissiveIntensity:.35,roughness:.8}),0,Kn,0,!1);J.rotation.x=Math.PI/2,x(n,i("#ffcf86",1.5),0,Kn-.12,0,Pe-.35,.035).castShadow=!1;let H=new Qt;H.position.y=Kn-1.05,n.add(H),w(H,r,0,0,0,.03,.03,1.05,12);for(let[T,C,$]of[[1.15,0,18],[.75,.28,12],[.38,.52,7]]){x(H,r,0,C,0,T,.03);for(let tt=0;tt<$;tt++){let K=tt/$*6.283;_(H,g,Math.cos(K)*T,C-.09,Math.sin(K)*T,.062).castShadow=!1}}_(H,r,0,-.12,0,.1),H.traverse(T=>T.castShadow=!1);let P=T=>{let C=new Qt;return C.rotation.y=-T,n.add(C),C},U=Gn(128,128,T=>{let C=T.createRadialGradient(64,64,2,64,64,64);C.addColorStop(0,"rgba(255,214,140,.9)"),C.addColorStop(.3,"rgba(255,190,100,.28)"),C.addColorStop(1,"rgba(255,170,70,0)"),T.fillStyle=C,T.fillRect(0,0,128,128)}),Y=new nn({map:U,transparent:!0,blending:Bn,depthWrite:!1}),V=(T,C,$,tt,K,q=0)=>{let S=new zt(new Je(K,K),Y);return S.position.set(C,$,tt),S.rotation.y=q,T.add(S),S};for(let T=0;T<9;T++){let C=P((T+.5)*vn),$=-Pe+.14;u(C,o,0,0,$,.46,Kn-.4,.26);for(let tt of[-.17,.17])u(C,r,tt,1.3,$+.135,.022,Kn-2,.02);u(C,r,0,0,$,.56,.14,.36),u(C,r,0,Kn-.62,$,.6,.12,.4),u(C,r,0,1.12,$,.54,.08,.34);for(let tt=0;tt<3;tt++)m(C,new $t(.13-tt*.03,.05,.16+tt*.13,24,1,!0),tt?r:i("#ffe2ae",1.5,{side:ze}),0,3+tt*0-(tt?.12+tt*.08:0),$+.22,!1);_(C,g,0,3.02,$+.22,.07).castShadow=!1,V(C,0,3.05,$+.36,1.7)}let W=[],Q={};_i.forEach((T,C)=>Q[T]=P(C*vn));let nt=(T,C,$,tt,K,q,S)=>{let M=new Qt,N=Math.atan2(K,Pe-.12);M.position.set(Math.sin(N)*(Pe-.15),q,-Math.cos(N)*(Pe-.15)),M.rotation.y=-N,T.add(M),u(M,r,0,0,0,$+.1,tt+.1,.08,.03);let X=v(M,C,$,tt,0,tt/2+.05,.046,.42);if(S){X.userData.poster=C.image,u(M,r,0,tt+.2,.12,$*.55,.035,.06,.012);for(let it of[-1,1])u(M,r,it*$*.2,tt+.08,.06,.018,.13,.1)}return M},j=(T,C,$,tt,K)=>{let q=td(Jf.find(M=>M.id===C)),S=new tn(q);S.colorSpace=ge,S.anisotropy=16,nt(T,S,K,K*q.height/q.width,$,tt,C)},ot=(T,C,$)=>{let tt=document.createElement("canvas");tt.width=tt.height=512;let K=tt.getContext("2d"),q=new tn(tt);q.colorSpace=ge,q.anisotropy=16,K.fillStyle="#0f3a2e",K.fillRect(0,0,512,512),K.translate(256,256);for(let M=0;M<24;M++)K.fillStyle=M%2?"#154a3a":"#0f3a2e",K.beginPath(),K.moveTo(0,0),K.arc(0,0,400,M*Math.PI/12,(M+1)*Math.PI/12),K.fill();K.strokeStyle="#dcae58";for(let[M,N]of[[214,7],[200,2.5]])K.lineWidth=N,K.beginPath(),K.arc(0,0,M,0,7),K.stroke();let S=new Image;S.onload=()=>{let M=Math.min(330/S.width,330/S.height);K.drawImage(S,-S.width*M/2,-S.height*M/2,S.width*M,S.height*M),q.needsUpdate=!0},S.src=t.toy(C),nt(T,q,1.02,1.02,$,1.62)},ht=(T,C,$,tt,K)=>{let q=new Qt;q.position.set(C,$,tt),T.add(q),x(q,r,0,0,0,K,K*.07,!1),x(q,r,0,0,0,K*.2,K*.06,!1);for(let M=0;M<5;M++){let N=M*1.2566+.3,X=x(q,r,Math.cos(N)*K*.57,Math.sin(N)*K*.57,0,K*.26,K*.035,!1)}let S=m(q,new $t(K*.93,K*.93,.03,48),l,0,0,-.03);return S.rotation.x=Math.PI/2,q},dt=(T,C,$,tt,K)=>{let q=new Qt;q.position.set($,0,tt),q.rotation.y=K,T.add(q);let S=new In;S.absarc(0,0,.52,Math.PI*1,Math.PI*2,!1),S.lineTo(.37,0),S.absarc(0,0,.37,Math.PI*2,Math.PI,!0),S.closePath();let M=m(q,new Ln(S,{depth:.62,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:5,curveSegments:28}),C,0,.86,0);M.rotation.x=Math.PI/2;for(let X of[-.445,.445])u(q,C,X,.2,.17,.24,.52,.36,.09);w(q,C,0,.2,.03,.42,.42,.2);let N=m(q,new Ke(.42,32,16),C,0,.42,.05);N.scale.y=.24;for(let X=0;X<4;X++){let it=X*1.571+.785;w(q,r,Math.cos(it)*.34,0,Math.sin(it)*.34+.03,.025,.016,.2,10)}return q},yt=(T,C,$,tt=1)=>{let K=new Qt;K.position.set(C,0,$),K.scale.setScalar(tt),T.add(K),w(K,r,0,0,0,.24,.17,.42,28);for(let q=0;q<13;q++){let S=q*2.4,M=.7+q%4*.24,N=new In;N.moveTo(0,0),N.quadraticCurveTo(.13,.4,0,.95),N.quadraticCurveTo(-.13,.4,0,0);let X=m(K,new Ln(N,{depth:.006,bevelEnabled:!1}),y,0,.36,0);X.rotation.order="YXZ",X.rotation.set(.22+q%4*.16,S,0),X.scale.y=M}},et=(T,C,$,tt,K,q,S,M,N=.032)=>{for(let X=0;X<S;X++)for(let it of[-1,1])_(T,g,C-K/2+K*X/(S-1),$+it*q/2,tt,N).castShadow=!1;for(let X=1;X<M;X++)for(let it of[-1,1])_(T,g,C+it*K/2,$-q/2+q*X/M,tt,N).castShadow=!1};{let T=Q.slam,C=-Pe+.12;u(T,a,0,0,C,2.7,3.05,.14);for(let K of[-1,1]){u(T,d,K*.62,.06,C+.06,1.18,2.86,.12,.03);for(let M=0;M<4;M++)for(let N=0;N<7;N++)_(T,r,K*.62-.4+M*.267,.42+N*.36,C+.13,.02);let q=x(T,r,K*.62,2.05,C+.13,.27,.035,!1),S=m(T,new Xe(.26,32),i("#ffd894",.9),K*.62,2.05,C+.128,!1);u(T,r,K*.14,.95,C+.15,.05,.6,.05,.02)}for(let[K,q,S]of[[2.9,3.05,.09],[1.44,-1,0]])S&&u(T,r,0,q,C+.02,K,S,.24);u(T,l,0,3.2,C+.2,2.9,.78,.5,.05),u(T,r,0,3.16,C+.2,3,.06,.58),u(T,r,0,3.96,C+.2,3,.06,.58),v(T,b(1024,256,"\u653E\u6620\u5927\u5EF3",150,"#f1d79b","#5e1f16",.18),2.56,.56,0,3.59,C+.462,.95),et(T,0,3.59,C+.47,2.76,.69,17,4);for(let K of[-1,1]){let q=K*1.02;w(T,r,q,0,-5.6,.15,.17,.05),w(T,r,q,0,-5.6,.025,.025,.95,14),_(T,r,q,.99,-5.6,.055);let S=new zi([[1.02,.86,-5.6],[1.28,.62,-5.75],[1.6,.56,-5.95],[1.9,.72,-6.15],[2.05,.86,-6.3]].map(M=>new G(M[0]*K,M[1],M[2])));m(T,new is(S,30,.035,10),d),w(T,r,K*2.05,0,-6.3,.15,.17,.05),w(T,r,K*2.05,0,-6.3,.025,.025,.95,14),_(T,r,K*2.05,.99,-6.3,.055)}let $=-4.2;w(T,r,0,0,$,.4,.44,.05),w(T,o,0,.05,$,.09,.15,.52),w(T,o,0,.56,$,.86,.8,.1,64),w(T,e("#1d5a47",{roughness:.98}),0,.655,$,.79,.79,.01,64),x(T,r,0,.665,$,.82,.035),x(T,r,0,.666,$,.6,.004),A(T,"13",.21,-.22,.665,$+.3),A(T,"23",.21,.2,.72,$-.16).rotation.set(-.42,0,-.3),dt(T,p,-1.42,$-.25,1.35),dt(T,p,1.42,$-.25,-1.35)}{let T=Q.spin,C=-4.8;w(T,r,0,0,C,.62,.68,.07,8),w(T,o,0,.07,C,.4,.54,.7,8);for(let q=0;q<8;q++){let S=(q+.5)*.7854,M=u(T,r,Math.cos(S)*.47,.1,C+Math.sin(S)*.47,.03,.64,.03)}let $=[[0,0],[.35,.02],[.62,.1],[.82,.24],[.92,.4],[.98,.4],[.9,.18],[.66,-.02],[.3,-.1],[0,-.1]].map(q=>new St(...q));m(T,new Cn($,64),new ne({color:"#17463a",roughness:.3,metalness:.35,side:ze}),0,.87,C),x(T,r,0,1.27,C,.95,.045),x(T,r,0,.975,C,.6,.012);for(let q of[.4,2.5,4.6]){let S=u(T,d,Math.cos(q)*1.02,1.2,C+Math.sin(q)*1.02,.16,.13,.22,.03);S.rotation.y=-q,_(T,r,Math.cos(q)*1.14,1.26,C+Math.sin(q)*1.14,.045)}let tt=A(T,"07",.24,-.2,.92,C+.1,1,.5);tt.rotation.x=1.35;let K=A(T,"20",.24,.24,.94,C-.12,1,-.6);K.rotation.x=1.75,j(T,"snack1",-1.5,1.42,1.2),j(T,"spring",0,1.5,1.2),j(T,"snack2",1.5,1.42,1.2),yt(T,-2.1,-6.35,1.05)}{let T=Q.curl,C=-4.95,$=3.4;for(let q of[C-$/2+.35,C+$/2-.35])for(let S of[-.42,.42])w(T,r,S,0,q,.05,.035,.62,16);u(T,o,0,.6,C,1.34,.2,$+.2,.05);let tt=Gn(384,1024,(q,S,M)=>{let N=q.createLinearGradient(0,0,S,M);N.addColorStop(0,"#e6f4f0"),N.addColorStop(.5,"#cfe6e2"),N.addColorStop(1,"#e9f5f2"),q.fillStyle=N,q.fillRect(0,0,S,M),q.strokeStyle="rgba(255,255,255,.75)";for(let X=0;X<70;X++){q.lineWidth=.7+Math.random();let it=Math.random()*S,lt=Math.random()*M;q.beginPath(),q.moveTo(it,lt),q.lineTo(it+(Math.random()-.5)*70,lt+(Math.random()-.5)*190),q.stroke()}for(let[X,it]of[[150,"#1d6a54"],[104,"#eef7f4"],[62,"#a8432f"],[24,"#f4ead0"]])q.fillStyle=it,q.beginPath(),q.arc(S/2,190,X,0,7),q.fill();q.fillStyle="rgba(168,67,47,.7)",q.fillRect(0,760,S,8)}),K=m(T,new Je(1.14,$),new Ve({map:tt,roughness:.12,clearcoat:1,envMapIntensity:1.1}),0,.806,C);K.rotation.x=-Math.PI/2;for(let q of[-1,1])u(T,r,q*.6,.8,C,.05,.05,$+.1,.015);for(let[q,S,M]of[["02",.1,-6],["28",-.26,-5.6],["11",.33,-5.75],["15",-.05,-4.05]])A(T,q,.15,S,.806,M);ht(T,-1.15,2.35,-Pe+.32,.5),ht(T,0,2.75,-Pe+.18,.66),ht(T,1.15,2.35,-Pe+.32,.5),dt(T,d,-1.75,-5.9,.75),dt(T,d,1.75,-5.9,-.75)}{let T=Q.push,C=-6.55;u(T,h,0,0,C,1.75,.92,1.05,.05),u(T,o,0,.92,C-.42,1.75,1.75,.2);for(let N of[-1,1])u(T,h,N*.83,.92,C,.1,1.75,1.05,.03),u(T,r,N*.89,.05,C+.53,.03,2.6,.03);u(T,h,0,2.55,C,1.75,.14,1.05,.03),u(T,l,0,2.68,C+.22,1.75,.46,.6,.05),v(T,b(768,192,"\u63A8\u5E63\u6A5F",132,"#ffd98c","#7a2417",.2),1.5,.34,0,2.91,C+.525,1.1),et(T,0,2.91,C+.54,1.64,.42,11,3,.026),u(T,e("#245f4e",{roughness:.5,metalness:.3}),0,.92,C+.02,1.56,.07,.85),u(T,e("#2f7a64",{roughness:.45,metalness:.3}),0,.98,C-.16,1.56,.14,.5);let $=7,tt=()=>($=$*16807%2147483647)/2147483647;for(let N=0;N<46;N++){let X=N<20,it=String(1+Math.floor(tt()*30)).padStart(2,"0"),lt=A(T,it,.1,(tt()-.5)*1.36,(X?1.12:.99)+tt()*.05,X?C-.34+tt()*.36:C+.16+tt()*.24);lt.rotation.x=(tt()-.5)*.35,lt.rotation.z=(tt()-.5)*.35}let K=ri("4",!0);K.scale.setScalar(.15),K.position.set(.4,1.14,C-.05),T.add(K);let q=ri("1",!0);q.scale.setScalar(.15),q.position.set(-.42,1.14,C-.1),T.add(q);let S=v(T,Gn(512,512,(N,X)=>{N.fillStyle="#0f3a2e",N.fillRect(0,0,X,X),N.translate(X/2,X);for(let it=0;it<24;it++)N.fillStyle=it%2?"#e5b75f":"#1d5e4b",N.beginPath(),N.moveTo(0,0),N.arc(0,0,800,Math.PI+it*Math.PI/24,Math.PI+(it+1)*Math.PI/24),N.fill()}),1.56,1.5,0,1.8,C-.31,.55);u(T,l,0,.28,C+.53,1.1,.34,.03,.02),u(T,r,0,.62,C+.54,1.5,.03,.03),u(T,r,.6,.72,C+.55,.16,.1,.04,.01);let M=m(T,new Je(1.6,1.6),new Ve({color:"#dff5ea",transparent:!0,opacity:.07,roughness:.05,metalness:0}),0,1.78,C+.5,!1);ot(T,"5",-1.66),ot(T,"6",1.66)}{let T=Q.pair,C=-Pe+.22;u(T,o,0,1.38,C,3,2.5,.12,.04),u(T,r,0,1.46,C+.045,2.86,2.34,.05);let $=u(T,e("#134437",{roughness:.95}),0,1.5,C+.06,2.78,2.26,.05),tt={2:"03",9:"19",14:"03",21:"27",25:"10"};for(let K=0;K<30;K++){let q=-1.12+K%6*.448,S=3.42-Math.floor(K/6)*.42,M=A(T,tt[K]||"back",.17,0,0,0);M.position.set(q,S,C+.11),M.rotation.x=Math.PI/2}u(T,r,0,3.98,C+.2,1.5,.05,.08,.02);for(let K of[-.6,.6])u(T,r,K,3.86,C+.1,.03,.14,.2);u(T,o,0,.72,-6.75,2.5,.09,.5,.03),u(T,r,0,.7,-6.75,2.52,.025,.52);for(let K of[-1.1,1.1])for(let q of[-6.57,-6.93])w(T,r,K,0,q,.03,.02,.72,12);for(let K of[-.95,.95])w(T,h,K,.81,-6.75,.05,.1,.26),m(T,new $t(.09,.2,.22,32,1,!0),i("#ffe0a6",1.1,{side:ze}),K,1.17,-6.75,!1),V(T,K,1.15,-6.5,1);u(T,d,-.15,.81,-6.75,.42,.06,.28,.01),u(T,c,-.13,.87,-6.75,.38,.05,.25,.01),ht(T,.38,.97,-6.72,.16),yt(T,-2.05,-6.4),yt(T,2.05,-6.4)}{let T=Q.wish,C=-5.25,$=e("#d8d2bd",{roughness:.45}),tt=Gn(512,768,(Tt,Mt,Rt)=>{let Bt=Tt.createLinearGradient(0,0,0,Rt);Bt.addColorStop(0,"#0a2f3a"),Bt.addColorStop(.6,"#175a55"),Bt.addColorStop(1,"#2d7c66"),Tt.fillStyle=Bt,Tt.fillRect(0,0,Mt,Rt);for(let Zt=0;Zt<90;Zt++)Tt.fillStyle=`rgba(255,236,180,${.3+Math.random()*.7})`,Tt.beginPath(),Tt.arc(Math.random()*Mt,Math.random()*Rt*.72,Math.random()*2.6+.6,0,7),Tt.fill();Tt.fillStyle="#ffe9b4",Tt.shadowColor="#ffdf9a",Tt.shadowBlur=50,Tt.beginPath(),Tt.arc(Mt*.66,Rt*.27,46,0,7),Tt.fill(),Tt.shadowBlur=0,Tt.fillStyle="#0f4448",Tt.beginPath(),Tt.arc(Mt*.7,Rt*.255,40,0,7),Tt.fill()}),K=new In;K.moveTo(-1.15,0),K.lineTo(-1.15,2),K.absarc(0,2,1.15,Math.PI,0,!0),K.lineTo(1.15,0),K.closePath();let q=new Ln(K,{depth:.02,bevelEnabled:!1,curveSegments:40}),S=q.attributes.uv;for(let Tt=0;Tt<S.count;Tt++)S.setXY(Tt,(S.getX(Tt)+1.15)/2.3,S.getY(Tt)/3.15);m(T,q,new ne({map:tt,emissive:"#fff",emissiveMap:tt,emissiveIntensity:.6}),0,.5,-Pe+.2,!1);let M=[];for(let Tt=0;Tt<=40;Tt++){let Mt=Math.PI-Tt/40*Math.PI;M.push(new G(Math.cos(Mt)*1.2,2.5+Math.sin(Mt)*1.2,-Pe+.24))}m(T,new is(new zi([new G(-1.2,.5,-Pe+.24),new G(-1.2,1.6,-Pe+.24),...M,new G(1.2,1.6,-Pe+.24),new G(1.2,.5,-Pe+.24)]),120,.055,12),r);let N=[[1.02,0],[1.16,.06],[1.12,.14],[1.2,.36],[1.28,.44],[1.27,.5],[1.1,.5],[1.05,.4],[1.02,.12],[0,.12]].map(Tt=>new St(...Tt));m(T,new Cn(N,72),$,0,0,C),x(T,r,0,.46,C,1.285,.018);let X=new Ve({color:"#49b09b",transparent:!0,opacity:.72,roughness:.04,metalness:.05,envMapIntensity:1.6,emissive:"#1b6f62",emissiveIntensity:.35}),it=m(T,new Xe(1.06,64),X,0,.41,C,!1);it.rotation.x=-Math.PI/2,w(T,$,0,.12,C,.12,.2,.7),m(T,new Cn([[0,0],[.2,.02],[.46,.16],[.52,.24],[.45,.24],[.2,.1],[0,.1]].map(Tt=>new St(...Tt)),56),$,0,.8,C);let lt=m(T,new Xe(.46,48),X,0,1,C,!1);lt.rotation.x=-Math.PI/2,w(T,r,0,.95,C,.05,.09,.3),_(T,r,0,1.29,C,.075);let _t=new nn({color:"#d8fff2",transparent:!0,opacity:.34,depthWrite:!1});W.push(Tt=>{_t.opacity=.3+Math.sin(Tt*5)*.07,it.position.y=.41+Math.sin(Tt*1.7)*.004});for(let Tt=0;Tt<9;Tt++){let Mt=Tt*.698,Rt=[[.5,1.04],[.62,1.06],[.74,.86],[.8,.42]].map(Bt=>new G(Math.cos(Mt)*Bt[0],Bt[1],C+Math.sin(Mt)*Bt[0]));m(T,new is(new zi(Rt),18,.012,6),_t,0,0,0,!1)}let ut=5,vt=()=>(ut=ut*16807%2147483647)/2147483647;for(let Tt=0;Tt<16;Tt++){let Mt=vt()*6.28,Rt=.35+vt()*.6,Bt=A(T,String(1+Tt).padStart(2,"0"),.09,Math.cos(Mt)*Rt,.4,C+Math.sin(Mt)*Rt);Bt.rotation.x=(vt()-.5)*.3}A(T,"06",.13,.55,.5,C+1.02,1,.2).rotation.x=1.2,yt(T,-1.75,-6.45,1.15),yt(T,1.75,-6.45,1.15)}{let T=Q.poe,C=-6.1,$=Gn(512,512,(K,q)=>{let S=K.createRadialGradient(q/2,q/2,40,q/2,q/2,q/2);S.addColorStop(0,"#fff0c4"),S.addColorStop(.75,"#f2c777"),S.addColorStop(1,"#b9762f"),K.fillStyle=S,K.fillRect(0,0,q,q),K.strokeStyle="rgba(120,50,20,.55)",K.lineWidth=7;for(let M=-3;M<4;M++)K.beginPath(),K.moveTo(q/2+M*72,0),K.lineTo(q/2+M*72,q),K.moveTo(0,q/2+M*72),K.lineTo(q,q/2+M*72),K.stroke()});v(T,$,1,1,0,2.45,-Pe+.2,.8).geometry=new Xe(.92,56),x(T,o,0,2.45,-Pe+.24,.98,.08,!1),x(T,r,0,2.45,-Pe+.28,.89,.018,!1),u(T,a,0,.86,C,2.2,.09,.72,.02),u(T,d,0,.62,C+.3,2,.24,.04);for(let K=0;K<9;K++)_(T,r,-.88+K*.22,.74,C+.33,.026);u(T,r,0,.85,C+.365,2.2,.02,.02);for(let K of[-1,1])for(let q of[-.28,.28])u(T,a,K*.98,0,C+q,.09,.86,.09,.02);for(let K of[-1,1]){let q=u(T,a,K*1.14,.9,C,.26,.07,.72,.02);q.rotation.z=K*.5}w(T,r,0,.95,C-.12,.2,.13,.16),x(T,r,0,1.11,C-.12,.2,.018);for(let K of[-.05,0,.05])w(T,d,K,1.08,C-.12,.006,.006,.34,6),_(T,i("#ff8a4a",3),K,1.43,C-.12,.011);for(let K of[-1,1]){w(T,r,K*.72,.95,C-.1,.05,.09,.1),w(T,d,K*.72,1.05,C-.1,.045,.045,.24,20);let q=_(T,i("#ffd27a",3),K*.72,1.34,C-.1,.026);q.scale.y=1.9,V(T,K*.72,1.36,C,.8)}w(T,r,0,.95,C+.2,.36,.33,.02,48),A(T,"22",.13,-.15,.97,C+.21);let tt=A(T,"back",.13,.16,.97,C+.18);for(let K of[-1,1]){let q=K*1.5;w(T,r,q,3.5,-6.3,.012,.012,1.2,8);let S=_(T,i("#e0553a",.75),q,3.1,-6.3,.33);S.scale.y=.82;for(let M=0;M<6;M++){let N=x(T,r,q,3.1,-6.3,.335,.007,!1);N.rotation.y=M*.5236,N.scale.y=.82}w(T,r,q,3.35,-6.3,.13,.15,.05),w(T,r,q,2.8,-6.3,.15,.13,.05),w(T,d,q,2.46,-6.3,.02,.045,.34,12),V(T,q,3.1,-5.9,1.9)}for(let K of[-1,1])w(T,d,K*.62,0,-5.05,.26,.24,.1,36),w(T,d,K*.62,.1,-5.05,.27,.27,.07,36)}{let T=Q.stack,C=-5.55;u(T,o,0,0,C,3.1,1.02,.62,.04);for(let S=0;S<5;S++)u(T,h,-1.2+S*.6,.2,C+.31,.48,.62,.03,.02),u(T,r,-1.5+S*.6,.14,C+.325,.02,.74,.02);u(T,r,1.5,.14,C+.325,.02,.74,.02),u(T,r,0,.02,C+.03,3.12,.08,.62),u(T,f,0,1.02,C+.02,3.3,.07,.8,.03);let $=11,tt=()=>($=$*16807%2147483647)/2147483647;for(let S=0;S<17;S++)A(T,String(1+S*7%30).padStart(2,"0"),.17,-.02+Math.sin(S*.55)*.035+(tt()-.5)*.03,1.09+S*.0292,C+.12+(tt()-.5)*.03,0,tt()*6);{let M=e("#8e2f22",{roughness:.35});u(T,M,-1,1.09,C,.74,.2,.56,.03);for(let lt of[-.34,.34])for(let _t of[-.25,.25])u(T,r,-1+lt,1.29,C+_t,.03,.66,.03);u(T,M,-1,1.95,C,.8,.13,.62,.04),u(T,r,-1,1.94,C,.82,.025,.64),v(T,b(384,96,"\u7206\u7C73\u82B1",66,"#ffdf9a","#7a2417",.2),.6,.1,-1,2.016,C+.315,1);let N=420,X=new yr(new Ke(.032,7,5),i("#f6d77c",.32),N),it=new Ze;for(let lt=0;lt<N;lt++){let _t=tt()*6.28,ut=Math.sqrt(tt());it.position.set(-1+Math.cos(_t)*ut*.3,1.3+tt()*.3*(1-ut*.55),C+Math.sin(_t)*ut*.22),it.scale.setScalar(.7+tt()*.6),it.updateMatrix(),X.setMatrixAt(lt,it.matrix)}T.add(X),w(T,r,-1,1.62,C,.12,.15,.14),w(T,r,-1,1.76,C,.012,.012,.2,8),m(T,new te(.7,.66,.52),new Ve({color:"#e8fff5",transparent:!0,opacity:.09,roughness:.04}),-1,1.62,C,!1),V(T,-1,1.65,C+.33,1.3)}let K=(S,M,N)=>{let X=Gn(256,64,it=>{for(let lt=0;lt<16;lt++)it.fillStyle=lt%2?"#f3e8cb":"#9c3425",it.fillRect(lt*16,0,16,64)});m(T,new $t(.11,.08,N,28,1,!0),new ne({map:X,side:ze}),S,1.09+N/2,M);for(let it=0;it<34;it++){let lt=tt()*6.28,_t=Math.sqrt(tt())*.095;m(T,new Ke(.026,7,5),i("#f6d77c",.25),S+Math.cos(lt)*_t,1.09+N+tt()*.045*(1.3-_t*9),M+Math.sin(lt)*_t)}};K(.62,C+.18,.24),K(.88,C+.02,.24);for(let[S,M]of[[1.2,"#c4502f"],[1.38,"#2f8a66"]])w(T,new Ve({color:M,roughness:.1,transparent:!0,opacity:.85}),S,1.09,C+.1,.06,.048,.2,24),w(T,c,S+.02,1.2,C+.1,.007,.007,.22,8);let q=-Pe+.3;for(let S of[1.75,2.35]){u(T,o,0,S,q,2.7,.05,.3),u(T,r,0,S,q+.15,2.7,.05,.015);for(let M=0;M<15;M++){let N=["#a8432f","#dcae58","#2f8a66","#e9dfc2","#3b6e86"][(M*3+(S>2?1:0))%5],X=.24+M%3*.06,it=-1.24+M*.177;w(T,new Ve({color:N,roughness:.12,clearcoat:.6}),it,S+.05,q,.045,.05,X,18),w(T,r,it,S+.05+X,q,.018,.03,.07,14)}}u(T,l,0,2.95,q+.02,2.3,.62,.16,.03),u(T,r,0,2.92,q+.02,2.36,.03,.2),v(T,b(1024,256,"\u8CA9\u8CE3\u90E8",150,"#f1d79b","#12382d",.3),2.16,.5,0,3.26,q+.105,.95);for(let S of[-.85,.05,.95])w(T,r,S,0,-4.75,.17,.2,.03),w(T,r,S,0,-4.75,.025,.025,.62,14),w(T,d,S,.62,-4.75,.2,.18,.1,36),x(T,r,S,.64,-4.75,.195,.012)}{let T=Q.escape,C=-5.9;for(let q of[-1.25,1.25])for(let S of[-.36,.36])w(T,r,q,0,C+S,.035,.022,.24,12);u(T,p,0,.23,C,2.8,.22,1.02,.06);for(let q of[-.62,.62])u(T,p,q,.42,C+.08,1.22,.2,.86,.08);u(T,p,0,.3,C-.42,2.8,.98,.26,.11);for(let q=0;q<6;q++)for(let S=0;S<2;S++)_(T,r,-1.05+q*.42,.82+S*.25,C-.285,.018);for(let q of[-1,1])u(T,p,q*1.36,.23,C,.26,.6,1.02,.1);for(let[q,S,M]of[[-.95,d,.25],[.98,r,-.2]])u(T,S===r?e("#c89a48",{roughness:.95}):S,q,.6,C-.16,.42,.42,.15,.07).rotation.set(-.25,0,M);let $=A(T,"18",.105,.42,0,C+.62,1,-.35);$.rotation.x=1.42,V(T,.42,.12,C+.74,.7);let tt=A(T,"05",.105,-.4,0,C+.2),K=ri("w",!1);K.scale.setScalar(.52),K.position.set(-1,0,-4.75),K.rotation.y=.95,T.add(K),W.push(q=>{K.parts.head.rotation.y=Math.sin(q*.7)*.32,K.parts.head.rotation.x=.1+Math.sin(q*1.1)*.05,$.position.x=.42+Math.sin(q*.9)*.05}),w(T,r,1.95,0,-6.2,.2,.22,.04),w(T,r,1.95,0,-6.2,.022,.022,1.75,12),m(T,new $t(.16,.32,.36,40,1,!0),i("#ffdda0",1.1,{side:ze}),1.95,1.86,-6.2,!1),V(T,1.95,1.8,-5.8,1.9);{let q=new Qt;q.position.set(-2,0,-6.2),q.rotation.y=.75,T.add(q);for(let M=0;M<3;M++){let N=M*2.094+.5;w(q,o,Math.cos(N)*.2,0,Math.sin(N)*.2,.02,.026,1.15,10).rotation.set(Math.sin(N)*-.3,0,Math.cos(N)*.3)}u(q,l,0,1.12,0,.3,.36,.5,.04),u(q,r,0,1.12,0,.31,.025,.51);let S=w(q,r,0,1.22,.36,.075,.06,.24,24);S.rotation.x=Math.PI/2;for(let M of[[0,1.72,-.2],[0,1.72,.24]]){let N=ht(q,...M,.21);N.rotation.y=Math.PI/2}}j(T,"nye",0,1.52,2.35)}let ft=Gn(512,512,T=>{let C=T.createRadialGradient(256,256,150,256,256,256);C.addColorStop(0,"rgba(255,200,100,0)"),C.addColorStop(.55,"rgba(255,206,116,.16)"),C.addColorStop(.78,"rgba(255,216,136,.85)"),C.addColorStop(.84,"rgba(255,206,116,.28)"),C.addColorStop(1,"rgba(255,200,100,0)"),T.fillStyle=C,T.fillRect(0,0,512,512)}),B={};for(let[T,C,$,tt]of[["slam",4.2,2.4,2.4],["spin",4.8,2.3,2.3],["curl",4.9,2.3,4.6],["push",6.3,2.7,2.3],["pair",6.5,3.4,1.9],["wish",5.25,3.5,3.5],["poe",5.95,3.3,2.2],["stack",5.4,4.3,2.1],["escape",5.7,4,2.3]]){let K=new zt(new Je($,tt),new nn({map:ft,transparent:!0,blending:Bn,depthWrite:!1}));K.rotation.x=-Math.PI/2,K.position.set(0,.015,-C),Q[T].add(K),B[T]=K}return{bay:Q,spot:B,live:W}}function av(n,t){let e=document.createElement("canvas");e.width=512,e.height=256;let i=e.getContext("2d"),s=i.createLinearGradient(0,0,0,256);s.addColorStop(0,"#ffe9bd"),s.addColorStop(.25,"#8d7a55"),s.addColorStop(.5,"#27483b"),s.addColorStop(1,"#0d1f18"),i.fillStyle=s,i.fillRect(0,0,512,256),i.fillStyle="#fff3d0";for(let c=0;c<9;c++)i.fillRect(c*57+10,84,16,26);i.fillRect(190,6,130,26);let r=new tn(e);r.mapping=Ss,r.colorSpace=ge;let o=new es(t);n.environment=o.fromEquirectangular(r).texture,o.dispose(),r.dispose(),n.environmentIntensity=.5;let a=new rs("#ffd79a",30,0,1.7);a.position.set(0,Kn-1.15,0),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-.002,a.shadow.normalBias=.02,a.shadow.radius=5,a.shadow.camera.near=.3,a.shadow.camera.far=12;let l=new wr("#ffdca6",58,14,.62,.9,1.6);return n.add(a,l,l.target,new ss("#ffe2b8","#173c30",.42)),c=>{let f=Math.sin(c),h=-Math.cos(c);l.position.set(f*2.2,Kn-.5,h*2.2),l.target.position.set(f*5.6,.7,h*5.6)}}function lv(n,t,e,i=0,s=0){let r=Math.sin(t),o=-Math.cos(t),a=(e<.8?1.9:1.7)-s*2.6;n.fov=e<.8?57:46,n.aspect=e,n.position.set(-r*a,2.15-s*.35,-o*a),n.lookAt(r*6,1.42+i*6-s*.4,o*6),n.updateProjectionMatrix()}function ed(n){let{cv:t}=n,e=new gr({canvas:t,antialias:!0,powerPreference:"high-performance"}),i=new xr,s=new un(57,1,.1,40),r=devicePixelRatio||1,o=r<1.5?1.25:1.5,a=r<1.5?2:Math.min(r,2.5);n.fine=!matchMedia("(pointer:coarse)").matches,n.max=e.capabilities.maxTextureSize,e.setPixelRatio(a),i.background=new ee("#071a15"),e.toneMapping=lo,e.toneMappingExposure=1.08,e.shadowMap.enabled=!0,e.shadowMap.type=ao;let l=ov(i,n),c=av(i,e);e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;let f={},h=P=>P-Math.PI*2*Math.round(P/(Math.PI*2));_i.forEach((P,U)=>{let Y=document.createElement("button");Y.type="button",Y.className="tg",Y.dataset.room=P,Y.innerHTML=`${n.icon(P)}<span><b>${n.names[P]}</b><i>\u9EDE\u4E00\u4E0B\u958B\u59CB\u73A9</i></span>`,Y.onclick=()=>D(P),Y.onfocus=()=>{Y.matches(":focus-visible")&&R(U)},n.tags.append(Y),f[P]=Y});let p=n.at===void 0?be?0:-.75:n.at,d=n.at||0,g=0,y=!0,m=0,u=0,w=performance.now(),_=null,x=null,I=2,E=0,L=0,A=-1,v=new G,b=new xi,R=P=>{d=p+h(P*vn-p)},O=P=>{d=(Math.round(d/vn)+P)*vn},D=P=>{if(x)return;let U=_i.indexOf(P);R(U),_=null,Ct("clink",.35),f[P].classList.add("wait");let Y=performance.now(),V=Math.min(1,Math.abs(h(U*vn-p))/vn);x={z:0,f:W=>{let Q=Math.max(0,Math.min(1,(W-Y-V*380)/(be?1:720)));x.z=Q*Q*(3-2*Q),n.fade(Math.max(0,(Q-.45)/.55)),Q===1&&!x.done&&(x.done=1,Promise.resolve(n.play(P)).then(()=>{f[P].classList.remove("wait"),x=null,n.fade(0),I=3}))}}};t.onpointerdown=P=>{x||(t.setPointerCapture(P.pointerId),_={id:P.pointerId,x:P.clientX,y:P.clientY,sx:P.clientX,sy:P.clientY,vx:0,t:P.timeStamp,far:0,yaw:p})},t.onpointermove=P=>{if(!_||P.pointerId!==_.id)return;let U=P.clientX-_.x,Y=P.clientY-_.y,V=Math.max(1,P.timeStamp-_.t);_.far=Math.max(_.far,Math.hypot(P.clientX-_.sx,P.clientY-_.sy));let W=-1.05/Math.min(m,620);p+=U*W,g=Math.max(-.2,Math.min(.42,g+Y*.0016)),_.vx=_.vx*.6+U*W/V*.4,_.x=P.clientX,_.y=P.clientY,_.t=P.timeStamp,d=p,_.far>24&&n.idle()},t.onpointerup=t.onpointercancel=P=>{if(!_||P.pointerId!==_.id)return;let U=_;if(_=null,U.far<9&&P.type==="pointerup")return d=Math.round(p/vn)*vn,F(P);let Y=p-U.yaw,V=P.timeStamp-U.t>90?0:U.vx;d=Math.round((p+V*260+Math.sign(Y)*Math.min(.3,Math.abs(Y)*1.4)*vn)/vn)*vn};let F=P=>{let U=t.getBoundingClientRect();b.setFromCamera(new St((P.clientX-U.left)/U.width*2-1,1-(P.clientY-U.top)/U.height*2),s);for(let Y of b.intersectObjects(_i.map(V=>l.bay[V]),!0)){if(Y.object.material.blending===Bn)continue;if(Y.object.userData.poster)return n.zoom&&n.zoom(Y.object.userData.poster);let V=Y.object;for(;V&&!_i.some(nt=>l.bay[nt]===V);)V=V.parent;let W=_i.find(nt=>l.bay[nt]===V),Q=Math.hypot(Y.point.x,Y.point.z);return W!=="pair"&&Q>Pe-.4||W==="slam"&&Q>6.2?void 0:D(W)}},Z=P=>{document.querySelector("dialog[open]:not(#lo)")||(P.key==="ArrowLeft"||P.key==="ArrowRight")&&(O(P.key==="ArrowLeft"?-1:1),n.idle(),P.preventDefault())};document.addEventListener("keydown",Z);let k=P=>{P.preventDefault();let U=Math.abs(P.deltaX)>Math.abs(P.deltaY)?P.deltaX:P.deltaY;Math.abs(U)>8&&P.timeStamp-(k.t||-1e9)>330&&(k.t=P.timeStamp,O(U>0?1:-1),n.idle())};t.addEventListener("wheel",k,{passive:!1});let st=P=>{if(!y)return;requestAnimationFrame(st);let U=P-w,Y=Math.min(.05,U/1e3);if(document.hidden||!x&&I<1&&document.querySelector("dialog[open]:not(#lo)")){w=P;return}let V=!_&&!x&&Math.abs(d-p)<8e-4;if(V&&I<1&&U<31)return;w=P;let W=t.clientWidth,Q=t.clientHeight;if(!W||!Q)return;(W!==m||Q!==u)&&(m=W,u=Q,e.setSize(W,Q,!1)),!V&&P-J>2500&&U<400&&L<600&&(L++,E=E*.95+U*.05,L>45&&E>36&&a>o&&(a=Math.max(o,a*.85),e.setPixelRatio(a),e.setSize(m,u,!1),L=0,E=0)),x&&x.f(P),_||(p+=(d-p)*(be?1:1-Math.exp(-(n.at===void 0&&P-J<1800?2.6:7)*Y)),g*=Math.exp(-3*Y));let nt=P/1e3;for(let ht of l.live)be||ht(nt);lv(s,p,m/u,g,x?x.z:0),c(p);let j=0,ot=9;_i.forEach((ht,dt)=>{let yt=Math.abs(h(dt*vn-p));yt<ot&&(ot=yt,j=dt)}),_i.forEach((ht,dt)=>{let yt=h(dt*vn-p),et=dt===j,[ft,B]=sv[ht],T=dt*vn,C=f[ht];l.spot[ht].material.opacity=(et?.95:.55)+(be?0:Math.sin(nt*2.4+dt)*.12),v.set(Math.sin(T)*ft,B,-Math.cos(T)*ft).project(s);let $=(v.x+1)/2*m,tt=Math.min((1-v.y)/2*u+12,u-(u<560?118:152)),K=Math.abs(yt)<1.1&&v.z<1&&$>-70&&$<m+70;C.style.visibility=K?"":"hidden",K&&(C.style.transform=`translate(${$.toFixed(1)}px,${tt.toFixed(1)}px) translateX(-50%)`,C.classList.toggle("m",et))}),j!==A&&(A=j,n.look&&n.look(_i[j])),e.render(i,s),I>0&&I--},J=performance.now();requestAnimationFrame(st),t.addEventListener("webglcontextlost",P=>{P.preventDefault(),y&&(H.lost=!0)});let H={lost:!1,step:O,go:D,get yaw(){return Math.round(d/vn)*vn},get at(){return _i[A]},info:()=>({...e.info.render,dpr:a,slow:E}),wake(){I=3},stop(){y=!1,document.removeEventListener("keydown",Z),i.traverse(P=>{if(P.geometry&&P.geometry.dispose(),P.material)for(let U of[P.material].flat()){for(let Y of["map","emissiveMap"])U[Y]&&U[Y].dispose();U.dispose()}}),i.environment&&i.environment.dispose(),e.dispose(),e.forceContextLoss()}};return H}return ad(cv);})();
