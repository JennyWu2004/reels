var GAMES3D=(()=>{var Ga=Object.defineProperty;var sd=Object.getOwnPropertyDescriptor;var rd=Object.getOwnPropertyNames;var od=Object.prototype.hasOwnProperty;var ad=(n,t)=>{for(var e in t)Ga(n,e,{get:t[e],enumerable:!0})},ld=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of rd(t))!od.call(n,s)&&s!==e&&Ga(n,s,{get:()=>t[s],enumerable:!(i=sd(t,s))||i.enumerable});return n};var cd=n=>ld(Ga({},"__esModule",{value:!0}),n);var uv={};ad(uv,{TOYS:()=>ls,arena:()=>vh,balance:()=>hh,curl:()=>Uf,escape:()=>td,ice:()=>_h,lay:()=>ph,lounge:()=>id,machine:()=>dh,pair:()=>zf,poe:()=>Rf,push:()=>Cf,read:()=>mh,slam:()=>Mf,spin:()=>Pf,stack:()=>wf,tally:()=>mo,toy:()=>Ef,wish:()=>Nf});var hd=0,Ph=1,ud=2;var Wu=1,oo=2,Ei=3,ji=0,yn=1,ze=2,Zi=0,rr=1,kn=2,Ih=3,Lh=4,fd=5,ys=100,dd=101,pd=102,md=103,gd=104,xd=200,vd=201,yd=202,_d=203,El=204,Al=205,Md=206,bd=207,wd=208,Sd=209,Td=210,Ed=211,Ad=212,Cd=213,Rd=214,Cl=0,Rl=1,Pl=2,cr=3,Il=4,Ll=5,Dl=6,Ul=7,Xu=0,Pd=1,Id=2,Ki=0,Ld=1,Dd=2,Ud=3,ao=4,zd=5,Nd=6,Fd=7;var qu=300,hr=301,ur=302,ws=303,zl=304,Ta=306,ei=1e3,Ms=1001,Nl=1002,On=1003,Od=1004;var bo=1005;var fi=1006,Wa=1007;var bs=1008;var Pi=1009,$u=1010,Yu=1011,$r=1012,Kc=1013,Ss=1014,di=1015,lo=1016,jc=1017,Qc=1018,fr=1020,Zu=35902,Ku=1021,ju=1022,ti=1023,Qu=1024,Ju=1025,or=1026,dr=1027,Jc=1028,th=1029,tf=1030,eh=1031;var nh=1033,Jo=33776,ta=33777,ea=33778,na=33779,Fl=35840,Ol=35841,kl=35842,Bl=35843,Vl=36196,Hl=37492,Gl=37496,Wl=37808,Xl=37809,ql=37810,$l=37811,Yl=37812,Zl=37813,Kl=37814,jl=37815,Ql=37816,Jl=37817,tc=37818,ec=37819,nc=37820,ic=37821,ia=36492,sc=36494,rc=36495,ef=36283,oc=36284,ac=36285,lc=36286;var sa=2300,cc=2301,Xa=2302,Dh=2400,Uh=2401,zh=2402;var kd=3200,Bd=3201;var nf=0,Vd=1,$i="",ge="srgb",wr="srgb-linear",Ea="linear",Ie="srgb";var Os=7680;var Nh=519,Hd=512,Gd=513,Wd=514,sf=515,Xd=516,qd=517,$d=518,Yd=519,hc=35044;var Fh="300 es",Ai=2e3,ra=2001,Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qa=Math.PI/180,oa=180/Math.PI;function Ci(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function gn(n,t,e){return Math.max(t,Math.min(e,n))}function Zd(n,t){return(n%t+t)%t}function $a(n,t,e){return(1-e)*n+e*t}function ui(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var St=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],u=i[7],d=i[2],p=i[5],g=i[8],v=s[0],m=s[3],h=s[6],b=s[1],_=s[4],y=s[7],I=s[2],E=s[5],L=s[8];return r[0]=o*v+a*b+l*I,r[3]=o*m+a*_+l*E,r[6]=o*h+a*y+l*L,r[1]=c*v+f*b+u*I,r[4]=c*m+f*_+u*E,r[7]=c*h+f*y+u*L,r[2]=d*v+p*b+g*I,r[5]=d*m+p*_+g*E,r[8]=d*h+p*y+g*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=f*o-a*c,d=a*l-f*r,p=c*r-o*l,g=e*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-f*i)*v,t[2]=(a*i-s*o)*v,t[3]=d*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ya.makeScale(t,e)),this}rotate(t){return this.premultiply(Ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ya=new ae;function rf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kd(){let n=Yr("canvas");return n.style.display="block",n}var Oh={};function Vr(n){n in Oh||(Oh[n]=!0,console.warn(n))}function jd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Qd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(n.r=Ri(n.r),n.g=Ri(n.g),n.b=Ri(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(n.r=ar(n.r),n.g=ar(n.g),n.b=ar(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$i?Ea:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var kh=[.64,.33,.3,.6,.15,.06],Bh=[.2126,.7152,.0722],Vh=[.3127,.329],Hh=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[wr]:{primaries:kh,whitePoint:Vh,transfer:Ea,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:Bh,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:kh,whitePoint:Vh,transfer:Ie,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:Bh,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}});var ks,uc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ks===void 0&&(ks=Yr("canvas")),ks.width=t.width,ks.height=t.height;let i=ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ks}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ri(e[i]/255)*255):e[i]=Ri(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tp=0,aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Za(s[o].image)):r.push(Za(s[o]))}else r=Za(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Za(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ep=0,An=class n extends Qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ms,s=Ms,r=fi,o=bs,a=ti,l=Pi,c=n.DEFAULT_ANISOTROPY,f=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Ci(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ei:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ei:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=qu;An.DEFAULT_ANISOTROPY=1;var Ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],h=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(p+1)/2,I=(h+1)/2,E=(f+d)/4,L=(u+v)/4,P=(g+m)/4;return _>y&&_>I?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=L/i):y>I?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=P/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=L/r,s=P/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(d-f)/b,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends Qi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new An(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},la=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==p||f!==g){let m=1-a,h=l*d+c*p+f*g+u*v,b=h>=0?1:-1,_=1-h*h;if(_>Number.EPSILON){let I=Math.sqrt(_),E=Math.atan2(I,h*b);m=Math.sin(m*E)/I,a=Math.sin(a*E)/I}let y=a*b;if(l=l*m+d*y,c=c*m+p*y,f=f*m+g*y,u=u*m+v*y,m===1-a){let I=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=I,c*=I,f*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+f*u+l*p-c*d,t[e+1]=l*g+f*d+c*u-a*p,t[e+2]=c*g+f*p+a*d-l*u,t[e+3]=f*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*f*u+c*p*g,this._y=c*p*u-d*f*g,this._z=c*f*g+d*p*u,this._w=c*f*u-d*p*g;break;case"YXZ":this._x=d*f*u+c*p*g,this._y=c*p*u-d*f*g,this._z=c*f*g-d*p*u,this._w=c*f*u+d*p*g;break;case"ZXY":this._x=d*f*u-c*p*g,this._y=c*p*u+d*f*g,this._z=c*f*g+d*p*u,this._w=c*f*u-d*p*g;break;case"ZYX":this._x=d*f*u-c*p*g,this._y=c*p*u+d*f*g,this._z=c*f*g-d*p*u,this._w=c*f*u+d*p*g;break;case"YZX":this._x=d*f*u+c*p*g,this._y=c*p*u+d*f*g,this._z=c*f*g-d*p*u,this._w=c*f*u-d*p*g;break;case"XZY":this._x=d*f*u-c*p*g,this._y=c*p*u-d*f*g,this._z=c*f*g+d*p*u,this._w=c*f*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(f-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),u=Math.sin((1-e)*f)/c,d=Math.sin(e*f)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),f=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*f,this.y=i+l*f+a*c-r*u,this.z=s+l*u+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ka=new X,Wh=new fn,Li=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wo.copy(i.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),So.subVectors(this.max,Ir),Bs.subVectors(t.a,Ir),Vs.subVectors(t.b,Ir),Hs.subVectors(t.c,Ir),Vi.subVectors(Vs,Bs),Hi.subVectors(Hs,Vs),fs.subVectors(Bs,Hs);let e=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-fs.z,fs.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,fs.z,0,-fs.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-fs.y,fs.x,0];return!ja(e,Bs,Vs,Hs,So)||(e=[1,0,0,0,1,0,0,0,1],!ja(e,Bs,Vs,Hs,So))?!1:(To.crossVectors(Vi,Hi),e=[To.x,To.y,To.z],ja(e,Bs,Vs,Hs,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new X,new X,new X,new X,new X,new X,new X,new X],jn=new X,wo=new Li,Bs=new X,Vs=new X,Hs=new X,Vi=new X,Hi=new X,fs=new X,Ir=new X,So=new X,To=new X,ds=new X;function ja(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ds.fromArray(n,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),f=i.dot(ds);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var np=new Li,Lr=new X,Qa=new X,Ji=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):np.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Qa)),this.expandByPoint(Lr.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new X,Ja=new X,Eo=new X,Gi=new X,tl=new X,Ao=new X,el=new X,Zr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ja.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(Ja);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Eo),a=Gi.dot(this.direction),l=-Gi.dot(Eo),c=Gi.lengthSq(),f=Math.abs(1-o*o),u,d,p,g;if(f>0)if(u=o*l-a,d=o*a-l,g=r*f,u>=0)if(d>=-g)if(d<=g){let v=1/f;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ja).addScaledVector(Eo,d),p}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,i,s,r){tl.subVectors(e,t),Ao.subVectors(i,t),el.crossVectors(tl,Ao);let o=this.direction.dot(el),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);let l=a*this.direction.dot(Ao.crossVectors(Gi,Ao));if(l<0)return null;let c=a*this.direction.dot(tl.cross(Gi));if(c<0||l+c>o)return null;let f=-a*Gi.dot(el);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class n{constructor(t,e,i,s,r,o,a,l,c,f,u,d,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,f,u,d,p,g,v,m)}set(t,e,i,s,r,o,a,l,c,f,u,d,p,g,v,m){let h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=f,h[10]=u,h[14]=d,h[3]=p,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*f,p=o*u,g=a*f,v=a*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,p=l*u,g=c*f,v=c*u;e[0]=d+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=p*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,p=l*u,g=c*f,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*f,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,p=o*u,g=a*f,v=a*u;e[0]=l*f,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*f,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=d*u+v,e[5]=o*f,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*f,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,sp)}lookAt(t,e,i){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Wi.crossVectors(i,zn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Wi.crossVectors(i,zn)),Wi.normalize(),Co.crossVectors(zn,Wi),s[0]=Wi.x,s[4]=Co.x,s[8]=zn.x,s[1]=Wi.y,s[5]=Co.y,s[9]=zn.y,s[2]=Wi.z,s[6]=Co.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],u=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],h=i[14],b=i[3],_=i[7],y=i[11],I=i[15],E=s[0],L=s[4],P=s[8],x=s[12],S=s[1],C=s[5],U=s[9],k=s[13],H=s[2],tt=s[6],Q=s[10],ut=s[14],it=s[3],j=s[7],D=s[11],R=s[15];return r[0]=o*E+a*S+l*H+c*it,r[4]=o*L+a*C+l*tt+c*j,r[8]=o*P+a*U+l*Q+c*D,r[12]=o*x+a*k+l*ut+c*R,r[1]=f*E+u*S+d*H+p*it,r[5]=f*L+u*C+d*tt+p*j,r[9]=f*P+u*U+d*Q+p*D,r[13]=f*x+u*k+d*ut+p*R,r[2]=g*E+v*S+m*H+h*it,r[6]=g*L+v*C+m*tt+h*j,r[10]=g*P+v*U+m*Q+h*D,r[14]=g*x+v*k+m*ut+h*R,r[3]=b*E+_*S+y*H+I*it,r[7]=b*L+_*C+y*tt+I*j,r[11]=b*P+_*U+y*Q+I*D,r[15]=b*x+_*k+y*ut+I*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],h=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*p-i*l*p)+v*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*f-r*l*f)+m*(+e*c*u-e*a*p-r*o*u+i*o*p+r*a*f-i*c*f)+h*(-s*a*f-e*l*u+e*a*d+s*o*u-i*o*d+i*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],h=t[15],b=u*m*c-v*d*c+v*l*p-a*m*p-u*l*h+a*d*h,_=g*d*c-f*m*c-g*l*p+o*m*p+f*l*h-o*d*h,y=f*v*c-g*u*c+g*a*p-o*v*p-f*a*h+o*u*h,I=g*u*l-f*v*l-g*a*d+o*v*d+f*a*m-o*u*m,E=e*b+i*_+s*y+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return t[0]=b*L,t[1]=(v*d*r-u*m*r-v*s*p+i*m*p+u*s*h-i*d*h)*L,t[2]=(a*m*r-v*l*r+v*s*c-i*m*c-a*s*h+i*l*h)*L,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*p-i*l*p)*L,t[4]=_*L,t[5]=(f*m*r-g*d*r+g*s*p-e*m*p-f*s*h+e*d*h)*L,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*h-e*l*h)*L,t[7]=(o*d*r-f*l*r+f*s*c-e*d*c-o*s*p+e*l*p)*L,t[8]=y*L,t[9]=(g*u*r-f*v*r-g*i*p+e*v*p+f*i*h-e*u*h)*L,t[10]=(o*v*r-g*a*r+g*i*c-e*v*c-o*i*h+e*a*h)*L,t[11]=(f*a*r-o*u*r-f*i*c+e*u*c+o*i*p-e*a*p)*L,t[12]=I*L,t[13]=(f*v*s-g*u*s+g*i*d-e*v*d-f*i*m+e*u*m)*L,t[14]=(g*a*s-o*v*s-g*i*l+e*v*l+o*i*m-e*a*m)*L,t[15]=(o*u*s-f*a*s+f*i*l-e*u*l-o*i*d+e*a*d)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,u=a+a,d=r*c,p=r*f,g=r*u,v=o*f,m=o*u,h=a*u,b=l*c,_=l*f,y=l*u,I=i.x,E=i.y,L=i.z;return s[0]=(1-(v+h))*I,s[1]=(p+y)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(d+h))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+_)*L,s[9]=(m-b)*L,s[10]=(1-(d+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let c=1/r,f=1/o,u=1/a;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=f,Qn.elements[5]*=f,Qn.elements[6]*=f,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ai){let l=this.elements,c=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,g;if(a===Ai)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ra)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ai){let l=this.elements,c=1/(e-t),f=1/(i-s),u=1/(o-r),d=(e+t)*c,p=(i+s)*f,g,v;if(a===Ai)g=(o+r)*u,v=-2*u;else if(a===ra)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gs=new X,Qn=new Re,ip=new X(0,0,0),sp=new X(1,1,1),Wi=new X,Co=new X,zn=new X,Xh=new Re,qh=new fn,pi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rp=0,$h=new X,Ws=new fn,wi=new Re,Ro=new X,Dr=new X,op=new X,ap=new fn,Yh=new X(1,0,0),Zh=new X(0,1,0),Kh=new X(0,0,1),jh={type:"added"},lp={type:"removed"},Xs={type:"childadded",child:null},nl={type:"childremoved",child:null},Ye=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new pi,i=new fn,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ae}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Kh,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ro.copy(t):Ro.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Dr,Ro,this.up):wi.lookAt(Ro,Dr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(wi),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new X(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new X,Si=new X,il=new X,Ti=new X,qs=new X,$s=new X,Qh=new X,sl=new X,rl=new X,ol=new X,al=new Ee,ll=new Ee,cl=new Ee,Yi=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Jn.subVectors(s,e),Si.subVectors(i,e),il.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(Si),l=Jn.dot(il),c=Si.dot(Si),f=Si.dot(il),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*f)*d,g=(o*f-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(o,Ti.y),l.addScaledVector(a,Ti.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return al.setScalar(0),ll.setScalar(0),cl.setScalar(0),al.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,i),cl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(ll,r.y),o.addScaledVector(cl,r.z),o}static isFrontFacing(t,e,i,s){return Jn.subVectors(i,e),Si.subVectors(t,e),Jn.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Jn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,i),$s.subVectors(r,i),sl.subVectors(t,i);let l=qs.dot(sl),c=$s.dot(sl);if(l<=0&&c<=0)return e.copy(i);rl.subVectors(t,s);let f=qs.dot(rl),u=$s.dot(rl);if(f>=0&&u<=f)return e.copy(s);let d=l*u-f*c;if(d<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(qs,o);ol.subVectors(t,r);let p=qs.dot(ol),g=$s.dot(ol);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector($s,a);let m=f*g-p*u;if(m<=0&&u-f>=0&&p-g>=0)return Qh.subVectors(r,s),a=(u-f)/(u-f+(p-g)),e.copy(s).addScaledVector(Qh,a);let h=1/(m+v+d);return o=v*h,a=d*h,e.copy(i).addScaledVector(qs,o).addScaledVector($s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Po={h:0,s:0,l:0};function hl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=Zd(t,1),e=gn(e,0,1),i=gn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=hl(o,r,t+1/3),this.g=hl(o,r,t),this.b=hl(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=ge){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let i=of[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return me.fromWorkingColorSpace(bn.copy(this),t),Math.round(gn(bn.r*255,0,255))*65536+Math.round(gn(bn.g*255,0,255))*256+Math.round(gn(bn.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(bn.copy(this),e);let i=bn.r,s=bn.g,r=bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=ge){me.fromWorkingColorSpace(bn.copy(this),t);let e=bn.r,i=bn.g,s=bn.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Po);let i=$a(Xi.h,Po.h,e),s=$a(Xi.s,Po.s,e),r=$a(Xi.l,Po.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new ee;ee.NAMES=of;var cp=0,Di=class extends Qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ci(),this.name="",this.blending=rr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Al,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==El&&(i.blendSrc=this.blendSrc),this.blendDst!==Al&&(i.blendDst=this.blendDst),this.blendEquation!==ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},en=class extends Di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new X,Io=new St,je=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hc,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}};var ca=class extends je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends je{constructor(t,e,i){super(new Float32Array(t),e,i)}},hp=0,Wn=new Re,ul=new Ye,Ys=new X,Nn=new Li,Ur=new Li,mn=new X,ke=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rf(t)?ha:ca)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,i){return Wn.makeTranslation(t,e,i),this.applyMatrix4(Wn),this}scale(t,e,i){return Wn.makeScale(t,e,i),this.applyMatrix4(Wn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Nn.min,Ur.min),Nn.expandByPoint(mn),mn.addVectors(Nn.max,Ur.max),Nn.expandByPoint(mn)):(Nn.expandByPoint(Ur.min),Nn.expandByPoint(Ur.max))}Nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)mn.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(t,c),mn.add(Ys)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new X,l[P]=new X;let c=new X,f=new X,u=new X,d=new St,p=new St,g=new St,v=new X,m=new X;function h(P,x,S){c.fromBufferAttribute(i,P),f.fromBufferAttribute(i,x),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,x),g.fromBufferAttribute(r,S),f.sub(c),u.sub(c),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(C),a[P].add(v),a[x].add(v),a[S].add(v),l[P].add(m),l[x].add(m),l[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,x=b.length;P<x;++P){let S=b[P],C=S.start,U=S.count;for(let k=C,H=C+U;k<H;k+=3)h(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let _=new X,y=new X,I=new X,E=new X;function L(P){I.fromBufferAttribute(s,P),E.copy(I);let x=a[P];_.copy(x),_.sub(I.multiplyScalar(I.dot(x))).normalize(),y.crossVectors(E,x);let C=y.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,C)}for(let P=0,x=b.length;P<x;++P){let S=b[P],C=S.start,U=S.count;for(let k=C,H=C+U;k<H;k+=3)L(t.getX(k+0)),L(t.getX(k+1)),L(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,f=new X,u=new X;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,u=a.normalized,d=new c.constructor(l.length*f),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*f;for(let h=0;h<f;h++)d[g++]=c[p++]}return new je(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],u=r[c];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new Re,ps=new Zr,Lo=new Ji,tu=new X,Do=new X,Uo=new X,zo=new X,fl=new X,No=new X,eu=new X,Fo=new X,zt=class extends Ye{constructor(t=new ke,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){No.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],u=r[l];f!==0&&(fl.fromBufferAttribute(u,t),o?No.addScaledVector(fl,f):No.addScaledVector(fl.sub(e),f))}e.add(No)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Lo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Lo,tu)===null||ps.origin.distanceToSquared(tu)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),ps.copy(t.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],h=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,I=_;y<I;y+=3){let E=a.getX(y),L=a.getX(y+1),P=a.getX(y+2);s=Oo(this,h,t,i,c,f,u,E,L,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){let b=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=Oo(this,o,t,i,c,f,u,b,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],h=o[m.materialIndex],b=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,I=_;y<I;y+=3){let E=y,L=y+1,P=y+2;s=Oo(this,h,t,i,c,f,u,E,L,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){let b=m,_=m+1,y=m+2;s=Oo(this,o,t,i,c,f,u,b,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function up(n,t,e,i,s,r,o,a){let l;if(t.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ji,a),l===null)return null;Fo.copy(a),Fo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fo);return c<e.near||c>e.far?null:{distance:c,point:Fo.clone(),object:n}}function Oo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Do),n.getVertexPosition(l,Uo),n.getVertexPosition(c,zo);let f=up(n,t,e,i,Do,Uo,zo,eu);if(f){let u=new X;Yi.getBarycoord(eu,Do,Uo,zo,u),s&&(f.uv=Yi.getInterpolatedAttribute(s,a,l,c,u,new St)),r&&(f.uv1=Yi.getInterpolatedAttribute(r,a,l,c,u,new St)),o&&(f.normal=Yi.getInterpolatedAttribute(o,a,l,c,u,new X),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new X,materialIndex:0};Yi.getNormal(Do,Uo,zo,d.normal),f.face=d,f.barycoord=u}return f}var te=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(u,2));function g(v,m,h,b,_,y,I,E,L,P,x){let S=y/L,C=I/P,U=y/2,k=I/2,H=E/2,tt=L+1,Q=P+1,ut=0,it=0,j=new X;for(let D=0;D<Q;D++){let R=D*C-k;for(let B=0;B<tt;B++){let V=B*S-U;j[v]=V*b,j[m]=R*_,j[h]=H,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[h]=E>0?1:-1,f.push(j.x,j.y,j.z),u.push(B/L),u.push(1-D/P),ut+=1}}for(let D=0;D<P;D++)for(let R=0;R<L;R++){let B=d+R+tt*D,V=d+R+tt*(D+1),O=d+(R+1)+tt*(D+1),K=d+(R+1)+tt*D;l.push(B,V,K),l.push(V,O,K),it+=6}a.addGroup(p,it,x),p+=it,d+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function pr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=pr(n[e]);for(let s in i)t[s]=i[s]}return t}function fp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function af(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var dp={clone:pr,merge:En},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ua=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new X,nu=new St,iu=new St,un=class extends ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,Ks=1,pc=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Zs,Ks,t,e);s.layers=this.layers,this.add(s);let r=new un(Zs,Ks,t,e);r.layers=this.layers,this.add(r);let o=new un(Zs,Ks,t,e);o.layers=this.layers,this.add(o);let a=new un(Zs,Ks,t,e);a.layers=this.layers,this.add(a);let l=new un(Zs,Ks,t,e);l.layers=this.layers,this.add(l);let c=new un(Zs,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},fa=class extends An{constructor(t,e,i,s,r,o,a,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:hr,super(t,e,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mc=class extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new te(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Zi});r.uniforms.tEquirect.value=e;let o=new zt(s,r),a=e.minFilter;return e.minFilter===bs&&(e.minFilter=fi),new pc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},dl=new X,gp=new X,xp=new ae,Fn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dl.subVectors(i,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(dl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||xp.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Ji,ko=new X,jr=class{constructor(t=new Fn,e=new Fn,i=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],h=s[12],b=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,m-p,y-h).normalize(),i[1].setComponents(l+r,d+c,m+p,y+h).normalize(),i[2].setComponents(l+o,d+f,m+g,y+b).normalize(),i[3].setComponents(l-o,d-f,m-g,y-b).normalize(),i[4].setComponents(l-a,d-u,m-v,y-_).normalize(),e===Ai)i[5].setComponents(l+a,d+u,m+v,y+_).normalize();else if(e===ra)i[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vp(n){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let f=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,f);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];n.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qe=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,u=t/a,d=e/l,p=[],g=[],v=[],m=[];for(let h=0;h<f;h++){let b=h*d-o;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-b,0),v.push(0,0,1),m.push(_/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let _=b+c*h,y=b+c*(h+1),I=b+1+c*(h+1),E=b+1+c*h;p.push(_,y,E),p.push(y,I,E)}this.setIndex(p),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,xm=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,T0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,V0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,G0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,$0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,K0=`uniform float rotation;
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
}`,j0=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:yp,alphahash_pars_fragment:_p,alphamap_fragment:Mp,alphamap_pars_fragment:bp,alphatest_fragment:wp,alphatest_pars_fragment:Sp,aomap_fragment:Tp,aomap_pars_fragment:Ep,batching_pars_vertex:Ap,batching_vertex:Cp,begin_vertex:Rp,beginnormal_vertex:Pp,bsdfs:Ip,iridescence_fragment:Lp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:kp,color_pars_vertex:Bp,color_vertex:Vp,common:Hp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:qp,emissivemap_fragment:$p,emissivemap_pars_fragment:Yp,colorspace_fragment:Zp,colorspace_pars_fragment:Kp,envmap_fragment:jp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:Jp,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:om,lightmap_pars_fragment:am,lights_lambert_fragment:lm,lights_lambert_pars_fragment:cm,lights_pars_begin:hm,lights_toon_fragment:fm,lights_toon_pars_fragment:dm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:xm,lights_fragment_begin:vm,lights_fragment_maps:ym,lights_fragment_end:_m,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:bm,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Sm,map_fragment:Tm,map_pars_fragment:Em,map_particle_fragment:Am,map_particle_pars_fragment:Cm,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Im,morphcolor_vertex:Lm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Um,morphtarget_vertex:zm,normal_fragment_begin:Nm,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:km,normal_vertex:Bm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:$m,premultiplied_alpha_fragment:Ym,project_vertex:Zm,dithering_fragment:Km,dithering_pars_fragment:jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:o0,skinnormal_vertex:a0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:f0,transmission_pars_fragment:d0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:v0,background_frag:y0,backgroundCube_vert:_0,backgroundCube_frag:M0,cube_vert:b0,cube_frag:w0,depth_vert:S0,depth_frag:T0,distanceRGBA_vert:E0,distanceRGBA_frag:A0,equirect_vert:C0,equirect_frag:R0,linedashed_vert:P0,linedashed_frag:I0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:U0,meshlambert_frag:z0,meshmatcap_vert:N0,meshmatcap_frag:F0,meshnormal_vert:O0,meshnormal_frag:k0,meshphong_vert:B0,meshphong_frag:V0,meshphysical_vert:H0,meshphysical_frag:G0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:$0,shadow_vert:Y0,shadow_frag:Z0,sprite_vert:K0,sprite_frag:j0},Ut={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},hi={basic:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:En([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:En([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:En([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:En([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:En([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:En([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:En([Ut.common,Ut.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:En([Ut.lights,Ut.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};hi.physical={uniforms:En([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Bo={r:0,b:0,g:0},gs=new pi,Q0=new Re;function J0(n,t,e,i,s,r,o){let a=new ee(0),l=r===!0?0:1,c,f,u=null,d=0,p=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function v(b){let _=!1,y=g(b);y===null?h(a,l):y&&y.isColor&&(h(y,1),_=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===Ta)?(f===void 0&&(f=new zt(new te(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:pr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(I,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),gs.copy(_.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(gs)),f.material.toneMapped=me.getTransfer(y.colorSpace)!==Ie,(u!==y||d!==y.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new zt(new Qe(2,2),new Xn({name:"BackgroundMaterial",uniforms:pr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=me.getTransfer(y.colorSpace)!==Ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,_){b.getRGB(Bo,af(n)),i.buffers.color.setClear(Bo.r,Bo.g,Bo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(a,l)},render:v,addToRenderList:m}}function tg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,C,U,k,H){let tt=!1,Q=u(k,U,C);r!==Q&&(r=Q,c(r.object)),tt=p(S,k,U,H),tt&&g(S,k,U,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,y(S,C,U,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function u(S,C,U){let k=U.wireframe===!0,H=i[S.id];H===void 0&&(H={},i[S.id]=H);let tt=H[C.id];tt===void 0&&(tt={},H[C.id]=tt);let Q=tt[k];return Q===void 0&&(Q=d(l()),tt[k]=Q),Q}function d(S){let C=[],U=[],k=[];for(let H=0;H<e;H++)C[H]=0,U[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:k,object:S,attributes:{},index:null}}function p(S,C,U,k){let H=r.attributes,tt=C.attributes,Q=0,ut=U.getAttributes();for(let it in ut)if(ut[it].location>=0){let D=H[it],R=tt[it];if(R===void 0&&(it==="instanceMatrix"&&S.instanceMatrix&&(R=S.instanceMatrix),it==="instanceColor"&&S.instanceColor&&(R=S.instanceColor)),D===void 0||D.attribute!==R||R&&D.data!==R.data)return!0;Q++}return r.attributesNum!==Q||r.index!==k}function g(S,C,U,k){let H={},tt=C.attributes,Q=0,ut=U.getAttributes();for(let it in ut)if(ut[it].location>=0){let D=tt[it];D===void 0&&(it==="instanceMatrix"&&S.instanceMatrix&&(D=S.instanceMatrix),it==="instanceColor"&&S.instanceColor&&(D=S.instanceColor));let R={};R.attribute=D,D&&D.data&&(R.data=D.data),H[it]=R,Q++}r.attributes=H,r.attributesNum=Q,r.index=k}function v(){let S=r.newAttributes;for(let C=0,U=S.length;C<U;C++)S[C]=0}function m(S){h(S,0)}function h(S,C){let U=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;U[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),H[S]!==C&&(n.vertexAttribDivisor(S,C),H[S]=C)}function b(){let S=r.newAttributes,C=r.enabledAttributes;for(let U=0,k=C.length;U<k;U++)C[U]!==S[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function _(S,C,U,k,H,tt,Q){Q===!0?n.vertexAttribIPointer(S,C,U,H,tt):n.vertexAttribPointer(S,C,U,k,H,tt)}function y(S,C,U,k){v();let H=k.attributes,tt=U.getAttributes(),Q=C.defaultAttributeValues;for(let ut in tt){let it=tt[ut];if(it.location>=0){let j=H[ut];if(j===void 0&&(ut==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),ut==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),j!==void 0){let D=j.normalized,R=j.itemSize,B=t.get(j);if(B===void 0)continue;let V=B.buffer,O=B.type,K=B.bytesPerElement,et=O===n.INT||O===n.UNSIGNED_INT||j.gpuType===Kc;if(j.isInterleavedBufferAttribute){let Y=j.data,nt=Y.stride,ht=j.offset;if(Y.isInstancedInterleavedBuffer){for(let xt=0;xt<it.locationSize;xt++)h(it.location+xt,Y.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let xt=0;xt<it.locationSize;xt++)m(it.location+xt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let xt=0;xt<it.locationSize;xt++)_(it.location+xt,R/it.locationSize,O,D,nt*K,(ht+R/it.locationSize*xt)*K,et)}else{if(j.isInstancedBufferAttribute){for(let Y=0;Y<it.locationSize;Y++)h(it.location+Y,j.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Y=0;Y<it.locationSize;Y++)m(it.location+Y);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Y=0;Y<it.locationSize;Y++)_(it.location+Y,R/it.locationSize,O,D,R*K,R/it.locationSize*Y*K,et)}}else if(Q!==void 0){let D=Q[ut];if(D!==void 0)switch(D.length){case 2:n.vertexAttrib2fv(it.location,D);break;case 3:n.vertexAttrib3fv(it.location,D);break;case 4:n.vertexAttrib4fv(it.location,D);break;default:n.vertexAttrib1fv(it.location,D)}}}}b()}function I(){P();for(let S in i){let C=i[S];for(let U in C){let k=C[U];for(let H in k)f(k[H].object),delete k[H];delete C[U]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let C=i[S.id];for(let U in C){let k=C[U];for(let H in k)f(k[H].object),delete k[H];delete C[U]}delete i[S.id]}function L(S){for(let C in i){let U=i[C];if(U[S.id]===void 0)continue;let k=U[S.id];for(let H in k)f(k[H].object),delete k[H];delete U[S.id]}}function P(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:x,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function eg(n,t,e){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function o(c,f,u){u!==0&&(n.drawArraysInstanced(i,c,f,u),e.update(f,i,u))}function a(c,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=f[g];e.update(p,i,1)}function l(c,f,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],f[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=f[v]*d[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ng(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==ti&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let P=L===lo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Pi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==di&&!P)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:I,maxSamples:E}}function ig(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Fn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=f(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,h=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let b=r?0:i,_=b*4,y=h.clippingState||null;l.value=y,y=f(g,d,_,p);for(let I=0;I!==_;++I)y[I]=e[I];h.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let h=p+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<h)&&(m=new Float32Array(h));for(let _=0,y=p;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function sg(n){let t=new WeakMap;function e(o,a){return a===ws?o.mapping=hr:a===zl&&(o.mapping=ur),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ws||a===zl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var da=class extends ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ir=4,su=[.125,.215,.35,.446,.526,.582],_s=20,pl=new da,ru=new ee,ml=null,gl=0,xl=0,vl=!1,vs=(1+Math.sqrt(5))/2,js=1/vs,ou=[new X(-vs,js,0),new X(vs,js,0),new X(-js,0,vs),new X(js,0,vs),new X(0,vs,-js),new X(0,vs,js),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],ts=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ml,gl,xl),this._renderer.xr.enabled=vl,t.scissorTest=!1,Vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hr||t.mapping===ur?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:lo,format:ti,colorSpace:wr,depthBuffer:!1},s=au(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=au(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(r)),this._blurMaterial=og(r,t,e)}return s}_compileMaterial(t){let e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,pl)}_sceneToCubeUV(t,e,i,s){let a=new un(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(ru),f.toneMapping=Ki,f.autoClear=!1;let p=new en({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new zt(new te,p),v=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(ru),v=!0);for(let h=0;h<6;h++){let b=h%3;b===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):b===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));let _=this._cubeSize;Vo(s,b*_,h>2?_:0,_,_),f.setRenderTarget(s),v&&f.render(g,a),f.render(t,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===hr||t.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Vo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,pl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ou[(s-r-1)%ou.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new zt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*_s-1),v=r/g,m=isFinite(r)?1+Math.floor(f*v):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let h=[],b=0;for(let L=0;L<_s;++L){let P=L/v,x=Math.exp(-P*P/2);h.push(x),L===0?b+=x:L<m&&(b+=2*x)}for(let L=0;L<h.length;L++)h[L]=h[L]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let y=this._sizeLods[s],I=3*y*(s>_-ir?s-_+ir:0),E=4*(this._cubeSize-y);Vo(e,I,E,3*y,2*y),l.setRenderTarget(e),l.render(u,pl)}};function rg(n){let t=[],e=[],i=[],s=n,r=n-ir+1+su.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ir?l=su[o-n+ir-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,g=6,v=3,m=2,h=1,b=new Float32Array(v*g*p),_=new Float32Array(m*g*p),y=new Float32Array(h*g*p);for(let E=0;E<p;E++){let L=E%3*2/3-1,P=E>2?0:-1,x=[L,P,0,L+2/3,P,0,L+2/3,P+1,0,L,P,0,L+2/3,P+1,0,L,P+1,0];b.set(x,v*g*E),_.set(d,m*g*E);let S=[E,E,E,E,E,E];y.set(S,h*g*E)}let I=new ke;I.setAttribute("position",new je(b,v)),I.setAttribute("uv",new je(_,m)),I.setAttribute("faceIndex",new je(y,h)),t.push(I),s>ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function au(n,t,e){let i=new Ii(n,t,e);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function og(n,t,e){let i=new Float32Array(_s),s=new X(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function lu(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function cu(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function ih(){return`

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
	`}function ag(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ws||l===zl,f=l===hr||l===ur;if(c||f){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ts(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||f&&p&&s(p)?(e===null&&(e=new ts(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function lg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Vr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function cg(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,h=v.length;m<h;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,h=v.length;m<h;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let _=0,y=b.length;_<y;_+=3){let I=b[_+0],E=b[_+1],L=b[_+2];d.push(I,E,E,L,L,I)}}else if(g!==void 0){let b=g.array;v=g.version;for(let _=0,y=b.length/3-1;_<y;_+=3){let I=_+0,E=_+1,L=_+2;d.push(I,E,E,L,L,I)}}else return;let m=new(rf(d)?ha:ca)(d,1);m.version=v;let h=r.get(u);h&&t.remove(h),r.set(u,m)}function f(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:f}}function hg(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),e.update(p,i,g))}function f(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];e.update(m,i,1)}function u(d,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/o,p[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,g);let h=0;for(let b=0;b<g;b++)h+=p[b]*v[b];e.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function ug(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fg(n,t,e){let i=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(a);if(d===void 0||d.count!==u){let x=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*I*4*u),L=new la(E,y,I,u);L.type=di,L.needsUpdate=!0;let P=_*4;for(let S=0;S<u;S++){let C=m[S],U=h[S],k=b[S],H=y*I*4*S;for(let tt=0;tt<C.count;tt++){let Q=tt*P;p===!0&&(s.fromBufferAttribute(C,tt),E[H+Q+0]=s.x,E[H+Q+1]=s.y,E[H+Q+2]=s.z,E[H+Q+3]=0),g===!0&&(s.fromBufferAttribute(U,tt),E[H+Q+4]=s.x,E[H+Q+5]=s.y,E[H+Q+6]=s.z,E[H+Q+7]=0),v===!0&&(s.fromBufferAttribute(k,tt),E[H+Q+8]=s.x,E[H+Q+9]=s.y,E[H+Q+10]=s.z,E[H+Q+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new St(y,I)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function dg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,u=t.get(l,f);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var pa=class extends An{constructor(t,e,i,s,r,o,a,l,c,f=or){if(f!==or&&f!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===or&&(i=Ss),i===void 0&&f===dr&&(i=fr),super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:On,this.minFilter=l!==void 0?l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cf=new An,hu=new pa(1,1),hf=new la,uf=new dc,ff=new fa,uu=[],fu=[],du=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function Sr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=uu[s];if(r===void 0&&(r=new Float32Array(s),uu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function pn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Aa(n,t){let e=fu[t];e===void 0&&(e=new Int32Array(t),fu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function pg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2fv(this.addr,t),pn(e,t)}}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;n.uniform3fv(this.addr,t),pn(e,t)}}function xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4fv(this.addr,t),pn(e,t)}}function vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;mu.set(i),n.uniformMatrix2fv(this.addr,!1,mu),pn(e,i)}}function yg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;pu.set(i),n.uniformMatrix3fv(this.addr,!1,pu),pn(e,i)}}function _g(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;du.set(i),n.uniformMatrix4fv(this.addr,!1,du),pn(e,i)}}function Mg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2iv(this.addr,t),pn(e,t)}}function wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3iv(this.addr,t),pn(e,t)}}function Sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4iv(this.addr,t),pn(e,t)}}function Tg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2uiv(this.addr,t),pn(e,t)}}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3uiv(this.addr,t),pn(e,t)}}function Cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4uiv(this.addr,t),pn(e,t)}}function Rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hu.compareFunction=sf,r=hu):r=cf,e.setTexture2D(t||r,s)}function Pg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||uf,s)}function Ig(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ff,s)}function Lg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||hf,s)}function Dg(n){switch(n){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return xg;case 35674:return vg;case 35675:return yg;case 35676:return _g;case 5124:case 35670:return Mg;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Sg;case 5125:return Tg;case 36294:return Eg;case 36295:return Ag;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ug(n,t){n.uniform1fv(this.addr,t)}function zg(n,t){let e=Sr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ng(n,t){let e=Sr(t,this.size,3);n.uniform3fv(this.addr,e)}function Fg(n,t){let e=Sr(t,this.size,4);n.uniform4fv(this.addr,e)}function Og(n,t){let e=Sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function kg(n,t){let e=Sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Bg(n,t){let e=Sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Vg(n,t){n.uniform1iv(this.addr,t)}function Hg(n,t){n.uniform2iv(this.addr,t)}function Gg(n,t){n.uniform3iv(this.addr,t)}function Wg(n,t){n.uniform4iv(this.addr,t)}function Xg(n,t){n.uniform1uiv(this.addr,t)}function qg(n,t){n.uniform2uiv(this.addr,t)}function $g(n,t){n.uniform3uiv(this.addr,t)}function Yg(n,t){n.uniform4uiv(this.addr,t)}function Zg(n,t,e){let i=this.cache,s=t.length,r=Aa(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||cf,r[o])}function Kg(n,t,e){let i=this.cache,s=t.length,r=Aa(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||uf,r[o])}function jg(n,t,e){let i=this.cache,s=t.length,r=Aa(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ff,r[o])}function Qg(n,t,e){let i=this.cache,s=t.length,r=Aa(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hf,r[o])}function Jg(n){switch(n){case 5126:return Ug;case 35664:return zg;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return kg;case 35676:return Bg;case 5124:case 35670:return Vg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return $g;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}var gc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Dg(e.type)}},xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},yl=/(\w+)(\])?(\[|\.)?/g;function gu(n,t){n.seq.push(t),n.map[t.id]=t}function t1(n,t,e){let i=n.name,s=i.length;for(yl.lastIndex=0;;){let r=yl.exec(i),o=yl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gu(e,c===void 0?new gc(a,n,t):new xc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new vc(a),gu(e,u)),e=u}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);t1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function xu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var e1=37297,n1=0;function i1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var vu=new ae;function s1(n){me._getMatrix(vu,me.workingColorSpace,n);let t=`mat3( ${vu.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case Ea:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function yu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+i1(n.getShaderSource(t),o)}else return s}function r1(n,t){let e=s1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o1(n,t){let e;switch(t){case Ld:e="Linear";break;case Dd:e="Reinhard";break;case Ud:e="Cineon";break;case ao:e="ACESFilmic";break;case Nd:e="AgX";break;case Fd:e="Neutral";break;case zd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ho=new X;function a1(){me.getLuminanceCoefficients(Ho);let n=Ho.x.toFixed(4),t=Ho.y.toFixed(4),e=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function c1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Hr(n){return n!==""}function _u(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(n){return n.replace(u1,d1)}var f1=new Map;function d1(n,t){let e=ce[t];if(e===void 0){let i=f1.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}var p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(n){return n.replace(p1,m1)}function m1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function g1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===oo?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function x1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case hr:case ur:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ur&&(t="ENVMAP_MODE_REFRACTION"),t}function y1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xu:t="ENVMAP_BLENDING_MULTIPLY";break;case Pd:t="ENVMAP_BLENDING_MIX";break;case Id:t="ENVMAP_BLENDING_ADD";break}return t}function _1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function M1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=g1(e),c=x1(e),f=v1(e),u=y1(e),d=_1(e),p=l1(e),g=c1(r),v=s.createProgram(),m,h,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),h.length>0&&(h+=`
`)):(m=[wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),h=[wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ki?o1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,r1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=yc(o),o=_u(o,e),o=Mu(o,e),a=yc(a),a=_u(a,e),a=Mu(a,e),o=bu(o),a=bu(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let _=b+m+o,y=b+h+a,I=xu(s,s.VERTEX_SHADER,_),E=xu(s,s.FRAGMENT_SHADER,y);s.attachShader(v,I),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(I).trim(),H=s.getShaderInfoLog(E).trim(),tt=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(tt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,I,E);else{let ut=yu(s,I,"vertex"),it=yu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+ut+`
`+it)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||H==="")&&(Q=!1);Q&&(C.diagnostics={runnable:tt,programLog:U,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:h}})}s.deleteShader(I),s.deleteShader(E),P=new lr(s,v),x=h1(s,v)}let P;this.getUniforms=function(){return P===void 0&&L(this),P};let x;this.getAttributes=function(){return x===void 0&&L(this),x};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,e1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=E,this}var b1=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mc(t),e.set(t,i)),i}},Mc=class{constructor(t){this.id=b1++,this.code=t,this.usedTimes=0}};function w1(n,t,e,i,s,r,o){let a=new Kr,l=new _c,c=new Set,f=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,C,U,k){let H=U.fog,tt=k.geometry,Q=x.isMeshStandardMaterial?U.environment:null,ut=(x.isMeshStandardMaterial?e:t).get(x.envMap||Q),it=ut&&ut.mapping===Ta?ut.image.height:null,j=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let D=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,R=D!==void 0?D.length:0,B=0;tt.morphAttributes.position!==void 0&&(B=1),tt.morphAttributes.normal!==void 0&&(B=2),tt.morphAttributes.color!==void 0&&(B=3);let V,O,K,et;if(j){let pt=hi[j];V=pt.vertexShader,O=pt.fragmentShader}else V=x.vertexShader,O=x.fragmentShader,l.update(x),K=l.getVertexShaderID(x),et=l.getFragmentShaderID(x);let Y=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),ht=k.isInstancedMesh===!0,xt=k.isBatchedMesh===!0,yt=!!x.map,J=!!x.matcap,at=!!ut,z=!!x.aoMap,M=!!x.lightMap,A=!!x.bumpMap,G=!!x.normalMap,Z=!!x.displacementMap,$=!!x.emissiveMap,W=!!x.metalnessMap,T=!!x.roughnessMap,w=x.anisotropy>0,F=x.clearcoat>0,q=x.dispersion>0,st=x.iridescence>0,lt=x.sheen>0,_t=x.transmission>0,ft=w&&!!x.anisotropyMap,vt=F&&!!x.clearcoatMap,Tt=F&&!!x.clearcoatNormalMap,wt=F&&!!x.clearcoatRoughnessMap,Ct=st&&!!x.iridescenceMap,Ht=st&&!!x.iridescenceThicknessMap,Gt=lt&&!!x.sheenColorMap,Vt=lt&&!!x.sheenRoughnessMap,Kt=!!x.specularMap,re=!!x.specularColorMap,Ce=!!x.specularIntensityMap,ot=_t&&!!x.transmissionMap,Dt=_t&&!!x.thicknessMap,gt=!!x.gradientMap,bt=!!x.alphaMap,Ot=x.alphaTest>0,Ft=!!x.alphaHash,ie=!!x.extensions,Ne=Ki;x.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ne=n.toneMapping);let sn={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:V,fragmentShader:O,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:xt,batchingColor:xt&&k._colorsTexture!==null,instancing:ht,instancingColor:ht&&k.instanceColor!==null,instancingMorph:ht&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:wr,alphaToCoverage:!!x.alphaToCoverage,map:yt,matcap:J,envMap:at,envMapMode:at&&ut.mapping,envMapCubeUVHeight:it,aoMap:z,lightMap:M,bumpMap:A,normalMap:G,displacementMap:d&&Z,emissiveMap:$,normalMapObjectSpace:G&&x.normalMapType===Vd,normalMapTangentSpace:G&&x.normalMapType===nf,metalnessMap:W,roughnessMap:T,anisotropy:w,anisotropyMap:ft,clearcoat:F,clearcoatMap:vt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:wt,dispersion:q,iridescence:st,iridescenceMap:Ct,iridescenceThicknessMap:Ht,sheen:lt,sheenColorMap:Gt,sheenRoughnessMap:Vt,specularMap:Kt,specularColorMap:re,specularIntensityMap:Ce,transmission:_t,transmissionMap:ot,thicknessMap:Dt,gradientMap:gt,opaque:x.transparent===!1&&x.blending===rr&&x.alphaToCoverage===!1,alphaMap:bt,alphaTest:Ot,alphaHash:Ft,combine:x.combine,mapUv:yt&&v(x.map.channel),aoMapUv:z&&v(x.aoMap.channel),lightMapUv:M&&v(x.lightMap.channel),bumpMapUv:A&&v(x.bumpMap.channel),normalMapUv:G&&v(x.normalMap.channel),displacementMapUv:Z&&v(x.displacementMap.channel),emissiveMapUv:$&&v(x.emissiveMap.channel),metalnessMapUv:W&&v(x.metalnessMap.channel),roughnessMapUv:T&&v(x.roughnessMap.channel),anisotropyMapUv:ft&&v(x.anisotropyMap.channel),clearcoatMapUv:vt&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&v(x.sheenRoughnessMap.channel),specularMapUv:Kt&&v(x.specularMap.channel),specularColorMapUv:re&&v(x.specularColorMap.channel),specularIntensityMapUv:Ce&&v(x.specularIntensityMap.channel),transmissionMapUv:ot&&v(x.transmissionMap.channel),thicknessMapUv:Dt&&v(x.thicknessMap.channel),alphaMapUv:bt&&v(x.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(G||w),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!tt.attributes.uv&&(yt||bt),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:nt,skinning:k.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:B,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,decodeVideoTexture:yt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:$&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ze,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return sn.vertexUv1s=c.has(1),sn.vertexUv2s=c.has(2),sn.vertexUv3s=c.has(3),c.clear(),sn}function h(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(b(S,x),_(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function b(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){let S=g[x.type],C;if(S){let U=hi[S];C=dp.clone(U.uniforms)}else C=x.uniforms;return C}function I(x,S){let C;for(let U=0,k=f.length;U<k;U++){let H=f[U];if(H.cacheKey===S){C=H,++C.usedTimes;break}}return C===void 0&&(C=new M1(n,S,x,r),f.push(C)),C}function E(x){if(--x.usedTimes===0){let S=f.indexOf(x);f[S]=f[f.length-1],f.pop(),x.destroy()}}function L(x){l.remove(x)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:I,releaseProgram:E,releaseShaderCache:L,programs:f,dispose:P}}function S1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function T1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Su(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,p,g,v,m){let h=n[t];return h===void 0?(h={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=v,h.group=m),t++,h}function a(u,d,p,g,v,m){let h=o(u,d,p,g,v,m);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):e.push(h)}function l(u,d,p,g,v,m){let h=o(u,d,p,g,v,m);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):e.unshift(h)}function c(u,d){e.length>1&&e.sort(u||T1),i.length>1&&i.sort(d||Su),s.length>1&&s.sort(d||Su)}function f(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function E1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Tu,n.set(i,[o])):s>=r.length?(o=new Tu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function A1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new ee};break;case"SpotLight":e={position:new X,direction:new X,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function C1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var R1=0;function P1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function I1(n){let t=new A1,e=C1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let s=new X,r=new Re,o=new Re;function a(c){let f=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,g=0,v=0,m=0,h=0,b=0,_=0,y=0,I=0,E=0,L=0;c.sort(P1);for(let x=0,S=c.length;x<S;x++){let C=c[x],U=C.color,k=C.intensity,H=C.distance,tt=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=U.r*k,u+=U.g*k,d+=U.b*k;else if(C.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(C.sh.coefficients[Q],k);L++}else if(C.isDirectionalLight){let Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ut=C.shadow,it=e.get(C);it.shadowIntensity=ut.intensity,it.shadowBias=ut.bias,it.shadowNormalBias=ut.normalBias,it.shadowRadius=ut.radius,it.shadowMapSize=ut.mapSize,i.directionalShadow[p]=it,i.directionalShadowMap[p]=tt,i.directionalShadowMatrix[p]=C.shadow.matrix,b++}i.directional[p]=Q,p++}else if(C.isSpotLight){let Q=t.get(C);Q.position.setFromMatrixPosition(C.matrixWorld),Q.color.copy(U).multiplyScalar(k),Q.distance=H,Q.coneCos=Math.cos(C.angle),Q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Q.decay=C.decay,i.spot[v]=Q;let ut=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,ut.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[v]=ut.matrix,C.castShadow){let it=e.get(C);it.shadowIntensity=ut.intensity,it.shadowBias=ut.bias,it.shadowNormalBias=ut.normalBias,it.shadowRadius=ut.radius,it.shadowMapSize=ut.mapSize,i.spotShadow[v]=it,i.spotShadowMap[v]=tt,y++}v++}else if(C.isRectAreaLight){let Q=t.get(C);Q.color.copy(U).multiplyScalar(k),Q.halfWidth.set(C.width*.5,0,0),Q.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=Q,m++}else if(C.isPointLight){let Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),Q.distance=C.distance,Q.decay=C.decay,C.castShadow){let ut=C.shadow,it=e.get(C);it.shadowIntensity=ut.intensity,it.shadowBias=ut.bias,it.shadowNormalBias=ut.normalBias,it.shadowRadius=ut.radius,it.shadowMapSize=ut.mapSize,it.shadowCameraNear=ut.camera.near,it.shadowCameraFar=ut.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=tt,i.pointShadowMatrix[g]=C.shadow.matrix,_++}i.point[g]=Q,g++}else if(C.isHemisphereLight){let Q=t.get(C);Q.skyColor.copy(C.color).multiplyScalar(k),Q.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[h]=Q,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==h||P.numDirectionalShadows!==b||P.numPointShadows!==_||P.numSpotShadows!==y||P.numSpotMaps!==I||P.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+I-E,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=L,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=h,P.numDirectionalShadows=b,P.numPointShadows=_,P.numSpotShadows=y,P.numSpotMaps=I,P.numLightProbes=L,i.version=R1++)}function l(c,f){let u=0,d=0,p=0,g=0,v=0,m=f.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let _=c[h];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Eu(n){let t=new I1(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function L1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Eu(n),t.set(s,[a])):r>=o.length?(a=new Eu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var bc=class extends Di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wc=class extends Di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},D1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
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
}`;function z1(n,t,e){let i=new jr,s=new St,r=new St,o=new Ee,a=new bc({depthPacking:Bd}),l=new wc,c={},f=e.maxTextureSize,u={[ji]:yn,[yn]:ji,[ze]:ze},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:D1,fragmentShader:U1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ke;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new zt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wu;let h=this.type;this.render=function(E,L,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let x=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Zi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=h!==Ei&&this.type===Ei,H=h===Ei&&this.type!==Ei;for(let tt=0,Q=E.length;tt<Q;tt++){let ut=E[tt],it=ut.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let j=it.getFrameExtents();if(s.multiply(j),r.copy(it.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/j.x),s.x=r.x*j.x,it.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/j.y),s.y=r.y*j.y,it.mapSize.y=r.y)),it.map===null||k===!0||H===!0){let R=this.type!==Ei?{minFilter:On,magFilter:On}:{};it.map!==null&&it.map.dispose(),it.map=new Ii(s.x,s.y,R),it.map.texture.name=ut.name+".shadowMap",it.camera.updateProjectionMatrix()}n.setRenderTarget(it.map),n.clear();let D=it.getViewportCount();for(let R=0;R<D;R++){let B=it.getViewport(R);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),U.viewport(o),it.updateMatrices(ut,R),i=it.getFrustum(),y(L,P,it.camera,ut,this.type)}it.isPointLightShadow!==!0&&this.type===Ei&&b(it,P),it.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(x,S,C)};function b(E,L){let P=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ii(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(L,null,P,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(L,null,P,p,v,null)}function _(E,L,P,x){let S=null,C=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let U=S.uuid,k=L.uuid,H=c[U];H===void 0&&(H={},c[U]=H);let tt=H[k];tt===void 0&&(tt=S.clone(),H[k]=tt,L.addEventListener("dispose",I)),S=tt}if(S.visible=L.visible,S.wireframe=L.wireframe,x===Ei?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:u[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=n.properties.get(S);U.light=P}return S}function y(E,L,P,x,S){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Ei)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let k=t.update(E),H=E.material;if(Array.isArray(H)){let tt=k.groups;for(let Q=0,ut=tt.length;Q<ut;Q++){let it=tt[Q],j=H[it.materialIndex];if(j&&j.visible){let D=_(E,j,x,S);E.onBeforeShadow(n,E,L,P,k,D,it),n.renderBufferDirect(P,null,k,D,E,it),E.onAfterShadow(n,E,L,P,k,D,it)}}}else if(H.visible){let tt=_(E,H,x,S);E.onBeforeShadow(n,E,L,P,k,tt,null),n.renderBufferDirect(P,null,k,tt,E,null),E.onAfterShadow(n,E,L,P,k,tt,null)}}let U=E.children;for(let k=0,H=U.length;k<H;k++)y(U[k],L,P,x,S)}function I(E){E.target.removeEventListener("dispose",I);for(let P in c){let x=c[P],S=E.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}var N1={[Cl]:Rl,[Pl]:Dl,[Il]:Ul,[cr]:Ll,[Rl]:Cl,[Dl]:Pl,[Ul]:Il,[Ll]:cr};function F1(n,t){function e(){let ot=!1,Dt=new Ee,gt=null,bt=new Ee(0,0,0,0);return{setMask:function(Ot){gt!==Ot&&!ot&&(n.colorMask(Ot,Ot,Ot,Ot),gt=Ot)},setLocked:function(Ot){ot=Ot},setClear:function(Ot,Ft,ie,Ne,sn){sn===!0&&(Ot*=Ne,Ft*=Ne,ie*=Ne),Dt.set(Ot,Ft,ie,Ne),bt.equals(Dt)===!1&&(n.clearColor(Ot,Ft,ie,Ne),bt.copy(Dt))},reset:function(){ot=!1,gt=null,bt.set(-1,0,0,0)}}}function i(){let ot=!1,Dt=!1,gt=null,bt=null,Ot=null;return{setReversed:function(Ft){if(Dt!==Ft){let ie=t.get("EXT_clip_control");Dt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);let Ne=Ot;Ot=null,this.setClear(Ne)}Dt=Ft},getReversed:function(){return Dt},setTest:function(Ft){Ft?Y(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(Ft){gt!==Ft&&!ot&&(n.depthMask(Ft),gt=Ft)},setFunc:function(Ft){if(Dt&&(Ft=N1[Ft]),bt!==Ft){switch(Ft){case Cl:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Pl:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Ll:n.depthFunc(n.GEQUAL);break;case Dl:n.depthFunc(n.GREATER);break;case Ul:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=Ft}},setLocked:function(Ft){ot=Ft},setClear:function(Ft){Ot!==Ft&&(Dt&&(Ft=1-Ft),n.clearDepth(Ft),Ot=Ft)},reset:function(){ot=!1,gt=null,bt=null,Ot=null,Dt=!1}}}function s(){let ot=!1,Dt=null,gt=null,bt=null,Ot=null,Ft=null,ie=null,Ne=null,sn=null;return{setTest:function(pt){ot||(pt?Y(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(pt){Dt!==pt&&!ot&&(n.stencilMask(pt),Dt=pt)},setFunc:function(pt,At,Mt){(gt!==pt||bt!==At||Ot!==Mt)&&(n.stencilFunc(pt,At,Mt),gt=pt,bt=At,Ot=Mt)},setOp:function(pt,At,Mt){(Ft!==pt||ie!==At||Ne!==Mt)&&(n.stencilOp(pt,At,Mt),Ft=pt,ie=At,Ne=Mt)},setLocked:function(pt){ot=pt},setClear:function(pt){sn!==pt&&(n.clearStencil(pt),sn=pt)},reset:function(){ot=!1,Dt=null,gt=null,bt=null,Ot=null,Ft=null,ie=null,Ne=null,sn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,f={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,h=null,b=null,_=null,y=null,I=null,E=null,L=new ee(0,0,0),P=0,x=!1,S=null,C=null,U=null,k=null,H=null,tt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ut=0,it=n.getParameter(n.VERSION);it.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(it)[1]),Q=ut>=1):it.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),Q=ut>=2);let j=null,D={},R=n.getParameter(n.SCISSOR_BOX),B=n.getParameter(n.VIEWPORT),V=new Ee().fromArray(R),O=new Ee().fromArray(B);function K(ot,Dt,gt,bt){let Ot=new Uint8Array(4),Ft=n.createTexture();n.bindTexture(ot,Ft),n.texParameteri(ot,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ot,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<gt;ie++)ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?n.texImage3D(Dt,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,Ot):n.texImage2D(Dt+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ot);return Ft}let et={};et[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(cr),A(!1),G(Ph),Y(n.CULL_FACE),z(Zi);function Y(ot){f[ot]!==!0&&(n.enable(ot),f[ot]=!0)}function nt(ot){f[ot]!==!1&&(n.disable(ot),f[ot]=!1)}function ht(ot,Dt){return u[ot]!==Dt?(n.bindFramebuffer(ot,Dt),u[ot]=Dt,ot===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Dt),ot===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Dt),!0):!1}function xt(ot,Dt){let gt=p,bt=!1;if(ot){gt=d.get(Dt),gt===void 0&&(gt=[],d.set(Dt,gt));let Ot=ot.textures;if(gt.length!==Ot.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let Ft=0,ie=Ot.length;Ft<ie;Ft++)gt[Ft]=n.COLOR_ATTACHMENT0+Ft;gt.length=Ot.length,bt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(gt)}function yt(ot){return g!==ot?(n.useProgram(ot),g=ot,!0):!1}let J={[ys]:n.FUNC_ADD,[dd]:n.FUNC_SUBTRACT,[pd]:n.FUNC_REVERSE_SUBTRACT};J[md]=n.MIN,J[gd]=n.MAX;let at={[xd]:n.ZERO,[vd]:n.ONE,[yd]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[Td]:n.SRC_ALPHA_SATURATE,[wd]:n.DST_COLOR,[Md]:n.DST_ALPHA,[_d]:n.ONE_MINUS_SRC_COLOR,[Al]:n.ONE_MINUS_SRC_ALPHA,[Sd]:n.ONE_MINUS_DST_COLOR,[bd]:n.ONE_MINUS_DST_ALPHA,[Ed]:n.CONSTANT_COLOR,[Ad]:n.ONE_MINUS_CONSTANT_COLOR,[Cd]:n.CONSTANT_ALPHA,[Rd]:n.ONE_MINUS_CONSTANT_ALPHA};function z(ot,Dt,gt,bt,Ot,Ft,ie,Ne,sn,pt){if(ot===Zi){v===!0&&(nt(n.BLEND),v=!1);return}if(v===!1&&(Y(n.BLEND),v=!0),ot!==fd){if(ot!==m||pt!==x){if((h!==ys||y!==ys)&&(n.blendEquation(n.FUNC_ADD),h=ys,y=ys),pt)switch(ot){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kn:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}else switch(ot){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}b=null,_=null,I=null,E=null,L.set(0,0,0),P=0,m=ot,x=pt}return}Ot=Ot||Dt,Ft=Ft||gt,ie=ie||bt,(Dt!==h||Ot!==y)&&(n.blendEquationSeparate(J[Dt],J[Ot]),h=Dt,y=Ot),(gt!==b||bt!==_||Ft!==I||ie!==E)&&(n.blendFuncSeparate(at[gt],at[bt],at[Ft],at[ie]),b=gt,_=bt,I=Ft,E=ie),(Ne.equals(L)===!1||sn!==P)&&(n.blendColor(Ne.r,Ne.g,Ne.b,sn),L.copy(Ne),P=sn),m=ot,x=!1}function M(ot,Dt){ot.side===ze?nt(n.CULL_FACE):Y(n.CULL_FACE);let gt=ot.side===yn;Dt&&(gt=!gt),A(gt),ot.blending===rr&&ot.transparent===!1?z(Zi):z(ot.blending,ot.blendEquation,ot.blendSrc,ot.blendDst,ot.blendEquationAlpha,ot.blendSrcAlpha,ot.blendDstAlpha,ot.blendColor,ot.blendAlpha,ot.premultipliedAlpha),o.setFunc(ot.depthFunc),o.setTest(ot.depthTest),o.setMask(ot.depthWrite),r.setMask(ot.colorWrite);let bt=ot.stencilWrite;a.setTest(bt),bt&&(a.setMask(ot.stencilWriteMask),a.setFunc(ot.stencilFunc,ot.stencilRef,ot.stencilFuncMask),a.setOp(ot.stencilFail,ot.stencilZFail,ot.stencilZPass)),$(ot.polygonOffset,ot.polygonOffsetFactor,ot.polygonOffsetUnits),ot.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function A(ot){S!==ot&&(ot?n.frontFace(n.CW):n.frontFace(n.CCW),S=ot)}function G(ot){ot!==hd?(Y(n.CULL_FACE),ot!==C&&(ot===Ph?n.cullFace(n.BACK):ot===ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),C=ot}function Z(ot){ot!==U&&(Q&&n.lineWidth(ot),U=ot)}function $(ot,Dt,gt){ot?(Y(n.POLYGON_OFFSET_FILL),(k!==Dt||H!==gt)&&(n.polygonOffset(Dt,gt),k=Dt,H=gt)):nt(n.POLYGON_OFFSET_FILL)}function W(ot){ot?Y(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function T(ot){ot===void 0&&(ot=n.TEXTURE0+tt-1),j!==ot&&(n.activeTexture(ot),j=ot)}function w(ot,Dt,gt){gt===void 0&&(j===null?gt=n.TEXTURE0+tt-1:gt=j);let bt=D[gt];bt===void 0&&(bt={type:void 0,texture:void 0},D[gt]=bt),(bt.type!==ot||bt.texture!==Dt)&&(j!==gt&&(n.activeTexture(gt),j=gt),n.bindTexture(ot,Dt||et[ot]),bt.type=ot,bt.texture=Dt)}function F(){let ot=D[j];ot!==void 0&&ot.type!==void 0&&(n.bindTexture(ot.type,null),ot.type=void 0,ot.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function lt(){try{n.texSubImage2D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function _t(){try{n.texSubImage3D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function vt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Tt(){try{n.texStorage2D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function wt(){try{n.texStorage3D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Ct(){try{n.texImage2D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Ht(){try{n.texImage3D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Gt(ot){V.equals(ot)===!1&&(n.scissor(ot.x,ot.y,ot.z,ot.w),V.copy(ot))}function Vt(ot){O.equals(ot)===!1&&(n.viewport(ot.x,ot.y,ot.z,ot.w),O.copy(ot))}function Kt(ot,Dt){let gt=c.get(Dt);gt===void 0&&(gt=new WeakMap,c.set(Dt,gt));let bt=gt.get(ot);bt===void 0&&(bt=n.getUniformBlockIndex(Dt,ot.name),gt.set(ot,bt))}function re(ot,Dt){let bt=c.get(Dt).get(ot);l.get(Dt)!==bt&&(n.uniformBlockBinding(Dt,bt,ot.__bindingPointIndex),l.set(Dt,bt))}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},j=null,D={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,h=null,b=null,_=null,y=null,I=null,E=null,L=new ee(0,0,0),P=0,x=!1,S=null,C=null,U=null,k=null,H=null,V.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:nt,bindFramebuffer:ht,drawBuffers:xt,useProgram:yt,setBlending:z,setMaterial:M,setFlipSided:A,setCullFace:G,setLineWidth:Z,setPolygonOffset:$,setScissorTest:W,activeTexture:T,bindTexture:w,unbindTexture:F,compressedTexImage2D:q,compressedTexImage3D:st,texImage2D:Ct,texImage3D:Ht,updateUBOMapping:Kt,uniformBlockBinding:re,texStorage2D:Tt,texStorage3D:wt,texSubImage2D:lt,texSubImage3D:_t,compressedTexSubImage2D:ft,compressedTexSubImage3D:vt,scissor:Gt,viewport:Vt,reset:Ce}}function Au(n,t,e,i){let s=O1(i);switch(e){case Ku:return n*t;case Qu:return n*t;case Ju:return n*t*2;case Jc:return n*t/s.components*s.byteLength;case th:return n*t/s.components*s.byteLength;case tf:return n*t*2/s.components*s.byteLength;case eh:return n*t*2/s.components*s.byteLength;case ju:return n*t*3/s.components*s.byteLength;case ti:return n*t*4/s.components*s.byteLength;case nh:return n*t*4/s.components*s.byteLength;case Jo:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:case Bl:return Math.max(n,16)*Math.max(t,8)/4;case Fl:case kl:return Math.max(n,8)*Math.max(t,8)/2;case Vl:case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ia:case sc:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ef:case oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ac:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O1(n){switch(n){case Pi:case $u:return{byteLength:1,components:1};case $r:case Yu:case lo:return{byteLength:2,components:1};case jc:case Qc:return{byteLength:2,components:4};case Ss:case Kc:case di:return{byteLength:4,components:1};case Zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function k1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,f=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,w){return p?new OffscreenCanvas(T,w):Yr("canvas")}function v(T,w,F){let q=1,st=W(T);if((st.width>F||st.height>F)&&(q=F/Math.max(st.width,st.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let lt=Math.floor(q*st.width),_t=Math.floor(q*st.height);u===void 0&&(u=g(lt,_t));let ft=w?g(lt,_t):u;return ft.width=lt,ft.height=_t,ft.getContext("2d").drawImage(T,0,0,lt,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+lt+"x"+_t+")."),ft}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),T;return T}function m(T){return T.generateMipmaps}function h(T){n.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(T,w,F,q,st=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let lt=w;if(w===n.RED&&(F===n.FLOAT&&(lt=n.R32F),F===n.HALF_FLOAT&&(lt=n.R16F),F===n.UNSIGNED_BYTE&&(lt=n.R8)),w===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(lt=n.R8UI),F===n.UNSIGNED_SHORT&&(lt=n.R16UI),F===n.UNSIGNED_INT&&(lt=n.R32UI),F===n.BYTE&&(lt=n.R8I),F===n.SHORT&&(lt=n.R16I),F===n.INT&&(lt=n.R32I)),w===n.RG&&(F===n.FLOAT&&(lt=n.RG32F),F===n.HALF_FLOAT&&(lt=n.RG16F),F===n.UNSIGNED_BYTE&&(lt=n.RG8)),w===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(lt=n.RG8UI),F===n.UNSIGNED_SHORT&&(lt=n.RG16UI),F===n.UNSIGNED_INT&&(lt=n.RG32UI),F===n.BYTE&&(lt=n.RG8I),F===n.SHORT&&(lt=n.RG16I),F===n.INT&&(lt=n.RG32I)),w===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),F===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),F===n.UNSIGNED_INT&&(lt=n.RGB32UI),F===n.BYTE&&(lt=n.RGB8I),F===n.SHORT&&(lt=n.RGB16I),F===n.INT&&(lt=n.RGB32I)),w===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),F===n.UNSIGNED_INT&&(lt=n.RGBA32UI),F===n.BYTE&&(lt=n.RGBA8I),F===n.SHORT&&(lt=n.RGBA16I),F===n.INT&&(lt=n.RGBA32I)),w===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),w===n.RGBA){let _t=st?Ea:me.getTransfer(q);F===n.FLOAT&&(lt=n.RGBA32F),F===n.HALF_FLOAT&&(lt=n.RGBA16F),F===n.UNSIGNED_BYTE&&(lt=_t===Ie?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function y(T,w){let F;return T?w===null||w===Ss||w===fr?F=n.DEPTH24_STENCIL8:w===di?F=n.DEPTH32F_STENCIL8:w===$r&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ss||w===fr?F=n.DEPTH_COMPONENT24:w===di?F=n.DEPTH_COMPONENT32F:w===$r&&(F=n.DEPTH_COMPONENT16),F}function I(T,w){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==On&&T.minFilter!==fi?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function E(T){let w=T.target;w.removeEventListener("dispose",E),P(w),w.isVideoTexture&&f.delete(w)}function L(T){let w=T.target;w.removeEventListener("dispose",L),S(w)}function P(T){let w=i.get(T);if(w.__webglInit===void 0)return;let F=T.source,q=d.get(F);if(q){let st=q[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&x(T),Object.keys(q).length===0&&d.delete(F)}i.remove(T)}function x(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let F=T.source,q=d.get(F);delete q[w.__cacheKey],o.memory.textures--}function S(T){let w=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let st=0;st<w.__webglFramebuffer[q].length;st++)n.deleteFramebuffer(w.__webglFramebuffer[q][st]);else n.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)n.deleteFramebuffer(w.__webglFramebuffer[q]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let F=T.textures;for(let q=0,st=F.length;q<st;q++){let lt=i.get(F[q]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),o.memory.textures--),i.remove(F[q])}i.remove(T)}let C=0;function U(){C=0}function k(){let T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function H(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function tt(T,w){let F=i.get(T);if(T.isVideoTexture&&Z(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){let q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(F,T,w);return}}e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+w)}function Q(T,w){let F=i.get(T);if(T.version>0&&F.__version!==T.version){O(F,T,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+w)}function ut(T,w){let F=i.get(T);if(T.version>0&&F.__version!==T.version){O(F,T,w);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+w)}function it(T,w){let F=i.get(T);if(T.version>0&&F.__version!==T.version){K(F,T,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+w)}let j={[ei]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[Nl]:n.MIRRORED_REPEAT},D={[On]:n.NEAREST,[Od]:n.NEAREST_MIPMAP_NEAREST,[bo]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[Wa]:n.LINEAR_MIPMAP_NEAREST,[bs]:n.LINEAR_MIPMAP_LINEAR},R={[Hd]:n.NEVER,[Yd]:n.ALWAYS,[Gd]:n.LESS,[sf]:n.LEQUAL,[Wd]:n.EQUAL,[$d]:n.GEQUAL,[Xd]:n.GREATER,[qd]:n.NOTEQUAL};function B(T,w){if(w.type===di&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===fi||w.magFilter===Wa||w.magFilter===bo||w.magFilter===bs||w.minFilter===fi||w.minFilter===Wa||w.minFilter===bo||w.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,j[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,j[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,j[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,D[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,D[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,R[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===On||w.minFilter!==bo&&w.minFilter!==bs||w.type===di&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function V(T,w){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",E));let q=w.source,st=d.get(q);st===void 0&&(st={},d.set(q,st));let lt=H(w);if(lt!==T.__cacheKey){st[lt]===void 0&&(st[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),st[lt].usedTimes++;let _t=st[T.__cacheKey];_t!==void 0&&(st[T.__cacheKey].usedTimes--,_t.usedTimes===0&&x(w)),T.__cacheKey=lt,T.__webglTexture=st[lt].texture}return F}function O(T,w,F){let q=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=n.TEXTURE_3D);let st=V(T,w),lt=w.source;e.bindTexture(q,T.__webglTexture,n.TEXTURE0+F);let _t=i.get(lt);if(lt.version!==_t.__version||st===!0){e.activeTexture(n.TEXTURE0+F);let ft=me.getPrimaries(me.workingColorSpace),vt=w.colorSpace===$i?null:me.getPrimaries(w.colorSpace),Tt=w.colorSpace===$i||ft===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let wt=v(w.image,!1,s.maxTextureSize);wt=$(w,wt);let Ct=r.convert(w.format,w.colorSpace),Ht=r.convert(w.type),Gt=_(w.internalFormat,Ct,Ht,w.colorSpace,w.isVideoTexture);B(q,w);let Vt,Kt=w.mipmaps,re=w.isVideoTexture!==!0,Ce=_t.__version===void 0||st===!0,ot=lt.dataReady,Dt=I(w,wt);if(w.isDepthTexture)Gt=y(w.format===dr,w.type),Ce&&(re?e.texStorage2D(n.TEXTURE_2D,1,Gt,wt.width,wt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,wt.width,wt.height,0,Ct,Ht,null));else if(w.isDataTexture)if(Kt.length>0){re&&Ce&&e.texStorage2D(n.TEXTURE_2D,Dt,Gt,Kt[0].width,Kt[0].height);for(let gt=0,bt=Kt.length;gt<bt;gt++)Vt=Kt[gt],re?ot&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Vt.width,Vt.height,Ct,Ht,Vt.data):e.texImage2D(n.TEXTURE_2D,gt,Gt,Vt.width,Vt.height,0,Ct,Ht,Vt.data);w.generateMipmaps=!1}else re?(Ce&&e.texStorage2D(n.TEXTURE_2D,Dt,Gt,wt.width,wt.height),ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt.width,wt.height,Ct,Ht,wt.data)):e.texImage2D(n.TEXTURE_2D,0,Gt,wt.width,wt.height,0,Ct,Ht,wt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){re&&Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Gt,Kt[0].width,Kt[0].height,wt.depth);for(let gt=0,bt=Kt.length;gt<bt;gt++)if(Vt=Kt[gt],w.format!==ti)if(Ct!==null)if(re){if(ot)if(w.layerUpdates.size>0){let Ot=Au(Vt.width,Vt.height,w.format,w.type);for(let Ft of w.layerUpdates){let ie=Vt.data.subarray(Ft*Ot/Vt.data.BYTES_PER_ELEMENT,(Ft+1)*Ot/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Ft,Vt.width,Vt.height,1,Ct,ie)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,Vt.width,Vt.height,wt.depth,Ct,Vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,Gt,Vt.width,Vt.height,wt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,Vt.width,Vt.height,wt.depth,Ct,Ht,Vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,Gt,Vt.width,Vt.height,wt.depth,0,Ct,Ht,Vt.data)}else{re&&Ce&&e.texStorage2D(n.TEXTURE_2D,Dt,Gt,Kt[0].width,Kt[0].height);for(let gt=0,bt=Kt.length;gt<bt;gt++)Vt=Kt[gt],w.format!==ti?Ct!==null?re?ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,Vt.width,Vt.height,Ct,Vt.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,Gt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ot&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Vt.width,Vt.height,Ct,Ht,Vt.data):e.texImage2D(n.TEXTURE_2D,gt,Gt,Vt.width,Vt.height,0,Ct,Ht,Vt.data)}else if(w.isDataArrayTexture)if(re){if(Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Gt,wt.width,wt.height,wt.depth),ot)if(w.layerUpdates.size>0){let gt=Au(wt.width,wt.height,w.format,w.type);for(let bt of w.layerUpdates){let Ot=wt.data.subarray(bt*gt/wt.data.BYTES_PER_ELEMENT,(bt+1)*gt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,bt,wt.width,wt.height,1,Ct,Ht,Ot)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Ct,Ht,wt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,wt.width,wt.height,wt.depth,0,Ct,Ht,wt.data);else if(w.isData3DTexture)re?(Ce&&e.texStorage3D(n.TEXTURE_3D,Dt,Gt,wt.width,wt.height,wt.depth),ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Ct,Ht,wt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,wt.width,wt.height,wt.depth,0,Ct,Ht,wt.data);else if(w.isFramebufferTexture){if(Ce)if(re)e.texStorage2D(n.TEXTURE_2D,Dt,Gt,wt.width,wt.height);else{let gt=wt.width,bt=wt.height;for(let Ot=0;Ot<Dt;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,Gt,gt,bt,0,Ct,Ht,null),gt>>=1,bt>>=1}}else if(Kt.length>0){if(re&&Ce){let gt=W(Kt[0]);e.texStorage2D(n.TEXTURE_2D,Dt,Gt,gt.width,gt.height)}for(let gt=0,bt=Kt.length;gt<bt;gt++)Vt=Kt[gt],re?ot&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Ct,Ht,Vt):e.texImage2D(n.TEXTURE_2D,gt,Gt,Ct,Ht,Vt);w.generateMipmaps=!1}else if(re){if(Ce){let gt=W(wt);e.texStorage2D(n.TEXTURE_2D,Dt,Gt,gt.width,gt.height)}ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Ht,wt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,Ct,Ht,wt);m(w)&&h(q),_t.__version=lt.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function K(T,w,F){if(w.image.length!==6)return;let q=V(T,w),st=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+F);let lt=i.get(st);if(st.version!==lt.__version||q===!0){e.activeTexture(n.TEXTURE0+F);let _t=me.getPrimaries(me.workingColorSpace),ft=w.colorSpace===$i?null:me.getPrimaries(w.colorSpace),vt=w.colorSpace===$i||_t===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Tt=w.isCompressedTexture||w.image[0].isCompressedTexture,wt=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let bt=0;bt<6;bt++)!Tt&&!wt?Ct[bt]=v(w.image[bt],!0,s.maxCubemapSize):Ct[bt]=wt?w.image[bt].image:w.image[bt],Ct[bt]=$(w,Ct[bt]);let Ht=Ct[0],Gt=r.convert(w.format,w.colorSpace),Vt=r.convert(w.type),Kt=_(w.internalFormat,Gt,Vt,w.colorSpace),re=w.isVideoTexture!==!0,Ce=lt.__version===void 0||q===!0,ot=st.dataReady,Dt=I(w,Ht);B(n.TEXTURE_CUBE_MAP,w);let gt;if(Tt){re&&Ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Kt,Ht.width,Ht.height);for(let bt=0;bt<6;bt++){gt=Ct[bt].mipmaps;for(let Ot=0;Ot<gt.length;Ot++){let Ft=gt[Ot];w.format!==ti?Gt!==null?re?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ot,0,0,Ft.width,Ft.height,Gt,Ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ot,Kt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ot,0,0,Ft.width,Ft.height,Gt,Vt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ot,Kt,Ft.width,Ft.height,0,Gt,Vt,Ft.data)}}}else{if(gt=w.mipmaps,re&&Ce){gt.length>0&&Dt++;let bt=W(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Kt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(wt){re?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Ct[bt].width,Ct[bt].height,Gt,Vt,Ct[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Kt,Ct[bt].width,Ct[bt].height,0,Gt,Vt,Ct[bt].data);for(let Ot=0;Ot<gt.length;Ot++){let ie=gt[Ot].image[bt].image;re?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ot+1,0,0,ie.width,ie.height,Gt,Vt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ot+1,Kt,ie.width,ie.height,0,Gt,Vt,ie.data)}}else{re?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Gt,Vt,Ct[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Kt,Gt,Vt,Ct[bt]);for(let Ot=0;Ot<gt.length;Ot++){let Ft=gt[Ot];re?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ot+1,0,0,Gt,Vt,Ft.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ot+1,Kt,Gt,Vt,Ft.image[bt])}}}m(w)&&h(n.TEXTURE_CUBE_MAP),lt.__version=st.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function et(T,w,F,q,st,lt){let _t=r.convert(F.format,F.colorSpace),ft=r.convert(F.type),vt=_(F.internalFormat,_t,ft,F.colorSpace),Tt=i.get(w),wt=i.get(F);if(wt.__renderTarget=w,!Tt.__hasExternalTextures){let Ct=Math.max(1,w.width>>lt),Ht=Math.max(1,w.height>>lt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,lt,vt,Ct,Ht,w.depth,0,_t,ft,null):e.texImage2D(st,lt,vt,Ct,Ht,0,_t,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),G(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,st,wt.__webglTexture,0,A(w)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,st,wt.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(T,w,F){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let q=w.depthTexture,st=q&&q.isDepthTexture?q.type:null,lt=y(w.stencilBuffer,st),_t=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=A(w);G(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,lt,w.width,w.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,lt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,lt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,T)}else{let q=w.textures;for(let st=0;st<q.length;st++){let lt=q[st],_t=r.convert(lt.format,lt.colorSpace),ft=r.convert(lt.type),vt=_(lt.internalFormat,_t,ft,lt.colorSpace),Tt=A(w);F&&G(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,vt,w.width,w.height):G(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,vt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,vt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),tt(w.depthTexture,0);let st=q.__webglTexture,lt=A(w);if(w.depthTexture.format===or)G(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(w.depthTexture.format===dr)G(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function ht(T){let w=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){let st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",st)};q.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=q}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");nt(w.__webglFramebuffer,T)}else if(F){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=n.createRenderbuffer(),Y(w.__webglDepthbuffer[q],T,!1);else{let st=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Y(w.__webglDepthbuffer,T,!1);else{let q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(T,w,F){let q=i.get(T);w!==void 0&&et(q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&ht(T)}function yt(T){let w=T.texture,F=i.get(T),q=i.get(w);T.addEventListener("dispose",L);let st=T.textures,lt=T.isWebGLCubeRenderTarget===!0,_t=st.length>1;if(_t||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=w.version,o.memory.textures++),lt){F.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer[ft]=[];for(let vt=0;vt<w.mipmaps.length;vt++)F.__webglFramebuffer[ft][vt]=n.createFramebuffer()}else F.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)F.__webglFramebuffer[ft]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(_t)for(let ft=0,vt=st.length;ft<vt;ft++){let Tt=i.get(st[ft]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&G(T)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ft=0;ft<st.length;ft++){let vt=st[ft];F.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[ft]);let Tt=r.convert(vt.format,vt.colorSpace),wt=r.convert(vt.type),Ct=_(vt.internalFormat,Tt,wt,vt.colorSpace,T.isXRRenderTarget===!0),Ht=A(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,Ct,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,F.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Y(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),B(n.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)et(F.__webglFramebuffer[ft][vt],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,vt);else et(F.__webglFramebuffer[ft],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(w)&&h(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ft=0,vt=st.length;ft<vt;ft++){let Tt=st[ft],wt=i.get(Tt);e.bindTexture(n.TEXTURE_2D,wt.__webglTexture),B(n.TEXTURE_2D,Tt),et(F.__webglFramebuffer,T,Tt,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),m(Tt)&&h(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ft=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,q.__webglTexture),B(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)et(F.__webglFramebuffer[vt],T,w,n.COLOR_ATTACHMENT0,ft,vt);else et(F.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,ft,0);m(w)&&h(ft),e.unbindTexture()}T.depthBuffer&&ht(T)}function J(T){let w=T.textures;for(let F=0,q=w.length;F<q;F++){let st=w[F];if(m(st)){let lt=b(T),_t=i.get(st).__webglTexture;e.bindTexture(lt,_t),h(lt),e.unbindTexture()}}}let at=[],z=[];function M(T){if(T.samples>0){if(G(T)===!1){let w=T.textures,F=T.width,q=T.height,st=n.COLOR_BUFFER_BIT,lt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(T),ft=w.length>1;if(ft)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);let Tt=i.get(w[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,F,q,0,0,F,q,st,n.NEAREST),l===!0&&(at.length=0,z.length=0,at.push(n.COLOR_ATTACHMENT0+vt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(at.push(lt),z.push(lt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);let Tt=i.get(w[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function A(T){return Math.min(s.maxSamples,T.samples)}function G(T){let w=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Z(T){let w=o.render.frame;f.get(T)!==w&&(f.set(T,w),T.update())}function $(T,w){let F=T.colorSpace,q=T.format,st=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==wr&&F!==$i&&(me.getTransfer(F)===Ie?(q!==ti||st!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),w}function W(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=tt,this.setTexture2DArray=Q,this.setTexture3D=ut,this.setTextureCube=it,this.rebindTextures=xt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=M,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=et,this.useMultisampledRTT=G}function B1(n,t){function e(i,s=$i){let r,o=me.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$u)return n.BYTE;if(i===Yu)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===Kc)return n.INT;if(i===Ss)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===lo)return n.HALF_FLOAT;if(i===Ku)return n.ALPHA;if(i===ju)return n.RGB;if(i===ti)return n.RGBA;if(i===Qu)return n.LUMINANCE;if(i===Ju)return n.LUMINANCE_ALPHA;if(i===or)return n.DEPTH_COMPONENT;if(i===dr)return n.DEPTH_STENCIL;if(i===Jc)return n.RED;if(i===th)return n.RED_INTEGER;if(i===tf)return n.RG;if(i===eh)return n.RG_INTEGER;if(i===nh)return n.RGBA_INTEGER;if(i===Jo||i===ta||i===ea||i===na)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fl||i===Ol||i===kl||i===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vl||i===Hl||i===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vl||i===Hl)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===Zl||i===Kl||i===jl||i===Ql||i===Jl||i===tc||i===ec||i===nc||i===ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ql)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$l)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ql)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ic)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ia||i===sc||i===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ia)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ef||i===oc||i===ac||i===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Sc=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qt=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},V1={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),h=this._getHandJoint(c,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},H1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xn({vertexShader:H1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new Qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ec=class extends Qi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,d=null,p=null,g=null,v=new Tc,m=e.getContextAttributes(),h=null,b=null,_=[],y=[],I=new St,E=null,L=new un;L.viewport=new Ee;let P=new un;P.viewport=new Ee;let x=[L,P],S=new Sc,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let K=_[O];return K===void 0&&(K=new Gr,_[O]=K),K.getTargetRaySpace()},this.getControllerGrip=function(O){let K=_[O];return K===void 0&&(K=new Gr,_[O]=K),K.getGripSpace()},this.getHand=function(O){let K=_[O];return K===void 0&&(K=new Gr,_[O]=K),K.getHandSpace()};function k(O){let K=y.indexOf(O.inputSource);if(K===-1)return;let et=_[K];et!==void 0&&(et.update(O.inputSource,O.frame,c||o),et.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",tt);for(let O=0;O<_.length;O++){let K=y[O];K!==null&&(y[O]=null,_[O].disconnect(K))}C=null,U=null,v.reset(),t.setRenderTarget(h),p=null,d=null,u=null,s=null,b=null,V.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",tt),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Ii(p.framebufferWidth,p.framebufferHeight,{format:ti,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,et=null,Y=null;m.depth&&(Y=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=m.stencil?dr:or,et=m.stencil?fr:Ss);let nt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Ii(d.textureWidth,d.textureHeight,{format:ti,type:Pi,depthTexture:new pa(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function tt(O){for(let K=0;K<O.removed.length;K++){let et=O.removed[K],Y=y.indexOf(et);Y>=0&&(y[Y]=null,_[Y].disconnect(et))}for(let K=0;K<O.added.length;K++){let et=O.added[K],Y=y.indexOf(et);if(Y===-1){for(let ht=0;ht<_.length;ht++)if(ht>=y.length){y.push(et),Y=ht;break}else if(y[ht]===null){y[ht]=et,Y=ht;break}if(Y===-1)break}let nt=_[Y];nt&&nt.connect(et)}}let Q=new X,ut=new X;function it(O,K,et){Q.setFromMatrixPosition(K.matrixWorld),ut.setFromMatrixPosition(et.matrixWorld);let Y=Q.distanceTo(ut),nt=K.projectionMatrix.elements,ht=et.projectionMatrix.elements,xt=nt[14]/(nt[10]-1),yt=nt[14]/(nt[10]+1),J=(nt[9]+1)/nt[5],at=(nt[9]-1)/nt[5],z=(nt[8]-1)/nt[0],M=(ht[8]+1)/ht[0],A=xt*z,G=xt*M,Z=Y/(-z+M),$=Z*-z;if(K.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX($),O.translateZ(Z),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),nt[10]===-1)O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let W=xt+Z,T=yt+Z,w=A-$,F=G+(Y-$),q=J*yt/T*W,st=at*yt/T*W;O.projectionMatrix.makePerspective(w,F,q,st,W,T),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function j(O,K){K===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(K.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let K=O.near,et=O.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(et=v.depthFar)),S.near=P.near=L.near=K,S.far=P.far=L.far=et,(C!==S.near||U!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,U=S.far),L.layers.mask=O.layers.mask|2,P.layers.mask=O.layers.mask|4,S.layers.mask=L.layers.mask|P.layers.mask;let Y=O.parent,nt=S.cameras;j(S,Y);for(let ht=0;ht<nt.length;ht++)j(nt[ht],Y);nt.length===2?it(S,L,P):S.projectionMatrix.copy(L.projectionMatrix),D(O,S,Y)};function D(O,K,et){et===null?O.matrix.copy(K.matrixWorld):(O.matrix.copy(et.matrixWorld),O.matrix.invert(),O.matrix.multiply(K.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=oa*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let R=null;function B(O,K){if(f=K.getViewerPose(c||o),g=K,f!==null){let et=f.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Y=!1;et.length!==S.cameras.length&&(S.cameras.length=0,Y=!0);for(let ht=0;ht<et.length;ht++){let xt=et[ht],yt=null;if(p!==null)yt=p.getViewport(xt);else{let at=u.getViewSubImage(d,xt);yt=at.viewport,ht===0&&(t.setRenderTargetTextures(b,at.colorTexture,d.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(b))}let J=x[ht];J===void 0&&(J=new un,J.layers.enable(ht),J.viewport=new Ee,x[ht]=J),J.matrix.fromArray(xt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(xt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(yt.x,yt.y,yt.width,yt.height),ht===0&&(S.matrix.copy(J.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Y===!0&&S.cameras.push(J)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")){let ht=u.getDepthInformation(et[0]);ht&&ht.isValid&&ht.texture&&v.init(t,ht,s.renderState)}}for(let et=0;et<_.length;et++){let Y=y[et],nt=_[et];Y!==null&&nt!==void 0&&nt.update(Y,K,c||o)}R&&R(O,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let V=new lf;V.setAnimationLoop(B),this.setAnimationLoop=function(O){R=O},this.dispose=function(){}}},xs=new pi,W1=new Re;function X1(n,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,af(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,b,_,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),u(m,h)):h.isMeshPhongMaterial?(r(m,h),f(m,h)):h.isMeshStandardMaterial?(r(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,y)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),v(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,b,_):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===yn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===yn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let b=t.get(h),_=b.envMap,y=b.envMapRotation;_&&(m.envMap.value=_,xs.copy(y),xs.x*=-1,xs.y*=-1,xs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),m.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(xs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,b,_){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*b,m.scale.value=_*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,b){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===yn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){let b=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function q1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let y=_.program;i.uniformBlockBinding(b,y)}function c(b,_){let y=s[b.id];y===void 0&&(g(b),y=f(b),s[b.id]=y,b.addEventListener("dispose",m));let I=_.program;i.updateUBOMapping(b,I);let E=t.render.frame;r[b.id]!==E&&(d(b),r[b.id]=E)}function f(b){let _=u();b.__bindingPointIndex=_;let y=n.createBuffer(),I=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=s[b.id],y=b.uniforms,I=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,L=y.length;E<L;E++){let P=Array.isArray(y[E])?y[E]:[y[E]];for(let x=0,S=P.length;x<S;x++){let C=P[x];if(p(C,E,x,I)===!0){let U=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],H=0;for(let tt=0;tt<k.length;tt++){let Q=k[tt],ut=v(Q);typeof Q=="number"||typeof Q=="boolean"?(C.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,U+H,C.__data)):Q.isMatrix3?(C.__data[0]=Q.elements[0],C.__data[1]=Q.elements[1],C.__data[2]=Q.elements[2],C.__data[3]=0,C.__data[4]=Q.elements[3],C.__data[5]=Q.elements[4],C.__data[6]=Q.elements[5],C.__data[7]=0,C.__data[8]=Q.elements[6],C.__data[9]=Q.elements[7],C.__data[10]=Q.elements[8],C.__data[11]=0):(Q.toArray(C.__data,H),H+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,_,y,I){let E=b.value,L=_+"_"+y;if(I[L]===void 0)return typeof E=="number"||typeof E=="boolean"?I[L]=E:I[L]=E.clone(),!0;{let P=I[L];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return I[L]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(b){let _=b.uniforms,y=0,I=16;for(let L=0,P=_.length;L<P;L++){let x=Array.isArray(_[L])?_[L]:[_[L]];for(let S=0,C=x.length;S<C;S++){let U=x[S],k=Array.isArray(U.value)?U.value:[U.value];for(let H=0,tt=k.length;H<tt;H++){let Q=k[H],ut=v(Q),it=y%I,j=it%ut.boundary,D=it+j;y+=j,D!==0&&I-D<ut.storage&&(y+=I-D),U.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=ut.storage}}}let E=y%I;return E>0&&(y+=I-E),b.__size=y,b.__cache={},this}function v(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function h(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}var mr=class{constructor(t={}){let{canvas:e=Kd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,h=null,b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ge,this.toneMapping=Ki,this.toneMappingExposure=1;let y=this,I=!1,E=0,L=0,P=null,x=-1,S=null,C=new Ee,U=new Ee,k=null,H=new ee(0),tt=0,Q=e.width,ut=e.height,it=1,j=null,D=null,R=new Ee(0,0,Q,ut),B=new Ee(0,0,Q,ut),V=!1,O=new jr,K=!1,et=!1,Y=new Re,nt=new Re,ht=new X,xt=new Ee,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function at(){return P===null?it:1}let z=i;function M(N,rt){return e.getContext(N,rt)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),z===null){let rt="webgl2";if(z=M(rt,N),z===null)throw M(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let A,G,Z,$,W,T,w,F,q,st,lt,_t,ft,vt,Tt,wt,Ct,Ht,Gt,Vt,Kt,re,Ce,ot;function Dt(){A=new lg(z),A.init(),re=new B1(z,A),G=new ng(z,A,t,re),Z=new F1(z,A),G.reverseDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),$=new ug(z),W=new S1,T=new k1(z,A,Z,W,G,re,$),w=new sg(y),F=new ag(y),q=new vp(z),Ce=new tg(z,q),st=new cg(z,q,$,Ce),lt=new dg(z,st,q,$),Gt=new fg(z,G,T),wt=new ig(W),_t=new w1(y,w,F,A,G,Ce,wt),ft=new X1(y,W),vt=new E1,Tt=new L1(A),Ht=new J0(y,w,F,Z,lt,p,l),Ct=new z1(y,lt,G),ot=new q1(z,$,G,Z),Vt=new eg(z,A,$),Kt=new hg(z,A,$),$.programs=_t.programs,y.capabilities=G,y.extensions=A,y.properties=W,y.renderLists=vt,y.shadowMap=Ct,y.state=Z,y.info=$}Dt();let gt=new Ec(y,z);this.xr=gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let N=A.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=A.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(N){N!==void 0&&(it=N,this.setSize(Q,ut,!1))},this.getSize=function(N){return N.set(Q,ut)},this.setSize=function(N,rt,dt=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=N,ut=rt,e.width=Math.floor(N*it),e.height=Math.floor(rt*it),dt===!0&&(e.style.width=N+"px",e.style.height=rt+"px"),this.setViewport(0,0,N,rt)},this.getDrawingBufferSize=function(N){return N.set(Q*it,ut*it).floor()},this.setDrawingBufferSize=function(N,rt,dt){Q=N,ut=rt,it=dt,e.width=Math.floor(N*dt),e.height=Math.floor(rt*dt),this.setViewport(0,0,N,rt)},this.getCurrentViewport=function(N){return N.copy(C)},this.getViewport=function(N){return N.copy(R)},this.setViewport=function(N,rt,dt,mt){N.isVector4?R.set(N.x,N.y,N.z,N.w):R.set(N,rt,dt,mt),Z.viewport(C.copy(R).multiplyScalar(it).round())},this.getScissor=function(N){return N.copy(B)},this.setScissor=function(N,rt,dt,mt){N.isVector4?B.set(N.x,N.y,N.z,N.w):B.set(N,rt,dt,mt),Z.scissor(U.copy(B).multiplyScalar(it).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(N){Z.setScissorTest(V=N)},this.setOpaqueSort=function(N){j=N},this.setTransparentSort=function(N){D=N},this.getClearColor=function(N){return N.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(N=!0,rt=!0,dt=!0){let mt=0;if(N){let ct=!1;if(P!==null){let It=P.texture.format;ct=It===nh||It===eh||It===th}if(ct){let It=P.texture.type,kt=It===Pi||It===Ss||It===$r||It===fr||It===jc||It===Qc,Wt=Ht.getClearColor(),Xt=Ht.getClearAlpha(),se=Wt.r,oe=Wt.g,qt=Wt.b;kt?(g[0]=se,g[1]=oe,g[2]=qt,g[3]=Xt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=se,v[1]=oe,v[2]=qt,v[3]=Xt,z.clearBufferiv(z.COLOR,0,v))}else mt|=z.COLOR_BUFFER_BIT}rt&&(mt|=z.DEPTH_BUFFER_BIT),dt&&(mt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),vt.dispose(),Tt.dispose(),W.dispose(),w.dispose(),F.dispose(),lt.dispose(),Ce.dispose(),ot.dispose(),_t.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Et),gt.removeEventListener("sessionend",Pt),Jt.stop()};function bt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let N=$.autoReset,rt=Ct.enabled,dt=Ct.autoUpdate,mt=Ct.needsUpdate,ct=Ct.type;Dt(),$.autoReset=N,Ct.enabled=rt,Ct.autoUpdate=dt,Ct.needsUpdate=mt,Ct.type=ct}function Ft(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ie(N){let rt=N.target;rt.removeEventListener("dispose",ie),Ne(rt)}function Ne(N){sn(N),W.remove(N)}function sn(N){let rt=W.get(N).programs;rt!==void 0&&(rt.forEach(function(dt){_t.releaseProgram(dt)}),N.isShaderMaterial&&_t.releaseShaderCache(N))}this.renderBufferDirect=function(N,rt,dt,mt,ct,It){rt===null&&(rt=yt);let kt=ct.isMesh&&ct.matrixWorld.determinant()<0,Wt=cn(N,rt,dt,mt,ct);Z.setMaterial(mt,kt);let Xt=dt.index,se=1;if(mt.wireframe===!0){if(Xt=st.getWireframeAttribute(dt),Xt===void 0)return;se=2}let oe=dt.drawRange,qt=dt.attributes.position,ye=oe.start*se,Ue=(oe.start+oe.count)*se;It!==null&&(ye=Math.max(ye,It.start*se),Ue=Math.min(Ue,(It.start+It.count)*se)),Xt!==null?(ye=Math.max(ye,0),Ue=Math.min(Ue,Xt.count)):qt!=null&&(ye=Math.max(ye,0),Ue=Math.min(Ue,qt.count));let Fe=Ue-ye;if(Fe<0||Fe===1/0)return;Ce.setup(ct,mt,Wt,dt,Xt);let Pn,Se=Vt;if(Xt!==null&&(Pn=q.get(Xt),Se=Kt,Se.setIndex(Pn)),ct.isMesh)mt.wireframe===!0?(Z.setLineWidth(mt.wireframeLinewidth*at()),Se.setMode(z.LINES)):Se.setMode(z.TRIANGLES);else if(ct.isLine){let Zt=mt.linewidth;Zt===void 0&&(Zt=1),Z.setLineWidth(Zt*at()),ct.isLineSegments?Se.setMode(z.LINES):ct.isLineLoop?Se.setMode(z.LINE_LOOP):Se.setMode(z.LINE_STRIP)}else ct.isPoints?Se.setMode(z.POINTS):ct.isSprite&&Se.setMode(z.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)Se.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))Se.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let Zt=ct._multiDrawStarts,_i=ct._multiDrawCounts,Te=ct._multiDrawCount,Kn=Xt?q.get(Xt).bytesPerElement:1,Fs=W.get(mt).currentProgram.getUniforms();for(let Un=0;Un<Te;Un++)Fs.setValue(z,"_gl_DrawID",Un),Se.render(Zt[Un]/Kn,_i[Un])}else if(ct.isInstancedMesh)Se.renderInstances(ye,Fe,ct.count);else if(dt.isInstancedBufferGeometry){let Zt=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,_i=Math.min(dt.instanceCount,Zt);Se.renderInstances(ye,Fe,_i)}else Se.render(ye,Fe)};function pt(N,rt,dt){N.transparent===!0&&N.side===ze&&N.forceSinglePass===!1?(N.side=yn,N.needsUpdate=!0,fe(N,rt,dt),N.side=ji,N.needsUpdate=!0,fe(N,rt,dt),N.side=ze):fe(N,rt,dt)}this.compile=function(N,rt,dt=null){dt===null&&(dt=N),h=Tt.get(dt),h.init(rt),_.push(h),dt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(h.pushLight(ct),ct.castShadow&&h.pushShadow(ct))}),N!==dt&&N.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(h.pushLight(ct),ct.castShadow&&h.pushShadow(ct))}),h.setupLights();let mt=new Set;return N.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let It=ct.material;if(It)if(Array.isArray(It))for(let kt=0;kt<It.length;kt++){let Wt=It[kt];pt(Wt,dt,ct),mt.add(Wt)}else pt(It,dt,ct),mt.add(It)}),_.pop(),h=null,mt},this.compileAsync=function(N,rt,dt=null){let mt=this.compile(N,rt,dt);return new Promise(ct=>{function It(){if(mt.forEach(function(kt){W.get(kt).currentProgram.isReady()&&mt.delete(kt)}),mt.size===0){ct(N);return}setTimeout(It,10)}A.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let At=null;function Mt(N){At&&At(N)}function Et(){Jt.stop()}function Pt(){Jt.start()}let Jt=new lf;Jt.setAnimationLoop(Mt),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(N){At=N,gt.setAnimationLoop(N),N===null?Jt.stop():Jt.start()},gt.addEventListener("sessionstart",Et),gt.addEventListener("sessionend",Pt),this.render=function(N,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(rt),rt=gt.getCamera()),N.isScene===!0&&N.onBeforeRender(y,N,rt,P),h=Tt.get(N,_.length),h.init(rt),_.push(h),nt.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),O.setFromProjectionMatrix(nt),et=this.localClippingEnabled,K=wt.init(this.clippingPlanes,et),m=vt.get(N,b.length),m.init(),b.push(m),gt.enabled===!0&&gt.isPresenting===!0){let It=y.xr.getDepthSensingMesh();It!==null&&$t(It,rt,-1/0,y.sortObjects)}$t(N,rt,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,D),J=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,J&&Ht.addToRenderList(m,N),this.info.render.frame++,K===!0&&wt.beginShadows();let dt=h.state.shadowsArray;Ct.render(dt,N,rt),K===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let mt=m.opaque,ct=m.transmissive;if(h.setupLights(),rt.isArrayCamera){let It=rt.cameras;if(ct.length>0)for(let kt=0,Wt=It.length;kt<Wt;kt++){let Xt=It[kt];Bt(mt,ct,N,Xt)}J&&Ht.render(N);for(let kt=0,Wt=It.length;kt<Wt;kt++){let Xt=It[kt];he(m,N,Xt,Xt.viewport)}}else ct.length>0&&Bt(mt,ct,N,rt),J&&Ht.render(N),he(m,N,rt);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),N.isScene===!0&&N.onAfterRender(y,N,rt),Ce.resetDefaultState(),x=-1,S=null,_.pop(),_.length>0?(h=_[_.length-1],K===!0&&wt.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function $t(N,rt,dt,mt){if(N.visible===!1)return;if(N.layers.test(rt.layers)){if(N.isGroup)dt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(rt);else if(N.isLight)h.pushLight(N),N.castShadow&&h.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||O.intersectsSprite(N)){mt&&xt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(nt);let kt=lt.update(N),Wt=N.material;Wt.visible&&m.push(N,kt,Wt,dt,xt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||O.intersectsObject(N))){let kt=lt.update(N),Wt=N.material;if(mt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),xt.copy(N.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),xt.copy(kt.boundingSphere.center)),xt.applyMatrix4(N.matrixWorld).applyMatrix4(nt)),Array.isArray(Wt)){let Xt=kt.groups;for(let se=0,oe=Xt.length;se<oe;se++){let qt=Xt[se],ye=Wt[qt.materialIndex];ye&&ye.visible&&m.push(N,kt,ye,dt,xt.z,qt)}}else Wt.visible&&m.push(N,kt,Wt,dt,xt.z,null)}}let It=N.children;for(let kt=0,Wt=It.length;kt<Wt;kt++)$t(It[kt],rt,dt,mt)}function he(N,rt,dt,mt){let ct=N.opaque,It=N.transmissive,kt=N.transparent;h.setupLightsView(dt),K===!0&&wt.setGlobalState(y.clippingPlanes,dt),mt&&Z.viewport(C.copy(mt)),ct.length>0&&jt(ct,rt,dt),It.length>0&&jt(It,rt,dt),kt.length>0&&jt(kt,rt,dt),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Bt(N,rt,dt,mt){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[mt.id]===void 0&&(h.state.transmissionRenderTarget[mt.id]=new Ii(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?lo:Pi,minFilter:bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let It=h.state.transmissionRenderTarget[mt.id],kt=mt.viewport||C;It.setSize(kt.z,kt.w);let Wt=y.getRenderTarget();y.setRenderTarget(It),y.getClearColor(H),tt=y.getClearAlpha(),tt<1&&y.setClearColor(16777215,.5),y.clear(),J&&Ht.render(dt);let Xt=y.toneMapping;y.toneMapping=Ki;let se=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),h.setupLightsView(mt),K===!0&&wt.setGlobalState(y.clippingPlanes,mt),jt(N,dt,mt),T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It),A.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let qt=0,ye=rt.length;qt<ye;qt++){let Ue=rt[qt],Fe=Ue.object,Pn=Ue.geometry,Se=Ue.material,Zt=Ue.group;if(Se.side===ze&&Fe.layers.test(mt.layers)){let _i=Se.side;Se.side=yn,Se.needsUpdate=!0,pe(Fe,dt,mt,Pn,Se,Zt),Se.side=_i,Se.needsUpdate=!0,oe=!0}}oe===!0&&(T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It))}y.setRenderTarget(Wt),y.setClearColor(H,tt),se!==void 0&&(mt.viewport=se),y.toneMapping=Xt}function jt(N,rt,dt){let mt=rt.isScene===!0?rt.overrideMaterial:null;for(let ct=0,It=N.length;ct<It;ct++){let kt=N[ct],Wt=kt.object,Xt=kt.geometry,se=mt===null?kt.material:mt,oe=kt.group;Wt.layers.test(dt.layers)&&pe(Wt,rt,dt,Xt,se,oe)}}function pe(N,rt,dt,mt,ct,It){N.onBeforeRender(y,rt,dt,mt,ct,It),N.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ct.onBeforeRender(y,rt,dt,mt,N,It),ct.transparent===!0&&ct.side===ze&&ct.forceSinglePass===!1?(ct.side=yn,ct.needsUpdate=!0,y.renderBufferDirect(dt,rt,mt,ct,N,It),ct.side=ji,ct.needsUpdate=!0,y.renderBufferDirect(dt,rt,mt,ct,N,It),ct.side=ze):y.renderBufferDirect(dt,rt,mt,ct,N,It),N.onAfterRender(y,rt,dt,mt,ct,It)}function fe(N,rt,dt){rt.isScene!==!0&&(rt=yt);let mt=W.get(N),ct=h.state.lights,It=h.state.shadowsArray,kt=ct.state.version,Wt=_t.getParameters(N,ct.state,It,rt,dt),Xt=_t.getProgramCacheKey(Wt),se=mt.programs;mt.environment=N.isMeshStandardMaterial?rt.environment:null,mt.fog=rt.fog,mt.envMap=(N.isMeshStandardMaterial?F:w).get(N.envMap||mt.environment),mt.envMapRotation=mt.environment!==null&&N.envMap===null?rt.environmentRotation:N.envMapRotation,se===void 0&&(N.addEventListener("dispose",ie),se=new Map,mt.programs=se);let oe=se.get(Xt);if(oe!==void 0){if(mt.currentProgram===oe&&mt.lightsStateVersion===kt)return Nt(N,Wt),oe}else Wt.uniforms=_t.getUniforms(N),N.onBeforeCompile(Wt,y),oe=_t.acquireProgram(Wt,Xt),se.set(Xt,oe),mt.uniforms=Wt.uniforms;let qt=mt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(qt.clippingPlanes=wt.uniform),Nt(N,Wt),mt.needsLights=hn(N),mt.lightsStateVersion=kt,mt.needsLights&&(qt.ambientLightColor.value=ct.state.ambient,qt.lightProbe.value=ct.state.probe,qt.directionalLights.value=ct.state.directional,qt.directionalLightShadows.value=ct.state.directionalShadow,qt.spotLights.value=ct.state.spot,qt.spotLightShadows.value=ct.state.spotShadow,qt.rectAreaLights.value=ct.state.rectArea,qt.ltc_1.value=ct.state.rectAreaLTC1,qt.ltc_2.value=ct.state.rectAreaLTC2,qt.pointLights.value=ct.state.point,qt.pointLightShadows.value=ct.state.pointShadow,qt.hemisphereLights.value=ct.state.hemi,qt.directionalShadowMap.value=ct.state.directionalShadowMap,qt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,qt.spotShadowMap.value=ct.state.spotShadowMap,qt.spotLightMatrix.value=ct.state.spotLightMatrix,qt.spotLightMap.value=ct.state.spotLightMap,qt.pointShadowMap.value=ct.state.pointShadowMap,qt.pointShadowMatrix.value=ct.state.pointShadowMatrix),mt.currentProgram=oe,mt.uniformsList=null,oe}function ve(N){if(N.uniformsList===null){let rt=N.currentProgram.getUniforms();N.uniformsList=lr.seqWithValue(rt.seq,N.uniforms)}return N.uniformsList}function Nt(N,rt){let dt=W.get(N);dt.outputColorSpace=rt.outputColorSpace,dt.batching=rt.batching,dt.batchingColor=rt.batchingColor,dt.instancing=rt.instancing,dt.instancingColor=rt.instancingColor,dt.instancingMorph=rt.instancingMorph,dt.skinning=rt.skinning,dt.morphTargets=rt.morphTargets,dt.morphNormals=rt.morphNormals,dt.morphColors=rt.morphColors,dt.morphTargetsCount=rt.morphTargetsCount,dt.numClippingPlanes=rt.numClippingPlanes,dt.numIntersection=rt.numClipIntersection,dt.vertexAlphas=rt.vertexAlphas,dt.vertexTangents=rt.vertexTangents,dt.toneMapping=rt.toneMapping}function cn(N,rt,dt,mt,ct){rt.isScene!==!0&&(rt=yt),T.resetTextureUnits();let It=rt.fog,kt=mt.isMeshStandardMaterial?rt.environment:null,Wt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:wr,Xt=(mt.isMeshStandardMaterial?F:w).get(mt.envMap||kt),se=mt.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,oe=!!dt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),qt=!!dt.morphAttributes.position,ye=!!dt.morphAttributes.normal,Ue=!!dt.morphAttributes.color,Fe=Ki;mt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Fe=y.toneMapping);let Pn=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Se=Pn!==void 0?Pn.length:0,Zt=W.get(mt),_i=h.state.lights;if(K===!0&&(et===!0||N!==S)){let Gn=N===S&&mt.id===x;wt.setState(mt,N,Gn)}let Te=!1;mt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==_i.state.version||Zt.outputColorSpace!==Wt||ct.isBatchedMesh&&Zt.batching===!1||!ct.isBatchedMesh&&Zt.batching===!0||ct.isBatchedMesh&&Zt.batchingColor===!0&&ct.colorTexture===null||ct.isBatchedMesh&&Zt.batchingColor===!1&&ct.colorTexture!==null||ct.isInstancedMesh&&Zt.instancing===!1||!ct.isInstancedMesh&&Zt.instancing===!0||ct.isSkinnedMesh&&Zt.skinning===!1||!ct.isSkinnedMesh&&Zt.skinning===!0||ct.isInstancedMesh&&Zt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Zt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Zt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Zt.instancingMorph===!1&&ct.morphTexture!==null||Zt.envMap!==Xt||mt.fog===!0&&Zt.fog!==It||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==wt.numPlanes||Zt.numIntersection!==wt.numIntersection)||Zt.vertexAlphas!==se||Zt.vertexTangents!==oe||Zt.morphTargets!==qt||Zt.morphNormals!==ye||Zt.morphColors!==Ue||Zt.toneMapping!==Fe||Zt.morphTargetsCount!==Se)&&(Te=!0):(Te=!0,Zt.__version=mt.version);let Kn=Zt.currentProgram;Te===!0&&(Kn=fe(mt,rt,ct));let Fs=!1,Un=!1,Rr=!1,Oe=Kn.getUniforms(),ci=Zt.uniforms;if(Z.useProgram(Kn.program)&&(Fs=!0,Un=!0,Rr=!0),mt.id!==x&&(x=mt.id,Un=!0),Fs||S!==N){Z.buffers.depth.getReversed()?(Y.copy(N.projectionMatrix),Qd(Y),Jd(Y),Oe.setValue(z,"projectionMatrix",Y)):Oe.setValue(z,"projectionMatrix",N.projectionMatrix),Oe.setValue(z,"viewMatrix",N.matrixWorldInverse);let ki=Oe.map.cameraPosition;ki!==void 0&&ki.setValue(z,ht.setFromMatrixPosition(N.matrixWorld)),G.logarithmicDepthBuffer&&Oe.setValue(z,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&Oe.setValue(z,"isOrthographic",N.isOrthographicCamera===!0),S!==N&&(S=N,Un=!0,Rr=!0)}if(ct.isSkinnedMesh){Oe.setOptional(z,ct,"bindMatrix"),Oe.setOptional(z,ct,"bindMatrixInverse");let Gn=ct.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Oe.setValue(z,"boneTexture",Gn.boneTexture,T))}ct.isBatchedMesh&&(Oe.setOptional(z,ct,"batchingTexture"),Oe.setValue(z,"batchingTexture",ct._matricesTexture,T),Oe.setOptional(z,ct,"batchingIdTexture"),Oe.setValue(z,"batchingIdTexture",ct._indirectTexture,T),Oe.setOptional(z,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Oe.setValue(z,"batchingColorTexture",ct._colorsTexture,T));let Pr=dt.morphAttributes;if((Pr.position!==void 0||Pr.normal!==void 0||Pr.color!==void 0)&&Gt.update(ct,dt,Kn),(Un||Zt.receiveShadow!==ct.receiveShadow)&&(Zt.receiveShadow=ct.receiveShadow,Oe.setValue(z,"receiveShadow",ct.receiveShadow)),mt.isMeshGouraudMaterial&&mt.envMap!==null&&(ci.envMap.value=Xt,ci.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),mt.isMeshStandardMaterial&&mt.envMap===null&&rt.environment!==null&&(ci.envMapIntensity.value=rt.environmentIntensity),Un&&(Oe.setValue(z,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&De(ci,Rr),It&&mt.fog===!0&&ft.refreshFogUniforms(ci,It),ft.refreshMaterialUniforms(ci,mt,it,ut,h.state.transmissionRenderTarget[N.id]),lr.upload(z,ve(Zt),ci,T)),mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(lr.upload(z,ve(Zt),ci,T),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&Oe.setValue(z,"center",ct.center),Oe.setValue(z,"modelViewMatrix",ct.modelViewMatrix),Oe.setValue(z,"normalMatrix",ct.normalMatrix),Oe.setValue(z,"modelMatrix",ct.matrixWorld),mt.isShaderMaterial||mt.isRawShaderMaterial){let Gn=mt.uniformsGroups;for(let ki=0,Bi=Gn.length;ki<Bi;ki++){let Rh=Gn[ki];ot.update(Rh,Kn),ot.bind(Rh,Kn)}}return Kn}function De(N,rt){N.ambientLightColor.needsUpdate=rt,N.lightProbe.needsUpdate=rt,N.directionalLights.needsUpdate=rt,N.directionalLightShadows.needsUpdate=rt,N.pointLights.needsUpdate=rt,N.pointLightShadows.needsUpdate=rt,N.spotLights.needsUpdate=rt,N.spotLightShadows.needsUpdate=rt,N.rectAreaLights.needsUpdate=rt,N.hemisphereLights.needsUpdate=rt}function hn(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(N,rt,dt){W.get(N.texture).__webglTexture=rt,W.get(N.depthTexture).__webglTexture=dt;let mt=W.get(N);mt.__hasExternalTextures=!0,mt.__autoAllocateDepthBuffer=dt===void 0,mt.__autoAllocateDepthBuffer||A.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),mt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,rt){let dt=W.get(N);dt.__webglFramebuffer=rt,dt.__useDefaultFramebuffer=rt===void 0},this.setRenderTarget=function(N,rt=0,dt=0){P=N,E=rt,L=dt;let mt=!0,ct=null,It=!1,kt=!1;if(N){let Xt=W.get(N);if(Xt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(z.FRAMEBUFFER,null),mt=!1;else if(Xt.__webglFramebuffer===void 0)T.setupRenderTarget(N);else if(Xt.__hasExternalTextures)T.rebindTextures(N,W.get(N.texture).__webglTexture,W.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let qt=N.depthTexture;if(Xt.__boundDepthTexture!==qt){if(qt!==null&&W.has(qt)&&(N.width!==qt.image.width||N.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(N)}}let se=N.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(kt=!0);let oe=W.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(oe[rt])?ct=oe[rt][dt]:ct=oe[rt],It=!0):N.samples>0&&T.useMultisampledRTT(N)===!1?ct=W.get(N).__webglMultisampledFramebuffer:Array.isArray(oe)?ct=oe[dt]:ct=oe,C.copy(N.viewport),U.copy(N.scissor),k=N.scissorTest}else C.copy(R).multiplyScalar(it).floor(),U.copy(B).multiplyScalar(it).floor(),k=V;if(Z.bindFramebuffer(z.FRAMEBUFFER,ct)&&mt&&Z.drawBuffers(N,ct),Z.viewport(C),Z.scissor(U),Z.setScissorTest(k),It){let Xt=W.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Xt.__webglTexture,dt)}else if(kt){let Xt=W.get(N.texture),se=rt||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.__webglTexture,dt||0,se)}x=-1},this.readRenderTargetPixels=function(N,rt,dt,mt,ct,It,kt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=W.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&kt!==void 0&&(Wt=Wt[kt]),Wt){Z.bindFramebuffer(z.FRAMEBUFFER,Wt);try{let Xt=N.texture,se=Xt.format,oe=Xt.type;if(!G.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=N.width-mt&&dt>=0&&dt<=N.height-ct&&z.readPixels(rt,dt,mt,ct,re.convert(se),re.convert(oe),It)}finally{let Xt=P!==null?W.get(P).__webglFramebuffer:null;Z.bindFramebuffer(z.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(N,rt,dt,mt,ct,It,kt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=W.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&kt!==void 0&&(Wt=Wt[kt]),Wt){let Xt=N.texture,se=Xt.format,oe=Xt.type;if(!G.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(rt>=0&&rt<=N.width-mt&&dt>=0&&dt<=N.height-ct){Z.bindFramebuffer(z.FRAMEBUFFER,Wt);let qt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,qt),z.bufferData(z.PIXEL_PACK_BUFFER,It.byteLength,z.STREAM_READ),z.readPixels(rt,dt,mt,ct,re.convert(se),re.convert(oe),0);let ye=P!==null?W.get(P).__webglFramebuffer:null;Z.bindFramebuffer(z.FRAMEBUFFER,ye);let Ue=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await jd(z,Ue,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,qt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,It),z.deleteBuffer(qt),z.deleteSync(Ue),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,rt=null,dt=0){N.isTexture!==!0&&(Vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),rt=arguments[0]||null,N=arguments[1]);let mt=Math.pow(2,-dt),ct=Math.floor(N.image.width*mt),It=Math.floor(N.image.height*mt),kt=rt!==null?rt.x:0,Wt=rt!==null?rt.y:0;T.setTexture2D(N,0),z.copyTexSubImage2D(z.TEXTURE_2D,dt,0,0,kt,Wt,ct,It),Z.unbindTexture()},this.copyTextureToTexture=function(N,rt,dt=null,mt=null,ct=0){N.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture function signature has changed."),mt=arguments[0]||null,N=arguments[1],rt=arguments[2],ct=arguments[3]||0,dt=null);let It,kt,Wt,Xt,se,oe,qt,ye,Ue,Fe=N.isCompressedTexture?N.mipmaps[ct]:N.image;dt!==null?(It=dt.max.x-dt.min.x,kt=dt.max.y-dt.min.y,Wt=dt.isBox3?dt.max.z-dt.min.z:1,Xt=dt.min.x,se=dt.min.y,oe=dt.isBox3?dt.min.z:0):(It=Fe.width,kt=Fe.height,Wt=Fe.depth||1,Xt=0,se=0,oe=0),mt!==null?(qt=mt.x,ye=mt.y,Ue=mt.z):(qt=0,ye=0,Ue=0);let Pn=re.convert(rt.format),Se=re.convert(rt.type),Zt;rt.isData3DTexture?(T.setTexture3D(rt,0),Zt=z.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(T.setTexture2DArray(rt,0),Zt=z.TEXTURE_2D_ARRAY):(T.setTexture2D(rt,0),Zt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,rt.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,rt.unpackAlignment);let _i=z.getParameter(z.UNPACK_ROW_LENGTH),Te=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Kn=z.getParameter(z.UNPACK_SKIP_PIXELS),Fs=z.getParameter(z.UNPACK_SKIP_ROWS),Un=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Fe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Fe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Xt),z.pixelStorei(z.UNPACK_SKIP_ROWS,se),z.pixelStorei(z.UNPACK_SKIP_IMAGES,oe);let Rr=N.isDataArrayTexture||N.isData3DTexture,Oe=rt.isDataArrayTexture||rt.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let ci=W.get(N),Pr=W.get(rt),Gn=W.get(ci.__renderTarget),ki=W.get(Pr.__renderTarget);Z.bindFramebuffer(z.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Bi=0;Bi<Wt;Bi++)Rr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,W.get(N).__webglTexture,ct,oe+Bi),N.isDepthTexture?(Oe&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,W.get(rt).__webglTexture,ct,Ue+Bi),z.blitFramebuffer(Xt,se,It,kt,qt,ye,It,kt,z.DEPTH_BUFFER_BIT,z.NEAREST)):Oe?z.copyTexSubImage3D(Zt,ct,qt,ye,Ue+Bi,Xt,se,It,kt):z.copyTexSubImage2D(Zt,ct,qt,ye,Ue+Bi,Xt,se,It,kt);Z.bindFramebuffer(z.READ_FRAMEBUFFER,null),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Oe?N.isDataTexture||N.isData3DTexture?z.texSubImage3D(Zt,ct,qt,ye,Ue,It,kt,Wt,Pn,Se,Fe.data):rt.isCompressedArrayTexture?z.compressedTexSubImage3D(Zt,ct,qt,ye,Ue,It,kt,Wt,Pn,Fe.data):z.texSubImage3D(Zt,ct,qt,ye,Ue,It,kt,Wt,Pn,Se,Fe):N.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ct,qt,ye,It,kt,Pn,Se,Fe.data):N.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ct,qt,ye,Fe.width,Fe.height,Pn,Fe.data):z.texSubImage2D(z.TEXTURE_2D,ct,qt,ye,It,kt,Pn,Se,Fe);z.pixelStorei(z.UNPACK_ROW_LENGTH,_i),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Te),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Kn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Fs),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Un),ct===0&&rt.generateMipmaps&&z.generateMipmap(Zt),Z.unbindTexture()},this.copyTextureToTexture3D=function(N,rt,dt=null,mt=null,ct=0){return N.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),dt=arguments[0]||null,mt=arguments[1]||null,N=arguments[2],rt=arguments[3],ct=arguments[4]||0),Vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,rt,dt,mt,ct)},this.initRenderTarget=function(N){W.get(N).__webglFramebuffer===void 0&&T.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?T.setTextureCube(N,0):N.isData3DTexture?T.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?T.setTexture2DArray(N,0):T.setTexture2D(N,0),Z.unbindTexture()},this.resetState=function(){E=0,L=0,P=null,Z.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var gr=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ac=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hc,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new X,ma=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ts=class extends Di{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qs,zr=new X,Js=new X,tr=new X,er=new St,Nr=new St,df=new Re,Go=new X,Fr=new X,Wo=new X,Cu=new St,_l=new St,Ru=new St,xr=class extends Ye{constructor(t=new Ts){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ac(e,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new ma(i,3,0,!1)),Qs.setAttribute("uv",new ma(i,2,3,!1))}this.geometry=Qs,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),df.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-tr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Xo(Go.set(-.5,-.5,0),tr,o,Js,s,r),Xo(Fr.set(.5,-.5,0),tr,o,Js,s,r),Xo(Wo.set(.5,.5,0),tr,o,Js,s,r),Cu.set(0,0),_l.set(1,0),Ru.set(1,1);let a=t.ray.intersectTriangle(Go,Fr,Wo,!1,zr);if(a===null&&(Xo(Fr.set(-.5,.5,0),tr,o,Js,s,r),_l.set(0,1),a=t.ray.intersectTriangle(Go,Wo,Fr,!1,zr),a===null))return;let l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:Yi.getInterpolation(zr,Go,Fr,Wo,Cu,_l,Ru,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Xo(n,t,e,i,s,r){er.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Nr.x=r*er.x-s*er.y,Nr.y=s*er.x+r*er.y):Nr.copy(er),n.copy(t),n.x+=Nr.x,n.y+=Nr.y,n.applyMatrix4(df)}var Cc=class extends An{constructor(t=null,e=1,i=1,s,r,o,a,l,c=On,f=On,u,d){super(null,o,a,l,c,f,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class extends je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new Re,Pu=new Re,qo=[],Iu=new Li,$1=new Re,Or=new zt,kr=new Ji,vr=class extends zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ga(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Iu.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(Iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),kr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(i),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),Pu.multiplyMatrices(i,nr),Or.matrixWorld=Pu,Or.raycast(t,qo);for(let o=0,a=qo.length;o<a;o++){let l=qo[o];l.instanceId=r,l.object=this,e.push(l)}qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cc(new Float32Array(s*this.count),s,this.count,Jc,di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ni=class extends Di{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lu=new Re,Rc=new Zr,$o=new Ji,Yo=new X,mi=class extends Ye{constructor(t=new ke,e=new ni){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;Lu.copy(s).invert(),Rc.copy(t.ray).applyMatrix4(Lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,v=p;g<v;g++){let m=c.getX(g);Yo.fromBufferAttribute(u,m),Du(Yo,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,v=p;g<v;g++)Yo.fromBufferAttribute(u,g),Du(Yo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Du(n,t,e,i,s,r,o){let a=Rc.distanceSqToPoint(n);if(a<e){let l=new X;Rc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Je=class extends An{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],d=i[s+1]-f,p=(o-f)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new X,s=[],r=[],o=[],a=new X,l=new Re;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(gn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(gn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends qn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*f-p*u+this.aX,c=d*u+p*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends Qr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,u){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,p=(a-o)/f-(l-o)/(f+u)+(l-a)/u;d*=f,p*=f,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Zo=new X,Ml=new sh,bl=new sh,wl=new sh,Ui=class extends qn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Zo.subVectors(s[0],s[1]).add(s[0]),c=Zo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(f),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ml.initNonuniformCatmullRom(c.x,u.x,d.x,f.x,g,v,m),bl.initNonuniformCatmullRom(c.y,u.y,d.y,f.y,g,v,m),wl.initNonuniformCatmullRom(c.z,u.z,d.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(c.x,u.x,d.x,f.x,this.tension),bl.initCatmullRom(c.y,u.y,d.y,f.y,this.tension),wl.initCatmullRom(c.z,u.z,d.z,f.z,this.tension));return i.set(Ml.calc(l),bl.calc(l),wl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Y1(n,t){let e=1-n;return e*e*t}function Z1(n,t){return 2*(1-n)*n*t}function K1(n,t){return n*n*t}function Wr(n,t,e,i){return Y1(n,t)+Z1(n,e)+K1(n,i)}function j1(n,t){let e=1-n;return e*e*e*t}function Q1(n,t){let e=1-n;return 3*e*e*n*t}function J1(n,t){return 3*(1-n)*n*n*t}function tx(n,t){return n*n*n*t}function Xr(n,t,e,i,s){return j1(n,t)+Q1(n,e)+J1(n,i)+tx(n,s)}var xa=class extends qn{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ic=class extends qn{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y),Xr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends qn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends qn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends qn{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends qn{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y),Wr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Uu(a,l.x,c.x,f.x,u.x),Uu(a,l.y,c.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:Ui,CubicBezierCurve:xa,CubicBezierCurve3:Ic,EllipseCurve:Qr,LineCurve:va,LineCurve3:Lc,QuadraticBezierCurve:ya,QuadraticBezierCurve3:_a,SplineCurve:Ma}),Dc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ba[s.type]().fromJSON(s))}return this}},Jr=class extends Dc{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new va(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ya(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new xa(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ma(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Qr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cn=class n extends ke{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=gn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,u=new X,d=new St,p=new X,g=new X,v=new X,m=0,h=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,h=t[b+1].y-t[b].y,p.x=h*1,p.y=-m,p.z=h*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,h=t[b+1].y-t[b].y,p.x=h*1,p.y=-m,p.z=h*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let b=0;b<=e;b++){let _=i+b*f*s,y=Math.sin(_),I=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*y,u.y=t[E].y,u.z=t[E].x*I,o.push(u.x,u.y,u.z),d.x=b/e,d.y=E/(t.length-1),a.push(d.x,d.y);let L=l[3*E+0]*y,P=l[3*E+1],x=l[3*E+0]*I;c.push(L,P,x)}}for(let b=0;b<e;b++)for(let _=0;_<t.length-1;_++){let y=_+b*t.length,I=y,E=y+t.length,L=y+t.length+1,P=y+1;r.push(I,E,P),r.push(L,P,E)}this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("uv",new _e(a,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},to=class n extends Cn{constructor(t=1,e=1,i=4,s=8){let r=new Jr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},We=class n extends ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,f=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,l.push(f.x,f.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yt=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],d=[],p=[],g=0,v=[],m=i/2,h=0;b(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(p,2));function b(){let y=new X,I=new X,E=0,L=(e-t)/i;for(let P=0;P<=r;P++){let x=[],S=P/r,C=S*(e-t)+t;for(let U=0;U<=s;U++){let k=U/s,H=k*l+a,tt=Math.sin(H),Q=Math.cos(H);I.x=C*tt,I.y=-S*i+m,I.z=C*Q,u.push(I.x,I.y,I.z),y.set(tt,L,Q).normalize(),d.push(y.x,y.y,y.z),p.push(k,1-S),x.push(g++)}v.push(x)}for(let P=0;P<s;P++)for(let x=0;x<r;x++){let S=v[x][P],C=v[x+1][P],U=v[x+1][P+1],k=v[x][P+1];(t>0||x!==0)&&(f.push(S,C,k),E+=3),(e>0||x!==r-1)&&(f.push(C,U,k),E+=3)}c.addGroup(h,E,0),h+=E}function _(y){let I=g,E=new St,L=new X,P=0,x=y===!0?t:e,S=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;let C=g;for(let U=0;U<=s;U++){let H=U/s*l+a,tt=Math.cos(H),Q=Math.sin(H);L.x=x*Q,L.y=m*S,L.z=x*tt,u.push(L.x,L.y,L.z),d.push(0,S,0),E.x=tt*.5+.5,E.y=Q*.5*S+.5,p.push(E.x,E.y),g++}for(let U=0;U<s;U++){let k=I+U,H=C+U;y===!0?f.push(H,H+1,k):f.push(H+1,H,k),P+=3}c.addGroup(h,P,y===!0?1:2),h+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},es=class n extends Yt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var In=class extends Jr{constructor(t){super(t),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Jr().fromJSON(s))}return this}},ex={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=pf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,f,u,d,p;if(i&&(r=ox(n,t,r,e)),n.length>80*e){a=c=n[0],l=f=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>f&&(f=d);p=Math.max(c-a,f-l),p=p!==0?32767/p:0}return eo(r,o,e,a,l,p,0),o}};function pf(n,t,e,i,s){let r,o;if(s===xx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=zu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=zu(r,n[r],n[r+1],o);return o&&Ca(o,o.next)&&(io(o),o=o.next),o}function Es(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ca(e,e.next)||$e(e.prev,e,e.next)===0)){if(io(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function eo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ux(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?ix(n,i,s,r):nx(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),io(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=sx(Es(n),t,e),eo(n,t,e,i,s,r,2)):o===2&&rx(n,t,e,i,s,r):eo(Es(n),t,e,i,s,r,1);break}}}function nx(n){let t=n.prev,e=n,i=n.next;if($e(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,f=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=d&&g.y>=u&&g.y<=p&&sr(s,a,r,l,o,c,g.x,g.y)&&$e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ix(n,t,e,i){let s=n.prev,r=n,o=n.next;if($e(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=f<u?f<d?f:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=f>u?f>d?f:d:u>d?u:d,h=Uc(p,g,t,e,i),b=Uc(v,m,t,e,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=h&&y&&y.z<=b;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&sr(a,f,l,u,c,d,_.x,_.y)&&$e(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&sr(a,f,l,u,c,d,y.x,y.y)&&$e(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=h;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&sr(a,f,l,u,c,d,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&sr(a,f,l,u,c,d,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ca(s,r)&&mf(s,i,i.next,r)&&no(s,r)&&no(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),io(i),io(i.next),i=n=r),i=i.next}while(i!==n);return Es(i)}function rx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&px(o,a)){let l=gf(o,a);o=Es(o,o.next),l=Es(l,l.next),eo(o,t,e,i,s,r,0),eo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ox(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=pf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(dx(c));for(s.sort(ax),r=0;r<s.length;r++)e=lx(s[r],e);return e}function ax(n,t){return n.x-t.x}function lx(n,t){let e=cx(n,t);if(!e)return t;let i=gf(e,n);return Es(i,i.next),Es(e,e.next)}function cx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,f=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&sr(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),no(e,n)&&(u<f||u===f&&(e.x>s.x||e.x===s.x&&hx(s,e)))&&(s=e,f=u)),e=e.next;while(e!==a);return s}function hx(n,t){return $e(n.prev,n,t.prev)<0&&$e(t.next,n,n.next)<0}function ux(n,t,e,i){let s=n;do s.z===0&&(s.z=Uc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,fx(s)}function fx(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Uc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function dx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function sr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function px(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!mx(n,t)&&(no(n,t)&&no(t,n)&&gx(n,t)&&($e(n.prev,n,t.prev)||$e(n,t.prev,t))||Ca(n,t)&&$e(n.prev,n,n.next)>0&&$e(t.prev,t,t.next)>0)}function $e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ca(n,t){return n.x===t.x&&n.y===t.y}function mf(n,t,e,i){let s=jo($e(n,t,e)),r=jo($e(n,t,i)),o=jo($e(e,i,n)),a=jo($e(e,i,t));return!!(s!==r&&o!==a||s===0&&Ko(n,e,t)||r===0&&Ko(n,i,t)||o===0&&Ko(e,n,i)||a===0&&Ko(e,t,i))}function Ko(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jo(n){return n>0?1:n<0?-1:0}function mx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&mf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function no(n,t){return $e(n.prev,n,n.next)<0?$e(n,t,n.next)>=0&&$e(n,n.prev,t)>=0:$e(n,t,n.prev)<0||$e(n,n.next,t)<0}function gx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function gf(n,t){let e=new zc(n.i,n.x,n.y),i=new zc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zu(n,t,e,i){let s=new zc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var qr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Nu(t),Fu(i,t);let o=t.length;e.forEach(Nu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Fu(i,e[l]);let a=ex.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Fu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ln=class n extends ke{constructor(t=new In([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:vx,_,y=!1,I,E,L,P;h&&(_=h.getSpacedPoints(f),y=!0,d=!1,I=h.computeFrenetFrames(f,!1),E=new X,L=new X,P=new X),d||(m=0,p=0,g=0,v=0);let x=a.extractPoints(c),S=x.shape,C=x.holes;if(!qr.isClockWise(S)){S=S.reverse();for(let J=0,at=C.length;J<at;J++){let z=C[J];qr.isClockWise(z)&&(C[J]=z.reverse())}}let k=qr.triangulateShape(S,C),H=S;for(let J=0,at=C.length;J<at;J++){let z=C[J];S=S.concat(z)}function tt(J,at,z){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(at,z)}let Q=S.length,ut=k.length;function it(J,at,z){let M,A,G,Z=J.x-at.x,$=J.y-at.y,W=z.x-J.x,T=z.y-J.y,w=Z*Z+$*$,F=Z*T-$*W;if(Math.abs(F)>Number.EPSILON){let q=Math.sqrt(w),st=Math.sqrt(W*W+T*T),lt=at.x-$/q,_t=at.y+Z/q,ft=z.x-T/st,vt=z.y+W/st,Tt=((ft-lt)*T-(vt-_t)*W)/(Z*T-$*W);M=lt+Z*Tt-J.x,A=_t+$*Tt-J.y;let wt=M*M+A*A;if(wt<=2)return new St(M,A);G=Math.sqrt(wt/2)}else{let q=!1;Z>Number.EPSILON?W>Number.EPSILON&&(q=!0):Z<-Number.EPSILON?W<-Number.EPSILON&&(q=!0):Math.sign($)===Math.sign(T)&&(q=!0),q?(M=-$,A=Z,G=Math.sqrt(w)):(M=Z,A=$,G=Math.sqrt(w/2))}return new St(M/G,A/G)}let j=[];for(let J=0,at=H.length,z=at-1,M=J+1;J<at;J++,z++,M++)z===at&&(z=0),M===at&&(M=0),j[J]=it(H[J],H[z],H[M]);let D=[],R,B=j.concat();for(let J=0,at=C.length;J<at;J++){let z=C[J];R=[];for(let M=0,A=z.length,G=A-1,Z=M+1;M<A;M++,G++,Z++)G===A&&(G=0),Z===A&&(Z=0),R[M]=it(z[M],z[G],z[Z]);D.push(R),B=B.concat(R)}for(let J=0;J<m;J++){let at=J/m,z=p*Math.cos(at*Math.PI/2),M=g*Math.sin(at*Math.PI/2)+v;for(let A=0,G=H.length;A<G;A++){let Z=tt(H[A],j[A],M);Y(Z.x,Z.y,-z)}for(let A=0,G=C.length;A<G;A++){let Z=C[A];R=D[A];for(let $=0,W=Z.length;$<W;$++){let T=tt(Z[$],R[$],M);Y(T.x,T.y,-z)}}}let V=g+v;for(let J=0;J<Q;J++){let at=d?tt(S[J],B[J],V):S[J];y?(L.copy(I.normals[0]).multiplyScalar(at.x),E.copy(I.binormals[0]).multiplyScalar(at.y),P.copy(_[0]).add(L).add(E),Y(P.x,P.y,P.z)):Y(at.x,at.y,0)}for(let J=1;J<=f;J++)for(let at=0;at<Q;at++){let z=d?tt(S[at],B[at],V):S[at];y?(L.copy(I.normals[J]).multiplyScalar(z.x),E.copy(I.binormals[J]).multiplyScalar(z.y),P.copy(_[J]).add(L).add(E),Y(P.x,P.y,P.z)):Y(z.x,z.y,u/f*J)}for(let J=m-1;J>=0;J--){let at=J/m,z=p*Math.cos(at*Math.PI/2),M=g*Math.sin(at*Math.PI/2)+v;for(let A=0,G=H.length;A<G;A++){let Z=tt(H[A],j[A],M);Y(Z.x,Z.y,u+z)}for(let A=0,G=C.length;A<G;A++){let Z=C[A];R=D[A];for(let $=0,W=Z.length;$<W;$++){let T=tt(Z[$],R[$],M);y?Y(T.x,T.y+_[f-1].y,_[f-1].x+z):Y(T.x,T.y,u+z)}}}O(),K();function O(){let J=s.length/3;if(d){let at=0,z=Q*at;for(let M=0;M<ut;M++){let A=k[M];nt(A[2]+z,A[1]+z,A[0]+z)}at=f+m*2,z=Q*at;for(let M=0;M<ut;M++){let A=k[M];nt(A[0]+z,A[1]+z,A[2]+z)}}else{for(let at=0;at<ut;at++){let z=k[at];nt(z[2],z[1],z[0])}for(let at=0;at<ut;at++){let z=k[at];nt(z[0]+Q*f,z[1]+Q*f,z[2]+Q*f)}}i.addGroup(J,s.length/3-J,0)}function K(){let J=s.length/3,at=0;et(H,at),at+=H.length;for(let z=0,M=C.length;z<M;z++){let A=C[z];et(A,at),at+=A.length}i.addGroup(J,s.length/3-J,1)}function et(J,at){let z=J.length;for(;--z>=0;){let M=z,A=z-1;A<0&&(A=J.length-1);for(let G=0,Z=f+m*2;G<Z;G++){let $=Q*G,W=Q*(G+1),T=at+M+$,w=at+A+$,F=at+A+W,q=at+M+W;ht(T,w,F,q)}}}function Y(J,at,z){l.push(J),l.push(at),l.push(z)}function nt(J,at,z){xt(J),xt(at),xt(z);let M=s.length/3,A=b.generateTopUV(i,s,M-3,M-2,M-1);yt(A[0]),yt(A[1]),yt(A[2])}function ht(J,at,z,M){xt(J),xt(at),xt(M),xt(at),xt(z),xt(M);let A=s.length/3,G=b.generateSideWallUV(i,s,A-6,A-3,A-2,A-1);yt(G[0]),yt(G[1]),yt(G[3]),yt(G[1]),yt(G[2]),yt(G[3])}function xt(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function yt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return yx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ba[s.type]().fromJSON(s)),new n(i,t.options)}},vx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],f=t[s*3+1];return[new St(r,o),new St(a,l),new St(c,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],f=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],h=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-u),new St(d,1-g),new St(v,1-h)]:[new St(a,1-l),new St(f,1-u),new St(p,1-g),new St(m,1-h)]}};function yx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var As=class n extends ke{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],f=[],u=t,d=(e-t)/s,p=new X,g=new St;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let h=r+m/i*o;p.x=u*Math.cos(h),p.y=u*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,f.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(i+1);for(let h=0;h<i;h++){let b=h+m,_=b,y=b+i+1,I=b+i+2,E=b+1;a.push(_,y,E),a.push(y,I,E)}}this.setIndex(a),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ze=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,f=[],u=new X,d=new X,p=[],g=[],v=[],m=[];for(let h=0;h<=i;h++){let b=[],_=h/i,y=0;h===0&&o===0?y=.5/e:h===i&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let E=I/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+y,1-_),b.push(c++)}f.push(b)}for(let h=0;h<i;h++)for(let b=0;b<e;b++){let _=f[h][b+1],y=f[h][b],I=f[h+1][b],E=f[h+1][b+1];(h!==0||o>0)&&p.push(_,y,E),(h!==i-1||l<Math.PI)&&p.push(y,I,E)}this.setIndex(p),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Me=class n extends ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new X,u=new X,d=new X;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let v=g/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,h=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(v,m,b),o.push(m,h,b)}this.setIndex(o),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ns=class n extends ke{constructor(t=new _a(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,l=new X,c=new St,f=new X,u=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(p,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),b(),h()}function m(_){f=t.getPointAt(_/e,f);let y=o.normals[_],I=o.binormals[_];for(let E=0;E<=s;E++){let L=E/s*Math.PI*2,P=Math.sin(L),x=-Math.cos(L);l.x=x*y.x+P*I.x,l.y=x*y.y+P*I.y,l.z=x*y.z+P*I.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,u.push(a.x,a.y,a.z)}}function h(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let I=(s+1)*(_-1)+(y-1),E=(s+1)*_+(y-1),L=(s+1)*_+y,P=(s+1)*(_-1)+y;g.push(I,E,P),g.push(E,L,P)}}function b(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)c.x=_/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ne=class extends Di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nf,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Be=class extends ne{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Qo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function _x(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var yr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nc=class extends yr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,a=2*e-i;break;case zh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:o=t,l=2*i-e;break;case zh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,h=-d*m+2*d*v-d*g,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let I=0;I!==a;++I)r[I]=h*o[f+I]+b*o[c+I]+_*o[l+I]+y*o[u+I];return r}},Fc=class extends yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(i-e)/(s-e),u=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*f;return r}},Oc=class extends yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qo(e,this.TimeBufferType),this.values=Qo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qo(t.times,Array),values:Qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case cc:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&_x(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=cc;var Cs=class extends ii{constructor(t,e,i){super(t,e,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=sa;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends ii{};kc.prototype.ValueTypeName="color";var Bc=class extends ii{};Bc.prototype.ValueTypeName="number";var Vc=class extends yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},wa=class extends ii{InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ii{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=sa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends ii{};Hc.prototype.ValueTypeName="vector";var Ou={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Gc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null}}},Mx=new Gc,so=class{constructor(t){this.manager=t!==void 0?t:Mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wc=class extends so{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ou.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Yr("img");function l(){f(),Ou.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){f(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var _r=class extends so{constructor(t){super(t)}load(t,e,i,s){let r=new An,o=new Wc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Mr=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},is=class extends Mr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sl=new Re,ku=new X,Bu=new X,ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(ku),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xc=class extends ro{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=oa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},br=class extends Mr{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Vu=new Re,Br=new X,Tl=new X,qc=class extends ro{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Br.setFromMatrixPosition(t.matrixWorld),i.position.copy(Br),Tl.copy(i.position),Tl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Tl),i.updateMatrixWorld(),s.makeTranslation(-Br.x,-Br.y,-Br.z),Vu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vu)}},ss=class extends Mr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},$c=class extends ro{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends Mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new $c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var rh="\\[\\]\\.:\\/",bx=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",wx="[^"+rh.replace("\\.","")+"]",Sx=/((?:WC+[\/:])*)/.source.replace("WC",oh),Tx=/(WCOD+)?/.source.replace("WCOD",wx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Cx=new RegExp("^"+Sx+Tx+Ex+Ax+"$"),Rx=["material","materials","bones","map"],Yc=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bx,"")}static parseTrackName(t){let e=Cx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Yc;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dv=new Float32Array(1);var Hu=new Re,gi=class{constructor(t,e,i=0,s=1/0){this.ray=new Zr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(t,e=!0,i=[]){return Zc(t,this,i,e),i.sort(Gu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Zc(t[s],this,i,e);return i.sort(Gu),i}};function Gu(n,t){return n.distance-t.distance}function Zc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Zc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Lt=(n,t=document)=>t.querySelector(n),ue=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),be=matchMedia("(prefers-reduced-motion:reduce)").matches,le=n=>new Promise(t=>setTimeout(t,n)),os=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random()),Ke=n=>{n=n.slice();for(let t=n.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[n[t],n[e]]=[n[e],n[t]]}return n},He=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},Px='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',de=null,rs=He("mg-battle-mute")==="1";function Rt(n,t=1,e=0){if(!rs)try{de=de||new(window.AudioContext||window.webkitAudioContext),de.state==="suspended"&&de.resume();let i=de.currentTime,s=de.createGain();s.connect(de.destination),s.gain.value=.5*t;let r=(o,a,l,c=0,f="sine")=>{let u=de.createOscillator(),d=de.createGain();u.type=f,u.frequency.value=o,d.gain.setValueAtTime(0,i+c),d.gain.linearRampToValueAtTime(a,i+c+.003),d.gain.exponentialRampToValueAtTime(1e-4,i+c+l),u.connect(d),d.connect(s),u.start(i+c),u.stop(i+c+l+.02)};if(n==="slam"){let o=de.createBufferSource(),a=de.createBuffer(1,de.sampleRate*.16,de.sampleRate),l=a.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=(Math.random()*2-1)*Math.pow(1-f/l.length,3);o.buffer=a;let c=de.createBiquadFilter();c.type="lowpass",c.frequency.value=900,o.connect(c),c.connect(s),o.start(i),r(92,.9,.16);for(let[f,u,d]of[[2480,.13,.5],[3710,.09,.36],[5230,.06,.25]])r(f,u,d)}if(n==="clink"){let o=.94+Math.random()*.12;for(let[a,l,c]of[[3150,.2,.6],[4720,.13,.45],[6900,.07,.3]])r(a*o,l,c)}if(n==="bang"){let o=de.createBufferSource(),a=de.createBuffer(1,de.sampleRate*.2,de.sampleRate),l=a.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=(Math.random()*2-1)*Math.pow(1-f/l.length,5);o.buffer=a;let c=de.createBiquadFilter();c.type="lowpass",c.frequency.value=2600,o.connect(c),c.connect(s),o.start(i),r(150,.7,.12),r(70,.6,.16)}n==="thud"&&(r(190,.35,.09,0,"triangle"),r(95,.4,.13)),n==="step"&&r(58,.5*e,.13),n==="see"&&(r(740,.3,.12,0,"square"),r(988,.3,.3,.11,"square")),n==="hop"&&r(420,.16,.12,0,"triangle"),n==="up"&&r(523*Math.pow(2,Math.min(e,24)/12),.16,.35,0,"triangle"),n==="win"&&[523,659,784,1047].forEach((o,a)=>r(o,.22,.5,a*.1,"triangle")),n==="lose"&&[392,330,262].forEach((o,a)=>r(o,.2,.4,a*.14,"triangle"))}catch{}}function lh(n){let t=null,e=null,i=null,s=null,r=()=>{de=de||new(window.AudioContext||window.webkitAudioContext),de.state==="suspended"&&de.resume();let o=de.createBuffer(1,de.sampleRate*2,de.sampleRate),a=o.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=Math.random()*2-1;if(i=de.createBufferSource(),i.buffer=o,i.loop=!0,e=de.createBiquadFilter(),e.type="bandpass",e.Q.value=n==="roll"?3.5:.8,t=de.createGain(),t.gain.value=0,i.connect(e),e.connect(t),t.connect(de.destination),i.start(),n!=="roll"){s=de.createOscillator(),s.type="sawtooth",s.frequency.value=116;let l=de.createGain();l.gain.value=.16,s.connect(l),l.connect(t),s.start()}};return{set(o,a){try{if(!t){if(o<.01||rs)return;r()}t.gain.setTargetAtTime(rs?0:o,de.currentTime,.06),e.frequency.setTargetAtTime(a,de.currentTime,.06)}catch{}},stop(){try{i&&i.stop(),s&&s.stop(),t&&t.disconnect()}catch{}t=null}}}var we=n=>{if(navigator.vibrate)try{navigator.vibrate(n)}catch{}},Ix=()=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z"/>${rs?'<path d="M16 9.500l5 5M21 9.500l-5 5"/>':'<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'}</svg>`;function on(){let n=document.createElement("button");n.type="button",n.className="mu";let t=()=>{n.innerHTML=Ix(),n.setAttribute("aria-label",rs?"\u958B\u555F\u8072\u97F3":"\u95DC\u9589\u8072\u97F3")};return t(),n.onclick=()=>{rs=!rs,He("mg-battle-mute",rs?"1":"0"),t()},n}function an(n){if(Lt("#bt"))return null;let t=document.createElement("dialog");t.id="bt",t.className="g3",t.setAttribute("aria-label",n),t.innerHTML='<canvas></canvas><div class="hud"></div><p class="msg" role="status"></p><div class="set"></div><button type="button" class="px" aria-label="\u95DC\u9589\u904A\u6232">'+Px+"</button>",document.body.append(t),document.documentElement.classList.add("lock");let e={D:t,cv:Lt("canvas",t),hud:Lt(".hud",t),msg:Lt(".msg",t),set:Lt(".set",t),alive:!0,gone:[]};return e.say=(i,s="",r="")=>{let o=e.msg;o.className="msg "+s,o.innerHTML=i?`<b>${i}</b>${r?`<small>${r}</small>`:""}`:"",i&&(o.style.animation="none",o.offsetWidth,o.style.animation="")},e.card=(i,s)=>(e.set.hidden=!i,e.set.innerHTML=i?`<div class="bx2${s?" end":""}">${i}</div>`:"",e.set),t.onclose=()=>{e.alive=!1,e.gone.forEach(i=>{try{i()}catch(s){console.warn(s)}}),t.remove(),document.documentElement.classList.remove("lock")},Lt(".px",t).onclick=()=>t.close(),t.showModal(),e}var ah=1.3,Ve=n=>n==="jett"?ah:1,ln=(n,t)=>n.jett&&He("mg-coin")==="jett"?"jett":t,Ra=(n,t)=>n.jett?`<button type="button" class="jk" aria-pressed="${ln(n,"")==="jett"}">${n.mini("jett")}<span><b>\u63DB\u4E0A\u300C\u5168\u54E1\u5230\u9F4A\u300D\u786C\u5E63</b><small>\u6BD4\u4E00\u822C\u5927 ${ah} \u500D\uFF0C${t}</small></span><i></i></button>`:`<div class="jk no"><span class="gm q">\uFF1F</span><span><b>\u300C\u5168\u54E1\u5230\u9F4A\u300D\u786C\u5E63\uFF0C\u9084\u6C92\u89E3\u9396</b><small>\u770B\u5B8C ${n.hosts.length} \u652F\u5F71\u7247\u5C31\u80FD\u7528\uFF0C\u6BD4\u4E00\u822C\u5927 ${ah} \u500D\uFF0C${t}</small></span></div>`,Pa=n=>{let t=Lt("button.jk",n.set);t&&(t.onclick=()=>{let e=t.getAttribute("aria-pressed")!=="true";He("mg-coin",e?"jett":""),t.setAttribute("aria-pressed",String(e)),Rt("clink",.4)})};function as(n,t,e){let i=new ne({color:"#0d2a21",roughness:.85,metalness:.1}),s=document.createElement("canvas");s.width=s.height=1024;let r=s.getContext("2d"),o=r.createRadialGradient(512,470,60,512,512,540);o.addColorStop(0,"#275f4d"),o.addColorStop(.7,"#1a4738"),o.addColorStop(1,"#113226"),r.fillStyle=o,r.fillRect(0,0,1024,1024);let a=r.getImageData(0,0,1024,1024);for(let p=0;p<a.data.length;p+=4){let g=(Math.random()-.5)*15;a.data[p]+=g,a.data[p+1]+=g,a.data[p+2]+=g}r.putImageData(a,0,0),r.translate(512,512),r.strokeStyle="rgba(230,196,120,.75)",r.lineWidth=3,r.beginPath(),r.arc(0,0,440,0,7),r.stroke(),r.lineWidth=1.5,r.beginPath(),r.arc(0,0,424,0,7),r.stroke();for(let p=0;p<60;p++)r.rotate(Math.PI/30),r.fillStyle="rgba(230,196,120,.7)",r.fillRect(-1,-420,2,p%5===4?16:8);let l=new Je(s);l.colorSpace=ge,l.anisotropy=8;let c=new Qt,f=new zt(new We(e,96),new ne({map:l,roughness:.95}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0;let u=new zt(new Me(e+.1,.17,20,120),t);u.rotation.x=Math.PI/2,u.position.y=.05,u.castShadow=u.receiveShadow=!0;let d=new zt(new Yt(e+.24,e+.1,.5,96),i);return d.position.y=-.27,c.add(f,u,d),n.add(c),c}var co={};function xn(n,t,e={}){let{R:i=1,T:s=.17,floor:r=-.52,light:o=[0,19,.9]}=e,a=n.cv,l=new mr({canvas:a,antialias:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(devicePixelRatio||1,2)),l.toneMapping=ao,l.toneMappingExposure=1.05,l.shadowMap.enabled=!0,l.shadowMap.type=oo;let c=new gr;c.background=new ee("#071a15");let f=new un(38,1,.1,120),u=document.createElement("canvas");u.width=512,u.height=256;let d=u.getContext("2d"),p=d.createLinearGradient(0,0,0,256);p.addColorStop(0,"#fff3d6"),p.addColorStop(.22,"#7d8b78"),p.addColorStop(.5,"#1d3a30"),p.addColorStop(1,"#06120e"),d.fillStyle=p,d.fillRect(0,0,512,256),d.fillStyle="#fff8e4";for(let[Y,nt,ht,xt]of[[40,40,70,26],[210,24,110,22],[400,52,60,30]])d.fillRect(Y,nt,ht,xt);let g=new Je(u);g.mapping=ws,g.colorSpace=ge;let v=new ts(l);c.environment=v.fromEquirectangular(g).texture,v.dispose(),g.dispose(),c.environmentIntensity=.75;let m=new br("#ffedc8",2.05*o[1]*o[1],60,e.cone||.34,.6,2);m.position.set(...o),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.shadow.camera.near=2,m.shadow.bias=-4e-4,m.shadow.normalBias=.01,m.shadow.radius=4,c.add(m,m.target,new is("#dfe9d8","#0b231b",.75));let h=new ne({color:"#e2b862",metalness:1,roughness:.26}),b=new zt(new Qe(90,90),new ne({color:"#0a231c",roughness:.7,metalness:.15}));b.rotation.x=-Math.PI/2,b.position.y=r,b.receiveShadow=!0,c.add(b);let _=new ne({color:"#d9ab52",metalness:1,roughness:.3});{let Y=document.createElement("canvas");Y.width=512,Y.height=8;let nt=Y.getContext("2d");for(let xt=0;xt<512;xt++)nt.fillStyle=xt%4<2?"#fff":"#9a9a9a",nt.fillRect(xt,0,1,8);let ht=new Je(Y);ht.wrapS=ei,ht.colorSpace=ge,_.map=_.emissiveMap=ht,_.emissive.set("#b98a35"),_.emissiveIntensity=.55}let y=new Yt(i,i,s,e.seg||96,1,!0),I=new We(i,e.seg||96);{let Y=I.attributes.uv;for(let nt=0;nt<Y.count;nt++)Y.setXY(nt,.5+(Y.getX(nt)-.5)*.97,.5+(Y.getY(nt)-.5)*.97)}let E={},L=Y=>E[Y]=E[Y]||new ne({metalness:.42,roughness:.38,envMapIntensity:.75}),P=(Y,nt=!0)=>{let ht=new Qt,xt=new zt(y,_),yt=new zt(I,L(Y||"x")),J=new zt(I,L("b"));yt.rotation.x=-Math.PI/2,yt.position.y=s/2,J.rotation.x=Math.PI/2,J.position.y=-s/2;for(let at of[xt,yt,J])at.castShadow=at.receiveShadow=nt;return ht.add(xt,yt,J),ht.wear=at=>{yt.material=L(at),ht.scale.set(Ve(at),1,Ve(at))},ht.scale.set(Ve(Y),1,Ve(Y)),c.add(ht),ht},x=Y=>(co[Y]=co[Y]||Promise.resolve(Y==="b"?t.back:t.emblem(Y)).then(nt=>new _r().loadAsync(nt)).then(nt=>(nt.colorSpace=ge,nt.anisotropy=8,nt)).catch(nt=>{throw delete co[Y],nt})).then(nt=>{let ht=L(Y);ht.map!==nt&&(ht.map=nt,ht.needsUpdate=!0)}),S=70,C=new ke,U=new Float32Array(S*3),k=[];C.setAttribute("position",new je(U,3));let H=document.createElement("canvas");H.width=H.height=64;let tt=H.getContext("2d"),Q=tt.createRadialGradient(32,32,2,32,32,30);Q.addColorStop(0,"rgba(255,240,205,1)"),Q.addColorStop(1,"rgba(255,240,205,0)"),tt.fillStyle=Q,tt.fillRect(0,0,64,64);let ut=new mi(C,new ni({map:new Je(H),size:.3*i,transparent:!0,opacity:0,depthWrite:!1}));ut.frustumCulled=!1,c.add(ut);let it=0,j=0,D=!0,R=0,B=0,V=performance.now(),O=new X,K={rd:l,sc:c,cam:f,gold:h,mk:P,load:x,job:null,each:null,fit:null,spot:m,puff(Y,nt,ht=0,xt=1){if(!be){it=xt;for(let yt=0;yt<S;yt++){let J=Math.random()*6.283,at=(1.6+Math.random()*2.6)*i;U[yt*3]=Y+Math.cos(J)*i*.95,U[yt*3+1]=ht+.04,U[yt*3+2]=nt+Math.sin(J)*i*.95,k[yt]=[Math.cos(J)*at,.5+Math.random()*1.3,Math.sin(J)*at]}}},shake(Y){j=be?0:Y},anim:(Y,nt)=>new Promise(ht=>{let xt=0;K.job=yt=>{xt+=yt*1e3;let J=Math.min(1,xt/Y);nt(J,xt/1e3),J===1&&(K.job=null,ht())}}),stop(){D=!1,K.job=K.each=null,c.traverse(Y=>{Y.geometry&&Y.geometry.dispose(),Y.material&&Y.material.map&&Y.material.map.dispose()});for(let Y in co)delete co[Y];c.environment&&c.environment.dispose(),l.dispose(),l.forceContextLoss()}},et=Y=>{if(!D)return;requestAnimationFrame(et);let nt=Math.min(.04,(Y-V)/1e3);if(V=Y,document.hidden)return;let ht=a.clientWidth,xt=a.clientHeight;if(ht&&xt&&(ht!==R||xt!==B)&&(R=ht,B=xt,l.setSize(ht,xt,!1),f.aspect=ht/xt,K.fit&&K.fit(f,ht/xt),f.updateProjectionMatrix()),K.each&&K.each(nt,Y/1e3),K.job&&K.job(nt,Y/1e3),it>0){it-=nt*1.7;for(let yt=0;yt<S;yt++){let J=k[yt];J[0]*=1-3*nt,J[2]*=1-3*nt,J[1]-=2.6*nt,U[yt*3]+=J[0]*nt,U[yt*3+1]=Math.max(r,U[yt*3+1]+J[1]*nt),U[yt*3+2]+=J[2]*nt}C.attributes.position.needsUpdate=!0,ut.material.opacity=Math.max(0,it)*.55}O.copy(f.position),j>.002&&(j*=Math.exp(-9*nt),f.position.x+=(Math.random()-.5)*j,f.position.y+=(Math.random()-.5)*j),l.render(c,f),f.position.copy(O)};return requestAnimationFrame(et),n.gone.push(()=>K.stop()),K}function wn(n,t,{title:e,text:i,top:s="",extra:r="",perk:o,label:a="\u958B\u59CB",first:l,go:c}){let u=(v=>t.hosts.some(m=>m.no===v))(t.me)?t.me:"";n.hud.innerHTML="",n.say(""),n.card(`<h2>${e}</h2>${s}<p>${i}</p>${u?"":`<div class="who"><select aria-label="\u9078\u81EA\u5DF1\u7684\u786C\u5E63"><option value="">\u9078\u81EA\u5DF1\u7684\u786C\u5E63\uFF08\u53EF\u4EE5\u4E0D\u9078\uFF09</option>${t.hosts.map(v=>`<option value="${v.no}">${ue(v.name)}</option>`).join("")}</select></div>`}${r}${Ra(t,o)}<button type="button" class="gv">${a}</button><p class="er2" role="alert"></p>`),Pa(n);let d=Lt(".who select",n.set),p=Lt(".gv",n.set),g=Lt(".er2",n.set);d&&(d.onchange=()=>{u=d.value,u&&t.onMe&&(t.onMe(u),t.me=u)}),p.onclick=async()=>{if(!(l&&!l(g))){Rt("clink",.25),p.disabled=!0,p.textContent="\u6E96\u5099\u4E2D\u22EF\u22EF";try{let v=await c(u||Ke(t.hosts)[0].no,!!u);n.alive&&v&&(n.card(""),v())}catch(v){if(console.warn(v),!n.alive)return;g.textContent="\u904A\u6232\u6C92\u6709\u8F09\u5165\u6210\u529F\uFF0C\u8ACB\u63DB\u4E00\u500B\u700F\u89BD\u5668\u6216\u7A0D\u5F8C\u518D\u8A66\u3002",p.disabled=!1,p.textContent=a}}}}function Ia(n,t,e){let{set:i,hud:s,say:r}=n,o=t.duel,a=h=>t.hosts.find(b=>b.no===h),l=null,c=()=>{l&&(l(),l=null),o&&o.cancel()};n.gone.push(c);let f=(h,b)=>`<select>${b}${t.hosts.map(_=>`<option value="${_.no}"${_.no===h?" selected":""}>${ue(_.name)}</option>`).join("")}</select>`,u=h=>o?`<div class="seg two" role="group" aria-label="\u5C0D\u624B"><button type="button" data-v="0" aria-pressed="${!h}">\u8DDF\u96FB\u8166\u73A9</button><button type="button" data-v="1" aria-pressed="${!!h}">\u7DDA\u4E0A\u5C0D\u6C7A</button></div>`:"",d=()=>{let h=Lt(".seg.two",i);h&&(h.onclick=b=>{let _=b.target.closest("button");_&&(_.dataset.v==="1"?p():e.solo())})},p=h=>{let b=e.me();e.idle(),s.innerHTML="",r("");let _="";n.card(`<h2>${e.title}</h2>${u(1)}${e.rule}<div class="me2">${t.mini(b||"?")}${f(b,b?"":'<option value="">\u9078\u64C7\u81EA\u5DF1\u7684\u540D\u5B57</option>')}</div><div class="ls"></div>${Ra(t,e.perk)}<p class="er2" role="alert"></p>`),Pa(n),d(),Lt(".me2 select",i).onchange=x=>{x.target.value&&(e.be(x.target.value),c(),p())};let y=Lt(".ls",i),I=Lt(".er2",i),E=!1,L=()=>{if(E||!y.isConnected)return;let x=Object.keys(o.on).filter(U=>U!==b&&a(U)),S=U=>o.live.find(k=>k.w.includes(U)),C=b?x.length?`<ul class="on">${x.map(U=>`<li>${t.mini(U)}<b>${ue(a(U).name)}${S(U)?"<small>\u5C0D\u6C7A\u4E2D</small>":o.on[U]==="b"?"<small>\u5FD9\u788C\u4E2D</small>":""}</b>${S(U)||o.on[U]==="b"?"":`<button type="button" data-n="${U}">\u9080\u8ACB</button>`}</li>`).join("")}</ul>`:'<p class="emp2">\u73FE\u5728\u6C92\u6709\u5176\u4ED6\u4EBA\u5728\u7DDA\u4E0A\u3002\u7559\u5728\u9019\u500B\u756B\u9762\uFF0C\u6709\u4EBA\u9032\u4F86\u5C31\u6703\u51FA\u73FE\u3002</p>':'<p class="emp2">\u5148\u9078\u81EA\u5DF1\u7684\u540D\u5B57\uFF0C\u624D\u770B\u5F97\u5230\u8AB0\u5728\u7DDA\u4E0A\u3002</p>';C!==_&&(_=C,y.innerHTML=C)},P=async x=>{E=!0,_="",I.textContent="",y.innerHTML=`<p class="emp2">\u7B49 ${ue(a(x).name)} \u56DE\u8986\u22EF\u22EF</p><button type="button" class="nx2">\u53D6\u6D88\u9080\u8ACB</button>`;let S=null;try{if(S=await o.invite(x,C=>{let U=Lt(".nx2",y);U&&(U.onclick=C)},e.g),S&&n.alive)return y.innerHTML='<p class="emp2">\u5C0D\u65B9\u63A5\u53D7\u4E86\uFF0C\u6E96\u5099\u4E2D\u22EF\u22EF</p>',g(S);S&&S.close()}catch(C){n.alive&&(I.textContent=o.why(C))}E=!1,L()};y.onclick=x=>{let S=x.target.closest("[data-n]");S&&P(S.dataset.n)},L(),l&&l(),l=o.watch(L),h&&P(h)},g=async h=>{l&&(l(),l=null),n.gone.push(()=>h.close());try{await e.ready(h)}catch(b){if(console.warn(b),h.close(),!n.alive)return;p(),Lt(".er2",i).textContent="\u904A\u6232\u6C92\u6709\u8F09\u5165\u6210\u529F\uFF0C\u8ACB\u518D\u7D04\u4E00\u6B21\u3002";return}n.alive&&(i.hidden=!0,e.match(h))};return{sel:f,tabs:u,tab:d,quit:c,lobby:p,online:g,left:h=>{if(!n.alive)return;let b=h.over;h.close(),r(""),n.card(`<h2>${b==="lost"?"\u9023\u7DDA\u4E2D\u65B7\u4E86":"\u5C0D\u65B9\u96E2\u958B\u4E86"}</h2><p>\u9019\u5834\u4E0D\u7B97\u52DD\u8CA0\u3002</p><button type="button" class="gv">\u56DE\u5230\u7DDA\u4E0A\u540D\u55AE</button>`,!0),Lt(".gv",i).onclick=()=>p()},next:async h=>{let b="";return h.next(_=>{_!==b&&(b=_,r(_==="away"?"\u5C0D\u65B9\u9023\u7DDA\u4E0D\u7A69\uFF0C\u7B49\u4E00\u4E0B\u22EF\u22EF":_==="think"?"\u5C0D\u65B9\u9084\u5728\u60F3":"\u5C0D\u65B9\u51FA\u624B","tip"))})}}}var Bn=1,xf=.17,Ps=3.95,yf=n=>Ps-n-.12,La=3,Lx=new X(0,1,0),ho={easy:["\u7C21\u55AE",.5,2.6,1.7,.2],mid:["\u666E\u901A",.9,1.8,1.3,.4],hard:["\u56F0\u96E3",1.3,1.1,1,.6]},Tr=(n,t=Bn)=>Math.max(0,Math.min(1,(Math.hypot(n.x,n.z)-yf(t)+.3)/.24)),Is=(n,t=Bn)=>{let e=Math.hypot(n.x,n.z),i=yf(t);return e>i?(n.x*=i/e,n.z*=i/e,!0):!1},_f=n=>2+8.5*n,Dx=n=>_f(n)**2/18;function ch(n,t,e,i,s=Bn,r=Bn){let o=[{x:e.x,z:e.z,r:s},{x:i.x,z:i.z,r}],a=o.map(g=>g.r*g.r),l=s+r,c=_f(t.s),f=1/120,u=[],d=[];o.forEach((g,v)=>{g.vx=v===n?t.dx*c:0,g.vz=v===n?t.dz*c:0});let p=!1;for(let g=0;g<360;g++){g%2===0&&u.push([o[0].x,o[0].z,o[1].x,o[1].z]);let v=!1;for(let y of o){let I=Math.hypot(y.vx,y.vz);if(I<.02){y.vx=y.vz=0;continue}v=!0;let E=Math.max(0,I-9*f)/I;if(y.vx*=E,y.vz*=E,y.x+=y.vx*f,y.z+=y.vz*f,Is(y,y.r)){let L=Math.hypot(y.x,y.z)||1,P=y.x/L,x=y.z/L,S=y.vx*P+y.vz*x;if(S>0){S>1&&d.push([g/120,S*.6]);let C=S>1?1.25:1;y.vx-=P*S*C,y.vz-=x*S*C}}}let m=o[1].x-o[0].x,h=o[1].z-o[0].z,b=Math.hypot(m,h)||1e-6,_=l-b;if(_>0){let y=m/b,I=h/b,E=(o[0].vx-o[1].vx)*y+(o[0].vz-o[1].vz)*I;if(o[0].x-=y*_/2,o[0].z-=I*_/2,o[1].x+=y*_/2,o[1].z+=I*_/2,Is(o[0],s),Is(o[1],r),E>0){let L=1.8*E/(1/a[0]+1/a[1]);o[0].vx-=y*L/a[0],o[0].vz-=I*L/a[0],o[1].vx+=y*L/a[1],o[1].vz+=I*L/a[1],E>.3&&(p=!0,d.push([g/120,E]))}}if(!v&&_<=0)break}return u.push([o[0].x,o[0].z,o[1].x,o[1].z]),{f:u,hits:d,knock:p,p:o.map(g=>({x:g.x,z:g.z}))}}var Ux=.82,zx=.62;function vf(n,t,e,i=Bn,s=Bn){let r=[{x:t.x,z:t.z,r:i},{x:e.x,z:e.z,r:s}],o=i+s;for(let c of r){let f=c.x-n.x,u=c.z-n.z,d=Math.hypot(f,u)||1e-6;c.pin=d<c.r*.85,c.F=c.pin?0:Math.max(0,n.p*(1-Math.max(0,d-c.r)/3)),c.vx=f/d*c.F*4.6,c.vz=u/d*c.F*4.6,c.nx=f/d,c.nz=u/d,c.need=(Tr(c,c.r)>=1?zx:Ux)+(c.r>Bn?.07:0),c.flip=c.F>=c.need}let a=[],l=1/60;for(let c=0;c<90;c++){a.push([r[0].x,r[0].z,r[1].x,r[1].z]);let f=!1;for(let u of r){let d=Math.hypot(u.vx,u.vz);if(d>.02){f=!0;let p=Math.max(0,d-9*l)/d;u.vx*=p,u.vz*=p,u.x+=u.vx*l,u.z+=u.vz*l,Is(u,u.r)&&(u.vx*=-.3,u.vz*=-.3)}}for(let u=0;u<4;u++){let d=r[1].x-r[0].x,p=r[1].z-r[0].z,g=Math.hypot(d,p)||1e-6,v=o+.02-g;if(v<=0)break;r[0].x-=d/g*v/2,r[0].z-=p/g*v/2,r[1].x+=d/g*v/2,r[1].z+=p/g*v/2,Is(r[0],i),Is(r[1],s)}if(!f)break}return a.push([r[0].x,r[0].z,r[1].x,r[1].z]),{f:a,c:r}}async function Mf(n){let t=an("\u5C2A\u4ED4\u5E63");if(!t)return;let{D:e,hud:i,set:s,say:r}=t,o=x=>n.hosts.find(S=>S.no===x),a=o(n.me)?n.me:"",l="",c=ho[He("mg-battle-lv")]?He("mg-battle-lv"):"mid",f=null,u=()=>{let x=n.hosts.filter(S=>S.no!==a);return x[Math.floor(Math.random()*x.length)].no},d=`<p><b>\u5F48</b>\uFF1A\u6309\u4F4F\u81EA\u5DF1\u786C\u5E63\u7684\u908A\u908A\uFF0C\u653E\u958B\u5C31\u5F80\u53E6\u4E00\u908A\u6ED1\u3002<br><b>\u62CD\u684C\u5B50</b>\uFF1A\u6309\u4F4F\u5C0D\u65B9\u786C\u5E63\u65C1\u908A\u7684\u684C\u9762\uFF0C\u529B\u9053\u6EFF\u7684\u6642\u5019\u653E\u958B\uFF0C\u9707\u5230\u7FFB\u9762\u5F97\u4E00\u5206\u3002<br>\u6BCF\u8F2A\u53EF\u4EE5\u5148\u5F48\u4E00\u6B21\u518D\u62CD\u3002\u628A\u5C0D\u65B9\u649E\u5230\u684C\u908A\u7FF9\u8D77\u4F86\uFF0C\u6703\u66F4\u597D\u7FFB\u3002\u5C0F\u5FC3\u5225\u62CD\u7FFB\u81EA\u5DF1\u7684\uFF0C\u5148\u62FF ${La} \u5206\u7684\u8D0F\u3002</p>`,p=async(x,S)=>{f||(f=Nx(t,n),n.probe&&n.probe(f),t.gone.push(()=>f.cancel())),await f.coins(x,S)},{sel:g,tabs:v,tab:m,quit:h,lobby:b,online:_,left:y,next:I}=Ia(t,n,{g:"slam",title:"\u5C2A\u4ED4\u5E63",rule:d,perk:"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u62CD\u7FFB",me:()=>a,be:x=>{a=x,n.onMe&&n.onMe(x)},idle:()=>{f&&f.idle(!0)},solo:()=>E(),ready:x=>(l=x.foe,p(x.big[0]?"jett":a,x.big[1]?"jett":l)),match:x=>P(x)}),E=()=>{h(),(!l||l===a)&&(l=u()),f&&f.idle(!0),i.innerHTML="",r(""),t.card(`<h2>\u5C2A\u4ED4\u5E63</h2>${v(0)}${d}<div class="vs"><label><span>\u6211\u7684\u786C\u5E63</span>${n.mini(a||"?")}${g(a,a?"":'<option value="">\u9078\u64C7\u540D\u5B57</option>')}</label><b>\u5C0D</b><label><span>\u96FB\u8166\u7528</span>${n.mini(l)}${g(l,"")}</label></div>
    <div class="seg" role="group" aria-label="\u96E3\u5EA6">${Object.keys(ho).map(U=>`<button type="button" data-l="${U}" aria-pressed="${U===c}">${ho[U][0]}</button>`).join("")}</div>${Ra(n,"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u62CD\u7FFB")}<button type="button" class="gv">\u958B\u59CB</button><p class="er2" role="alert"></p>${n.trial?"<small>\u9019\u662F\u8DDF\u96FB\u8166\u5C0D\u6253\u7684\u7DF4\u7FD2\u7248\uFF0C\u7DDA\u4E0A\u5C0D\u6C7A\u6703\u7B49\u6B63\u5F0F\u7248\u518D\u958B\u653E\u3002</small>":""}`),Pa(t),m();let[x,S]=s.querySelectorAll("select");x.onchange=()=>{x.value&&(a=x.value,n.onMe&&n.onMe(a)),E()},S.onchange=()=>{l=S.value,l===a&&(l=u()),E()},Lt(".seg[aria-label=\u96E3\u5EA6]",s).onclick=U=>{let k=U.target.closest("button");k&&(c=k.dataset.l,He("mg-battle-lv",c),s.querySelectorAll(".seg button").forEach(H=>H.setAttribute("aria-pressed",String(H===k))))};let C=Lt(".gv",s);C.onclick=async()=>{let U=Lt(".er2",s);if(!a){U.textContent="\u8ACB\u5148\u9078\u64C7\u81EA\u5DF1\u7684\u540D\u5B57\u3002";return}Rt("clink",.25),C.disabled=!0,C.textContent="\u6E96\u5099\u4E2D\u22EF\u22EF";try{await p(ln(n,a),l)}catch(k){console.warn(k),U.textContent="\u904A\u6232\u6C92\u6709\u8F09\u5165\u6210\u529F\uFF0C\u8ACB\u63DB\u4E00\u500B\u700F\u89BD\u5668\u6216\u7A0D\u5F8C\u518D\u8A66\u3002",C.disabled=!1,C.textContent="\u958B\u59CB";return}t.alive&&(s.hidden=!0,P())}},L=(x,S,C,U=x)=>`<div class="pl${C?" "+C:""}">${n.mini(U)}<span><b>${ue(o(x).name)}</b><i aria-label="${S} \u5206">${[...Array(La)].map((k,H)=>`<u class="${H<S?"on":""}"></u>`).join("")}</i></span></div>`;async function P(x){let S=[0,0],C=x&&x.seat?1:0,U=f,k=a,H=l,tt=x?x.big[0]?"jett":a:ln(n,a),Q=x&&x.big[1]?"jett":H,ut=x?ho.mid:ho[c];x&&(x.onEnd=()=>{C===0&&U.cancel()});let it=(V,O)=>{if(x&&!V){let K=U.calc(O);x.send(O,K.p,K.f)}},j=()=>{i.innerHTML=L(k,S[0],C===0?"cur":"",tt)+L(H,S[1],"r"+(C===1?" cur":""),Q),i.firstChild.after(on())};U.reset(x&&x.p);let D=!0,R=null;for(;t.alive&&f===U&&s.hidden&&Math.max(...S)<La;){j();let V,O=!1;for(;;){if(U.turn(C,O),C===0?(r(O?"\u63DB\u62CD\u684C\u5B50":D?"\u6309\u4F4F\u786C\u5E63\u7684\u908A\u908A\uFF0C\u653E\u958B\u5C31\u5F48\u51FA\u53BB":"\u63DB\u6211","tip",O?"\u6309\u4F4F\u5C0D\u65B9\u65C1\u908A\u7684\u684C\u9762":D?"\u6216\u6309\u4F4F\u5C0D\u65B9\u65C1\u908A\u7684\u684C\u9762\uFF0C\u653E\u958B\u5C31\u62CD\u684C\u5B50":"\u5F48\u908A\u908A\uFF0C\u6216\u76F4\u63A5\u62CD\u684C\u5B50"),V=await U.aim(ut[1],ut[3],O,()=>r(""),ht=>r(ht,"tip")),V&&it(0,V)):x?(r(O?"\u5C0D\u65B9\u6E96\u5099\u62CD\u684C\u5B50":"\u5C0D\u65B9\u51FA\u624B","tip"),R=await I(x),V=R&&R.h,V&&t.alive&&(r(""),await U.tell(V))):(O||(r("\u5C0D\u65B9\u51FA\u624B","tip"),await le(550)),V=t.alive&&await U.auto(ut[2],O?0:ut[4],O)),!t.alive)return;if(!V)return x&&x.over?y(x):void 0;if(D=!1,V.p!==void 0)break;let nt=await U.slide(C,V,C&&R);if(!t.alive||(O=!0,nt.up?r(C?"\u88AB\u649E\u5230\u684C\u908A\uFF0C\u7FF9\u8D77\u4F86\u4E86":"\u5C0D\u65B9\u7FF9\u8D77\u4F86\u4E86\uFF0C\u5FEB\u62CD\uFF01",C?"":"good"):nt.knock&&r(C?"\u88AB\u649E\u958B\u4E86":"\u649E\u958B\u4E86"),nt.knock&&await le(750),!t.alive))return}let K=await U.slam(V,C&&R);if(!t.alive)return;let et=K.c[C].flip,Y=K.c[1-C].flip;if(et!==Y){let nt=Y?C:1-C;S[nt]++,j(),Rt(nt?"lose":"win",.7),r(C?Y?"\u88AB\u62CD\u7FFB\u4E86":"\u5C0D\u65B9\u62CD\u7FFB\u81EA\u5DF1\u7684\uFF0C\u5F97\u5206\uFF01":Y?"\u62CD\u7FFB\u4E86\uFF01":"\u62CD\u7FFB\u81EA\u5DF1\u7684\uFF0C\u5C0D\u65B9\u5F97\u5206",nt?"bad":"good"),!nt&&n.burst&&n.burst(),await le(1300),Math.max(...S)<La&&await U.right([K.c[0].flip,K.c[1].flip])}else if(et)r("\u5169\u679A\u90FD\u7FFB\u4E86\uFF0C\u4E0D\u7B97\u5206"),await le(1200),await U.right([!0,!0]);else{let nt=K.c[1-C];r(nt.pin?"\u58D3\u5728\u786C\u5E63\u4E0A\u4E86\uFF0C\u8981\u62CD\u65C1\u908A":nt.F>nt.need-.35?"\u5F48\u8D77\u4F86\u4E86\uFF0C\u5DEE\u4E00\u9EDE\u7FFB\u9762":"\u62CD\u4E86\u4E00\u4E0B\uFF0C\u6C92\u6709\u7FFB"),await le(1e3)}if(!t.alive)return;C=1-C}if(!t.alive)return;x&&x.close();let B=S[0]>S[1];if(j(),r(""),await le(200),!!t.alive){if(t.card(`<div class="bw">${n.mini(B?tt:Q)}</div><h2>${B?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86"}</h2><p>${ue(o(k).name)} <b>${S[0]}\uFF1A${S[1]}</b> ${ue(o(H).name)}</p>${x&&n.duel.tryout?"<small>\u6E2C\u8A66\u7248\u7684\u52DD\u5834\u4E0D\u6703\u8A18\u9032\u6392\u884C\u699C\u3002</small>":n.score("slam",B?1:0)}<button type="button" class="gv">${x?"\u518D\u7D04\u4E00\u5834":"\u518D\u4F86\u4E00\u5834"}</button><button type="button" class="nx2">${x?"\u627E\u5225\u4EBA\u5C0D\u6C7A":"\u63DB\u786C\u5E63\u6216\u5C0D\u624B"}</button>`,!0),B&&n.burst&&(n.burst(),Rt("win")),x){Lt(".gv",s).onclick=()=>b(H),Lt(".nx2",s).onclick=()=>b();return}Lt(".gv",s).onclick=()=>{s.hidden=!0,P()},Lt(".nx2",s).onclick=E}}n.join?(t.card("<h2>\u5C2A\u4ED4\u5E63</h2><p>\u6E96\u5099\u4E2D\u22EF\u22EF</p>"),_(n.join)):E()}function Nx(n,t){let e=xn(n,t),{sc:i,cam:s,gold:r,anim:o,puff:a}=e,l=n.cv,c=as(i,r,Ps);e.fit=(D,R)=>{let B=R<.85,V=B?new X(0,.88,.47):new X(0,.8,.6),O=Math.tan(D.fov*Math.PI/360);V.normalize(),D.position.set(0,0,.1).addScaledVector(V,Math.max((Ps+.35)/(O*R),(Ps+.9)*1.12/O)+(B?.9:1.4)),D.lookAt(0,0,.1)};let f=[e.mk(),e.mk()],u=[{x:0,z:0},{x:0,z:0}],d=[Bn,Bn],p=new zt(new As(Bn*.94,Bn*1.02,72),new en({color:"#ffe9ae",transparent:!0,opacity:.95,depthWrite:!1,side:ze})),g=new zt(new We(.07,24),p.material);for(let D of[p,g])D.rotation.x=-Math.PI/2,D.visible=!1,D.renderOrder=5,i.add(D);p.material.depthTest=!1;let v=!1;e.each=(D,R)=>{v&&(f[0].position.set(-1.35,1+Math.sin(R*1.3)*.09,-1.4),f[1].position.set(1.35,1+Math.sin(R*1.3+2)*.09,-1.4),f.forEach((B,V)=>B.rotation.set(.75,R*.5*(V?-1:1),0)))};let m=new X,h=new fn,b=(D,R,B=1)=>{let V=Tr(R,d[D])*.17*B,O=Math.hypot(R.x,R.z)||1;return m.set(-R.z/O,0,R.x/O),[h.setFromAxisAngle(m,V),xf/2+Math.sin(V)*d[D]]},_=(D,R)=>{let[B,V]=b(D,R);f[D].quaternion.copy(B),f[D].position.set(R.x,V,R.z)},y=Array.from({length:9},()=>{let D=new zt(new We(.055,16),p.material);return D.rotation.x=-Math.PI/2,D.visible=!1,D.renderOrder=5,i.add(D),D}),I=new zt(new As(Bn*1.05,Bn*1.1,72),new en({color:"#ffe9ae",transparent:!0,opacity:.8,depthWrite:!1,side:ze}));I.rotation.x=-Math.PI/2,I.visible=!1,i.add(I);let E=(D,R)=>{if(p.visible=g.visible=!!R,y.forEach(et=>{et.visible=!!R}),!R)return;let B=u[D],V=d[D],O=Dx(R.s);y.forEach((et,Y)=>{let nt=V+.12+O*(Y+1)/10;et.position.set(B.x+R.dx*nt,.03,B.z+R.dz*nt),et.visible=Math.hypot(et.position.x,et.position.z)<Ps});let K=L({x:B.x+R.dx*O,z:B.z+R.dz*O},V);p.position.set(K.x,.03,K.z),p.scale.setScalar(V),g.position.set(B.x-R.dx*V*1.02,xf+.03,B.z-R.dz*V*1.02),g.scale.setScalar(1.8+R.s*1.6)},L=(D,R)=>(Is(D,R),D),P=new en({color:"#ffcf6a",transparent:!0,opacity:.75,depthWrite:!1,depthTest:!1}),x=new zt(new As(1.1,1.2,64),new en({color:"#fff2cf",transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1})),S=new zt(new We(1.1,64),P),C=[0,1].map(()=>new zt(new As(.93,1,72),new en({color:"#ffe9ae",transparent:!0,opacity:0,depthWrite:!1,side:ze})));for(let D of[x,S,...C])D.rotation.x=-Math.PI/2,D.visible=!1,D.renderOrder=6,i.add(D);let U=(D,R)=>{x.visible=S.visible=!!D,D&&(x.position.set(D.x,.05,D.z),S.position.set(D.x,.04,D.z),S.scale.setScalar(Math.max(.04,R)),P.color.set(R>=.88?"#ff7a4a":"#ffcf6a"))},k=(D,R)=>{let B=D/R%1;return B<.5?B*2:2-B*2},H=new gi,tt=new Fn(Lx,0),Q=new St,ut=new X,it=null,j=D=>{let R=l.getBoundingClientRect();return Q.set((D.clientX-R.left)/R.width*2-1,-((D.clientY-R.top)/R.height*2-1)),H.setFromCamera(Q,s),H.ray.intersectPlane(tt,ut)?{x:ut.x,z:ut.z}:null};return{async coins(D,R){await Promise.all([e.load(D),e.load(R),e.load("b")]),f[0].wear(D),f[1].wear(R),d[0]=Ve(D),d[1]=Ve(R),p.scale.setScalar(1)},idle(D){v=D,D&&(e.job=null,E(0,null),I.visible=!1)},reset(D){v=!1,e.job=null,U(null),D?(u[0]={...D[0]},u[1]={...D[1]}):(u[0]={x:(Math.random()-.5)*1.4,z:2},u[1]={x:(Math.random()-.5)*2,z:-1.4-Math.random()*.6}),_(0,u[0]),_(1,u[1])},turn(D,R){I.visible=!R,I.scale.setScalar(d[D]),I.position.set(u[D].x,.02,u[D].z)},aim(D,R,B,V,O){return new Promise(K=>{let et=null,Y=null,nt=0,ht="",xt=null,yt=Math.random()*6,J=A=>{if(Y!==null||A.button)return;let G=j(A);if(!G)return;A.preventDefault();let Z=Math.hypot(G.x-u[0].x,G.z-u[0].z),$=Z<d[0]*1.15;if($&&B)return O("\u9019\u8F2A\u5F48\u904E\u4E86\uFF0C\u63DB\u62CD\u684C\u5B50");if($&&Z<d[0]*.35)return O("\u8981\u6309\u786C\u5E63\u7684\u908A\u908A");if(!(!$&&Math.hypot(G.x,G.z)>=Ps)){Y=A.pointerId;try{l.setPointerCapture(Y)}catch{}et=G,nt=0,xt=null,ht=$?"flick":"slap",V()}},at=A=>{if(A.pointerId!==Y)return;let G=j(A);G&&ht==="flick"&&(et=G)},z=()=>{l.onpointerdown=l.onpointermove=l.onpointerup=l.onpointercancel=null,e.job=null,U(null),E(0,null),it=null};it=()=>{z(),K(null)};let M=A=>{if(A.pointerId!==Y)return;Y=null;let G=ht;if(ht="",A.type==="pointercancel"||nt<=.15||G==="flick"&&!xt){U(null),E(0,null),A.type!=="pointercancel"&&O("\u6309\u4E45\u4E00\u9EDE\uFF0C\u529B\u9053\u5920\u4E86\u518D\u653E\u958B");return}z(),K(G==="flick"?xt:{x:et.x,z:et.z,p:k(nt,R)})};l.onpointerdown=J,l.onpointermove=at,l.onpointerup=l.onpointercancel=M,e.job=(A,G)=>{if(I.material.opacity=.5+.35*Math.sin(G*5),!ht)return;nt+=A;let Z=k(nt,R);if(ht==="slap")return U(et,Z);let $=u[0].x-et.x,W=u[0].z-et.z;if(Math.hypot($,W)>d[0]*.3||!xt){let T=Math.atan2($,W)+Math.sin(G*2.7+yt)*D*.07;xt={dx:Math.sin(T),dz:Math.cos(T)}}xt.s=Z,E(0,xt)}})},async auto(D,R,B){let V=u[1],O=u[0],K=Math.hypot(V.x-O.x,V.z-O.z),et=null;if(!B){let J=K<d[0]+d[1]+.35;if(Math.random()<R&&Tr(O,d[0])<1){let at=Math.atan2(O.x-V.x,O.z-V.z)+os()*D*.09;et={dx:Math.sin(at),dz:Math.cos(at),s:.75+Math.random()*.25}}else if(J&&Math.random()<.6){let at=0;for(let z=0;z<12;z++){let M=z*Math.PI/6,A={dx:Math.sin(M),dz:Math.cos(M),s:.35+Math.random()*.4},G=ch(1,A,O,V,d[0],d[1]).p,Z=Math.hypot(G[0].x-G[1].x,G[0].z-G[1].z)-Tr(G[1],d[1])*1.5;Z>at&&(at=Z,et=A)}}}if(et)return await o(900,J=>E(1,{...et,s:Math.max(.05,et.s*Math.min(1,J*1.15))})),E(1,null),et;let Y=d[0]+.12+Math.abs(os())*D*.25,nt=Math.atan2(O.x-V.x,O.z-V.z)+os()*.5,ht=null,xt=9;for(let J=0;J<12;J++){let at=nt+(J%2?1:-1)*Math.ceil(J/2)*Math.PI/6,z={x:O.x+Math.sin(at)*Y,z:O.z+Math.cos(at)*Y};if(Math.hypot(z.x,z.z)>Ps-.1)continue;let M=Math.max(0,1-Math.max(0,Math.hypot(z.x-V.x,z.z-V.z)-d[1])/3)+J*.03;M<xt&&(xt=M,ht=z)}ht||(ht={x:O.x*.5,z:O.z*.5});let yt=Math.max(.35,1-Math.abs(os())*D*.11);return await o(1300,J=>U(ht,J<.6?k(J/.6,1)*.9:(J-.6)/.4*yt)),U(null),{...ht,p:yt}},calc(D){if(D.p===void 0)return{p:ch(0,D,u[0],u[1],d[0],d[1]).p,f:null};let R=vf(D,u[0],u[1],d[0],d[1]);return{p:R.c.map(B=>({x:B.x,z:B.z})),f:R.c.map(B=>B.flip)}},async tell(D){D.p===void 0?(await o(700,R=>E(1,{...D,s:Math.max(.05,D.s*Math.min(1,R*1.15))})),E(1,null)):(await o(800,R=>U(D,R*D.p)),U(null))},async slide(D,R,B){E(D,null),I.visible=!1;let V=Tr(u[1-D],d[1-D]),O=ch(D,R,u[0],u[1],d[0],d[1]),K=O.f.length-1,et=O.hits.slice();return Rt("clink",.3+R.s*.3),we(10),await o(Math.max(K/60,.2)*1e3,(Y,nt)=>{let ht=Math.min(K,nt*60),xt=Math.floor(ht),yt=ht-xt,J=O.f[xt],at=O.f[Math.min(K,xt+1)];for(let z=0;z<2;z++)_(z,{x:J[z*2]+(at[z*2]-J[z*2])*yt,z:J[z*2+1]+(at[z*2+1]-J[z*2+1])*yt});for(;et.length&&et[0][0]<=nt;){let z=et.shift()[1];Rt("clink",Math.min(.8,.15+z*.08)),z>3&&(e.shake(.05+z*.012),we(20))}}),B&&(O.p=B.p),u[0]=O.p[0],u[1]=O.p[1],_(0,u[0]),_(1,u[1]),{knock:O.knock,up:V<1&&Tr(u[1-D],d[1-D])>=1}},async slam(D,R){I.visible=!1,E(0,null);let B=vf(D,u[0],u[1],d[0],d[1]);R&&B.c.forEach((nt,ht)=>{nt.x=R.p[ht].x,nt.z=R.p[ht].z,nt.flip=R.f[ht]});let V=B.f.length-1,O=[{...u[0]},{...u[1]}];e.shake(.12+D.p*.34),a(D.x,D.z,0,1),Rt("slam",.6+D.p*.5),Rt("thud",.4+D.p*.5),we(D.p>.8?[50,20,30]:30),C.forEach(nt=>{nt.visible=!0,nt.position.set(D.x,.03,D.z)});let K=.3+Math.max(B.c[0].F,B.c[1].F)*.5,et=Math.max(V/60,K+.25),Y=[0,0];return await o(et*1e3,(nt,ht)=>{let xt=Math.min(V,ht*60),yt=Math.floor(xt),J=xt-yt,at=B.f[yt],z=B.f[Math.min(V,yt+1)];c.position.y=-.16*D.p*Math.exp(-9*ht)*Math.cos(ht*34),C.forEach((M,A)=>{let G=Math.max(0,Math.min(1,(ht-A*.09)/.45));M.scale.setScalar(.2+G*3.2),M.material.opacity=(1-G)*.8*D.p}),B.c.forEach((M,A)=>{let G=A*2,Z=.3+M.F*.5,$=Math.min(1,ht/Z),W=M.F*2.1*4*$*(1-$),T=ht>Z?Math.exp(-9*(ht-Z)):0,w=M.flip?Math.PI*$+($<1?0:.12*T*Math.sin((ht-Z)*40)):Math.sin($*Math.PI*2)*M.F*.55*(1-$)+.08*M.F*T*Math.sin((ht-Z)*42),F=at[G]+(z[G]-at[G])*J,q=at[G+1]+(z[G+1]-at[G+1])*J,[st,lt]=b(A,{x:F,z:q});f[A].position.set(F,lt+W+Math.abs(Math.sin(w))*(ht>Z?.5:0),q),f[A].quaternion.copy(st),m.set(M.nz,0,-M.nx),f[A].quaternion.multiply(h.setFromAxisAngle(m,w)),$===1&&!Y[A]&&M.F>.12&&(Y[A]=1,Rt("clink",.3+M.F*.5))})}),c.position.y=0,C.forEach(nt=>{nt.visible=!1}),B.c.forEach((nt,ht)=>{u[ht]={x:nt.x,z:nt.z},_(ht,u[ht]),nt.flip&&(m.set(nt.nz,0,-nt.nx),f[ht].quaternion.multiply(h.setFromAxisAngle(m,Math.PI)))}),B},async right(D){I.visible=!1;let R=f.map(V=>V.quaternion.clone()),B=u.map((V,O)=>{let[K,et]=b(O,V);return[K.clone(),et]});await o(480,V=>{let O=V*V*(3-2*V);f.forEach((K,et)=>{D[et]&&(K.position.set(u[et].x,B[et][1]+Math.sin(V*Math.PI)*1.1,u[et].z),K.quaternion.slerpQuaternions(R[et],B[et][0],O))})}),_(0,u[0]),_(1,u[1]),Rt("clink",.3)},cancel(){it&&it()},at:(D,R)=>{let B=new X(D,.03,R).project(s),V=l.getBoundingClientRect();return[V.left+(B.x+1)/2*V.width,V.top+(1-B.y)/2*V.height]},P:u,get up(){return f.map(D=>D.position.y>-1&&new X(0,1,0).applyQuaternion(D.quaternion).y)}}}var uo=1,xi=.26,bf="mg-stack-best";function hh(n){let t=0,e=0,i=0,s=-1,r=0;for(let o=n.length-1;o>0;o--){t+=n[o].x,e+=n[o].z,i++;let a=Math.hypot(t/i-n[o-1].x,e/i-n[o-1].z)/uo;r=Math.max(r,a/(n[o-1].r||1)),a>.98*(n[o-1].r||1)&&(s=o)}return{at:s,risk:r}}function wf(n){let t=an("\u786C\u5E63\u758A\u758A\u6A02");if(!t)return;let{hud:e,say:i}=t,s=null,r=[],o=[],a=0,l=0,c=0,f=0,u=null,d=null,p=null,g=1,v=new X,m=new X,h=new fn,b=()=>r.length*xi,_=()=>+He(bf)||0,y=()=>{e.innerHTML=`<div class="cnt"><b>${r.length}</b><small>\u6700\u9AD8 ${Math.max(_(),r.length)}</small></div>`,e.append(on())},I=()=>{s=xn(t,n,{R:uo,T:xi,floor:-.52,cone:.42}),as(s.sc,s.gold,2.5),s.fit=(P,x)=>{g=x<1?3.05/(Math.tan(P.fov*Math.PI/360)*x):9.6},s.each=P=>{let x=b(),S=p?x*.46:Math.max(.5,x-.9),C=p?Math.max(g,x*1.9+4):g;a+=(S-a)*(1-Math.exp(-4*P)),l+=(C-l)*(1-Math.exp(-3*P)),s.cam.position.set(0,a+l*.42,l*.92),s.cam.lookAt(0,a,0),s.spot.position.y=19+x,s.spot.target.position.y=x,f+=P,c*=Math.exp(-2.4*P),r.forEach((U,k)=>{if(U.g.off)return;let H=r.length>1?k/(r.length-1):0;U.g.position.set(U.x+Math.sin(f*7)*c*H*H,xi/2+k*xi,U.z)});for(let U of o){if(U.t-=P,U.t>0||U.done)continue;let k=U.g.position;U.v.y-=17*P,k.addScaledVector(U.v,P),m.set(0,1,0).applyQuaternion(U.g.quaternion);let H=Math.sqrt(Math.max(0,1-m.y*m.y));U.lay===void 0?U.g.rotateOnWorldAxis(U.ax,U.w*P):(h.setFromUnitVectors(m,v.set(0,m.y<0?-1:1,0)),h.multiply(U.g.quaternion),U.g.quaternion.slerp(h,1-Math.exp(-7*P)));let tt=it=>o.filter(j=>j!==U&&j.lay===it&&Math.hypot(j.g.position.x-k.x,j.g.position.z-k.z)<1.25*uo).length+(r.some((j,D)=>D===it&&Math.hypot(j.x-k.x,j.z-k.z)<1.5*uo)?1:0),Q=U.lay;if(Q===void 0)for(Q=0;Q<30&&tt(Q);)Q++;let ut=(Math.hypot(k.x,k.z)<2.6?0:-.52)+xi/2+Q*xi+H*uo*.8;k.y<ut&&(k.y=ut,U.lay===void 0&&(U.lay=Q,Rt("clink",.35)),U.v.y<-2?(U.v.y*=-.28,U.v.x*=.55,U.v.z*=.55):(U.v.multiplyScalar(.7),H<.02&&U.v.length()<.3&&(U.done=!0)))}d&&d(P)}},E=(P,x,S,C,U)=>{P.off=!0;let k=Math.atan2(S,x)+(Math.random()-.5)*1.5,H=1;x=Math.cos(k),S=Math.sin(k),o.push({g:P,t:C,v:new X(x/H*U,.6,S/H*U),ax:new X(S/H,0,-x/H),w:U*1.5})};async function L(P){for(let Q of r)s.sc.remove(Q.g);for(let Q of o)s.sc.remove(Q.g);u&&s.sc.remove(u),r=[],o=[],p=null,u=null,c=0,i("");let x=[P,...Ke(n.hosts.map(Q=>Q.no).filter(Q=>Q!==P))];if(ln(n,P)==="jett"){if(await s.load("jett"),!t.alive)return;x=x.flatMap((Q,ut)=>ut%5?[Q]:["jett",Q])}let S=Q=>Q==="jett"?"\u5168\u54E1\u5230\u9F4A":n.hosts.find(ut=>ut.no===Q).name,C=_(),U=s.mk(x[0]);U.position.y=xi/2,r.push({g:U,x:0,z:0,no:x[0],r:Ve(x[0])}),y(),i("\u9EDE\u4E00\u4E0B\u756B\u9762\uFF0C\u628A\u786C\u5E63\u653E\u4E0B","tip","\u758A\u5F97\u8D8A\u6B63\uFF0C\u8D8A\u4E0D\u5BB9\u6613\u5012");let k=0;for(let Q=1;Q<x.length;Q++){for(let M of x.slice(Q,Q+4))s.load(M).catch(()=>{});if(await s.load(x[Q]).catch(()=>{}),!t.alive)return;let ut=u=s.mk(x[Q]),it=r[r.length-1],j=Q%2?1:-1,D=.86,R=.5*j,B=Math.min(4.7,2.05+Q*.095),V=b()+xi/2+.75,O=-Math.PI/2*j,K=0,et=await new Promise(M=>{let A=G=>{if(G.type==="keydown"){if(G.key!==" "&&G.key!=="Enter"||G.repeat||G.target.closest("button"))return;G.preventDefault()}else if(G.button)return;t.cv.onpointerdown=null,t.D.onkeydown=null,d=null,M(K)};t.gone.push(()=>M(null)),t.cv.onpointerdown=A,t.D.onkeydown=A,d=G=>{O+=B*G,K=Math.sin(O)*2.35,ut.position.set(it.x+K*D,V,it.z+K*R)},d(0)});if(et===null||!t.alive)return;let Y=Math.abs(et)<.085,nt=Y?it.x:it.x+et*D,ht=Y?it.z:it.z+et*R,xt=Y?0:Math.abs(et),yt=b()+xi/2;if(xt>=it.r+Ve(x[Q])){E(ut,nt-it.x,ht-it.z,0,.6),u=null,o[o.length-1].v.y=0,o[o.length-1].g=ut,p="\u6389\u4E0B\u53BB\u4E86";break}let J=ut.position.y,at=0;if(await new Promise(M=>{t.gone.push(M),d=A=>{at=Math.min(1,at+A/.13),ut.position.set(nt,J+(yt-J)*at*at,ht),at===1&&(d=null,M())}}),!t.alive)return;r.push({g:ut,x:nt,z:ht,no:x[Q],r:Ve(x[Q])}),u=null;let z=hh(r);if(Rt("clink",.75),s.puff(nt,ht,yt-xi/2,Y?1:.5),we(Y?[12,30,12]:14),k=Y?k+1:0,Y&&Rt("up",1,k*2),z.at>0){let M=r.length,A=r.slice(z.at-1).slice(1),G=A.reduce((T,w)=>[T[0]+w.x/A.length,T[1]+w.z/A.length],[0,0]),Z=r[z.at-1];if(i("\u8981\u5012\u4E86\u22EF\u22EF"),await le(be?100:380),!t.alive)return;let $=G[0]-Z.x,W=G[1]-Z.z;r.length=z.at,p=M-1,A.forEach((T,w)=>{E(T.g,$,W,(A.length-1-w)*.03,1.6+Math.random()*1.4+w*.4)}),Rt("slam"),s.shake(.25);break}c=be?0:Math.max(0,z.risk-.35)*.5,y(),i(ue(S(x[Q])),Y?"good mid":"tip",Y?k>1?`\u6B63\u4E2D\u9593 \u9023\u7E8C ${k} \u6B21`:"\u6B63\u4E2D\u9593":z.risk>.8?"\u6416\u6416\u6B32\u589C\uFF0C\u4E0B\u4E00\u679A\u8981\u5F80\u56DE\u653E":"")}let H=typeof p=="number"?p:r.length,tt=H>=x.length&&p===null;p===null&&(p=H),tt?(Rt("win"),n.burst()):(typeof p=="string"&&i(p),await le(1500)),t.alive&&(H>C&&He(bf,H),i(""),tt&&await le(2200),t.alive&&(t.card(`<div class="bw">${n.mini(x[Math.max(0,H-1)])}</div><h2>${tt?"\u5168\u90E8\u758A\u5B8C\u4E86\uFF01":`\u758A\u4E86 ${H} \u679A`}</h2><p>${H>C&&C?`\u6253\u7834\u81EA\u5DF1\u7684\u7D00\u9304\uFF0C\u4E4B\u524D\u662F ${C} \u679A`:H>C?"\u7B2C\u4E00\u7B46\u7D00\u9304":`\u81EA\u5DF1\u7684\u6700\u9AD8\u7D00\u9304\u662F ${C} \u679A`}</p>${n.score("stack",H)}<button type="button" class="gv">\u518D\u758A\u4E00\u6B21</button>`,!0),H>C&&!tt&&H>4&&(Rt("win",.7),n.burst()),Lt(".gv",t.set).onclick=()=>{t.card(""),L(P)}))}wn(t,n,{title:"\u786C\u5E63\u758A\u758A\u6A02",perk:"\u6BCF\u758A 5 \u679A\u51FA\u73FE\u4E00\u6B21\uFF0C\u5E95\u76E4\u66F4\u7A69",text:"\u786C\u5E63\u6703\u5DE6\u53F3\u64FA\u52D5\uFF0C\u9EDE\u4E00\u4E0B\u5C31\u653E\u4E0B\u3002\u91CD\u5FC3\u6B6A\u6389\u6574\u758A\u6703\u5012\uFF0C\u770B\u80FD\u4E0D\u80FD\u628A\u5168\u90E8\u4E3B\u6301\u4EBA\u90FD\u758A\u4E0A\u53BB\u3002",async go(P){return s||I(),await Promise.all([s.load(P),s.load("b")]),()=>L(P)}})}var ls=[["1","\u8FCE\u8CD3\u5091\u7279","\u6B61\u8FCE\u5149\u81E8\uFF0C\u8ACB\u6309\u9234"],["2","\u5C0E\u89BD\u5091\u7279","\u5730\u5716\u62FF\u597D\uFF0C\u5225\u8D70\u6563\u4E86"],["3","\u665A\u5B89\u5091\u7279","\u62B1\u8457\u6708\u4EAE\u624D\u7761\u5F97\u8457"],["4","\u6176\u795D\u5091\u7279","\u4ECA\u5929\u4E5F\u6709\u597D\u6D88\u606F"],["5","\u4E3B\u6301\u5091\u7279","\u5404\u4F4D\u73A9\u5BB6\uFF0C\u8ACB\u5C31\u5EA7"],["6","\u552E\u7968\u5091\u7279","\u5165\u5834\u8ACB\u5148\u6495\u7968"],["7","\u9A0E\u58EB\u5091\u7279","\u96B1\u85CF\u7248\uFF0C\u5F88\u96E3\u9047\u5230"]],fo=n=>(ls.find(t=>t[0]===n)||[])[1],Fx={1:{u:[.14,0,-.18,.1,0,-.07],h:[.06,-.1,-.14],f:[[-.16,.32,-.08],[.48,.32,.02,0,.5]]},2:{u:[0,.1,0,.05,0,.1],h:[-.05,.1,.05],f:[[-.26,.32,.02],[.46,.62,.42,-.6,.2]]},3:{u:[.06,.3,.1,-.12,0,.42],h:[.12,.1,.24],f:[[-.12,.98,.72,-1.15,-.1],[.42,.84,.72,-1.15,.2]]},4:{u:[0,.36,0,.02,0,0],h:[-.02,0,.1],f:[[-.62,.56,.1,-.3,-.75],[.62,.56,.1,-.3,.75]]},5:{u:[.1,0,0,0,0,-.24],h:[0,-.15,.14],f:[[-.16,.32,-.02],[.4,.34,.36,0,.5]]},6:{u:[0,.12,-.14,.26,0,0],h:[-.2,0,.16],f:[[-.31,.32,-.1],[.31,.32,-.1]]},7:{u:[0,-.24,-.12,.2,0,0],h:[.16,0,0],f:[[-.42,.3,-.42,.9,0],[.38,.34,.4]]},w:{u:[0,0,0,0,0,0],h:[0,0,0],f:[[-.3,.2,.04],[.3,.2,.04]]}},Sf=(n,t,e,i,s)=>{let r=new Qt;r.position.set(e,i,s);for(let o of n.children.slice(t))o.position.sub(r.position),r.add(o);return n.add(r),r},Tf=null,Ox=()=>Tf=Tf||(()=>{let n=(t,e={})=>new Be({color:t,roughness:.42,metalness:0,clearcoat:.55,clearcoatRoughness:.25,envMapIntensity:.8,...e});return{fur:n("#f1dfb9"),pale:n("#fff6e2"),tan:n("#d9ab62"),dark:n("#10352a"),ink:n("#0b1f19",{roughness:.2}),white:n("#ffffff"),gold:n("#e9bd5c",{metalness:.72,roughness:.3,clearcoat:.3,envMapIntensity:1.1,emissive:"#6b4710",emissiveIntensity:.55}),steel:n("#c9d2cf",{metalness:1,roughness:.28,clearcoat:0,envMapIntensity:1.1}),red:n("#a8432f"),green:n("#2f7a60")}})();function si(n,t=!0){let e=Ox(),i=new Qt,s=new Qt,r=Fx[n],o=i,a=(h,b,_)=>new X(h,b,_),l=(h,b,_=0,y=0,I=0,E=1,L=1,P=1,x=o)=>{let S=new zt(h,b);return S.position.set(_,y,I),S.scale.set(E,L,P),S.castShadow=h!==f,S.receiveShadow=h!==f,x.add(S),S},c=new Ze(1,28,20),f=new Ze(1,14,10),u=(h,b,_,y,I,E=I,L=I,P=o)=>l(I>.12?c:f,h,b,_,y,I,E,L,P),d=n==="7";t&&(l(new Yt(.84,.88,.14,48),e.gold,0,.07),l(new Yt(.78,.78,.02,48),e.dark,0,.15));let p=[];r.f.forEach(([h,b,_,y=0,I=0],E)=>{let L=i.children.length,P=new Qt,x=d?e.steel:e.fur;P.position.set(h,b,_),P.rotation.set(y,I,0),i.add(P),u(x,0,0,0,.27,.2,.36,P);for(let k of[-1.5,-.5,.5,1.5])u(x,k*.095,-.05,.32,.075,.075,.075,P);let S=a(r.u[0]+(E?.25:-.25),r.u[1]+.62,r.u[2]),C=a(h,b,_-.08*Math.cos(y)),U=C.clone().sub(S);if(U.length()>.36){let k=l(new to(.2,U.length(),8,18),x);k.position.copy(S).addScaledVector(U,.5),k.quaternion.setFromUnitVectors(a(0,1,0),U.normalize())}n==="w"&&p.push(Sf(i,L,E?.28:-.28,.66,0))}),s.position.set(r.u[0],r.u[1]+.5,r.u[2]),s.rotation.set(...r.u.slice(3)),i.add(s);let g=new Qt;if(g.position.y=-.5,s.add(g),o=g,u(d?e.steel:e.dark,0,.93,0,.64,.68,.54),!d){let h=new In;h.moveTo(-.24,.2),h.lineTo(.24,.2),h.lineTo(0,-.22),h.closePath();let b=l(new Ln(h,{depth:.03,bevelEnabled:!1}),e.pale,0,1.22,.42);b.rotation.x=-.42;for(let _ of[.96,.76])u(e.gold,0,_,.545,.045);for(let _ of[-1,1]){let y=l(new es(.13,.24,20),e.gold,_*.15,1.36,.5,1,1,.6);y.rotation.z=_*Math.PI/2}u(e.gold,0,1.36,.53,.075)}let v=new Qt;v.position.y=1.98,v.rotation.set(...r.h),o.add(v),u(e.fur,0,0,0,.76,.68,.67,v),u(e.pale,0,-.19,.55,.31,.23,.21,v),u(e.ink,0,-.09,.75,.105,.075,.06,v);{let h=new Me(.075,.016,8,18,Math.PI);for(let b of[-1,1]){let _=l(h,e.ink,b*.075,-.2,.755,1,1,1,v);_.rotation.z=Math.PI}}for(let h of[-1,1])n==="3"?l(new Me(.085,.018,8,18,Math.PI),e.ink,h*.27,.08,.65,1,1,1,v).rotation.set(.1,h*.35,Math.PI):(u(e.ink,h*.27,.07,.615,.08,.1,.05,v),u(e.white,h*.27-.02,.11,.66,.026,.026,.02,v)),u(e.fur,h*.62,.42,-.04,.22,.22,.15,v),u(e.tan,h*.62,.42,.07,.13,.13,.07,v);{let h=l(new Me(.18,.028,12,36),e.gold,.27,.07,.655,1,1,1,v);h.rotation.y=.22,v.updateMatrix();let b=a(.2,1.38,.55).applyMatrix4(v.matrix.clone().invert()),_=(y,I,E=1.045)=>a(y*E,I*E,.67*E*Math.sqrt(Math.max(0,1-(y/.76)**2-(I/.68)**2)));l(new ns(new Ui([a(.44,.02,.62),_(.535,-.08,1.06),_(.575,-.24,1.06),_(.52,-.4,1.07),_(.4,-.52,1.1),b]),60,.0135,8),e.gold,0,0,0,1,1,1,v)}if(d){l(new Ze(.79,36,18,0,Math.PI*2,0,Math.PI*.46),e.steel,0,.09,-.03,1,1,.95,v);let h=l(new Me(.765,.05,12,48),e.gold,0,.2,-.03,1,.95,1,v);h.rotation.x=Math.PI/2;for(let b=0;b<9;b++){let _=.52+b*.115;u(e.gold,0,.09+Math.sin(_)*.8,-.03+Math.cos(_)*.76,.05,.05,.05,v)}for(let b=0;b<6;b++)u(e.red,0,.93+Math.sin(b*.55)*.18,.1-b*.13,.13-.008*b,.15,.13,v)}else{let h=new Qt;h.position.set(0,.5,-.02),h.rotation.z=-.06,v.add(h),l(new Ze(.52,36,18,0,Math.PI*2,0,Math.PI/2),e.dark,0,.05,0,1,.92,1,h),l(new Yt(.74,.76,.055,48),e.dark,0,.05,0,1,1,.95,h);let b=l(new Me(.755,.026,10,48),e.gold,0,.05,0,1,.95,1,h);b.rotation.x=Math.PI/2;let _=l(new Me(.525,.035,10,48),e.gold,0,.12,0,1,1,1,h);_.rotation.x=Math.PI/2;let y=new Qt;y.position.set(0,.3,.485),y.rotation.x=-.33,h.add(y);let I=l(new Me(.075,.014,8,18,Math.PI),e.gold,0,.03,0,1,1,1,y);for(let[E,L,P,x]of[[-.075,-.03,.026,.13],[.075,-.03,.026,.13],[0,0,.022,.2],[0,-.09,.17,.026],[0,.02,.15,.02]])l(new te(P,x,.024),e.gold,E,L,0,1,1,1,y)}let m=(h,b,_,y)=>{let I=a(h*.52,1.2,.06),E=a(b,_,y),L=E.clone().sub(I),P=l(new to(.14,L.length(),8,18),d?e.steel:e.fur);P.position.copy(I).addScaledVector(L,.5),P.quaternion.setFromUnitVectors(a(0,1,0),L.clone().normalize()),u(e.pale,b-L.x*.16,_-L.y*.16,y-L.z*.16,.165),u(e.fur,b,_,y,.18);let x=L.clone().normalize(),S=a(1,0,0).addScaledVector(x,-x.x).normalize();S.lengthSq()<.5&&S.set(0,1,0);for(let C of[-1.5,-.5,.5,1.5]){let U=E.clone().addScaledVector(x,.13).addScaledVector(S,C*.085);u(e.fur,U.x,U.y,U.z,.068)}};if(n==="w"){let h=[-1,1].map(b=>{let _=g.children.length;return m(b,b*.76,.76,.26),Sf(g,_,b*.52,1.2,.06)});i.parts={legs:p,arms:h,up:s,head:v}}if(n==="1"){m(-1,-.66,1.44,.6),m(1,1.02,1.5,.28),o=i;let h=-.4,b=.46;l(new Yt(.3,.34,.42,36),e.dark,h,.36,b);for(let I of[.17,.57]){let E=l(new Me(I<.3?.34:.3,.025,10,40),e.gold,h,I,b);E.rotation.x=Math.PI/2}l(new Yt(.27,.29,.05,36),e.ink,h,.6,b);let _=[[.25,0],[.25,.05],[.235,.11],[.2,.18],[.14,.235],[.06,.262],[0,.265]].map(I=>new St(...I));l(new Cn(_,40),e.gold,h,.64,b);let y=l(new Me(.25,.02,10,40),e.gold,h,.655,b);y.rotation.x=Math.PI/2,l(new Yt(.022,.022,.12,12),e.ink,h,.94,b),u(e.gold,h,1,b,.06,.04);for(let I of[-1,1])for(let E of[0,1]){let L=l(new Me(.4+E*.12,.017,8,16,.6),e.gold,h,.8,b);L.rotation.z=I<0?Math.PI-.3:-.3}}if(n==="2"){m(-1,-.66,1.08,.6),m(1,.92,1.98,.2);{let I=new Qt;I.position.set(.95,2,.26),I.rotation.z=-.12,o.add(I),l(new Yt(.026,.026,1.5,14),e.gold,0,.35,0,1,1,1,I),u(e.gold,0,1.13,0,.06,.06,.06,I);let E=new In;E.moveTo(0,.24),E.lineTo(.62,0),E.lineTo(0,-.24),E.closePath();let L=l(new Ln(E,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),e.green,.02,.83,-.015,1,1,1,I);L.rotation.y=-.2}let h=new Qt;h.position.set(-.72,.32,.18),h.rotation.set(0,-.12,.1),h.scale.setScalar(.82),o.add(h);let b=document.createElement("canvas");b.width=384,b.height=220;let _=b.getContext("2d");_.fillStyle="#fbf0d2",_.fillRect(0,0,384,220),_.strokeStyle="#2f7a60",_.lineWidth=7,_.setLineDash([15,12]),_.beginPath(),_.moveTo(45,165),_.bezierCurveTo(130,60,210,220,330,70),_.stroke(),_.setLineDash([]),_.fillStyle="#10352a",_.beginPath(),_.arc(45,165,13,0,7),_.fill(),_.fillStyle="#a8432f",_.beginPath(),_.arc(330,55,19,0,7),_.fill(),_.beginPath(),_.moveTo(313,64),_.lineTo(347,64),_.lineTo(330,98),_.fill();let y=new Je(b);y.colorSpace=ge,y.anisotropy=4;for(let I=0;I<3;I++){let E=new Qe(.4,.62),L=E.attributes.uv;for(let x=0;x<4;x++)L.setX(x,(L.getX(x)+I)/3);let P=l(E,new Be({map:y,roughness:.7,side:ze}),(I-1)*.38,.93,.88,1,1,1,h);P.rotation.y=(I%2?-1:1)*.32*1,P.rotation.x=-.18}}if(n==="3"){m(-1,-.3,.98,.66),m(1,.3,.92,.66),o=i;let h=new In,b=1.18,_=[.36,.4],y=.93,I=Math.hypot(..._),E=Math.atan2(_[1],_[0]),L=(b*b-y*y+I*I)/(2*I),P=Math.sqrt(b*b-L*L),x=Math.atan2(P,L),S=Math.atan2(P,L-I);h.absarc(0,0,b,E+x,E-x+Math.PI*2,!1),h.absarc(_[0],_[1],y,E-S,E+S,!0);let C=l(new Ln(h,{depth:.34,bevelEnabled:!0,bevelSize:.07,bevelThickness:.08,bevelSegments:5,curveSegments:40}),e.gold,-.12,1.36,-.2),U=new In;for(let H=0;H<10;H++){let tt=H%2?.075:.17,Q=H*Math.PI/5+Math.PI/2;U[H?"lineTo":"moveTo"](Math.cos(Q)*tt,Math.sin(Q)*tt)}let k=new Ln(U,{depth:.04,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2});l(k,e.gold,-.55,2.72,0),l(new Yt(.009,.009,.42,8),e.gold,-.55,2.42,.02)}if(n==="4"){m(-1,-1.02,1.86,.2),m(1,.98,1.8,.28);let h=new Qt;h.position.set(1.08,1.98,.32),h.rotation.z=-.5,h.rotation.x=.25,o.add(h),l(new Yt(.23,.06,.62,28),e.pale,0,.12,0,1,1,1,h);for(let[_,y]of[[-.05,.128],[.13,.175],[.31,.218]]){let I=l(new Me(y,.026,8,30),e.green,0,_,0,1,1,1,h);I.rotation.x=Math.PI/2}let b=[e.gold,e.red,e.green,e.pale];for(let _=0;_<13;_++){let y=_*2.4,I=.08+_%4*.09,E=l(_%3?new te(.075,.075,.02):f,b[_%4],Math.cos(y)*I,.56+_%5*.12,Math.sin(y)*I,..._%3?[1,1,1]:[.04,.04,.04],h);_%3&&E.rotation.set(y,y*1.7,y*.6)}o=i,l(new Yt(.05,.05,.62,16),e.gold,0,.42,-.12);for(let _=0;_<14;_++){let y=_*2.4,I=.2+_%5*.12,E=l(new te(.1,.02,.08),b[_%4],Math.cos(y)*I,.175,Math.sin(y)*I);E.rotation.y=y}}if(n==="5"){m(-1,-.76,1.2,.5),m(1,1.04,1.62,.3),o=i;let h=new Qt;h.position.set(-.5,.16,.5),h.rotation.z=.13,i.add(h),l(new Yt(.26,.29,.06,32),e.ink,0,.03,0,1,1,1,h),l(new Yt(.03,.03,1.5,16),e.gold,0,.78,0,1,1,1,h);let b=new Qt;b.position.set(0,1.56,.02),b.rotation.set(.35,0,-.35),h.add(b),l(new Yt(.08,.055,.3,20),e.ink,0,-.02,0,1,1,1,b),u(e.gold,0,.2,0,.155,.165,.155,b);let _=l(new Me(.14,.025,8,28),e.dark,0,.15,0,1,1,1,b);_.rotation.x=Math.PI/2}if(n==="6"){m(-1,-.52,1.1,.56),m(1,.62,1.34,.72),o=i;{l(new te(1.36,.74,.36),e.dark,0,.52,.42),l(new te(1.52,.075,.5),e.gold,0,.92,.42),l(new te(1.42,.07,.42),e.gold,0,.185,.42);for(let P of[-.43,0,.43])for(let[x,S,C,U]of[[.38,.018,0,.22],[.38,.018,0,-.22],[.018,.46,-.19,0],[.018,.46,.19,0]])l(new te(x,S,.012),e.gold,P+C,.54+U,.605);let E=l(new Yt(.15,.15,.16,30),e.gold,-.12,1.1,.46);E.rotation.x=Math.PI/2;let L=l(new Yt(.05,.05,.18,20),e.ink,-.12,1.1,.46);L.rotation.x=Math.PI/2}let h=new In,b=.44,_=.24;h.moveTo(-b,-_),h.lineTo(b,-_),h.lineTo(b,-.08),h.absarc(b,0,.08,-Math.PI/2,Math.PI/2,!0),h.lineTo(b,_),h.lineTo(-b,_),h.lineTo(-b,.08),h.absarc(-b,0,.08,Math.PI/2,-Math.PI/2,!0),h.closePath();let y=l(new Ln(h,{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),e.gold,.74,1.7,.82);y.rotation.set(-.1,-.15,.42);for(let E=-2;E<3;E++)u(e.dark,.12,E*.085,.055,.02,.02,.012,y);let I=l(new te(.3,.028,.01),e.dark,-.16,.06,.055,1,1,1,y);l(new te(.22,.028,.01),e.dark,-.2,-.05,.055,1,1,1,y)}if(d){m(-1,-.13,1.12,.74),m(1,.13,1.12,.74);for(let y of[-1,1])u(e.steel,y*.56,1.24,.04,.25,.2,.25);o=i;let h=new Qt;h.position.set(0,.88,.9),i.add(h),l(new te(.15,.7,.05),e.steel,0,-.36,0,1,1,1,h),l(new te(.5,.08,.11),e.gold,0,.02,0,1,1,1,h),l(new Yt(.045,.045,.22,16),e.dark,0,.14,0,1,1,1,h),u(e.gold,0,.28,0,.08,.08,.08,h),u(e.steel,.38,.6,.42,.2,.2,.2);let b=new In;b.moveTo(-.3,.36),b.quadraticCurveTo(0,.44,.3,.36),b.quadraticCurveTo(.32,-.16,0,-.42),b.quadraticCurveTo(-.32,-.16,-.3,.36);let _=new Qt;_.position.set(-.74,.62,.38),_.rotation.set(-.12,-.35,.1),_.scale.setScalar(1.05),i.add(_),l(new Ln(b,{depth:.05,bevelEnabled:!0,bevelSize:.035,bevelThickness:.03,bevelSegments:3}),e.gold,0,0,0,1,1,1,_),l(new Ln(b,{depth:.03,bevelEnabled:!1}),e.dark,0,.005,.07,.9,.9,1,_),l(new te(.045,.56,.02),e.gold,0,0,.11,1,1,1,_),l(new te(.4,.045,.02),e.gold,0,.12,.11,1,1,1,_)}return i}function Ef(n,t){let e=ls.find(u=>u[0]===t),i=e&&an(e[1]);if(!i)return;i.card(""),i.hud.innerHTML=`<div class="cnt nm"><b>${e[1]}</b><small>${e[2]}${n.toys[t]>1?`\uFF0C\u6536\u96C6\u5230 ${n.toys[t]} \u96BB`:""}</small></div>`;let s=xn(i,n,{cone:.42});as(s.sc,s.gold,2.2);let r=si(t);r.scale.setScalar(1.05),s.sc.add(r),s.fit=(u,d)=>{let p=Math.tan(u.fov*Math.PI/360);u.position.set(0,3.1,Math.max(2.9/(p*d),2.35/p)),u.lookAt(0,1.35,0)};let o=be?0:.5,a=-.35,l=null,c=0,f=1;i.cv.onpointerdown=u=>{l=u.pointerId,c=u.clientX,o=0;try{i.cv.setPointerCapture(l)}catch{}},i.cv.onpointermove=u=>{if(u.pointerId!==l)return;let d=u.clientX-c;c=u.clientX,a+=d*.011,o=d*.55},i.cv.onpointerup=i.cv.onpointercancel=()=>{l=null},i.D.onkeydown=u=>{u.key==="ArrowLeft"&&(o=-2),u.key==="ArrowRight"&&(o=2)},s.each=u=>{l===null&&(a+=o*u,o+=((be?0:.5)-o)*(1-Math.exp(-1.6*u))),r.rotation.y=a,f>0&&(f-=u*1.6,r.position.y=be?0:Math.max(0,Math.sin(f*Math.PI))*.35)},i.say("\u5DE6\u53F3\u6ED1\u52D5\uFF0C\u8F49\u8457\u770B","tip")}var oi=.47,cs=.13,Xe=2.7,Rn=-3.1,ri=2.75,vi=1.2,zi=.42,uh=20,Af="mg-push-best",Da=5,fh=[["quake","\u5730\u9707","\u6574\u53F0\u4E00\u8D77\u5F80\u524D\u6ED1"],["giant","\u5DE8\u7121\u9738\u786C\u5E63","\u4E0B\u4E00\u679A\u8B8A\u8D85\u5927"],["rush","\u63A8\u677F\u66B4\u885D","\u63A8\u677F\u885D\u5F97\u66F4\u524D\u9762"],["more","\u52A0\u78BC 3 \u679A","\u624B\u4E0A\u591A\u4E86 3 \u679A\u786C\u5E63"],["wall","\u8B77\u6B04\u5347\u8D77","\u5169\u5074\u66AB\u6642\u4E0D\u6703\u6389\u4E0B\u53BB"],["toy","\u516C\u4ED4\u4F86\u4E86","\u53F0\u4E0A\u591A\u4E86\u4E00\u96BB\u5091\u7279\u516C\u4ED4"]],Ua=(n,t=0)=>-1.15+.72*Math.sin(n*1.75)+t*(.5+.5*Math.sin(n*1.75));function dh(){let n=[],t=0,e=0,i=.4,s={C:n,toys:[],rush:0,wall:0,quake:0},r=(a,l,c,f,u=1)=>{let d={k:a,x:l,z:c,up:f,f:u,r:oi*Math.max(Ve(a),u),y:f?zi:0};return n.push(d),d},o=(a,l,c)=>{for(let f=0;f<c;f++){for(let u=0;u<a.length;u++)for(let d=u+1;d<a.length;d++){let p=a[u],g=a[d],v=g.x-p.x,m=g.z-p.z,h=v*v+m*m,b=p.r+g.r;if(h>=b*b)continue;h=Math.sqrt(h),h<1e-4&&(v=.01,m=.01,h=.0141);let _=Math.min(.05,(b-h)/2*.9),y=v/h,I=m/h;p.x-=y*_,p.z-=I*_,g.x+=y*_,g.z+=I*_}for(let u of a)u.z<l+u.r&&(u.z=l+u.r),(u.up||u.z<vi||s.wall>0&&Math.abs(u.x)<Xe+.05)&&(u.x=Math.max(-Xe+u.r,Math.min(Xe-u.r,u.x)))}};return Object.assign(s,{add:r,at:()=>Ua(t,e),step(a){for(let p of n)p.px=p.x,p.pz=p.z;let l=Ua(t,e);if(t+=a,s.wall-=a,s.rush-=a,e+=((s.rush>0?.95:0)-e)*(1-Math.exp(-3*a)),s.quake>0){s.quake-=a;for(let p of s.toys)p.z+=.3*a,p.x+=(Math.random()-.5)*1.5*a;for(let p of n)p.z+=(p.up?.35:.62)*a*(.6+Math.random()*.8),p.x+=(Math.random()-.5)*2.4*a}let c=Ua(t,e),f=n.filter(p=>p.up),u=n.filter(p=>!p.up);for(let p of f)p.z+=c-l;o(f,Rn,5);for(let p of f)p.z>c+.02&&(p.up=!1,p.z=Math.max(p.z,c+p.r*.4),p.v=0,u.push(p));o(u,c,8);let d=[];for(let p=s.toys.length-1;p>=0;p--){let g=s.toys[p],v=0,m=0,h=0,b=0,_=0;for(let E of n)!!E.up===g.up&&Math.hypot(E.x-g.x,E.z-g.z)<E.r+.2&&(v++,m+=E.x-E.px,h+=E.z-E.pz,b+=E.x-g.x,_+=E.z-g.z);if(v&&g.on)g.x+=Math.max(-.05,Math.min(.05,m/v)),g.z+=Math.max(-.05,Math.min(.05,h/v)),g.tx=b/v,g.tz=_/v;else{g.on=!1,g.tx=g.tz=0,g.up&&(g.z+=c-l);for(let E of n)if(!!E.up===g.up){let L=g.x-E.x,P=g.z-E.z,x=Math.hypot(L,P)||.01,S=E.r+i;x<S&&(g.x+=L/x*Math.min(.05,S-x),g.z+=P/x*Math.min(.05,S-x))}}g.z=Math.max(g.z,(g.up?Rn:c)+i),g.up&&g.z>c+.05&&(g.up=!1,g.on=n.some(E=>!E.up&&Math.hypot(E.x-g.x,E.z-g.z)<E.r+.2)),(g.up||g.z<vi||s.wall>0)&&(g.x=Math.max(-Xe+i,Math.min(Xe-i,g.x)));let y=g.z>ri+.08,I=Math.abs(g.x)>Xe+.08;(y||I)&&(g.win=y,g.toy=!0,s.toys.splice(p,1),d.push(g))}for(let p=n.length-1;p>=0;p--){let g=n[p];if(g.up)continue;let v=Math.abs(g.x)>Xe,m=g.z>ri;(v||m)&&(g.win=m,n.splice(p,1),d.push(g))}return d}})}function ph(n,t){let e=t.slice();e.splice(0,8).forEach((s,r)=>n.add(s,-Xe+oi+.08+r%5*1.12+(r>4?.5:0),Rn+oi+(r>4?.9:.05),!0)),e.forEach((s,r)=>{let o=Math.floor(r/5),a=o%2;n.add(s,-Xe+oi+.1+r%5*1.05+(a?.42:0)+(Math.random()-.5)*.08,ri-.28-o*.86+(Math.random()-.5)*.1,!1)});for(let s=0;s<420;s++)n.step(1/60).forEach(r=>{r.toy||n.add(r.k,(Math.random()-.5)*3,Ua(0)+1.2,!1)})}function Cf(n){let t=an("\u63A8\u5E63\u6A5F");if(!t)return;let{hud:e,say:i}=t,s=null,r=null,o,a,l,c,f=0,u=[],d=[],p=[],g=!1,v=0,m=0,h=0,b=!1,_=0,y=0,I=[],E=0,L=!1,P=0,x=0,S=0,C=9,U=[],k=0,H=[],tt=[],Q=[],ut=0,it=!1,j=new Map,D=T=>n.hosts.find(w=>w.no===T).name,R=()=>{e.innerHTML=`<div class="cnt sm"><span><b>${f}</b><small>\u624B\u4E0A</small></span><span><b>${u.length}<i>\uFF0F${n.hosts.length-1}</i></b><small>\u63A8\u4E0B</small></span><span class="lk5"><i>${[...Array(Da)].map((T,w)=>`<u class="${w<y?"on":""}"></u>`).join("")}</i><small>\u96C6\u6EFF\u62BD\u9A5A\u559C</small></span></div>`,e.append(on())},B=()=>{s=xn(t,n,{R:oi,T:cs,floor:-2.2,light:[0,17,3.4],cone:.4,seg:56});let{sc:T,gold:w}=s,F=new ne({color:"#1c4d3d",roughness:.9}),q=new ne({color:"#0e3126",roughness:.8,metalness:.1}),st=(_t,ft,vt,Tt,wt,Ct,Ht)=>{let Gt=new zt(new te(_t,ft,vt),Ht);return Gt.position.set(Tt,wt,Ct),Gt.castShadow=Gt.receiveShadow=!0,T.add(Gt),Gt};st(Xe*2,.5,ri-Rn+1,0,-.25,(ri+Rn-1)/2,F),st(Xe*2+.5,1.7,.3,0,-1.35,ri-.25,q),st(Xe*2,.07,.08,0,-.03,ri+.01,w);for(let _t of[-1,1])st(.22,1.25,vi-Rn+.6,_t*(Xe+.11),.3,(vi+Rn-.6)/2,q),st(.26,.07,vi-Rn+.6,_t*(Xe+.11),.95,(vi+Rn-.6)/2,w),st(.06,.05,ri-vi,_t*(Xe-.03),-.01,(ri+vi)/2,w);U=[-1,1].map(_t=>{let ft=st(.12,.42,ri-vi-.1,_t*(Xe+.06),-.4,(ri+vi)/2,w);return ft.visible=!1,ft}),st(Xe*2+.44,2.2,.3,0,.75,Rn-.15,q),st(Xe*2+.5,.08,.36,0,1.87,Rn-.15,w),o=st(Xe*2-.02,zi-.02,3,0,zi/2-.01,-2.6,new ne({color:"#2a6552",roughness:.75,metalness:.1}));let lt=new zt(new te(Xe*2-.02,.06,.05),w);lt.position.set(0,zi/2-.03,1.49),o.add(lt),s.fit=(_t,ft)=>{let vt=new X(0,.86,.72).normalize(),Tt=Math.tan(_t.fov*Math.PI/360);_t.position.set(0,-.1,.1).addScaledVector(vt,Math.max((Xe+.45)/(Tt*ft)+1.3,ft<1?0:4.9/Tt*.86)),_t.lookAt(0,-.1,ft<1?-.35:.1)},s.each=_t=>{if(!(!r||it)){if(Q.length&&!P&&(ut-=_t)<0){Y(Q.shift());return}for(m+=_t;m>=1/60;)m-=1/60,xt(1/60);if(_-=_t,x-=_t,k+=((r.wall>0?1:0)-k)*(1-Math.exp(-9*_t)),U.forEach(ft=>{ft.visible=k>.02,ft.position.y=-.25+k*.42}),o.position.z=r.at()-1.5,g&&I.length&&!p.length&&(E-=_t)<0){E=1.6;let ft=I.shift(),vt=s.mk(ft);vt.position.set((Math.random()-.5)*3.6,2.6,Rn+oi+.2),p.push({g:vt,v:0,k:ft})}for(let ft of r.C){let vt=j.get(ft),Tt=ft.up?zi:0;if(!ft.up){let wt=0;for(let Ct of r.C)Ct!==ft&&!Ct.up&&Ct.id<ft.id&&Math.hypot(Ct.x-ft.x,Ct.z-ft.z)<ft.r+Ct.r-.03&&(wt=Math.max(wt,1));Tt=wt*cs}ft.y+=(Tt-ft.y)*(1-Math.exp(-13*_t)),vt.position.set(ft.x,cs/2+ft.y+.002,ft.z),vt.rotation.x*=.86,vt.rotation.z*=.86}for(let ft=p.length-1;ft>=0;ft--){let vt=p[ft];if(vt.v+=22*_t,vt.g.position.y-=vt.v*_t,vt.g.position.y<zi+cs/2){let Tt=r.add(vt.k||c,vt.g.position.x,vt.g.position.z,!0,vt.f||1);vt.f&&(s.shake(.35),Rt("slam",1),we([20,30,50])),Tt.id=++ht,j.set(Tt,vt.g),p.splice(ft,1),Rt("clink",.5),s.puff(Tt.x,Tt.z,zi,.4),h=0}}for(let ft=d.length-1;ft>=0;ft--){let vt=d[ft];vt.v.y-=15*_t,vt.g.position.addScaledVector(vt.v,_t),vt.g.rotateX(5*_t),vt.g.position.y<-2&&(s.sc.remove(vt.g),d.splice(ft,1),Rt("clink",vt.win?.9:.25))}for(let ft of r.toys){let vt=j.get(ft),Tt=(ft.up?zi:0)+(ft.on?cs:0);ft.y+=(Tt-ft.y)*(1-Math.exp(-12*_t)),vt.position.set(ft.x,ft.y+.01,ft.z),ft.wx+=((ft.tz||0)*.22-ft.wx)*.12,ft.wz+=(-(ft.tx||0)*.22-ft.wz)*.12,vt.rotation.set(ft.wx,ft.ry,ft.wz)}for(let ft=tt.length-1;ft>=0;ft--){let vt=tt[ft];vt.v+=16*_t,vt.g.position.y-=vt.v*_t,vt.g.position.y<cs&&(tt.splice(ft,1),V(vt.y,vt.g),s.puff(vt.y.x,vt.y.z,cs,.7),s.shake(.15),Rt("slam",.7))}a.visible=g&&f>0&&_<=0;{let ft=L?1.9:Ve(c),vt=a.scale.x+(ft-a.scale.x)*.18;a.scale.set(vt,1,vt)}a.position.x+=(v-a.position.x)*(1-Math.exp(-18*_t)),a.position.y=1.75+Math.sin(performance.now()/300)*.04}}},V=(T,w)=>{T.on=!0,r.toys.push(T),j.set(T,w)},O=()=>{let T=[...r.toys,...tt.map(F=>F.y)].map(F=>F.k);if(!T.includes("7")&&Math.random()<.07)return"7";let w=ls.slice(0,6).map(F=>F[0]).filter(F=>!T.includes(F)).flatMap(F=>n.toys[F]?[F]:[F,F,F]);return w[Math.floor(Math.random()*w.length)]},K=(T,w,F)=>{let q=O(),st=si(q),lt={k:q,x:T,z:w,up:!1,y:cs,wx:0,wz:0,ry:(Math.random()-.5)*.9};st.scale.setScalar(q==="7"?.5:.46),st.rotation.y=lt.ry,s.sc.add(st),F?(st.position.set(T,3.6,w),tt.push({g:st,y:lt,v:0})):V(lt,st)},et=(T,w="tip",F="")=>{x<=0&&i(T,w,F)};function Y(T){it=!0,b=!1,i("");let w=Object.keys(n.toys).length-Q.length,F=ls.length,q=document.createElement("div");q.className="nt",q.setAttribute("role","status"),q.innerHTML=`<i class="ry"></i><p class="n1">\u7372\u5F97\u65B0\u516C\u4ED4\uFF01</p><div class="n2"><img src="${n.toyImg(T)}" alt=""></div><b class="n3">${fo(T)}</b><p class="n4">${ls.find(ft=>ft[0]===T)[2]}</p><p class="n5"><span>\u5DF2\u6536\u9032\u6536\u96C6\u518A</span><b>${w}\uFF0F${F}</b></p>${w>=F?'<p class="n6">\u4E03\u96BB\u5091\u7279\u5168\u90E8\u5230\u9F4A\uFF01</p>':""}<small>\u9EDE\u4E00\u4E0B\u7E7C\u7E8C</small>`,t.D.append(q),Rt("win",.8),we([30,40,60,40,90]),n.burst();let st=performance.now(),lt=0,_t=()=>{!it||q.classList.contains("out")||(clearTimeout(lt),q.classList.add("out"),Rt("clink",.6),setTimeout(()=>{q.remove(),it=!1,ut=.3,h=0,_=.3},480))};lt=setTimeout(_t,4200),t.gone.push(()=>clearTimeout(lt)),q.onclick=()=>performance.now()-st>700&&_t()}async function nt(){P++,x=9;let T=fh.filter(lt=>!(lt[0]==="wall"&&r.wall>0||lt[0]==="toy"&&(!n.dolls||r.toys.length>2))),w=T[Math.floor(Math.random()*T.length)],F=r,q=()=>t.alive&&g&&r===F;for(let lt=0;lt<9&&q();lt++)i(fh[lt%fh.length][1],"roll"),Rt("up",.35,lt),await le(70+lt*12);if(!q()){P--,x=0;return}i(w[1],"good mid2",w[2]),Rt("win",.55),we([20,30,40]);let st=w[0];st==="quake"&&(r.quake=1.3,s.shake(.5),setTimeout(()=>q()&&s.shake(.45),380),setTimeout(()=>q()&&s.shake(.35),760),Rt("slam",1)),st==="giant"&&(L=!0),st==="rush"&&(r.rush=7),st==="more"&&(f+=3),st==="wall"&&(r.wall=12),st==="toy"&&K((Math.random()-.5)*2.6,.2+Math.random()*.8,!0),st==="giant"&&f<1&&(f=1),h=0,R(),await le(1500),q()&&(x=0,i("")),P--,h=0}let ht=0,xt=T=>{let w=r.step(T);h+=T,C+=T;let F=0;for(let q of w){h=0;let st=j.get(q);if(j.delete(q),q.toy){if(d.push({g:st,win:q.win,v:new X(q.win?0:Math.sign(q.x)*1.1,1.6,q.win?1.7:0)}),!g)continue;if(q.win){H.push(q.k);let lt=!n.toys[q.k];if(n.gotToy(q.k),lt){Q.push(q.k),ut=.55,R();continue}x=1.8,i(`\u63A8\u4E0B ${fo(q.k)}\uFF01`,"good mid2","\u53C8\u4E00\u96BB\uFF0C\u6536\u9032\u6536\u96C6\u518A\u4E86"),Rt("win",.7),we([30,40,60]),n.burst()}else et(`${fo(q.k)}\u6389\u5230\u65C1\u908A\u4E86`);continue}d.push({g:st,win:q.win,v:new X(q.win?0:Math.sign(q.x)*1.1,.4,q.win?1.5:0)}),g&&(q.win?q.k===c?(f++,et("\u81EA\u5DF1\u7684\u786C\u5E63\u56DE\u4F86\u4E86")):(u.push(q.k),F++,S=C<1.5?S+1:1,C=0,Rt("up",.9,u.length%12),we(18),S===3&&(y+=2),y++,S>2?(et(`\u4E00\u53E3\u6C23 ${S} \u679A\uFF01`,"good mid2",S===3?"\u9A5A\u559C\u591A\u96C6 2 \u683C":""),s.shake(.12)):et(`\u63A8\u4E0B ${ue(D(q.k))}`)):q.k===c?et("\u81EA\u5DF1\u7684\u786C\u5E63\u6EFE\u5230\u65C1\u908A\u4E86"):(I.push(q.k),E=Math.max(E,1.2),et(`${ue(D(q.k))}\u6EFE\u5230\u65C1\u908A\uFF0C\u7B49\u4E00\u4E0B\u6703\u518D\u6389\u56DE\u4F86`)),R())}g&&!P&&!Q.length&&y>=Da&&u.length<n.hosts.length-1&&(y-=Da,R(),nt()),g&&!P&&!Q.length&&!p.length&&(u.length>=n.hosts.length-1||f===0&&h>3.8)&&$()},yt=new gi,J=new Fn(new X(0,0,1),2.35),at=new St,z=new X,M=Xe-oi*1.3-.05,A=T=>{let w=t.cv.getBoundingClientRect();at.set((T.clientX-w.left)/w.width*2-1,-((T.clientY-w.top)/w.height*2-1));let F=Math.tan(s.cam.fov*Math.PI/360)*s.cam.aspect*s.cam.position.distanceTo(new X(0,1,Rn+.9));v=Math.max(-M,Math.min(M,at.x*F))},G=()=>{if(!g||it||f<1||_>0)return;f--,_=.42;let T=L?1.9:0,w=s.mk(c),F=T||Ve(c);L=!1,w.scale.set(F,T?1.5:1,F);let q=Math.max(-Xe+oi*F,Math.min(Xe-oi*F,v));w.position.set(q,1.75,Rn+oi*F+.12),p.push({g:w,v:0,f:T}),R(),f===0?et("\u6700\u5F8C\u4E00\u679A"):f===uh-1&&x<=0&&i("")},Z=()=>{let T=t.cv;T.onpointerdown=w=>{if(!w.button){b=!0;try{T.setPointerCapture(w.pointerId)}catch{}A(w)}},T.onpointermove=w=>{(b||w.pointerType==="mouse")&&A(w)},T.onpointerup=w=>{b&&(b=!1,A(w),G())},T.onpointercancel=()=>{b=!1},t.D.onkeydown=w=>{w.key==="ArrowLeft"?v=Math.max(-M,v-.3):w.key==="ArrowRight"?v=Math.min(M,v+.3):w.key===" "&&!w.target.closest("button")&&!w.repeat&&(w.preventDefault(),G())}};async function $(){if(g=!1,await le(900),!t.alive)return;if(f>0&&u.length<n.hosts.length-1){g=!0;return}let T=+He(Af)||0,w=u.length,F=w===n.hosts.length-1;w>T&&He(Af,w),i(""),w&&(Rt("win",.7),w>=T&&n.burst()),t.card(`<h2>${F?"\u5168\u90E8\u63A8\u4E0B\u4F86\u4E86\uFF01":w?`\u63A8\u4E0B ${w} \u679A`:"\u4E00\u679A\u90FD\u6C92\u6389\u4E0B\u4F86"}</h2><p>${w>T&&T?`\u6253\u7834\u81EA\u5DF1\u7684\u7D00\u9304\uFF0C\u4E4B\u524D\u662F ${T} \u679A`:w>T?"\u7B2C\u4E00\u7B46\u7D00\u9304":`\u81EA\u5DF1\u7684\u6700\u9AD8\u7D00\u9304\u662F ${T} \u679A`}</p>${H.length?`<div class="tys">${H.map(q=>`<span><img src="${n.toyImg(q)}" alt="">${fo(q)}</span>`).join("")}</div>`:""}${w?`<div class="loot">${u.map(q=>n.mini(q)).join("")}</div>`:""}${n.score("push",w)}<button type="button" class="gv">\u518D\u73A9\u4E00\u6B21</button>`),Lt(".gv",t.set).onclick=()=>{t.card(""),W()}}function W(){for(let T of j.values())s.sc.remove(T);for(let T of[...d,...p])s.sc.remove(T.g);j.clear(),d=[],p=[],u=[],y=0,I=[],L=!1,x=0,S=0,k=0;for(let T of tt)s.sc.remove(T.g);tt=[],H=[],Q=[],f=uh,h=0,r=dh(),ph(r,Ke(n.hosts.map(T=>T.no).filter(T=>T!==l)));for(let T of r.C){T.id=++ht,T.y=T.up?zi:0;let w=s.mk(T.k);w.children[1].rotation.z=(Math.random()-.5)*.6,j.set(T,w),s.load(T.k).catch(()=>{})}n.dolls&&(K(-1.15+(Math.random()-.5)*.8,.75+Math.random()*.7),K(1.15+(Math.random()-.5)*.8,.1+Math.random()*.8)),g=!0,v=0,Z(),R(),i("\u5DE6\u53F3\u62D6\u66F3\u9078\u4F4D\u7F6E\uFF0C\u653E\u958B\u5C31\u6295\u4E0B\u53BB","tip",`\u6BCF\u63A8\u4E0B ${Da} \u679A\uFF0C\u62BD\u4E00\u6B21\u9A5A\u559C`)}wn(t,n,{title:"\u63A8\u5E63\u6A5F",text:`\u6295\u81EA\u5DF1\u7684\u786C\u5E63\uFF0C\u628A\u5176\u4ED6\u4E3B\u6301\u4EBA\u7684${n.dolls?"\u786C\u5E63\u548C\u5091\u7279\u516C\u4ED4":""}\u63A8\u4E0B\u4F86\u3002\u4E00\u6B21\u6709 ${uh} \u679A\uFF0C\u81EA\u5DF1\u7684\u6389\u4E0B\u4F86\u6703\u56DE\u5230\u624B\u4E0A\u3002`,perk:"\u63A8\u5F97\u66F4\u591A",async go(T){return l=T,c=ln(n,l),s||B(),await Promise.all([s.load(c),s.load("b"),...n.hosts.slice(0,8).map(w=>s.load(w.no))]),a||(a=s.mk(c)),a.wear(c),a.position.set(0,1.75,Rn+oi+.12),a.rotation.x=.35,W}})}var kx=1,za=.17,Na={yes:["\u8056\u7B4A","\u53EF\u4EE5","\u4E00\u6B63\u4E00\u53CD"],maybe:["\u7B11\u7B4A","\u518D\u554F\u4E00\u6B21\uFF0C\u554F\u984C\u8AAA\u6E05\u695A\u4E00\u9EDE","\u5169\u679A\u90FD\u662F\u6B63\u9762"],no:["\u9670\u7B4A","\u4E0D\u884C","\u5169\u679A\u90FD\u662F\u53CD\u9762"]},mh=(n,t)=>n!==t?"yes":n?"maybe":"no";function Rf(n){let t=an("\u64F2\u7B4A\u554F\u4E8B");if(!t)return;let{hud:e,say:i}=t,s=null,r=[],o="",a=0,l=!0,c="",f=()=>{s=xn(t,n,{R:kx,T:za}),as(s.sc,s.gold,3.95),r=[s.mk(),s.mk()],s.fit=(h,b)=>{let _=Math.tan(h.fov*Math.PI/360),y=b<.85?new X(0,.86,.5):new X(0,.74,.67);h.position.set(0,.2,.1).addScaledVector(y.normalize(),Math.max(4.35/(_*b),5.4/_)+.8),h.lookAt(0,.2,.1)},s.each=(h,b)=>{l&&r.forEach((_,y)=>{let I=y?1:-1;_.position.set(I*(r[0].scale.x+.08),1.9+Math.sin(b*1.8+y)*.07,1.5),_.quaternion.setFromAxisAngle(u,.55),_.rotateZ(-I*.16)})}},u=new X(1,0,0),d=new X(0,1,0),p=()=>{e.innerHTML=`<div class="ask"><small>\u60F3\u554F\u7684\u4E8B</small><b>${ue(o)}</b></div>`,e.append(on())};async function g(){let h=[Math.random()<.5,Math.random()<.5],b=Math.random()*.7-.35,_=[{x:-1.6+(Math.random()-.5)*.7,z:-.3+b+(Math.random()-.5)},{x:1.6+(Math.random()-.5)*.7,z:-.3-b+(Math.random()-.5)}],y=r.map(S=>[S.position.clone(),S.quaternion.clone()]);l=!1,i("");let I=r.map((S,C)=>{let U=Math.random()*Math.PI*2,k=new X(Math.cos(U)*.5+.8,0,Math.sin(U)*.6).normalize(),H=new fn().setFromAxisAngle(k,h[C]?0:Math.PI).multiply(new fn().setFromAxisAngle(d,(Math.random()-.5)*1.4));return{ax:k,end:H,t1:.78+Math.random()*.16,turn:be?0:(3+Math.floor(Math.random()*2))*Math.PI*2,h:4.4+Math.random()*.8,hit:0}}),E=2.1,L=new fn;if(await s.anim(be?700:E*1e3,(S,C)=>{be&&(C=S*E),r.forEach((U,k)=>{let H=I[k],tt=y[k],Q=_[k],ut,it=H.t1,j=Math.min(1,C/it);if(C<it)ut=tt[0].y+(za/2-tt[0].y)*j+H.h*4*j*(1-j)*.62,U.quaternion.copy(tt[1]).slerp(H.end,j),L.setFromAxisAngle(H.ax,-H.turn*(1-j)),U.quaternion.premultiply(L);else{let R=C-it,B=[.34,.2,.12],V=0,O=0;for(;O<3&&R>V+B[O];)V+=B[O++];let K=O<3?(R-V)/B[O]:1,et=[.75,.24,.07][O]||0;ut=za/2+et*4*K*(1-K);let Y=(O<3?[.42,.22,.1][O]:0)*Math.sin(K*Math.PI)+0;L.setFromAxisAngle(H.ax,Y*(k?1:-1)),U.quaternion.copy(H.end).premultiply(L),H.hit<=O&&O<3&&(H.hit=O+1,Rt(O?"clink":"slam",O?.5/O:.55),Rt("clink",.5/(O+1)),O||(s.puff(Q.x,Q.z,0,.8),s.shake(.12),we(20)))}let D=C<it?j*.86:.86+.14*Math.min(1,(C-it)/.6);U.position.set(tt[0].x+(Q.x-tt[0].x)*D,ut,tt[0].z+(Q.z-tt[0].z)*D)})}),!t.alive)return;r.forEach((S,C)=>{S.position.set(_[C].x,za/2,_[C].z),S.quaternion.copy(I[C].end)});let P=mh(...h);if(a=P==="yes"?a+1:0,await le(250),!t.alive)return;let x=a>0&&a%3===0;i(Na[P][0],P==="yes"?"good ans":"ans",Na[P][1]),P==="yes"?(Rt("win",.6),x&&n.burst()):Rt("up",.5,0),await le(be?300:1300),t.alive&&(t.set.hidden=!1,t.set.innerHTML=`<div class="bx2 low"><p>${x?`<b>\u9023\u7E8C ${a} \u6B21\u8056\u7B4A\uFF0C\u7B54\u6848\u5F88\u80AF\u5B9A</b>`:`${Na[P][2]}\uFF0C\u662F${Na[P][0]}${a>1?`\uFF0C\u5DF2\u7D93\u9023\u7E8C ${a} \u6B21`:""}`}</p>${a>1?n.score("poe",a):""}<button type="button" class="gv">\u518D\u64F2\u4E00\u6B21</button><button type="button" class="nx2">\u63DB\u4E00\u500B\u554F\u984C</button></div>`,Lt(".gv",t.set).onclick=()=>{t.card(""),v()},Lt(".nx2",t.set).onclick=()=>{t.card(""),m()})}let v=()=>{l=!0,p(),i("\u5FC3\u88E1\u60F3\u8457\u554F\u984C\uFF0C\u9EDE\u4E00\u4E0B\u756B\u9762","tip");let h=b=>{b.type==="keydown"&&(b.key!=="Enter"&&b.key!==" "||b.repeat||b.target.closest("button"))||(b.type==="keydown"&&b.preventDefault(),t.cv.onpointerdown=null,t.D.onkeydown=null,g())};t.cv.onpointerdown=h,setTimeout(()=>{t.cv.onpointerdown===h&&(t.D.onkeydown=h)},300)},m=()=>{a=0,l=!0,wn(t,n,{title:"\u64F2\u7B4A\u554F\u4E8B",text:"\u5148\u8F38\u5165\u60F3\u554F\u7684\u4E8B\uFF0C\u518D\u7528\u5169\u679A\u786C\u5E63\u64F2\u7B4A\u3002\u554F\u984C\u53EA\u6709\u81EA\u5DF1\u770B\u5F97\u5230\uFF0C\u4E0D\u6703\u5B58\u4E0B\u4F86\u3002",extra:'<div class="who"><input type="text" maxlength="40" placeholder="\u4F8B\u5982\uFF1A\u4ECA\u5929\u6703\u4E0D\u6703\u9047\u5230\u96F7\u968A\u53CB" aria-label="\u60F3\u554F\u7684\u4E8B" autocomplete="off"></div>',perk:"\u64F2\u8D77\u4F86\u66F4\u6709\u4EFD\u91CF",label:"\u958B\u59CB\u64F2\u7B4A",first(h){return o=Lt("input",t.set).value.trim(),o||(h.textContent="\u8ACB\u5148\u8F38\u5165\u60F3\u554F\u7684\u4E8B\u3002"),!!o},async go(h){return c=ln(n,h),s||f(),await Promise.all([s.load(c),s.load("b")]),r.forEach(b=>b.wear(c)),v}}),Lt("input",t.set).onkeydown=h=>{h.key==="Enter"&&!h.isComposing&&(h.preventDefault(),Lt(".gv",t.set).click())}};m()}var Ds=.62,Bx=.15,tn=3.85,gh=3,Fa=[Math.PI*.25,Math.PI*.75,-Math.PI/2],xh=.25,Ls=n=>-.95*(1-Math.min(1,(n/tn)**2)),Vx=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function vh(n){let t=Vx(n),e=[],i=[],s=0,r={A:e,ev:i,add(o,a,l,c=1){let f=Ds*c*Ve(o),u=2.35,d={k:o,r:f,m:f*f/(Ds*Ds),s:c,x:Math.cos(l)*u,z:Math.sin(l)*u,w:.42+.7*a,rail:.6,dash:3,live:!0},p=1.8+2.2*a;return d.vx=-Math.sin(l)*p+(t()-.5),d.vz=Math.cos(l)*p+(t()-.5),e.push(d),d},live:()=>e.filter(o=>o.live),dash(o){if(!o.live||o.dash<1||o.hold>0)return!1;let a=r.live().filter(u=>u!==o).sort((u,d)=>Math.hypot(u.x-o.x,u.z-o.z)-Math.hypot(d.x-o.x,d.z-o.z))[0];if(!a)return!1;let l=a.x+a.vx*.18-o.x,c=a.z+a.vz*.18-o.z,f=Math.hypot(l,c)||1;return o.vx=o.vx*.3+l/f*8.2,o.vz=o.vz*.3+c/f*8.2,o.w-=.025,o.dash--,o.hold=.5,o.rush=.55,i.push(["dash",o]),!0},step(o){s+=o;let a=r.live();for(let l of a){let c=Math.hypot(l.x,l.z)||.01,f=-l.z/c,u=l.x/c;l.hold=(l.hold||0)-o,l.rush=(l.rush||0)-o,l.rail-=o,l.vx+=(-l.x*7+f*1.5*l.w+(t()-.5)*16*l.w)*o,l.vz+=(-l.z*7+u*1.5*l.w+(t()-.5)*16*l.w)*o;let d=Math.exp(-(.22+.5*(1-Math.min(1,l.w)))*o);if(l.vx*=d,l.vz*=d,l.x+=l.vx*o,l.z+=l.vz*o,l.w-=o*(.03+.0045*Math.hypot(l.vx,l.vz)*.5),l.rail<0&&l.w>.5&&c>2.55&&c<3.05){l.rail=2.6;let g=l.vx*f+l.vz*u>=0?1:-1;l.vx+=f*g*3.6,l.vz+=u*g*3.6,i.push(["rail",l])}let p=Math.hypot(l.x,l.z);if(p+l.r*.85>tn){let g=l.x/p,v=l.z/p,m=l.vx*g+l.vz*v;if(m>0){let h=Math.atan2(l.z,l.x);if(m>5.6&&Fa.some(b=>Math.abs(Math.atan2(Math.sin(h-b),Math.cos(h-b)))<xh)){l.live=!1,l.out=!0,i.push(["out",l]);continue}l.vx-=1.6*m*g,l.vz-=1.6*m*v,l.w-=.006*m,m>1.5&&i.push(["wall",l,m])}l.x=g*(tn-l.r*.85),l.z=v*(tn-l.r*.85)}l.w<.13&&(l.live=!1,l.w=0,i.push(["stop",l]))}for(let l=0;l<a.length;l++)for(let c=l+1;c<a.length;c++){let f=a[l],u=a[c];if(!f.live||!u.live)continue;let d=u.x-f.x,p=u.z-f.z,g=Math.hypot(d,p)||.01,v=f.r+u.r;if(g>=v)continue;let m=d/g,h=p/g,b=(v-g)/2;f.x-=m*b,f.z-=h*b,u.x+=m*b,u.z+=h*b;let _=(f.vx-u.vx)*m+(f.vz-u.vz)*h;if(_<=0)continue;let y=(1.8*_+1.3*(f.w+u.w))/(1/f.m+1/u.m),I=f.rush>0?1.35:1,E=u.rush>0?1.35:1;f.vx-=m*y/f.m*E,f.vz-=h*y/f.m*E,u.vx+=m*y/u.m*I,u.vz+=h*y/u.m*I;let L=.008+.0085*_;f.w-=L*u.m/f.m*(f.rush>0?.45:1)*E,u.w-=L*f.m/u.m*(u.rush>0?.45:1)*I,i.push(["hit",(f.x+u.x)/2,(f.z+u.z)/2,_])}}};return r}function Pf(n){let t=an("\u6230\u9B25\u786C\u5E63");if(!t)return;let{hud:e,say:i,D:s}=t,r=j=>n.hosts.find(D=>D.no===j).name,o={easy:["\u7C21\u55AE",.45,.25],mid:["\u666E\u901A",.68,.55],hard:["\u56F0\u96E3",.92,1]},a=null,l=null,c,f,u="",d=He("mg-spin-mode")||"duel",p="mid",g=null,v=[],m=0,h=null,b=null,_=null,y=document.createElement("button");y.type="button",y.className="dsh",y.hidden=!0,s.append(y);let I={duel:"\u4E00\u5C0D\u4E00",ten:"\u5341\u4EBA\u4E82\u9B25",all:`${n.hosts.length} \u4EBA\u4E82\u9B25`};I[d]||(d="duel");let E=()=>{a=xn(t,n,{R:Ds,T:Bx,floor:-1.7,light:[0,18,2.5],cone:.42,seg:64});let{sc:j,gold:D}=a;j.background.set("#07130f");let R=new Be({color:"#174a3a",roughness:.38,metalness:.15,clearcoat:.6,side:ze}),B=new Be({color:"#0c241c",roughness:.45,clearcoat:.4,flatShading:!0,side:ze}),V=(F,q,st=0,lt=0,_t=0,ft=j)=>{let vt=new zt(F,q);return vt.position.set(st,lt,_t),vt.castShadow=vt.receiveShadow=!0,ft.add(vt),vt},O=[];for(let F=0;F<=36;F++){let q=tn*F/36;O.push(new St(q,Ls(q)))}O.push(new St(tn+.06,.22),new St(tn+.2,.26)),V(new Cn(O,96),R).castShadow=!1;for(let[F,q,st]of[[2.8,.045,.02],[.95,.022,.01],[tn+.13,.075,.27]]){let lt=V(new Me(F,q,12,120),D,0,(F<tn?Ls(F):0)+st);lt.rotation.x=Math.PI/2}for(let F=0;F<48;F++){let q=F*Math.PI/24,st=V(new te(.05,.03,.17),D,Math.cos(q)*2.8,Ls(2.8)+.025,Math.sin(q)*2.8);st.rotation.y=-q+Math.PI/2,st.castShadow=!1}let K=V(new Cn([new St(tn+.42,.3),new St(tn+.42,.62),new St(tn+.75,.62),new St(tn+1.05,-.62)],8),B,0,-1.06);K.rotation.y=Math.PI/8,V(new Me(tn+.72,.07,10,8),D,0,-.42).rotation.set(Math.PI/2,0,Math.PI/8);let Y=new ne({color:"#020806",roughness:1});for(let F of Fa){let q=new Qt;q.position.set(Math.cos(F)*(tn+.12),.12,Math.sin(F)*(tn+.12)),q.rotation.y=-F+Math.PI/2,j.add(q),V(new te(1.75,.5,.62),Y,0,.05,.12,q);for(let st of[-.95,.95])V(new Yt(.1,.12,.72,16),D,st,.1,.05,q);V(new te(1.9,.05,.08),D,0,-.21,-.2,q)}let nt=new Be({color:"#dff3e8",transparent:!0,opacity:.13,roughness:.05,side:ze,depthWrite:!1});Fa.forEach((F,q)=>{let st=[...Fa].sort((vt,Tt)=>vt-Tt),lt=st.indexOf(F),_t=(st[(lt+1)%3]-F+Math.PI*2)%(Math.PI*2)-xh*2-.08,ft=V(new Yt(tn+.2,tn+.2,.85,48,1,!0,Math.PI/2-F-xh-.04-_t,_t),nt,0,.66);ft.castShadow=ft.receiveShadow=!1}),l=new Qt,j.add(l);let ht=new Be({color:"#1f6a52",roughness:.35,clearcoat:.7}),xt=new Be({color:"#0b1f19",roughness:.7});V(new Yt(.82,.72,.36,40),ht,0,.42,0,l);let yt=V(new Me(.8,.055,12,60),D,0,.6,0,l);yt.rotation.x=Math.PI/2,l.dial=V(new Yt(.56,.62,.17,12),D,0,.68,0,l);for(let F=0;F<6;F++){let q=F*Math.PI/3;V(new te(.1,.08,.34),xt,Math.cos(q)*.3,.78,Math.sin(q)*.3,l.dial).position.set(Math.cos(q)*.32,.1,Math.sin(q)*.32)}V(new te(.62,.34,1.1),ht,0,.42,.95,l);let J=V(new Yt(.26,.3,1.5,28),xt,0,-.1,1.62,l);J.rotation.x=-.5;for(let F=0;F<4;F++){let q=V(new Me(.29,.03,8,30),D,0,.32-F*.27,1.4+F*.148,l);q.rotation.x=Math.PI/2-.5}let at=V(new te(.13,.34,.16),D,0,.12,1.14,l);at.rotation.x=.3,V(new Yt(.3,.24,.32,24),xt,0,.1,0,l);for(let F=0;F<3;F++){let q=F*Math.PI*2/3,st=V(new te(.09,.3,.16),D,Math.cos(q)*.26,-.02,Math.sin(q)*.26,l);st.rotation.y=-q}l.port=V(new Yt(.13,.16,.2,20),D,.86,.42,.25,l),l.port.rotation.z=Math.PI/2,l.cord=V(new Yt(.022,.022,1,8),new ne({color:"#fff2cf",roughness:.8}),0,0,0,l),l.pull=new Qt,l.add(l.pull);let z=V(new Me(.25,.065,14,36),D,0,0,0,l.pull);z.rotation.x=Math.PI/2,V(new Yt(.07,.07,.5,14),ht,-0,0,-0,l.pull).rotation.z=Math.PI/2;let M=160,A=new Float32Array(M*3).fill(-99),G=new ke;G.setAttribute("position",new je(A,3));let Z=new mi(G,new ni({color:"#ffd98a",size:.1,transparent:!0,blending:kn,depthWrite:!1}));Z.frustumCulled=!1,j.add(Z),b={pp:A,pg:G,q:Array.from({length:M},()=>null),i:0,go(F,q,st,lt){if(!be)for(let _t=0;_t<lt;_t++){let ft=Math.random()*6.28,vt=1.5+Math.random()*4;this.q[this.i]=[Math.cos(ft)*vt,1.5+Math.random()*3.5,Math.sin(ft)*vt,.45+Math.random()*.3],A[this.i*3]=F,A[this.i*3+1]=q,A[this.i*3+2]=st,this.i=(this.i+1)%M}},tick(F){this.q.forEach((q,st)=>{if(q){if(q[3]-=F,q[3]<0){this.q[st]=null,A[st*3+1]=-99;return}q[1]-=11*F,A[st*3]+=q[0]*F,A[st*3+1]+=q[1]*F,A[st*3+2]+=q[2]*F}}),G.attributes.position.needsUpdate=!0}};let $=new X,W=new X,T=new X,w=new X;a.each=(F,q)=>{let st=a.cam.aspect,lt=Math.tan(a.cam.fov*Math.PI/360),_t=Math.max((tn+.75)/(lt*st),(tn+.9)*1.02/lt);$.set(0,.84,.55).normalize().multiplyScalar(_t+.6),W.set(0,-.35,.1),T.set(st<1?-1.1:-1.6,st<1?4.6:4.3,st<1?11.6:9.4),w.set(.35,1.25,1.5);let ft=m;a.cam.position.lerpVectors($,T,ft),a.cam.lookAt(W.lerp(w,ft)),b.tick(F),h&&h(F,q);for(let vt of v)P(vt,F,q)}},L=(j,D)=>{let R=new Qt,B=a.mk(j);a.sc.remove(B),B.scale.multiplyScalar(D),B.scale.y=D,B.position.y=.36*D,R.add(B);let V=D*Ve(j),O=new zt(new es(.2*D,.3*D,20),a.gold);O.rotation.x=Math.PI,O.position.y=.15*D,R.add(O);for(let K=0;K<3;K++){let et=K*Math.PI*2/3,Y=new zt(new te(.34*V,.09*D,.13*V),a.gold);Y.position.set(Math.cos(et)*Ds*.98*V,.36*D,Math.sin(et)*Ds*.98*V),Y.rotation.y=-et+.7,Y.castShadow=!0,R.add(Y)}return a.sc.add(R),R},P=(j,D,R)=>{let B=j.g;if(!B)return;if(j.out){j.f=(j.f||0)+D,j.vy=(j.vy??5)-13*D,B.position.x+=j.vx*.8*D,B.position.z+=j.vz*.8*D,B.position.y+=j.vy*D,B.rotation.x+=7*D,B.rotation.z+=5*D,B.position.y<-3&&(B.visible=!1);return}let V=Math.hypot(j.x,j.z)||.01,O=Ls(V),K=1.9*V/(tn*tn);j.a=(j.a||0)+(j.live?Math.min(24,8+j.w*17):0)*D,j.down=(j.down||0)+((j.live?0:1)-(j.down||0))*(1-Math.exp(-5*D));let et=j.live?Math.max(0,.55-j.w)*.62:0,Y=R*(6+j.w*8)+j.x;B.position.set(j.x,O+.03-j.down*.2*j.s,j.z),B.rotation.order="ZXY",B.rotation.set(j.z/V*K*-(.55+j.down*.45)+Math.cos(Y)*et,-j.a,j.x/V*K*(.55+j.down*.45)+Math.sin(Y)*et)},x=(j,D,R)=>{let B=new X(.95,.42,.25),V=new X(j,D,R),O=V.clone().sub(B),K=Math.max(.05,O.length());l.cord.scale.set(1,K,1),l.cord.position.copy(B).addScaledVector(O,.5),l.cord.quaternion.setFromUnitVectors(new X(0,1,0),O.normalize()),l.pull.position.copy(V)},S=()=>new Promise(async j=>{l.visible=!0,l.position.set(0,1.9,2.2),l.rotation.set(.1,-.5,0);let D=L(f,1);l.held=D,a.sc.remove(D),l.add(D),D.position.set(0,-.86,0);let R=0,B=0,V=null,O=0,K=0,et=0,Y=0,nt=!1,ht=[.75,.66],xt=0,yt=t.cv,J=Math.min(innerWidth,innerHeight)*.42;t.gone.push(()=>{nt=!0,j(null)}),h=z=>{R+=(B-R)*(1-Math.exp(-30*z));let M=.25+R*2.7;x(.95+ht[0]*M,.42-R*.25,.25+ht[1]*M),xt+=(B-R)*9+R*0,l.dial.rotation.y=-R*9,D.rotation.y=R*9,l.position.x=Math.sin(performance.now()/400)*.03+R*.12};let at=()=>{if(nt)return;nt=!0;let z=performance.now(),M=z-et,A=Math.max(.15,Math.min(1,1.18-M/420)),G=Y?z-Y:-1,Z=!Y,$=Z?A*.5:Math.max(.12,A*(G<450?1:G<1100?.88:.72));yt.onpointerdown=yt.onpointermove=yt.onpointerup=yt.onpointercancel=null,s.onkeydown=null,B=1,Rt("slam",.7),Rt("up",.6,10),we([15,20,40]),i(Z?"\u592A\u65E9\u4E86\uFF01":$>.85?"\u5B8C\u7F8E\u767C\u5C04\uFF01":$>.55?"\u767C\u5C04\uFF01":"\u529B\u9053\u4E0D\u592A\u5920",$>.85?"good":"",`\u529B\u9053 ${Math.round($*100)}`);let W=0,T=D.getWorldPosition(new X);l.remove(D),D.position.copy(T),a.sc.add(D),j({p:$,g:D})};yt.onpointerdown=z=>{if(V===null){V=z.pointerId,O=z.clientX,K=z.clientY,et=performance.now();try{yt.setPointerCapture(V)}catch{}}},yt.onpointermove=z=>{if(z.pointerId!==V||nt)return;let M=z.clientX-O,A=z.clientY-K,G=Math.hypot(M,A);if(G>6){let $=Math.max(.35,Math.abs(M/G));ht=[Math.max(.15,M/G),Math.max(.1,A/G)]}let Z=Math.min(1,G/J);B<.06&&Z>=.06&&(et=performance.now()),B=Z,Z>=.98&&at()},yt.onpointerup=yt.onpointercancel=z=>{if(z.pointerId===V&&(V=null,!nt)){if(B>.6)return at();B=0}},s.onkeydown=z=>{(z.key===" "||z.key==="Enter")&&!z.repeat&&!z.target.closest("button")&&(z.preventDefault(),et=performance.now()-90,at())},x(1.1,.42,.35),i("\u6293\u4F4F\u62C9\u74B0\uFF0C\u6E96\u5099","tip","\u558A\u300C\u767C\u5C04\u300D\u7684\u6642\u5019\uFF0C\u7528\u529B\u5F80\u65C1\u908A\u62C9\u958B"),await le(1700);for(let z of["\u4E09","\u4E8C","\u4E00"]){if(nt||!t.alive)return;i(z),Rt("clink",.5),await le(620)}nt||!t.alive||(Y=performance.now(),i("\u767C\u5C04\uFF01","good"),Rt("win",.35))}),C=(j,D,R,B)=>`<div class="pl ${B}">${n.mini(R)}<span><b>${ue(r(j))}</b><i aria-label="${D} \u5206">${[...Array(gh)].map((V,O)=>`<u class="${O<D?"on":""}"></u>`).join("")}</i></span></div>`,U=[0,0],k=()=>{if(d==="duel")e.innerHTML=C(c,U[0],f,"")+C(u,U[1],u,"r").replace("</b>","\uFF08\u96FB\u8166\uFF09</b>");else{let j=g?g.live().length:0;e.innerHTML=`<div class="cnt"><b>${j}</b><small>\u9084\u5728\u8F49\u7684\u786C\u5E63</small></div>`}d==="duel"?e.firstChild.after(on()):e.append(on())},H=j=>{y.hidden=!j||!j.live,j&&(y.innerHTML=`<b>\u885D\u523A</b><i>${[...Array(d==="duel"?3:5)].map((D,R)=>`<u class="${R<j.dash?"on":""}"></u>`).join("")}</i>`),y.disabled=!j||j.dash<1};async function tt(){for(let J of v)a.sc.remove(J.g);l.held&&(l.remove(l.held),a.sc.remove(l.held)),v=[],g=null,k(),y.hidden=!0,m=1,t.gone.length>40&&t.gone.splice(5,t.gone.length-20);let j=await S();if(!j||!t.alive)return null;g=vh(Math.floor(Math.random()*1e9));let D=d==="duel"?[u]:Ke(n.hosts.map(J=>J.no).filter(J=>J!==c)).slice(0,d==="ten"?9:99),R=d==="duel"?1:d==="ten"?.82:.56,B=g.add(f,j.p,Math.PI/2,R);if(B.g=j.g,R!==1&&(a.sc.remove(j.g),B.g=L(f,R)),B.me=!0,d!=="duel"){B.dash=5;let J=new zt(new Me(Ds*R*Ve(f)*1.26,.03,10,48),new ne({color:"#fff1c2",emissive:"#ffd36b",emissiveIntensity:1.1}));J.rotation.x=Math.PI/2,J.position.y=.4*R,B.g.add(J)}D.forEach((J,at)=>{let z=Math.max(.1,Math.min(1,o[p][1]+(Math.random()-.5)*.4)),M=g.add(J,z,Math.PI/2+(at+1)*Math.PI*2/(D.length+1),R);if(D.length>12){let A=1+at%3*.62;M.x*=A/2.35,M.z*=A/2.35}M.g=L(J,R),M.ai=1+Math.random()*3,a.load(J).catch(()=>{})}),v=g.A;let V=v.map((J,at)=>at?[J.x*1.25,5.5,J.z*1.25]:[B.g.position.x,B.g.position.y,B.g.position.z]),O=v.map(J=>J.g);h=null;let K=0;for(let J of v)J.g=null;if(await new Promise(J=>{t.gone.push(J),h=at=>{K=Math.min(1,K+at/.55);let z=K*K;m=1-K*K*(3-2*K),l.position.y=1.9+K*4,O.forEach((M,A)=>{let G=v[A];M.position.set(V[A][0]+(G.x-V[A][0])*K,V[A][1]+(Ls(Math.hypot(G.x,G.z))-V[A][1])*z,V[A][2]+(G.z-V[A][2])*K),M.rotation.y-=20*at}),K===1&&(h=null,J())}}),!t.alive)return null;l.visible=!1,v.forEach((J,at)=>J.g=O[at]),a.shake(.35),Rt("slam"),i(""),H(B),k();let et=()=>{g&&g.dash(B)&&(H(B),we(20))};y.onclick=et,t.cv.onpointerdown=J=>{J.button||et()},s.onkeydown=J=>{J.key===" "&&!J.repeat&&!J.target.closest("button")&&(J.preventDefault(),et())};let Y=0,nt=v.length,ht=0,xt=await new Promise(J=>{t.gone.push(()=>J(null)),h=at=>{for(Y+=at,ht-=at;Y>=1/120;)Y-=1/120,g.step(1/120);for(let M of g.live())M.ai&&(M.ai-=at,M.ai<0&&(M.ai=3+Math.random()*4,Math.random()<o[p][2]&&g.dash(M)));for(let M of g.ev.splice(0))if(M[0]==="hit"){let A=Ls(Math.hypot(M[1],M[2]))+.4;b.go(M[1],A,M[2],Math.min(16,3+Math.round(M[3]*1.6))),ht<0&&(ht=.05,Rt("clink",Math.min(.9,.2+M[3]*.09))),M[3]>5&&(a.shake(Math.min(.3,M[3]*.028)),we(12))}else if(M[0]==="rail")b.go(M[1].x,Ls(2.8)+.1,M[1].z,7),M[1].me&&Rt("up",.3,14);else if(M[0]==="wall")ht<0&&(ht=.05,Rt("clink",.16));else if(M[0]==="dash")b.go(M[1].x,-.2,M[1].z,10),Rt("up",.5,M[1].me?9:4);else{let A=M[1],G=ue(r(A.k==="jett"?c:A.k));M[0]==="out"&&(a.shake(.35),Rt("slam")),d!=="duel"&&g.live().length>1&&i(A.me?A.out?"\u81EA\u5DF1\u98DB\u51FA\u53BB\u4E86":"\u81EA\u5DF1\u505C\u4E0B\u4F86\u4E86":`${G} ${A.out?"\u98DB\u51FA\u53BB\u4E86":"\u505C\u4E0B\u4F86\u4E86"}`,"tip"),A.me&&(y.hidden=!0),k()}let z=g.live();if(z.length<=1){h=null;let M=z[0]||null;setTimeout(()=>J({last:M,by:v.filter(A=>!A.live).pop(),mc:B,rank:0}),350)}}});if(!xt)return null;y.hidden=!0,t.cv.onpointerdown=null;let yt=0;return h=J=>{for(Y+=J;Y>=1/120;){Y-=1/120;for(let at of g.live())at.w=Math.max(at.w,.4);g.step(1/120)}g.ev.length=0},xt}async function Q(){for(U=[0,0];;){let j=await tt();if(!j||!t.alive)return;if(d!=="duel"){let D=j.last&&j.last.me;return await le(700),t.alive?ut(D,j.last?j.last.me?f:j.last.k:u,D?"\u6490\u5230\u6700\u5F8C\u4E86\uFF01":"\u5927\u4E82\u9B25\u7D50\u675F",j.last?`\u6700\u5F8C\u9084\u5728\u8F49\u7684\u662F ${ue(r(j.last.me?c:j.last.k))}`:"\u6700\u5F8C\u5169\u679A\u540C\u6642\u505C\u4E0B\u4F86"):void 0}if(!j.last)i("\u540C\u6642\u505C\u4E0B\u4F86\uFF0C\u518D\u4F86\u4E00\u6B21");else{let D=j.last.me?0:1,R=v.find(V=>V!==j.last),B=R.out?2:1;U[D]=Math.min(gh,U[D]+B),k(),i(R.out?D?"\u88AB\u649E\u51FA\u5834\u4E86":"\u649E\u51FA\u5834\u4E86\uFF01":D?"\u5148\u505C\u4E0B\u4F86\u4E86":"\u6490\u5230\u6700\u5F8C\uFF01",D?"bad":"good",`${D?"\u5C0D\u65B9":"\u81EA\u5DF1"} \u5F97 ${B} \u5206`),Rt(D?"lose":"win",.7),D||n.burst()}if(await le(2100),!t.alive)return;if(Math.max(...U)>=gh){let D=U[0]>U[1];return ut(D,D?f:u,D?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86",`${ue(r(c))} <b>${U[0]}\uFF1A${U[1]}</b> ${ue(r(u))}`)}}}let ut=(j,D,R,B)=>{i(""),j&&(n.burst(),Rt("win")),t.card(`<div class="bw">${n.mini(D)}</div><h2>${R}</h2><p>${B}</p>${n.score("spin",j?1:0)}<button type="button" class="gv">\u518D\u4F86\u4E00\u5834</button><button type="button" class="nx2">\u63DB\u6A21\u5F0F\u6216\u5C0D\u624B</button>`,!0),Lt(".gv",t.set).onclick=()=>{t.card(""),Q()},Lt(".nx2",t.set).onclick=it},it=()=>{h=null,y.hidden=!0,(!u||u===n.me)&&(u=Ke(n.hosts.filter(j=>j.no!==n.me))[0].no),wn(t,n,{title:"\u6230\u9B25\u786C\u5E63",top:'<p class="pc">\u9019\u6B3E\u76EE\u524D\u53EA\u958B\u653E\u8DDF\u96FB\u8166\u5C0D\u6230</p>',text:"\u62C9\u7E69\u628A\u786C\u5E63\u767C\u5C04\u9032\u5834\uFF0C\u518D\u7528\u885D\u523A\u649E\u5C0D\u65B9\u3002\u5C0D\u65B9\u5148\u505C\u4E0B\u4F86\u5F97 1 \u5206\uFF0C\u649E\u51FA\u5834\u5F97 2 \u5206\uFF0C\u5148\u62FF 3 \u5206\u7684\u8D0F\u3002",perk:"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u649E\u98DB",label:"\u6E96\u5099\u767C\u5C04",extra:`<div class="seg" role="group" aria-label="\u6A21\u5F0F" data-q="mode">${Object.keys(I).map(j=>`<button type="button" data-v="${j}" aria-pressed="${j===d}">${I[j]}</button>`).join("")}</div><div class="seg" role="group" aria-label="\u96E3\u5EA6" data-q="lv">${Object.keys(o).map(j=>`<button type="button" data-v="${j}" aria-pressed="${j===p}">${o[j][0]}</button>`).join("")}</div>`,async go(j){return c=j,f=ln(n,c),u===c&&(u=Ke(n.hosts.filter(D=>D.no!==c))[0].no),a||E(),await Promise.all([a.load(f),a.load(u),a.load("b")]),He("mg-spin-mode",d),Q}}),t.set.querySelectorAll(".seg").forEach(j=>j.onclick=D=>{let R=D.target.closest("button");R&&(j.dataset.q==="mode"?d=R.dataset.v:p=R.dataset.v,j.querySelectorAll("button").forEach(B=>B.setAttribute("aria-pressed",String(B===R))))})};it()}var If=.56,po=.19,hs=2.6,Vn=7,$n=-8.6,Er=-12,Df=1.5,Us=4,yh=2.25,Lf=n=>Math.sqrt(2*Df*Math.max(0,n));function _h(n,t,e=0,i=null){let s=[],r=n.filter(o=>o.live);for(let o of r){let a=Math.hypot(o.vx,o.vz);if(!a)continue;let l=Df*(o===i?1-.32*e:1),c=Math.max(0,a-l*t)/a;o.vx*=c,o.vz*=c,o.x+=o.vx*t,o.z+=o.vz*t,Math.hypot(o.vx,o.vz)<.02&&(o.vx=o.vz=0),(Math.abs(o.x)>hs-o.r*.4||o.z<Er)&&(o.live=!1,s.push(["out",o]))}for(let o=0;o<r.length;o++)for(let a=o+1;a<r.length;a++){let l=r[o],c=r[a];if(!l.live||!c.live)continue;let f=c.x-l.x,u=c.z-l.z,d=Math.hypot(f,u)||.01,p=l.r+c.r;if(d>=p)continue;let g=f/d,v=u/d,m=(p-d)/2;l.x-=g*m,l.z-=v*m,c.x+=g*m,c.z+=v*m;let h=(l.vx-c.vx)*g+(l.vz-c.vz)*v;if(h<=0)continue;let b=1.9*h/(1/l.m+1/c.m);l.vx-=g*b/l.m,l.vz-=v*b/l.m,c.vx+=g*b/c.m,c.vz+=v*b/c.m,s.push(["hit",c,h])}return s}function mo(n){let t=s=>n.filter(r=>r.live&&r.s===s).map(r=>Math.hypot(r.x,r.z-$n)-r.r).filter(r=>r<yh).sort((r,o)=>r-o),e=t(0),i=t(1);return!e.length&&!i.length?[0,0]:(e[0]??99)<(i[0]??99)?[e.filter(s=>s<(i[0]??99)).length,0]:[0,i.filter(s=>s<(e[0]??99)).length]}function Uf(n){let t=an("\u7AF6\u6280\u51B0\u5E63");if(!t)return;t.D.classList.add("ice");let{hud:e,say:i}=t,s=R=>n.hosts.find(B=>B.no===R).name,r={easy:["\u7C21\u55AE",1.7],mid:["\u666E\u901A",.95],hard:["\u56F0\u96E3",.45]},o=null,a,l,c="",f="mid",u=[],d,p={x:0,y:4.4,z:Vn+6.2,tx:0,ty:0,tz:Vn-5.5},g=null,v=null,m=0,h,b="",_=null,y=null,I={...p},E=()=>{o=xn(t,n,{R:If,T:po,floor:-.6,light:[0,22,-6],cone:.62});let{sc:R,gold:B}=o;o.spot.target.position.set(0,0,-4);let V=document.createElement("canvas");V.width=512,V.height=2048;let O=V.getContext("2d"),K=Vn+2-Er+.6,et=512/(hs*2),Y=2048/K,nt=Z=>(Z-(Er-.6))*Y,ht=O.createLinearGradient(0,0,0,2048);ht.addColorStop(0,"#cfe5d8"),ht.addColorStop(1,"#a9cbbb"),O.fillStyle=ht,O.fillRect(0,0,512,2048);for(let Z=0;Z<5200;Z++)O.fillStyle=`rgba(255,255,255,${Math.random()*.35})`,O.fillRect(Math.random()*512,Math.random()*2048,1+Math.random()*2,1+Math.random()*2);for(let Z=0;Z<60;Z++){O.strokeStyle="rgba(255,255,255,.22)",O.lineWidth=1,O.beginPath();let $=Math.random()*512;O.moveTo($,Math.random()*2048),O.lineTo($+(Math.random()-.5)*40,Math.random()*2048),O.stroke()}O.strokeStyle="rgba(23,74,58,.55)",O.lineWidth=2.5,O.beginPath(),O.moveTo(256,0),O.lineTo(256,2048),O.stroke();for(let Z of[$n,Vn-2.4])O.lineWidth=Z===$n?2.5:6,O.beginPath(),O.moveTo(0,nt(Z)),O.lineTo(512,nt(Z)),O.stroke();for(let[Z,$]of[[yh,"#174a3a"],[1.55,"#dcefe4"],[.95,"#c79a45"],[.36,"#fff6df"]])O.fillStyle=$,O.beginPath(),O.ellipse(256,nt($n),Z*et,Z*Y,0,0,7),O.fill(),O.strokeStyle="rgba(214,168,82,.95)",O.lineWidth=4,O.stroke();let xt=new Je(V);xt.colorSpace=ge,xt.anisotropy=16;let yt=new zt(new Qe(hs*2,K),new Be({map:xt,roughness:.62,clearcoat:.25,clearcoatRoughness:.45,color:"#9fb3a9",envMapIntensity:.5}));yt.rotation.x=-Math.PI/2,yt.position.z=(Vn+2+Er-.6)/2,yt.receiveShadow=!0,R.add(yt);let J=new Be({color:"#123b2e",roughness:.45,clearcoat:.5});for(let Z of[-1,1]){let $=new zt(new te(.5,.5,K+1),J);$.position.set(Z*(hs+.4),-.12,yt.position.z),$.castShadow=$.receiveShadow=!0,R.add($);let W=new zt(new te(.08,.05,K+1),B);W.position.set(Z*(hs+.19),.15,yt.position.z),R.add(W)}let at=new zt(new te(hs*2+1.3,.7,.4),J);at.position.set(0,-.02,Er-.7),R.add(at);let z=new zt(new te(hs*2+1.3,.06,.1),B);z.position.set(0,.35,Er-.52),R.add(z),d=new Qt;let M=new en({color:"#c08a2c",transparent:!0,opacity:.95});for(let Z=0;Z<12;Z++){let $=new zt(new We(.075,20),M);$.rotation.x=-Math.PI/2,d.add($)}d.visible=!1,R.add(d),h=new Qt;let A=new zt(new te(.9,.12,.24),new ne({color:"#f3e6c4",roughness:.9})),G=new zt(new Yt(.045,.045,2.6,12),B);A.position.y=.08,G.position.set(.5,1.05,.75),G.rotation.set(.62,0,-.42),h.add(A,G),h.traverse(Z=>Z.castShadow=!0),h.visible=!1,R.add(h),o.each=(Z,$)=>{v&&v(Z,$);for(let T in p)p[T]+=(I[T]-p[T])*(1-Math.exp(-(be?20:4)*Z));let W=o.cam.aspect>1?.82:1;o.cam.position.set(p.x,p.y*W,p.tz+(p.z-p.tz)*W),o.cam.lookAt(p.tx,p.ty,p.tz)}},L=(R,B)=>{if(B){let V=o.cam.aspect<.85?3.15/(.344*o.cam.aspect):10.6;Object.assign(I,{x:0,y:V*.93,z:$n+.5+V*.37,tz:$n+.5})}else Object.assign(I,{x:0,y:4.4,z:R+6.2,tz:R-5.5})},P=[Us,Us],x=()=>{let R=(B,V,O,K)=>`<div class="pl ${K}${g===V?" cur":""}">${n.mini(O)}<span><b>${ue(s(B))}${V&&!y?"\uFF08\u96FB\u8166\uFF09":""}</b><i aria-label="\u5269 ${P[V]} \u679A">${[...Array(Us)].map((et,Y)=>`<u class="${Y<P[V]?"on":""}"></u>`).join("")}</i></span></div>`;e.innerHTML=R(a,0,l,"")+R(c,1,b,"r"),e.firstChild.after(on())},S=R=>{let B=R?b:l,V={s:R,k:B,r:If*Ve(B),m:Ve(B)**2,x:0,z:Vn,vx:0,vz:0,live:!0,a:0};return V.g=o.mk(B),V.g.position.set(0,po/2,Vn),u.push(V),V},C=(R,B,V)=>new Promise(O=>{let K=[],et=()=>O(K);t.gone.push(et);let Y=0,nt=0,ht=null,xt=0,yt=1;m=0,R.spin=B?1.2:-1.2,h.visible=B||!!V&&V.some(at=>at>5),Rt("up",.35,2);let J=t.cv;B&&(i("\u5DE6\u53F3\u64E6\u87A2\u5E55\u5237\u51B0","tip","\u6ED1\u5F97\u66F4\u9060"),J.onpointerdown=at=>{ht=at.clientX},J.onpointermove=at=>{ht!==null&&(xt=Math.min(1,xt+Math.abs(at.clientX-ht)/170),ht=at.clientX)},J.onpointerup=J.onpointercancel=()=>{ht=null},t.D.onkeydown=at=>{at.key===" "&&(at.preventDefault(),xt=Math.min(1,xt+.35))}),v=(at,z)=>{for(V&&(at*=1.3),xt*=Math.exp(-2.6*at),nt+=at;nt>=1/120;){if(nt-=1/120,Y%12===0){let M=V?V[Y/12]||0:Math.round(xt*100);m=M/100,B&&K.push(M)}Y++;for(let M of _h(u,1/120,m,R))if(M[0]==="hit")Rt("clink",Math.min(1,.25+M[2]*.12)),M[2]>2&&(o.shake(Math.min(.25,M[2]*.04)),we(20)),h.visible=!1;else{let A=M[1];A.fall=0,Rt("slam",.35)}}for(let M of u)if(M.live){let A=Math.hypot(M.vx,M.vz);M.a+=(M.spin||.6)*Math.min(1,A)*at,M.g.position.set(M.x,po/2,M.z),M.g.rotation.y=M.a}else M.fall!==void 0&&M.fall<1.2&&(M.fall+=at,M.g.position.x+=Math.sign(M.x)*1.6*at*(Math.abs(M.x)>hs-.6?1:0),M.g.position.y-=(1+M.fall*7)*at,M.g.rotation.z-=Math.sign(M.x)*3*at,M.fall>.9&&(M.g.visible=!1));h.visible&&(h.position.set(R.x+Math.sin(z*26)*.32*Math.min(1,m*2),0,R.z-R.r-.32),Math.hypot(R.vx,R.vz)<.25&&(h.visible=!1)),L(Math.max($n+3,R.z),R.z<$n+6),u.every(M=>!M.live||!M.vx&&!M.vz)&&!u.some(M=>M.fall!==void 0&&M.fall<.9)&&(v=null,h.visible=!1,J.onpointerdown=J.onpointermove=J.onpointerup=null,t.D.onkeydown=null,et())}}),U=R=>{let B=Lf(R.h.p*20.5);R.x=0,R.z=Vn,R.vx=Math.sin(R.h.an)*B,R.vz=-Math.cos(R.h.an)*B},k=R=>new Promise(B=>{t.gone.push(()=>B(!1));let V=t.cv;_=()=>{_=null,d.visible=!1,V.onpointerdown=V.onpointermove=V.onpointerup=V.onpointercancel=null,t.D.onkeydown=null,B(!1)};let O=null,K=0,et=0,Y=0,nt=0,ht=!1,xt=()=>Math.min(innerWidth,innerHeight)*.5;i("\u63DB\u6211","tip","\u5F80\u524D\u63A8\u6216\u5F80\u5F8C\u62C9\uFF0C\u653E\u958B\u6ED1\u51FA\u53BB");let yt=()=>{let z=Y*20.5;d.visible=Y>.06,d.children.forEach((A,G)=>{let Z=R.r+.25+G*.42;A.visible=Z<R.r+z*.4,A.position.set(Math.sin(nt)*Z,.012,Vn-Math.cos(nt)*Z)});let M=ht?-.25:.7;R.g.position.set(-Math.sin(nt)*Y*M,po/2,Vn+Math.cos(nt)*Y*M)},J=(z,M)=>{let A=Math.hypot(z,M);Y=Math.min(1,A/xt()),ht=M<0;let G=Math.abs(M);nt=G>4?Math.max(-.22,Math.min(.22,(ht?z:-z)/Math.max(40,G)*.42)):0,G<=4&&(Y=0),yt(),Y>.06&&i(`\u529B\u9053 ${Math.round(Y*100)}`,"tip")},at=()=>{if(d.visible=!1,Y<.12){Y=0,yt(),i("\u518D\u6ED1\u9577\u4E00\u9EDE","tip");return}V.onpointerdown=V.onpointermove=V.onpointerup=V.onpointercancel=null,t.D.onkeydown=null,_=null,R.h={an:+nt.toFixed(5),p:+Y.toFixed(5)},U(R),we(15),B(!0)};V.onpointerdown=z=>{if(!(O!==null&&!z.isPrimary)){O=z.pointerId,K=z.clientX,et=z.clientY;try{V.setPointerCapture(O)}catch{}}},V.onpointermove=z=>{z.pointerId===O&&J(z.clientX-K,z.clientY-et)},V.onpointerup=V.onpointercancel=z=>{z.pointerId===O&&(O=null,at())},t.D.onkeydown=z=>{if(z.target.closest("button"))return;let M=z.key;if(M==="ArrowDown")Y=Math.min(1,Y+.02);else if(M==="ArrowUp")Y=Math.max(0,Y-.02);else if(M==="ArrowLeft")nt=Math.max(-.22,nt-.008);else if(M==="ArrowRight")nt=Math.min(.22,nt+.008);else return M===" "||M==="Enter"?(z.preventDefault(),at()):void 0;z.preventDefault(),yt(),i(`\u529B\u9053 ${Math.round(Y*100)}`,"tip")}}),H=async R=>{if(i(`${ue(s(c))} \u51FA\u624B`,"tip"),await le(850),!t.alive)return!1;let B=r[f][1],V=yt=>Math.hypot(yt.x,yt.z-$n),O=u.filter(yt=>yt!==R&&yt.live&&V(yt)<yh).sort((yt,J)=>V(yt)-V(J))[0],K=0,et=$n,Y=0;O&&O.s===0?(K=O.x,et=O.z,Y=3.4):O&&(K=(O.x>0?-1:1)*.7);let nt=Math.hypot(K,Vn-et),ht=Lf(nt+Y+os()*B*.75),xt=Math.atan2(K,Vn-et)+os()*B*.022;return R.vx=Math.sin(xt)*ht,R.vz=-Math.cos(xt)*ht,!0},tt=async(R,B)=>{i("\u5C0D\u65B9\u51FA\u624B","tip");let V=await j.next(B);return!V||!t.alive||(i(""),R.h=V.h,U(R),await C(R,!1,V.w),!t.alive)?!1:(V.c.forEach((O,K)=>{let et=u[K];et&&(et.x=O[0],et.z=O[1],et.vx=et.vz=0,et.live!==!!O[2]&&(et.live=!!O[2],et.g.visible=et.live,et.g.rotation.z=0),et.live&&et.g.position.set(et.x,po/2,et.z))}),!0)},Q=()=>{v=null;for(let R of u)o.sc.remove(R.g);u=[]};async function ut(R){y=R||null,b=R&&R.big[1]?"jett":c,R&&(R.onEnd=()=>{_&&_()});for(let K of u)o.sc.remove(K.g);if(u=[],P[0]=P[1]=Us,Object.assign(p,{y:9,z:$n+6,tz:$n}),L(0,!0),g=null,x(),i("\u6ED1\u9032\u9776\u5FC3\uFF0C\u96E2\u4E2D\u5FC3\u8D8A\u8FD1\u8D8A\u597D","tip"),await le(1500),!t.alive)return;for(let K=0;K<Us*2;K++){g=R?K%2===R.seat?0:1:K%2?0:1;let et=S(g);if(await o.load(et.k).catch(()=>{}),L(Vn),P[g]--,x(),await le(350),!t.alive)return;if(R&&R.over)return j.left(R);if(R&&g){if(!await tt(et,R))return t.alive?j.left(R):void 0}else{if(!await(g?H(et):k(et))||!t.alive)return t.alive&&R?j.left(R):void 0;g&&i("");let nt=await C(et,!g);if(!t.alive)return;R&&R.send({h:et.h,w:nt,c:u.map(ht=>[+ht.x.toFixed(4),+ht.z.toFixed(4),ht.live?1:0]),s:mo(u)})}L(0,!0);let Y=mo(u);if(i(Y[0]?`\u76EE\u524D\u9818\u5148 ${Y[0]} \u5206`:Y[1]?`\u5C0D\u65B9\u9818\u5148 ${Y[1]} \u5206`:"\u9776\u4E0A\u9084\u6C92\u6709\u786C\u5E63","tip"),await le(K<Us*2-1?1150:1500),!t.alive)return}g=null,x(),i(""),R&&R.close();let B=mo(u),V=B[0]>B[1],O=!B[0]&&!B[1];if(V&&(n.burst(),Rt("win")),t.card(`<div class="bw">${n.mini(V||O?l:b)}</div><h2>${O?"\u5E73\u624B":V?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86"}</h2><p>${ue(s(a))} <b>${B[0]}\uFF1A${B[1]}</b> ${ue(s(c))}</p>${R&&n.duel.tryout?"<small>\u6E2C\u8A66\u7248\u7684\u52DD\u5834\u4E0D\u6703\u8A18\u9032\u6392\u884C\u699C\u3002</small>":n.score("curl",V?1:0)}<button type="button" class="gv">${R?"\u518D\u7D04\u4E00\u5834":"\u518D\u4F86\u4E00\u5834"}</button><button type="button" class="nx2">${R?"\u627E\u5225\u4EBA\u5C0D\u6C7A":"\u63DB\u96E3\u5EA6\u6216\u5C0D\u624B"}</button>`,!0),R){Lt(".gv",t.set).onclick=()=>j.lobby(c),Lt(".nx2",t.set).onclick=()=>j.lobby();return}Lt(".gv",t.set).onclick=()=>{t.card(""),ut()},Lt(".nx2",t.set).onclick=D}let it=`\u8F2A\u6D41\u628A\u786C\u5E63\u6ED1\u5411\u9776\u5FC3\uFF0C\u4E5F\u53EF\u4EE5\u628A\u5C0D\u65B9\u649E\u958B\u3002\u6BCF\u4EBA ${Us} \u679A\uFF0C\u6700\u5F8C\u96E2\u9776\u5FC3\u8FD1\u7684\u4E00\u65B9\u5F97\u5206\u3002`,j=Ia(t,n,{g:"curl",title:"\u7AF6\u6280\u51B0\u5E63",rule:`<p>${it}</p>`,perk:"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u649E\u958B",me:()=>n.me||"",be:R=>{n.me=R,n.onMe&&n.onMe(R)},idle:()=>{o&&Q()},solo:()=>D(),ready:async R=>{a=n.me,c=R.foe,l=R.big[0]?"jett":a,o||E(),await Promise.all([o.load(l),o.load(R.big[1]?"jett":c),o.load("b")])},match:R=>ut(R)}),D=()=>{j.quit(),o&&Q(),c=Ke(n.hosts.filter(B=>B.no!==n.me))[0].no,wn(t,n,{title:"\u7AF6\u6280\u51B0\u5E63",text:it,top:j.tabs(0),perk:"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u649E\u958B",label:"\u958B\u59CB",extra:`<div class="seg" role="group" aria-label="\u96E3\u5EA6">${Object.keys(r).map(B=>`<button type="button" data-v="${B}" aria-pressed="${B===f}">${r[B][0]}</button>`).join("")}</div>`,async go(B){return a=B,l=ln(n,a),c===a&&(c=Ke(n.hosts.filter(V=>V.no!==a))[0].no),o||E(),await Promise.all([o.load(l),o.load(c),o.load("b")]),ut}}),j.tab();let R=Lt(".seg:not(.two)",t.set);R.onclick=B=>{let V=B.target.closest("button");V&&(f=V.dataset.v,R.querySelectorAll("button").forEach(O=>O.setAttribute("aria-pressed",String(O===V))))}};n.join?(t.card("<h2>\u7AF6\u6280\u51B0\u5E63</h2><p>\u6E96\u5099\u4E2D\u22EF\u22EF</p>"),j.online(n.join)):D()}var Mh=[["\u5165\u9580",6],["\u666E\u901A",12],["\u56F0\u96E3",20],["\u5168\u54E1",30]],Hx=n=>n<60?`${n.toFixed(1)} \u79D2`:`${Math.floor(n/60)} \u5206 ${String(Math.floor(n%60)).padStart(2,"0")} \u79D2`;function zf(n){let t=an("\u7FFB\u5E63\u914D\u5C0D");if(!t)return;t.D.classList.add("flat");let{hud:e,say:i}=t,s=document.createElement("div");s.className="prs",t.cv.replaceWith(s);let r=+(He("mg-pair-lv")||0),o=!1,a,l,c,f=0,u=v=>n.hosts.find(m=>m.no===v).name,d=()=>{let v=s.children.length;if(!v)return;let m=innerWidth-20,h=innerHeight-148,b=[0,1];for(let _=3;_<=15;_++){let y=Math.min(m/_,h/Math.ceil(v/_));y>b[0]+.01&&(b=[y,_])}s.style.setProperty("--s",Math.floor(Math.min(b[0],136))+"px"),s.style.gridTemplateColumns=`repeat(${b[1]},var(--s))`};addEventListener("resize",d),t.gone.push(()=>{removeEventListener("resize",d),f++});async function p(){let v=++f,m=()=>t.alive&&v===f,h=Math.min(Mh[r][1],n.hosts.length),b=Ke(n.hosts.map(R=>R.no).filter(R=>R!==a)).slice(0,h-1).concat(a),_=Ke(b.concat(b)),y=[0,0],I=new Map,E=[],L=!0,P=0,x=0,S=0,C=0,U=null;t.gone.push(()=>clearInterval(U)),s.innerHTML=_.map((R,B)=>`<button type="button" data-i="${B}" aria-label="\u7B2C ${B+1} \u679A\uFF0C\u84CB\u8457" style="--d:${Math.min(B*14,700)}ms"><span><i class="bk0"><img src="${n.back}" alt=""></i><i class="fr0">${n.mini(R==="x"?a:R===a?l:R)}</i></span></button>`).join(""),d();let k=R=>s.children[R],H=R=>k(R).setAttribute("aria-label",k(R).classList.contains("up")?u(_[R]):`\u7B2C ${R+1} \u679A\uFF0C\u84CB\u8457`),tt=()=>{if(o){let R=(B,V,O,K)=>`<div class="pl ${K}${P===V&&x?" cur":""}">${n.mini(O)}<span><b>${ue(u(B))}</b><small class="ct">${y[V]} \u5C0D</small></span></div>`;e.innerHTML=R(a,0,l,"")+R(c,1,c,"r"),e.firstChild.after(on())}else e.innerHTML=`<div class="cnt sm"><span><b class="tm">0.0</b><small>\u79D2</small></span><span><b>${C}<i>\uFF0F${h}</i></b><small>\u914D\u5C0D</small></span></div>`,e.append(on()),Q()},Q=()=>{let R=Lt(".tm",e);if(R&&x){let B=(performance.now()-x)/1e3;R.textContent=B<60?B.toFixed(1):`${Math.floor(B/60)}:${String(Math.floor(B%60)).padStart(2,"0")}`}},ut=(R,B)=>{k(R).classList.toggle("up",B),H(R),Rt("clink",B?.35:.12)};if(tt(),await le(be?100:500),!m()||(i("\u5148\u770B\u4E00\u773C","tip"),[...s.children].forEach((R,B)=>R.classList.add("up")),await le(1100+h*60),!m())||([...s.children].forEach(R=>R.classList.remove("up")),i(""),await le(450),!m()))return;x=performance.now(),o||(U=setInterval(Q,100)),L=!1,tt(),o&&i("\u63DB\u6211","tip");let it=()=>{let R=(performance.now()-x)/1e3;clearInterval(U);let B=!o||y[0]>y[1],V=o&&y[0]===y[1];setTimeout(()=>{m()&&(B&&(n.burst(),Rt("win")),t.card(`<div class="bw">${n.mini(B||V?l:c)}</div><h2>${o?V?"\u5E73\u624B":B?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86":Hx(R)}</h2><p>${o?`${ue(u(a))} <b>${y[0]}\uFF1A${y[1]}</b> ${ue(u(c))}`:`${Mh[r][0]}\uFF0C${h} \u5C0D\u90FD\u627E\u5230\u4E86\uFF0C\u7FFB\u4E86 ${S} \u6B21`}</p>${o?"":n.score("pair"+r,R)}<button type="button" class="gv">\u518D\u73A9\u4E00\u6B21</button><button type="button" class="nx2">\u63DB\u96E3\u5EA6</button>`,!0),Lt(".gv",t.set).onclick=()=>{t.card(""),p()},Lt(".nx2",t.set).onclick=g)},800)},j=async R=>{if(k(R).classList.contains("up")||(ut(R,!0),I.set(R,_[R]),E.push(R),E.length<2))return;L=!0,S++;let[V,O]=E;if(E=[],_[V]===_[O]){if(await le(330),!m())return;for(let K of[V,O])k(K).classList.add("ok"),I.delete(K);if(Rt("up",.7,C%12),we(15),C++,y[P]++,tt(),C===h)return it();P?await D():L=!1}else{if(await le(o?950:700),!m())return;if(ut(V,!1),ut(O,!1),o)if(P=1-P,tt(),P){if(i(`${ue(u(c))} \u7FFB\u5E63`,"tip"),await le(600),!m())return;await D()}else i("\u63DB\u6211","tip"),L=!1;else L=!1}},D=async()=>{if(!m())return;L=!0;let R=[.35,.5,.62,.7][r],B=[...s.children].map((Y,nt)=>nt).filter(Y=>!k(Y).classList.contains("up")),V=B.filter(Y=>I.has(Y)&&Math.random()<R),O={},K=null,et=null;for(let Y of V){if(O[_[Y]]!==void 0){K=O[_[Y]],et=Y;break}O[_[Y]]=Y}K===null&&(K=Ke(B.filter(nt=>!I.has(nt)))[0]??Ke(B)[0],et=V.find(nt=>nt!==K&&_[nt]===_[K])??Ke(B.filter(nt=>nt!==K&&!I.has(nt)))[0]??Ke(B.filter(nt=>nt!==K))[0]),await le(500),m()&&(await j(K),await le(650),m()&&await j(et))};s.onclick=R=>{let B=R.target.closest("button");!B||L||P||j(+B.dataset.i)}}let g=()=>{f++,c=Ke(n.hosts.filter(v=>v.no!==n.me))[0].no,wn(t,n,{title:"\u7FFB\u5E63\u914D\u5C0D",text:"\u4E00\u6B21\u7FFB\u5169\u679A\uFF0C\u628A\u4E00\u6A23\u7684\u786C\u5E63\u627E\u51FA\u4F86\u3002\u958B\u59CB\u524D\u6703\u5148\u4EAE\u4E00\u4E0B\uFF0C\u770B\u6E05\u695A\u518D\u8A18\u3002",perk:"\u81EA\u5DF1\u7684\u90A3\u4E00\u5C0D\u6703\u63DB\u6210\u96B1\u85CF\u7248\u5716\u6848",label:"\u958B\u59CB",extra:`<div class="seg two" role="group" aria-label="\u73A9\u6CD5" data-q="m"><button type="button" data-v="0" aria-pressed="${!o}">\u81EA\u5DF1\u6311\u6230</button><button type="button" data-v="1" aria-pressed="${o}">\u8DDF\u96FB\u8166\u5C0D\u6C7A</button></div><div class="seg four" role="group" aria-label="\u96E3\u5EA6" data-q="l">${Mh.map(([v,m],h)=>`<button type="button" data-v="${h}" aria-pressed="${h===r}">${v}<small>${Math.min(m,n.hosts.length)} \u5C0D</small></button>`).join("")}</div>`,async go(v){return a=v,l=ln(n,a),c===a&&(c=Ke(n.hosts.filter(m=>m.no!==a))[0].no),He("mg-pair-lv",String(r)),p}}),t.set.querySelectorAll(".seg").forEach(v=>v.onclick=m=>{let h=m.target.closest("button");h&&(v.dataset.q==="m"?o=h.dataset.v==="1":r=+h.dataset.v,v.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===h))))})};g()}var Gx=.42,Wx=.1,_n=6.2,Xx=8.6;function Nf(n){let t=an("\u8A31\u9858\u6C60");if(!t)return;let{hud:e,say:i}=t,s=null,r,o,a="",l=null,c,f,u,d=[],p=0,g=()=>{s=xn(t,n,{R:Gx,T:Wx,floor:-1.9,light:[-3,20,5],cone:.5,seg:56});let{sc:y,gold:I}=s;y.background.set("#05140f");let E=new Be({color:"#2b5a49",roughness:.55,clearcoat:.35}),L=new ne({color:"#0d3529",roughness:.9}),P=new zt(new We(_n,80),L);P.rotation.x=-Math.PI/2,P.position.y=-1.15,P.receiveShadow=!0,y.add(P);let x=new zt(new Cn([[_n,-1.2],[_n,.12],[_n+.1,.3],[_n+.75,.34],[_n+.86,.2],[_n+.86,-.05],[_n+.62,-.2],[_n+.7,-1.9]].map(R=>new St(...R)),96),E);x.castShadow=x.receiveShadow=!0,y.add(x);for(let[R,B]of[[_n+.12,.33],[_n+.8,.31]]){let V=new zt(new Me(R,.045,10,120),I);V.rotation.x=Math.PI/2,V.position.y=B,y.add(V)}for(let R=0;R<30;R++){let B=R/30*Math.PI*2,V=new zt(new Ze(.085,16,12),I);V.position.set(Math.cos(B)*(_n+.45),.36,Math.sin(B)*(_n+.45)),y.add(V)}let S=new Qt;S.position.z=-1.4,y.add(S);let C=new zt(new Cn([[.5,-1.2],[.42,-.2],[.62,.25],[1.35,.62],[1.62,.98],[1.56,1.02],[1.25,.78],[0,.72]].map(R=>new St(...R)),64),E);C.castShadow=C.receiveShadow=!0,S.add(C);let U=new zt(new Me(1.59,.05,10,80),I);U.rotation.x=Math.PI/2,U.position.y=1,S.add(U);let k=si("3",!1);k.position.y=.66,k.scale.setScalar(.92),k.rotation.y=-.2,S.add(k);let H=new ss("#ffdf9a",14,9,1.6);H.position.set(0,2.2,1.6),S.add(H);for(let R=0;R<34;R++){let B=Math.random()*6.28,V=1.9+Math.random()*(_n-2.4),O=new zt(new Yt(.2,.2,.05,24),I);O.position.set(Math.cos(B)*V,-1.1,Math.sin(B)*V),O.rotation.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.3),y.add(O)}c=new Xn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},k:{value:Array.from({length:12},()=>new Ee(0,0,-99,0))},e:{value:new X}},vertexShader:"varying vec3 p;void main(){vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 p;uniform float t;uniform vec4 k[12];uniform vec3 e;
vec2 g(vec2 q){vec2 s=vec2(0.);for(int i=0;i<4;i++){float a=float(i)*1.7+.4,f=1.3+float(i)*.9;vec2 d=vec2(cos(a),sin(a));s+=d*cos(dot(q,d)*f+t*(.8+float(i)*.35))*.022;}
for(int i=0;i<12;i++){float a=t-k[i].z;if(a>0.&&a<5.){vec2 d=q-k[i].xy;float r=length(d)+.001,x=r-a*1.75;s+=d/r*sin(x*7.)*exp(-x*x*2.6)*k[i].w*exp(-a*.85)*.5;}}return s;}
void main(){vec2 s=g(p.xz);vec3 n=normalize(vec3(-s.x,1.,-s.y)),v=normalize(e-p),r=reflect(-v,n);float f=.06+.94*pow(1.-max(dot(n,v),0.),4.);vec3 sky=mix(vec3(.02,.085,.065),vec3(.10,.27,.21),smoothstep(0.,.9,r.y));vec3 l=normalize(vec3(-.35,.8,-.55));float sp=pow(max(dot(r,l),0.),110.)*1.6+pow(max(dot(r,normalize(vec3(.5,.7,-.5))),0.),220.)*1.3;float d=length(p.xz-vec2(0.,-1.4));vec3 c=mix(vec3(.02,.15,.115),sky,f*.8+.15)+vec3(1.,.82,.5)*(sp+.10*exp(-d*.55)+length(s)*.32);gl_FragColor=vec4(c,.62+f*.3+sp*.3);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});let tt=new zt(new We(_n+.02,96),c);tt.rotation.x=-Math.PI/2,tt.renderOrder=2,y.add(tt);let Q=220,ut=new Float32Array(Q*3).fill(-99),it=new ke;it.setAttribute("position",new je(ut,3));let j=new mi(it,new ni({color:"#d9f3e4",size:.075,transparent:!0,opacity:.9,depthWrite:!1,blending:kn}));j.frustumCulled=!1,j.renderOrder=3,y.add(j),u={q:Array(Q).fill(null),i:0,go(R,B,V,O=1,K=.02){be&&(V=Math.min(V,8));for(let et=0;et<V;et++){let Y=Math.random()*6.28,nt=(.4+Math.random()*1.3)*O;this.q[this.i]=[Math.cos(Y)*nt,(1.6+Math.random()*2.6)*O,Math.sin(Y)*nt],ut.set([R,K,B],this.i*3),this.i=(this.i+1)%Q}},tick(R){this.q.forEach((B,V)=>{if(B){B[1]-=9*R;for(let O=0;O<3;O++)ut[V*3+O]+=B[O]*R;ut[V*3+1]<0&&(this.q[V]=null,ut[V*3+1]=-99)}}),it.attributes.position.needsUpdate=!0}},f=s.mk(),s.fit=(R,B)=>{let V=Math.tan(R.fov*Math.PI/360);if(B<1){let O=Math.max(17.5,4.1/(V*B));R.position.set(0,O*.66,.4+O*.75),R.lookAt(0,.5,.4)}else R.position.set(0,8.4,14.2),R.lookAt(0,.6,.6)};let D=0;s.each=(R,B)=>{if(c.uniforms.t.value=B,c.uniforms.e.value.copy(s.cam.position),u.tick(R),D-=R,D<0){D=.09;let V=Math.random()*6.28;u.go(Math.cos(V)*1.55,-1.4+Math.sin(V)*1.55,1,.32,.98),Math.random()<.25&&v(Math.cos(V)*1.8,-1.4+Math.sin(V)*1.8,.1)}l&&l(R,B)}},v=(y,I,E)=>{let L=c.uniforms;L.k.value[p].set(y,-I,L.t.value,E),L.k.value[p].y=I,p=(p+1)%12},m=()=>{e.innerHTML=`<div class="ask"><small>\u6211\u7684\u9858\u671B</small><b>${ue(a)}</b></div>`,e.append(on())},h=()=>{m(),f.visible=!0,f.wear(o),i("\u5C0D\u8457\u6C60\u5B50\u5F80\u4E0A\u6ED1\uFF0C\u628A\u786C\u5E63\u6295\u51FA\u53BB","tip","\u6ED1\u5F97\u8D8A\u5FEB\uFF0C\u6C34\u9762\u8DF3\u8D8A\u591A\u4E0B");let y=new X(0,2.55,Xx-.4);l=(C,U)=>{f.position.set(0,y.y+Math.sin(U*1.7)*.07,y.z),f.rotation.set(1,Math.sin(U*.9)*.3,0)};let I=null,E=0,L=0,P=[],x=t.cv,S=()=>{x.onpointerdown=x.onpointermove=x.onpointerup=x.onpointercancel=null,t.D.onkeydown=null};x.onpointerdown=C=>{I=C.pointerId,E=C.clientX,L=C.clientY,P=[[performance.now(),E,L]]},x.onpointermove=C=>{C.pointerId===I&&(P.push([performance.now(),C.clientX,C.clientY]),P.length>9&&P.shift())},x.onpointercancel=()=>{I=null},x.onpointerup=C=>{if(C.pointerId!==I)return;I=null,P.push([performance.now(),C.clientX,C.clientY]);let U=P[P.length-1],k=P.find(it=>U[0]-it[0]<130)||P[0],H=Math.max(16,U[0]-k[0]),tt=(k[2]-U[2])/H/innerHeight*1e3,Q=U[1]-E,ut=L-U[2];if(ut<30){i("\u5F80\u4E0A\u6ED1\uFF0C\u628A\u786C\u5E63\u6295\u51FA\u53BB","tip");return}S(),b(Math.max(.05,Math.min(1,tt/3.2)),Math.max(-.32,Math.min(.32,Math.atan2(Q,ut)*.6)))},t.D.onkeydown=C=>{(C.key===" "||C.key==="Enter")&&!C.repeat&&!C.target.closest("button")&&(C.preventDefault(),S(),b(.4+Math.random()*.6,(Math.random()-.5)*.3))}};async function b(y,I){i(""),we(12);let E=Math.max(0,Math.min(9,Math.floor(y*6.2+Math.random()*2.6-.5))),L=I||(Math.random()-.5)*.1,P=[],x=f.position.x,S=f.position.z,C=E?3.1:4.6+y,U=[Math.sin(L*2.2),-Math.cos(L*2.2)],k=f.position.clone();for(let K=0;K<=E;K++){let et=x+U[0]*C,Y=S+U[1]*C;if(Math.hypot(et,Y+1.4)<2.1){let nt=et>=0?1:-1;et=nt*2.3,U=[nt*.55,-.83]}if(Math.hypot(et,Y)>_n-.6){let nt=(_n-.8)/Math.hypot(et,Y);et*=nt,Y*=nt;let ht=Math.hypot(et,Y),xt=[et/ht,Y/ht],yt=U[0]*xt[0]+U[1]*xt[1];U=[U[0]-1.7*yt*xt[0],U[1]-1.7*yt*xt[1]]}P.push([et,Y]),x=et,S=Y,C=Math.max(.75,C*.76)}let H=0,tt=0,Q=k.y,ut=k.x,it=k.z,j=.62;if(await new Promise(K=>{t.gone.push(K),l=et=>{tt=Math.min(1,tt+et/j);let Y=P[H],nt=H?Math.max(.22,1.05*Math.pow(.8,H)):1.1;f.position.set(ut+(Y[0]-ut)*tt,Q*(1-tt)+nt*4*tt*(1-tt),it+(Y[1]-it)*tt),f.rotation.set(.22*(H<E?1:1+tt*2),f.rotation.y+19*et,.1),tt===1&&(v(Y[0],Y[1],H<E?.5:1),u.go(Y[0],Y[1],H<E?14:46,H<E?.75:1.25),Rt(H<E?"up":"slam",H<E?.55:.4,H),H<E&&(Rt("clink",.2),i(`${H+1} \u4E0B`,"good")),we(H<E?10:25),[ut,it]=Y,Q=0,tt=0,j=Math.max(.2,H?j*.86:.44),H++===E&&(l=null,K()))}}),!t.alive)return;let D=P[P.length-1],R=0,B=f;f=s.mk(o),f.visible=!1,d.push(B),l=K=>{R=Math.min(1,R+K/1.5),B.position.set(D[0]+Math.sin(R*7)*.12,-1.07*R,D[1]),B.rotation.set(Math.sin(R*8)*.5*(1-R),B.rotation.y+2*K*(1-R),0),R===1&&(l=null)};let V=document.createElement("p");V.className="wsh",V.setAttribute("aria-hidden","true");let O=new X(D[0],.2,D[1]).project(s.cam);V.style.left=Math.max(90,Math.min(innerWidth-90,(O.x+1)/2*innerWidth))+"px",V.style.top=(1-O.y)/2*innerHeight+"px",V.innerHTML=[...a].map((K,et)=>`<span style="--i:${et};--r:${(Math.random()-.5).toFixed(2)}">${ue(K)}</span>`).join(""),t.D.append(V),setTimeout(()=>V.remove(),5200),i(E?`\u8DF3\u4E86 ${E} \u4E0B`:"\u64B2\u901A\uFF01",E>4?"good":""),E>4&&(n.burst(),Rt("win",.6)),await le(be?900:3e3),t.alive&&(i("\u9858\u671B\u6295\u9032\u6C60\u5B50\u88E1\u4E86","mid"),t.set.hidden=!1,t.set.innerHTML=`<div class="bx2 low"><p>${E?`\u786C\u5E63\u5728\u6C34\u9762\u8DF3\u4E86 <b>${E}</b> \u4E0B`:"\u786C\u5E63\u76F4\u63A5\u6C89\u4E0B\u53BB\u4E86\uFF0C\u6ED1\u5FEB\u4E00\u9EDE\u6703\u8DF3\u8D77\u4F86"}</p>${n.score("wish",E)}<button type="button" class="gv">\u518D\u6295\u4E00\u679A</button><button type="button" class="nx2">\u63DB\u4E00\u500B\u9858\u671B</button></div>`,Lt(".gv",t.set).onclick=()=>{t.card(""),h()},Lt(".nx2",t.set).onclick=()=>{t.card(""),_()})}let _=()=>{l=null,wn(t,n,{title:"\u8A31\u9858\u6C60",text:"\u5BEB\u4E0B\u9858\u671B\uFF0C\u628A\u81EA\u5DF1\u7684\u786C\u5E63\u6295\u9032\u6C60\u5B50\u3002\u9858\u671B\u53EA\u6709\u81EA\u5DF1\u770B\u5F97\u5230\uFF0C\u4E0D\u6703\u5B58\u4E0B\u4F86\u3002",extra:'<div class="who"><input type="text" maxlength="30" placeholder="\u4F8B\u5982\uFF1A\u9019\u500B\u6708\u5834\u5834\u6EFF\u5718" aria-label="\u6211\u7684\u9858\u671B" autocomplete="off"></div>',perk:"\u6295\u9032\u53BB\u66F4\u6709\u4EFD\u91CF",label:"\u8A31\u9858",first(y){return a=Lt("input",t.set).value.trim(),a||(y.textContent="\u8ACB\u5148\u5BEB\u4E0B\u9858\u671B\u3002"),!!a},async go(y){return r=y,o=ln(n,y),s||g(),await Promise.all([s.load(o),s.load("b")]),h}}),Lt("input",t.set).onkeydown=y=>{y.key==="Enter"&&!y.isComposing&&(y.preventDefault(),Lt(".gv",t.set).click())}};_()}var go=new X;function Yn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;go.copy(t),go[i]=0,go.normalize();let c=.5*o/(o+a),f=1-go.angleTo(n)/l;return Math.sign(go[e])===1?f*c:a/(o+a)+c+c*(1-f)}var zs=class extends te{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new X,l=new X,c=new X(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,g=new X,v=.5/s;for(let m=0,h=0;m<f.length;m+=3,h+=2)switch(a.fromArray(f,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),f[m+0]=c.x*Math.sign(a.x)+l.x*r,f[m+1]=c.y*Math.sign(a.y)+l.y*r,f[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[h+0]=Yn(g,l,"z","y",r,i),d[h+1]=1-Yn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[h+0]=1-Yn(g,l,"z","y",r,i),d[h+1]=1-Yn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[h+0]=1-Yn(g,l,"x","z",r,t),d[h+1]=Yn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[h+0]=1-Yn(g,l,"x","z",r,t),d[h+1]=1-Yn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[h+0]=1-Yn(g,l,"x","y",r,t),d[h+1]=1-Yn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[h+0]=Yn(g,l,"x","y",r,t),d[h+1]=1-Yn(g,l,"y","x",r,e);break}}};var qe={x:22,z:17},li=.5,Ns=.12,qx=7.3,xo=(n,t,e,i,s,r,o=.5)=>[-1,1].flatMap(a=>[-1,1].map(l=>[n+"\u8173",t+a*(i/2-o),e+l*(s/2-o),o,o,0,r])),vo=[["\u6C99\u767C",0,-13.5,16,6.4,1.5,4.4],["\u6C99\u767C\u80CC",0,-15.8,16,1.8,1.5,8.4],["\u6C99\u767C\u624B",-7.3,-13.5,1.5,6.4,1.5,6],["\u6C99\u767C\u624B",7.3,-13.5,1.5,6.4,1.5,6],...xo("\u6C99\u767C",0,-13.5,16,6.4,1.5),["\u55AE\u6905",14.6,-8,7,7,1.4,4.2],["\u55AE\u6905\u80CC",17.4,-8,1.5,7,1.4,8],["\u55AE\u6905\u624B",14.6,-10.9,7,1.2,1.4,5.6],["\u55AE\u6905\u624B",14.6,-5.1,7,1.2,1.4,5.6],...xo("\u55AE\u6905",14.6,-8,7,7,1.4),["\u8336\u51E0",0,-2.6,9.6,4.8,3,3.4],...xo("\u8336\u51E0",0,-2.6,9.6,4.8,3),["\u96FB\u8996\u6AC3",0,15,15,3.6,.62,4.2],["\u96FB\u8996",0,15.6,11.5,.5,4.2,10.8],...xo("\u96FB\u8996\u6AC3",0,15,15,3.6,.62,.7),["\u77EE\u6AC3",20.2,7,3.4,9,.62,6],...xo("\u77EE\u6AC3",20.2,7,3.4,9,.62,.6),["\u66F8\u6AC3",-20.2,-7,3.4,11,0,15],["\u908A\u684C",20,-15,3.4,3.4,4.8,5.2],["\u908A\u684C\u67F1",20,-15,.7,.7,0,4.8],["\u908A\u684C\u5E95",20,-15,2.2,2.2,0,.2],["\u76C6\u683D",-19.6,-15,3,3,0,3],["\u7ACB\u71C8",10.4,-15.2,1.9,1.9,0,.3],["\u7ACB\u71C8\u67F1",10.4,-15.2,.3,.3,.3,12],["\u7D19\u7BB1",-18.8,12.6,.2,5.2,0,4],["\u7D19\u7BB1",-16.2,10.1,5.4,.2,0,4],["\u7D19\u7BB1",-16.2,15.1,5.4,.2,0,4],["\u7D19\u7BB1",-16.2,12.6,5.4,5.2,4,4.2],["\u66F8",11.8,12.8,3.4,2.6,0,.75],["\u66F8",12,12.7,2.8,2.1,.75,1.4],["\u62D6\u978B",-11.9,-13,1.5,3.4,0,.6],["\u62D6\u978B",-9.9,-12.7,1.5,3.4,0,.6]].map(([n,t,e,i,s,r,o])=>({n,x0:t-i/2,x1:t+i/2,z0:e-s/2,z1:e+s/2,y0:r,y1:o})),Sn=[{n:"\u6C99\u767C\u5E95\u4E0B",x:0,z:-13.5,w:16.4,d:6.8,a:[-5.5,-7],b:[5.5,-7],f:[0,-1]},{n:"\u55AE\u6905\u5E95\u4E0B",x:14.8,z:-8,w:7.6,d:7.4,a:[7.6,-9.6],b:[7.6,-6.4],f:[1,0]},{n:"\u8336\u51E0\u5E95\u4E0B",x:0,z:-2.6,w:10,d:5.2,a:[-3,3.2],b:[3,3.2],f:[0,-1]},{n:"\u96FB\u8996\u6AC3\u5E95\u4E0B",x:0,z:15,w:15.4,d:4,a:[-5.5,9.9],b:[5.5,9.9],f:[0,1]},{n:"\u77EE\u6AC3\u5E95\u4E0B",x:20.2,z:7,w:3.8,d:9.4,a:[15,4.4],b:[15,9.6],f:[1,0]},{n:"\u7D19\u7BB1\u88E1\u9762",x:-16.2,z:12.6,w:5.8,d:5.6,a:[-10.4,12],b:[-10.4,13.2],f:[-1,0]},{n:"\u908A\u684C\u5E95\u4E0B",x:20,z:-15,w:3.8,d:3.8,a:[14.6,-14.6],b:[15.4,-13.6],f:[1,0]}],yo=n=>Sn.findIndex(t=>Math.abs(n.x-t.x)<t.w/2&&Math.abs(n.z-t.z)<t.d/2&&n.y<1),Eh=(n,t,e,i)=>t>n.x0-i&&t<n.x1+i&&e>n.z0-i&&e<n.z1+i,Fi=(n,t,e,i=.3)=>{let s=99;for(let r of vo)r.y0>e+.01&&Eh(r,n,t,i)&&(s=Math.min(s,r.y0-e));return s};function Cr(n,t){let e=1,i=[t[0]-n[0],t[1]-n[1],t[2]-n[2]];for(let s of vo){let r=0,o=e,a=!0;for(let[l,c,f]of[[0,s.x0,s.x1],[1,s.y0,s.y1],[2,s.z0,s.z1]]){if(Math.abs(i[l])<1e-6){if(n[l]<c||n[l]>f){a=!1;break}continue}let u=(c-n[l])/i[l],d=(f-n[l])/i[l];if(u>d&&([u,d]=[d,u]),r=Math.max(r,u),o=Math.min(o,d),r>o){a=!1;break}}a&&r<e&&(e=r)}return e}var $x=7.6,Yx=3,Zx=6.4,Kx=18,Ff=.24,Ba=(n,t)=>({x:n,z:t,y:0,vx:0,vy:0,vz:0,stand:0,h:Ns,face:1,flip:0,air:!1,yaw:0,roll:0,noise:0,still:0,near:null,big:1});function Oa(n,t,e=0,i=0,s=0,r=!1){n.noise=0;let o=Fi(n.x,n.z,n.y)<2*li*n.big+.04;n.flip>0&&(n.flip=Math.max(0,n.flip-t),s=0);let a=Math.hypot(e,i)||1,l=s>.72&&!o,c=l?$x*(n.fast?1.08:1):Yx*Math.min(1,s*1.5),f=n.air?2.2:l?6:9,u=1-Math.exp(-f*t);n.vx+=((s?e/a*c:0)-n.vx)*u,n.vz+=((s?i/a*c:0)-n.vz)*u;let d=Math.hypot(n.vx,n.vz);n.stand+=((l||d>4&&!o?1:0)-n.stand)*(1-Math.exp(-(o?30:11)*t)),o&&n.stand<.5&&(n.stand=0),n.h=Ns+(2*li*n.big-Ns)*(n.stand>.4?1:0),r&&!n.air&&!n.flip&&(n.vy=Zx,n.air=!0),n.vy-=Kx*t,n.y+=n.vy*t,n.x+=n.vx*t,n.z+=n.vz*t;let p=li*.86*n.big,g=0;for(let v=0;v<2;v++)for(let m of vo){if(n.y>=m.y1-Ff||n.y+n.h<=m.y0)continue;let h=Math.max(m.x0,Math.min(n.x,m.x1)),b=Math.max(m.z0,Math.min(n.z,m.z1)),_=n.x-h,y=n.z-b,I=Math.hypot(_,y);if(!(I>=p)){if(m.y0>.4&&n.y<m.y0&&n.h>1&&n.vy>0&&I<.01){n.y=m.y0-n.h,n.vy=0;continue}if(I>.001){n.x=h+_/I*p,n.z=b+y/I*p;let E=(n.vx*_+n.vz*y)/I;E<0&&(n.vx-=E*_/I,n.vz-=E*y/I)}else{let E=[[n.x-m.x0,-1,0],[m.x1-n.x,1,0],[n.z-m.z0,0,-1],[m.z1-n.z,0,1]].sort((L,P)=>L[0]-P[0])[0];n.x+=E[1]*(E[0]+p),n.z+=E[2]*(E[0]+p)}}}n.x=Math.max(-qe.x+p,Math.min(qe.x-p,n.x)),n.z=Math.max(-qe.z+p,Math.min(qe.z-p,n.z));for(let v of vo)Eh(v,n.x,n.z,p*.5)&&(v.y1<=n.y+Ff+Math.max(0,-n.vy*t)?g=Math.max(g,v.y1):n.vy>0&&v.y0>=n.y&&n.y+n.h>v.y0&&(n.vy=0,n.y=v.y0-n.h));if(n.y<=g?(n.air&&n.vy<-3&&(n.noise=Math.max(n.noise,.8),n.land=!0),n.y=g,n.vy=0,n.air=!1):n.y>g+.05&&(n.air=!0),d>.3&&(s||d>1)){let m=Math.atan2(n.vx,n.vz)-n.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),n.turn=m,n.yaw+=m*(1-Math.exp(-14*t))}else n.turn=0;return n.roll+=d*t/(li*n.big),n.stand>.5&&d>4&&!n.air&&(n.noise=Math.max(n.noise,.55)),n.still=d<.35?n.still+t:0,n}var Ae=qe.x*2,Ni=qe.z*2,Vf=(n,t,e)=>{let i=new Uint8Array(Ae*Ni);for(let s=0;s<Ae;s++)for(let r=0;r<Ni;r++){let o=s-qe.x+.5,a=r-qe.z+.5;i[r*Ae+s]=Math.abs(o)>qe.x-n||Math.abs(a)>qe.z-n||vo.some(l=>l.y0<e&&l.y1>t&&Eh(l,o,a,n))?1:0}return i},jx=n=>{let t=Math.floor(6+qe.z)*Ae+Math.floor(5+qe.x),e=new Uint8Array(Ae*Ni),i=[t];for(e[t]=1;i.length;){let s=i.pop(),r=s%Ae,o=Math.floor(s/Ae);for(let[a,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=r+a,f=o+l,u=f*Ae+c;c<0||f<0||c>=Ae||f>=Ni||n[u]||e[u]||(e[u]=1,i.push(u))}}return n.map((s,r)=>s||!e[r]?1:0)},Qx=jx(Vf(1.9,.7,11)),Of=Vf(.55,.3,.5),ka=(n,t)=>[Math.max(0,Math.min(Ae-1,Math.floor(n+qe.x))),Math.max(0,Math.min(Ni-1,Math.floor(t+qe.z)))],kf=(n,t,e)=>{let[i,s]=ka(t,e);if(!n[s*Ae+i])return[t,e];let r=null,o=1e9;for(let a=0;a<Ae*Ni;a++)if(!n[a]){let l=a%Ae-qe.x+.5,c=Math.floor(a/Ae)-qe.z+.5,f=(l-t)**2+(c-e)**2;f<o&&(o=f,r=[l,c])}return r},Jx=(n,t,e)=>{let i=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.ceil(i*2);for(let r=0;r<=s;r++){let[o,a]=ka(t[0]+(e[0]-t[0])*r/(s||1),t[1]+(e[1]-t[1])*r/(s||1));if(n[a*Ae+o])return!1}return!0};function Sh(n,t,e,i,s){let r=kf(n,t,e),o=kf(n,i,s),[a,l]=ka(...r),[c,f]=ka(...o),u=l*Ae+a,d=f*Ae+c,p=new Float32Array(Ae*Ni).fill(1e9),g=new Int32Array(Ae*Ni).fill(-1),v=[u];p[u]=0;let m=y=>Math.hypot(y%Ae-c,Math.floor(y/Ae)-f);for(;v.length;){let y=0;for(let P=1;P<v.length;P++)p[v[P]]+m(v[P])<p[v[y]]+m(v[y])&&(y=P);let I=v.splice(y,1)[0];if(I===d)break;let E=I%Ae,L=Math.floor(I/Ae);for(let P=-1;P<2;P++)for(let x=-1;x<2;x++){if(!P&&!x)continue;let S=E+P,C=L+x;if(S<0||C<0||S>=Ae||C>=Ni||n[C*Ae+S]||n[L*Ae+S]||n[C*Ae+E])continue;let U=C*Ae+S,k=p[I]+Math.hypot(P,x);k<p[U]-1e-6&&(p[U]>1e8&&v.push(U),p[U]=k,g[U]=I)}}if(g[d]<0&&d!==u)return[];let h=[];for(let y=d;y!==u&&y>=0;y=g[y])h.unshift([y%Ae-qe.x+.5,Math.floor(y/Ae)-qe.z+.5]);h.length&&(h[h.length-1]=o);let b=[],_=r;for(let y=0;y<h.length;){let I=y;for(let E=h.length-1;E>y;E--)if(Jx(n,_,h[E])){I=E;break}b.push(h[I]),_=h[I],y=I+1}return b}var ai=(n,t)=>n+Math.random()*(t-n),Th=(n,t,e)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n))*e,Ah=(n,t)=>({x:n,z:t,yaw:Math.PI/2,head:0,v:0,st:"look",t:1.2,way:[],m:0,see:!1,hunt:null,last:null,zone:null,vac:!1,vt:0,hx:0,hz:0,suck:!1,nag:0,camp:Sn.map(()=>0),time:0,ev:[]}),tv=n=>1+Math.min(1,n/110);function Bf(n,t,e=27){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s);if(r>e)return 0;let o=Math.atan2(i,s)-n.yaw-n.head,a=Math.abs(Math.atan2(Math.sin(o),Math.cos(o)));if(a>.95&&r>2.6||n.st==="vac"&&a>.5&&r>5)return 0;let l=t.y+t.h*.75;return Cr([n.x,qx,n.z],[t.x,l,t.z])>.985?1:0}var us=(n,t,e)=>{n.way=Sh(Qx,n.x,n.z,t,e)},Ar=(n,t,e)=>{if(!n.way.length)return n.v+=(0-n.v)*Math.min(1,t*8),!0;let[i,s]=n.way[0],r=i-n.x,o=s-n.z,a=Math.hypot(r,o);if(a<.35)return n.way.shift(),!n.way.length;let l=Math.atan2(r,o),c=Math.abs(Math.atan2(Math.sin(l-n.yaw),Math.cos(l-n.yaw)));n.yaw=Th(n.yaw,l,1-Math.exp(-6*t)),n.v+=(e*(c>1?.25:1)-n.v)*Math.min(1,t*5);let f=Math.min(a,n.v*t);return n.x+=r/a*f,n.z+=o/a*f,!1},nn=(n,t,e=0)=>{n.st=t,n.t=e,t!=="vac"&&t!=="chase"&&(n.suck=!1),n.ev.push(t)};function Ch(n,t,e,i,s=18){if(n.time<2||n.see||!["walk","look"].includes(n.st)||Math.hypot(t-n.x,e-n.z)>s)return 0;n.fool=(n.fool||0)+1;let r=n.fool>2.4;return r&&(n.fool=0),n.last=r?[i.x,i.z]:[t,e],n.way=[],nn(n,"hear",.5),r?2:1}var bh=9,wh=2.5;function Hf(n,t,e,i=[]){n.time+=t,n.fool=Math.max(0,(n.fool||0)-t/14);let s=tv(n.time),r=Math.hypot(e.x-n.x,e.z-n.z),o=yo(e),a=v=>{n.zone=v,n.way=[],n.vac?(us(n,...l(Sn[v])),nn(n,"carry")):(us(n,17.4,-1.2),nn(n,"fetch"))},l=v=>Math.hypot(v.a[0]-n.x,v.a[1]-n.z)<Math.hypot(v.b[0]-n.x,v.b[1]-n.z)?v.a:v.b;for(let v=0;v<Sn.length;v++)n.camp[v]=Math.max(0,n.camp[v]+(v===o?t:-t*.35));!n.spot||Math.hypot(e.x-n.spot[0],e.z-n.spot[1])>4?n.spot=[e.x,e.z,0]:n.spot[2]+=t,["walk","look"].includes(n.st)&&n.time>wh&&(o>=0&&n.camp[o]>bh/s?a(o):o<0&&n.spot[2]>bh*1.3/s&&!(n.nag>0)&&(n.last=[e.x,e.z],n.way=[],n.nag=3,nn(n,"hear",.45))),n.nag-=t;let c=Bf(n,e)||(o<0&&n.spot[2]>bh*2/s&&r<13&&Fi(e.x,e.z,e.y,.1)>=6?1:0);n.see=!!c;let f=n.st==="chase"||n.st==="grab";if(c){let v=e.still>.4?.42:e.stand>.5?1.15:.6,m=e.face<0?.55:1;n.m=Math.min(1,n.m+t*(n.time<wh?.3:2.2)*s*Math.max(.28,Math.min(1.2,1.3-r/20))*v*m)}else n.m=Math.max(0,n.m-t*(f?.06:.2));let u=["fetch","carry","vac"].includes(n.st)&&n.zone===o;if(n.st!=="chase"&&n.st!=="spot"&&n.st!=="grab"&&!u&&n.m>=1?(n.by=0,n.hunt=e,n.last=[e.x,e.z],n.way=[],nn(n,"spot",Math.max(.3,.55/s))):(n.st==="walk"||n.st==="look"||n.st==="check")&&n.time>wh&&e.noise&&r<(e.noise>.7?18:13)&&!c?(n.last=[e.x,e.z],n.way=[],n.st==="check"?us(n,...n.last):nn(n,"hear",.4)):(n.st==="walk"||n.st==="look")&&n.m>.4&&c&&(n.last=[e.x,e.z],n.way=[],nn(n,"hear",.35)),(n.st==="walk"||n.st==="look")&&n.time>12&&n.camp.every(v=>v<4)){for(let v of i)if(!v.gone&&!v.cover&&Math.hypot(v.x-n.x,v.z-n.z)<11&&Bf(n,v)){n.hunt=v,n.last=[v.x,v.z],n.t2=3,nn(n,"grab",0);break}}let d=(v,m,h=5)=>{n.yaw=Th(n.yaw,Math.atan2(v-n.x,m-n.z),1-Math.exp(-h*t))};n.t-=t;let p=0,g=()=>{let v=ai(-19,19),m=ai(-10,13);if(Math.random()<Math.min(.9,.55+n.time/100)){let h=Math.max(3,7-n.time/15);v=e.x+ai(-h,h),m=e.z+ai(-h,h)}us(n,v,m),nn(n,"walk")};switch(n.st){case"walk":p=Math.sin(n.time*1.3)*.5,Ar(n,t,5.4*s)&&nn(n,"look",ai(.6,1.1)/s);break;case"look":n.v=0,p=Math.sin(n.time*4)*.95,n.t<0&&g();break;case"hear":n.v=0,d(...n.last,7),n.t<0&&(us(n,...n.last),nn(n,"check"));break;case"check":(Ar(n,t,6.2*s)||Math.hypot(n.last[0]-n.x,n.last[1]-n.z)<3.4)&&(n.way=[],nn(n,"look",.7/s));break;case"spot":n.v=0,d(e.x,e.z,9),n.last=[e.x,e.z],n.t<0&&(n.t2=0,n.rt=0,nn(n,"chase"));break;case"chase":{let v=Fi(e.x,e.z,e.y,.1)<6;if(n.suck=n.vac&&!v,c&&!(v&&(r<4.5||n.v<3))?(n.last=[e.x,e.z],n.t2=0):n.t2+=t,n.rt-=t,n.rt<0&&(n.rt=.3,us(n,...n.last)),(Ar(n,t,Math.min(9.7,6.6*s))||r<3)&&d(...n.last,8),n.by=r<11&&!v&&c&&n.v<3?(n.by||0)+t:0,(r<2.3||n.by>(r<4.8?.6:1.8))&&!v&&c&&e.y<5)return"hand";n.t2>1.4&&(n.m=.3,n.ev.push("lost"),o>=0?a(o):(n.way=[],nn(n,"look",.7/s)));break}case"grab":{let v=n.hunt;n.t2-=t,n.rt=(n.rt||0)-t,n.rt<0&&(n.rt=.3,us(n,v.x,v.z)),Ar(n,t,6.8*s);let m=Math.hypot(v.x-n.x,v.z-n.z);v.cover||n.t2<0||v.gone?(n.way=[],nn(n,"look",.5)):m<2.3&&(v.gone=!0,n.way=[],n.ev.push(["got",v]),nn(n,"bend",.8));break}case"bend":n.v=0,n.t<0&&nn(n,"look",.3);break;case"fetch":Ar(n,t,7.5*s)&&(n.vac=!0,us(n,...l(Sn[n.zone])),nn(n,"carry"));break;case"carry":Ar(n,t,6.6*s)&&(n.vt=0,n.arm=3.4,nn(n,"vac",5/s),n.pt=0);break;case"vac":{let v=Sn[n.zone],m=o===n.zone;if(n.vt+=t,n.pt=m?0:n.pt+t,n.pt>.5&&n.vt>.8&&r<16){n.camp[n.zone]=0,n.last=[e.x,e.z],n.way=[],nn(n,"hear",.3);break}let h=Math.min(1,n.vt*s/5),b=(1-Math.cos(h*Math.PI*2))/2,_=(S,C,U)=>Math.max(Math.min(S,C),Math.min(Math.max(S,C),U)),y=m?_(v.a[0],v.b[0],e.x):v.a[0]+(v.b[0]-v.a[0])*b,I=m?_(v.a[1],v.b[1],e.z):v.a[1]+(v.b[1]-v.a[1])*b,E=Math.hypot(y-n.x,I-n.z)||1,L=Math.min(E,(m?4.6:6)*s*t);n.x+=(y-n.x)/E*L,n.z+=(I-n.z)/E*L,n.v=1;let P=m?Math.atan2(e.x-n.x,e.z-n.z):Math.atan2(v.f[0],v.f[1]);n.yaw=Th(n.yaw,P,1-Math.exp(-(m?3:7)*t));let x=m?Math.min(12,Math.hypot(e.x-n.x,e.z-n.z)):4.6+Math.sin(n.vt*3.1)*1.7;n.arm+=Math.max(-5*t,Math.min((2+n.vt*.5)*s*t,x-n.arm)),n.suck=!0,n.t<0&&(!m||n.vt>14)&&(n.suck=!1,n.camp[n.zone]=0,nn(n,"look",.4));break}}if(n.head+=(p-n.head)*(1-Math.exp(-6*t)),n.vac){let v=n.st==="vac"?n.arm:3.2;if(n.hx=n.x+Math.sin(n.yaw)*v,n.hz=n.z+Math.cos(n.yaw)*v,n.reach=v,n.suck){let m=n.hx-e.x,h=n.hz-e.z,b=Math.hypot(m,h);if(b<4.4&&e.y<1.5){let _=(n.st==="chase"?10:19+Math.min(11,n.time/6))*(1-b/4.4);if(e.vx+=m/b*_*t,e.vz+=h/b*_*t,e.pull=1-b/4.4,b<.95)return"vac"}else e.pull=0}else e.pull=0}else e.pull=0;return null}var Gf=(n,t)=>{let e=Sn[t%Sn.length],i=Ba(e.x+ai(-1,1)*e.w*.3,e.z+ai(-1,1)*e.d*.25);return Object.assign(i,{k:n,way:[],t:ai(4,16),cover:!0,gone:!1})};function Wf(n,t,e){if(n.gone)return;if(n.cover=Fi(n.x,n.z,n.y,.1)<6,n.t-=t,n.hurt>0){n.hurt-=t,Oa(n,t);return}let i=e.hunt===n&&e.st==="grab";if(i&&!n.run){n.run=!0;let a=Sn.map(l=>[Math.hypot(l.x-n.x,l.z-n.z),l]).sort((l,c)=>l[0]-c[0])[0][1];n.way=Sh(Of,n.x,n.z,a.x,a.z)}if(i||(n.run=!1),!n.way.length&&n.t<0&&!e.suck){n.t=ai(9,22);let a=Sn[Math.floor(Math.random()*Sn.length)];n.way=Sh(Of,n.x,n.z,a.x+ai(-.35,.35)*a.w,a.z+ai(-.3,.3)*a.d)}let s=0,r=0,o=0;n.way.length&&(s=n.way[0][0]-n.x,r=n.way[0][1]-n.z,Math.hypot(s,r)<.5?n.way.shift():o=n.run?.9:.6),Oa(n,t,s,r,o)}var _o=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Je(i);return s.colorSpace=ge,s.anisotropy=8,s};function Xf(n,t){let e=(x,S={})=>new ne({color:x,roughness:.8,...S}),i=e("#5b3622",{roughness:.55}),s=e("#33201a",{roughness:.6}),r=e("#1f6450",{roughness:.95}),o=e("#2a7a62",{roughness:.95}),a=e("#a5492f",{roughness:.95}),l=e("#bb5a3c",{roughness:.95}),c=e("#ecdcb8"),f=e("#0c1f19",{roughness:.35}),u=e("#2f7a50",{roughness:.7,side:2}),d=e("#b88a55",{roughness:.95,side:2}),p=new Qt;n.add(p);let g=(x,S,C,U,k,H=p)=>{let tt=new zt(x,S);return tt.position.set(C,U,k),tt.castShadow=tt.receiveShadow=!0,H.add(tt),tt},v=(x,S,C,U,k,H,tt,Q=0,ut=p)=>g(Q?new zs(U,tt-H,k,3,Q):new te(U,tt-H,k),x,S,(H+tt)/2,C,ut),m=(x,S,C,U,k,H,tt,Q=24)=>g(new Yt(k,H,tt,Q),x,S,C,U),h=_o(1024,1024,(x,S)=>{for(let C=0;C<8;C++){let U=C*397%700;for(let k=-1;k<2;k++){let H=U+k*700;x.fillStyle=`hsl(${22+(C*7+k*5)%6},${40+C*13%9}%,${26+(C*5+k*3+9)%5*1.7}%)`,x.fillRect(C*128,H,128,700);for(let tt=0;tt<26;tt++){x.strokeStyle=`rgba(${tt%2?"20,8,2":"230,170,110"},.10)`,x.lineWidth=1+Math.random()*2,x.beginPath();let Q=C*128+Math.random()*128;x.moveTo(Q,H),x.bezierCurveTo(Q+6,H+230,Q-6,H+460,Q+3,H+700),x.stroke()}x.fillStyle="rgba(12,5,2,.75)",x.fillRect(C*128,H,128,3)}x.fillStyle="rgba(12,5,2,.75)",x.fillRect(C*128,0,3,S)}});h.wrapS=h.wrapT=ei,h.repeat.set(3,2.4);let b=new zt(new Qe(qe.x*2,qe.z*2),new ne({map:h,roughness:.42,metalness:.05}));b.rotation.x=-Math.PI/2,b.receiveShadow=!0,p.add(b);let _=_o(1024,680,(x,S,C)=>{x.fillStyle="#7d2f24",x.fillRect(0,0,S,C);for(let[k,H,tt]of[[22,"#e2b862",10],[46,"#e2b862",3],[78,"#1f5a47",26]])x.strokeStyle=H,x.lineWidth=tt,x.strokeRect(k,k,S-k*2,C-k*2);x.save(),x.translate(S/2,C/2);for(let k=0;k<36;k++)x.rotate(Math.PI/18),x.fillStyle=k%2?"rgba(226,184,98,.8)":"rgba(236,220,184,.22)",x.beginPath(),x.moveTo(-5,-92),x.lineTo(0,-190),x.lineTo(5,-92),x.fill();x.strokeStyle="#e2b862",x.lineWidth=5;for(let k of[80,205])x.beginPath(),x.arc(0,0,k,0,7),x.stroke();x.restore();let U=x.getImageData(0,0,S,C);for(let k=0;k<U.data.length;k+=4){let H=(Math.random()-.5)*30;U.data[k]+=H,U.data[k+1]+=H,U.data[k+2]+=H}x.putImageData(U,0,0)}),y=new zt(new te(18,.05,12),[c,c,new ne({map:_,roughness:1}),c,c,c]);y.position.set(0,.012,-2),y.receiveShadow=!0,p.add(y);let I=_o(512,1024,(x,S,C)=>{x.fillStyle="#1b4b3c",x.fillRect(0,0,S,C),x.strokeStyle="rgba(226,184,98,.13)",x.lineWidth=3;for(let U=-1;U<9;U++)for(let k=0;k<4;k++){x.save(),x.translate(k*128+(U%2?64:0)+32,U*82+40);for(let H of[38,28,18])x.beginPath(),x.arc(0,0,H,Math.PI,0),x.stroke();x.restore()}x.fillStyle="#3d251a",x.fillRect(0,690,S,C-690),x.fillStyle="#e2b862",x.fillRect(0,684,S,7),x.strokeStyle="rgba(0,0,0,.45)",x.lineWidth=6,x.strokeRect(34,740,S-68,190),x.strokeStyle="rgba(226,184,98,.3)",x.lineWidth=2,x.strokeRect(42,748,S-84,174),x.fillStyle="#28170f",x.fillRect(0,968,S,56)});I.wrapS=ei;let E=(x,S,C,U)=>{let k=I.clone();k.needsUpdate=!0,k.repeat.set(x/11,1);let H=new zt(new Qe(x,22),new ne({map:k,roughness:.9}));H.position.set(S,11,C),H.rotation.y=U,H.receiveShadow=!0,p.add(H)};E(44,0,-17,0),E(44,0,17,Math.PI),E(34,-22,0,Math.PI/2),E(34,22,0,-Math.PI/2);{let x=new zt(new Qe(44,34),e("#14382d"));x.rotation.x=Math.PI/2,x.position.y=22,p.add(x)}let L=(x,S,C,U,k,H=.5,tt=t)=>{for(let Q of[-1,1])for(let ut of[-1,1])m(tt,x+Q*(C/2-H),k/2,S+ut*(U/2-H),H*.5,H*.36,k,14)};L(0,-13.5,16,6.4,1.5),v(r,0,-13.5,15.6,6.4,1.5,2.7,.18);for(let x of[-3.3,3.3])v(o,x,-12.7,6.5,4.7,2.6,4.4,.5);v(r,0,-15.8,15.8,1.7,1.5,8.4,.5);for(let x of[-3.4,3.4])v(o,x,-14.7,6.5,1.2,4.2,7.7,.5);for(let x of[-7.3,7.3])v(r,x,-13.5,1.5,6.4,1.5,6,.6);v(l,5,-13.4,2.6,.9,4.4,7,.4).rotation.set(-.3,-.3,.1),v(c,-5.2,-13.5,2.4,.9,4.4,6.8,.4).rotation.set(-.3,.35,-.08),L(14.6,-8,7,7,1.4),v(a,14.6,-8,6.8,7,1.4,2.6,.18),v(l,13.9,-8,5.4,4.6,2.5,4.2,.45),v(a,17.4,-8,1.5,6.8,1.4,8,.6);for(let x of[-10.9,-5.1])v(a,14.5,x,6.7,1.2,1.4,5.6,.5);L(0,-2.6,9.6,4.8,3,.5,i),v(i,0,-2.6,9.6,4.8,3,3.4,.12),v(t,0,-2.6,9.7,4.9,3.12,3.2),m(c,2.6,3.85,-2.4,.55,.42,.9);{let x=g(new Me(.28,.08,10,24),c,3.2,3.85,-2.4);x.rotation.y=0}v(f,-2.2,-2.9,1.1,2.6,3.4,3.62,.1),L(0,15,15,3.6,.62,.7),v(i,0,15,15,3.6,.62,4.2,.1);for(let x of[-5,0,5])v(s,x,13.17,4.4,.08,1,3.8),g(new Ze(.16,14,10),t,x,2.4,13.05);v(f,0,15.6,11.5,.5,4.6,10.8,.15),v(t,0,15.6,3,1.4,4.2,4.4);{let x=_o(512,280,(C,U,k)=>{let H=C.createRadialGradient(256,140,20,256,140,300);H.addColorStop(0,"#2d6f5a"),H.addColorStop(1,"#071a15"),C.fillStyle=H,C.fillRect(0,0,U,k),C.fillStyle="#e9c878",C.font="900 44px serif",C.textAlign="center",C.fillText("MURDER GENTLE",256,155)}),S=new zt(new Qe(11,5.7),new ne({map:x,emissive:"#fff",emissiveMap:x,emissiveIntensity:.7,roughness:.3}));S.position.set(0,7.7,15.33),S.rotation.y=Math.PI,p.add(S)}L(20.2,7,3.4,9,.62,.6),v(i,20.2,7,3.4,9,.62,6,.1);for(let x of[4.9,9.1])for(let S of[1,3.4])v(s,18.47,x,.08,3.7,S,S+2.1),g(new Ze(.15,14,10),t,18.37,S+1.05,x);v(s,-21.7,-7,.3,11,0,15);for(let x of[-12.4,-1.6])v(i,-20.2,x,3.4,.3,0,15);for(let x of[0,3.6,7.2,10.8,14.7])v(i,-20.2,-7,3.4,11,x,x+.4);{let S=new vr(new te(1,1,1),new ne({roughness:.75}),100),C=new Ye,U=["#7d2f24","#1f5a47","#c99b46","#22384a","#d9c69c","#4a2b3c"].map(H=>new ee(H)),k=0;for(let H=0;H<4;H++){let tt=-12.1;for(;tt<-2.2&&k<100;){let Q=.28+k*37%10/22,ut=2+k*53%10/9;(k*7+H)%11!==3?(C.position.set(-19.9,H*3.6+.4+ut/2,tt+Q/2),C.scale.set(2.2,ut,Q*.93),C.updateMatrix(),S.setMatrixAt(k,C.matrix),S.setColorAt(k,U[(k*5+H)%6])):(C.scale.setScalar(0),C.updateMatrix(),S.setMatrixAt(k,C.matrix)),tt+=Q,k++}}S.count=k,S.castShadow=!0,p.add(S)}m(i,20,2.4,-15,.3,.38,4.8),m(t,20,.1,-15,1.1,1.15,.2,36),m(i,20,5,-15,1.7,1.7,.4,40);let P=new Qt;P.position.set(20,5.2,-15),P.rotation.y=-.75,p.add(P);{let x=e("#e39a86",{roughness:.3});g(new Ze(1,28,20),x,0,1.15,0,P).scale.set(.95,.85,1.15);let C=m(x,0,0,0,.34,.38,.4);P.add(C),C.position.set(0,1.1,1.2),C.rotation.x=Math.PI/2;for(let U of[-1,1]){g(new Ze(.09,12,8),f,U*.36,1.42,.93,P),g(new Ze(.06,10,8),f,U*.13,1.1,1.41,P);let k=g(new es(.24,.42,14),x,U*.45,1.98,.5,P);k.rotation.z=-U*.35;for(let H of[-.55,.55]){let tt=m(x,0,0,0,.2,.18,.5);P.add(tt),tt.position.set(U*.45,.25,H)}}g(new te(.14,.05,.75),f,0,1.99,-.05,P)}m(c,-19.6,1.5,-15,1.5,1.1,3,32),m(s,-19.6,2.95,-15,1.35,1.35,.1,32);for(let x=0;x<11;x++){let S=x*2.4,C=g(new Ze(1,14,8),u,-19.6+Math.cos(S)*(.7+x*.09),5+x%5*1.15,-15+Math.sin(S)*(.6+x*.05));C.scale.set(.75,1.9,.12),C.rotation.set(Math.sin(S)*.6,-S,-Math.cos(S)*.6)}m(u,-19.6,4.6,-15,.09,.12,3.6,8),m(t,10.4,.15,-15.2,.9,.95,.3,36),m(t,10.4,6,-15.2,.12,.12,12,12);{let x=g(new Yt(1.1,1.9,2.6,36,1,!0),e("#f3dca6",{emissive:"#ffcf80",emissiveIntensity:.9,side:2}),10.4,12.4,-15.2);x.castShadow=!1;let S=new ss("#ffce85",160,30,2);S.position.set(10.4,11,-14),n.add(S)}v(d,-18.8,12.6,.15,5.2,0,4);for(let x of[10.1,15.1])v(d,-16.2,x,5.4,.12,0,4);v(d,-16.2,12.6,5.4,5.2,4,4.12);for(let[x,S]of[[9.5,.9],[15.7,-.9]]){let C=v(d,-13,x,1.6,.1,0,4);C.rotation.y=S}{let x=_o(256,128,C=>{C.fillStyle="#b88a55",C.fillRect(0,0,256,128),C.fillStyle="#4b2d14",C.font="900 44px sans-serif",C.textAlign="center",C.fillText("\u4E0D\u8981\u6253\u958B",128,78)}),S=new zt(new Qe(4,2),new ne({map:x,roughness:.95}));S.position.set(-16.2,2.1,10.02),S.rotation.y=Math.PI,p.add(S)}v(e("#22384a"),11.8,12.8,3.4,2.6,.1,.65),v(c,11.85,12.8,3.3,2.45,.02,.6);{let x=v(e("#7d2f24"),12,12.7,2.8,2.1,.75,1.4,.04);x.rotation.y=.12}for(let[x,S,C]of[[-11.9,-13,.08],[-9.9,-12.7,-.1]]){let U=new Qt;U.position.set(x,0,S),U.rotation.y=C,p.add(U),v(s,0,0,1.4,3.3,0,.22,.1,U),g(new Ze(1,20,12,0,6.3,0,1.57),o,0,.2,-.75,U).scale.set(.72,.62,.9)}return v(s,-21.9,5,.3,7.4,0,15),v(i,-21.75,5,.3,6.4,0,14.4),g(new Ze(.35,18,12),t,-21.3,6.6,7.4),v(e("#4d5b3a",{roughness:1}),-18.7,5,3.6,5,0,.05),v(f,21.6,-1.2,.6,1.6,0,.3),v(f,21.8,-1.2,.3,.8,0,8),{g:p,pig:P}}function qf(n){let t=new Qt,e=new Qt,i=new ne({color:"#a8432f",roughness:.35}),s=new ne({color:"#14231e",roughness:.4}),r=new ne({color:"#cfd6d2",metalness:.9,roughness:.3}),o=(f,u,d,p,g,v)=>{let m=new zt(f,u);return m.position.set(d,p,g),m.castShadow=!0,v.add(m),m};o(new zs(3.4,.55,1.3,3,.2),i,0,.42,0,e),o(new te(3.1,.16,1.1),s,0,.13,.05,e),o(new te(3.2,.08,.1),n,0,.45,.64,e);let a=o(new Yt(.17,.17,1,14),r,0,0,0,t),l=o(new Yt(.62,.62,2,24),i,0,0,0,t),c=o(new Yt(.64,.64,.3,24),n,0,0,0,t);return t.add(e),t.head=e,t.tube=a,t.body=l,t.cap=c,t}var $f=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n/2);let i=new Je(e);return i.colorSpace=ge,i},ev=new X(0,1,0),nv=new X(0,0,1);function Yf(n,t){let e=new Qt;n.add(e);let i=new gi,s=[],r=new Map,o=new xr(new Ts({map:$f(128,(E,L)=>{E.translate(L,L);let P=E.createRadialGradient(0,0,2,0,0,L);P.addColorStop(0,"#fffbe6"),P.addColorStop(.35,"#ffc655"),P.addColorStop(1,"rgba(255,110,30,0)"),E.fillStyle=P,E.beginPath();for(let x=0;x<18;x++){let S=x*Math.PI/9,C=x%2?L*.38:L*(x%4?.72:1);E.lineTo(Math.cos(S)*C,Math.sin(S)*C)}E.fill()}),transparent:!0,depthWrite:!1,blending:kn}));o.visible=!1,e.add(o);let a=0,l=Array.from({length:6},()=>{let E=new zt(new Yt(.045,.02,1.5,8),new en({color:"#ffe9a8"}));return E.visible=!1,e.add(E),E}),c=$f(64,(E,L)=>{E.translate(L,L),E.fillStyle="rgba(226,184,98,.55)",E.beginPath();for(let P=0;P<14;P++){let x=P*Math.PI/7,S=L*(P%2?.62:.95);E.lineTo(Math.cos(x)*S,Math.sin(x)*S)}E.fill(),E.fillStyle="#120b07",E.beginPath(),E.arc(0,0,L*.45,0,7),E.fill()}),f=new en({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),u=new We(.17,16),d=Array.from({length:40},()=>{let E=new zt(u,f);return E.visible=!1,e.add(E),E}),p=0,g=0,v=90,m=new Float32Array(v*3).fill(-50),h=Array.from({length:v},()=>[0,0,0,0]),b=new ke;b.setAttribute("position",new je(m,3));let _=new mi(b,new ni({color:"#ffd27a",size:.13,transparent:!0,depthWrite:!1,blending:kn}));_.frustumCulled=!1,e.add(_);let y=0,I=(E,L,P=12)=>{for(let x=0;x<P;x++){let S=y++%v;m[S*3]=E.x,m[S*3+1]=E.y,m[S*3+2]=E.z;let C=2+Math.random()*4;h[S]=[L.x*C+(Math.random()-.5)*4,L.y*C+Math.random()*3,L.z*C+(Math.random()-.5)*4,.35+Math.random()*.3]}};return{fire(E,L,P,x){i.set(E,L),i.far=60;let S=null;for(let[tt,Q]of[[t.g,"room"],...P]){let ut=i.intersectObject(tt,!0).find(it=>it.object.visible);ut&&(!S||ut.distance<S.h.distance)&&(S={h:ut,k:Q})}let C=S?S.h.point.clone():E.clone().addScaledVector(L,40),U=E.distanceTo(C),k=l[g++%l.length];k.quaternion.setFromUnitVectors(ev,L),k.scale.y=Math.min(1,U/1.6),k.visible=!0,o.position.copy(E),o.material.rotation=Math.random()*6.28,a=.09;let H=S&&S.h.face?S.h.face.normal.clone().transformDirection(S.h.object.matrixWorld):L.clone().negate();H.dot(L)>0&&H.negate();for(let tt=s.length;tt--;)s[tt].m===k&&s.splice(tt,1);s.push({m:k,from:E.clone(),dir:L.clone(),L:U,d:0,done(){if(S){if(I(C,H,S.k==="room"?12:18),S.k==="room"){let tt=d[p++%d.length];tt.position.copy(C).addScaledVector(H,.012),tt.quaternion.setFromUnitVectors(nv,H),tt.visible=!0;let Q=S.h.object;!Q.isInstancedMesh&&Q.geometry.type!=="PlaneGeometry"&&!r.has(Q)&&r.set(Q,{p:Q.position.clone(),t:0,d:L.clone()})}x(S.k,C)}}})},tick(E){a>0&&(a-=E,o.visible=a>0,o.scale.setScalar(.7+a*9));for(let P=s.length;P--;){let x=s[P];x.d+=E*75,x.d>=x.L?(x.m.visible=!1,s.splice(P,1),x.done()):x.m.position.copy(x.from).addScaledVector(x.dir,Math.max(.4,x.d-.4))}for(let[P,x]of r)x.t+=E,x.t>.4?(P.position.copy(x.p),r.delete(P)):P.position.copy(x.p).addScaledVector(x.d,Math.sin(x.t*48)*.1*(1-x.t/.4));let L=!1;for(let P=0;P<v;P++){let x=h[P];x[3]<=0||(L=!0,x[3]-=E,x[1]-=14*E,m[P*3]+=x[0]*E,m[P*3+1]=Math.max(.03,m[P*3+1]+x[1]*E),m[P*3+2]+=x[2]*E,x[3]<=0&&(m[P*3+1]=-50))}L&&(b.attributes.position.needsUpdate=!0)},clear(){s.length=0;for(let E of[...l,...d])E.visible=!1;for(let[E,L]of r)E.position.copy(L.p);r.clear()}}}var Va=n=>Fi(n.x,n.z,n.y,.1)>=6,Mo=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),Ha={x:0,z:-2.6},Zf={open:()=>({text:"\u5728\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9\u5F85\u6EFF 8 \u79D2",need:8,time:20,step:(n,t,e)=>{Va(e.C)&&(n.n+=t)},off:n=>Va(n.C)?"":"\u8981\u5230\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9"}),shoot:()=>({text:"\u958B\u706B\u6253\u4E2D\u5176\u4ED6\u786C\u5E63 3 \u6B21",need:3,time:16,step:(n,t,e)=>{n.n+=e.hits},at:n=>{let t=n.pals.filter(e=>!e.gone).sort((e,i)=>Mo(e,n.C)-Mo(i,n.C))[0];return t&&["\u786C\u5E63",t.x,t.z]}}),lap:()=>({text:"\u7E5E\u8336\u51E0\u8DD1\u4E00\u5708",need:100,time:14,a:null,sum:0,unit:"%",step:(n,t,e)=>{let i=e.C.x-Ha.x,s=e.C.z-Ha.z;if(!(Math.hypot(i,s)<11&&!(Math.abs(i)<4.8&&Math.abs(s)<2.4))){n.a=null;return}let o=Math.atan2(i,s);n.a!==null&&(n.sum+=Math.atan2(Math.sin(o-n.a),Math.cos(o-n.a))),n.a=o,n.n=Math.max(n.n,Math.abs(n.sum)/(Math.PI*2)*100)},at:()=>["\u8336\u51E0",Ha.x,Ha.z]}),go:n=>{let t=Sn.map((s,r)=>[r,Mo(s,n.C)]).filter(s=>s[1]>13&&s[0]!==yo(n.C)),e=t[Math.floor(Math.random()*t.length)][0],i=Sn[e];return{text:`\u8DD1\u5230${i.n}`,need:1,time:e===3||e===4?14:11,off:s=>(e===3||e===4)&&Mo(i,s.C)<9&&yo(s.C)!==e?"\u653E\u6162\u624D\u6ED1\u5F97\u9032\u53BB":"",step:(s,r,o)=>{yo(o.C)===e&&(s.n=1)},at:()=>[i.n.slice(0,-2),i.x,i.z]}},flip:()=>({text:"\u5728\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9\u7FFB\u9762 5 \u6B21",need:5,time:12,was:0,step:(n,t,e)=>{e.C.flip>n.was&&Va(e.C)&&n.n++,n.was=e.C.flip},off:n=>Va(n.C)?"":"\u8981\u5230\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9"}),near:()=>({text:"\u5230\u5091\u7279\u8173\u908A\u5F85 2 \u79D2",need:2,time:14,step:(n,t,e)=>{Mo(e.J,e.C)<6.5&&(n.n+=t)},at:n=>["\u5091\u7279",n.J.x,n.J.z]})};function Kf(){let n=7,t=null,e="",i=[],s="";return{get now(){return t},hits:0,force(r){s=r,t=null,n=0},tick(r,o,a,l,c){let f={C:o,J:a,pals:l,hits:this.hits};if(this.hits=0,!t){if(n-=r,n>0||a.st==="chase"||a.st==="spot")return"";let u=Object.keys(Zf).filter(v=>v!==e&&(v!=="shoot"||l.filter(m=>!m.gone).length>1)&&(v!=="near"||c>25)),d=u.filter(v=>!i.includes(v)),p=d.length?d:u,g=s||p[Math.floor(Math.random()*p.length)];return s="",e=g,d.length||(i.length=0),i.push(g),t={...Zf[g](f),kind:g,n:0},t.left=t.time,"new"}return t.left-=r,t.step(t,r,f),t.tip=t.off?t.off(f):"",t.goal=t.at?t.at(f):null,t.n>=t.need-1e-6?(t=null,n=(3+Math.random()*3)/(1+c/90),"done"):t.left<=0?"fail":""}}}var iv=3.6,sv=.26,jf=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),Dn=n=>n*n*(3-2*n),xe=(n,t,e)=>n+(t-n)*e,Qf=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=128;let i=e.getContext("2d");i.font="900 118px sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineWidth=14,i.strokeStyle="#071a15",i.strokeText(n,64,68),i.fillStyle=t,i.fillText(n,64,68);let s=new Je(e);s.colorSpace=ge;let r=new xr(new Ts({map:s,depthTest:!1,transparent:!0}));return r.scale.setScalar(2.6),r.visible=!1,r},Jf=n=>n<60?n.toFixed(1)+" \u79D2":`${Math.floor(n/60)} \u5206 ${(n%60).toFixed(1)} \u79D2`;function td(n){let t=an("\u786C\u5E63\u751F\u5B58\u6230");if(!t)return;t.D.classList.add("esc");let{hud:e,say:i,D:s}=t,r=pt=>(n.hosts.find(At=>At.no===pt)||{}).name||"",o=null,a,l,c=null,f,u=null,d,p,g=[],v=!1,m=null,h=0,b=0,_=.3,y=5,I=0,E=null,L=[0,0],P=!1,x={},S=0,C=0,U=0,k=0,H=0,tt=0,Q,ut,it=null,j=0,D=null,R=0,B=!1,V=null,O=-9,K=null,et=new X,Y=new X,nt=new fn,ht=new fn,xt=new X(1,0,0),yt=new X(0,1,0),J=new X(0,0,1),at=new X,z=new X,M=new X,A=lh("roll"),G=lh("vac");t.gone.push(()=>{A.stop(),G.stop()});let Z=(pt,At,Mt,Et)=>{let Pt=At.stand,Jt=At.big||1,$t=Pt*(Math.PI/2-.2-Math.max(-.3,Math.min(.3,(At.turn||0)*.5)));pt.quaternion.setFromAxisAngle(yt,At.yaw).multiply(nt.setFromAxisAngle(J,$t)).multiply(ht.setFromAxisAngle(yt,-Mt)).multiply(nt.setFromAxisAngle(xt,Et)),pt.position.set(At.x,At.y+xe(Ns/2,li*Jt*Math.sin(Math.max(.2,$t)),Pt)+(At.hop||0),At.z)},$=()=>{o=xn(t,n,{R:li,T:Ns,floor:-.03,light:[4,42,10],cone:.62,seg:64});let{sc:pt,gold:At}=o;o.spot.color.set("#ffe2b4"),o.spot.intensity*=1.25,o.spot.shadow.mapSize.set(2048,2048),o.spot.shadow.normalBias=.04,pt.environmentIntensity=.95,pt.add(new is("#ffeccb","#8a5a38",1.5));{let Mt=new Sa("#ffd9a0",.9);Mt.position.set(-6,3,9),pt.add(Mt)}o.room=Xf(pt,At),D=Yf(pt,o.room),d=si("w",!1),d.scale.setScalar(iv);{let Mt=new zt(new Yt(.44,.44,2.9,12),new en({colorWrite:!1,depthWrite:!1}));Mt.position.y=1.45,d.add(Mt)}pt.add(d),p=qf(At),pt.add(p),Q=Qf("!","#ff6a4a"),ut=Qf("?","#ffe08a"),pt.add(Q,ut),o.fit=(Mt,Et)=>{Mt.fov=Et<1?64:50},o.each=Mt=>{h+=Mt,m&&m(Mt),v&&ft(Mt),D.tick(Mt),W(Mt)}},W=pt=>{if(!u)return;let At=d.parts,Mt=Math.min(1,u.v/3.4);S+=u.v*pt*.95;let Et=Math.sin(S);At.legs[0].rotation.x=-Et*.75*Mt,At.legs[1].rotation.x=Et*.75*Mt;let Pt=u.vac?1:0;At.arms[0].rotation.x=xe(Et*.6*Mt,-.75,Pt)-H*1.1,At.arms[1].rotation.x=xe(-Et*.6*Mt,-.75,Pt)-H*1.1;let Jt=u.st==="vac"?.24:0;At.up.rotation.x+=(Jt+H*.95-At.up.rotation.x)*(1-Math.exp(-7*pt)),At.up.rotation.z=Et*.05*Mt,At.head.rotation.y=u.head,At.head.rotation.x=.16-H*.3,d.position.set(u.x,Math.abs(Math.cos(S))*.22*Mt,u.z),d.rotation.y=u.yaw;let $t=Math.floor(S/Math.PI);if($t!==C){C=$t;let Bt=c?Math.hypot(c.x-u.x,c.z-u.z):12;Mt>.4&&Bt<26&&(Rt("step",.9*(1-Bt/30),1),Bt<8&&v&&o.shake(.05*(1-Bt/8)))}for(let[Bt,jt]of[[Q,u.st==="spot"||u.st==="chase"],[ut,u.st==="hear"||u.st==="check"]])Bt.visible=jt,Bt.position.set(u.x,12.4+Math.sin(h*9)*.18,u.z);if(u.vac){let Bt=u.reach||3.4;p.position.set(u.hx,0,u.hz),p.rotation.y=u.yaw;let jt=Math.min(-.7,-Bt+2.4),pe=M.set(0,1,jt);F(p.tube,0,.4,-.4,0,pe.y,pe.z),F(p.body,0,1,jt,0,3.7,-Bt+1.5),p.cap.position.set(0,3.75,-Bt+1.5),p.head.position.y=u.suck?Math.abs(Math.sin(h*38))*.04:0}else p.position.set(20.6,0,-1.2),p.rotation.y=Math.PI/2,F(p.tube,0,.4,0,0,4,.6),F(p.body,0,4,.6,0,6.4,.75),p.cap.position.set(0,6.4,.75);let he=c?Math.hypot(u.hx-c.x,u.hz-c.z):20;G.set(u.vac&&(u.suck||u.st==="carry")&&(v||m)?(u.suck?.32:.12)*Math.max(.12,1-he/26):0,u.suck?900:520)},T=new X,w=new X,F=(pt,At,Mt,Et,Pt,Jt,$t)=>{T.set(At,Mt,Et),w.set(Pt,Jt,$t).sub(T);let he=w.length();pt.scale.y=pt===p.body?he/2:he,pt.position.copy(T).addScaledVector(w,.5),pt.quaternion.setFromUnitVectors(yt,w.normalize())},q=(pt,At)=>{let Mt=c.y+(c.stand>.5?.75:.35),Et=Fi(c.x,c.z,c.y,.2)+c.y,Pt=5.2,Jt=.5+Math.sin(_)*Pt,$t=Math.cos(_)*Pt;Et<8&&(Jt=Math.min(Jt,Math.max(.12,Et-Mt-.42)));let he=c.x-Math.sin(b)*$t,Bt=c.z-Math.cos(b)*$t,jt=Mt+Jt,pe=Cr([c.x,Mt,c.z],[he,jt,Bt]);for(let[fe,ve,Nt]of[[c.x,he,qe.x-.4],[c.z,Bt,qe.z-.4]])Math.abs(ve)>Nt&&(pe=Math.min(pe,(Math.sign(ve)*Nt-fe)/(ve-fe)));pe=Math.max(.2,pe*.93),y+=(pe-y)*(At?1:1-Math.exp(-(pe<y?16:3.5)*pt)),y>1&&(y=pe),at.set(xe(c.x,he,y),xe(Mt,jt,y),xe(c.z,Bt,y)),z.set(c.x+Math.sin(b)*2.2,Mt+.35+(Et<8?0:.5),c.z+Math.cos(b)*2.2),o.cam.position.lerp(at,At?1:1-Math.exp(-18*pt)),o.cam.lookAt(z)},st=()=>{let pt=c.y+Math.max(.12,c.h*.6);Y.set(c.x,pt,c.z),V=null;let At=.26;for(let Mt of g){if(Mt.gone)continue;let Et=Mt.x-c.x,Pt=Mt.z-c.z,Jt=Math.hypot(Et,Pt);if(Jt>28||Jt<.8)continue;let $t=Math.abs(jf(b,Math.atan2(Et,Pt)))+Jt*.002;$t<At&&Cr([c.x,pt,c.z],[Mt.x,Mt.y+Math.max(.1,Mt.h*.5),Mt.z])>.985&&(At=$t,V=Mt)}if(V)et.set(V.x-c.x,V.y+Math.max(.06,V.h*.5)-pt,V.z-c.z).normalize();else{let Mt=Math.max(-.35,Math.min(.75,(.34-_)*1.5));et.set(Math.sin(b)*Math.cos(Mt),Math.sin(Mt),Math.cos(b)*Math.cos(Mt))}},lt=()=>{R=sv,Rt("bang",.42),we(18),o.shake(.05),Y.addScaledVector(et,.62*(c.big||1)),c.vx-=et.x*2.4,c.vz-=et.z*2.4,c.bang=!0,I=.8,D.fire(Y,et,[[d,"jett"],...g.filter(pt=>!pt.gone).map(pt=>[pt.g,pt])],(pt,At)=>{if(t.alive)if(pt==="room")Rt("thud",.5),v&&Ch(u,At.x,At.z,c)===2&&_t("\u5091\u7279\u767C\u73FE\u8072\u97F3\u662F\u5F9E\u9019\u908A\u4F86\u7684");else if(pt==="jett"){if(Rt("clink",.25),!v)return;_t("\u5C0D\u5091\u7279\u6C92\u6709\u7528\uFF0C\u53EA\u6703\u8B93\u5091\u7279\u6709\u9EDE\u7662"),Ch(u,c.x,c.z,c,60)}else{Rt("clink",.8);let Mt=Math.hypot(pt.x-c.x,pt.z-c.z)||1;pt.vx=(pt.x-c.x)/Mt*9,pt.vz=(pt.z-c.z)/Mt*9,pt.vy=4.6,pt.air=!0,pt.hurt=.9,pt.spin=2,pt.way=[],pt.t=0,v&&K.hits++,v&&!(K.now&&K.now.kind==="shoot")&&_t(`\u6253\u4E2D${ue(r(pt.k))}\u7684\u786C\u5E63\uFF0C\u5687\u5F97\u63DB\u5730\u65B9\u8EB2`)}})},_t=pt=>{h-O<1.6||(O=h,Ct(pt))},ft=pt=>{tt+=pt;let[At,Mt]=L,Et=Math.hypot(At,Mt);Et||(At=(x.ArrowRight||x.d?1:0)-(x.ArrowLeft||x.a?1:0),Mt=(x.ArrowUp||x.w?1:0)-(x.ArrowDown||x.s?1:0),Et=At||Mt?x.Shift?.55:1:0);let Pt=Math.sin(b),Jt=Math.cos(b),$t=Pt*Mt-Jt*At,he=Jt*Mt+Pt*At,Bt=c.air;Oa(c,pt,$t,he,Et,P),c.bang&&(c.bang=!1,c.noise=1),P&&!Bt&&c.air&&Rt("hop",.5),P=!1,c.land&&(c.land=!1,Rt("clink",.35),o.puff(c.x,c.z,c.y,.35)),c.pull>.02&&o.shake(.05+c.pull*.12);let jt=Math.hypot(c.vx,c.vz);if(c.stand>.4&&(k+=jt*pt/(li*c.big)),c.stand>.5&&jt>3&&!c.air?A.set(.1*jt/7.6,700+jt*90):A.set(Et&&jt>.5&&!c.air?.018:0,1500),I-=pt,I<0&&jt>1){let Nt=jf(b,Math.atan2(c.vx,c.vz));Math.abs(Nt)<2.3&&(b+=Nt*(1-Math.exp(-1.5*Math.min(1,jt/5)*pt)))}let pe=c.face<0?Math.PI:0;if(c.flip>0){let Nt=1-c.flip/.45;U=xe(pe?0:Math.PI,pe?Math.PI:2*Math.PI,Dn(Nt)),c.hop=Math.sin(Nt*Math.PI)*.7}else U=pe,c.hop=0;Z(f,c,k,U);for(let Nt of g)if(Wf(Nt,pt,u),!Nt.gone){let cn=Math.hypot(Nt.vx,Nt.vz);Nt.sp=(Nt.sp||0)+(Nt.stand>.4?cn*pt/li:0),Nt.spin=Math.max(0,(Nt.spin||0)-pt*2.4),Z(Nt.g,Nt,Nt.sp,Nt.spin*Math.PI*2);let De=c.x-Nt.x,hn=c.z-Nt.z,N=Math.hypot(De,hn)||.01,rt=li*(c.big+1)*.9;if(N<rt&&Math.abs(c.y-Nt.y)<.6){let dt=((Nt.vx-c.vx)*De+(Nt.vz-c.vz)*hn)/N;Nt.x-=De/N*(rt-N),Nt.z-=hn/N*(rt-N),dt>1.2&&Rt("clink",.35),dt>0&&(Nt.vx-=De/N*dt,Nt.vz-=hn/N*dt,c.vx+=De/N*dt*.6,c.vz+=hn/N*dt*.6)}}let fe=Hf(u,pt,c,g);for(let Nt of u.ev.splice(0))if(Nt==="spot")Rt("see",.5),we([40,40,40]),j++,Ct("\u88AB\u770B\u5230\u4E86\uFF0C\u5FEB\u8EB2\u8D77\u4F86\uFF01","bad");else if(Nt==="lost")Ct("\u54A6\uFF0C\u8DD1\u53BB\u54EA\u88E1\u4E86\uFF1F");else if(Nt==="carry")Ct(`\u5091\u7279\u62FF\u5438\u5875\u5668\u8981\u5438${Sn[u.zone].n.replace("\u88E1\u9762","")}`);else if(Array.isArray(Nt)&&Nt[0]==="got"){let cn=Nt[1];Rt("lose",.35),Ct(`${ue(r(cn.k))}\u7684\u786C\u5E63\u88AB\u64BF\u8D70\u4E86`);let De=cn.g,hn=0,N=De.position.clone();cn.up=rt=>{hn+=rt*1.4,De.position.set(xe(N.x,u.x,Dn(Math.min(1,hn))),xe(N.y,4,Dn(Math.min(1,hn))),xe(N.z,u.z,Dn(Math.min(1,hn)))),De.rotation.y+=rt*9,hn>=1&&(De.visible=!1,cn.up=null)}}for(let Nt of g)Nt.up&&Nt.up(pt);H+=((u.st==="bend"?1:0)-H)*(1-Math.exp(-8*pt)),q(pt),R-=pt,st(),B&&R<0&&lt(),Tt&&(B=Tt=!1);let ve=K.tick(pt,c,u,g,tt);ve==="new"?(Rt("hop",.7),Rt("up",.5,7),we([20,40,20]),Ct("\u9650\u6642\u4EFB\u52D9","good")):tt>wt*20&&(wt++,Ct("\u5091\u7279\u52A0\u5FEB\u8173\u6B65\u4E86","bad"),Rt("see",.35)),ve==="done"&&(Rt("up",.6,16),Ct("\u4EFB\u52D9\u5B8C\u6210","good")),re(),fe?sn(fe):ve==="fail"&&sn("late")},vt=0,Tt=!1,wt=1,Ct=(pt,At="")=>{clearTimeout(vt),i(pt,"tip mid "+At),vt=setTimeout(()=>i(""),2300)};t.gone.push(()=>clearTimeout(vt));let Ht=()=>{e.innerHTML='<div class="cnt et"><b>0.0 \u79D2</b><small>\u6D3B\u4E86\u591A\u4E45</small></div>',e.append(on()),it=it||(()=>{let Pt=document.createElement("div");return Pt.className="eui",Pt.innerHTML='<div class="dng"></div><div class="alr" role="status"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16c4-7 8-10 13-10s9 3 13 10c-4 7-8 10-13 10S7 23 3 16z"/><circle cx="16" cy="16" r="4.500"/></svg><i><i></i></i><b>\u5B89\u5168</b></div><div class="tsk" hidden><small></small><b></b><span></span><i><i></i></i></div><div class="arw tg"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l11 16H9z"/></svg><b></b></div><div class="arw jt"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l11 16H9z"/></svg><b>\u5091\u7279</b></div><div class="joy"><i></i></div><div class="aim"></div><button type="button" class="ab fr"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l3 8 8-3-4 7 7 4-8 2 1 8-7-5-7 5 1-8-8-2 7-4-4-7 8 3z"/></svg><b>\u958B\u706B</b></button><button type="button" class="ab fl"><svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="20" rx="11" ry="5"/><path d="M6 11c3-6 16-7 20-1M27 4v6h-6"/></svg><b>\u7FFB\u9762</b></button><button type="button" class="ab jp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 21V5M9 12l7-7 7 7"/><path d="M6 27h20"/></svg><b>\u8DF3</b></button>',s.append(Pt),Pt})(),it.hidden=!1;let pt=Lt(".jp",it),At=Lt(".fl",it);pt.onpointerdown=Pt=>{Pt.preventDefault(),P=!0},At.onpointerdown=Pt=>{Pt.preventDefault(),Gt()};let Mt=Lt(".fr",it),Et=null;Mt.onpointerdown=Pt=>{Pt.preventDefault();try{Mt.setPointerCapture(Pt.pointerId)}catch{}Et=[Pt.clientX,Pt.clientY],v&&(B=!0)},Mt.onpointermove=Pt=>{Et&&(b-=(Pt.clientX-Et[0])*.0062,_=Math.max(-.12,Math.min(.85,_+(Pt.clientY-Et[1])*.004)),I=1.6,Et=[Pt.clientX,Pt.clientY])},Mt.onpointerup=Mt.onpointercancel=()=>{Et=null,Tt=!0},Mt.onclick=Pt=>{!Pt.detail&&v&&(B=Tt=!0)},pt.onclick=Pt=>{Pt.detail||(P=!0)},At.onclick=Pt=>{Pt.detail||Gt()}},Gt=()=>{!v||c.flip>0||c.air||(c.face*=-1,c.flip=.45,Rt("clink",.3),He("mg-esc-flip")||(He("mg-esc-flip","1"),Ct(c.face<0?"\u6697\u9762\u671D\u4E0A\uFF0C\u6BD4\u8F03\u4E0D\u53CD\u5149":"\u4EAE\u9762\u671D\u4E0A")))},Vt=0,Kt=(pt,At,Mt)=>{pt["_"+At]!==Mt&&(pt["_"+At]=Mt,At==="t"?pt.textContent=Mt:At==="c"?pt.className=Mt:pt.style[At]=Mt)},re=()=>{{let Jt=Math.hypot(u.x-c.x,u.z-c.z),$t=u.st==="chase"||u.st==="spot"||c.pull>.05,he=$t?1:Math.max(0,Math.min(.75,1.1-Jt/16));Kt(Lt(".dng",it),"opacity",(he*(.62+.38*Math.abs(Math.sin(h*($t?7:4))))).toFixed(2)),he>.25&&h-Vt>($t?.42:.8)&&(Vt=h,Rt("step",.5*he,1))}Kt(Lt(".et b",e),"t",Jf(tt));let pt=Lt(".alr",it),At=u.st,Mt=At==="chase"||At==="spot"?"\u88AB\u767C\u73FE\u4E86":c.pull>.05?"\u88AB\u5438\u4F4F\u4E86\uFF0C\u5FEB\u9003":u.see&&u.m>.4?"\u5FEB\u88AB\u767C\u73FE\u4E86":u.see?"\u5091\u7279\u770B\u5F97\u5230":At==="hear"||At==="check"?"\u5091\u7279\u807D\u5230\u8072\u97F3":Fi(c.x,c.z,c.y,.1)<6?"\u8EB2\u597D\u4E86":"\u5C0F\u5FC3";Kt(pt,"c","alr "+(At==="chase"||At==="spot"||c.pull>.05?"r":u.see||At==="hear"||At==="check"?"y":"")),Kt(Lt("b",pt),"t",Mt),Kt(Lt("i i",pt),"width",Math.round(u.m*100)+"%");{let Jt=Lt(".aim",it),$t=V?Math.hypot(V.x-c.x,V.z-c.z):38*Cr([c.x,c.y+.3,c.z],[c.x+et.x*38,c.y+.3+et.y*38,c.z+et.z*38]);M.set(c.x,c.y+Math.max(.12,c.h*.6),c.z).addScaledVector(et,$t).project(o.cam),Kt(Jt,"c","aim"+(V?" on":"")),Kt(Jt,"transform",`translate(${Math.round((M.x+1)/2*t.cv.clientWidth)}px,${Math.round((1-M.y)/2*t.cv.clientHeight)}px)`),Kt(Jt,"opacity",M.z<1?"1":"0")}{let Jt=Lt(".tsk",it),$t=K.now;if(Jt.hidden!==!$t&&(Jt.hidden=!$t),$t){let he=$t.unit?Math.floor($t.n)+$t.unit:$t.need>1?`${Math.floor($t.n)}\uFF0F${$t.need}`:"";Kt(Lt("small",Jt),"t",`\u9650\u6642\u4EFB\u52D9\u30FB\u5269 ${Math.max(0,Math.ceil($t.left))} \u79D2`),Kt(Lt("b",Jt),"t",$t.text),Kt(Lt("span",Jt),"t",$t.tip||he),Kt(Lt("i i",Jt),"width",Math.round($t.left/$t.time*100)+"%"),Kt(Jt,"c","tsk"+($t.left<8?" hot":""))}}o.cam.matrixWorldInverse.copy(o.cam.matrixWorld).invert(),Ce(Lt(".jt",it),u.x,u.z,0,Math.max(.35,1.15-Math.hypot(u.x-c.x,u.z-c.z)/36));let Et=K.now&&K.now.goal,Pt=Lt(".tg",it);!Et||Et[0]==="\u5091\u7279"?Kt(Pt,"opacity","0"):(Kt(Lt("b",Pt),"t",Et[0]),Ce(Pt,Et[1],Et[2],1,1))},Ce=(pt,At,Mt,Et,Pt)=>{M.set(At,Et?1:5,Mt).applyMatrix4(o.cam.matrixWorldInverse);let Jt=M.z<0,$t=t.cv.clientWidth,he=t.cv.clientHeight,Bt=1/Math.tan(o.cam.fov*Math.PI/360),jt=M.x/-M.z*Bt/o.cam.aspect;if(!(!Jt||Math.abs(jt)>1.02)&&!Et){Kt(pt,"opacity","0");return}let fe=Math.atan2(M.x,-M.z),ve=Math.max(-1,Math.min(1,Math.sin(fe)*1.6)),Nt=Math.cos(fe);Kt(pt,"opacity",String(Math.round(Pt*20)/20)),Kt(pt,"transform",`translate(${Math.round($t/2+ve*($t/2-38)-32)}px,${Math.round(he*(Et?.5:.46)-Nt*he*(Et?.14:.2))}px)`),Kt(Lt("svg",pt),"transform",`rotate(${Math.round(fe*57.3)}deg)`)},ot=()=>{let pt=t.cv,At={};pt.onpointerdown=Et=>{if(v){try{pt.setPointerCapture(Et.pointerId)}catch{}if(!E&&Et.clientX<pt.clientWidth*.5&&Et.pointerType!=="mouse"){E={id:Et.pointerId,x:Et.clientX,y:Et.clientY};let Pt=Lt(".joy",it);Pt.classList.add("on"),Pt.style.left=Et.clientX+"px",Pt.style.top=Et.clientY+"px",Pt.firstChild.style.transform=""}else At[Et.pointerId]=[Et.clientX,Et.clientY,Et.clientX,Et.clientY]}},pt.onpointermove=Et=>{if(E&&Et.pointerId===E.id){let Pt=Et.clientX-E.x,Jt=Et.clientY-E.y,$t=Math.hypot(Pt,Jt),he=52;$t>he&&(Pt*=he/$t,Jt*=he/$t),L=$t<7?[0,0]:[Pt/he,-Jt/he];let Bt=Lt(".joy",it);Bt.firstChild.style.transform=`translate(${Pt}px,${Jt}px)`,Bt.classList.toggle("run",$t>he*.72)}else if(At[Et.pointerId]){let Pt=At[Et.pointerId];b-=(Et.clientX-Pt[0])*.0062,_=Math.max(-.12,Math.min(.85,_+(Et.clientY-Pt[1])*.004)),I=1.6,Pt[0]=Et.clientX,Pt[1]=Et.clientY}},pt.onpointerup=pt.onpointercancel=Et=>{E&&Et.pointerId===E.id&&(E=null,L=[0,0],Lt(".joy",it).className="joy");let Pt=At[Et.pointerId];Pt&&Et.type==="pointerup"&&Et.pointerType==="mouse"&&v&&Math.hypot(Et.clientX-Pt[2],Et.clientY-Pt[3])<5&&(B=Tt=!0),delete At[Et.pointerId]};let Mt=Et=>Et.key.length===1?Et.key.toLowerCase():Et.key;s.onkeydown=Et=>{if(!v)return;let Pt=Mt(Et);Pt===" "?(Et.preventDefault(),Et.repeat||(P=!0)):Pt==="f"?Et.repeat||Gt():Pt==="x"?Et.repeat||(B=!0):(Pt.startsWith("Arrow")&&Et.preventDefault(),x[Pt]=!0)},s.onkeyup=Et=>{Mt(Et)==="x"&&(Tt=!0),delete x[Mt(Et)]},window.addEventListener("blur",Dt),t.gone.push(()=>window.removeEventListener("blur",Dt))},Dt=()=>{B=Tt=!1,x={},L=[0,0],E=null},gt=pt=>At=>new Promise(Mt=>{let Et=0;m=Pt=>{Et+=Pt*1e3/pt,At(Math.min(1,Et),Pt),(Et>=1||bt)&&(At(1,Pt),m=null,Mt())}}),bt=!1,Ot=async()=>{bt=!1,c=Ba(-1.2,-12.8),c.big=Ve(l),c.k=l,u=Ah(-19,5),u.st="x",u.yaw=Math.PI/2,f.visible=!1,it&&(it.hidden=!0),e.innerHTML="";let pt=!He("mg-esc-intro");He("mg-esc-intro","1"),be&&(bt=!0),t.cv.onpointerdown=()=>{bt=!0},s.onkeydown=Bt=>{(Bt.key===" "||Bt.key==="Enter")&&(bt=!0)},bt||i("\u5091\u7279\u56DE\u5BB6\u4E86","tip",pt?"":"\u9EDE\u4E00\u4E0B\u8DF3\u904E");let At=(Bt,jt,pe,fe,ve,Nt)=>{o.cam.position.set(Bt,jt,pe),o.cam.lookAt(fe,ve,Nt)};if(await gt(2600)((Bt,jt)=>{u.v=Bt<1?3.6:0,u.x=xe(-19,-10,Bt),At(xe(3,1,Bt),1.1,xe(11,10,Bt),u.x,xe(6.8,5.6,Bt),u.z)}),!t.alive)return;u.v=3.6,bt||i("");let Mt=[[-9.2,3.2,5.6],[-8.4,0,5],[-7.2,0,-1],[-6,0,-6.5],[-3.6,0,-10.5],[-1.2,0,-12.8]];f.visible=!0;let Et=0,Pt=Bt=>{let pe=Math.min(3.9999,Bt*4),fe=Math.floor(pe),ve=pe-fe,Nt=Mt[Math.max(1,fe)],cn=Mt[fe+1],De=Mt[Math.min(5,fe+2)],hn=Mt[Math.min(5,fe+3)],N=rt=>.5*(2*cn[rt]+(De[rt]-Nt[rt])*ve+(2*Nt[rt]-5*cn[rt]+4*De[rt]-hn[rt])*ve*ve+(3*cn[rt]-Nt[rt]-3*De[rt]+hn[rt])*ve*ve*ve);return[N(0),N(2)]};if(await gt(1100)((Bt,jt)=>{u.x=xe(-10,-6,Bt);let pe=Bt<.42?3.2*(1-(Bt/.42)**2):Math.abs(Math.sin((Bt-.42)/.58*Math.PI*1.5))*.9*(1-Bt);Bt>.42&&!Et&&(Et=1,bt||(Rt("clink",.9),o.puff(Mt[1][0],Mt[1][2],0,.5))),c.stand=1,c.yaw=2.6,c.turn=0,Z(f,{...c,x:xe(Mt[0][0],Mt[1][0],Bt),z:xe(Mt[0][2],Mt[1][2],Bt),y:pe},Bt*14,0),At(xe(1,-2.5,Dn(Bt)),xe(1.1,.8,Bt),xe(10,8.5,Bt),f.position.x,xe(5.2,.7,Math.min(1,Bt*2)),f.position.z)}),!t.alive)return;let Jt=0,$t=Mt[1][0],he=Mt[1][2];if(await gt(2700)((Bt,jt)=>{u.x=xe(-6,12,Bt),u.v=Bt<1?3.8:0;let pe=1-(1-Bt)**1.7,[fe,ve]=Pt(pe);Math.hypot(fe-$t,ve-he)>.001&&(c.yaw=Math.atan2(fe-$t,ve-he)),Jt+=Math.hypot(fe-$t,ve-he)/li,$t=fe,he=ve,c.stand=Bt<.9?1:1-(Bt-.9)*10,c.turn=Bt>.75?Math.sin(Bt*46)*.5:0,Z(f,{...c,x:fe,z:ve,y:0},Jt,0),bt||A.set(.09*(1-Bt),900);let Nt=Math.min(1,Bt*2.2);o.cam.position.lerp(M.set(fe-Math.sin(c.yaw)*4,xe(1.5,.95,Bt),ve-Math.cos(c.yaw)*4),1-Math.exp(-5*jt)),o.cam.lookAt(fe,.45,ve)}),A.set(0,900),!!t.alive){if(c.stand=0,c.yaw=0,c.turn=0,!bt){if(i("",""),await gt(700)(()=>{}),!t.alive)return;let Bt=o.cam.position.clone();if(Rt("hop",.6),i("\u54A6\uFF1F","tip mid"),await gt(1500)(jt=>{c.hop=Math.max(0,Math.sin(jt*Math.PI*3))*(jt<.67?.28:.5),Z(f,c,0,0),o.cam.position.lerpVectors(Bt,M.set(c.x,.95,c.z-3),Dn(jt)),o.cam.lookAt(c.x,.35,xe(c.z,c.z+1.5,jt))}),!t.alive)return;i("\u6211\u6703\u52D5\u4E86\uFF01","tip mid"),Rt("up",.6,12),await gt(900)(jt=>{c.hop=Math.sin(jt*Math.PI)*.4,Z(f,c,0,jt*Math.PI*2),o.cam.lookAt(c.x,.35,c.z+1.5)})}c.hop=0,u.x=12,u.z=5,t.cv.onpointerdown=null}},Ft=()=>{for(let pt of g)o.sc.remove(pt.g);return g=Ke(n.hosts.filter(pt=>pt.no!==l&&pt.no!==a)).slice(0,4).map((pt,At)=>{let Mt=Gf(pt.no,At+1);return Mt.g=o.mk(pt.no),Mt.g.visible=!0,Mt}),f&&o.sc.remove(f),f=o.mk(l),D.clear(),K=Kf(),tt=0,wt=1,k=0,R=0,O=-9,U=0,H=0,j=0,b=0,_=.3,v=!1,Dt(),d.visible=!0,Promise.all([l,"b",...g.map(pt=>pt.k)].map(pt=>o.load(pt)))},ie=async()=>{t.card("");for(let Mt of g)Z(Mt.g,Mt,0,0);if(await Ot(),!t.alive)return;m=null;let pt=c;c=Ba(pt.x,pt.z),c.big=Ve(l),c.fast=l==="jett",u=Ah(12,5),u.yaw=Math.PI/2,Ht(),ot(),q(0,!0),v=!0,s.focus();let At=matchMedia("(pointer:coarse)").matches;i(At?"\u5DE6\u908A\u62D6\u66F3\u79FB\u52D5\uFF0C\u63A8\u5230\u5E95\u6703\u6EFE":"\u65B9\u5411\u9375\u79FB\u52D5\uFF0C\u7A7A\u767D\u9375\u8DF3\uFF0CF \u7FFB\u9762\uFF0CX \u958B\u706B","tip",At?"\u53F3\u908A\u62D6\u66F3\u770B\u56DB\u5468\uFF0C\u6309\u300C\u958B\u706B\u300D\u53EF\u4EE5\u5C04\u64CA":"\u6309\u4F4F Shift \u6162\u6162\u6ED1\uFF0C\u62D6\u66F3\u6ED1\u9F20\u770B\u56DB\u5468"),clearTimeout(vt),vt=setTimeout(()=>i(""),4600),n.probe&&n.probe({get C(){return c},get J(){return u},get TK(){return K},get cam(){return o.cam},pals:g,set yaw(Mt){b=Mt,I=9},S:o,end:sn,fire(){B=Tt=!0},get aim(){return V}})},Ne={hand:[["\u88AB\u64BF\u56DE\u53E3\u888B\u4E86","\u5091\u7279\u4EE5\u70BA\u81EA\u5DF1\u53EA\u662F\u6389\u4E86\u4E00\u679A\u786C\u5E63\u3002<br>\u4E0B\u8F29\u5B50\u505A\u500B\u597D\u786C\u5E63\u3002"],["\u53C8\u56DE\u5230\u53E3\u888B\u88E1","\u53E3\u888B\u88E1\u6709\u4E00\u9846\u7CD6\u548C\u4E00\u5F35\u767C\u7968\u3002<br>\u4E0B\u8F29\u5B50\u505A\u500B\u597D\u786C\u5E63\u3002"]],pig:[["\u88AB\u6295\u9032\u5B58\u9322\u7B52","\u88E1\u9762\u5F88\u64E0\uFF0C\u5927\u5BB6\u90FD\u8AAA\u81EA\u5DF1\u672C\u4F86\u6703\u52D5\u3002"]],late:[["\u6642\u9593\u5230\u4E86","\u9650\u6642\u4EFB\u52D9\u6C92\u505A\u5B8C\uFF0C\u53C8\u8B8A\u56DE\u4E00\u679A\u666E\u901A\u7684\u786C\u5E63\u3002"]],vac:[["\u88AB\u5438\u5875\u5668\u5438\u8D70\u4E86","\u8DDF\u6BDB\u7403\u548C\u4E00\u96BB\u896A\u5B50\u5F85\u5728\u4E00\u8D77\u3002"]]},sn=async pt=>{if(!v)return;v=!1,Dt(),it.hidden=!0,A.set(0,900);let At=pt==="vac"||pt==="late"?pt:Math.random()<.4?"pig":"hand";clearTimeout(vt),i(""),Rt("lose",.5),we(120);let Mt=f.position.clone(),Et=o.cam.position.clone(),Pt=f.quaternion.clone();if(pt==="vac")await gt(700)(jt=>{f.position.set(xe(Mt.x,u.hx,Dn(jt)),xe(Mt.y,.35,jt),xe(Mt.z,u.hz,Dn(jt))),f.rotation.y+=.5,f.scale.setScalar(1-jt*.85)}),f.visible=!1,u.suck=!1;else if(pt==="late")u.v=0,await gt(1500)(jt=>{let pe=Dn(Math.min(1,jt*1.3)),fe=Math.sin(Math.min(1,jt*1.3)*Math.PI)*1.1;f.position.set(Mt.x,xe(Mt.y,Ns/2+c.y,pe)+fe*.5,Mt.z),f.quaternion.copy(Pt).slerp(ht.identity(),pe),jt<.75&&f.quaternion.premultiply(nt.setFromAxisAngle(yt,jt*14)),o.cam.lookAt(f.position)});else{u.st="bend",u.v=0;let jt=Math.sin(u.yaw),pe=Math.cos(u.yaw),fe=(()=>{let Nt=null,cn=-1;for(let De=0;De<12;De++){let hn=u.yaw+(De%2?1:-1)*Math.ceil(De/2)*.45,N=Math.max(-21,Math.min(21,u.x+Math.sin(hn)*14)),rt=Math.max(-16,Math.min(16,u.z+Math.cos(hn)*14)),dt=Math.hypot(N-u.x,rt-u.z)*Cr([u.x+jt*2.6,5,u.z+pe*2.6],[N,6,rt])-De*.35;dt>cn&&(cn=dt,Nt=[N,6,rt])}return Nt})(),ve=()=>{o.cam.position.set(...fe),o.cam.lookAt(u.x,5.4,u.z)};if(await gt(650)(Nt=>{H=Dn(Nt),ve()}),Rt("clink",.6),await gt(1e3)(Nt=>{H=1-Dn(Nt),f.position.set(xe(Mt.x,u.x+jt*2.3,Dn(Math.min(1,Nt*1.6))),xe(Mt.y,4.3,Dn(Nt)),xe(Mt.z,u.z+pe*2.3,Dn(Math.min(1,Nt*1.6)))),f.quaternion.copy(Pt).multiply(nt.setFromAxisAngle(xt,Nt*7)),ve()}),At==="pig"&&t.alive){let Nt=o.room.pig.position;await gt(1500)(cn=>{o.cam.position.set(Nt.x-4.6,8.3,Nt.z+4.6),o.cam.lookAt(Nt.x,6.8,Nt.z),f.rotation.set(Math.PI/2,0,0),f.quaternion.setFromAxisAngle(yt,-.75).multiply(nt.setFromAxisAngle(J,Math.PI/2));let De=Math.min(1,cn*1.5);f.position.set(Nt.x,xe(9.6,6.5,De*De),Nt.z),De>=1&&f.visible&&(f.visible=!1,Rt("clink",.8),o.shake(.12)),o.room.pig.scale.setScalar(1+Math.max(0,Math.sin((cn-.66)*18))*.05*(cn>.66?1:0))})}else await gt(420)(Nt=>{f.scale.setScalar(1-Nt*.9),f.position.y=xe(4.3,3,Nt)});f.visible=!1}if(!t.alive||(await le(350),!t.alive))return;let[Jt,$t]=Ne[At][Math.floor(Math.random()*Ne[At].length)],he=Math.floor(tt*10)/10,Bt=g.filter(jt=>!jt.gone).length;e.innerHTML="",t.card(`<div class="bw">${n.mini(l)}</div><h2>${Jt}</h2><p>${$t}<br>\u6D3B\u4E86 <b>${Jf(he)}</b>\uFF0C\u88AB\u770B\u5230 ${j} \u6B21\uFF0C\u5BB6\u88E1\u9084\u6709 ${Bt} \u679A\u786C\u5E63\u6C92\u88AB\u64BF\u8D70\u3002</p>${n.score("escape2",he)||""}<button type="button" class="gv">\u518D\u8EB2\u4E00\u6B21</button><button type="button" class="nx2">\u73A9\u5225\u7684</button>`,!0),Lt(".gv",t.set).onclick=async jt=>{jt.target.disabled=!0,m=null,await Ft(),t.alive&&ie()},Lt(".nx2",t.set).onclick=()=>{s.close(),n.again&&n.again()}};wn(t,n,{title:"\u786C\u5E63\u751F\u5B58\u6230",text:"\u786C\u5E63\u5F9E\u5091\u7279\u7684\u53E3\u888B\u6389\u51FA\u4F86\uFF0C\u7A81\u7136\u6703\u52D5\u4E86\u3002\u5728\u5BA2\u5EF3\u88E1\u627E\u5730\u65B9\u8EB2\uFF0C\u4E0D\u8981\u88AB\u64BF\u56DE\u53BB\u3002<br><b>\u65B0\u7248\u96E3\u5EA6\u5927\u5E45\u63D0\u5347</b>\uFF1A\u5091\u7279\u4E00\u958B\u5834\u5C31\u6703\u4F86\u627E\uFF0C\u9084\u6703\u8D8A\u8D70\u8D8A\u5FEB\uFF0C\u6BCF\u591A\u6D3B\u4E00\u79D2\u90FD\u4E0D\u5BB9\u6613\u3002<br>\u6EFE\u5F97\u5FEB\u6703\u6709\u8072\u97F3\uFF0C\u6162\u6162\u6ED1\u5F88\u5B89\u975C\u3002\u540C\u4E00\u500B\u5730\u65B9\u8EB2\u592A\u4E45\uFF0C\u5091\u7279\u6703\u62FF\u5438\u5875\u5668\u904E\u4F86\u3002<br>\u9084\u53EF\u4EE5\u6191\u7A7A\u958B\u706B\uFF0C\u6253\u5F97\u5230\u5176\u4ED6\u786C\u5E63\u548C\u5BB6\u5177\uFF0C<b>\u5C0D\u5091\u7279\u6C92\u6709\u7528</b>\u3002<br>\u4E0D\u6642\u6703\u6709\u9650\u6642\u4EFB\u52D9\uFF0C\u6642\u9593\u5167\u6C92\u505A\u5B8C\u4E5F\u7B97\u8F38\u3002",perk:"\u6EFE\u5F97\u6BD4\u8F03\u5FEB",label:"\u958B\u59CB",go:async pt=>(a=pt,l=ln(n,pt),o||$(),await Ft(),ie)})}var ed=[{id:"snack1",art:"steam",title:"\u9EDE\u5FC3\u591C",day:"1/27",wk:"\u4E09",bg:["#17503f","#0a2b22"],ink:"#f4ddaa",hot:"#c4512f"},{id:"spring",art:"toast",title:"\u6625\u9152",day:"2/11",wk:"\u56DB",bg:["#8f2a1c","#4a120c"],ink:"#f7dfa8",hot:"#e9b64f"},{id:"snack2",art:"tea",title:"\u9EDE\u5FC3\u591C",day:"3/9",wk:"\u4E8C",bg:["#ecd9ab","#cfae6c"],ink:"#143c30",hot:"#a63a25"},{id:"nye",art:"nye",title:"\u8DE8\u5E74\u591C\u805A\u6703",day:"12/31",wk:"\u56DB",sub:"\u73FE\u5834\u4EA4\u63DB\u5EE2\u7269",wide:!0,bg:["#123f4a","#071d28"],ink:"#f7dfa8",hot:"#d9603a"}],rv='"Noto Serif TC","Noto Serif CJK TC","Songti TC",serif',Oi=Math.PI;function nd(n){let t=n.wide?1440:800,e=n.wide?960:1200,i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d"),r=(h,b)=>{s.fillStyle=h,s.beginPath(),b(),s.fill()},o=(h,b,_)=>{s.strokeStyle=h,s.lineWidth=b,s.lineCap=s.lineJoin="round",s.beginPath(),_(),s.stroke()},a=(h,b,_,y,I=0)=>s.ellipse(h,b,_,y,I,0,Oi*2),l=(h,b,_,y,I)=>{s.save(),s.translate(h,b),s.rotate(_),s.scale(y,y),I(),s.restore()},c=(h,b,_,y,I,E=0,L=900)=>{s.fillStyle=I,s.font=`${L} ${y}px ${rv}`,s.textAlign="center",s.textBaseline="alphabetic",s.letterSpacing=E+"px",s.fillText(h,b+E/2,_),s.letterSpacing="0px"},f=s.createLinearGradient(0,0,0,e);f.addColorStop(0,n.bg[0]),f.addColorStop(1,n.bg[1]),s.fillStyle=f,s.fillRect(0,0,t,e);let u=t/2,d=n.wide?e*.98:e*.43;s.save(),s.globalAlpha=n.art==="tea"?.3:.13;for(let h=0;h<36;h+=2)r(n.art==="tea"?"#fff3cf":"#ffe2a0",()=>{s.moveTo(u,d),s.arc(u,d,1500,h*Oi/18,(h+1)*Oi/18)});if(s.restore(),n.art==="steam"){r("#e9b64f",()=>a(400,500,300,300)),r("#d99a38",()=>a(400,500,268,268));for(let[h,b]of[[270,1],[400,-1],[530,1]])o("rgba(255,246,220,.92)",17,()=>{s.moveTo(h,345),s.bezierCurveTo(h-46*b,300,h+46*b,255,h,208)});for(let h of[700,600]){r("#a86a33",()=>s.roundRect(165,h-6,470,104,16)),r("#c98a48",()=>s.roundRect(165,h-6,470,82,16));for(let b=0;b<12;b++)o("rgba(92,48,18,.5)",3,()=>{s.moveTo(185+b*39,h+2),s.lineTo(185+b*39,h+72)});r("#7c4820",()=>s.rect(165,h+28,470,9)),o("#efc98a",5,()=>{s.moveTo(180,h-1),s.lineTo(620,h-1)})}r("#7c4820",()=>a(400,590,238,62)),r("#e6bd7d",()=>a(400,584,218,51));for(let[h,b,_]of[[300,535,.95],[500,535,.95],[400,552,1.12]])l(h,b,0,_,()=>{r("#e7d9ba",()=>a(0,14,88,56)),r("#fff6e2",()=>{s.moveTo(-86,14),s.bezierCurveTo(-88,-46,-40,-70,0,-76),s.bezierCurveTo(40,-70,88,-46,86,14),s.bezierCurveTo(60,46,-60,46,-86,14)});for(let y of[-1,-.5,0,.5,1])o("rgba(170,132,78,.75)",4,()=>{s.moveTo(y*9,-68),s.quadraticCurveTo(y*36,-42,y*50,-14)});r(n.hot,()=>a(0,-70,9,7))});l(642,640,.32,1,()=>{for(let h of[0,26])r("#8f2a1c",()=>s.roundRect(h,-250,13,420,6)),r("#e9b64f",()=>s.rect(h,-226,13,16))})}if(n.art==="toast"){for(let[b,_,y]of[[150,215,.95],[650,215,.95],[400,170,1.15]])l(b,_,0,y,()=>{o("#e9b64f",5,()=>{s.moveTo(0,-220),s.lineTo(0,-74)}),r("#e4552f",()=>a(0,0,92,70));for(let I of[30,62])o("rgba(255,205,120,.65)",4,()=>a(0,0,I,70));r("#e9b64f",()=>s.roundRect(-38,-82,76,17,5)),r("#e9b64f",()=>s.roundRect(-38,65,76,17,5));for(let I of[-16,0,16])o("#e9b64f",5,()=>{s.moveTo(I,84),s.lineTo(I,140)})});let h=()=>{r("rgba(255,244,214,.3)",()=>{s.moveTo(-86,-210),s.bezierCurveTo(-98,-60,-60,0,0,6),s.bezierCurveTo(60,0,98,-60,86,-210),s.closePath()}),r("#f0b440",()=>{s.moveTo(-90,-142),s.bezierCurveTo(-90,-46,-54,-8,0,-6),s.bezierCurveTo(54,-8,90,-46,90,-142),s.closePath()}),r("#ffd77d",()=>a(0,-142,90,15));for(let[b,_,y]of[[-38,-80,8],[10,-108,6],[36,-62,9],[-8,-44,6],[-56,-116,5]])r("rgba(255,250,225,.75)",()=>a(b,_,y,y));o("#ffeec4",7,()=>{s.moveTo(-86,-210),s.bezierCurveTo(-98,-60,-60,0,0,6),s.bezierCurveTo(60,0,98,-60,86,-210)}),o("#ffeec4",11,()=>{s.moveTo(0,8),s.lineTo(0,150)}),r("#ffeec4",()=>a(0,156,72,14))};l(300,598,.3,1.02,h),l(500,598,-.3,1.02,h);for(let b=0;b<9;b++){let _=-Oi/2+(b-4)*.32;o("#ffe6a4",9,()=>{s.moveTo(400+Math.cos(_)*85,382+Math.sin(_)*60),s.lineTo(400+Math.cos(_)*(b%2?128:152),382+Math.sin(_)*(b%2?94:112))})}}if(n.art==="tea"){r("#a63a25",()=>a(400,470,285,285)),r("#b94a30",()=>a(400,470,252,252)),r("#f7ecd0",()=>a(400,705,300,54)),r("#d9c08a",()=>a(400,700,256,38)),l(355,560,0,1.12,()=>{o("#1d5a48",26,()=>{s.moveTo(-112,-46),s.bezierCurveTo(-212,-70,-202,70,-100,58)}),r("#1d5a48",()=>{s.moveTo(98,24),s.bezierCurveTo(150,18,150,-60,196,-84),s.lineTo(222,-64),s.bezierCurveTo(190,-20,180,60,92,76)}),r("#1d5a48",()=>a(0,20,136,108)),r("#2b7a62",()=>a(-26,-8,86,58)),r("#1d5a48",()=>a(-14,-12,96,62)),r("#164636",()=>a(0,-78,76,20)),r("#e9b64f",()=>a(0,-108,17,17)),o("#e9b64f",7,()=>s.arc(0,20,60,.25,Oi-.25))}),l(602,640,0,1.05,()=>{r("#8a4a24",()=>{s.moveTo(-56,-10),s.lineTo(56,-10),s.lineTo(40,66),s.lineTo(-40,66),s.closePath()});for(let h of[-30,-10,10,30])o("#c98a48",5,()=>{s.moveTo(h*1.25,-6),s.lineTo(h*.95,62)});for(let[h,b,_]of[[-14,66,28],[-44,50,26],[-70,31,22]])r(h===-44?"#fff1d2":"#ffe2ba",()=>a(0,h,b,_));r("#c4402a",()=>a(0,-98,16,16))});for(let[h,b]of[[228,694],[300,712]]){r("#b9793a",()=>a(h,b,48,20)),r("#d79a55",()=>a(h,b-7,48,20));for(let[_,y]of[[-20,-8],[6,-13],[22,-3],[-4,2]])r("#5a2f16",()=>a(h+_,b-5+y,5,4))}for(let[h,b]of[[600,1],[640,-1]])o("rgba(255,244,214,.9)",11,()=>{s.moveTo(h,420),s.bezierCurveTo(h-30*b,390,h+30*b,360,h,326)})}if(n.art==="nye"){let h=(y,I,E,L,P)=>{for(let x=0;x<P;x++){let S=x/P*Oi*2;o(L,6,()=>{s.moveTo(y+Math.cos(S)*E*.3,I+Math.sin(S)*E*.3),s.lineTo(y+Math.cos(S)*E*.82,I+Math.sin(S)*E*.82)}),r(L,()=>a(y+Math.cos(S)*E,I+Math.sin(S)*E,7,7)),r("#fff1cc",()=>a(y+Math.cos(S+Oi/P)*E*.58,I+Math.sin(S+Oi/P)*E*.58,4.5,4.5))}};h(235,205,150,"#f1bd55",16),h(1215,190,165,"#e8683f",18),h(1010,95,72,"#7fd0b4",12),h(560,96,46,"#7fd0b4",12),s.save();let b=3,_=()=>(b=b*16807%2147483647)/2147483647;for(let y=0;y<t;y+=68){let I=70+_()*150;if(!(y>610&&y<800)){r("#0a2a31",()=>s.rect(y,770-I,64,I+60));for(let E=770-I+16;E<760;E+=25)for(let L=0;L<3;L++)_()>.45&&r("rgba(255,214,130,.8)",()=>s.rect(y+10+L*17,E,9,12))}}r("#0a2a31",()=>{s.moveTo(704,420),s.lineTo(716,420),s.lineTo(724,500),s.lineTo(752,520);for(let y=0;y<5;y++)s.lineTo(764,520+y*52),s.lineTo(750,570+y*52);s.lineTo(752,790),s.lineTo(668,790),s.lineTo(670,778);for(let y=4;y>=0;y--)s.lineTo(670,570+y*52),s.lineTo(656,520+y*52);s.lineTo(696,500)});for(let y=0;y<5;y++)r("rgba(255,214,130,.7)",()=>s.rect(680,536+y*52,60,7));s.restore(),r("#06171d",()=>s.rect(0,768,t,e)),l(255,765,0,1.1,()=>{r("#f3c23c",()=>a(0,0,82,50)),r("#f3c23c",()=>a(44,-56,43,40)),r("#dba52b",()=>a(-14,-4,42,24,-.2)),r("#e8683f",()=>{s.moveTo(80,-60),s.lineTo(118,-50),s.lineTo(80,-38)}),r("#13262b",()=>a(56,-66,6,7)),r("#f3c23c",()=>{s.moveTo(-70,-10),s.lineTo(-108,-44),s.lineTo(-52,-36)})}),l(470,745,-.1,1.05,()=>{r("#c4512f",()=>a(-42,-72,26,20,-.6)),r("#c4512f",()=>a(42,-72,26,20,.6)),o("#c4512f",13,()=>{s.moveTo(-38,56),s.lineTo(-54,78),s.moveTo(38,56),s.lineTo(54,78)}),r("#d9603a",()=>a(0,0,76,76)),r("#fdf1d4",()=>a(0,0,57,57)),o("#17323a",8,()=>{s.moveTo(0,-36),s.lineTo(0,0),s.lineTo(24,15)})}),l(975,800,.18,1.05,()=>{o("#efe0bb",10,()=>{s.moveTo(0,-150),s.lineTo(0,22),s.arc(-20,22,20,0,Oi*.9)}),r("#2f8a72",()=>{s.moveTo(-128,-70),s.quadraticCurveTo(-90,-168,0,-170),s.quadraticCurveTo(66,-168,98,-118),s.lineTo(66,-104),s.lineTo(92,-78),s.lineTo(62,-66),s.quadraticCurveTo(38,-92,16,-66),s.quadraticCurveTo(-20,-94,-50,-66),s.quadraticCurveTo(-90,-94,-128,-70)}),o("#1f6252",5,()=>{s.moveTo(0,-168),s.quadraticCurveTo(-44,-130,-50,-68),s.moveTo(0,-168),s.quadraticCurveTo(24,-120,16,-68)})}),l(1190,765,0,1.1,()=>{r("#3b9a72",()=>s.roundRect(-30,-120,60,132,30)),o("#3b9a72",25,()=>{s.moveTo(-26,-36),s.quadraticCurveTo(-66,-36,-64,-78),s.moveTo(26,-50),s.quadraticCurveTo(66,-50,64,-96)});for(let[y,I]of[[-10,-96],[10,-76],[-10,-52],[12,-34]])o("#d5f0da",4,()=>{s.moveTo(y,I),s.lineTo(y+7,I-9)});r("#e8683f",()=>a(0,-122,15,11)),r("#c4512f",()=>{s.moveTo(-50,0),s.lineTo(50,0),s.lineTo(36,60),s.lineTo(-36,60)}),r("#e07a4c",()=>s.roundRect(-56,-6,112,19,6))});for(let[y,I]of[[1,712],[-1,772]])l(720,I,0,1,()=>{s.scale(y,1),o("#f1bd55",13,()=>{s.moveTo(-92,8),s.quadraticCurveTo(0,-34,84,2)}),o("#f1bd55",13,()=>{s.moveTo(58,-22),s.lineTo(88,4),s.lineTo(52,22)})})}if(n.wide)c(n.title,t/2,250,118,n.ink,16),c(n.day,t/2-52,408,150,n.hot==="#d9603a"?"#ffcf6e":n.hot,2),c(`\uFF08${n.wk}\uFF09`,t/2+232,396,62,n.ink),c(n.sub,t/2,908,66,n.ink,14);else{let h=n.art==="tea";c(n.title,t/2,918,n.title.length>2?132:158,n.ink,n.title.length>2?22:46),c(n.day,t/2-58,1086,158,h?n.hot:"#ffcf6e",2),c(`\uFF08${n.wk}\uFF09`,t/2+(n.day.length>3?212:178),1074,64,n.ink)}let p=n.art==="tea"?"#8a5a24":"#e2b45c";o(p,7,()=>s.roundRect(24,24,t-48,e-48,26)),o(p,2.5,()=>s.roundRect(40,40,t-80,e-80,18));let g=document.createElement("canvas");g.width=g.height=256;let v=g.getContext("2d"),m=v.createImageData(256,256);for(let h=0;h<m.data.length;h+=4)m.data[h]=m.data[h+1]=m.data[h+2]=Math.random()*255,m.data[h+3]=15;return v.putImageData(m,0,0),s.fillStyle=s.createPattern(g,"repeat"),s.fillRect(0,0,t,e),i}var yi=["slam","spin","curl","push","pair","wish","poe","stack","escape"],vn=Math.PI*2/9,Pe=7.4,Zn=4.7,ov={slam:[3.3,0],spin:[3.65,0],curl:[3.3,0],push:[5.1,0],pair:[5.5,0],wish:[3.55,0],poe:[4.6,0],stack:[4.35,0],escape:[4.5,0]},Hn=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Je(i);return s.colorSpace=ge,s.anisotropy=16,s},av='"Noto Serif TC","Noto Serif CJK TC","Songti TC",serif';function lv(n,t){let e=(M,A={})=>new ne({color:M,roughness:.7,...A}),i=(M,A=1,G={})=>new ne({color:M,emissive:M,emissiveIntensity:A,roughness:.6,...G}),s=Hn(256,512,(M,A,G)=>{M.fillStyle="#6b4029",M.fillRect(0,0,A,G);for(let Z=0;Z<150;Z++){M.strokeStyle=`rgba(${Z%3?"28,12,6":"178,112,70"},${.05+Math.random()*.13})`,M.lineWidth=.6+Math.random()*2.2;let $=Math.random()*A,W=Math.random()*9;M.beginPath();for(let T=0;T<=G;T+=16)M.lineTo($+Math.sin(T/70+W)*5,T);M.stroke()}}),r=e("#dcae58",{metalness:1,roughness:.27}),o=new ne({map:s,roughness:.42}),a=e("#2a1812",{roughness:.5}),l=e("#0c1c17",{roughness:.45}),c=e("#efe4c8"),f=e("#e9e4d4",{roughness:.22}),u=e("#124537",{roughness:.3,metalness:.1}),d=new Be({color:"#124a3a",roughness:.9,sheen:.7,sheenRoughness:.45,sheenColor:new ee("#6fcaa8")}),p=new Be({color:"#6d2419",roughness:.9,sheen:.6,sheenRoughness:.45,sheenColor:new ee("#e79a7c")}),g=i("#ffdf9c",2.2),v=e("#2f7a55",{roughness:.6,side:ze}),m=(M,A,G,Z=0,$=0,W=0,T=!0)=>{let w=new zt(A,G);return w.position.set(Z,$,W),w.castShadow=T,w.receiveShadow=!0,M.add(w),w},h=(M,A,G,Z,$,W,T,w,F=0)=>m(M,F?new zs(W,T,w,3,F):new te(W,T,w),A,G,Z+T/2,$),b=(M,A,G,Z,$,W,T,w,F=40)=>m(M,new Yt(W,T,w,F),A,G,Z+w/2,$),_=(M,A,G,Z,$,W)=>m(M,new Ze(W,24,16),A,G,Z,$),y=(M,A,G,Z,$,W,T,w=!0)=>{let F=m(M,new Me(W,T,12,64),A,G,Z,$);return w&&(F.rotation.x=Math.PI/2),F},I=new _r,E={},L=M=>{if(!E[M]){let A=E[M]=new ne({color:"#17463a",metalness:.4,roughness:.36,envMapIntensity:.9});Promise.resolve(t.coin(M)).then(G=>I.loadAsync(G)).then(G=>{G.colorSpace=ge,G.anisotropy=16,A.map=G,A.color.set("#fff"),A.needsUpdate=!0}).catch(()=>{})}return E[M]},P=(M,A,G,Z,$,W,T=0,w=0)=>{let F=new Qt,q=G*.17;m(F,new Yt(G,G,q,48,1,!0),r);for(let st of[1,-1]){let lt=m(F,new We(G*.99,48),L(st>0?A:"back"),0,st*q/2,0);lt.rotation.x=-st*Math.PI/2}return F.position.set(Z,$+(T?G:q/2),W),F.rotation.set(T?Math.PI/2:0,0,0),w&&(T?F.rotation.z=w:F.rotation.y=w),M.add(F),F},x=(M,A,G,Z,$,W,T,w=.9)=>m(M,new Qe(G,Z),new ne({map:A,emissive:"#fff",emissiveMap:A,emissiveIntensity:w,roughness:.8}),$,W,T,!1),S=(M,A,G,Z,$="#f6e3b4",W="#12382d",T=.08)=>Hn(M,A,w=>{let F=w.createRadialGradient(M/2,A/2,10,M/2,A/2,M*.6);F.addColorStop(0,"#fff6d9"),F.addColorStop(1,$),w.fillStyle=$==="dark"?"#0c241d":F,w.fillRect(0,0,M,A),w.fillStyle=W,w.font=`900 ${Z}px ${av}`,w.textAlign="center",w.textBaseline="middle",w.letterSpacing=Z*T+"px",w.fillText(G,M/2+Z*T/2,A/2+Z*.04)}),C=Math.min(t.fine?4096:3072,t.max||4096),U=Hn(C,C,(M,A)=>{M.fillStyle="#0b2a21",M.fillRect(0,0,A,A),M.translate(A/2,A/2);let G=A/2/Pe;for(let T=26;T>2;T--){let w=T*.3*G,F=Math.max(12,Math.round(w/G*8/2)*2);for(let q=0;q<F;q++){let st=(q+T%2/2)*Math.PI*2/F,lt=Math.PI*w/F*1.02;M.save(),M.rotate(st),M.translate(0,-w);for(let[_t,ft]of[[1,"#7d6433"],[.955,T%3?"#0f3a2d":"#4a1d16"],[.68,"#6b562d"],[.64,"#0b2a21"],[.34,"#7d6433"],[.29,T%3?"#14493a":"#5c241a"]])M.fillStyle=ft,M.beginPath(),M.arc(0,0,lt*_t,Math.PI,0),M.lineTo(0,lt*_t*.95),M.closePath(),M.fill();M.restore()}}M.fillStyle="#0f3429",M.beginPath(),M.arc(0,0,1.05*G,0,7),M.fill(),M.strokeStyle="#a8843f";for(let[T,w]of[[1.05,9],[.98,3],[.42,5]])M.lineWidth=w*A/2048,M.beginPath(),M.arc(0,0,T*G,0,7),M.stroke();for(let T=0;T<18;T++)M.rotate(Math.PI/9),M.beginPath(),M.moveTo(0,-.46*G),M.lineTo(.07*G,-.7*G),M.lineTo(0,-.93*G),M.lineTo(-.07*G,-.7*G),M.closePath(),M.fillStyle=T%2?"#a8843f":"#642a1f",M.fill();M.setTransform(1,0,0,1,0,0);let Z=document.createElement("canvas");Z.width=Z.height=512;let $=Z.getContext("2d"),W=$.createImageData(512,512);for(let T=0;T<W.data.length;T+=4)W.data[T]=W.data[T+1]=W.data[T+2]=Math.random()*255,W.data[T+3]=26;$.putImageData(W,0,0),M.fillStyle=M.createPattern(Z,"repeat"),M.fillRect(0,0,A,A)}),k=m(n,new We(Pe+.1,72),new ne({map:U,color:"#b4b4b4",roughness:.96}),0,0,0,!1);k.rotation.x=-Math.PI/2;let H=Hn(2048,2048,(M,A,G)=>{M.scale(2,2),A=G=1024,M.fillStyle="#0f3a2d",M.fillRect(0,0,A,G),M.strokeStyle="rgba(222,178,96,.34)";for(let $=-1;$<10;$++)for(let W=0;W<=8;W++){M.save(),M.translate(W*128+($%2?64:0),$*118+70);for(let T of[58,44,30,15])M.lineWidth=T===58?3.4:1.8,M.beginPath(),M.arc(0,0,T,Math.PI,0),M.stroke();M.beginPath();for(let T of[-.6,-.3,0,.3,.6])M.moveTo(0,0),M.lineTo(Math.sin(T)*58,-Math.cos(T)*58);M.lineWidth=1.3,M.stroke(),M.restore()}M.globalCompositeOperation="lighter";for(let $ of[0,A]){let W=M.createRadialGradient($,G*.4,10,$,G*.4,430);W.addColorStop(0,"rgba(255,196,110,.72)"),W.addColorStop(.35,"rgba(214,140,62,.3)"),W.addColorStop(1,"rgba(160,90,30,0)"),M.fillStyle=W,M.fillRect(0,0,A,G)}M.globalCompositeOperation="multiply";let Z=M.createLinearGradient(0,0,0,G);Z.addColorStop(0,"#8a8a8a"),Z.addColorStop(.25,"#fff"),Z.addColorStop(1,"#c4c4c4"),M.fillStyle=Z,M.fillRect(0,0,A,G)});H.wrapS=ei,H.repeat.set(-9,1);let tt=m(n,new Yt(Pe,Pe,Zn-1.15,108,1,!0,vn/2+Math.PI),new ne({map:H,emissive:"#fff",emissiveMap:H,emissiveIntensity:.24,roughness:.9,side:yn}),0,1.15+(Zn-1.15)/2,0,!1),Q=Hn(1024,512,(M,A,G)=>{M.scale(2,2),A=512,G=256,M.drawImage(s.image,0,0,A,G);for(let Z=0;Z<3;Z++){let $=Z*A/3+14,W=A/3-28;for(let[T,w,F]of[[0,"rgba(20,8,4,.8)",7],[6,"rgba(226,178,96,.85)",2.4],[14,"rgba(20,8,4,.45)",4]])M.strokeStyle=w,M.lineWidth=F,M.beginPath(),M.roundRect($+T,30+T,W-T*2,G-74-T*2,10),M.stroke()}M.fillStyle="rgba(18,8,4,.75)",M.fillRect(0,G-26,A,26)});Q.wrapS=ei,Q.repeat.set(27,1),m(n,new Yt(Pe-.05,Pe-.05,1.15,108,1,!0),new ne({map:Q,roughness:.45,side:yn}),0,.575,0,!1);for(let[M,A]of[[1.16,.045],[Zn-.42,.05],[Zn-.3,.025]])y(n,r,0,M,0,Pe-.07,A);let ut=Hn(2048,2048,(M,A)=>{M.scale(2,2),A=1024,M.fillStyle="#0d2c23",M.fillRect(0,0,A,A),M.translate(A/2,A/2);for(let G=0;G<72;G++)M.rotate(Math.PI/36),M.fillStyle=G%2?"#123d30":"#0d2c23",M.beginPath(),M.moveTo(0,0),M.arc(0,0,A*.47,-.0436,.0436),M.fill(),M.strokeStyle="rgba(222,178,96,.5)",M.lineWidth=1.6,M.beginPath(),M.moveTo(90,0),M.lineTo(A*.47,0),M.stroke();for(let[G,Z]of[[90,8],[104,2],[250,4],[A*.47,9]])M.strokeStyle="#cfa04c",M.lineWidth=Z,M.beginPath(),M.arc(0,0,G,0,7),M.stroke()}),it=m(n,new We(Pe+.1,72),new ne({map:ut,emissive:"#fff",emissiveMap:ut,emissiveIntensity:.35,roughness:.8}),0,Zn,0,!1);it.rotation.x=Math.PI/2,y(n,i("#ffcf86",1.5),0,Zn-.12,0,Pe-.35,.035).castShadow=!1;let j=new Qt;j.position.y=Zn-1.05,n.add(j),b(j,r,0,0,0,.03,.03,1.05,12);for(let[M,A,G]of[[1.15,0,18],[.75,.28,12],[.38,.52,7]]){y(j,r,0,A,0,M,.03);for(let Z=0;Z<G;Z++){let $=Z/G*6.283;_(j,g,Math.cos($)*M,A-.09,Math.sin($)*M,.062).castShadow=!1}}_(j,r,0,-.12,0,.1),j.traverse(M=>M.castShadow=!1);let D=M=>{let A=new Qt;return A.rotation.y=-M,n.add(A),A},R=Hn(128,128,M=>{let A=M.createRadialGradient(64,64,2,64,64,64);A.addColorStop(0,"rgba(255,214,140,.9)"),A.addColorStop(.3,"rgba(255,190,100,.28)"),A.addColorStop(1,"rgba(255,170,70,0)"),M.fillStyle=A,M.fillRect(0,0,128,128)}),B=new en({map:R,transparent:!0,blending:kn,depthWrite:!1}),V=(M,A,G,Z,$,W=0)=>{let T=new zt(new Qe($,$),B);return T.position.set(A,G,Z),T.rotation.y=W,M.add(T),T};for(let M=0;M<9;M++){let A=D((M+.5)*vn),G=-Pe+.14;h(A,o,0,0,G,.46,Zn-.4,.26);for(let Z of[-.17,.17])h(A,r,Z,1.3,G+.135,.022,Zn-2,.02);h(A,r,0,0,G,.56,.14,.36),h(A,r,0,Zn-.62,G,.6,.12,.4),h(A,r,0,1.12,G,.54,.08,.34);for(let Z=0;Z<3;Z++)m(A,new Yt(.13-Z*.03,.05,.16+Z*.13,24,1,!0),Z?r:i("#ffe2ae",1.5,{side:ze}),0,3+Z*0-(Z?.12+Z*.08:0),G+.22,!1);_(A,g,0,3.02,G+.22,.07).castShadow=!1,V(A,0,3.05,G+.36,1.7)}let O=[],K={};yi.forEach((M,A)=>K[M]=D(A*vn));let et=(M,A,G,Z,$,W,T)=>{let w=new Qt,F=Math.atan2($,Pe-.12);w.position.set(Math.sin(F)*(Pe-.15),W,-Math.cos(F)*(Pe-.15)),w.rotation.y=-F,M.add(w),h(w,r,0,0,0,G+.1,Z+.1,.08,.03);let q=x(w,A,G,Z,0,Z/2+.05,.046,.42);if(T){q.userData.poster=A.image,h(w,r,0,Z+.2,.12,G*.55,.035,.06,.012);for(let st of[-1,1])h(w,r,st*G*.2,Z+.08,.06,.018,.13,.1)}return w},Y=(M,A,G,Z,$)=>{let W=nd(ed.find(w=>w.id===A)),T=new Je(W);T.colorSpace=ge,T.anisotropy=16,et(M,T,$,$*W.height/W.width,G,Z,A)},nt=(M,A,G)=>{let Z=document.createElement("canvas");Z.width=Z.height=512;let $=Z.getContext("2d"),W=new Je(Z);W.colorSpace=ge,W.anisotropy=16,$.fillStyle="#0f3a2e",$.fillRect(0,0,512,512),$.translate(256,256);for(let w=0;w<24;w++)$.fillStyle=w%2?"#154a3a":"#0f3a2e",$.beginPath(),$.moveTo(0,0),$.arc(0,0,400,w*Math.PI/12,(w+1)*Math.PI/12),$.fill();$.strokeStyle="#dcae58";for(let[w,F]of[[214,7],[200,2.5]])$.lineWidth=F,$.beginPath(),$.arc(0,0,w,0,7),$.stroke();let T=new Image;T.onload=()=>{let w=Math.min(330/T.width,330/T.height);$.drawImage(T,-T.width*w/2,-T.height*w/2,T.width*w,T.height*w),W.needsUpdate=!0},T.src=t.toy(A),et(M,W,1.02,1.02,G,1.62)},ht=(M,A,G,Z,$)=>{let W=new Qt;W.position.set(A,G,Z),M.add(W),y(W,r,0,0,0,$,$*.07,!1),y(W,r,0,0,0,$*.2,$*.06,!1);for(let w=0;w<5;w++){let F=w*1.2566+.3,q=y(W,r,Math.cos(F)*$*.57,Math.sin(F)*$*.57,0,$*.26,$*.035,!1)}let T=m(W,new Yt($*.93,$*.93,.03,48),l,0,0,-.03);return T.rotation.x=Math.PI/2,W},xt=(M,A,G,Z,$)=>{let W=new Qt;W.position.set(G,0,Z),W.rotation.y=$,M.add(W);let T=new In;T.absarc(0,0,.52,Math.PI*1,Math.PI*2,!1),T.lineTo(.37,0),T.absarc(0,0,.37,Math.PI*2,Math.PI,!0),T.closePath();let w=m(W,new Ln(T,{depth:.62,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:5,curveSegments:28}),A,0,.86,0);w.rotation.x=Math.PI/2;for(let q of[-.445,.445])h(W,A,q,.2,.17,.24,.52,.36,.09);b(W,A,0,.2,.03,.42,.42,.2);let F=m(W,new Ze(.42,32,16),A,0,.42,.05);F.scale.y=.24;for(let q=0;q<4;q++){let st=q*1.571+.785;b(W,r,Math.cos(st)*.34,0,Math.sin(st)*.34+.03,.025,.016,.2,10)}return W},yt=(M,A,G,Z=1)=>{let $=new Qt;$.position.set(A,0,G),$.scale.setScalar(Z),M.add($),b($,r,0,0,0,.24,.17,.42,28);for(let W=0;W<13;W++){let T=W*2.4,w=.7+W%4*.24,F=new In;F.moveTo(0,0),F.quadraticCurveTo(.13,.4,0,.95),F.quadraticCurveTo(-.13,.4,0,0);let q=m($,new Ln(F,{depth:.006,bevelEnabled:!1}),v,0,.36,0);q.rotation.order="YXZ",q.rotation.set(.22+W%4*.16,T,0),q.scale.y=w}},J=(M,A,G,Z,$,W,T,w,F=.032)=>{for(let q=0;q<T;q++)for(let st of[-1,1])_(M,g,A-$/2+$*q/(T-1),G+st*W/2,Z,F).castShadow=!1;for(let q=1;q<w;q++)for(let st of[-1,1])_(M,g,A+st*$/2,G-W/2+W*q/w,Z,F).castShadow=!1};{let M=K.slam,A=-Pe+.12;h(M,a,0,0,A,2.7,3.05,.14);for(let $ of[-1,1]){h(M,p,$*.62,.06,A+.06,1.18,2.86,.12,.03);for(let w=0;w<4;w++)for(let F=0;F<7;F++)_(M,r,$*.62-.4+w*.267,.42+F*.36,A+.13,.02);let W=y(M,r,$*.62,2.05,A+.13,.27,.035,!1),T=m(M,new We(.26,32),i("#ffd894",.9),$*.62,2.05,A+.128,!1);h(M,r,$*.14,.95,A+.15,.05,.6,.05,.02)}for(let[$,W,T]of[[2.9,3.05,.09],[1.44,-1,0]])T&&h(M,r,0,W,A+.02,$,T,.24);h(M,l,0,3.2,A+.2,2.9,.78,.5,.05),h(M,r,0,3.16,A+.2,3,.06,.58),h(M,r,0,3.96,A+.2,3,.06,.58),x(M,S(1024,256,"\u653E\u6620\u5927\u5EF3",150,"#f1d79b","#5e1f16",.18),2.56,.56,0,3.59,A+.462,.95),J(M,0,3.59,A+.47,2.76,.69,17,4);for(let $ of[-1,1]){let W=$*1.02;b(M,r,W,0,-5.6,.15,.17,.05),b(M,r,W,0,-5.6,.025,.025,.95,14),_(M,r,W,.99,-5.6,.055);let T=new Ui([[1.02,.86,-5.6],[1.28,.62,-5.75],[1.6,.56,-5.95],[1.9,.72,-6.15],[2.05,.86,-6.3]].map(w=>new X(w[0]*$,w[1],w[2])));m(M,new ns(T,30,.035,10),p),b(M,r,$*2.05,0,-6.3,.15,.17,.05),b(M,r,$*2.05,0,-6.3,.025,.025,.95,14),_(M,r,$*2.05,.99,-6.3,.055)}let G=-4.2;b(M,r,0,0,G,.4,.44,.05),b(M,o,0,.05,G,.09,.15,.52),b(M,o,0,.56,G,.86,.8,.1,64),b(M,e("#1d5a47",{roughness:.98}),0,.655,G,.79,.79,.01,64),y(M,r,0,.665,G,.82,.035),y(M,r,0,.666,G,.6,.004),P(M,"13",.21,-.22,.665,G+.3),P(M,"23",.21,.2,.72,G-.16).rotation.set(-.42,0,-.3),xt(M,d,-1.42,G-.25,1.35),xt(M,d,1.42,G-.25,-1.35)}{let M=K.spin,A=-4.8;b(M,r,0,0,A,.62,.68,.07,8),b(M,o,0,.07,A,.4,.54,.7,8);for(let W=0;W<8;W++){let T=(W+.5)*.7854,w=h(M,r,Math.cos(T)*.47,.1,A+Math.sin(T)*.47,.03,.64,.03)}let G=[[0,0],[.35,.02],[.62,.1],[.82,.24],[.92,.4],[.98,.4],[.9,.18],[.66,-.02],[.3,-.1],[0,-.1]].map(W=>new St(...W));m(M,new Cn(G,64),new ne({color:"#17463a",roughness:.3,metalness:.35,side:ze}),0,.87,A),y(M,r,0,1.27,A,.95,.045),y(M,r,0,.975,A,.6,.012);for(let W of[.4,2.5,4.6]){let T=h(M,p,Math.cos(W)*1.02,1.2,A+Math.sin(W)*1.02,.16,.13,.22,.03);T.rotation.y=-W,_(M,r,Math.cos(W)*1.14,1.26,A+Math.sin(W)*1.14,.045)}let Z=P(M,"07",.24,-.2,.92,A+.1,1,.5);Z.rotation.x=1.35;let $=P(M,"20",.24,.24,.94,A-.12,1,-.6);$.rotation.x=1.75,Y(M,"snack1",-1.5,1.42,1.2),Y(M,"spring",0,1.5,1.2),Y(M,"snack2",1.5,1.42,1.2),yt(M,-2.1,-6.35,1.05)}{let M=K.curl,A=-4.95,G=3.4;for(let W of[A-G/2+.35,A+G/2-.35])for(let T of[-.42,.42])b(M,r,T,0,W,.05,.035,.62,16);h(M,o,0,.6,A,1.34,.2,G+.2,.05);let Z=Hn(384,1024,(W,T,w)=>{let F=W.createLinearGradient(0,0,T,w);F.addColorStop(0,"#e6f4f0"),F.addColorStop(.5,"#cfe6e2"),F.addColorStop(1,"#e9f5f2"),W.fillStyle=F,W.fillRect(0,0,T,w),W.strokeStyle="rgba(255,255,255,.75)";for(let q=0;q<70;q++){W.lineWidth=.7+Math.random();let st=Math.random()*T,lt=Math.random()*w;W.beginPath(),W.moveTo(st,lt),W.lineTo(st+(Math.random()-.5)*70,lt+(Math.random()-.5)*190),W.stroke()}for(let[q,st]of[[150,"#1d6a54"],[104,"#eef7f4"],[62,"#a8432f"],[24,"#f4ead0"]])W.fillStyle=st,W.beginPath(),W.arc(T/2,190,q,0,7),W.fill();W.fillStyle="rgba(168,67,47,.7)",W.fillRect(0,760,T,8)}),$=m(M,new Qe(1.14,G),new Be({map:Z,roughness:.12,clearcoat:1,envMapIntensity:1.1}),0,.806,A);$.rotation.x=-Math.PI/2;for(let W of[-1,1])h(M,r,W*.6,.8,A,.05,.05,G+.1,.015);for(let[W,T,w]of[["02",.1,-6],["28",-.26,-5.6],["11",.33,-5.75],["15",-.05,-4.05]])P(M,W,.15,T,.806,w);ht(M,-1.15,2.35,-Pe+.32,.5),ht(M,0,2.75,-Pe+.18,.66),ht(M,1.15,2.35,-Pe+.32,.5),xt(M,p,-1.75,-5.9,.75),xt(M,p,1.75,-5.9,-.75)}{let M=K.push,A=-6.55;h(M,u,0,0,A,1.75,.92,1.05,.05),h(M,o,0,.92,A-.42,1.75,1.75,.2);for(let F of[-1,1])h(M,u,F*.83,.92,A,.1,1.75,1.05,.03),h(M,r,F*.89,.05,A+.53,.03,2.6,.03);h(M,u,0,2.55,A,1.75,.14,1.05,.03),h(M,l,0,2.68,A+.22,1.75,.46,.6,.05),x(M,S(768,192,"\u63A8\u5E63\u6A5F",132,"#ffd98c","#7a2417",.2),1.5,.34,0,2.91,A+.525,1.1),J(M,0,2.91,A+.54,1.64,.42,11,3,.026),h(M,e("#245f4e",{roughness:.5,metalness:.3}),0,.92,A+.02,1.56,.07,.85),h(M,e("#2f7a64",{roughness:.45,metalness:.3}),0,.98,A-.16,1.56,.14,.5);let G=7,Z=()=>(G=G*16807%2147483647)/2147483647;for(let F=0;F<46;F++){let q=F<20,st=String(1+Math.floor(Z()*30)).padStart(2,"0"),lt=P(M,st,.1,(Z()-.5)*1.36,(q?1.12:.99)+Z()*.05,q?A-.34+Z()*.36:A+.16+Z()*.24);lt.rotation.x=(Z()-.5)*.35,lt.rotation.z=(Z()-.5)*.35}let $=si("4",!0);$.scale.setScalar(.15),$.position.set(.4,1.14,A-.05),M.add($);let W=si("1",!0);W.scale.setScalar(.15),W.position.set(-.42,1.14,A-.1),M.add(W);let T=x(M,Hn(512,512,(F,q)=>{F.fillStyle="#0f3a2e",F.fillRect(0,0,q,q),F.translate(q/2,q);for(let st=0;st<24;st++)F.fillStyle=st%2?"#e5b75f":"#1d5e4b",F.beginPath(),F.moveTo(0,0),F.arc(0,0,800,Math.PI+st*Math.PI/24,Math.PI+(st+1)*Math.PI/24),F.fill()}),1.56,1.5,0,1.8,A-.31,.55);h(M,l,0,.28,A+.53,1.1,.34,.03,.02),h(M,r,0,.62,A+.54,1.5,.03,.03),h(M,r,.6,.72,A+.55,.16,.1,.04,.01);let w=m(M,new Qe(1.6,1.6),new Be({color:"#dff5ea",transparent:!0,opacity:.07,roughness:.05,metalness:0}),0,1.78,A+.5,!1);nt(M,"5",-1.66),nt(M,"6",1.66)}{let M=K.pair,A=-Pe+.22;h(M,o,0,1.38,A,3,2.5,.12,.04),h(M,r,0,1.46,A+.045,2.86,2.34,.05);let G=h(M,e("#134437",{roughness:.95}),0,1.5,A+.06,2.78,2.26,.05),Z={2:"03",9:"19",14:"03",21:"27",25:"10"};for(let $=0;$<30;$++){let W=-1.12+$%6*.448,T=3.42-Math.floor($/6)*.42,w=P(M,Z[$]||"back",.17,0,0,0);w.position.set(W,T,A+.11),w.rotation.x=Math.PI/2}h(M,r,0,3.98,A+.2,1.5,.05,.08,.02);for(let $ of[-.6,.6])h(M,r,$,3.86,A+.1,.03,.14,.2);h(M,o,0,.72,-6.75,2.5,.09,.5,.03),h(M,r,0,.7,-6.75,2.52,.025,.52);for(let $ of[-1.1,1.1])for(let W of[-6.57,-6.93])b(M,r,$,0,W,.03,.02,.72,12);for(let $ of[-.95,.95])b(M,u,$,.81,-6.75,.05,.1,.26),m(M,new Yt(.09,.2,.22,32,1,!0),i("#ffe0a6",1.1,{side:ze}),$,1.17,-6.75,!1),V(M,$,1.15,-6.5,1);h(M,p,-.15,.81,-6.75,.42,.06,.28,.01),h(M,c,-.13,.87,-6.75,.38,.05,.25,.01),ht(M,.38,.97,-6.72,.16),yt(M,-2.05,-6.4),yt(M,2.05,-6.4)}{let M=K.wish,A=-5.25,G=e("#d8d2bd",{roughness:.45}),Z=Hn(512,768,(Tt,wt,Ct)=>{let Ht=Tt.createLinearGradient(0,0,0,Ct);Ht.addColorStop(0,"#0a2f3a"),Ht.addColorStop(.6,"#175a55"),Ht.addColorStop(1,"#2d7c66"),Tt.fillStyle=Ht,Tt.fillRect(0,0,wt,Ct);for(let Gt=0;Gt<90;Gt++)Tt.fillStyle=`rgba(255,236,180,${.3+Math.random()*.7})`,Tt.beginPath(),Tt.arc(Math.random()*wt,Math.random()*Ct*.72,Math.random()*2.6+.6,0,7),Tt.fill();Tt.fillStyle="#ffe9b4",Tt.shadowColor="#ffdf9a",Tt.shadowBlur=50,Tt.beginPath(),Tt.arc(wt*.66,Ct*.27,46,0,7),Tt.fill(),Tt.shadowBlur=0,Tt.fillStyle="#0f4448",Tt.beginPath(),Tt.arc(wt*.7,Ct*.255,40,0,7),Tt.fill()}),$=new In;$.moveTo(-1.15,0),$.lineTo(-1.15,2),$.absarc(0,2,1.15,Math.PI,0,!0),$.lineTo(1.15,0),$.closePath();let W=new Ln($,{depth:.02,bevelEnabled:!1,curveSegments:40}),T=W.attributes.uv;for(let Tt=0;Tt<T.count;Tt++)T.setXY(Tt,(T.getX(Tt)+1.15)/2.3,T.getY(Tt)/3.15);m(M,W,new ne({map:Z,emissive:"#fff",emissiveMap:Z,emissiveIntensity:.6}),0,.5,-Pe+.2,!1);let w=[];for(let Tt=0;Tt<=40;Tt++){let wt=Math.PI-Tt/40*Math.PI;w.push(new X(Math.cos(wt)*1.2,2.5+Math.sin(wt)*1.2,-Pe+.24))}m(M,new ns(new Ui([new X(-1.2,.5,-Pe+.24),new X(-1.2,1.6,-Pe+.24),...w,new X(1.2,1.6,-Pe+.24),new X(1.2,.5,-Pe+.24)]),120,.055,12),r);let F=[[1.02,0],[1.16,.06],[1.12,.14],[1.2,.36],[1.28,.44],[1.27,.5],[1.1,.5],[1.05,.4],[1.02,.12],[0,.12]].map(Tt=>new St(...Tt));m(M,new Cn(F,72),G,0,0,A),y(M,r,0,.46,A,1.285,.018);let q=new Be({color:"#49b09b",transparent:!0,opacity:.72,roughness:.04,metalness:.05,envMapIntensity:1.6,emissive:"#1b6f62",emissiveIntensity:.35}),st=m(M,new We(1.06,64),q,0,.41,A,!1);st.rotation.x=-Math.PI/2,b(M,G,0,.12,A,.12,.2,.7),m(M,new Cn([[0,0],[.2,.02],[.46,.16],[.52,.24],[.45,.24],[.2,.1],[0,.1]].map(Tt=>new St(...Tt)),56),G,0,.8,A);let lt=m(M,new We(.46,48),q,0,1,A,!1);lt.rotation.x=-Math.PI/2,b(M,r,0,.95,A,.05,.09,.3),_(M,r,0,1.29,A,.075);let _t=new en({color:"#d8fff2",transparent:!0,opacity:.34,depthWrite:!1});O.push(Tt=>{_t.opacity=.3+Math.sin(Tt*5)*.07,st.position.y=.41+Math.sin(Tt*1.7)*.004});for(let Tt=0;Tt<9;Tt++){let wt=Tt*.698,Ct=[[.5,1.04],[.62,1.06],[.74,.86],[.8,.42]].map(Ht=>new X(Math.cos(wt)*Ht[0],Ht[1],A+Math.sin(wt)*Ht[0]));m(M,new ns(new Ui(Ct),18,.012,6),_t,0,0,0,!1)}let ft=5,vt=()=>(ft=ft*16807%2147483647)/2147483647;for(let Tt=0;Tt<16;Tt++){let wt=vt()*6.28,Ct=.35+vt()*.6,Ht=P(M,String(1+Tt).padStart(2,"0"),.09,Math.cos(wt)*Ct,.4,A+Math.sin(wt)*Ct);Ht.rotation.x=(vt()-.5)*.3}P(M,"06",.13,.55,.5,A+1.02,1,.2).rotation.x=1.2,yt(M,-1.75,-6.45,1.15),yt(M,1.75,-6.45,1.15)}{let M=K.poe,A=-6.1,G=Hn(512,512,($,W)=>{let T=$.createRadialGradient(W/2,W/2,40,W/2,W/2,W/2);T.addColorStop(0,"#fff0c4"),T.addColorStop(.75,"#f2c777"),T.addColorStop(1,"#b9762f"),$.fillStyle=T,$.fillRect(0,0,W,W),$.strokeStyle="rgba(120,50,20,.55)",$.lineWidth=7;for(let w=-3;w<4;w++)$.beginPath(),$.moveTo(W/2+w*72,0),$.lineTo(W/2+w*72,W),$.moveTo(0,W/2+w*72),$.lineTo(W,W/2+w*72),$.stroke()});x(M,G,1,1,0,2.45,-Pe+.2,.8).geometry=new We(.92,56),y(M,o,0,2.45,-Pe+.24,.98,.08,!1),y(M,r,0,2.45,-Pe+.28,.89,.018,!1),h(M,a,0,.86,A,2.2,.09,.72,.02),h(M,p,0,.62,A+.3,2,.24,.04);for(let $=0;$<9;$++)_(M,r,-.88+$*.22,.74,A+.33,.026);h(M,r,0,.85,A+.365,2.2,.02,.02);for(let $ of[-1,1])for(let W of[-.28,.28])h(M,a,$*.98,0,A+W,.09,.86,.09,.02);for(let $ of[-1,1]){let W=h(M,a,$*1.14,.9,A,.26,.07,.72,.02);W.rotation.z=$*.5}b(M,r,0,.95,A-.12,.2,.13,.16),y(M,r,0,1.11,A-.12,.2,.018);for(let $ of[-.05,0,.05])b(M,p,$,1.08,A-.12,.006,.006,.34,6),_(M,i("#ff8a4a",3),$,1.43,A-.12,.011);for(let $ of[-1,1]){b(M,r,$*.72,.95,A-.1,.05,.09,.1),b(M,p,$*.72,1.05,A-.1,.045,.045,.24,20);let W=_(M,i("#ffd27a",3),$*.72,1.34,A-.1,.026);W.scale.y=1.9,V(M,$*.72,1.36,A,.8)}b(M,r,0,.95,A+.2,.36,.33,.02,48),P(M,"22",.13,-.15,.97,A+.21);let Z=P(M,"back",.13,.16,.97,A+.18);for(let $ of[-1,1]){let W=$*1.5;b(M,r,W,3.5,-6.3,.012,.012,1.2,8);let T=_(M,i("#e0553a",.75),W,3.1,-6.3,.33);T.scale.y=.82;for(let w=0;w<6;w++){let F=y(M,r,W,3.1,-6.3,.335,.007,!1);F.rotation.y=w*.5236,F.scale.y=.82}b(M,r,W,3.35,-6.3,.13,.15,.05),b(M,r,W,2.8,-6.3,.15,.13,.05),b(M,p,W,2.46,-6.3,.02,.045,.34,12),V(M,W,3.1,-5.9,1.9)}for(let $ of[-1,1])b(M,p,$*.62,0,-5.05,.26,.24,.1,36),b(M,p,$*.62,.1,-5.05,.27,.27,.07,36)}{let M=K.stack,A=-5.55;h(M,o,0,0,A,3.1,1.02,.62,.04);for(let T=0;T<5;T++)h(M,u,-1.2+T*.6,.2,A+.31,.48,.62,.03,.02),h(M,r,-1.5+T*.6,.14,A+.325,.02,.74,.02);h(M,r,1.5,.14,A+.325,.02,.74,.02),h(M,r,0,.02,A+.03,3.12,.08,.62),h(M,f,0,1.02,A+.02,3.3,.07,.8,.03);let G=11,Z=()=>(G=G*16807%2147483647)/2147483647;for(let T=0;T<17;T++)P(M,String(1+T*7%30).padStart(2,"0"),.17,-.02+Math.sin(T*.55)*.035+(Z()-.5)*.03,1.09+T*.0292,A+.12+(Z()-.5)*.03,0,Z()*6);{let w=e("#8e2f22",{roughness:.35});h(M,w,-1,1.09,A,.74,.2,.56,.03);for(let lt of[-.34,.34])for(let _t of[-.25,.25])h(M,r,-1+lt,1.29,A+_t,.03,.66,.03);h(M,w,-1,1.95,A,.8,.13,.62,.04),h(M,r,-1,1.94,A,.82,.025,.64),x(M,S(384,96,"\u7206\u7C73\u82B1",66,"#ffdf9a","#7a2417",.2),.6,.1,-1,2.016,A+.315,1);let F=420,q=new vr(new Ze(.032,7,5),i("#f6d77c",.32),F),st=new Ye;for(let lt=0;lt<F;lt++){let _t=Z()*6.28,ft=Math.sqrt(Z());st.position.set(-1+Math.cos(_t)*ft*.3,1.3+Z()*.3*(1-ft*.55),A+Math.sin(_t)*ft*.22),st.scale.setScalar(.7+Z()*.6),st.updateMatrix(),q.setMatrixAt(lt,st.matrix)}M.add(q),b(M,r,-1,1.62,A,.12,.15,.14),b(M,r,-1,1.76,A,.012,.012,.2,8),m(M,new te(.7,.66,.52),new Be({color:"#e8fff5",transparent:!0,opacity:.09,roughness:.04}),-1,1.62,A,!1),V(M,-1,1.65,A+.33,1.3)}let $=(T,w,F)=>{let q=Hn(256,64,st=>{for(let lt=0;lt<16;lt++)st.fillStyle=lt%2?"#f3e8cb":"#9c3425",st.fillRect(lt*16,0,16,64)});m(M,new Yt(.11,.08,F,28,1,!0),new ne({map:q,side:ze}),T,1.09+F/2,w);for(let st=0;st<34;st++){let lt=Z()*6.28,_t=Math.sqrt(Z())*.095;m(M,new Ze(.026,7,5),i("#f6d77c",.25),T+Math.cos(lt)*_t,1.09+F+Z()*.045*(1.3-_t*9),w+Math.sin(lt)*_t)}};$(.62,A+.18,.24),$(.88,A+.02,.24);for(let[T,w]of[[1.2,"#c4502f"],[1.38,"#2f8a66"]])b(M,new Be({color:w,roughness:.1,transparent:!0,opacity:.85}),T,1.09,A+.1,.06,.048,.2,24),b(M,c,T+.02,1.2,A+.1,.007,.007,.22,8);let W=-Pe+.3;for(let T of[1.75,2.35]){h(M,o,0,T,W,2.7,.05,.3),h(M,r,0,T,W+.15,2.7,.05,.015);for(let w=0;w<15;w++){let F=["#a8432f","#dcae58","#2f8a66","#e9dfc2","#3b6e86"][(w*3+(T>2?1:0))%5],q=.24+w%3*.06,st=-1.24+w*.177;b(M,new Be({color:F,roughness:.12,clearcoat:.6}),st,T+.05,W,.045,.05,q,18),b(M,r,st,T+.05+q,W,.018,.03,.07,14)}}h(M,l,0,2.95,W+.02,2.3,.62,.16,.03),h(M,r,0,2.92,W+.02,2.36,.03,.2),x(M,S(1024,256,"\u8CA9\u8CE3\u90E8",150,"#f1d79b","#12382d",.3),2.16,.5,0,3.26,W+.105,.95);for(let T of[-.85,.05,.95])b(M,r,T,0,-4.75,.17,.2,.03),b(M,r,T,0,-4.75,.025,.025,.62,14),b(M,p,T,.62,-4.75,.2,.18,.1,36),y(M,r,T,.64,-4.75,.195,.012)}{let M=K.escape,A=-5.9;for(let W of[-1.25,1.25])for(let T of[-.36,.36])b(M,r,W,0,A+T,.035,.022,.24,12);h(M,d,0,.23,A,2.8,.22,1.02,.06);for(let W of[-.62,.62])h(M,d,W,.42,A+.08,1.22,.2,.86,.08);h(M,d,0,.3,A-.42,2.8,.98,.26,.11);for(let W=0;W<6;W++)for(let T=0;T<2;T++)_(M,r,-1.05+W*.42,.82+T*.25,A-.285,.018);for(let W of[-1,1])h(M,d,W*1.36,.23,A,.26,.6,1.02,.1);for(let[W,T,w]of[[-.95,p,.25],[.98,r,-.2]])h(M,T===r?e("#c89a48",{roughness:.95}):T,W,.6,A-.16,.42,.42,.15,.07).rotation.set(-.25,0,w);let G=P(M,"18",.105,.42,0,A+.62,1,-.35);G.rotation.x=1.42,V(M,.42,.12,A+.74,.7);let Z=P(M,"05",.105,-.4,0,A+.2),$=si("w",!1);$.scale.setScalar(.52),$.position.set(-1,0,-4.75),$.rotation.y=.95,M.add($),O.push(W=>{$.parts.head.rotation.y=Math.sin(W*.7)*.32,$.parts.head.rotation.x=.1+Math.sin(W*1.1)*.05,G.position.x=.42+Math.sin(W*.9)*.05}),b(M,r,1.95,0,-6.2,.2,.22,.04),b(M,r,1.95,0,-6.2,.022,.022,1.75,12),m(M,new Yt(.16,.32,.36,40,1,!0),i("#ffdda0",1.1,{side:ze}),1.95,1.86,-6.2,!1),V(M,1.95,1.8,-5.8,1.9);{let W=new Qt;W.position.set(-2,0,-6.2),W.rotation.y=.75,M.add(W);for(let w=0;w<3;w++){let F=w*2.094+.5;b(W,o,Math.cos(F)*.2,0,Math.sin(F)*.2,.02,.026,1.15,10).rotation.set(Math.sin(F)*-.3,0,Math.cos(F)*.3)}h(W,l,0,1.12,0,.3,.36,.5,.04),h(W,r,0,1.12,0,.31,.025,.51);let T=b(W,r,0,1.22,.36,.075,.06,.24,24);T.rotation.x=Math.PI/2;for(let w of[[0,1.72,-.2],[0,1.72,.24]]){let F=ht(W,...w,.21);F.rotation.y=Math.PI/2}}Y(M,"nye",0,1.52,2.35)}let at=Hn(512,512,M=>{let A=M.createRadialGradient(256,256,150,256,256,256);A.addColorStop(0,"rgba(255,200,100,0)"),A.addColorStop(.55,"rgba(255,206,116,.16)"),A.addColorStop(.78,"rgba(255,216,136,.85)"),A.addColorStop(.84,"rgba(255,206,116,.28)"),A.addColorStop(1,"rgba(255,200,100,0)"),M.fillStyle=A,M.fillRect(0,0,512,512)}),z={};for(let[M,A,G,Z]of[["slam",4.2,2.4,2.4],["spin",4.8,2.3,2.3],["curl",4.9,2.3,4.6],["push",6.3,2.7,2.3],["pair",6.5,3.4,1.9],["wish",5.25,3.5,3.5],["poe",5.95,3.3,2.2],["stack",5.4,4.3,2.1],["escape",5.7,4,2.3]]){let $=new zt(new Qe(G,Z),new en({map:at,transparent:!0,blending:kn,depthWrite:!1}));$.rotation.x=-Math.PI/2,$.position.set(0,.015,-A),K[M].add($),z[M]=$}return{bay:K,spot:z,live:O}}function cv(n,t){let e=document.createElement("canvas");e.width=512,e.height=256;let i=e.getContext("2d"),s=i.createLinearGradient(0,0,0,256);s.addColorStop(0,"#ffe9bd"),s.addColorStop(.25,"#8d7a55"),s.addColorStop(.5,"#27483b"),s.addColorStop(1,"#0d1f18"),i.fillStyle=s,i.fillRect(0,0,512,256),i.fillStyle="#fff3d0";for(let c=0;c<9;c++)i.fillRect(c*57+10,84,16,26);i.fillRect(190,6,130,26);let r=new Je(e);r.mapping=ws,r.colorSpace=ge;let o=new ts(t);n.environment=o.fromEquirectangular(r).texture,o.dispose(),r.dispose(),n.environmentIntensity=.5;let a=new ss("#ffd79a",30,0,1.7);a.position.set(0,Zn-1.15,0),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-.002,a.shadow.normalBias=.02,a.shadow.radius=5,a.shadow.camera.near=.3,a.shadow.camera.far=12;let l=new br("#ffdca6",58,14,.62,.9,1.6);return n.add(a,l,l.target,new is("#ffe2b8","#173c30",.42)),c=>{let f=Math.sin(c),u=-Math.cos(c);l.position.set(f*2.2,Zn-.5,u*2.2),l.target.position.set(f*5.6,.7,u*5.6)}}function hv(n,t,e,i=0,s=0){let r=Math.sin(t),o=-Math.cos(t),a=(e<.8?1.9:1.7)-s*2.6;n.fov=e<.8?57:46,n.aspect=e,n.position.set(-r*a,2.15-s*.35,-o*a),n.lookAt(r*6,1.42+i*6-s*.4,o*6),n.updateProjectionMatrix()}function id(n){let{cv:t}=n,e=new mr({canvas:t,antialias:!0,powerPreference:"high-performance"}),i=new gr,s=new un(57,1,.1,40),r=devicePixelRatio||1,o=r<1.5?1.25:1.5,a=r<1.5?2:Math.min(r,2.5);n.fine=!matchMedia("(pointer:coarse)").matches,n.max=e.capabilities.maxTextureSize,e.setPixelRatio(a),i.background=new ee("#071a15"),e.toneMapping=ao,e.toneMappingExposure=1.08,e.shadowMap.enabled=!0,e.shadowMap.type=oo;let l=lv(i,n),c=cv(i,e);e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;let f={},u=D=>D-Math.PI*2*Math.round(D/(Math.PI*2));yi.forEach((D,R)=>{let B=document.createElement("button");B.type="button",B.className="tg",B.dataset.room=D,B.innerHTML=`${n.icon(D)}<span><b>${n.names[D]}</b><i>\u9EDE\u4E00\u4E0B\u958B\u59CB\u73A9</i></span>`,B.onclick=()=>k(D),B.onfocus=()=>{B.matches(":focus-visible")&&C(R)},n.tags.append(B),f[D]=B});let d=n.at===void 0?be?0:-.75:n.at,p=n.at||0,g=0,v=!0,m=0,h=0,b=performance.now(),_=null,y=null,I=2,E=0,L=0,P=-1,x=new X,S=new gi,C=D=>{p=d+u(D*vn-d)},U=D=>{p=(Math.round(p/vn)+D)*vn},k=D=>{if(y)return;let R=yi.indexOf(D);C(R),_=null,Rt("clink",.35),f[D].classList.add("wait");let B=performance.now(),V=Math.min(1,Math.abs(u(R*vn-d))/vn);y={z:0,f:O=>{let K=Math.max(0,Math.min(1,(O-B-V*380)/(be?1:720)));y.z=K*K*(3-2*K),n.fade(Math.max(0,(K-.45)/.55)),K===1&&!y.done&&(y.done=1,Promise.resolve(n.play(D)).then(()=>{f[D].classList.remove("wait"),y=null,n.fade(0),I=3}))}}};t.onpointerdown=D=>{y||(t.setPointerCapture(D.pointerId),_={id:D.pointerId,x:D.clientX,y:D.clientY,sx:D.clientX,sy:D.clientY,vx:0,t:D.timeStamp,far:0,yaw:d})},t.onpointermove=D=>{if(!_||D.pointerId!==_.id)return;let R=D.clientX-_.x,B=D.clientY-_.y,V=Math.max(1,D.timeStamp-_.t);_.far=Math.max(_.far,Math.hypot(D.clientX-_.sx,D.clientY-_.sy));let O=-1.05/Math.min(m,620);d+=R*O,g=Math.max(-.2,Math.min(.42,g+B*.0016)),_.vx=_.vx*.6+R*O/V*.4,_.x=D.clientX,_.y=D.clientY,_.t=D.timeStamp,p=d,_.far>24&&n.idle()},t.onpointerup=t.onpointercancel=D=>{if(!_||D.pointerId!==_.id)return;let R=_;if(_=null,R.far<9&&D.type==="pointerup")return p=Math.round(d/vn)*vn,H(D);let B=d-R.yaw,V=D.timeStamp-R.t>90?0:R.vx;p=Math.round((d+V*260+Math.sign(B)*Math.min(.3,Math.abs(B)*1.4)*vn)/vn)*vn};let H=D=>{let R=t.getBoundingClientRect();S.setFromCamera(new St((D.clientX-R.left)/R.width*2-1,1-(D.clientY-R.top)/R.height*2),s);for(let B of S.intersectObjects(yi.map(V=>l.bay[V]),!0)){if(B.object.material.blending===kn)continue;if(B.object.userData.poster)return n.zoom&&n.zoom(B.object.userData.poster);let V=B.object;for(;V&&!yi.some(et=>l.bay[et]===V);)V=V.parent;let O=yi.find(et=>l.bay[et]===V),K=Math.hypot(B.point.x,B.point.z);return O!=="pair"&&K>Pe-.4||O==="slam"&&K>6.2?void 0:k(O)}},tt=D=>{document.querySelector("dialog[open]:not(#lo)")||(D.key==="ArrowLeft"||D.key==="ArrowRight")&&(U(D.key==="ArrowLeft"?-1:1),n.idle(),D.preventDefault())};document.addEventListener("keydown",tt);let Q=D=>{D.preventDefault();let R=Math.abs(D.deltaX)>Math.abs(D.deltaY)?D.deltaX:D.deltaY;Math.abs(R)>8&&D.timeStamp-(Q.t||-1e9)>330&&(Q.t=D.timeStamp,U(R>0?1:-1),n.idle())};t.addEventListener("wheel",Q,{passive:!1});let ut=D=>{if(!v)return;requestAnimationFrame(ut);let R=D-b,B=Math.min(.05,R/1e3);if(document.hidden||!y&&I<1&&document.querySelector("dialog[open]:not(#lo)")){b=D;return}let V=!_&&!y&&Math.abs(p-d)<8e-4;if(V&&I<1&&R<31)return;b=D;let O=t.clientWidth,K=t.clientHeight;if(!O||!K)return;(O!==m||K!==h)&&(m=O,h=K,e.setSize(O,K,!1)),!V&&D-it>2500&&R<400&&L<600&&(L++,E=E*.95+R*.05,L>45&&E>36&&a>o&&(a=Math.max(o,a*.85),e.setPixelRatio(a),e.setSize(m,h,!1),L=0,E=0)),y&&y.f(D),_||(d+=(p-d)*(be?1:1-Math.exp(-(n.at===void 0&&D-it<1800?2.6:7)*B)),g*=Math.exp(-3*B));let et=D/1e3;for(let ht of l.live)be||ht(et);hv(s,d,m/h,g,y?y.z:0),c(d);let Y=0,nt=9;yi.forEach((ht,xt)=>{let yt=Math.abs(u(xt*vn-d));yt<nt&&(nt=yt,Y=xt)}),yi.forEach((ht,xt)=>{let yt=u(xt*vn-d),J=xt===Y,[at,z]=ov[ht],M=xt*vn,A=f[ht];l.spot[ht].material.opacity=(J?.95:.55)+(be?0:Math.sin(et*2.4+xt)*.12),x.set(Math.sin(M)*at,z,-Math.cos(M)*at).project(s);let G=(x.x+1)/2*m,Z=Math.min((1-x.y)/2*h+12,h-(h<560?118:152)),$=Math.abs(yt)<1.1&&x.z<1&&G>-70&&G<m+70;A.style.visibility=$?"":"hidden",$&&(A.style.transform=`translate(${G.toFixed(1)}px,${Z.toFixed(1)}px) translateX(-50%)`,A.classList.toggle("m",J))}),Y!==P&&(P=Y,n.look&&n.look(yi[Y])),e.render(i,s),I>0&&I--},it=performance.now();requestAnimationFrame(ut),t.addEventListener("webglcontextlost",D=>{D.preventDefault(),v&&(j.lost=!0)});let j={lost:!1,step:U,go:k,get yaw(){return Math.round(p/vn)*vn},get at(){return yi[P]},info:()=>({...e.info.render,dpr:a,slow:E}),wake(){I=3},stop(){v=!1,document.removeEventListener("keydown",tt),i.traverse(D=>{if(D.geometry&&D.geometry.dispose(),D.material)for(let R of[D.material].flat()){for(let B of["map","emissiveMap"])R[B]&&R[B].dispose();R.dispose()}}),i.environment&&i.environment.dispose(),e.dispose(),e.forceContextLoss()}};return j}return cd(uv);})();
