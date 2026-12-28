var GAMES3D=(()=>{var Wa=Object.defineProperty;var id=Object.getOwnPropertyDescriptor;var sd=Object.getOwnPropertyNames;var rd=Object.prototype.hasOwnProperty;var od=(n,t)=>{for(var e in t)Wa(n,e,{get:t[e],enumerable:!0})},ad=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of sd(t))!rd.call(n,s)&&s!==e&&Wa(n,s,{get:()=>t[s],enumerable:!(i=id(t,s))||i.enumerable});return n};var ld=n=>ad(Wa({},"__esModule",{value:!0}),n);var uv={};od(uv,{TOYS:()=>cs,arena:()=>yh,balance:()=>uh,curl:()=>Df,escape:()=>Jf,ice:()=>Mh,lay:()=>mh,lounge:()=>nd,machine:()=>ph,pair:()=>Uf,poe:()=>Cf,push:()=>Af,read:()=>gh,slam:()=>_f,spin:()=>Rf,stack:()=>bf,tally:()=>go,toy:()=>Tf,wish:()=>zf});var cd=0,Rh=1,hd=2;var Gu=1,ao=2,Ai=3,Qi=0,yn=1,ze=2,Ki=0,or=1,Bn=2,Ph=3,Ih=4,ud=5,_s=100,fd=101,dd=102,pd=103,md=104,gd=200,xd=201,vd=202,yd=203,Al=204,Cl=205,_d=206,Md=207,bd=208,wd=209,Sd=210,Td=211,Ed=212,Ad=213,Cd=214,Rl=0,Pl=1,Il=2,hr=3,Ll=4,Dl=5,Ul=6,zl=7,Wu=0,Rd=1,Pd=2,ji=0,Id=1,Ld=2,Dd=3,lo=4,Ud=5,zd=6,Nd=7;var Xu=300,ur=301,fr=302,Ss=303,Nl=304,Ta=306,ni=1e3,bs=1001,Fl=1002,kn=1003,Fd=1004;var bo=1005;var di=1006,Xa=1007;var ws=1008;var Ii=1009,qu=1010,$u=1011,Yr=1012,jc=1013,Ts=1014,pi=1015,co=1016,Qc=1017,Jc=1018,dr=1020,Yu=35902,Zu=1021,Ku=1022,ei=1023,ju=1024,Qu=1025,ar=1026,pr=1027,th=1028,eh=1029,Ju=1030,nh=1031;var ih=1033,Jo=33776,ta=33777,ea=33778,na=33779,Ol=35840,kl=35841,Bl=35842,Vl=35843,Hl=36196,Gl=37492,Wl=37496,Xl=37808,ql=37809,$l=37810,Yl=37811,Zl=37812,Kl=37813,jl=37814,Ql=37815,Jl=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,ia=36492,rc=36494,oc=36495,tf=36283,ac=36284,lc=36285,cc=36286;var sa=2300,hc=2301,qa=2302,Lh=2400,Dh=2401,Uh=2402;var Od=3200,kd=3201;var ef=0,Bd=1,Yi="",ge="srgb",Sr="srgb-linear",Ea="linear",Ie="srgb";var ks=7680;var zh=519,Vd=512,Hd=513,Gd=514,nf=515,Wd=516,Xd=517,qd=518,$d=519,uc=35044;var Nh="300 es",Ci=2e3,ra=2001,Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $a=Math.PI/180,oa=180/Math.PI;function Ri(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function gn(n,t,e){return Math.max(t,Math.min(e,n))}function Yd(n,t){return(n%t+t)%t}function Ya(n,t,e){return(1-e)*n+e*t}function fi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var St=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],p=i[2],d=i[5],g=i[8],y=s[0],m=s[3],u=s[6],b=s[1],_=s[4],v=s[7],I=s[2],E=s[5],L=s[8];return r[0]=o*y+a*b+l*I,r[3]=o*m+a*_+l*E,r[6]=o*u+a*v+l*L,r[1]=c*y+f*b+h*I,r[4]=c*m+f*_+h*E,r[7]=c*u+f*v+h*L,r[2]=p*y+d*b+g*I,r[5]=p*m+d*_+g*E,r[8]=p*u+d*v+g*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=f*o-a*c,p=a*l-f*r,d=c*r-o*l,g=e*h+i*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=h*y,t[1]=(s*c-f*i)*y,t[2]=(a*i-s*o)*y,t[3]=p*y,t[4]=(f*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Za.makeScale(t,e)),this}rotate(t){return this.premultiply(Za.makeRotation(-t)),this}translate(t,e){return this.premultiply(Za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Za=new ae;function sf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zd(){let n=Zr("canvas");return n.style.display="block",n}var Fh={};function Hr(n){n in Fh||(Fh[n]=!0,console.warn(n))}function Kd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function jd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(n.r=Pi(n.r),n.g=Pi(n.g),n.b=Pi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(n.r=lr(n.r),n.g=lr(n.g),n.b=lr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Yi?Ea:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Oh=[.64,.33,.3,.6,.15,.06],kh=[.2126,.7152,.0722],Bh=[.3127,.329],Vh=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[Sr]:{primaries:Oh,whitePoint:Bh,transfer:Ea,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:kh,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:Oh,whitePoint:Bh,transfer:Ie,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:kh,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}});var Bs,fc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bs===void 0&&(Bs=Zr("canvas")),Bs.width=t.width,Bs.height=t.height;let i=Bs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tp=0,An=class n extends Ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=bs,s=bs,r=di,o=ws,a=ei,l=Ii,c=n.DEFAULT_ANISOTROPY,f=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ri(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ni:t.x=t.x-Math.floor(t.x);break;case bs:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ni:t.y=t.y-Math.floor(t.y);break;case bs:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Xu;An.DEFAULT_ANISOTROPY=1;var Ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],p=l[1],d=l[5],g=l[9],y=l[2],m=l[6],u=l[10];if(Math.abs(f-p)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+p)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,I=(u+1)/2,E=(f+p)/4,L=(h+y)/4,P=(g+m)/4;return _>v&&_>I?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=L/i):v>I?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=P/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=L/r,s=P/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(p-f)*(p-f));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-y)/b,this.z=(p-f)/b,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends Ji{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new An(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends dc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},la=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],p=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(h!==y||l!==p||c!==d||f!==g){let m=1-a,u=l*p+c*d+f*g+h*y,b=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let I=Math.sqrt(_),E=Math.atan2(I,u*b);m=Math.sin(m*E)/I,a=Math.sin(a*E)/I}let v=a*b;if(l=l*m+p*v,c=c*m+d*v,f=f*m+g*v,h=h*m+y*v,m===1-a){let I=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=I,c*=I,f*=I,h*=I}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+f*h+l*d-c*p,t[e+1]=l*g+f*p+c*h-a*d,t[e+2]=c*g+f*d+a*p-l*h,t[e+3]=f*g-a*h-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),h=a(r/2),p=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*f*h+c*d*g,this._y=c*d*h-p*f*g,this._z=c*f*g+p*d*h,this._w=c*f*h-p*d*g;break;case"YXZ":this._x=p*f*h+c*d*g,this._y=c*d*h-p*f*g,this._z=c*f*g-p*d*h,this._w=c*f*h+p*d*g;break;case"ZXY":this._x=p*f*h-c*d*g,this._y=c*d*h+p*f*g,this._z=c*f*g+p*d*h,this._w=c*f*h-p*d*g;break;case"ZYX":this._x=p*f*h-c*d*g,this._y=c*d*h+p*f*g,this._z=c*f*g-p*d*h,this._w=c*f*h+p*d*g;break;case"YZX":this._x=p*f*h+c*d*g,this._y=c*d*h+p*f*g,this._z=c*f*g-p*d*h,this._w=c*f*h-p*d*g;break;case"XZY":this._x=p*f*h-c*d*g,this._y=c*d*h-p*f*g,this._z=c*f*g+p*d*h,this._w=c*f*h+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],h=e[10],p=i+a+h;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-e)*f)/c,p=Math.sin(e*f)/c;return this._w=o*h+this._w*p,this._x=i*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*f,this.y=i+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ja.copy(this).projectOnVector(t),this.sub(ja)}reflect(t){return this.sub(ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new X,Gh=new fn,Di=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wo.copy(i.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),So.subVectors(this.max,Lr),Vs.subVectors(t.a,Lr),Hs.subVectors(t.b,Lr),Gs.subVectors(t.c,Lr),Hi.subVectors(Hs,Vs),Gi.subVectors(Gs,Hs),ds.subVectors(Vs,Gs);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-ds.z,ds.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,ds.z,0,-ds.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-ds.y,ds.x,0];return!Qa(e,Vs,Hs,Gs,So)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,Vs,Hs,Gs,So))?!1:(To.crossVectors(Hi,Gi),e=[To.x,To.y,To.z],Qa(e,Vs,Hs,Gs,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},bi=[new X,new X,new X,new X,new X,new X,new X,new X],Qn=new X,wo=new Di,Vs=new X,Hs=new X,Gs=new X,Hi=new X,Gi=new X,ds=new X,Lr=new X,So=new X,To=new X,ps=new X;function Qa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ps.fromArray(n,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),f=i.dot(ps);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var ep=new Di,Dr=new X,Ja=new X,ts=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ep.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Dr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(Ja)),this.expandByPoint(Dr.copy(t.center).sub(Ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new X,tl=new X,Eo=new X,Wi=new X,el=new X,Ao=new X,nl=new X,Kr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){tl.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(tl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Eo),a=Wi.dot(this.direction),l=-Wi.dot(Eo),c=Wi.lengthSq(),f=Math.abs(1-o*o),h,p,d,g;if(f>0)if(h=o*l-a,p=o*a-l,g=r*f,h>=0)if(p>=-g)if(p<=g){let y=1/f;h*=y,p*=y,d=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+p*(p+2*l)+c);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(tl).addScaledVector(Eo,p),d}intersectSphere(t,e){wi.subVectors(t.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),f>=0?(r=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-p.z)*h,l=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,l=(t.min.z-p.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,i,s,r){el.subVectors(e,t),Ao.subVectors(i,t),nl.crossVectors(el,Ao);let o=this.direction.dot(nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);let l=a*this.direction.dot(Ao.crossVectors(Wi,Ao));if(l<0)return null;let c=a*this.direction.dot(el.cross(Wi));if(c<0||l+c>o)return null;let f=-a*Wi.dot(nl);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class n{constructor(t,e,i,s,r,o,a,l,c,f,h,p,d,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,f,h,p,d,g,y,m)}set(t,e,i,s,r,o,a,l,c,f,h,p,d,g,y,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=h,u[14]=p,u[3]=d,u[7]=g,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let p=o*f,d=o*h,g=a*f,y=a*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*f,d=l*h,g=c*f,y=c*h;e[0]=p+y*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-g,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*f,d=l*h,g=c*f,y=c*h;e[0]=p-y*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*f,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*f,d=o*h,g=a*f,y=a*h;e[0]=l*f,e[4]=g*c-d,e[8]=p*c+y,e[1]=l*h,e[5]=y*c+p,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*f,e[4]=y-p*h,e[8]=g*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*h+g,e[10]=p-y*h}else if(t.order==="XZY"){let p=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=p*h+y,e[5]=o*f,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*f,e[10]=y*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(np,t,ip)}lookAt(t,e,i){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Xi.crossVectors(i,Nn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Xi.crossVectors(i,Nn)),Xi.normalize(),Co.crossVectors(Nn,Xi),s[0]=Xi.x,s[4]=Co.x,s[8]=Nn.x,s[1]=Xi.y,s[5]=Co.y,s[9]=Nn.y,s[2]=Xi.z,s[6]=Co.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],p=i[9],d=i[13],g=i[2],y=i[6],m=i[10],u=i[14],b=i[3],_=i[7],v=i[11],I=i[15],E=s[0],L=s[4],P=s[8],x=s[12],S=s[1],C=s[5],U=s[9],k=s[13],H=s[2],et=s[6],Q=s[10],ut=s[14],st=s[3],j=s[7],D=s[11],R=s[15];return r[0]=o*E+a*S+l*H+c*st,r[4]=o*L+a*C+l*et+c*j,r[8]=o*P+a*U+l*Q+c*D,r[12]=o*x+a*k+l*ut+c*R,r[1]=f*E+h*S+p*H+d*st,r[5]=f*L+h*C+p*et+d*j,r[9]=f*P+h*U+p*Q+d*D,r[13]=f*x+h*k+p*ut+d*R,r[2]=g*E+y*S+m*H+u*st,r[6]=g*L+y*C+m*et+u*j,r[10]=g*P+y*U+m*Q+u*D,r[14]=g*x+y*k+m*ut+u*R,r[3]=b*E+_*S+v*H+I*st,r[7]=b*L+_*C+v*et+I*j,r[11]=b*P+_*U+v*Q+I*D,r[15]=b*x+_*k+v*ut+I*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],h=t[6],p=t[10],d=t[14],g=t[3],y=t[7],m=t[11],u=t[15];return g*(+r*l*h-s*c*h-r*a*p+i*c*p+s*a*d-i*l*d)+y*(+e*l*d-e*c*p+r*o*p-s*o*d+s*c*f-r*l*f)+m*(+e*c*h-e*a*d-r*o*h+i*o*d+r*a*f-i*c*f)+u*(-s*a*f-e*l*h+e*a*p+s*o*h-i*o*p+i*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=t[9],p=t[10],d=t[11],g=t[12],y=t[13],m=t[14],u=t[15],b=h*m*c-y*p*c+y*l*d-a*m*d-h*l*u+a*p*u,_=g*p*c-f*m*c-g*l*d+o*m*d+f*l*u-o*p*u,v=f*y*c-g*h*c+g*a*d-o*y*d-f*a*u+o*h*u,I=g*h*l-f*y*l-g*a*p+o*y*p+f*a*m-o*h*m,E=e*b+i*_+s*v+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return t[0]=b*L,t[1]=(y*p*r-h*m*r-y*s*d+i*m*d+h*s*u-i*p*u)*L,t[2]=(a*m*r-y*l*r+y*s*c-i*m*c-a*s*u+i*l*u)*L,t[3]=(h*l*r-a*p*r-h*s*c+i*p*c+a*s*d-i*l*d)*L,t[4]=_*L,t[5]=(f*m*r-g*p*r+g*s*d-e*m*d-f*s*u+e*p*u)*L,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*u-e*l*u)*L,t[7]=(o*p*r-f*l*r+f*s*c-e*p*c-o*s*d+e*l*d)*L,t[8]=v*L,t[9]=(g*h*r-f*y*r-g*i*d+e*y*d+f*i*u-e*h*u)*L,t[10]=(o*y*r-g*a*r+g*i*c-e*y*c-o*i*u+e*a*u)*L,t[11]=(f*a*r-o*h*r-f*i*c+e*h*c+o*i*d-e*a*d)*L,t[12]=I*L,t[13]=(f*y*s-g*h*s+g*i*p-e*y*p-f*i*m+e*h*m)*L,t[14]=(g*a*s-o*y*s-g*i*l+e*y*l+o*i*m-e*a*m)*L,t[15]=(o*h*s-f*a*s+f*i*l-e*h*l-o*i*p+e*a*p)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,h=a+a,p=r*c,d=r*f,g=r*h,y=o*f,m=o*h,u=a*h,b=l*c,_=l*f,v=l*h,I=i.x,E=i.y,L=i.z;return s[0]=(1-(y+u))*I,s[1]=(d+v)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(p+u))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+_)*L,s[9]=(m-b)*L,s[10]=(1-(p+y))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let c=1/r,f=1/o,h=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=f,Jn.elements[5]*=f,Jn.elements[6]*=f,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,e.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ci){let l=this.elements,c=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),p=(i+s)/(i-s),d,g;if(a===Ci)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ra)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ci){let l=this.elements,c=1/(e-t),f=1/(i-s),h=1/(o-r),p=(e+t)*c,d=(i+s)*f,g,y;if(a===Ci)g=(o+r)*h,y=-2*h;else if(a===ra)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ws=new X,Jn=new Re,np=new X(0,0,0),ip=new X(1,1,1),Xi=new X,Co=new X,Nn=new X,Wh=new Re,Xh=new fn,mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sp=0,qh=new X,Xs=new fn,Si=new Re,Ro=new X,Ur=new X,rp=new X,op=new fn,$h=new X(1,0,0),Yh=new X(0,1,0),Zh=new X(0,0,1),Kh={type:"added"},ap={type:"removed"},qs={type:"childadded",child:null},il={type:"childremoved",child:null},Ze=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new mi,i=new fn,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ae}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ro.copy(t):Ro.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Ur,Ro,this.up):Si.lookAt(Ro,Ur,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Si),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),qs.child=t,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),il.child=t,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new X(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new X,Ti=new X,sl=new X,Ei=new X,$s=new X,Ys=new X,jh=new X,rl=new X,ol=new X,al=new X,ll=new Ee,cl=new Ee,hl=new Ee,Zi=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ti.subVectors(s,e),Ti.subVectors(i,e),sl.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Ti),l=ti.dot(sl),c=Ti.dot(Ti),f=Ti.dot(sl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,d=(c*l-a*f)*p,g=(o*f-a*l)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,i),hl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(t,e,i,s){return ti.subVectors(i,e),Ti.subVectors(t,e),ti.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ti.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,i),Ys.subVectors(r,i),rl.subVectors(t,i);let l=$s.dot(rl),c=Ys.dot(rl);if(l<=0&&c<=0)return e.copy(i);ol.subVectors(t,s);let f=$s.dot(ol),h=Ys.dot(ol);if(f>=0&&h<=f)return e.copy(s);let p=l*h-f*c;if(p<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector($s,o);al.subVectors(t,r);let d=$s.dot(al),g=Ys.dot(al);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ys,a);let m=f*g-d*h;if(m<=0&&h-f>=0&&d-g>=0)return jh.subVectors(r,s),a=(h-f)/(h-f+(d-g)),e.copy(s).addScaledVector(jh,a);let u=1/(m+y+p);return o=y*u,a=p*u,e.copy(i).addScaledVector($s,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Po={h:0,s:0,l:0};function ul(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=Yd(t,1),e=gn(e,0,1),i=gn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ul(o,r,t+1/3),this.g=ul(o,r,t),this.b=ul(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=ge){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let i=rf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return me.fromWorkingColorSpace(bn.copy(this),t),Math.round(gn(bn.r*255,0,255))*65536+Math.round(gn(bn.g*255,0,255))*256+Math.round(gn(bn.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(bn.copy(this),e);let i=bn.r,s=bn.g,r=bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=ge){me.fromWorkingColorSpace(bn.copy(this),t);let e=bn.r,i=bn.g,s=bn.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Po);let i=Ya(qi.h,Po.h,e),s=Ya(qi.s,Po.s,e),r=Ya(qi.l,Po.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new ee;ee.NAMES=rf;var lp=0,Ui=class extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ri(),this.name="",this.blending=or,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Cl,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Al&&(i.blendSrc=this.blendSrc),this.blendDst!==Cl&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},nn=class extends Ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new X,Io=new St,Qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=uc,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uc&&(t.usage=this.usage),t}};var ca=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},cp=0,Xn=new Re,fl=new Ze,Zs=new X,Fn=new Di,zr=new Di,mn=new X,Be=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sf(t)?ha:ca)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Fn.min,zr.min),Fn.expandByPoint(mn),mn.addVectors(Fn.max,zr.max),Fn.expandByPoint(mn)):(Fn.expandByPoint(zr.min),Fn.expandByPoint(zr.max))}Fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)mn.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(t,c),mn.add(Zs)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new X,l[P]=new X;let c=new X,f=new X,h=new X,p=new St,d=new St,g=new St,y=new X,m=new X;function u(P,x,S){c.fromBufferAttribute(i,P),f.fromBufferAttribute(i,x),h.fromBufferAttribute(i,S),p.fromBufferAttribute(r,P),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,S),f.sub(c),h.sub(c),d.sub(p),g.sub(p);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(y.copy(f).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(C),a[P].add(y),a[x].add(y),a[S].add(y),l[P].add(m),l[x].add(m),l[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,x=b.length;P<x;++P){let S=b[P],C=S.start,U=S.count;for(let k=C,H=C+U;k<H;k+=3)u(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let _=new X,v=new X,I=new X,E=new X;function L(P){I.fromBufferAttribute(s,P),E.copy(I);let x=a[P];_.copy(x),_.sub(I.multiplyScalar(I.dot(x))).normalize(),v.crossVectors(E,x);let C=v.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,C)}for(let P=0,x=b.length;P<x;++P){let S=b[P],C=S.start,U=S.count;for(let k=C,H=C+U;k<H;k+=3)L(t.getX(k+0)),L(t.getX(k+1)),L(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,f=new X,h=new X;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),y=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(p+0,f.x,f.y,f.z),i.setXYZ(p+1,f.x,f.y,f.z),i.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,h=a.normalized,p=new c.constructor(l.length*f),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*f;for(let u=0;u<f;u++)p[g++]=c[d++]}return new Qe(p,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let p=c[f],d=t(p,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,p=c.length;h<p;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let p=0,d=h.length;p<d;p++)f.push(h[p].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new Re,ms=new Kr,Lo=new ts,Jh=new X,Do=new X,Uo=new X,zo=new X,dl=new X,No=new X,tu=new X,Fo=new X,Nt=class extends Ze{constructor(t=new Be,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){No.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],h=r[l];f!==0&&(dl.fromBufferAttribute(h,t),o?No.addScaledVector(dl,f):No.addScaledVector(dl.sub(e),f))}e.add(No)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Lo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Lo,Jh)===null||ms.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(Qh.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Qh),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],u=o[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,I=_;v<I;v+=3){let E=a.getX(v),L=a.getX(v+1),P=a.getX(v+2);s=Oo(this,u,t,i,c,f,h,E,L,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,u=y;m<u;m+=3){let b=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Oo(this,o,t,i,c,f,h,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],u=o[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,I=_;v<I;v+=3){let E=v,L=v+1,P=v+2;s=Oo(this,u,t,i,c,f,h,E,L,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,u=y;m<u;m+=3){let b=m,_=m+1,v=m+2;s=Oo(this,o,t,i,c,f,h,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hp(n,t,e,i,s,r,o,a){let l;if(t.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Qi,a),l===null)return null;Fo.copy(a),Fo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fo);return c<e.near||c>e.far?null:{distance:c,point:Fo.clone(),object:n}}function Oo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Do),n.getVertexPosition(l,Uo),n.getVertexPosition(c,zo);let f=hp(n,t,e,i,Do,Uo,zo,tu);if(f){let h=new X;Zi.getBarycoord(tu,Do,Uo,zo,h),s&&(f.uv=Zi.getInterpolatedAttribute(s,a,l,c,h,new St)),r&&(f.uv1=Zi.getInterpolatedAttribute(r,a,l,c,h,new St)),o&&(f.normal=Zi.getInterpolatedAttribute(o,a,l,c,h,new X),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new X,materialIndex:0};Zi.getNormal(Do,Uo,zo,p.normal),f.face=p,f.barycoord=h}return f}var te=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],p=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(h,2));function g(y,m,u,b,_,v,I,E,L,P,x){let S=v/L,C=I/P,U=v/2,k=I/2,H=E/2,et=L+1,Q=P+1,ut=0,st=0,j=new X;for(let D=0;D<Q;D++){let R=D*C-k;for(let B=0;B<et;B++){let V=B*S-U;j[y]=V*b,j[m]=R*_,j[u]=H,c.push(j.x,j.y,j.z),j[y]=0,j[m]=0,j[u]=E>0?1:-1,f.push(j.x,j.y,j.z),h.push(B/L),h.push(1-D/P),ut+=1}}for(let D=0;D<P;D++)for(let R=0;R<L;R++){let B=p+R+et*D,V=p+R+et*(D+1),O=p+(R+1)+et*(D+1),K=p+(R+1)+et*D;l.push(B,V,K),l.push(V,O,K),st+=6}a.addGroup(d,st,x),d+=st,p+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function mr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=mr(n[e]);for(let s in i)t[s]=i[s]}return t}function up(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function of(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var fp={clone:mr,merge:En},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ua=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new X,eu=new St,nu=new St,un=class extends ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,eu,nu),e.subVectors(nu,eu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($a*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ks=-90,js=1,mc=class extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Ks,js,t,e);s.layers=this.layers,this.add(s);let r=new un(Ks,js,t,e);r.layers=this.layers,this.add(r);let o=new un(Ks,js,t,e);o.layers=this.layers,this.add(o);let a=new un(Ks,js,t,e);a.layers=this.layers,this.add(a);let l=new un(Ks,js,t,e);l.layers=this.layers,this.add(l);let c=new un(Ks,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,p,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},fa=class extends An{constructor(t,e,i,s,r,o,a,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:ur,super(t,e,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gc=class extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new te(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Ki});r.uniforms.tEquirect.value=e;let o=new Nt(s,r),a=e.minFilter;return e.minFilter===ws&&(e.minFilter=di),new mc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},pl=new X,mp=new X,gp=new ae,On=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pl.subVectors(i,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gp.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new ts,ko=new X,Qr=class{constructor(t=new On,e=new On,i=new On,s=new On,r=new On,o=new On){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],h=s[6],p=s[7],d=s[8],g=s[9],y=s[10],m=s[11],u=s[12],b=s[13],_=s[14],v=s[15];if(i[0].setComponents(l-r,p-c,m-d,v-u).normalize(),i[1].setComponents(l+r,p+c,m+d,v+u).normalize(),i[2].setComponents(l+o,p+f,m+g,v+b).normalize(),i[3].setComponents(l-o,p-f,m-g,v-b).normalize(),i[4].setComponents(l-a,p-h,m-y,v-_).normalize(),e===Ci)i[5].setComponents(l+a,p+h,m+y,v+_).normalize();else if(e===ra)i[5].setComponents(a,h,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function af(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xp(n){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<h.length;d++){let g=h[p],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,h[p]=y)}h.length=p+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];n.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Je=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,h=t/a,p=e/l,d=[],g=[],y=[],m=[];for(let u=0;u<f;u++){let b=u*p-o;for(let _=0;_<c;_++){let v=_*h-r;g.push(v,-b,0),y.push(0,0,1),m.push(_/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<a;b++){let _=b+c*u,v=b+c*(u+1),I=b+1+c*(u+1),E=b+1+c*u;d.push(_,v,E),d.push(v,I,E)}this.setIndex(d),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,xm=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,S0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,W0=`#define TOON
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
}`,X0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,Z0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:vp,alphahash_pars_fragment:yp,alphamap_fragment:_p,alphamap_pars_fragment:Mp,alphatest_fragment:bp,alphatest_pars_fragment:wp,aomap_fragment:Sp,aomap_pars_fragment:Tp,batching_pars_vertex:Ep,batching_vertex:Ap,begin_vertex:Cp,beginnormal_vertex:Rp,bsdfs:Pp,iridescence_fragment:Ip,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Np,color_fragment:Fp,color_pars_fragment:Op,color_pars_vertex:kp,color_vertex:Bp,common:Vp,cube_uv_reflection_fragment:Hp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:$p,colorspace_fragment:Yp,colorspace_pars_fragment:Zp,envmap_fragment:Kp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:fm,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:vm,lights_fragment_end:ym,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:wm,map_fragment:Sm,map_pars_fragment:Tm,map_particle_fragment:Em,map_particle_pars_fragment:Am,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Um,normal_fragment_begin:zm,normal_fragment_maps:Nm,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:km,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:$m,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:Km,roughnessmap_fragment:jm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:t0,shadowmap_vertex:e0,shadowmask_pars_fragment:n0,skinbase_vertex:i0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:o0,specularmap_fragment:a0,specularmap_pars_fragment:l0,tonemapping_fragment:c0,tonemapping_pars_fragment:h0,transmission_fragment:u0,transmission_pars_fragment:f0,uv_pars_fragment:d0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:x0,background_frag:v0,backgroundCube_vert:y0,backgroundCube_frag:_0,cube_vert:M0,cube_frag:b0,depth_vert:w0,depth_frag:S0,distanceRGBA_vert:T0,distanceRGBA_frag:E0,equirect_vert:A0,equirect_frag:C0,linedashed_vert:R0,linedashed_frag:P0,meshbasic_vert:I0,meshbasic_frag:L0,meshlambert_vert:D0,meshlambert_frag:U0,meshmatcap_vert:z0,meshmatcap_frag:N0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:k0,meshphong_frag:B0,meshphysical_vert:V0,meshphysical_frag:H0,meshtoon_vert:G0,meshtoon_frag:W0,points_vert:X0,points_frag:q0,shadow_vert:$0,shadow_frag:Y0,sprite_vert:Z0,sprite_frag:K0},zt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ui={basic:{uniforms:En([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:En([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:En([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:En([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:En([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:En([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:En([zt.points,zt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:En([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:En([zt.common,zt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:En([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:En([zt.sprite,zt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:En([zt.common,zt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:En([zt.lights,zt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ui.physical={uniforms:En([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Bo={r:0,b:0,g:0},xs=new mi,j0=new Re;function Q0(n,t,e,i,s,r,o){let a=new ee(0),l=r===!0?0:1,c,f,h=null,p=0,d=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function y(b){let _=!1,v=g(b);v===null?u(a,l):v&&v.isColor&&(u(v,1),_=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===Ta)?(f===void 0&&(f=new Nt(new te(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:mr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(I,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),xs.copy(_.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(xs)),f.material.toneMapped=me.getTransfer(v.colorSpace)!==Ie,(h!==v||p!==v.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=v,p=v.version,d=n.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Nt(new Je(2,2),new qn({name:"BackgroundMaterial",uniforms:mr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=me.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,p=v.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function u(b,_){b.getRGB(Bo,of(n)),i.buffers.color.setClear(Bo.r,Bo.g,Bo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,u(a,l)},render:y,addToRenderList:m}}function J0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(S,C,U,k,H){let et=!1,Q=h(k,U,C);r!==Q&&(r=Q,c(r.object)),et=d(S,k,U,H),et&&g(S,k,U,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,v(S,C,U,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function h(S,C,U){let k=U.wireframe===!0,H=i[S.id];H===void 0&&(H={},i[S.id]=H);let et=H[C.id];et===void 0&&(et={},H[C.id]=et);let Q=et[k];return Q===void 0&&(Q=p(l()),et[k]=Q),Q}function p(S){let C=[],U=[],k=[];for(let H=0;H<e;H++)C[H]=0,U[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:k,object:S,attributes:{},index:null}}function d(S,C,U,k){let H=r.attributes,et=C.attributes,Q=0,ut=U.getAttributes();for(let st in ut)if(ut[st].location>=0){let D=H[st],R=et[st];if(R===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(R=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(R=S.instanceColor)),D===void 0||D.attribute!==R||R&&D.data!==R.data)return!0;Q++}return r.attributesNum!==Q||r.index!==k}function g(S,C,U,k){let H={},et=C.attributes,Q=0,ut=U.getAttributes();for(let st in ut)if(ut[st].location>=0){let D=et[st];D===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(D=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(D=S.instanceColor));let R={};R.attribute=D,D&&D.data&&(R.data=D.data),H[st]=R,Q++}r.attributes=H,r.attributesNum=Q,r.index=k}function y(){let S=r.newAttributes;for(let C=0,U=S.length;C<U;C++)S[C]=0}function m(S){u(S,0)}function u(S,C){let U=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;U[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),H[S]!==C&&(n.vertexAttribDivisor(S,C),H[S]=C)}function b(){let S=r.newAttributes,C=r.enabledAttributes;for(let U=0,k=C.length;U<k;U++)C[U]!==S[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function _(S,C,U,k,H,et,Q){Q===!0?n.vertexAttribIPointer(S,C,U,H,et):n.vertexAttribPointer(S,C,U,k,H,et)}function v(S,C,U,k){y();let H=k.attributes,et=U.getAttributes(),Q=C.defaultAttributeValues;for(let ut in et){let st=et[ut];if(st.location>=0){let j=H[ut];if(j===void 0&&(ut==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),ut==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),j!==void 0){let D=j.normalized,R=j.itemSize,B=t.get(j);if(B===void 0)continue;let V=B.buffer,O=B.type,K=B.bytesPerElement,tt=O===n.INT||O===n.UNSIGNED_INT||j.gpuType===jc;if(j.isInterleavedBufferAttribute){let Y=j.data,nt=Y.stride,ht=j.offset;if(Y.isInstancedInterleavedBuffer){for(let xt=0;xt<st.locationSize;xt++)u(st.location+xt,Y.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let xt=0;xt<st.locationSize;xt++)m(st.location+xt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let xt=0;xt<st.locationSize;xt++)_(st.location+xt,R/st.locationSize,O,D,nt*K,(ht+R/st.locationSize*xt)*K,tt)}else{if(j.isInstancedBufferAttribute){for(let Y=0;Y<st.locationSize;Y++)u(st.location+Y,j.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Y=0;Y<st.locationSize;Y++)m(st.location+Y);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Y=0;Y<st.locationSize;Y++)_(st.location+Y,R/st.locationSize,O,D,R*K,R/st.locationSize*Y*K,tt)}}else if(Q!==void 0){let D=Q[ut];if(D!==void 0)switch(D.length){case 2:n.vertexAttrib2fv(st.location,D);break;case 3:n.vertexAttrib3fv(st.location,D);break;case 4:n.vertexAttrib4fv(st.location,D);break;default:n.vertexAttrib1fv(st.location,D)}}}}b()}function I(){P();for(let S in i){let C=i[S];for(let U in C){let k=C[U];for(let H in k)f(k[H].object),delete k[H];delete C[U]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let C=i[S.id];for(let U in C){let k=C[U];for(let H in k)f(k[H].object),delete k[H];delete C[U]}delete i[S.id]}function L(S){for(let C in i){let U=i[C];if(U[S.id]===void 0)continue;let k=U[S.id];for(let H in k)f(k[H].object),delete k[H];delete U[S.id]}}function P(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:x,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function tg(n,t,e){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),e.update(f,i,h))}function a(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let g=0;g<h;g++)d+=f[g];e.update(d,i,1)}function l(c,f,h,p){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],f[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,p,0,h);let g=0;for(let y=0;y<h;y++)g+=f[y]*p[y];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function eg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==ei&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let P=L===co&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Ii&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==pi&&!P)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:I,maxSamples:E}}function ng(n){let t=this,e=null,i=0,s=!1,r=!1,o=new On,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||i!==0||s;return s=p,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){e=f(h,p,0)},this.setState=function(h,p,d){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,u=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let b=r?0:i,_=b*4,v=u.clippingState||null;l.value=v,v=f(g,p,_,d);for(let I=0;I!==_;++I)v[I]=e[I];u.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,p,d,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let u=d+y*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let _=0,v=d;_!==y;++_,v+=4)o.copy(h[_]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function ig(n){let t=new WeakMap;function e(o,a){return a===Ss?o.mapping=ur:a===Nl&&(o.mapping=fr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ss||a===Nl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new gc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var da=class extends ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sr=4,iu=[.125,.215,.35,.446,.526,.582],Ms=20,ml=new da,su=new ee,gl=null,xl=0,vl=0,yl=!1,ys=(1+Math.sqrt(5))/2,Qs=1/ys,ru=[new X(-ys,Qs,0),new X(ys,Qs,0),new X(-Qs,0,ys),new X(Qs,0,ys),new X(0,ys,-Qs),new X(0,ys,Qs),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],es=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gl,xl,vl),this._renderer.xr.enabled=yl,t.scissorTest=!1,Vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ur||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:co,format:ei,colorSpace:Sr,depthBuffer:!1},s=ou(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(r)),this._blurMaterial=rg(r,t,e)}return s}_compileMaterial(t){let e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,ml)}_sceneToCubeUV(t,e,i,s){let a=new un(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(su),f.toneMapping=ji,f.autoClear=!1;let d=new nn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new Nt(new te,d),y=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,y=!0):(d.color.copy(su),y=!0);for(let u=0;u<6;u++){let b=u%3;b===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):b===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let _=this._cubeSize;Vo(s,b*_,u>2?_:0,_,_),f.setRenderTarget(s),y&&f.render(g,a),f.render(t,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=h,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ur||t.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Vo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ml)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ru[(s-r-1)%ru.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Nt(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ms-1),y=r/g,m=isFinite(r)?1+Math.floor(f*y):Ms;m>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let u=[],b=0;for(let L=0;L<Ms;++L){let P=L/y,x=Math.exp(-P*P/2);u.push(x),L===0?b+=x:L<m&&(b+=2*x)}for(let L=0;L<u.length;L++)u[L]=u[L]/b;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-i;let v=this._sizeLods[s],I=3*v*(s>_-sr?s-_+sr:0),E=4*(this._cubeSize-v);Vo(e,I,E,3*v,2*v),l.setRenderTarget(e),l.render(h,ml)}};function sg(n){let t=[],e=[],i=[],s=n,r=n-sr+1+iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-sr?l=iu[o-n+sr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),f=-c,h=1+c,p=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,g=6,y=3,m=2,u=1,b=new Float32Array(y*g*d),_=new Float32Array(m*g*d),v=new Float32Array(u*g*d);for(let E=0;E<d;E++){let L=E%3*2/3-1,P=E>2?0:-1,x=[L,P,0,L+2/3,P,0,L+2/3,P+1,0,L,P,0,L+2/3,P+1,0,L,P+1,0];b.set(x,y*g*E),_.set(p,m*g*E);let S=[E,E,E,E,E,E];v.set(S,u*g*E)}let I=new Be;I.setAttribute("position",new Qe(b,y)),I.setAttribute("uv",new Qe(_,m)),I.setAttribute("faceIndex",new Qe(v,u)),t.push(I),s>sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ou(n,t,e){let i=new Li(n,t,e);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function rg(n,t,e){let i=new Float32Array(Ms),s=new X(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function au(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function lu(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function og(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ss||l===Nl,f=l===ur||l===fr;if(c||f){let h=t.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new es(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new es(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function ag(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lg(n,t,e,i){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let y=p.morphAttributes[g];for(let m=0,u=y.length;m<u;m++)t.remove(y[m])}p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(h){let p=h.attributes;for(let g in p)t.update(p[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let y=d[g];for(let m=0,u=y.length;m<u;m++)t.update(y[m],n.ARRAY_BUFFER)}}function c(h){let p=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let _=0,v=b.length;_<v;_+=3){let I=b[_+0],E=b[_+1],L=b[_+2];p.push(I,E,E,L,L,I)}}else if(g!==void 0){let b=g.array;y=g.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let I=_+0,E=_+1,L=_+2;p.push(I,E,E,L,L,I)}}else return;let m=new(sf(p)?ha:ca)(p,1);m.version=y;let u=r.get(h);u&&t.remove(u),r.set(h,m)}function f(h){let p=r.get(h);if(p){let d=h.index;d!==null&&p.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function cg(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function c(p,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,p*o,g),e.update(d,i,g))}function f(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,g);let m=0;for(let u=0;u<g;u++)m+=d[u];e.update(m,i,1)}function h(p,d,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)c(p[u]/o,d[u],y[u]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,y,0,g);let u=0;for(let b=0;b<g;b++)u+=d[b]*y[b];e.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function hg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ug(n,t,e){let i=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,p=i.get(a);if(p===void 0||p.count!==h){let x=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",x)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let v=a.attributes.position.count*_,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*I*4*h),L=new la(E,v,I,h);L.type=pi,L.needsUpdate=!0;let P=_*4;for(let S=0;S<h;S++){let C=m[S],U=u[S],k=b[S],H=v*I*4*S;for(let et=0;et<C.count;et++){let Q=et*P;d===!0&&(s.fromBufferAttribute(C,et),E[H+Q+0]=s.x,E[H+Q+1]=s.y,E[H+Q+2]=s.z,E[H+Q+3]=0),g===!0&&(s.fromBufferAttribute(U,et),E[H+Q+4]=s.x,E[H+Q+5]=s.y,E[H+Q+6]=s.z,E[H+Q+7]=0),y===!0&&(s.fromBufferAttribute(k,et),E[H+Q+8]=s.x,E[H+Q+9]=s.y,E[H+Q+10]=s.z,E[H+Q+11]=k.itemSize===4?s.w:1)}}p={count:h,texture:L,size:new St(v,I)},i.set(a,p),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function fg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var pa=class extends An{constructor(t,e,i,s,r,o,a,l,c,f=ar){if(f!==ar&&f!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===ar&&(i=Ts),i===void 0&&f===pr&&(i=dr),super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:kn,this.minFilter=l!==void 0?l:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lf=new An,cu=new pa(1,1),cf=new la,hf=new pc,uf=new fa,hu=[],uu=[],fu=new Float32Array(16),du=new Float32Array(9),pu=new Float32Array(4);function Tr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hu[s];if(r===void 0&&(r=new Float32Array(s),hu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function pn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Aa(n,t){let e=uu[t];e===void 0&&(e=new Int32Array(t),uu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function dg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2fv(this.addr,t),pn(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;n.uniform3fv(this.addr,t),pn(e,t)}}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4fv(this.addr,t),pn(e,t)}}function xg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;pu.set(i),n.uniformMatrix2fv(this.addr,!1,pu),pn(e,i)}}function vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;du.set(i),n.uniformMatrix3fv(this.addr,!1,du),pn(e,i)}}function yg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,i))return;fu.set(i),n.uniformMatrix4fv(this.addr,!1,fu),pn(e,i)}}function _g(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2iv(this.addr,t),pn(e,t)}}function bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3iv(this.addr,t),pn(e,t)}}function wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4iv(this.addr,t),pn(e,t)}}function Sg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2uiv(this.addr,t),pn(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3uiv(this.addr,t),pn(e,t)}}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4uiv(this.addr,t),pn(e,t)}}function Cg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cu.compareFunction=nf,r=cu):r=lf,e.setTexture2D(t||r,s)}function Rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||hf,s)}function Pg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||uf,s)}function Ig(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cf,s)}function Lg(n){switch(n){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return _g;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return Sg;case 36294:return Tg;case 36295:return Eg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Dg(n,t){n.uniform1fv(this.addr,t)}function Ug(n,t){let e=Tr(t,this.size,2);n.uniform2fv(this.addr,e)}function zg(n,t){let e=Tr(t,this.size,3);n.uniform3fv(this.addr,e)}function Ng(n,t){let e=Tr(t,this.size,4);n.uniform4fv(this.addr,e)}function Fg(n,t){let e=Tr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Og(n,t){let e=Tr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function kg(n,t){let e=Tr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Bg(n,t){n.uniform1iv(this.addr,t)}function Vg(n,t){n.uniform2iv(this.addr,t)}function Hg(n,t){n.uniform3iv(this.addr,t)}function Gg(n,t){n.uniform4iv(this.addr,t)}function Wg(n,t){n.uniform1uiv(this.addr,t)}function Xg(n,t){n.uniform2uiv(this.addr,t)}function qg(n,t){n.uniform3uiv(this.addr,t)}function $g(n,t){n.uniform4uiv(this.addr,t)}function Yg(n,t,e){let i=this.cache,s=t.length,r=Aa(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lf,r[o])}function Zg(n,t,e){let i=this.cache,s=t.length,r=Aa(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hf,r[o])}function Kg(n,t,e){let i=this.cache,s=t.length,r=Aa(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||uf,r[o])}function jg(n,t,e){let i=this.cache,s=t.length,r=Aa(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cf,r[o])}function Qg(n){switch(n){case 5126:return Dg;case 35664:return Ug;case 35665:return zg;case 35666:return Ng;case 35674:return Fg;case 35675:return Og;case 35676:return kg;case 5124:case 35670:return Bg;case 35667:case 35671:return Vg;case 35668:case 35672:return Hg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return jg}}var xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}},vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qg(e.type)}},yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},_l=/(\w+)(\])?(\[|\.)?/g;function mu(n,t){n.seq.push(t),n.map[t.id]=t}function Jg(n,t,e){let i=n.name,s=i.length;for(_l.lastIndex=0;;){let r=_l.exec(i),o=_l.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mu(e,c===void 0?new xc(a,n,t):new vc(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new yc(a),mu(e,h)),e=h}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Jg(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function gu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var t1=37297,e1=0;function n1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var xu=new ae;function i1(n){me._getMatrix(xu,me.workingColorSpace,n);let t=`mat3( ${xu.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case Ea:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function vu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+n1(n.getShaderSource(t),o)}else return s}function s1(n,t){let e=i1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function r1(n,t){let e;switch(t){case Id:e="Linear";break;case Ld:e="Reinhard";break;case Dd:e="Cineon";break;case lo:e="ACESFilmic";break;case zd:e="AgX";break;case Nd:e="Neutral";break;case Ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ho=new X;function o1(){me.getLuminanceCoefficients(Ho);let n=Ho.x.toFixed(4),t=Ho.y.toFixed(4),e=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function l1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Gr(n){return n!==""}function yu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _u(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(n){return n.replace(h1,f1)}var u1=new Map;function f1(n,t){let e=ce[t];if(e===void 0){let i=u1.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(n){return n.replace(d1,p1)}function p1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function m1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ao?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function g1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ur:case fr:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fr&&(t="ENVMAP_MODE_REFRACTION"),t}function v1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wu:t="ENVMAP_BLENDING_MULTIPLY";break;case Rd:t="ENVMAP_BLENDING_MIX";break;case Pd:t="ENVMAP_BLENDING_ADD";break}return t}function y1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function _1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=m1(e),c=g1(e),f=x1(e),h=v1(e),p=y1(e),d=a1(e),g=l1(r),y=s.createProgram(),m,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),u.length>0&&(u+=`
`)):(m=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),u=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?ce.tonemapping_pars_fragment:"",e.toneMapping!==ji?r1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,s1("linearToOutputTexel",e.outputColorSpace),o1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),o=_c(o),o=yu(o,e),o=_u(o,e),a=_c(a),a=yu(a,e),a=_u(a,e),o=Mu(o),a=Mu(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=b+m+o,v=b+u+a,I=gu(s,s.VERTEX_SHADER,_),E=gu(s,s.FRAGMENT_SHADER,v);s.attachShader(y,I),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function L(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(y).trim(),k=s.getShaderInfoLog(I).trim(),H=s.getShaderInfoLog(E).trim(),et=!0,Q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(et=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,I,E);else{let ut=vu(s,I,"vertex"),st=vu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+ut+`
`+st)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||H==="")&&(Q=!1);Q&&(C.diagnostics={runnable:et,programLog:U,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:u}})}s.deleteShader(I),s.deleteShader(E),P=new cr(s,y),x=c1(s,y)}let P;this.getUniforms=function(){return P===void 0&&L(this),P};let x;this.getAttributes=function(){return x===void 0&&L(this),x};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,t1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=E,this}var M1=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bc(t),e.set(t,i)),i}},bc=class{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}};function b1(n,t,e,i,s,r,o){let a=new jr,l=new Mc,c=new Set,f=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,C,U,k){let H=U.fog,et=k.geometry,Q=x.isMeshStandardMaterial?U.environment:null,ut=(x.isMeshStandardMaterial?e:t).get(x.envMap||Q),st=ut&&ut.mapping===Ta?ut.image.height:null,j=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let D=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,R=D!==void 0?D.length:0,B=0;et.morphAttributes.position!==void 0&&(B=1),et.morphAttributes.normal!==void 0&&(B=2),et.morphAttributes.color!==void 0&&(B=3);let V,O,K,tt;if(j){let dt=ui[j];V=dt.vertexShader,O=dt.fragmentShader}else V=x.vertexShader,O=x.fragmentShader,l.update(x),K=l.getVertexShaderID(x),tt=l.getFragmentShaderID(x);let Y=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),ht=k.isInstancedMesh===!0,xt=k.isBatchedMesh===!0,yt=!!x.map,J=!!x.matcap,at=!!ut,z=!!x.aoMap,M=!!x.lightMap,A=!!x.bumpMap,G=!!x.normalMap,Z=!!x.displacementMap,$=!!x.emissiveMap,W=!!x.metalnessMap,T=!!x.roughnessMap,w=x.anisotropy>0,F=x.clearcoat>0,q=x.dispersion>0,it=x.iridescence>0,lt=x.sheen>0,_t=x.transmission>0,ft=w&&!!x.anisotropyMap,vt=F&&!!x.clearcoatMap,Tt=F&&!!x.clearcoatNormalMap,Mt=F&&!!x.clearcoatRoughnessMap,Rt=it&&!!x.iridescenceMap,Bt=it&&!!x.iridescenceThicknessMap,Zt=lt&&!!x.sheenColorMap,Vt=lt&&!!x.sheenRoughnessMap,Kt=!!x.specularMap,re=!!x.specularColorMap,Ce=!!x.specularIntensityMap,ot=_t&&!!x.transmissionMap,Lt=_t&&!!x.thicknessMap,gt=!!x.gradientMap,wt=!!x.alphaMap,Ot=x.alphaTest>0,Ft=!!x.alphaHash,ie=!!x.extensions,Fe=ji;x.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let sn={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:V,fragmentShader:O,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:xt,batchingColor:xt&&k._colorsTexture!==null,instancing:ht,instancingColor:ht&&k.instanceColor!==null,instancingMorph:ht&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Sr,alphaToCoverage:!!x.alphaToCoverage,map:yt,matcap:J,envMap:at,envMapMode:at&&ut.mapping,envMapCubeUVHeight:st,aoMap:z,lightMap:M,bumpMap:A,normalMap:G,displacementMap:p&&Z,emissiveMap:$,normalMapObjectSpace:G&&x.normalMapType===Bd,normalMapTangentSpace:G&&x.normalMapType===ef,metalnessMap:W,roughnessMap:T,anisotropy:w,anisotropyMap:ft,clearcoat:F,clearcoatMap:vt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Mt,dispersion:q,iridescence:it,iridescenceMap:Rt,iridescenceThicknessMap:Bt,sheen:lt,sheenColorMap:Zt,sheenRoughnessMap:Vt,specularMap:Kt,specularColorMap:re,specularIntensityMap:Ce,transmission:_t,transmissionMap:ot,thicknessMap:Lt,gradientMap:gt,opaque:x.transparent===!1&&x.blending===or&&x.alphaToCoverage===!1,alphaMap:wt,alphaTest:Ot,alphaHash:Ft,combine:x.combine,mapUv:yt&&y(x.map.channel),aoMapUv:z&&y(x.aoMap.channel),lightMapUv:M&&y(x.lightMap.channel),bumpMapUv:A&&y(x.bumpMap.channel),normalMapUv:G&&y(x.normalMap.channel),displacementMapUv:Z&&y(x.displacementMap.channel),emissiveMapUv:$&&y(x.emissiveMap.channel),metalnessMapUv:W&&y(x.metalnessMap.channel),roughnessMapUv:T&&y(x.roughnessMap.channel),anisotropyMapUv:ft&&y(x.anisotropyMap.channel),clearcoatMapUv:vt&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&y(x.sheenRoughnessMap.channel),specularMapUv:Kt&&y(x.specularMap.channel),specularColorMapUv:re&&y(x.specularColorMap.channel),specularIntensityMapUv:Ce&&y(x.specularIntensityMap.channel),transmissionMapUv:ot&&y(x.transmissionMap.channel),thicknessMapUv:Lt&&y(x.thicknessMap.channel),alphaMapUv:wt&&y(x.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(G||w),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!et.attributes.uv&&(yt||wt),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:nt,skinning:k.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:B,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:yt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:$&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ze,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return sn.vertexUv1s=c.has(1),sn.vertexUv2s=c.has(2),sn.vertexUv3s=c.has(3),c.clear(),sn}function u(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(b(S,x),_(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function b(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){let S=g[x.type],C;if(S){let U=ui[S];C=fp.clone(U.uniforms)}else C=x.uniforms;return C}function I(x,S){let C;for(let U=0,k=f.length;U<k;U++){let H=f[U];if(H.cacheKey===S){C=H,++C.usedTimes;break}}return C===void 0&&(C=new _1(n,S,x,r),f.push(C)),C}function E(x){if(--x.usedTimes===0){let S=f.indexOf(x);f[S]=f[f.length-1],f.pop(),x.destroy()}}function L(x){l.remove(x)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:v,acquireProgram:I,releaseProgram:E,releaseShaderCache:L,programs:f,dispose:P}}function w1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function S1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Su(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,p,d,g,y,m){let u=n[t];return u===void 0?(u={id:h.id,object:h,geometry:p,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},n[t]=u):(u.id=h.id,u.object=h,u.geometry=p,u.material=d,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=y,u.group=m),t++,u}function a(h,p,d,g,y,m){let u=o(h,p,d,g,y,m);d.transmission>0?i.push(u):d.transparent===!0?s.push(u):e.push(u)}function l(h,p,d,g,y,m){let u=o(h,p,d,g,y,m);d.transmission>0?i.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function c(h,p){e.length>1&&e.sort(h||S1),i.length>1&&i.sort(p||wu),s.length>1&&s.sort(p||wu)}function f(){for(let h=t,p=n.length;h<p;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function T1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Su,n.set(i,[o])):s>=r.length?(o=new Su,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function E1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new ee};break;case"SpotLight":e={position:new X,direction:new X,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function A1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var C1=0;function R1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function P1(n){let t=new E1,e=A1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let s=new X,r=new Re,o=new Re;function a(c){let f=0,h=0,p=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let d=0,g=0,y=0,m=0,u=0,b=0,_=0,v=0,I=0,E=0,L=0;c.sort(R1);for(let x=0,S=c.length;x<S;x++){let C=c[x],U=C.color,k=C.intensity,H=C.distance,et=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=U.r*k,h+=U.g*k,p+=U.b*k;else if(C.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(C.sh.coefficients[Q],k);L++}else if(C.isDirectionalLight){let Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ut=C.shadow,st=e.get(C);st.shadowIntensity=ut.intensity,st.shadowBias=ut.bias,st.shadowNormalBias=ut.normalBias,st.shadowRadius=ut.radius,st.shadowMapSize=ut.mapSize,i.directionalShadow[d]=st,i.directionalShadowMap[d]=et,i.directionalShadowMatrix[d]=C.shadow.matrix,b++}i.directional[d]=Q,d++}else if(C.isSpotLight){let Q=t.get(C);Q.position.setFromMatrixPosition(C.matrixWorld),Q.color.copy(U).multiplyScalar(k),Q.distance=H,Q.coneCos=Math.cos(C.angle),Q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Q.decay=C.decay,i.spot[y]=Q;let ut=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,ut.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[y]=ut.matrix,C.castShadow){let st=e.get(C);st.shadowIntensity=ut.intensity,st.shadowBias=ut.bias,st.shadowNormalBias=ut.normalBias,st.shadowRadius=ut.radius,st.shadowMapSize=ut.mapSize,i.spotShadow[y]=st,i.spotShadowMap[y]=et,v++}y++}else if(C.isRectAreaLight){let Q=t.get(C);Q.color.copy(U).multiplyScalar(k),Q.halfWidth.set(C.width*.5,0,0),Q.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=Q,m++}else if(C.isPointLight){let Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),Q.distance=C.distance,Q.decay=C.decay,C.castShadow){let ut=C.shadow,st=e.get(C);st.shadowIntensity=ut.intensity,st.shadowBias=ut.bias,st.shadowNormalBias=ut.normalBias,st.shadowRadius=ut.radius,st.shadowMapSize=ut.mapSize,st.shadowCameraNear=ut.camera.near,st.shadowCameraFar=ut.camera.far,i.pointShadow[g]=st,i.pointShadowMap[g]=et,i.pointShadowMatrix[g]=C.shadow.matrix,_++}i.point[g]=Q,g++}else if(C.isHemisphereLight){let Q=t.get(C);Q.skyColor.copy(C.color).multiplyScalar(k),Q.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[u]=Q,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=p;let P=i.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==b||P.numPointShadows!==_||P.numSpotShadows!==v||P.numSpotMaps!==I||P.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+I-E,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=L,P.directionalLength=d,P.pointLength=g,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=b,P.numPointShadows=_,P.numSpotShadows=v,P.numSpotMaps=I,P.numLightProbes=L,i.version=C1++)}function l(c,f){let h=0,p=0,d=0,g=0,y=0,m=f.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){let _=c[u];if(_.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(_.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=i.point[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function Tu(n){let t=new P1(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function I1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Tu(n),t.set(s,[a])):r>=o.length?(a=new Tu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var wc=class extends Ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sc=class extends Ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`;function U1(n,t,e){let i=new Qr,s=new St,r=new St,o=new Ee,a=new wc({depthPacking:kd}),l=new Sc,c={},f=e.maxTextureSize,h={[Qi]:yn,[yn]:Qi,[ze]:ze},p=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:L1,fragmentShader:D1}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Nt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gu;let u=this.type;this.render=function(E,L,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let x=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ki),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=u!==Ai&&this.type===Ai,H=u===Ai&&this.type!==Ai;for(let et=0,Q=E.length;et<Q;et++){let ut=E[et],st=ut.shadow;if(st===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let j=st.getFrameExtents();if(s.multiply(j),r.copy(st.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/j.x),s.x=r.x*j.x,st.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/j.y),s.y=r.y*j.y,st.mapSize.y=r.y)),st.map===null||k===!0||H===!0){let R=this.type!==Ai?{minFilter:kn,magFilter:kn}:{};st.map!==null&&st.map.dispose(),st.map=new Li(s.x,s.y,R),st.map.texture.name=ut.name+".shadowMap",st.camera.updateProjectionMatrix()}n.setRenderTarget(st.map),n.clear();let D=st.getViewportCount();for(let R=0;R<D;R++){let B=st.getViewport(R);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),U.viewport(o),st.updateMatrices(ut,R),i=st.getFrustum(),v(L,P,st.camera,ut,this.type)}st.isPointLightShadow!==!0&&this.type===Ai&&b(st,P),st.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(x,S,C)};function b(E,L){let P=t.update(y);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Li(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(L,null,P,p,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(L,null,P,d,y,null)}function _(E,L,P,x){let S=null,C=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let U=S.uuid,k=L.uuid,H=c[U];H===void 0&&(H={},c[U]=H);let et=H[k];et===void 0&&(et=S.clone(),H[k]=et,L.addEventListener("dispose",I)),S=et}if(S.visible=L.visible,S.wireframe=L.wireframe,x===Ai?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:h[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=n.properties.get(S);U.light=P}return S}function v(E,L,P,x,S){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Ai)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let k=t.update(E),H=E.material;if(Array.isArray(H)){let et=k.groups;for(let Q=0,ut=et.length;Q<ut;Q++){let st=et[Q],j=H[st.materialIndex];if(j&&j.visible){let D=_(E,j,x,S);E.onBeforeShadow(n,E,L,P,k,D,st),n.renderBufferDirect(P,null,k,D,E,st),E.onAfterShadow(n,E,L,P,k,D,st)}}}else if(H.visible){let et=_(E,H,x,S);E.onBeforeShadow(n,E,L,P,k,et,null),n.renderBufferDirect(P,null,k,et,E,null),E.onAfterShadow(n,E,L,P,k,et,null)}}let U=E.children;for(let k=0,H=U.length;k<H;k++)v(U[k],L,P,x,S)}function I(E){E.target.removeEventListener("dispose",I);for(let P in c){let x=c[P],S=E.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}var z1={[Rl]:Pl,[Il]:Ul,[Ll]:zl,[hr]:Dl,[Pl]:Rl,[Ul]:Il,[zl]:Ll,[Dl]:hr};function N1(n,t){function e(){let ot=!1,Lt=new Ee,gt=null,wt=new Ee(0,0,0,0);return{setMask:function(Ot){gt!==Ot&&!ot&&(n.colorMask(Ot,Ot,Ot,Ot),gt=Ot)},setLocked:function(Ot){ot=Ot},setClear:function(Ot,Ft,ie,Fe,sn){sn===!0&&(Ot*=Fe,Ft*=Fe,ie*=Fe),Lt.set(Ot,Ft,ie,Fe),wt.equals(Lt)===!1&&(n.clearColor(Ot,Ft,ie,Fe),wt.copy(Lt))},reset:function(){ot=!1,gt=null,wt.set(-1,0,0,0)}}}function i(){let ot=!1,Lt=!1,gt=null,wt=null,Ot=null;return{setReversed:function(Ft){if(Lt!==Ft){let ie=t.get("EXT_clip_control");Lt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);let Fe=Ot;Ot=null,this.setClear(Fe)}Lt=Ft},getReversed:function(){return Lt},setTest:function(Ft){Ft?Y(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(Ft){gt!==Ft&&!ot&&(n.depthMask(Ft),gt=Ft)},setFunc:function(Ft){if(Lt&&(Ft=z1[Ft]),wt!==Ft){switch(Ft){case Rl:n.depthFunc(n.NEVER);break;case Pl:n.depthFunc(n.ALWAYS);break;case Il:n.depthFunc(n.LESS);break;case hr:n.depthFunc(n.LEQUAL);break;case Ll:n.depthFunc(n.EQUAL);break;case Dl:n.depthFunc(n.GEQUAL);break;case Ul:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=Ft}},setLocked:function(Ft){ot=Ft},setClear:function(Ft){Ot!==Ft&&(Lt&&(Ft=1-Ft),n.clearDepth(Ft),Ot=Ft)},reset:function(){ot=!1,gt=null,wt=null,Ot=null,Lt=!1}}}function s(){let ot=!1,Lt=null,gt=null,wt=null,Ot=null,Ft=null,ie=null,Fe=null,sn=null;return{setTest:function(dt){ot||(dt?Y(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(dt){Lt!==dt&&!ot&&(n.stencilMask(dt),Lt=dt)},setFunc:function(dt,At,bt){(gt!==dt||wt!==At||Ot!==bt)&&(n.stencilFunc(dt,At,bt),gt=dt,wt=At,Ot=bt)},setOp:function(dt,At,bt){(Ft!==dt||ie!==At||Fe!==bt)&&(n.stencilOp(dt,At,bt),Ft=dt,ie=At,Fe=bt)},setLocked:function(dt){ot=dt},setClear:function(dt){sn!==dt&&(n.clearStencil(dt),sn=dt)},reset:function(){ot=!1,Lt=null,gt=null,wt=null,Ot=null,Ft=null,ie=null,Fe=null,sn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,f={},h={},p=new WeakMap,d=[],g=null,y=!1,m=null,u=null,b=null,_=null,v=null,I=null,E=null,L=new ee(0,0,0),P=0,x=!1,S=null,C=null,U=null,k=null,H=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ut=0,st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(st)[1]),Q=ut>=1):st.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),Q=ut>=2);let j=null,D={},R=n.getParameter(n.SCISSOR_BOX),B=n.getParameter(n.VIEWPORT),V=new Ee().fromArray(R),O=new Ee().fromArray(B);function K(ot,Lt,gt,wt){let Ot=new Uint8Array(4),Ft=n.createTexture();n.bindTexture(ot,Ft),n.texParameteri(ot,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ot,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<gt;ie++)ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?n.texImage3D(Lt,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,Ot):n.texImage2D(Lt+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ot);return Ft}let tt={};tt[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(hr),A(!1),G(Rh),Y(n.CULL_FACE),z(Ki);function Y(ot){f[ot]!==!0&&(n.enable(ot),f[ot]=!0)}function nt(ot){f[ot]!==!1&&(n.disable(ot),f[ot]=!1)}function ht(ot,Lt){return h[ot]!==Lt?(n.bindFramebuffer(ot,Lt),h[ot]=Lt,ot===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Lt),ot===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Lt),!0):!1}function xt(ot,Lt){let gt=d,wt=!1;if(ot){gt=p.get(Lt),gt===void 0&&(gt=[],p.set(Lt,gt));let Ot=ot.textures;if(gt.length!==Ot.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let Ft=0,ie=Ot.length;Ft<ie;Ft++)gt[Ft]=n.COLOR_ATTACHMENT0+Ft;gt.length=Ot.length,wt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,wt=!0);wt&&n.drawBuffers(gt)}function yt(ot){return g!==ot?(n.useProgram(ot),g=ot,!0):!1}let J={[_s]:n.FUNC_ADD,[fd]:n.FUNC_SUBTRACT,[dd]:n.FUNC_REVERSE_SUBTRACT};J[pd]=n.MIN,J[md]=n.MAX;let at={[gd]:n.ZERO,[xd]:n.ONE,[vd]:n.SRC_COLOR,[Al]:n.SRC_ALPHA,[Sd]:n.SRC_ALPHA_SATURATE,[bd]:n.DST_COLOR,[_d]:n.DST_ALPHA,[yd]:n.ONE_MINUS_SRC_COLOR,[Cl]:n.ONE_MINUS_SRC_ALPHA,[wd]:n.ONE_MINUS_DST_COLOR,[Md]:n.ONE_MINUS_DST_ALPHA,[Td]:n.CONSTANT_COLOR,[Ed]:n.ONE_MINUS_CONSTANT_COLOR,[Ad]:n.CONSTANT_ALPHA,[Cd]:n.ONE_MINUS_CONSTANT_ALPHA};function z(ot,Lt,gt,wt,Ot,Ft,ie,Fe,sn,dt){if(ot===Ki){y===!0&&(nt(n.BLEND),y=!1);return}if(y===!1&&(Y(n.BLEND),y=!0),ot!==ud){if(ot!==m||dt!==x){if((u!==_s||v!==_s)&&(n.blendEquation(n.FUNC_ADD),u=_s,v=_s),dt)switch(ot){case or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.ONE,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}else switch(ot){case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}b=null,_=null,I=null,E=null,L.set(0,0,0),P=0,m=ot,x=dt}return}Ot=Ot||Lt,Ft=Ft||gt,ie=ie||wt,(Lt!==u||Ot!==v)&&(n.blendEquationSeparate(J[Lt],J[Ot]),u=Lt,v=Ot),(gt!==b||wt!==_||Ft!==I||ie!==E)&&(n.blendFuncSeparate(at[gt],at[wt],at[Ft],at[ie]),b=gt,_=wt,I=Ft,E=ie),(Fe.equals(L)===!1||sn!==P)&&(n.blendColor(Fe.r,Fe.g,Fe.b,sn),L.copy(Fe),P=sn),m=ot,x=!1}function M(ot,Lt){ot.side===ze?nt(n.CULL_FACE):Y(n.CULL_FACE);let gt=ot.side===yn;Lt&&(gt=!gt),A(gt),ot.blending===or&&ot.transparent===!1?z(Ki):z(ot.blending,ot.blendEquation,ot.blendSrc,ot.blendDst,ot.blendEquationAlpha,ot.blendSrcAlpha,ot.blendDstAlpha,ot.blendColor,ot.blendAlpha,ot.premultipliedAlpha),o.setFunc(ot.depthFunc),o.setTest(ot.depthTest),o.setMask(ot.depthWrite),r.setMask(ot.colorWrite);let wt=ot.stencilWrite;a.setTest(wt),wt&&(a.setMask(ot.stencilWriteMask),a.setFunc(ot.stencilFunc,ot.stencilRef,ot.stencilFuncMask),a.setOp(ot.stencilFail,ot.stencilZFail,ot.stencilZPass)),$(ot.polygonOffset,ot.polygonOffsetFactor,ot.polygonOffsetUnits),ot.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function A(ot){S!==ot&&(ot?n.frontFace(n.CW):n.frontFace(n.CCW),S=ot)}function G(ot){ot!==cd?(Y(n.CULL_FACE),ot!==C&&(ot===Rh?n.cullFace(n.BACK):ot===hd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),C=ot}function Z(ot){ot!==U&&(Q&&n.lineWidth(ot),U=ot)}function $(ot,Lt,gt){ot?(Y(n.POLYGON_OFFSET_FILL),(k!==Lt||H!==gt)&&(n.polygonOffset(Lt,gt),k=Lt,H=gt)):nt(n.POLYGON_OFFSET_FILL)}function W(ot){ot?Y(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function T(ot){ot===void 0&&(ot=n.TEXTURE0+et-1),j!==ot&&(n.activeTexture(ot),j=ot)}function w(ot,Lt,gt){gt===void 0&&(j===null?gt=n.TEXTURE0+et-1:gt=j);let wt=D[gt];wt===void 0&&(wt={type:void 0,texture:void 0},D[gt]=wt),(wt.type!==ot||wt.texture!==Lt)&&(j!==gt&&(n.activeTexture(gt),j=gt),n.bindTexture(ot,Lt||tt[ot]),wt.type=ot,wt.texture=Lt)}function F(){let ot=D[j];ot!==void 0&&ot.type!==void 0&&(n.bindTexture(ot.type,null),ot.type=void 0,ot.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function lt(){try{n.texSubImage2D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function _t(){try{n.texSubImage3D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function vt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Tt(){try{n.texStorage2D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Mt(){try{n.texStorage3D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Rt(){try{n.texImage2D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Bt(){try{n.texImage3D.apply(n,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Zt(ot){V.equals(ot)===!1&&(n.scissor(ot.x,ot.y,ot.z,ot.w),V.copy(ot))}function Vt(ot){O.equals(ot)===!1&&(n.viewport(ot.x,ot.y,ot.z,ot.w),O.copy(ot))}function Kt(ot,Lt){let gt=c.get(Lt);gt===void 0&&(gt=new WeakMap,c.set(Lt,gt));let wt=gt.get(ot);wt===void 0&&(wt=n.getUniformBlockIndex(Lt,ot.name),gt.set(ot,wt))}function re(ot,Lt){let wt=c.get(Lt).get(ot);l.get(Lt)!==wt&&(n.uniformBlockBinding(Lt,wt,ot.__bindingPointIndex),l.set(Lt,wt))}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},j=null,D={},h={},p=new WeakMap,d=[],g=null,y=!1,m=null,u=null,b=null,_=null,v=null,I=null,E=null,L=new ee(0,0,0),P=0,x=!1,S=null,C=null,U=null,k=null,H=null,V.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:nt,bindFramebuffer:ht,drawBuffers:xt,useProgram:yt,setBlending:z,setMaterial:M,setFlipSided:A,setCullFace:G,setLineWidth:Z,setPolygonOffset:$,setScissorTest:W,activeTexture:T,bindTexture:w,unbindTexture:F,compressedTexImage2D:q,compressedTexImage3D:it,texImage2D:Rt,texImage3D:Bt,updateUBOMapping:Kt,uniformBlockBinding:re,texStorage2D:Tt,texStorage3D:Mt,texSubImage2D:lt,texSubImage3D:_t,compressedTexSubImage2D:ft,compressedTexSubImage3D:vt,scissor:Zt,viewport:Vt,reset:Ce}}function Eu(n,t,e,i){let s=F1(i);switch(e){case Zu:return n*t;case ju:return n*t;case Qu:return n*t*2;case th:return n*t/s.components*s.byteLength;case eh:return n*t/s.components*s.byteLength;case Ju:return n*t*2/s.components*s.byteLength;case nh:return n*t*2/s.components*s.byteLength;case Ku:return n*t*3/s.components*s.byteLength;case ei:return n*t*4/s.components*s.byteLength;case ih:return n*t*4/s.components*s.byteLength;case Jo:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kl:case Vl:return Math.max(n,16)*Math.max(t,8)/4;case Ol:case Bl:return Math.max(n,8)*Math.max(t,8)/2;case Hl:case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ia:case rc:case oc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case tf:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*8;case lc:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F1(n){switch(n){case Ii:case qu:return{byteLength:1,components:1};case Yr:case $u:case co:return{byteLength:2,components:1};case Qc:case Jc:return{byteLength:2,components:4};case Ts:case jc:case pi:return{byteLength:4,components:1};case Yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function O1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,f=new WeakMap,h,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,w){return d?new OffscreenCanvas(T,w):Zr("canvas")}function y(T,w,F){let q=1,it=W(T);if((it.width>F||it.height>F)&&(q=F/Math.max(it.width,it.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let lt=Math.floor(q*it.width),_t=Math.floor(q*it.height);h===void 0&&(h=g(lt,_t));let ft=w?g(lt,_t):h;return ft.width=lt,ft.height=_t,ft.getContext("2d").drawImage(T,0,0,lt,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+lt+"x"+_t+")."),ft}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),T;return T}function m(T){return T.generateMipmaps}function u(T){n.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(T,w,F,q,it=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let lt=w;if(w===n.RED&&(F===n.FLOAT&&(lt=n.R32F),F===n.HALF_FLOAT&&(lt=n.R16F),F===n.UNSIGNED_BYTE&&(lt=n.R8)),w===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(lt=n.R8UI),F===n.UNSIGNED_SHORT&&(lt=n.R16UI),F===n.UNSIGNED_INT&&(lt=n.R32UI),F===n.BYTE&&(lt=n.R8I),F===n.SHORT&&(lt=n.R16I),F===n.INT&&(lt=n.R32I)),w===n.RG&&(F===n.FLOAT&&(lt=n.RG32F),F===n.HALF_FLOAT&&(lt=n.RG16F),F===n.UNSIGNED_BYTE&&(lt=n.RG8)),w===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(lt=n.RG8UI),F===n.UNSIGNED_SHORT&&(lt=n.RG16UI),F===n.UNSIGNED_INT&&(lt=n.RG32UI),F===n.BYTE&&(lt=n.RG8I),F===n.SHORT&&(lt=n.RG16I),F===n.INT&&(lt=n.RG32I)),w===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),F===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),F===n.UNSIGNED_INT&&(lt=n.RGB32UI),F===n.BYTE&&(lt=n.RGB8I),F===n.SHORT&&(lt=n.RGB16I),F===n.INT&&(lt=n.RGB32I)),w===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),F===n.UNSIGNED_INT&&(lt=n.RGBA32UI),F===n.BYTE&&(lt=n.RGBA8I),F===n.SHORT&&(lt=n.RGBA16I),F===n.INT&&(lt=n.RGBA32I)),w===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),w===n.RGBA){let _t=it?Ea:me.getTransfer(q);F===n.FLOAT&&(lt=n.RGBA32F),F===n.HALF_FLOAT&&(lt=n.RGBA16F),F===n.UNSIGNED_BYTE&&(lt=_t===Ie?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function v(T,w){let F;return T?w===null||w===Ts||w===dr?F=n.DEPTH24_STENCIL8:w===pi?F=n.DEPTH32F_STENCIL8:w===Yr&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ts||w===dr?F=n.DEPTH_COMPONENT24:w===pi?F=n.DEPTH_COMPONENT32F:w===Yr&&(F=n.DEPTH_COMPONENT16),F}function I(T,w){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==kn&&T.minFilter!==di?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function E(T){let w=T.target;w.removeEventListener("dispose",E),P(w),w.isVideoTexture&&f.delete(w)}function L(T){let w=T.target;w.removeEventListener("dispose",L),S(w)}function P(T){let w=i.get(T);if(w.__webglInit===void 0)return;let F=T.source,q=p.get(F);if(q){let it=q[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&x(T),Object.keys(q).length===0&&p.delete(F)}i.remove(T)}function x(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let F=T.source,q=p.get(F);delete q[w.__cacheKey],o.memory.textures--}function S(T){let w=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let it=0;it<w.__webglFramebuffer[q].length;it++)n.deleteFramebuffer(w.__webglFramebuffer[q][it]);else n.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)n.deleteFramebuffer(w.__webglFramebuffer[q]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let F=T.textures;for(let q=0,it=F.length;q<it;q++){let lt=i.get(F[q]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),o.memory.textures--),i.remove(F[q])}i.remove(T)}let C=0;function U(){C=0}function k(){let T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function H(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function et(T,w){let F=i.get(T);if(T.isVideoTexture&&Z(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){let q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(F,T,w);return}}e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+w)}function Q(T,w){let F=i.get(T);if(T.version>0&&F.__version!==T.version){O(F,T,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+w)}function ut(T,w){let F=i.get(T);if(T.version>0&&F.__version!==T.version){O(F,T,w);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+w)}function st(T,w){let F=i.get(T);if(T.version>0&&F.__version!==T.version){K(F,T,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+w)}let j={[ni]:n.REPEAT,[bs]:n.CLAMP_TO_EDGE,[Fl]:n.MIRRORED_REPEAT},D={[kn]:n.NEAREST,[Fd]:n.NEAREST_MIPMAP_NEAREST,[bo]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Xa]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},R={[Vd]:n.NEVER,[$d]:n.ALWAYS,[Hd]:n.LESS,[nf]:n.LEQUAL,[Gd]:n.EQUAL,[qd]:n.GEQUAL,[Wd]:n.GREATER,[Xd]:n.NOTEQUAL};function B(T,w){if(w.type===pi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===di||w.magFilter===Xa||w.magFilter===bo||w.magFilter===ws||w.minFilter===di||w.minFilter===Xa||w.minFilter===bo||w.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,j[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,j[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,j[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,D[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,D[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,R[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kn||w.minFilter!==bo&&w.minFilter!==ws||w.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function V(T,w){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",E));let q=w.source,it=p.get(q);it===void 0&&(it={},p.set(q,it));let lt=H(w);if(lt!==T.__cacheKey){it[lt]===void 0&&(it[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),it[lt].usedTimes++;let _t=it[T.__cacheKey];_t!==void 0&&(it[T.__cacheKey].usedTimes--,_t.usedTimes===0&&x(w)),T.__cacheKey=lt,T.__webglTexture=it[lt].texture}return F}function O(T,w,F){let q=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=n.TEXTURE_3D);let it=V(T,w),lt=w.source;e.bindTexture(q,T.__webglTexture,n.TEXTURE0+F);let _t=i.get(lt);if(lt.version!==_t.__version||it===!0){e.activeTexture(n.TEXTURE0+F);let ft=me.getPrimaries(me.workingColorSpace),vt=w.colorSpace===Yi?null:me.getPrimaries(w.colorSpace),Tt=w.colorSpace===Yi||ft===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Mt=y(w.image,!1,s.maxTextureSize);Mt=$(w,Mt);let Rt=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type),Zt=_(w.internalFormat,Rt,Bt,w.colorSpace,w.isVideoTexture);B(q,w);let Vt,Kt=w.mipmaps,re=w.isVideoTexture!==!0,Ce=_t.__version===void 0||it===!0,ot=lt.dataReady,Lt=I(w,Mt);if(w.isDepthTexture)Zt=v(w.format===pr,w.type),Ce&&(re?e.texStorage2D(n.TEXTURE_2D,1,Zt,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,Zt,Mt.width,Mt.height,0,Rt,Bt,null));else if(w.isDataTexture)if(Kt.length>0){re&&Ce&&e.texStorage2D(n.TEXTURE_2D,Lt,Zt,Kt[0].width,Kt[0].height);for(let gt=0,wt=Kt.length;gt<wt;gt++)Vt=Kt[gt],re?ot&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Vt.width,Vt.height,Rt,Bt,Vt.data):e.texImage2D(n.TEXTURE_2D,gt,Zt,Vt.width,Vt.height,0,Rt,Bt,Vt.data);w.generateMipmaps=!1}else re?(Ce&&e.texStorage2D(n.TEXTURE_2D,Lt,Zt,Mt.width,Mt.height),ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Rt,Bt,Mt.data)):e.texImage2D(n.TEXTURE_2D,0,Zt,Mt.width,Mt.height,0,Rt,Bt,Mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){re&&Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Zt,Kt[0].width,Kt[0].height,Mt.depth);for(let gt=0,wt=Kt.length;gt<wt;gt++)if(Vt=Kt[gt],w.format!==ei)if(Rt!==null)if(re){if(ot)if(w.layerUpdates.size>0){let Ot=Eu(Vt.width,Vt.height,w.format,w.type);for(let Ft of w.layerUpdates){let ie=Vt.data.subarray(Ft*Ot/Vt.data.BYTES_PER_ELEMENT,(Ft+1)*Ot/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Ft,Vt.width,Vt.height,1,Rt,ie)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,Vt.width,Vt.height,Mt.depth,Rt,Vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,Zt,Vt.width,Vt.height,Mt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,Vt.width,Vt.height,Mt.depth,Rt,Bt,Vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,Zt,Vt.width,Vt.height,Mt.depth,0,Rt,Bt,Vt.data)}else{re&&Ce&&e.texStorage2D(n.TEXTURE_2D,Lt,Zt,Kt[0].width,Kt[0].height);for(let gt=0,wt=Kt.length;gt<wt;gt++)Vt=Kt[gt],w.format!==ei?Rt!==null?re?ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,Vt.width,Vt.height,Rt,Vt.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,Zt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ot&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Vt.width,Vt.height,Rt,Bt,Vt.data):e.texImage2D(n.TEXTURE_2D,gt,Zt,Vt.width,Vt.height,0,Rt,Bt,Vt.data)}else if(w.isDataArrayTexture)if(re){if(Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Zt,Mt.width,Mt.height,Mt.depth),ot)if(w.layerUpdates.size>0){let gt=Eu(Mt.width,Mt.height,w.format,w.type);for(let wt of w.layerUpdates){let Ot=Mt.data.subarray(wt*gt/Mt.data.BYTES_PER_ELEMENT,(wt+1)*gt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,wt,Mt.width,Mt.height,1,Rt,Bt,Ot)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Rt,Bt,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Zt,Mt.width,Mt.height,Mt.depth,0,Rt,Bt,Mt.data);else if(w.isData3DTexture)re?(Ce&&e.texStorage3D(n.TEXTURE_3D,Lt,Zt,Mt.width,Mt.height,Mt.depth),ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Rt,Bt,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,Zt,Mt.width,Mt.height,Mt.depth,0,Rt,Bt,Mt.data);else if(w.isFramebufferTexture){if(Ce)if(re)e.texStorage2D(n.TEXTURE_2D,Lt,Zt,Mt.width,Mt.height);else{let gt=Mt.width,wt=Mt.height;for(let Ot=0;Ot<Lt;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,Zt,gt,wt,0,Rt,Bt,null),gt>>=1,wt>>=1}}else if(Kt.length>0){if(re&&Ce){let gt=W(Kt[0]);e.texStorage2D(n.TEXTURE_2D,Lt,Zt,gt.width,gt.height)}for(let gt=0,wt=Kt.length;gt<wt;gt++)Vt=Kt[gt],re?ot&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Rt,Bt,Vt):e.texImage2D(n.TEXTURE_2D,gt,Zt,Rt,Bt,Vt);w.generateMipmaps=!1}else if(re){if(Ce){let gt=W(Mt);e.texStorage2D(n.TEXTURE_2D,Lt,Zt,gt.width,gt.height)}ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,Bt,Mt)}else e.texImage2D(n.TEXTURE_2D,0,Zt,Rt,Bt,Mt);m(w)&&u(q),_t.__version=lt.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function K(T,w,F){if(w.image.length!==6)return;let q=V(T,w),it=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+F);let lt=i.get(it);if(it.version!==lt.__version||q===!0){e.activeTexture(n.TEXTURE0+F);let _t=me.getPrimaries(me.workingColorSpace),ft=w.colorSpace===Yi?null:me.getPrimaries(w.colorSpace),vt=w.colorSpace===Yi||_t===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Tt=w.isCompressedTexture||w.image[0].isCompressedTexture,Mt=w.image[0]&&w.image[0].isDataTexture,Rt=[];for(let wt=0;wt<6;wt++)!Tt&&!Mt?Rt[wt]=y(w.image[wt],!0,s.maxCubemapSize):Rt[wt]=Mt?w.image[wt].image:w.image[wt],Rt[wt]=$(w,Rt[wt]);let Bt=Rt[0],Zt=r.convert(w.format,w.colorSpace),Vt=r.convert(w.type),Kt=_(w.internalFormat,Zt,Vt,w.colorSpace),re=w.isVideoTexture!==!0,Ce=lt.__version===void 0||q===!0,ot=it.dataReady,Lt=I(w,Bt);B(n.TEXTURE_CUBE_MAP,w);let gt;if(Tt){re&&Ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Kt,Bt.width,Bt.height);for(let wt=0;wt<6;wt++){gt=Rt[wt].mipmaps;for(let Ot=0;Ot<gt.length;Ot++){let Ft=gt[Ot];w.format!==ei?Zt!==null?re?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot,0,0,Ft.width,Ft.height,Zt,Ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot,Kt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot,0,0,Ft.width,Ft.height,Zt,Vt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot,Kt,Ft.width,Ft.height,0,Zt,Vt,Ft.data)}}}else{if(gt=w.mipmaps,re&&Ce){gt.length>0&&Lt++;let wt=W(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Kt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Mt){re?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Rt[wt].width,Rt[wt].height,Zt,Vt,Rt[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Kt,Rt[wt].width,Rt[wt].height,0,Zt,Vt,Rt[wt].data);for(let Ot=0;Ot<gt.length;Ot++){let ie=gt[Ot].image[wt].image;re?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot+1,0,0,ie.width,ie.height,Zt,Vt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot+1,Kt,ie.width,ie.height,0,Zt,Vt,ie.data)}}else{re?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Zt,Vt,Rt[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Kt,Zt,Vt,Rt[wt]);for(let Ot=0;Ot<gt.length;Ot++){let Ft=gt[Ot];re?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot+1,0,0,Zt,Vt,Ft.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot+1,Kt,Zt,Vt,Ft.image[wt])}}}m(w)&&u(n.TEXTURE_CUBE_MAP),lt.__version=it.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function tt(T,w,F,q,it,lt){let _t=r.convert(F.format,F.colorSpace),ft=r.convert(F.type),vt=_(F.internalFormat,_t,ft,F.colorSpace),Tt=i.get(w),Mt=i.get(F);if(Mt.__renderTarget=w,!Tt.__hasExternalTextures){let Rt=Math.max(1,w.width>>lt),Bt=Math.max(1,w.height>>lt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,lt,vt,Rt,Bt,w.depth,0,_t,ft,null):e.texImage2D(it,lt,vt,Rt,Bt,0,_t,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),G(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,it,Mt.__webglTexture,0,A(w)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,it,Mt.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(T,w,F){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let q=w.depthTexture,it=q&&q.isDepthTexture?q.type:null,lt=v(w.stencilBuffer,it),_t=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=A(w);G(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,lt,w.width,w.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,lt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,lt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,T)}else{let q=w.textures;for(let it=0;it<q.length;it++){let lt=q[it],_t=r.convert(lt.format,lt.colorSpace),ft=r.convert(lt.type),vt=_(lt.internalFormat,_t,ft,lt.colorSpace),Tt=A(w);F&&G(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,vt,w.width,w.height):G(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,vt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,vt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),et(w.depthTexture,0);let it=q.__webglTexture,lt=A(w);if(w.depthTexture.format===ar)G(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(w.depthTexture.format===pr)G(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ht(T){let w=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",it)};q.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=q}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");nt(w.__webglFramebuffer,T)}else if(F){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=n.createRenderbuffer(),Y(w.__webglDepthbuffer[q],T,!1);else{let it=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Y(w.__webglDepthbuffer,T,!1);else{let q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(T,w,F){let q=i.get(T);w!==void 0&&tt(q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&ht(T)}function yt(T){let w=T.texture,F=i.get(T),q=i.get(w);T.addEventListener("dispose",L);let it=T.textures,lt=T.isWebGLCubeRenderTarget===!0,_t=it.length>1;if(_t||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=w.version,o.memory.textures++),lt){F.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer[ft]=[];for(let vt=0;vt<w.mipmaps.length;vt++)F.__webglFramebuffer[ft][vt]=n.createFramebuffer()}else F.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)F.__webglFramebuffer[ft]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(_t)for(let ft=0,vt=it.length;ft<vt;ft++){let Tt=i.get(it[ft]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&G(T)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ft=0;ft<it.length;ft++){let vt=it[ft];F.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[ft]);let Tt=r.convert(vt.format,vt.colorSpace),Mt=r.convert(vt.type),Rt=_(vt.internalFormat,Tt,Mt,vt.colorSpace,T.isXRRenderTarget===!0),Bt=A(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Rt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,F.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Y(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),B(n.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)tt(F.__webglFramebuffer[ft][vt],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,vt);else tt(F.__webglFramebuffer[ft],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(w)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ft=0,vt=it.length;ft<vt;ft++){let Tt=it[ft],Mt=i.get(Tt);e.bindTexture(n.TEXTURE_2D,Mt.__webglTexture),B(n.TEXTURE_2D,Tt),tt(F.__webglFramebuffer,T,Tt,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),m(Tt)&&u(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ft=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,q.__webglTexture),B(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)tt(F.__webglFramebuffer[vt],T,w,n.COLOR_ATTACHMENT0,ft,vt);else tt(F.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,ft,0);m(w)&&u(ft),e.unbindTexture()}T.depthBuffer&&ht(T)}function J(T){let w=T.textures;for(let F=0,q=w.length;F<q;F++){let it=w[F];if(m(it)){let lt=b(T),_t=i.get(it).__webglTexture;e.bindTexture(lt,_t),u(lt),e.unbindTexture()}}}let at=[],z=[];function M(T){if(T.samples>0){if(G(T)===!1){let w=T.textures,F=T.width,q=T.height,it=n.COLOR_BUFFER_BIT,lt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(T),ft=w.length>1;if(ft)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);let Tt=i.get(w[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,F,q,0,0,F,q,it,n.NEAREST),l===!0&&(at.length=0,z.length=0,at.push(n.COLOR_ATTACHMENT0+vt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(at.push(lt),z.push(lt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);let Tt=i.get(w[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function A(T){return Math.min(s.maxSamples,T.samples)}function G(T){let w=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Z(T){let w=o.render.frame;f.get(T)!==w&&(f.set(T,w),T.update())}function $(T,w){let F=T.colorSpace,q=T.format,it=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Sr&&F!==Yi&&(me.getTransfer(F)===Ie?(q!==ei||it!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),w}function W(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=et,this.setTexture2DArray=Q,this.setTexture3D=ut,this.setTextureCube=st,this.rebindTextures=xt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=M,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=G}function k1(n,t){function e(i,s=Yi){let r,o=me.getTransfer(s);if(i===Ii)return n.UNSIGNED_BYTE;if(i===Qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qu)return n.BYTE;if(i===$u)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===co)return n.HALF_FLOAT;if(i===Zu)return n.ALPHA;if(i===Ku)return n.RGB;if(i===ei)return n.RGBA;if(i===ju)return n.LUMINANCE;if(i===Qu)return n.LUMINANCE_ALPHA;if(i===ar)return n.DEPTH_COMPONENT;if(i===pr)return n.DEPTH_STENCIL;if(i===th)return n.RED;if(i===eh)return n.RED_INTEGER;if(i===Ju)return n.RG;if(i===nh)return n.RG_INTEGER;if(i===ih)return n.RGBA_INTEGER;if(i===Jo||i===ta||i===ea||i===na)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===kl||i===Bl||i===Vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Gl||i===Wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Gl)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xl||i===ql||i===$l||i===Yl||i===Zl||i===Kl||i===jl||i===Ql||i===Jl||i===tc||i===ec||i===nc||i===ic||i===sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$l)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ec)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ic)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ia||i===rc||i===oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ia)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tf||i===ac||i===lc||i===cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Tc=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qt=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},B1={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),u=this._getHandJoint(c,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=f.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qn({vertexShader:V1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new Je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends Ji{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,p=null,d=null,g=null,y=new Ec,m=e.getContextAttributes(),u=null,b=null,_=[],v=[],I=new St,E=null,L=new un;L.viewport=new Ee;let P=new un;P.viewport=new Ee;let x=[L,P],S=new Tc,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let K=_[O];return K===void 0&&(K=new Wr,_[O]=K),K.getTargetRaySpace()},this.getControllerGrip=function(O){let K=_[O];return K===void 0&&(K=new Wr,_[O]=K),K.getGripSpace()},this.getHand=function(O){let K=_[O];return K===void 0&&(K=new Wr,_[O]=K),K.getHandSpace()};function k(O){let K=v.indexOf(O.inputSource);if(K===-1)return;let tt=_[K];tt!==void 0&&(tt.update(O.inputSource,O.frame,c||o),tt.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",et);for(let O=0;O<_.length;O++){let K=v[O];K!==null&&(v[O]=null,_[O].disconnect(K))}C=null,U=null,y.reset(),t.setRenderTarget(u),d=null,p=null,h=null,s=null,b=null,V.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Li(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,tt=null,Y=null;m.depth&&(Y=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=m.stencil?pr:ar,tt=m.stencil?dr:Ts);let nt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};h=new XRWebGLBinding(s,e),p=h.createProjectionLayer(nt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new Li(p.textureWidth,p.textureHeight,{format:ei,type:Ii,depthTexture:new pa(p.textureWidth,p.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function et(O){for(let K=0;K<O.removed.length;K++){let tt=O.removed[K],Y=v.indexOf(tt);Y>=0&&(v[Y]=null,_[Y].disconnect(tt))}for(let K=0;K<O.added.length;K++){let tt=O.added[K],Y=v.indexOf(tt);if(Y===-1){for(let ht=0;ht<_.length;ht++)if(ht>=v.length){v.push(tt),Y=ht;break}else if(v[ht]===null){v[ht]=tt,Y=ht;break}if(Y===-1)break}let nt=_[Y];nt&&nt.connect(tt)}}let Q=new X,ut=new X;function st(O,K,tt){Q.setFromMatrixPosition(K.matrixWorld),ut.setFromMatrixPosition(tt.matrixWorld);let Y=Q.distanceTo(ut),nt=K.projectionMatrix.elements,ht=tt.projectionMatrix.elements,xt=nt[14]/(nt[10]-1),yt=nt[14]/(nt[10]+1),J=(nt[9]+1)/nt[5],at=(nt[9]-1)/nt[5],z=(nt[8]-1)/nt[0],M=(ht[8]+1)/ht[0],A=xt*z,G=xt*M,Z=Y/(-z+M),$=Z*-z;if(K.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX($),O.translateZ(Z),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),nt[10]===-1)O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let W=xt+Z,T=yt+Z,w=A-$,F=G+(Y-$),q=J*yt/T*W,it=at*yt/T*W;O.projectionMatrix.makePerspective(w,F,q,it,W,T),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function j(O,K){K===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(K.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let K=O.near,tt=O.far;y.texture!==null&&(y.depthNear>0&&(K=y.depthNear),y.depthFar>0&&(tt=y.depthFar)),S.near=P.near=L.near=K,S.far=P.far=L.far=tt,(C!==S.near||U!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,U=S.far),L.layers.mask=O.layers.mask|2,P.layers.mask=O.layers.mask|4,S.layers.mask=L.layers.mask|P.layers.mask;let Y=O.parent,nt=S.cameras;j(S,Y);for(let ht=0;ht<nt.length;ht++)j(nt[ht],Y);nt.length===2?st(S,L,P):S.projectionMatrix.copy(L.projectionMatrix),D(O,S,Y)};function D(O,K,tt){tt===null?O.matrix.copy(K.matrixWorld):(O.matrix.copy(tt.matrixWorld),O.matrix.invert(),O.matrix.multiply(K.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=oa*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(O){l=O,p!==null&&(p.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let R=null;function B(O,K){if(f=K.getViewerPose(c||o),g=K,f!==null){let tt=f.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Y=!1;tt.length!==S.cameras.length&&(S.cameras.length=0,Y=!0);for(let ht=0;ht<tt.length;ht++){let xt=tt[ht],yt=null;if(d!==null)yt=d.getViewport(xt);else{let at=h.getViewSubImage(p,xt);yt=at.viewport,ht===0&&(t.setRenderTargetTextures(b,at.colorTexture,p.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(b))}let J=x[ht];J===void 0&&(J=new un,J.layers.enable(ht),J.viewport=new Ee,x[ht]=J),J.matrix.fromArray(xt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(xt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(yt.x,yt.y,yt.width,yt.height),ht===0&&(S.matrix.copy(J.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Y===!0&&S.cameras.push(J)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")){let ht=h.getDepthInformation(tt[0]);ht&&ht.isValid&&ht.texture&&y.init(t,ht,s.renderState)}}for(let tt=0;tt<_.length;tt++){let Y=v[tt],nt=_[tt];Y!==null&&nt!==void 0&&nt.update(Y,K,c||o)}R&&R(O,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let V=new af;V.setAnimationLoop(B),this.setAnimationLoop=function(O){R=O},this.dispose=function(){}}},vs=new mi,G1=new Re;function W1(n,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,of(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,_,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),h(m,u)):u.isMeshPhongMaterial?(r(m,u),f(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&d(m,u,v)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,b,_):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===yn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===yn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let b=t.get(u),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,vs.copy(v),vs.x*=-1,vs.y*=-1,vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(vs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,b,_){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=_*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===yn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){let b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let v=_.program;i.uniformBlockBinding(b,v)}function c(b,_){let v=s[b.id];v===void 0&&(g(b),v=f(b),s[b.id]=v,b.addEventListener("dispose",m));let I=_.program;i.updateUBOMapping(b,I);let E=t.render.frame;r[b.id]!==E&&(p(b),r[b.id]=E)}function f(b){let _=h();b.__bindingPointIndex=_;let v=n.createBuffer(),I=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,I,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let _=s[b.id],v=b.uniforms,I=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,L=v.length;E<L;E++){let P=Array.isArray(v[E])?v[E]:[v[E]];for(let x=0,S=P.length;x<S;x++){let C=P[x];if(d(C,E,x,I)===!0){let U=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],H=0;for(let et=0;et<k.length;et++){let Q=k[et],ut=y(Q);typeof Q=="number"||typeof Q=="boolean"?(C.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,U+H,C.__data)):Q.isMatrix3?(C.__data[0]=Q.elements[0],C.__data[1]=Q.elements[1],C.__data[2]=Q.elements[2],C.__data[3]=0,C.__data[4]=Q.elements[3],C.__data[5]=Q.elements[4],C.__data[6]=Q.elements[5],C.__data[7]=0,C.__data[8]=Q.elements[6],C.__data[9]=Q.elements[7],C.__data[10]=Q.elements[8],C.__data[11]=0):(Q.toArray(C.__data,H),H+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,_,v,I){let E=b.value,L=_+"_"+v;if(I[L]===void 0)return typeof E=="number"||typeof E=="boolean"?I[L]=E:I[L]=E.clone(),!0;{let P=I[L];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return I[L]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(b){let _=b.uniforms,v=0,I=16;for(let L=0,P=_.length;L<P;L++){let x=Array.isArray(_[L])?_[L]:[_[L]];for(let S=0,C=x.length;S<C;S++){let U=x[S],k=Array.isArray(U.value)?U.value:[U.value];for(let H=0,et=k.length;H<et;H++){let Q=k[H],ut=y(Q),st=v%I,j=st%ut.boundary,D=st+j;v+=j,D!==0&&I-D<ut.storage&&(v+=I-D),U.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=ut.storage}}}let E=v%I;return E>0&&(v+=I-E),b.__size=v,b.__cache={},this}function y(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var gr=class{constructor(t={}){let{canvas:e=Zd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,u=null,b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ge,this.toneMapping=ji,this.toneMappingExposure=1;let v=this,I=!1,E=0,L=0,P=null,x=-1,S=null,C=new Ee,U=new Ee,k=null,H=new ee(0),et=0,Q=e.width,ut=e.height,st=1,j=null,D=null,R=new Ee(0,0,Q,ut),B=new Ee(0,0,Q,ut),V=!1,O=new Qr,K=!1,tt=!1,Y=new Re,nt=new Re,ht=new X,xt=new Ee,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function at(){return P===null?st:1}let z=i;function M(N,rt){return e.getContext(N,rt)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),z===null){let rt="webgl2";if(z=M(rt,N),z===null)throw M(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let A,G,Z,$,W,T,w,F,q,it,lt,_t,ft,vt,Tt,Mt,Rt,Bt,Zt,Vt,Kt,re,Ce,ot;function Lt(){A=new ag(z),A.init(),re=new k1(z,A),G=new eg(z,A,t,re),Z=new N1(z,A),G.reverseDepthBuffer&&p&&Z.buffers.depth.setReversed(!0),$=new hg(z),W=new w1,T=new O1(z,A,Z,W,G,re,$),w=new ig(v),F=new og(v),q=new xp(z),Ce=new J0(z,q),it=new lg(z,q,$,Ce),lt=new fg(z,it,q,$),Zt=new ug(z,G,T),Mt=new ng(W),_t=new b1(v,w,F,A,G,Ce,Mt),ft=new W1(v,W),vt=new T1,Tt=new I1(A),Bt=new Q0(v,w,F,Z,lt,d,l),Rt=new U1(v,lt,G),ot=new X1(z,$,G,Z),Vt=new tg(z,A,$),Kt=new cg(z,A,$),$.programs=_t.programs,v.capabilities=G,v.extensions=A,v.properties=W,v.renderLists=vt,v.shadowMap=Rt,v.state=Z,v.info=$}Lt();let gt=new Ac(v,z);this.xr=gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let N=A.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=A.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(N){N!==void 0&&(st=N,this.setSize(Q,ut,!1))},this.getSize=function(N){return N.set(Q,ut)},this.setSize=function(N,rt,pt=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=N,ut=rt,e.width=Math.floor(N*st),e.height=Math.floor(rt*st),pt===!0&&(e.style.width=N+"px",e.style.height=rt+"px"),this.setViewport(0,0,N,rt)},this.getDrawingBufferSize=function(N){return N.set(Q*st,ut*st).floor()},this.setDrawingBufferSize=function(N,rt,pt){Q=N,ut=rt,st=pt,e.width=Math.floor(N*pt),e.height=Math.floor(rt*pt),this.setViewport(0,0,N,rt)},this.getCurrentViewport=function(N){return N.copy(C)},this.getViewport=function(N){return N.copy(R)},this.setViewport=function(N,rt,pt,mt){N.isVector4?R.set(N.x,N.y,N.z,N.w):R.set(N,rt,pt,mt),Z.viewport(C.copy(R).multiplyScalar(st).round())},this.getScissor=function(N){return N.copy(B)},this.setScissor=function(N,rt,pt,mt){N.isVector4?B.set(N.x,N.y,N.z,N.w):B.set(N,rt,pt,mt),Z.scissor(U.copy(B).multiplyScalar(st).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(N){Z.setScissorTest(V=N)},this.setOpaqueSort=function(N){j=N},this.setTransparentSort=function(N){D=N},this.getClearColor=function(N){return N.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(N=!0,rt=!0,pt=!0){let mt=0;if(N){let ct=!1;if(P!==null){let It=P.texture.format;ct=It===ih||It===nh||It===eh}if(ct){let It=P.texture.type,kt=It===Ii||It===Ts||It===Yr||It===dr||It===Qc||It===Jc,Gt=Bt.getClearColor(),Wt=Bt.getClearAlpha(),se=Gt.r,oe=Gt.g,Xt=Gt.b;kt?(g[0]=se,g[1]=oe,g[2]=Xt,g[3]=Wt,z.clearBufferuiv(z.COLOR,0,g)):(y[0]=se,y[1]=oe,y[2]=Xt,y[3]=Wt,z.clearBufferiv(z.COLOR,0,y))}else mt|=z.COLOR_BUFFER_BIT}rt&&(mt|=z.DEPTH_BUFFER_BIT),pt&&(mt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),vt.dispose(),Tt.dispose(),W.dispose(),w.dispose(),F.dispose(),lt.dispose(),Ce.dispose(),ot.dispose(),_t.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Et),gt.removeEventListener("sessionend",Pt),Jt.stop()};function wt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let N=$.autoReset,rt=Rt.enabled,pt=Rt.autoUpdate,mt=Rt.needsUpdate,ct=Rt.type;Lt(),$.autoReset=N,Rt.enabled=rt,Rt.autoUpdate=pt,Rt.needsUpdate=mt,Rt.type=ct}function Ft(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ie(N){let rt=N.target;rt.removeEventListener("dispose",ie),Fe(rt)}function Fe(N){sn(N),W.remove(N)}function sn(N){let rt=W.get(N).programs;rt!==void 0&&(rt.forEach(function(pt){_t.releaseProgram(pt)}),N.isShaderMaterial&&_t.releaseShaderCache(N))}this.renderBufferDirect=function(N,rt,pt,mt,ct,It){rt===null&&(rt=yt);let kt=ct.isMesh&&ct.matrixWorld.determinant()<0,Gt=cn(N,rt,pt,mt,ct);Z.setMaterial(mt,kt);let Wt=pt.index,se=1;if(mt.wireframe===!0){if(Wt=it.getWireframeAttribute(pt),Wt===void 0)return;se=2}let oe=pt.drawRange,Xt=pt.attributes.position,ye=oe.start*se,Ue=(oe.start+oe.count)*se;It!==null&&(ye=Math.max(ye,It.start*se),Ue=Math.min(Ue,(It.start+It.count)*se)),Wt!==null?(ye=Math.max(ye,0),Ue=Math.min(Ue,Wt.count)):Xt!=null&&(ye=Math.max(ye,0),Ue=Math.min(Ue,Xt.count));let Oe=Ue-ye;if(Oe<0||Oe===1/0)return;Ce.setup(ct,mt,Gt,pt,Wt);let Pn,Se=Vt;if(Wt!==null&&(Pn=q.get(Wt),Se=Kt,Se.setIndex(Pn)),ct.isMesh)mt.wireframe===!0?(Z.setLineWidth(mt.wireframeLinewidth*at()),Se.setMode(z.LINES)):Se.setMode(z.TRIANGLES);else if(ct.isLine){let Yt=mt.linewidth;Yt===void 0&&(Yt=1),Z.setLineWidth(Yt*at()),ct.isLineSegments?Se.setMode(z.LINES):ct.isLineLoop?Se.setMode(z.LINE_LOOP):Se.setMode(z.LINE_STRIP)}else ct.isPoints?Se.setMode(z.POINTS):ct.isSprite&&Se.setMode(z.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)Se.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))Se.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let Yt=ct._multiDrawStarts,Mi=ct._multiDrawCounts,Te=ct._multiDrawCount,jn=Wt?q.get(Wt).bytesPerElement:1,Os=W.get(mt).currentProgram.getUniforms();for(let zn=0;zn<Te;zn++)Os.setValue(z,"_gl_DrawID",zn),Se.render(Yt[zn]/jn,Mi[zn])}else if(ct.isInstancedMesh)Se.renderInstances(ye,Oe,ct.count);else if(pt.isInstancedBufferGeometry){let Yt=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Mi=Math.min(pt.instanceCount,Yt);Se.renderInstances(ye,Oe,Mi)}else Se.render(ye,Oe)};function dt(N,rt,pt){N.transparent===!0&&N.side===ze&&N.forceSinglePass===!1?(N.side=yn,N.needsUpdate=!0,he(N,rt,pt),N.side=Qi,N.needsUpdate=!0,he(N,rt,pt),N.side=ze):he(N,rt,pt)}this.compile=function(N,rt,pt=null){pt===null&&(pt=N),u=Tt.get(pt),u.init(rt),_.push(u),pt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(u.pushLight(ct),ct.castShadow&&u.pushShadow(ct))}),N!==pt&&N.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(u.pushLight(ct),ct.castShadow&&u.pushShadow(ct))}),u.setupLights();let mt=new Set;return N.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let It=ct.material;if(It)if(Array.isArray(It))for(let kt=0;kt<It.length;kt++){let Gt=It[kt];dt(Gt,pt,ct),mt.add(Gt)}else dt(It,pt,ct),mt.add(It)}),_.pop(),u=null,mt},this.compileAsync=function(N,rt,pt=null){let mt=this.compile(N,rt,pt);return new Promise(ct=>{function It(){if(mt.forEach(function(kt){W.get(kt).currentProgram.isReady()&&mt.delete(kt)}),mt.size===0){ct(N);return}setTimeout(It,10)}A.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let At=null;function bt(N){At&&At(N)}function Et(){Jt.stop()}function Pt(){Jt.start()}let Jt=new af;Jt.setAnimationLoop(bt),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(N){At=N,gt.setAnimationLoop(N),N===null?Jt.stop():Jt.start()},gt.addEventListener("sessionstart",Et),gt.addEventListener("sessionend",Pt),this.render=function(N,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(rt),rt=gt.getCamera()),N.isScene===!0&&N.onBeforeRender(v,N,rt,P),u=Tt.get(N,_.length),u.init(rt),_.push(u),nt.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),O.setFromProjectionMatrix(nt),tt=this.localClippingEnabled,K=Mt.init(this.clippingPlanes,tt),m=vt.get(N,b.length),m.init(),b.push(m),gt.enabled===!0&&gt.isPresenting===!0){let It=v.xr.getDepthSensingMesh();It!==null&&jt(It,rt,-1/0,v.sortObjects)}jt(N,rt,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(j,D),J=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,J&&Bt.addToRenderList(m,N),this.info.render.frame++,K===!0&&Mt.beginShadows();let pt=u.state.shadowsArray;Rt.render(pt,N,rt),K===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let mt=m.opaque,ct=m.transmissive;if(u.setupLights(),rt.isArrayCamera){let It=rt.cameras;if(ct.length>0)for(let kt=0,Gt=It.length;kt<Gt;kt++){let Wt=It[kt];qt(mt,ct,N,Wt)}J&&Bt.render(N);for(let kt=0,Gt=It.length;kt<Gt;kt++){let Wt=It[kt];de(m,N,Wt,Wt.viewport)}}else ct.length>0&&qt(mt,ct,N,rt),J&&Bt.render(N),de(m,N,rt);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),N.isScene===!0&&N.onAfterRender(v,N,rt),Ce.resetDefaultState(),x=-1,S=null,_.pop(),_.length>0?(u=_[_.length-1],K===!0&&Mt.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function jt(N,rt,pt,mt){if(N.visible===!1)return;if(N.layers.test(rt.layers)){if(N.isGroup)pt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(rt);else if(N.isLight)u.pushLight(N),N.castShadow&&u.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||O.intersectsSprite(N)){mt&&xt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(nt);let kt=lt.update(N),Gt=N.material;Gt.visible&&m.push(N,kt,Gt,pt,xt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||O.intersectsObject(N))){let kt=lt.update(N),Gt=N.material;if(mt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),xt.copy(N.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),xt.copy(kt.boundingSphere.center)),xt.applyMatrix4(N.matrixWorld).applyMatrix4(nt)),Array.isArray(Gt)){let Wt=kt.groups;for(let se=0,oe=Wt.length;se<oe;se++){let Xt=Wt[se],ye=Gt[Xt.materialIndex];ye&&ye.visible&&m.push(N,kt,ye,pt,xt.z,Xt)}}else Gt.visible&&m.push(N,kt,Gt,pt,xt.z,null)}}let It=N.children;for(let kt=0,Gt=It.length;kt<Gt;kt++)jt(It[kt],rt,pt,mt)}function de(N,rt,pt,mt){let ct=N.opaque,It=N.transmissive,kt=N.transparent;u.setupLightsView(pt),K===!0&&Mt.setGlobalState(v.clippingPlanes,pt),mt&&Z.viewport(C.copy(mt)),ct.length>0&&Ht(ct,rt,pt),It.length>0&&Ht(It,rt,pt),kt.length>0&&Ht(kt,rt,pt),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function qt(N,rt,pt,mt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[mt.id]===void 0&&(u.state.transmissionRenderTarget[mt.id]=new Li(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?co:Ii,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let It=u.state.transmissionRenderTarget[mt.id],kt=mt.viewport||C;It.setSize(kt.z,kt.w);let Gt=v.getRenderTarget();v.setRenderTarget(It),v.getClearColor(H),et=v.getClearAlpha(),et<1&&v.setClearColor(16777215,.5),v.clear(),J&&Bt.render(pt);let Wt=v.toneMapping;v.toneMapping=ji;let se=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),u.setupLightsView(mt),K===!0&&Mt.setGlobalState(v.clippingPlanes,mt),Ht(N,pt,mt),T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It),A.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Xt=0,ye=rt.length;Xt<ye;Xt++){let Ue=rt[Xt],Oe=Ue.object,Pn=Ue.geometry,Se=Ue.material,Yt=Ue.group;if(Se.side===ze&&Oe.layers.test(mt.layers)){let Mi=Se.side;Se.side=yn,Se.needsUpdate=!0,fe(Oe,pt,mt,Pn,Se,Yt),Se.side=Mi,Se.needsUpdate=!0,oe=!0}}oe===!0&&(T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It))}v.setRenderTarget(Gt),v.setClearColor(H,et),se!==void 0&&(mt.viewport=se),v.toneMapping=Wt}function Ht(N,rt,pt){let mt=rt.isScene===!0?rt.overrideMaterial:null;for(let ct=0,It=N.length;ct<It;ct++){let kt=N[ct],Gt=kt.object,Wt=kt.geometry,se=mt===null?kt.material:mt,oe=kt.group;Gt.layers.test(pt.layers)&&fe(Gt,rt,pt,Wt,se,oe)}}function fe(N,rt,pt,mt,ct,It){N.onBeforeRender(v,rt,pt,mt,ct,It),N.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ct.onBeforeRender(v,rt,pt,mt,N,It),ct.transparent===!0&&ct.side===ze&&ct.forceSinglePass===!1?(ct.side=yn,ct.needsUpdate=!0,v.renderBufferDirect(pt,rt,mt,ct,N,It),ct.side=Qi,ct.needsUpdate=!0,v.renderBufferDirect(pt,rt,mt,ct,N,It),ct.side=ze):v.renderBufferDirect(pt,rt,mt,ct,N,It),N.onAfterRender(v,rt,pt,mt,ct,It)}function he(N,rt,pt){rt.isScene!==!0&&(rt=yt);let mt=W.get(N),ct=u.state.lights,It=u.state.shadowsArray,kt=ct.state.version,Gt=_t.getParameters(N,ct.state,It,rt,pt),Wt=_t.getProgramCacheKey(Gt),se=mt.programs;mt.environment=N.isMeshStandardMaterial?rt.environment:null,mt.fog=rt.fog,mt.envMap=(N.isMeshStandardMaterial?F:w).get(N.envMap||mt.environment),mt.envMapRotation=mt.environment!==null&&N.envMap===null?rt.environmentRotation:N.envMapRotation,se===void 0&&(N.addEventListener("dispose",ie),se=new Map,mt.programs=se);let oe=se.get(Wt);if(oe!==void 0){if(mt.currentProgram===oe&&mt.lightsStateVersion===kt)return Ut(N,Gt),oe}else Gt.uniforms=_t.getUniforms(N),N.onBeforeCompile(Gt,v),oe=_t.acquireProgram(Gt,Wt),se.set(Wt,oe),mt.uniforms=Gt.uniforms;let Xt=mt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Xt.clippingPlanes=Mt.uniform),Ut(N,Gt),mt.needsLights=hn(N),mt.lightsStateVersion=kt,mt.needsLights&&(Xt.ambientLightColor.value=ct.state.ambient,Xt.lightProbe.value=ct.state.probe,Xt.directionalLights.value=ct.state.directional,Xt.directionalLightShadows.value=ct.state.directionalShadow,Xt.spotLights.value=ct.state.spot,Xt.spotLightShadows.value=ct.state.spotShadow,Xt.rectAreaLights.value=ct.state.rectArea,Xt.ltc_1.value=ct.state.rectAreaLTC1,Xt.ltc_2.value=ct.state.rectAreaLTC2,Xt.pointLights.value=ct.state.point,Xt.pointLightShadows.value=ct.state.pointShadow,Xt.hemisphereLights.value=ct.state.hemi,Xt.directionalShadowMap.value=ct.state.directionalShadowMap,Xt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Xt.spotShadowMap.value=ct.state.spotShadowMap,Xt.spotLightMatrix.value=ct.state.spotLightMatrix,Xt.spotLightMap.value=ct.state.spotLightMap,Xt.pointShadowMap.value=ct.state.pointShadowMap,Xt.pointShadowMatrix.value=ct.state.pointShadowMatrix),mt.currentProgram=oe,mt.uniformsList=null,oe}function ve(N){if(N.uniformsList===null){let rt=N.currentProgram.getUniforms();N.uniformsList=cr.seqWithValue(rt.seq,N.uniforms)}return N.uniformsList}function Ut(N,rt){let pt=W.get(N);pt.outputColorSpace=rt.outputColorSpace,pt.batching=rt.batching,pt.batchingColor=rt.batchingColor,pt.instancing=rt.instancing,pt.instancingColor=rt.instancingColor,pt.instancingMorph=rt.instancingMorph,pt.skinning=rt.skinning,pt.morphTargets=rt.morphTargets,pt.morphNormals=rt.morphNormals,pt.morphColors=rt.morphColors,pt.morphTargetsCount=rt.morphTargetsCount,pt.numClippingPlanes=rt.numClippingPlanes,pt.numIntersection=rt.numClipIntersection,pt.vertexAlphas=rt.vertexAlphas,pt.vertexTangents=rt.vertexTangents,pt.toneMapping=rt.toneMapping}function cn(N,rt,pt,mt,ct){rt.isScene!==!0&&(rt=yt),T.resetTextureUnits();let It=rt.fog,kt=mt.isMeshStandardMaterial?rt.environment:null,Gt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Sr,Wt=(mt.isMeshStandardMaterial?F:w).get(mt.envMap||kt),se=mt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,oe=!!pt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),Xt=!!pt.morphAttributes.position,ye=!!pt.morphAttributes.normal,Ue=!!pt.morphAttributes.color,Oe=ji;mt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Oe=v.toneMapping);let Pn=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Se=Pn!==void 0?Pn.length:0,Yt=W.get(mt),Mi=u.state.lights;if(K===!0&&(tt===!0||N!==S)){let Wn=N===S&&mt.id===x;Mt.setState(mt,N,Wn)}let Te=!1;mt.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Mi.state.version||Yt.outputColorSpace!==Gt||ct.isBatchedMesh&&Yt.batching===!1||!ct.isBatchedMesh&&Yt.batching===!0||ct.isBatchedMesh&&Yt.batchingColor===!0&&ct.colorTexture===null||ct.isBatchedMesh&&Yt.batchingColor===!1&&ct.colorTexture!==null||ct.isInstancedMesh&&Yt.instancing===!1||!ct.isInstancedMesh&&Yt.instancing===!0||ct.isSkinnedMesh&&Yt.skinning===!1||!ct.isSkinnedMesh&&Yt.skinning===!0||ct.isInstancedMesh&&Yt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Yt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Yt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Yt.instancingMorph===!1&&ct.morphTexture!==null||Yt.envMap!==Wt||mt.fog===!0&&Yt.fog!==It||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Mt.numPlanes||Yt.numIntersection!==Mt.numIntersection)||Yt.vertexAlphas!==se||Yt.vertexTangents!==oe||Yt.morphTargets!==Xt||Yt.morphNormals!==ye||Yt.morphColors!==Ue||Yt.toneMapping!==Oe||Yt.morphTargetsCount!==Se)&&(Te=!0):(Te=!0,Yt.__version=mt.version);let jn=Yt.currentProgram;Te===!0&&(jn=he(mt,rt,ct));let Os=!1,zn=!1,Pr=!1,ke=jn.getUniforms(),hi=Yt.uniforms;if(Z.useProgram(jn.program)&&(Os=!0,zn=!0,Pr=!0),mt.id!==x&&(x=mt.id,zn=!0),Os||S!==N){Z.buffers.depth.getReversed()?(Y.copy(N.projectionMatrix),jd(Y),Qd(Y),ke.setValue(z,"projectionMatrix",Y)):ke.setValue(z,"projectionMatrix",N.projectionMatrix),ke.setValue(z,"viewMatrix",N.matrixWorldInverse);let Bi=ke.map.cameraPosition;Bi!==void 0&&Bi.setValue(z,ht.setFromMatrixPosition(N.matrixWorld)),G.logarithmicDepthBuffer&&ke.setValue(z,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&ke.setValue(z,"isOrthographic",N.isOrthographicCamera===!0),S!==N&&(S=N,zn=!0,Pr=!0)}if(ct.isSkinnedMesh){ke.setOptional(z,ct,"bindMatrix"),ke.setOptional(z,ct,"bindMatrixInverse");let Wn=ct.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),ke.setValue(z,"boneTexture",Wn.boneTexture,T))}ct.isBatchedMesh&&(ke.setOptional(z,ct,"batchingTexture"),ke.setValue(z,"batchingTexture",ct._matricesTexture,T),ke.setOptional(z,ct,"batchingIdTexture"),ke.setValue(z,"batchingIdTexture",ct._indirectTexture,T),ke.setOptional(z,ct,"batchingColorTexture"),ct._colorsTexture!==null&&ke.setValue(z,"batchingColorTexture",ct._colorsTexture,T));let Ir=pt.morphAttributes;if((Ir.position!==void 0||Ir.normal!==void 0||Ir.color!==void 0)&&Zt.update(ct,pt,jn),(zn||Yt.receiveShadow!==ct.receiveShadow)&&(Yt.receiveShadow=ct.receiveShadow,ke.setValue(z,"receiveShadow",ct.receiveShadow)),mt.isMeshGouraudMaterial&&mt.envMap!==null&&(hi.envMap.value=Wt,hi.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),mt.isMeshStandardMaterial&&mt.envMap===null&&rt.environment!==null&&(hi.envMapIntensity.value=rt.environmentIntensity),zn&&(ke.setValue(z,"toneMappingExposure",v.toneMappingExposure),Yt.needsLights&&De(hi,Pr),It&&mt.fog===!0&&ft.refreshFogUniforms(hi,It),ft.refreshMaterialUniforms(hi,mt,st,ut,u.state.transmissionRenderTarget[N.id]),cr.upload(z,ve(Yt),hi,T)),mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(cr.upload(z,ve(Yt),hi,T),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&ke.setValue(z,"center",ct.center),ke.setValue(z,"modelViewMatrix",ct.modelViewMatrix),ke.setValue(z,"normalMatrix",ct.normalMatrix),ke.setValue(z,"modelMatrix",ct.matrixWorld),mt.isShaderMaterial||mt.isRawShaderMaterial){let Wn=mt.uniformsGroups;for(let Bi=0,Vi=Wn.length;Bi<Vi;Bi++){let Ch=Wn[Bi];ot.update(Ch,jn),ot.bind(Ch,jn)}}return jn}function De(N,rt){N.ambientLightColor.needsUpdate=rt,N.lightProbe.needsUpdate=rt,N.directionalLights.needsUpdate=rt,N.directionalLightShadows.needsUpdate=rt,N.pointLights.needsUpdate=rt,N.pointLightShadows.needsUpdate=rt,N.spotLights.needsUpdate=rt,N.spotLightShadows.needsUpdate=rt,N.rectAreaLights.needsUpdate=rt,N.hemisphereLights.needsUpdate=rt}function hn(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(N,rt,pt){W.get(N.texture).__webglTexture=rt,W.get(N.depthTexture).__webglTexture=pt;let mt=W.get(N);mt.__hasExternalTextures=!0,mt.__autoAllocateDepthBuffer=pt===void 0,mt.__autoAllocateDepthBuffer||A.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),mt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,rt){let pt=W.get(N);pt.__webglFramebuffer=rt,pt.__useDefaultFramebuffer=rt===void 0},this.setRenderTarget=function(N,rt=0,pt=0){P=N,E=rt,L=pt;let mt=!0,ct=null,It=!1,kt=!1;if(N){let Wt=W.get(N);if(Wt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(z.FRAMEBUFFER,null),mt=!1;else if(Wt.__webglFramebuffer===void 0)T.setupRenderTarget(N);else if(Wt.__hasExternalTextures)T.rebindTextures(N,W.get(N.texture).__webglTexture,W.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Xt=N.depthTexture;if(Wt.__boundDepthTexture!==Xt){if(Xt!==null&&W.has(Xt)&&(N.width!==Xt.image.width||N.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(N)}}let se=N.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(kt=!0);let oe=W.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(oe[rt])?ct=oe[rt][pt]:ct=oe[rt],It=!0):N.samples>0&&T.useMultisampledRTT(N)===!1?ct=W.get(N).__webglMultisampledFramebuffer:Array.isArray(oe)?ct=oe[pt]:ct=oe,C.copy(N.viewport),U.copy(N.scissor),k=N.scissorTest}else C.copy(R).multiplyScalar(st).floor(),U.copy(B).multiplyScalar(st).floor(),k=V;if(Z.bindFramebuffer(z.FRAMEBUFFER,ct)&&mt&&Z.drawBuffers(N,ct),Z.viewport(C),Z.scissor(U),Z.setScissorTest(k),It){let Wt=W.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Wt.__webglTexture,pt)}else if(kt){let Wt=W.get(N.texture),se=rt||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.__webglTexture,pt||0,se)}x=-1},this.readRenderTargetPixels=function(N,rt,pt,mt,ct,It,kt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=W.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&kt!==void 0&&(Gt=Gt[kt]),Gt){Z.bindFramebuffer(z.FRAMEBUFFER,Gt);try{let Wt=N.texture,se=Wt.format,oe=Wt.type;if(!G.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=N.width-mt&&pt>=0&&pt<=N.height-ct&&z.readPixels(rt,pt,mt,ct,re.convert(se),re.convert(oe),It)}finally{let Wt=P!==null?W.get(P).__webglFramebuffer:null;Z.bindFramebuffer(z.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(N,rt,pt,mt,ct,It,kt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=W.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&kt!==void 0&&(Gt=Gt[kt]),Gt){let Wt=N.texture,se=Wt.format,oe=Wt.type;if(!G.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(rt>=0&&rt<=N.width-mt&&pt>=0&&pt<=N.height-ct){Z.bindFramebuffer(z.FRAMEBUFFER,Gt);let Xt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Xt),z.bufferData(z.PIXEL_PACK_BUFFER,It.byteLength,z.STREAM_READ),z.readPixels(rt,pt,mt,ct,re.convert(se),re.convert(oe),0);let ye=P!==null?W.get(P).__webglFramebuffer:null;Z.bindFramebuffer(z.FRAMEBUFFER,ye);let Ue=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Kd(z,Ue,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Xt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,It),z.deleteBuffer(Xt),z.deleteSync(Ue),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,rt=null,pt=0){N.isTexture!==!0&&(Hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),rt=arguments[0]||null,N=arguments[1]);let mt=Math.pow(2,-pt),ct=Math.floor(N.image.width*mt),It=Math.floor(N.image.height*mt),kt=rt!==null?rt.x:0,Gt=rt!==null?rt.y:0;T.setTexture2D(N,0),z.copyTexSubImage2D(z.TEXTURE_2D,pt,0,0,kt,Gt,ct,It),Z.unbindTexture()},this.copyTextureToTexture=function(N,rt,pt=null,mt=null,ct=0){N.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture function signature has changed."),mt=arguments[0]||null,N=arguments[1],rt=arguments[2],ct=arguments[3]||0,pt=null);let It,kt,Gt,Wt,se,oe,Xt,ye,Ue,Oe=N.isCompressedTexture?N.mipmaps[ct]:N.image;pt!==null?(It=pt.max.x-pt.min.x,kt=pt.max.y-pt.min.y,Gt=pt.isBox3?pt.max.z-pt.min.z:1,Wt=pt.min.x,se=pt.min.y,oe=pt.isBox3?pt.min.z:0):(It=Oe.width,kt=Oe.height,Gt=Oe.depth||1,Wt=0,se=0,oe=0),mt!==null?(Xt=mt.x,ye=mt.y,Ue=mt.z):(Xt=0,ye=0,Ue=0);let Pn=re.convert(rt.format),Se=re.convert(rt.type),Yt;rt.isData3DTexture?(T.setTexture3D(rt,0),Yt=z.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(T.setTexture2DArray(rt,0),Yt=z.TEXTURE_2D_ARRAY):(T.setTexture2D(rt,0),Yt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,rt.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,rt.unpackAlignment);let Mi=z.getParameter(z.UNPACK_ROW_LENGTH),Te=z.getParameter(z.UNPACK_IMAGE_HEIGHT),jn=z.getParameter(z.UNPACK_SKIP_PIXELS),Os=z.getParameter(z.UNPACK_SKIP_ROWS),zn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Oe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Oe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),z.pixelStorei(z.UNPACK_SKIP_ROWS,se),z.pixelStorei(z.UNPACK_SKIP_IMAGES,oe);let Pr=N.isDataArrayTexture||N.isData3DTexture,ke=rt.isDataArrayTexture||rt.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let hi=W.get(N),Ir=W.get(rt),Wn=W.get(hi.__renderTarget),Bi=W.get(Ir.__renderTarget);Z.bindFramebuffer(z.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let Vi=0;Vi<Gt;Vi++)Pr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,W.get(N).__webglTexture,ct,oe+Vi),N.isDepthTexture?(ke&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,W.get(rt).__webglTexture,ct,Ue+Vi),z.blitFramebuffer(Wt,se,It,kt,Xt,ye,It,kt,z.DEPTH_BUFFER_BIT,z.NEAREST)):ke?z.copyTexSubImage3D(Yt,ct,Xt,ye,Ue+Vi,Wt,se,It,kt):z.copyTexSubImage2D(Yt,ct,Xt,ye,Ue+Vi,Wt,se,It,kt);Z.bindFramebuffer(z.READ_FRAMEBUFFER,null),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ke?N.isDataTexture||N.isData3DTexture?z.texSubImage3D(Yt,ct,Xt,ye,Ue,It,kt,Gt,Pn,Se,Oe.data):rt.isCompressedArrayTexture?z.compressedTexSubImage3D(Yt,ct,Xt,ye,Ue,It,kt,Gt,Pn,Oe.data):z.texSubImage3D(Yt,ct,Xt,ye,Ue,It,kt,Gt,Pn,Se,Oe):N.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ct,Xt,ye,It,kt,Pn,Se,Oe.data):N.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ct,Xt,ye,Oe.width,Oe.height,Pn,Oe.data):z.texSubImage2D(z.TEXTURE_2D,ct,Xt,ye,It,kt,Pn,Se,Oe);z.pixelStorei(z.UNPACK_ROW_LENGTH,Mi),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Te),z.pixelStorei(z.UNPACK_SKIP_PIXELS,jn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Os),z.pixelStorei(z.UNPACK_SKIP_IMAGES,zn),ct===0&&rt.generateMipmaps&&z.generateMipmap(Yt),Z.unbindTexture()},this.copyTextureToTexture3D=function(N,rt,pt=null,mt=null,ct=0){return N.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),pt=arguments[0]||null,mt=arguments[1]||null,N=arguments[2],rt=arguments[3],ct=arguments[4]||0),Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,rt,pt,mt,ct)},this.initRenderTarget=function(N){W.get(N).__webglFramebuffer===void 0&&T.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?T.setTextureCube(N,0):N.isData3DTexture?T.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?T.setTexture2DArray(N,0):T.setTexture2D(N,0),Z.unbindTexture()},this.resetState=function(){E=0,L=0,P=null,Z.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var xr=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uc,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new X,ma=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Es=class extends Ui{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Js,Nr=new X,tr=new X,er=new X,nr=new St,Fr=new St,ff=new Re,Go=new X,Or=new X,Wo=new X,Au=new St,Ml=new St,Cu=new St,vr=class extends Ze{constructor(t=new Es){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cc(e,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new ma(i,3,0,!1)),Js.setAttribute("uv",new ma(i,2,3,!1))}this.geometry=Js,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),ff.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Xo(Go.set(-.5,-.5,0),er,o,tr,s,r),Xo(Or.set(.5,-.5,0),er,o,tr,s,r),Xo(Wo.set(.5,.5,0),er,o,tr,s,r),Au.set(0,0),Ml.set(1,0),Cu.set(1,1);let a=t.ray.intersectTriangle(Go,Or,Wo,!1,Nr);if(a===null&&(Xo(Or.set(-.5,.5,0),er,o,tr,s,r),Ml.set(0,1),a=t.ray.intersectTriangle(Go,Wo,Or,!1,Nr),a===null))return;let l=t.ray.origin.distanceTo(Nr);l<t.near||l>t.far||e.push({distance:l,point:Nr.clone(),uv:Zi.getInterpolation(Nr,Go,Or,Wo,Au,Ml,Cu,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Xo(n,t,e,i,s,r){nr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Fr.x=r*nr.x-s*nr.y,Fr.y=s*nr.x+r*nr.y):Fr.copy(nr),n.copy(t),n.x+=Fr.x,n.y+=Fr.y,n.applyMatrix4(ff)}var Rc=class extends An{constructor(t=null,e=1,i=1,s,r,o,a,l,c=kn,f=kn,h,p){super(null,o,a,l,c,f,s,r,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new Re,Ru=new Re,qo=[],Pu=new Di,q1=new Re,kr=new Nt,Br=new ts,yr=class extends Nt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ga(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,q1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ir),Pu.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ir),Br.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(i),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),Ru.multiplyMatrices(i,ir),kr.matrixWorld=Ru,kr.raycast(t,qo);for(let o=0,a=qo.length;o<a;o++){let l=qo[o];l.instanceId=r,l.object=this,e.push(l)}qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rc(new Float32Array(s*this.count),s,this.count,th,pi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ii=class extends Ui{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Iu=new Re,Pc=new Kr,$o=new ts,Yo=new X,gi=class extends Ze{constructor(t=new Be,e=new ii){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;Iu.copy(s).invert(),Pc.copy(t.ray).applyMatrix4(Iu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=p,y=d;g<y;g++){let m=c.getX(g);Yo.fromBufferAttribute(h,m),Lu(Yo,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=p,y=d;g<y;g++)Yo.fromBufferAttribute(h,g),Lu(Yo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lu(n,t,e,i,s,r,o){let a=Pc.distanceSqToPoint(n);if(a<e){let l=new X;Pc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tn=class extends An{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],p=i[s+1]-f,d=(o-f)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new X,s=[],r=[],o=[],a=new X,l=new Re;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(gn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(gn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jr=class extends $n{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*f-d*h+this.aX,c=p*h+d*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ic=class extends Jr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let p=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+h)+(l-a)/h;p*=f,d*=f,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Zo=new X,bl=new rh,wl=new rh,Sl=new rh,zi=class extends $n{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Zo.subVectors(s[0],s[1]).add(s[0]),c=Zo);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(f),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),bl.initNonuniformCatmullRom(c.x,h.x,p.x,f.x,g,y,m),wl.initNonuniformCatmullRom(c.y,h.y,p.y,f.y,g,y,m),Sl.initNonuniformCatmullRom(c.z,h.z,p.z,f.z,g,y,m)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(c.x,h.x,p.x,f.x,this.tension),wl.initCatmullRom(c.y,h.y,p.y,f.y,this.tension),Sl.initCatmullRom(c.z,h.z,p.z,f.z,this.tension));return i.set(bl.calc(l),wl.calc(l),Sl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Du(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function $1(n,t){let e=1-n;return e*e*t}function Y1(n,t){return 2*(1-n)*n*t}function Z1(n,t){return n*n*t}function Xr(n,t,e,i){return $1(n,t)+Y1(n,e)+Z1(n,i)}function K1(n,t){let e=1-n;return e*e*e*t}function j1(n,t){let e=1-n;return 3*e*e*n*t}function Q1(n,t){return 3*(1-n)*n*n*t}function J1(n,t){return n*n*n*t}function qr(n,t,e,i,s){return K1(n,t)+j1(n,e)+Q1(n,i)+J1(n,s)}var xa=class extends $n{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lc=class extends $n{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y),qr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends $n{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends $n{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends $n{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends $n{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y),Xr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Du(a,l.x,c.x,f.x,h.x),Du(a,l.y,c.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:zi,CubicBezierCurve:xa,CubicBezierCurve3:Lc,EllipseCurve:Jr,LineCurve:va,LineCurve3:Dc,QuadraticBezierCurve:ya,QuadraticBezierCurve3:_a,SplineCurve:Ma}),Uc=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ba[s.type]().fromJSON(s))}return this}},to=class extends Uc{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new va(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ya(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new xa(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ma(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Jr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cn=class n extends Be{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=gn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,h=new X,p=new St,d=new X,g=new X,y=new X,m=0,u=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,d.x=u*1,d.y=-m,d.z=u*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,d.x=u*1,d.y=-m,d.z=u*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let b=0;b<=e;b++){let _=i+b*f*s,v=Math.sin(_),I=Math.cos(_);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*v,h.y=t[E].y,h.z=t[E].x*I,o.push(h.x,h.y,h.z),p.x=b/e,p.y=E/(t.length-1),a.push(p.x,p.y);let L=l[3*E+0]*v,P=l[3*E+1],x=l[3*E+0]*I;c.push(L,P,x)}}for(let b=0;b<e;b++)for(let _=0;_<t.length-1;_++){let v=_+b*t.length,I=v,E=v+t.length,L=v+t.length+1,P=v+1;r.push(I,E,P),r.push(L,P,E)}this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("uv",new _e(a,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},eo=class n extends Cn{constructor(t=1,e=1,i=4,s=8){let r=new to;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Xe=class n extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,f=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=e;h++,p+=3){let d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[p]/t+1)/2,f.y=(o[p+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$t=class n extends Be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],p=[],d=[],g=0,y=[],m=i/2,u=0;b(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(p,3)),this.setAttribute("uv",new _e(d,2));function b(){let v=new X,I=new X,E=0,L=(e-t)/i;for(let P=0;P<=r;P++){let x=[],S=P/r,C=S*(e-t)+t;for(let U=0;U<=s;U++){let k=U/s,H=k*l+a,et=Math.sin(H),Q=Math.cos(H);I.x=C*et,I.y=-S*i+m,I.z=C*Q,h.push(I.x,I.y,I.z),v.set(et,L,Q).normalize(),p.push(v.x,v.y,v.z),d.push(k,1-S),x.push(g++)}y.push(x)}for(let P=0;P<s;P++)for(let x=0;x<r;x++){let S=y[x][P],C=y[x+1][P],U=y[x+1][P+1],k=y[x][P+1];(t>0||x!==0)&&(f.push(S,C,k),E+=3),(e>0||x!==r-1)&&(f.push(C,U,k),E+=3)}c.addGroup(u,E,0),u+=E}function _(v){let I=g,E=new St,L=new X,P=0,x=v===!0?t:e,S=v===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*S,0),p.push(0,S,0),d.push(.5,.5),g++;let C=g;for(let U=0;U<=s;U++){let H=U/s*l+a,et=Math.cos(H),Q=Math.sin(H);L.x=x*Q,L.y=m*S,L.z=x*et,h.push(L.x,L.y,L.z),p.push(0,S,0),E.x=et*.5+.5,E.y=Q*.5*S+.5,d.push(E.x,E.y),g++}for(let U=0;U<s;U++){let k=I+U,H=C+U;v===!0?f.push(H,H+1,k):f.push(H+1,H,k),P+=3}c.addGroup(u,P,v===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ns=class n extends $t{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var In=class extends to{constructor(t){super(t),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new to().fromJSON(s))}return this}},tx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=df(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,f,h,p,d;if(i&&(r=rx(n,t,r,e)),n.length>80*e){a=c=n[0],l=f=n[1];for(let g=e;g<s;g+=e)h=n[g],p=n[g+1],h<a&&(a=h),p<l&&(l=p),h>c&&(c=h),p>f&&(f=p);d=Math.max(c-a,f-l),d=d!==0?32767/d:0}return no(r,o,e,a,l,d,0),o}};function df(n,t,e,i,s){let r,o;if(s===gx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Uu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Uu(r,n[r],n[r+1],o);return o&&Ca(o,o.next)&&(so(o),o=o.next),o}function As(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ca(e,e.next)||Ye(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function no(n,t,e,i,s,r,o){if(!n)return;!o&&r&&hx(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?nx(n,i,s,r):ex(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),so(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=ix(As(n),t,e),no(n,t,e,i,s,r,2)):o===2&&sx(n,t,e,i,s,r):no(As(n),t,e,i,s,r,1);break}}}function ex(n){let t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=p&&g.y>=h&&g.y<=d&&rr(s,a,r,l,o,c,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function nx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,p=o.y,d=a<l?a<c?a:c:l<c?l:c,g=f<h?f<p?f:p:h<p?h:p,y=a>l?a>c?a:c:l>c?l:c,m=f>h?f>p?f:p:h>p?h:p,u=zc(d,g,t,e,i),b=zc(y,m,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=u&&v&&v.z<=b;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&rr(a,f,l,h,c,p,_.x,_.y)&&Ye(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&rr(a,f,l,h,c,p,v.x,v.y)&&Ye(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=u;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&rr(a,f,l,h,c,p,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&rr(a,f,l,h,c,p,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ix(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ca(s,r)&&pf(s,i,i.next,r)&&io(s,r)&&io(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),so(i),so(i.next),i=n=r),i=i.next}while(i!==n);return As(i)}function sx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dx(o,a)){let l=mf(o,a);o=As(o,o.next),l=As(l,l.next),no(o,t,e,i,s,r,0),no(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function rx(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=df(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(fx(c));for(s.sort(ox),r=0;r<s.length;r++)e=ax(s[r],e);return e}function ox(n,t){return n.x-t.x}function ax(n,t){let e=lx(n,t);if(!e)return t;let i=mf(e,n);return As(i,i.next),As(e,e.next)}function lx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,f=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&rr(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),io(e,n)&&(h<f||h===f&&(e.x>s.x||e.x===s.x&&cx(s,e)))&&(s=e,f=h)),e=e.next;while(e!==a);return s}function cx(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function hx(n,t,e,i){let s=n;do s.z===0&&(s.z=zc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ux(s)}function ux(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function zc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function fx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function rr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function dx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!px(n,t)&&(io(n,t)&&io(t,n)&&mx(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||Ca(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ca(n,t){return n.x===t.x&&n.y===t.y}function pf(n,t,e,i){let s=jo(Ye(n,t,e)),r=jo(Ye(n,t,i)),o=jo(Ye(e,i,n)),a=jo(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Ko(n,e,t)||r===0&&Ko(n,i,t)||o===0&&Ko(e,n,i)||a===0&&Ko(e,t,i))}function Ko(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jo(n){return n>0?1:n<0?-1:0}function px(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&pf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function io(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function mx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function mf(n,t){let e=new Nc(n.i,n.x,n.y),i=new Nc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Uu(n,t,e,i){let s=new Nc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function so(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var $r=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];zu(t),Nu(i,t);let o=t.length;e.forEach(zu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Nu(i,e[l]);let a=tx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Nu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ln=class n extends Be{constructor(t=new In([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:xx,_,v=!1,I,E,L,P;u&&(_=u.getSpacedPoints(f),v=!0,p=!1,I=u.computeFrenetFrames(f,!1),E=new X,L=new X,P=new X),p||(m=0,d=0,g=0,y=0);let x=a.extractPoints(c),S=x.shape,C=x.holes;if(!$r.isClockWise(S)){S=S.reverse();for(let J=0,at=C.length;J<at;J++){let z=C[J];$r.isClockWise(z)&&(C[J]=z.reverse())}}let k=$r.triangulateShape(S,C),H=S;for(let J=0,at=C.length;J<at;J++){let z=C[J];S=S.concat(z)}function et(J,at,z){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(at,z)}let Q=S.length,ut=k.length;function st(J,at,z){let M,A,G,Z=J.x-at.x,$=J.y-at.y,W=z.x-J.x,T=z.y-J.y,w=Z*Z+$*$,F=Z*T-$*W;if(Math.abs(F)>Number.EPSILON){let q=Math.sqrt(w),it=Math.sqrt(W*W+T*T),lt=at.x-$/q,_t=at.y+Z/q,ft=z.x-T/it,vt=z.y+W/it,Tt=((ft-lt)*T-(vt-_t)*W)/(Z*T-$*W);M=lt+Z*Tt-J.x,A=_t+$*Tt-J.y;let Mt=M*M+A*A;if(Mt<=2)return new St(M,A);G=Math.sqrt(Mt/2)}else{let q=!1;Z>Number.EPSILON?W>Number.EPSILON&&(q=!0):Z<-Number.EPSILON?W<-Number.EPSILON&&(q=!0):Math.sign($)===Math.sign(T)&&(q=!0),q?(M=-$,A=Z,G=Math.sqrt(w)):(M=Z,A=$,G=Math.sqrt(w/2))}return new St(M/G,A/G)}let j=[];for(let J=0,at=H.length,z=at-1,M=J+1;J<at;J++,z++,M++)z===at&&(z=0),M===at&&(M=0),j[J]=st(H[J],H[z],H[M]);let D=[],R,B=j.concat();for(let J=0,at=C.length;J<at;J++){let z=C[J];R=[];for(let M=0,A=z.length,G=A-1,Z=M+1;M<A;M++,G++,Z++)G===A&&(G=0),Z===A&&(Z=0),R[M]=st(z[M],z[G],z[Z]);D.push(R),B=B.concat(R)}for(let J=0;J<m;J++){let at=J/m,z=d*Math.cos(at*Math.PI/2),M=g*Math.sin(at*Math.PI/2)+y;for(let A=0,G=H.length;A<G;A++){let Z=et(H[A],j[A],M);Y(Z.x,Z.y,-z)}for(let A=0,G=C.length;A<G;A++){let Z=C[A];R=D[A];for(let $=0,W=Z.length;$<W;$++){let T=et(Z[$],R[$],M);Y(T.x,T.y,-z)}}}let V=g+y;for(let J=0;J<Q;J++){let at=p?et(S[J],B[J],V):S[J];v?(L.copy(I.normals[0]).multiplyScalar(at.x),E.copy(I.binormals[0]).multiplyScalar(at.y),P.copy(_[0]).add(L).add(E),Y(P.x,P.y,P.z)):Y(at.x,at.y,0)}for(let J=1;J<=f;J++)for(let at=0;at<Q;at++){let z=p?et(S[at],B[at],V):S[at];v?(L.copy(I.normals[J]).multiplyScalar(z.x),E.copy(I.binormals[J]).multiplyScalar(z.y),P.copy(_[J]).add(L).add(E),Y(P.x,P.y,P.z)):Y(z.x,z.y,h/f*J)}for(let J=m-1;J>=0;J--){let at=J/m,z=d*Math.cos(at*Math.PI/2),M=g*Math.sin(at*Math.PI/2)+y;for(let A=0,G=H.length;A<G;A++){let Z=et(H[A],j[A],M);Y(Z.x,Z.y,h+z)}for(let A=0,G=C.length;A<G;A++){let Z=C[A];R=D[A];for(let $=0,W=Z.length;$<W;$++){let T=et(Z[$],R[$],M);v?Y(T.x,T.y+_[f-1].y,_[f-1].x+z):Y(T.x,T.y,h+z)}}}O(),K();function O(){let J=s.length/3;if(p){let at=0,z=Q*at;for(let M=0;M<ut;M++){let A=k[M];nt(A[2]+z,A[1]+z,A[0]+z)}at=f+m*2,z=Q*at;for(let M=0;M<ut;M++){let A=k[M];nt(A[0]+z,A[1]+z,A[2]+z)}}else{for(let at=0;at<ut;at++){let z=k[at];nt(z[2],z[1],z[0])}for(let at=0;at<ut;at++){let z=k[at];nt(z[0]+Q*f,z[1]+Q*f,z[2]+Q*f)}}i.addGroup(J,s.length/3-J,0)}function K(){let J=s.length/3,at=0;tt(H,at),at+=H.length;for(let z=0,M=C.length;z<M;z++){let A=C[z];tt(A,at),at+=A.length}i.addGroup(J,s.length/3-J,1)}function tt(J,at){let z=J.length;for(;--z>=0;){let M=z,A=z-1;A<0&&(A=J.length-1);for(let G=0,Z=f+m*2;G<Z;G++){let $=Q*G,W=Q*(G+1),T=at+M+$,w=at+A+$,F=at+A+W,q=at+M+W;ht(T,w,F,q)}}}function Y(J,at,z){l.push(J),l.push(at),l.push(z)}function nt(J,at,z){xt(J),xt(at),xt(z);let M=s.length/3,A=b.generateTopUV(i,s,M-3,M-2,M-1);yt(A[0]),yt(A[1]),yt(A[2])}function ht(J,at,z,M){xt(J),xt(at),xt(M),xt(at),xt(z),xt(M);let A=s.length/3,G=b.generateSideWallUV(i,s,A-6,A-3,A-2,A-1);yt(G[0]),yt(G[1]),yt(G[3]),yt(G[1]),yt(G[2]),yt(G[3])}function xt(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function yt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return vx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ba[s.type]().fromJSON(s)),new n(i,t.options)}},xx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],f=t[s*3+1];return[new St(r,o),new St(a,l),new St(c,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],f=t[i*3+1],h=t[i*3+2],p=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],u=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-h),new St(p,1-g),new St(y,1-u)]:[new St(a,1-l),new St(f,1-h),new St(d,1-g),new St(m,1-u)]}};function vx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cs=class n extends Be{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],f=[],h=t,p=(e-t)/s,d=new X,g=new St;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let u=r+m/i*o;d.x=h*Math.cos(u),d.y=h*Math.sin(u),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,f.push(g.x,g.y)}h+=p}for(let y=0;y<s;y++){let m=y*(i+1);for(let u=0;u<i;u++){let b=u+m,_=b,v=b+i+1,I=b+i+2,E=b+1;a.push(_,v,E),a.push(v,I,E)}}this.setIndex(a),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ke=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new X,p=new X,d=[],g=[],y=[],m=[];for(let u=0;u<=i;u++){let b=[],_=u/i,v=0;u===0&&o===0?v=.5/e:u===i&&l===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){let E=I/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),y.push(p.x,p.y,p.z),m.push(E+v,1-_),b.push(c++)}f.push(b)}for(let u=0;u<i;u++)for(let b=0;b<e;b++){let _=f[u][b+1],v=f[u][b],I=f[u+1][b],E=f[u+1][b+1];(u!==0||o>0)&&d.push(_,v,E),(u!==i-1||l<Math.PI)&&d.push(v,I,E)}this.setIndex(d),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Me=class n extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new X,h=new X,p=new X;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(y),h.y=(t+e*Math.cos(m))*Math.sin(y),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(h,f).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,u=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(y,m,b),o.push(m,u,b)}this.setIndex(o),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var is=class n extends Be{constructor(t=new _a(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,l=new X,c=new St,f=new X,h=[],p=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(p,3)),this.setAttribute("uv",new _e(d,2));function y(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),b(),u()}function m(_){f=t.getPointAt(_/e,f);let v=o.normals[_],I=o.binormals[_];for(let E=0;E<=s;E++){let L=E/s*Math.PI*2,P=Math.sin(L),x=-Math.cos(L);l.x=x*v.x+P*I.x,l.y=x*v.y+P*I.y,l.z=x*v.z+P*I.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,h.push(a.x,a.y,a.z)}}function u(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let I=(s+1)*(_-1)+(v-1),E=(s+1)*_+(v-1),L=(s+1)*_+v,P=(s+1)*(_-1)+v;g.push(I,E,P),g.push(E,L,P)}}function b(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ne=class extends Ui{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ef,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ve=class extends ne{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Qo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _r=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fc=class extends _r{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,a=2*e-i;break;case Uh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=t,l=2*i-e;break;case Uh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,u=-p*m+2*p*y-p*g,b=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,_=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let I=0;I!==a;++I)r[I]=u*o[f+I]+b*o[c+I]+_*o[l+I]+v*o[h+I];return r}},Oc=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(i-e)/(s-e),h=1-f;for(let p=0;p!==a;++p)r[p]=o[c+p]*h+o[l+p]*f;return r}},kc=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qo(e,this.TimeBufferType),this.values=Qo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qo(t.times,Array),values:Qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case hc:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&yx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,p=h-i,d=h+i;for(let g=0;g!==i;++g){let y=e[h+g];if(y!==e[p+g]||y!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=hc;var Rs=class extends si{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=sa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends si{};Bc.prototype.ValueTypeName="color";var Vc=class extends si{};Vc.prototype.ValueTypeName="number";var Hc=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},wa=class extends si{InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends si{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=sa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends si{};Gc.prototype.ValueTypeName="vector";var Fu={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Wc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,p=c.length;h<p;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null}}},_x=new Wc,ro=class{constructor(t){this.manager=t!==void 0?t:_x,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xc=class extends ro{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Zr("img");function l(){f(),Fu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){f(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Mr=class extends ro{constructor(t){super(t)}load(t,e,i,s){let r=new An,o=new Xc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},br=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ss=class extends br{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tl=new Re,Ou=new X,ku=new X,oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ku),e.updateMatrixWorld(),Tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qc=class extends oo{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=oa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},wr=class extends br{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new qc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Bu=new Re,Vr=new X,El=new X,$c=class extends oo{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Vr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Vr),El.copy(i.position),El.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(El),i.updateMatrixWorld(),s.makeTranslation(-Vr.x,-Vr.y,-Vr.z),Bu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu)}},rs=class extends br{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Yc=class extends oo{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Yc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oh="\\[\\]\\.:\\/",Mx=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",bx="[^"+oh.replace("\\.","")+"]",wx=/((?:WC+[\/:])*)/.source.replace("WC",ah),Sx=/(WCOD+)?/.source.replace("WCOD",bx),Tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Ax=new RegExp("^"+wx+Sx+Tx+Ex+"$"),Cx=["material","materials","bones","map"],Zc=class{constructor(t,e,i){let s=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mx,"")}static parseTrackName(t){let e=Ax.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Zc;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dv=new Float32Array(1);var Vu=new Re,xi=class{constructor(t,e,i=0,s=1/0){this.ray=new Kr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vu),this}intersectObject(t,e=!0,i=[]){return Kc(t,this,i,e),i.sort(Hu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,i,e);return i.sort(Hu),i}};function Hu(n,t){return n.distance-t.distance}function Kc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Kc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Dt=(n,t=document)=>t.querySelector(n),ue=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),be=matchMedia("(prefers-reduced-motion:reduce)").matches,le=n=>new Promise(t=>setTimeout(t,n)),as=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random()),je=n=>{n=n.slice();for(let t=n.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[n[t],n[e]]=[n[e],n[t]]}return n},Ge=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},Rx='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',pe=null,os=Ge("mg-battle-mute")==="1";function Ct(n,t=1,e=0){if(!os)try{pe=pe||new(window.AudioContext||window.webkitAudioContext),pe.state==="suspended"&&pe.resume();let i=pe.currentTime,s=pe.createGain();s.connect(pe.destination),s.gain.value=.5*t;let r=(o,a,l,c=0,f="sine")=>{let h=pe.createOscillator(),p=pe.createGain();h.type=f,h.frequency.value=o,p.gain.setValueAtTime(0,i+c),p.gain.linearRampToValueAtTime(a,i+c+.003),p.gain.exponentialRampToValueAtTime(1e-4,i+c+l),h.connect(p),p.connect(s),h.start(i+c),h.stop(i+c+l+.02)};if(n==="slam"){let o=pe.createBufferSource(),a=pe.createBuffer(1,pe.sampleRate*.16,pe.sampleRate),l=a.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=(Math.random()*2-1)*Math.pow(1-f/l.length,3);o.buffer=a;let c=pe.createBiquadFilter();c.type="lowpass",c.frequency.value=900,o.connect(c),c.connect(s),o.start(i),r(92,.9,.16);for(let[f,h,p]of[[2480,.13,.5],[3710,.09,.36],[5230,.06,.25]])r(f,h,p)}if(n==="clink"){let o=.94+Math.random()*.12;for(let[a,l,c]of[[3150,.2,.6],[4720,.13,.45],[6900,.07,.3]])r(a*o,l,c)}if(n==="bang"){let o=pe.createBufferSource(),a=pe.createBuffer(1,pe.sampleRate*.2,pe.sampleRate),l=a.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=(Math.random()*2-1)*Math.pow(1-f/l.length,5);o.buffer=a;let c=pe.createBiquadFilter();c.type="lowpass",c.frequency.value=2600,o.connect(c),c.connect(s),o.start(i),r(150,.7,.12),r(70,.6,.16)}n==="thud"&&(r(190,.35,.09,0,"triangle"),r(95,.4,.13)),n==="step"&&r(58,.5*e,.13),n==="see"&&(r(740,.3,.12,0,"square"),r(988,.3,.3,.11,"square")),n==="hop"&&r(420,.16,.12,0,"triangle"),n==="up"&&r(523*Math.pow(2,Math.min(e,24)/12),.16,.35,0,"triangle"),n==="win"&&[523,659,784,1047].forEach((o,a)=>r(o,.22,.5,a*.1,"triangle")),n==="lose"&&[392,330,262].forEach((o,a)=>r(o,.2,.4,a*.14,"triangle"))}catch{}}function ch(n){let t=null,e=null,i=null,s=null,r=()=>{pe=pe||new(window.AudioContext||window.webkitAudioContext),pe.state==="suspended"&&pe.resume();let o=pe.createBuffer(1,pe.sampleRate*2,pe.sampleRate),a=o.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=Math.random()*2-1;if(i=pe.createBufferSource(),i.buffer=o,i.loop=!0,e=pe.createBiquadFilter(),e.type="bandpass",e.Q.value=n==="roll"?3.5:.8,t=pe.createGain(),t.gain.value=0,i.connect(e),e.connect(t),t.connect(pe.destination),i.start(),n!=="roll"){s=pe.createOscillator(),s.type="sawtooth",s.frequency.value=116;let l=pe.createGain();l.gain.value=.16,s.connect(l),l.connect(t),s.start()}};return{set(o,a){try{if(!t){if(o<.01||os)return;r()}t.gain.setTargetAtTime(os?0:o,pe.currentTime,.06),e.frequency.setTargetAtTime(a,pe.currentTime,.06)}catch{}},stop(){try{i&&i.stop(),s&&s.stop(),t&&t.disconnect()}catch{}t=null}}}var we=n=>{if(navigator.vibrate)try{navigator.vibrate(n)}catch{}},Px=()=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z"/>${os?'<path d="M16 9.500l5 5M21 9.500l-5 5"/>':'<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'}</svg>`;function on(){let n=document.createElement("button");n.type="button",n.className="mu";let t=()=>{n.innerHTML=Px(),n.setAttribute("aria-label",os?"\u958B\u555F\u8072\u97F3":"\u95DC\u9589\u8072\u97F3")};return t(),n.onclick=()=>{os=!os,Ge("mg-battle-mute",os?"1":"0"),t()},n}function an(n){if(Dt("#bt"))return null;let t=document.createElement("dialog");t.id="bt",t.className="g3",t.setAttribute("aria-label",n),t.innerHTML='<canvas></canvas><div class="hud"></div><p class="msg" role="status"></p><div class="set"></div><button type="button" class="px" aria-label="\u95DC\u9589\u904A\u6232">'+Rx+"</button>",document.body.append(t),document.documentElement.classList.add("lock");let e={D:t,cv:Dt("canvas",t),hud:Dt(".hud",t),msg:Dt(".msg",t),set:Dt(".set",t),alive:!0,gone:[]};return e.say=(i,s="",r="")=>{let o=e.msg;o.className="msg "+s,o.innerHTML=i?`<b>${i}</b>${r?`<small>${r}</small>`:""}`:"",i&&(o.style.animation="none",o.offsetWidth,o.style.animation="")},e.card=(i,s)=>(e.set.hidden=!i,e.set.innerHTML=i?`<div class="bx2${s?" end":""}">${i}</div>`:"",e.set),t.onclose=()=>{e.alive=!1,e.gone.forEach(i=>{try{i()}catch(s){console.warn(s)}}),t.remove(),document.documentElement.classList.remove("lock")},Dt(".px",t).onclick=()=>t.close(),t.showModal(),e}var lh=1.3,He=n=>n==="jett"?lh:1,ln=(n,t)=>n.jett&&Ge("mg-coin")==="jett"?"jett":t,Ra=(n,t)=>n.jett?`<button type="button" class="jk" aria-pressed="${ln(n,"")==="jett"}">${n.mini("jett")}<span><b>\u63DB\u4E0A\u300C\u5168\u54E1\u5230\u9F4A\u300D\u786C\u5E63</b><small>\u6BD4\u4E00\u822C\u5927 ${lh} \u500D\uFF0C${t}</small></span><i></i></button>`:`<div class="jk no"><span class="gm q">\uFF1F</span><span><b>\u300C\u5168\u54E1\u5230\u9F4A\u300D\u786C\u5E63\uFF0C\u9084\u6C92\u89E3\u9396</b><small>\u770B\u5B8C ${n.hosts.length} \u652F\u5F71\u7247\u5C31\u80FD\u7528\uFF0C\u6BD4\u4E00\u822C\u5927 ${lh} \u500D\uFF0C${t}</small></span></div>`,Pa=n=>{let t=Dt("button.jk",n.set);t&&(t.onclick=()=>{let e=t.getAttribute("aria-pressed")!=="true";Ge("mg-coin",e?"jett":""),t.setAttribute("aria-pressed",String(e)),Ct("clink",.4)})};function ls(n,t,e){let i=new ne({color:"#0d2a21",roughness:.85,metalness:.1}),s=document.createElement("canvas");s.width=s.height=1024;let r=s.getContext("2d"),o=r.createRadialGradient(512,470,60,512,512,540);o.addColorStop(0,"#275f4d"),o.addColorStop(.7,"#1a4738"),o.addColorStop(1,"#113226"),r.fillStyle=o,r.fillRect(0,0,1024,1024);let a=r.getImageData(0,0,1024,1024);for(let d=0;d<a.data.length;d+=4){let g=(Math.random()-.5)*15;a.data[d]+=g,a.data[d+1]+=g,a.data[d+2]+=g}r.putImageData(a,0,0),r.translate(512,512),r.strokeStyle="rgba(230,196,120,.75)",r.lineWidth=3,r.beginPath(),r.arc(0,0,440,0,7),r.stroke(),r.lineWidth=1.5,r.beginPath(),r.arc(0,0,424,0,7),r.stroke();for(let d=0;d<60;d++)r.rotate(Math.PI/30),r.fillStyle="rgba(230,196,120,.7)",r.fillRect(-1,-420,2,d%5===4?16:8);let l=new tn(s);l.colorSpace=ge,l.anisotropy=8;let c=new Qt,f=new Nt(new Xe(e,96),new ne({map:l,roughness:.95}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0;let h=new Nt(new Me(e+.1,.17,20,120),t);h.rotation.x=Math.PI/2,h.position.y=.05,h.castShadow=h.receiveShadow=!0;let p=new Nt(new $t(e+.24,e+.1,.5,96),i);return p.position.y=-.27,c.add(f,h,p),n.add(c),c}var ho={};function xn(n,t,e={}){let{R:i=1,T:s=.17,floor:r=-.52,light:o=[0,19,.9]}=e,a=n.cv,l=new gr({canvas:a,antialias:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(devicePixelRatio||1,2)),l.toneMapping=lo,l.toneMappingExposure=1.05,l.shadowMap.enabled=!0,l.shadowMap.type=ao;let c=new xr;c.background=new ee("#071a15");let f=new un(38,1,.1,120),h=document.createElement("canvas");h.width=512,h.height=256;let p=h.getContext("2d"),d=p.createLinearGradient(0,0,0,256);d.addColorStop(0,"#fff3d6"),d.addColorStop(.22,"#7d8b78"),d.addColorStop(.5,"#1d3a30"),d.addColorStop(1,"#06120e"),p.fillStyle=d,p.fillRect(0,0,512,256),p.fillStyle="#fff8e4";for(let[Y,nt,ht,xt]of[[40,40,70,26],[210,24,110,22],[400,52,60,30]])p.fillRect(Y,nt,ht,xt);let g=new tn(h);g.mapping=Ss,g.colorSpace=ge;let y=new es(l);c.environment=y.fromEquirectangular(g).texture,y.dispose(),g.dispose(),c.environmentIntensity=.75;let m=new wr("#ffedc8",2.05*o[1]*o[1],60,e.cone||.34,.6,2);m.position.set(...o),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.shadow.camera.near=2,m.shadow.bias=-4e-4,m.shadow.normalBias=.01,m.shadow.radius=4,c.add(m,m.target,new ss("#dfe9d8","#0b231b",.75));let u=new ne({color:"#e2b862",metalness:1,roughness:.26}),b=new Nt(new Je(90,90),new ne({color:"#0a231c",roughness:.7,metalness:.15}));b.rotation.x=-Math.PI/2,b.position.y=r,b.receiveShadow=!0,c.add(b);let _=new ne({color:"#d9ab52",metalness:1,roughness:.3});{let Y=document.createElement("canvas");Y.width=512,Y.height=8;let nt=Y.getContext("2d");for(let xt=0;xt<512;xt++)nt.fillStyle=xt%4<2?"#fff":"#9a9a9a",nt.fillRect(xt,0,1,8);let ht=new tn(Y);ht.wrapS=ni,ht.colorSpace=ge,_.map=_.emissiveMap=ht,_.emissive.set("#b98a35"),_.emissiveIntensity=.55}let v=new $t(i,i,s,e.seg||96,1,!0),I=new Xe(i,e.seg||96);{let Y=I.attributes.uv;for(let nt=0;nt<Y.count;nt++)Y.setXY(nt,.5+(Y.getX(nt)-.5)*.97,.5+(Y.getY(nt)-.5)*.97)}let E={},L=Y=>E[Y]=E[Y]||new ne({metalness:.42,roughness:.38,envMapIntensity:.75}),P=(Y,nt=!0)=>{let ht=new Qt,xt=new Nt(v,_),yt=new Nt(I,L(Y||"x")),J=new Nt(I,L("b"));yt.rotation.x=-Math.PI/2,yt.position.y=s/2,J.rotation.x=Math.PI/2,J.position.y=-s/2;for(let at of[xt,yt,J])at.castShadow=at.receiveShadow=nt;return ht.add(xt,yt,J),ht.wear=at=>{yt.material=L(at),ht.scale.set(He(at),1,He(at))},ht.scale.set(He(Y),1,He(Y)),c.add(ht),ht},x=Y=>(ho[Y]=ho[Y]||Promise.resolve(Y==="b"?t.back:t.emblem(Y)).then(nt=>new Mr().loadAsync(nt)).then(nt=>(nt.colorSpace=ge,nt.anisotropy=8,nt)).catch(nt=>{throw delete ho[Y],nt})).then(nt=>{let ht=L(Y);ht.map!==nt&&(ht.map=nt,ht.needsUpdate=!0)}),S=70,C=new Be,U=new Float32Array(S*3),k=[];C.setAttribute("position",new Qe(U,3));let H=document.createElement("canvas");H.width=H.height=64;let et=H.getContext("2d"),Q=et.createRadialGradient(32,32,2,32,32,30);Q.addColorStop(0,"rgba(255,240,205,1)"),Q.addColorStop(1,"rgba(255,240,205,0)"),et.fillStyle=Q,et.fillRect(0,0,64,64);let ut=new gi(C,new ii({map:new tn(H),size:.3*i,transparent:!0,opacity:0,depthWrite:!1}));ut.frustumCulled=!1,c.add(ut);let st=0,j=0,D=!0,R=0,B=0,V=performance.now(),O=new X,K={rd:l,sc:c,cam:f,gold:u,mk:P,load:x,job:null,each:null,fit:null,spot:m,puff(Y,nt,ht=0,xt=1){if(!be){st=xt;for(let yt=0;yt<S;yt++){let J=Math.random()*6.283,at=(1.6+Math.random()*2.6)*i;U[yt*3]=Y+Math.cos(J)*i*.95,U[yt*3+1]=ht+.04,U[yt*3+2]=nt+Math.sin(J)*i*.95,k[yt]=[Math.cos(J)*at,.5+Math.random()*1.3,Math.sin(J)*at]}}},shake(Y){j=be?0:Y},anim:(Y,nt)=>new Promise(ht=>{let xt=0;K.job=yt=>{xt+=yt*1e3;let J=Math.min(1,xt/Y);nt(J,xt/1e3),J===1&&(K.job=null,ht())}}),stop(){D=!1,K.job=K.each=null,c.traverse(Y=>{Y.geometry&&Y.geometry.dispose(),Y.material&&Y.material.map&&Y.material.map.dispose()});for(let Y in ho)delete ho[Y];c.environment&&c.environment.dispose(),l.dispose(),l.forceContextLoss()}},tt=Y=>{if(!D)return;requestAnimationFrame(tt);let nt=Math.min(.04,(Y-V)/1e3);if(V=Y,document.hidden)return;let ht=a.clientWidth,xt=a.clientHeight;if(ht&&xt&&(ht!==R||xt!==B)&&(R=ht,B=xt,l.setSize(ht,xt,!1),f.aspect=ht/xt,K.fit&&K.fit(f,ht/xt),f.updateProjectionMatrix()),K.each&&K.each(nt,Y/1e3),K.job&&K.job(nt,Y/1e3),st>0){st-=nt*1.7;for(let yt=0;yt<S;yt++){let J=k[yt];J[0]*=1-3*nt,J[2]*=1-3*nt,J[1]-=2.6*nt,U[yt*3]+=J[0]*nt,U[yt*3+1]=Math.max(r,U[yt*3+1]+J[1]*nt),U[yt*3+2]+=J[2]*nt}C.attributes.position.needsUpdate=!0,ut.material.opacity=Math.max(0,st)*.55}O.copy(f.position),j>.002&&(j*=Math.exp(-9*nt),f.position.x+=(Math.random()-.5)*j,f.position.y+=(Math.random()-.5)*j),l.render(c,f),f.position.copy(O)};return requestAnimationFrame(tt),n.gone.push(()=>K.stop()),K}function wn(n,t,{title:e,text:i,top:s="",extra:r="",perk:o,label:a="\u958B\u59CB",first:l,go:c}){let h=(y=>t.hosts.some(m=>m.no===y))(t.me)?t.me:"";n.hud.innerHTML="",n.say(""),n.card(`<h2>${e}</h2>${s}<p>${i}</p>${h?"":`<div class="who"><select aria-label="\u9078\u81EA\u5DF1\u7684\u786C\u5E63"><option value="">\u9078\u81EA\u5DF1\u7684\u786C\u5E63\uFF08\u53EF\u4EE5\u4E0D\u9078\uFF09</option>${t.hosts.map(y=>`<option value="${y.no}">${ue(y.name)}</option>`).join("")}</select></div>`}${r}${Ra(t,o)}<button type="button" class="gv">${a}</button><p class="er2" role="alert"></p>`),Pa(n);let p=Dt(".who select",n.set),d=Dt(".gv",n.set),g=Dt(".er2",n.set);p&&(p.onchange=()=>{h=p.value,h&&t.onMe&&(t.onMe(h),t.me=h)}),d.onclick=async()=>{if(!(l&&!l(g))){Ct("clink",.25),d.disabled=!0,d.textContent="\u6E96\u5099\u4E2D\u22EF\u22EF";try{let y=await c(h||je(t.hosts)[0].no,!!h);n.alive&&y&&(n.card(""),y())}catch(y){if(console.warn(y),!n.alive)return;g.textContent="\u904A\u6232\u6C92\u6709\u8F09\u5165\u6210\u529F\uFF0C\u8ACB\u63DB\u4E00\u500B\u700F\u89BD\u5668\u6216\u7A0D\u5F8C\u518D\u8A66\u3002",d.disabled=!1,d.textContent=a}}}}function Ia(n,t,e){let{set:i,hud:s,say:r}=n,o=t.duel,a=u=>t.hosts.find(b=>b.no===u),l=null,c=()=>{l&&(l(),l=null),o&&o.cancel()};n.gone.push(c);let f=(u,b)=>`<select>${b}${t.hosts.map(_=>`<option value="${_.no}"${_.no===u?" selected":""}>${ue(_.name)}</option>`).join("")}</select>`,h=u=>o?`<div class="seg two" role="group" aria-label="\u5C0D\u624B"><button type="button" data-v="0" aria-pressed="${!u}">\u8DDF\u96FB\u8166\u73A9</button><button type="button" data-v="1" aria-pressed="${!!u}">\u7DDA\u4E0A\u5C0D\u6C7A</button></div>`:"",p=()=>{let u=Dt(".seg.two",i);u&&(u.onclick=b=>{let _=b.target.closest("button");_&&(_.dataset.v==="1"?d():e.solo())})},d=u=>{let b=e.me();e.idle(),s.innerHTML="",r("");let _="";n.card(`<h2>${e.title}</h2>${h(1)}${e.rule}<div class="me2">${t.mini(b||"?")}${f(b,b?"":'<option value="">\u9078\u64C7\u81EA\u5DF1\u7684\u540D\u5B57</option>')}</div><div class="ls"></div>${Ra(t,e.perk)}<p class="er2" role="alert"></p>`),Pa(n),p(),Dt(".me2 select",i).onchange=x=>{x.target.value&&(e.be(x.target.value),c(),d())};let v=Dt(".ls",i),I=Dt(".er2",i),E=!1,L=()=>{if(E||!v.isConnected)return;let x=Object.keys(o.on).filter(U=>U!==b&&a(U)),S=U=>o.live.find(k=>k.w.includes(U)),C=b?x.length?`<ul class="on">${x.map(U=>`<li>${t.mini(U)}<b>${ue(a(U).name)}${S(U)?"<small>\u5C0D\u6C7A\u4E2D</small>":o.on[U]==="b"?"<small>\u5FD9\u788C\u4E2D</small>":""}</b>${S(U)||o.on[U]==="b"?"":`<button type="button" data-n="${U}">\u9080\u8ACB</button>`}</li>`).join("")}</ul>`:'<p class="emp2">\u73FE\u5728\u6C92\u6709\u5176\u4ED6\u4EBA\u5728\u7DDA\u4E0A\u3002\u7559\u5728\u9019\u500B\u756B\u9762\uFF0C\u6709\u4EBA\u9032\u4F86\u5C31\u6703\u51FA\u73FE\u3002</p>':'<p class="emp2">\u5148\u9078\u81EA\u5DF1\u7684\u540D\u5B57\uFF0C\u624D\u770B\u5F97\u5230\u8AB0\u5728\u7DDA\u4E0A\u3002</p>';C!==_&&(_=C,v.innerHTML=C)},P=async x=>{E=!0,_="",I.textContent="",v.innerHTML=`<p class="emp2">\u7B49 ${ue(a(x).name)} \u56DE\u8986\u22EF\u22EF</p><button type="button" class="nx2">\u53D6\u6D88\u9080\u8ACB</button>`;let S=null;try{if(S=await o.invite(x,C=>{let U=Dt(".nx2",v);U&&(U.onclick=C)},e.g),S&&n.alive)return v.innerHTML='<p class="emp2">\u5C0D\u65B9\u63A5\u53D7\u4E86\uFF0C\u6E96\u5099\u4E2D\u22EF\u22EF</p>',g(S);S&&S.close()}catch(C){n.alive&&(I.textContent=o.why(C))}E=!1,L()};v.onclick=x=>{let S=x.target.closest("[data-n]");S&&P(S.dataset.n)},L(),l&&l(),l=o.watch(L),u&&P(u)},g=async u=>{l&&(l(),l=null),n.gone.push(()=>u.close());try{await e.ready(u)}catch(b){if(console.warn(b),u.close(),!n.alive)return;d(),Dt(".er2",i).textContent="\u904A\u6232\u6C92\u6709\u8F09\u5165\u6210\u529F\uFF0C\u8ACB\u518D\u7D04\u4E00\u6B21\u3002";return}n.alive&&(i.hidden=!0,e.match(u))};return{sel:f,tabs:h,tab:p,quit:c,lobby:d,online:g,left:u=>{if(!n.alive)return;let b=u.over;u.close(),r(""),n.card(`<h2>${b==="lost"?"\u9023\u7DDA\u4E2D\u65B7\u4E86":"\u5C0D\u65B9\u96E2\u958B\u4E86"}</h2><p>\u9019\u5834\u4E0D\u7B97\u52DD\u8CA0\u3002</p><button type="button" class="gv">\u56DE\u5230\u7DDA\u4E0A\u540D\u55AE</button>`,!0),Dt(".gv",i).onclick=()=>d()},next:async u=>{let b="";return u.next(_=>{_!==b&&(b=_,r(_==="away"?"\u5C0D\u65B9\u9023\u7DDA\u4E0D\u7A69\uFF0C\u7B49\u4E00\u4E0B\u22EF\u22EF":_==="think"?"\u5C0D\u65B9\u9084\u5728\u60F3":"\u5C0D\u65B9\u51FA\u624B","tip"))})}}}var Vn=1,gf=.17,Is=3.95,vf=n=>Is-n-.12,La=3,Ix=new X(0,1,0),uo={easy:["\u7C21\u55AE",.5,2.6,1.7,.2],mid:["\u666E\u901A",.9,1.8,1.3,.4],hard:["\u56F0\u96E3",1.3,1.1,1,.6]},Er=(n,t=Vn)=>Math.max(0,Math.min(1,(Math.hypot(n.x,n.z)-vf(t)+.3)/.24)),Ls=(n,t=Vn)=>{let e=Math.hypot(n.x,n.z),i=vf(t);return e>i?(n.x*=i/e,n.z*=i/e,!0):!1},yf=n=>2+8.5*n,Lx=n=>yf(n)**2/18;function hh(n,t,e,i,s=Vn,r=Vn){let o=[{x:e.x,z:e.z,r:s},{x:i.x,z:i.z,r}],a=o.map(g=>g.r*g.r),l=s+r,c=yf(t.s),f=1/120,h=[],p=[];o.forEach((g,y)=>{g.vx=y===n?t.dx*c:0,g.vz=y===n?t.dz*c:0});let d=!1;for(let g=0;g<360;g++){g%2===0&&h.push([o[0].x,o[0].z,o[1].x,o[1].z]);let y=!1;for(let v of o){let I=Math.hypot(v.vx,v.vz);if(I<.02){v.vx=v.vz=0;continue}y=!0;let E=Math.max(0,I-9*f)/I;if(v.vx*=E,v.vz*=E,v.x+=v.vx*f,v.z+=v.vz*f,Ls(v,v.r)){let L=Math.hypot(v.x,v.z)||1,P=v.x/L,x=v.z/L,S=v.vx*P+v.vz*x;if(S>0){S>1&&p.push([g/120,S*.6]);let C=S>1?1.25:1;v.vx-=P*S*C,v.vz-=x*S*C}}}let m=o[1].x-o[0].x,u=o[1].z-o[0].z,b=Math.hypot(m,u)||1e-6,_=l-b;if(_>0){let v=m/b,I=u/b,E=(o[0].vx-o[1].vx)*v+(o[0].vz-o[1].vz)*I;if(o[0].x-=v*_/2,o[0].z-=I*_/2,o[1].x+=v*_/2,o[1].z+=I*_/2,Ls(o[0],s),Ls(o[1],r),E>0){let L=1.8*E/(1/a[0]+1/a[1]);o[0].vx-=v*L/a[0],o[0].vz-=I*L/a[0],o[1].vx+=v*L/a[1],o[1].vz+=I*L/a[1],E>.3&&(d=!0,p.push([g/120,E]))}}if(!y&&_<=0)break}return h.push([o[0].x,o[0].z,o[1].x,o[1].z]),{f:h,hits:p,knock:d,p:o.map(g=>({x:g.x,z:g.z}))}}var Dx=.82,Ux=.62;function xf(n,t,e,i=Vn,s=Vn){let r=[{x:t.x,z:t.z,r:i},{x:e.x,z:e.z,r:s}],o=i+s;for(let c of r){let f=c.x-n.x,h=c.z-n.z,p=Math.hypot(f,h)||1e-6;c.pin=p<c.r*.85,c.F=c.pin?0:Math.max(0,n.p*(1-Math.max(0,p-c.r)/3)),c.vx=f/p*c.F*4.6,c.vz=h/p*c.F*4.6,c.nx=f/p,c.nz=h/p,c.need=(Er(c,c.r)>=1?Ux:Dx)+(c.r>Vn?.07:0),c.flip=c.F>=c.need}let a=[],l=1/60;for(let c=0;c<90;c++){a.push([r[0].x,r[0].z,r[1].x,r[1].z]);let f=!1;for(let h of r){let p=Math.hypot(h.vx,h.vz);if(p>.02){f=!0;let d=Math.max(0,p-9*l)/p;h.vx*=d,h.vz*=d,h.x+=h.vx*l,h.z+=h.vz*l,Ls(h,h.r)&&(h.vx*=-.3,h.vz*=-.3)}}for(let h=0;h<4;h++){let p=r[1].x-r[0].x,d=r[1].z-r[0].z,g=Math.hypot(p,d)||1e-6,y=o+.02-g;if(y<=0)break;r[0].x-=p/g*y/2,r[0].z-=d/g*y/2,r[1].x+=p/g*y/2,r[1].z+=d/g*y/2,Ls(r[0],i),Ls(r[1],s)}if(!f)break}return a.push([r[0].x,r[0].z,r[1].x,r[1].z]),{f:a,c:r}}async function _f(n){let t=an("\u5C2A\u4ED4\u5E63");if(!t)return;let{D:e,hud:i,set:s,say:r}=t,o=x=>n.hosts.find(S=>S.no===x),a=o(n.me)?n.me:"",l="",c=uo[Ge("mg-battle-lv")]?Ge("mg-battle-lv"):"mid",f=null,h=()=>{let x=n.hosts.filter(S=>S.no!==a);return x[Math.floor(Math.random()*x.length)].no},p=`<p><b>\u5F48</b>\uFF1A\u6309\u4F4F\u81EA\u5DF1\u786C\u5E63\u7684\u908A\u908A\uFF0C\u653E\u958B\u5C31\u5F80\u53E6\u4E00\u908A\u6ED1\u3002<br><b>\u62CD\u684C\u5B50</b>\uFF1A\u6309\u4F4F\u5C0D\u65B9\u786C\u5E63\u65C1\u908A\u7684\u684C\u9762\uFF0C\u529B\u9053\u6EFF\u7684\u6642\u5019\u653E\u958B\uFF0C\u9707\u5230\u7FFB\u9762\u5F97\u4E00\u5206\u3002<br>\u6BCF\u8F2A\u53EF\u4EE5\u5148\u5F48\u4E00\u6B21\u518D\u62CD\u3002\u628A\u5C0D\u65B9\u649E\u5230\u684C\u908A\u7FF9\u8D77\u4F86\uFF0C\u6703\u66F4\u597D\u7FFB\u3002\u5C0F\u5FC3\u5225\u62CD\u7FFB\u81EA\u5DF1\u7684\uFF0C\u5148\u62FF ${La} \u5206\u7684\u8D0F\u3002</p>`,d=async(x,S)=>{f||(f=zx(t,n),n.probe&&n.probe(f),t.gone.push(()=>f.cancel())),await f.coins(x,S)},{sel:g,tabs:y,tab:m,quit:u,lobby:b,online:_,left:v,next:I}=Ia(t,n,{g:"slam",title:"\u5C2A\u4ED4\u5E63",rule:p,perk:"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u62CD\u7FFB",me:()=>a,be:x=>{a=x,n.onMe&&n.onMe(x)},idle:()=>{f&&f.idle(!0)},solo:()=>E(),ready:x=>(l=x.foe,d(x.big[0]?"jett":a,x.big[1]?"jett":l)),match:x=>P(x)}),E=()=>{u(),(!l||l===a)&&(l=h()),f&&f.idle(!0),i.innerHTML="",r(""),t.card(`<h2>\u5C2A\u4ED4\u5E63</h2>${y(0)}${p}<div class="vs"><label><span>\u6211\u7684\u786C\u5E63</span>${n.mini(a||"?")}${g(a,a?"":'<option value="">\u9078\u64C7\u540D\u5B57</option>')}</label><b>\u5C0D</b><label><span>\u96FB\u8166\u7528</span>${n.mini(l)}${g(l,"")}</label></div>
    <div class="seg" role="group" aria-label="\u96E3\u5EA6">${Object.keys(uo).map(U=>`<button type="button" data-l="${U}" aria-pressed="${U===c}">${uo[U][0]}</button>`).join("")}</div>${Ra(n,"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u62CD\u7FFB")}<button type="button" class="gv">\u958B\u59CB</button><p class="er2" role="alert"></p>${n.trial?"<small>\u9019\u662F\u8DDF\u96FB\u8166\u5C0D\u6253\u7684\u7DF4\u7FD2\u7248\uFF0C\u7DDA\u4E0A\u5C0D\u6C7A\u6703\u7B49\u6B63\u5F0F\u7248\u518D\u958B\u653E\u3002</small>":""}`),Pa(t),m();let[x,S]=s.querySelectorAll("select");x.onchange=()=>{x.value&&(a=x.value,n.onMe&&n.onMe(a)),E()},S.onchange=()=>{l=S.value,l===a&&(l=h()),E()},Dt(".seg[aria-label=\u96E3\u5EA6]",s).onclick=U=>{let k=U.target.closest("button");k&&(c=k.dataset.l,Ge("mg-battle-lv",c),s.querySelectorAll(".seg button").forEach(H=>H.setAttribute("aria-pressed",String(H===k))))};let C=Dt(".gv",s);C.onclick=async()=>{let U=Dt(".er2",s);if(!a){U.textContent="\u8ACB\u5148\u9078\u64C7\u81EA\u5DF1\u7684\u540D\u5B57\u3002";return}Ct("clink",.25),C.disabled=!0,C.textContent="\u6E96\u5099\u4E2D\u22EF\u22EF";try{await d(ln(n,a),l)}catch(k){console.warn(k),U.textContent="\u904A\u6232\u6C92\u6709\u8F09\u5165\u6210\u529F\uFF0C\u8ACB\u63DB\u4E00\u500B\u700F\u89BD\u5668\u6216\u7A0D\u5F8C\u518D\u8A66\u3002",C.disabled=!1,C.textContent="\u958B\u59CB";return}t.alive&&(s.hidden=!0,P())}},L=(x,S,C,U=x)=>`<div class="pl${C?" "+C:""}">${n.mini(U)}<span><b>${ue(o(x).name)}</b><i aria-label="${S} \u5206">${[...Array(La)].map((k,H)=>`<u class="${H<S?"on":""}"></u>`).join("")}</i></span></div>`;async function P(x){let S=[0,0],C=x&&x.seat?1:0,U=f,k=a,H=l,et=x?x.big[0]?"jett":a:ln(n,a),Q=x&&x.big[1]?"jett":H,ut=x?uo.mid:uo[c];x&&(x.onEnd=()=>{C===0&&U.cancel()});let st=(V,O)=>{if(x&&!V){let K=U.calc(O);x.send(O,K.p,K.f)}},j=()=>{i.innerHTML=L(k,S[0],C===0?"cur":"",et)+L(H,S[1],"r"+(C===1?" cur":""),Q),i.firstChild.after(on())};U.reset(x&&x.p);let D=!0,R=null;for(;t.alive&&f===U&&s.hidden&&Math.max(...S)<La;){j();let V,O=!1;for(;;){if(U.turn(C,O),C===0?(r(O?"\u63DB\u62CD\u684C\u5B50":D?"\u6309\u4F4F\u786C\u5E63\u7684\u908A\u908A\uFF0C\u653E\u958B\u5C31\u5F48\u51FA\u53BB":"\u63DB\u6211","tip",O?"\u6309\u4F4F\u5C0D\u65B9\u65C1\u908A\u7684\u684C\u9762":D?"\u6216\u6309\u4F4F\u5C0D\u65B9\u65C1\u908A\u7684\u684C\u9762\uFF0C\u653E\u958B\u5C31\u62CD\u684C\u5B50":"\u5F48\u908A\u908A\uFF0C\u6216\u76F4\u63A5\u62CD\u684C\u5B50"),V=await U.aim(ut[1],ut[3],O,()=>r(""),ht=>r(ht,"tip")),V&&st(0,V)):x?(r(O?"\u5C0D\u65B9\u6E96\u5099\u62CD\u684C\u5B50":"\u5C0D\u65B9\u51FA\u624B","tip"),R=await I(x),V=R&&R.h,V&&t.alive&&(r(""),await U.tell(V))):(O||(r("\u5C0D\u65B9\u51FA\u624B","tip"),await le(550)),V=t.alive&&await U.auto(ut[2],O?0:ut[4],O)),!t.alive)return;if(!V)return x&&x.over?v(x):void 0;if(D=!1,V.p!==void 0)break;let nt=await U.slide(C,V,C&&R);if(!t.alive||(O=!0,nt.up?r(C?"\u88AB\u649E\u5230\u684C\u908A\uFF0C\u7FF9\u8D77\u4F86\u4E86":"\u5C0D\u65B9\u7FF9\u8D77\u4F86\u4E86\uFF0C\u5FEB\u62CD\uFF01",C?"":"good"):nt.knock&&r(C?"\u88AB\u649E\u958B\u4E86":"\u649E\u958B\u4E86"),nt.knock&&await le(750),!t.alive))return}let K=await U.slam(V,C&&R);if(!t.alive)return;let tt=K.c[C].flip,Y=K.c[1-C].flip;if(tt!==Y){let nt=Y?C:1-C;S[nt]++,j(),Ct(nt?"lose":"win",.7),r(C?Y?"\u88AB\u62CD\u7FFB\u4E86":"\u5C0D\u65B9\u62CD\u7FFB\u81EA\u5DF1\u7684\uFF0C\u5F97\u5206\uFF01":Y?"\u62CD\u7FFB\u4E86\uFF01":"\u62CD\u7FFB\u81EA\u5DF1\u7684\uFF0C\u5C0D\u65B9\u5F97\u5206",nt?"bad":"good"),!nt&&n.burst&&n.burst(),await le(1300),Math.max(...S)<La&&await U.right([K.c[0].flip,K.c[1].flip])}else if(tt)r("\u5169\u679A\u90FD\u7FFB\u4E86\uFF0C\u4E0D\u7B97\u5206"),await le(1200),await U.right([!0,!0]);else{let nt=K.c[1-C];r(nt.pin?"\u58D3\u5728\u786C\u5E63\u4E0A\u4E86\uFF0C\u8981\u62CD\u65C1\u908A":nt.F>nt.need-.35?"\u5F48\u8D77\u4F86\u4E86\uFF0C\u5DEE\u4E00\u9EDE\u7FFB\u9762":"\u62CD\u4E86\u4E00\u4E0B\uFF0C\u6C92\u6709\u7FFB"),await le(1e3)}if(!t.alive)return;C=1-C}if(!t.alive)return;x&&x.close();let B=S[0]>S[1];if(j(),r(""),await le(200),!!t.alive){if(t.card(`<div class="bw">${n.mini(B?et:Q)}</div><h2>${B?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86"}</h2><p>${ue(o(k).name)} <b>${S[0]}\uFF1A${S[1]}</b> ${ue(o(H).name)}</p>${x&&n.duel.tryout?"<small>\u6E2C\u8A66\u7248\u7684\u52DD\u5834\u4E0D\u6703\u8A18\u9032\u6392\u884C\u699C\u3002</small>":n.score("slam",B?1:0)}<button type="button" class="gv">${x?"\u518D\u7D04\u4E00\u5834":"\u518D\u4F86\u4E00\u5834"}</button><button type="button" class="nx2">${x?"\u627E\u5225\u4EBA\u5C0D\u6C7A":"\u63DB\u786C\u5E63\u6216\u5C0D\u624B"}</button>`,!0),B&&n.burst&&(n.burst(),Ct("win")),x){Dt(".gv",s).onclick=()=>b(H),Dt(".nx2",s).onclick=()=>b();return}Dt(".gv",s).onclick=()=>{s.hidden=!0,P()},Dt(".nx2",s).onclick=E}}n.join?(t.card("<h2>\u5C2A\u4ED4\u5E63</h2><p>\u6E96\u5099\u4E2D\u22EF\u22EF</p>"),_(n.join)):E()}function zx(n,t){let e=xn(n,t),{sc:i,cam:s,gold:r,anim:o,puff:a}=e,l=n.cv,c=ls(i,r,Is);e.fit=(D,R)=>{let B=R<.85,V=B?new X(0,.88,.47):new X(0,.8,.6),O=Math.tan(D.fov*Math.PI/360);V.normalize(),D.position.set(0,0,.1).addScaledVector(V,Math.max((Is+.35)/(O*R),(Is+.9)*1.12/O)+(B?.9:1.4)),D.lookAt(0,0,.1)};let f=[e.mk(),e.mk()],h=[{x:0,z:0},{x:0,z:0}],p=[Vn,Vn],d=new Nt(new Cs(Vn*.94,Vn*1.02,72),new nn({color:"#ffe9ae",transparent:!0,opacity:.95,depthWrite:!1,side:ze})),g=new Nt(new Xe(.07,24),d.material);for(let D of[d,g])D.rotation.x=-Math.PI/2,D.visible=!1,D.renderOrder=5,i.add(D);d.material.depthTest=!1;let y=!1;e.each=(D,R)=>{y&&(f[0].position.set(-1.35,1+Math.sin(R*1.3)*.09,-1.4),f[1].position.set(1.35,1+Math.sin(R*1.3+2)*.09,-1.4),f.forEach((B,V)=>B.rotation.set(.75,R*.5*(V?-1:1),0)))};let m=new X,u=new fn,b=(D,R,B=1)=>{let V=Er(R,p[D])*.17*B,O=Math.hypot(R.x,R.z)||1;return m.set(-R.z/O,0,R.x/O),[u.setFromAxisAngle(m,V),gf/2+Math.sin(V)*p[D]]},_=(D,R)=>{let[B,V]=b(D,R);f[D].quaternion.copy(B),f[D].position.set(R.x,V,R.z)},v=Array.from({length:9},()=>{let D=new Nt(new Xe(.055,16),d.material);return D.rotation.x=-Math.PI/2,D.visible=!1,D.renderOrder=5,i.add(D),D}),I=new Nt(new Cs(Vn*1.05,Vn*1.1,72),new nn({color:"#ffe9ae",transparent:!0,opacity:.8,depthWrite:!1,side:ze}));I.rotation.x=-Math.PI/2,I.visible=!1,i.add(I);let E=(D,R)=>{if(d.visible=g.visible=!!R,v.forEach(tt=>{tt.visible=!!R}),!R)return;let B=h[D],V=p[D],O=Lx(R.s);v.forEach((tt,Y)=>{let nt=V+.12+O*(Y+1)/10;tt.position.set(B.x+R.dx*nt,.03,B.z+R.dz*nt),tt.visible=Math.hypot(tt.position.x,tt.position.z)<Is});let K=L({x:B.x+R.dx*O,z:B.z+R.dz*O},V);d.position.set(K.x,.03,K.z),d.scale.setScalar(V),g.position.set(B.x-R.dx*V*1.02,gf+.03,B.z-R.dz*V*1.02),g.scale.setScalar(1.8+R.s*1.6)},L=(D,R)=>(Ls(D,R),D),P=new nn({color:"#ffcf6a",transparent:!0,opacity:.75,depthWrite:!1,depthTest:!1}),x=new Nt(new Cs(1.1,1.2,64),new nn({color:"#fff2cf",transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1})),S=new Nt(new Xe(1.1,64),P),C=[0,1].map(()=>new Nt(new Cs(.93,1,72),new nn({color:"#ffe9ae",transparent:!0,opacity:0,depthWrite:!1,side:ze})));for(let D of[x,S,...C])D.rotation.x=-Math.PI/2,D.visible=!1,D.renderOrder=6,i.add(D);let U=(D,R)=>{x.visible=S.visible=!!D,D&&(x.position.set(D.x,.05,D.z),S.position.set(D.x,.04,D.z),S.scale.setScalar(Math.max(.04,R)),P.color.set(R>=.88?"#ff7a4a":"#ffcf6a"))},k=(D,R)=>{let B=D/R%1;return B<.5?B*2:2-B*2},H=new xi,et=new On(Ix,0),Q=new St,ut=new X,st=null,j=D=>{let R=l.getBoundingClientRect();return Q.set((D.clientX-R.left)/R.width*2-1,-((D.clientY-R.top)/R.height*2-1)),H.setFromCamera(Q,s),H.ray.intersectPlane(et,ut)?{x:ut.x,z:ut.z}:null};return{async coins(D,R){await Promise.all([e.load(D),e.load(R),e.load("b")]),f[0].wear(D),f[1].wear(R),p[0]=He(D),p[1]=He(R),d.scale.setScalar(1)},idle(D){y=D,D&&(e.job=null,E(0,null),I.visible=!1)},reset(D){y=!1,e.job=null,U(null),D?(h[0]={...D[0]},h[1]={...D[1]}):(h[0]={x:(Math.random()-.5)*1.4,z:2},h[1]={x:(Math.random()-.5)*2,z:-1.4-Math.random()*.6}),_(0,h[0]),_(1,h[1])},turn(D,R){I.visible=!R,I.scale.setScalar(p[D]),I.position.set(h[D].x,.02,h[D].z)},aim(D,R,B,V,O){return new Promise(K=>{let tt=null,Y=null,nt=0,ht="",xt=null,yt=Math.random()*6,J=A=>{if(Y!==null||A.button)return;let G=j(A);if(!G)return;A.preventDefault();let Z=Math.hypot(G.x-h[0].x,G.z-h[0].z),$=Z<p[0]*1.15;if($&&B)return O("\u9019\u8F2A\u5F48\u904E\u4E86\uFF0C\u63DB\u62CD\u684C\u5B50");if($&&Z<p[0]*.35)return O("\u8981\u6309\u786C\u5E63\u7684\u908A\u908A");if(!(!$&&Math.hypot(G.x,G.z)>=Is)){Y=A.pointerId;try{l.setPointerCapture(Y)}catch{}tt=G,nt=0,xt=null,ht=$?"flick":"slap",V()}},at=A=>{if(A.pointerId!==Y)return;let G=j(A);G&&ht==="flick"&&(tt=G)},z=()=>{l.onpointerdown=l.onpointermove=l.onpointerup=l.onpointercancel=null,e.job=null,U(null),E(0,null),st=null};st=()=>{z(),K(null)};let M=A=>{if(A.pointerId!==Y)return;Y=null;let G=ht;if(ht="",A.type==="pointercancel"||nt<=.15||G==="flick"&&!xt){U(null),E(0,null),A.type!=="pointercancel"&&O("\u6309\u4E45\u4E00\u9EDE\uFF0C\u529B\u9053\u5920\u4E86\u518D\u653E\u958B");return}z(),K(G==="flick"?xt:{x:tt.x,z:tt.z,p:k(nt,R)})};l.onpointerdown=J,l.onpointermove=at,l.onpointerup=l.onpointercancel=M,e.job=(A,G)=>{if(I.material.opacity=.5+.35*Math.sin(G*5),!ht)return;nt+=A;let Z=k(nt,R);if(ht==="slap")return U(tt,Z);let $=h[0].x-tt.x,W=h[0].z-tt.z;if(Math.hypot($,W)>p[0]*.3||!xt){let T=Math.atan2($,W)+Math.sin(G*2.7+yt)*D*.07;xt={dx:Math.sin(T),dz:Math.cos(T)}}xt.s=Z,E(0,xt)}})},async auto(D,R,B){let V=h[1],O=h[0],K=Math.hypot(V.x-O.x,V.z-O.z),tt=null;if(!B){let J=K<p[0]+p[1]+.35;if(Math.random()<R&&Er(O,p[0])<1){let at=Math.atan2(O.x-V.x,O.z-V.z)+as()*D*.09;tt={dx:Math.sin(at),dz:Math.cos(at),s:.75+Math.random()*.25}}else if(J&&Math.random()<.6){let at=0;for(let z=0;z<12;z++){let M=z*Math.PI/6,A={dx:Math.sin(M),dz:Math.cos(M),s:.35+Math.random()*.4},G=hh(1,A,O,V,p[0],p[1]).p,Z=Math.hypot(G[0].x-G[1].x,G[0].z-G[1].z)-Er(G[1],p[1])*1.5;Z>at&&(at=Z,tt=A)}}}if(tt)return await o(900,J=>E(1,{...tt,s:Math.max(.05,tt.s*Math.min(1,J*1.15))})),E(1,null),tt;let Y=p[0]+.12+Math.abs(as())*D*.25,nt=Math.atan2(O.x-V.x,O.z-V.z)+as()*.5,ht=null,xt=9;for(let J=0;J<12;J++){let at=nt+(J%2?1:-1)*Math.ceil(J/2)*Math.PI/6,z={x:O.x+Math.sin(at)*Y,z:O.z+Math.cos(at)*Y};if(Math.hypot(z.x,z.z)>Is-.1)continue;let M=Math.max(0,1-Math.max(0,Math.hypot(z.x-V.x,z.z-V.z)-p[1])/3)+J*.03;M<xt&&(xt=M,ht=z)}ht||(ht={x:O.x*.5,z:O.z*.5});let yt=Math.max(.35,1-Math.abs(as())*D*.11);return await o(1300,J=>U(ht,J<.6?k(J/.6,1)*.9:(J-.6)/.4*yt)),U(null),{...ht,p:yt}},calc(D){if(D.p===void 0)return{p:hh(0,D,h[0],h[1],p[0],p[1]).p,f:null};let R=xf(D,h[0],h[1],p[0],p[1]);return{p:R.c.map(B=>({x:B.x,z:B.z})),f:R.c.map(B=>B.flip)}},async tell(D){D.p===void 0?(await o(700,R=>E(1,{...D,s:Math.max(.05,D.s*Math.min(1,R*1.15))})),E(1,null)):(await o(800,R=>U(D,R*D.p)),U(null))},async slide(D,R,B){E(D,null),I.visible=!1;let V=Er(h[1-D],p[1-D]),O=hh(D,R,h[0],h[1],p[0],p[1]),K=O.f.length-1,tt=O.hits.slice();return Ct("clink",.3+R.s*.3),we(10),await o(Math.max(K/60,.2)*1e3,(Y,nt)=>{let ht=Math.min(K,nt*60),xt=Math.floor(ht),yt=ht-xt,J=O.f[xt],at=O.f[Math.min(K,xt+1)];for(let z=0;z<2;z++)_(z,{x:J[z*2]+(at[z*2]-J[z*2])*yt,z:J[z*2+1]+(at[z*2+1]-J[z*2+1])*yt});for(;tt.length&&tt[0][0]<=nt;){let z=tt.shift()[1];Ct("clink",Math.min(.8,.15+z*.08)),z>3&&(e.shake(.05+z*.012),we(20))}}),B&&(O.p=B.p),h[0]=O.p[0],h[1]=O.p[1],_(0,h[0]),_(1,h[1]),{knock:O.knock,up:V<1&&Er(h[1-D],p[1-D])>=1}},async slam(D,R){I.visible=!1,E(0,null);let B=xf(D,h[0],h[1],p[0],p[1]);R&&B.c.forEach((nt,ht)=>{nt.x=R.p[ht].x,nt.z=R.p[ht].z,nt.flip=R.f[ht]});let V=B.f.length-1,O=[{...h[0]},{...h[1]}];e.shake(.12+D.p*.34),a(D.x,D.z,0,1),Ct("slam",.6+D.p*.5),Ct("thud",.4+D.p*.5),we(D.p>.8?[50,20,30]:30),C.forEach(nt=>{nt.visible=!0,nt.position.set(D.x,.03,D.z)});let K=.3+Math.max(B.c[0].F,B.c[1].F)*.5,tt=Math.max(V/60,K+.25),Y=[0,0];return await o(tt*1e3,(nt,ht)=>{let xt=Math.min(V,ht*60),yt=Math.floor(xt),J=xt-yt,at=B.f[yt],z=B.f[Math.min(V,yt+1)];c.position.y=-.16*D.p*Math.exp(-9*ht)*Math.cos(ht*34),C.forEach((M,A)=>{let G=Math.max(0,Math.min(1,(ht-A*.09)/.45));M.scale.setScalar(.2+G*3.2),M.material.opacity=(1-G)*.8*D.p}),B.c.forEach((M,A)=>{let G=A*2,Z=.3+M.F*.5,$=Math.min(1,ht/Z),W=M.F*2.1*4*$*(1-$),T=ht>Z?Math.exp(-9*(ht-Z)):0,w=M.flip?Math.PI*$+($<1?0:.12*T*Math.sin((ht-Z)*40)):Math.sin($*Math.PI*2)*M.F*.55*(1-$)+.08*M.F*T*Math.sin((ht-Z)*42),F=at[G]+(z[G]-at[G])*J,q=at[G+1]+(z[G+1]-at[G+1])*J,[it,lt]=b(A,{x:F,z:q});f[A].position.set(F,lt+W+Math.abs(Math.sin(w))*(ht>Z?.5:0),q),f[A].quaternion.copy(it),m.set(M.nz,0,-M.nx),f[A].quaternion.multiply(u.setFromAxisAngle(m,w)),$===1&&!Y[A]&&M.F>.12&&(Y[A]=1,Ct("clink",.3+M.F*.5))})}),c.position.y=0,C.forEach(nt=>{nt.visible=!1}),B.c.forEach((nt,ht)=>{h[ht]={x:nt.x,z:nt.z},_(ht,h[ht]),nt.flip&&(m.set(nt.nz,0,-nt.nx),f[ht].quaternion.multiply(u.setFromAxisAngle(m,Math.PI)))}),B},async right(D){I.visible=!1;let R=f.map(V=>V.quaternion.clone()),B=h.map((V,O)=>{let[K,tt]=b(O,V);return[K.clone(),tt]});await o(480,V=>{let O=V*V*(3-2*V);f.forEach((K,tt)=>{D[tt]&&(K.position.set(h[tt].x,B[tt][1]+Math.sin(V*Math.PI)*1.1,h[tt].z),K.quaternion.slerpQuaternions(R[tt],B[tt][0],O))})}),_(0,h[0]),_(1,h[1]),Ct("clink",.3)},cancel(){st&&st()},at:(D,R)=>{let B=new X(D,.03,R).project(s),V=l.getBoundingClientRect();return[V.left+(B.x+1)/2*V.width,V.top+(1-B.y)/2*V.height]},P:h,get up(){return f.map(D=>D.position.y>-1&&new X(0,1,0).applyQuaternion(D.quaternion).y)}}}var fo=1,vi=.26,Mf="mg-stack-best";function uh(n){let t=0,e=0,i=0,s=-1,r=0;for(let o=n.length-1;o>0;o--){t+=n[o].x,e+=n[o].z,i++;let a=Math.hypot(t/i-n[o-1].x,e/i-n[o-1].z)/fo;r=Math.max(r,a/(n[o-1].r||1)),a>.98*(n[o-1].r||1)&&(s=o)}return{at:s,risk:r}}function bf(n){let t=an("\u786C\u5E63\u758A\u758A\u6A02");if(!t)return;let{hud:e,say:i}=t,s=null,r=[],o=[],a=0,l=0,c=0,f=0,h=null,p=null,d=null,g=1,y=new X,m=new X,u=new fn,b=()=>r.length*vi,_=()=>+Ge(Mf)||0,v=()=>{e.innerHTML=`<div class="cnt"><b>${r.length}</b><small>\u6700\u9AD8 ${Math.max(_(),r.length)}</small></div>`,e.append(on())},I=()=>{s=xn(t,n,{R:fo,T:vi,floor:-.52,cone:.42}),ls(s.sc,s.gold,2.5),s.fit=(P,x)=>{g=x<1?3.05/(Math.tan(P.fov*Math.PI/360)*x):9.6},s.each=P=>{let x=b(),S=d?x*.46:Math.max(.5,x-.9),C=d?Math.max(g,x*1.9+4):g;a+=(S-a)*(1-Math.exp(-4*P)),l+=(C-l)*(1-Math.exp(-3*P)),s.cam.position.set(0,a+l*.42,l*.92),s.cam.lookAt(0,a,0),s.spot.position.y=19+x,s.spot.target.position.y=x,f+=P,c*=Math.exp(-2.4*P),r.forEach((U,k)=>{if(U.g.off)return;let H=r.length>1?k/(r.length-1):0;U.g.position.set(U.x+Math.sin(f*7)*c*H*H,vi/2+k*vi,U.z)});for(let U of o){if(U.t-=P,U.t>0||U.done)continue;let k=U.g.position;U.v.y-=17*P,k.addScaledVector(U.v,P),m.set(0,1,0).applyQuaternion(U.g.quaternion);let H=Math.sqrt(Math.max(0,1-m.y*m.y));U.lay===void 0?U.g.rotateOnWorldAxis(U.ax,U.w*P):(u.setFromUnitVectors(m,y.set(0,m.y<0?-1:1,0)),u.multiply(U.g.quaternion),U.g.quaternion.slerp(u,1-Math.exp(-7*P)));let et=st=>o.filter(j=>j!==U&&j.lay===st&&Math.hypot(j.g.position.x-k.x,j.g.position.z-k.z)<1.25*fo).length+(r.some((j,D)=>D===st&&Math.hypot(j.x-k.x,j.z-k.z)<1.5*fo)?1:0),Q=U.lay;if(Q===void 0)for(Q=0;Q<30&&et(Q);)Q++;let ut=(Math.hypot(k.x,k.z)<2.6?0:-.52)+vi/2+Q*vi+H*fo*.8;k.y<ut&&(k.y=ut,U.lay===void 0&&(U.lay=Q,Ct("clink",.35)),U.v.y<-2?(U.v.y*=-.28,U.v.x*=.55,U.v.z*=.55):(U.v.multiplyScalar(.7),H<.02&&U.v.length()<.3&&(U.done=!0)))}p&&p(P)}},E=(P,x,S,C,U)=>{P.off=!0;let k=Math.atan2(S,x)+(Math.random()-.5)*1.5,H=1;x=Math.cos(k),S=Math.sin(k),o.push({g:P,t:C,v:new X(x/H*U,.6,S/H*U),ax:new X(S/H,0,-x/H),w:U*1.5})};async function L(P){for(let Q of r)s.sc.remove(Q.g);for(let Q of o)s.sc.remove(Q.g);h&&s.sc.remove(h),r=[],o=[],d=null,h=null,c=0,i("");let x=[P,...je(n.hosts.map(Q=>Q.no).filter(Q=>Q!==P))];if(ln(n,P)==="jett"){if(await s.load("jett"),!t.alive)return;x=x.flatMap((Q,ut)=>ut%5?[Q]:["jett",Q])}let S=Q=>Q==="jett"?"\u5168\u54E1\u5230\u9F4A":n.hosts.find(ut=>ut.no===Q).name,C=_(),U=s.mk(x[0]);U.position.y=vi/2,r.push({g:U,x:0,z:0,no:x[0],r:He(x[0])}),v(),i("\u9EDE\u4E00\u4E0B\u756B\u9762\uFF0C\u628A\u786C\u5E63\u653E\u4E0B","tip","\u758A\u5F97\u8D8A\u6B63\uFF0C\u8D8A\u4E0D\u5BB9\u6613\u5012");let k=0;for(let Q=1;Q<x.length;Q++){for(let M of x.slice(Q,Q+4))s.load(M).catch(()=>{});if(await s.load(x[Q]).catch(()=>{}),!t.alive)return;let ut=h=s.mk(x[Q]),st=r[r.length-1],j=Q%2?1:-1,D=.86,R=.5*j,B=Math.min(4.7,2.05+Q*.095),V=b()+vi/2+.75,O=-Math.PI/2*j,K=0,tt=await new Promise(M=>{let A=G=>{if(G.type==="keydown"){if(G.key!==" "&&G.key!=="Enter"||G.repeat||G.target.closest("button"))return;G.preventDefault()}else if(G.button)return;t.cv.onpointerdown=null,t.D.onkeydown=null,p=null,M(K)};t.gone.push(()=>M(null)),t.cv.onpointerdown=A,t.D.onkeydown=A,p=G=>{O+=B*G,K=Math.sin(O)*2.35,ut.position.set(st.x+K*D,V,st.z+K*R)},p(0)});if(tt===null||!t.alive)return;let Y=Math.abs(tt)<.085,nt=Y?st.x:st.x+tt*D,ht=Y?st.z:st.z+tt*R,xt=Y?0:Math.abs(tt),yt=b()+vi/2;if(xt>=st.r+He(x[Q])){E(ut,nt-st.x,ht-st.z,0,.6),h=null,o[o.length-1].v.y=0,o[o.length-1].g=ut,d="\u6389\u4E0B\u53BB\u4E86";break}let J=ut.position.y,at=0;if(await new Promise(M=>{t.gone.push(M),p=A=>{at=Math.min(1,at+A/.13),ut.position.set(nt,J+(yt-J)*at*at,ht),at===1&&(p=null,M())}}),!t.alive)return;r.push({g:ut,x:nt,z:ht,no:x[Q],r:He(x[Q])}),h=null;let z=uh(r);if(Ct("clink",.75),s.puff(nt,ht,yt-vi/2,Y?1:.5),we(Y?[12,30,12]:14),k=Y?k+1:0,Y&&Ct("up",1,k*2),z.at>0){let M=r.length,A=r.slice(z.at-1).slice(1),G=A.reduce((T,w)=>[T[0]+w.x/A.length,T[1]+w.z/A.length],[0,0]),Z=r[z.at-1];if(i("\u8981\u5012\u4E86\u22EF\u22EF"),await le(be?100:380),!t.alive)return;let $=G[0]-Z.x,W=G[1]-Z.z;r.length=z.at,d=M-1,A.forEach((T,w)=>{E(T.g,$,W,(A.length-1-w)*.03,1.6+Math.random()*1.4+w*.4)}),Ct("slam"),s.shake(.25);break}c=be?0:Math.max(0,z.risk-.35)*.5,v(),i(ue(S(x[Q])),Y?"good mid":"tip",Y?k>1?`\u6B63\u4E2D\u9593 \u9023\u7E8C ${k} \u6B21`:"\u6B63\u4E2D\u9593":z.risk>.8?"\u6416\u6416\u6B32\u589C\uFF0C\u4E0B\u4E00\u679A\u8981\u5F80\u56DE\u653E":"")}let H=typeof d=="number"?d:r.length,et=H>=x.length&&d===null;d===null&&(d=H),et?(Ct("win"),n.burst()):(typeof d=="string"&&i(d),await le(1500)),t.alive&&(H>C&&Ge(Mf,H),i(""),et&&await le(2200),t.alive&&(t.card(`<div class="bw">${n.mini(x[Math.max(0,H-1)])}</div><h2>${et?"\u5168\u90E8\u758A\u5B8C\u4E86\uFF01":`\u758A\u4E86 ${H} \u679A`}</h2><p>${H>C&&C?`\u6253\u7834\u81EA\u5DF1\u7684\u7D00\u9304\uFF0C\u4E4B\u524D\u662F ${C} \u679A`:H>C?"\u7B2C\u4E00\u7B46\u7D00\u9304":`\u81EA\u5DF1\u7684\u6700\u9AD8\u7D00\u9304\u662F ${C} \u679A`}</p>${n.score("stack",H)}<button type="button" class="gv">\u518D\u758A\u4E00\u6B21</button>`,!0),H>C&&!et&&H>4&&(Ct("win",.7),n.burst()),Dt(".gv",t.set).onclick=()=>{t.card(""),L(P)}))}wn(t,n,{title:"\u786C\u5E63\u758A\u758A\u6A02",perk:"\u6BCF\u758A 5 \u679A\u51FA\u73FE\u4E00\u6B21\uFF0C\u5E95\u76E4\u66F4\u7A69",text:"\u786C\u5E63\u6703\u5DE6\u53F3\u64FA\u52D5\uFF0C\u9EDE\u4E00\u4E0B\u5C31\u653E\u4E0B\u3002\u91CD\u5FC3\u6B6A\u6389\u6574\u758A\u6703\u5012\uFF0C\u770B\u80FD\u4E0D\u80FD\u628A\u5168\u90E8\u4E3B\u6301\u4EBA\u90FD\u758A\u4E0A\u53BB\u3002",async go(P){return s||I(),await Promise.all([s.load(P),s.load("b")]),()=>L(P)}})}var cs=[["1","\u8FCE\u8CD3\u5091\u7279","\u6B61\u8FCE\u5149\u81E8\uFF0C\u8ACB\u6309\u9234"],["2","\u5C0E\u89BD\u5091\u7279","\u5730\u5716\u62FF\u597D\uFF0C\u5225\u8D70\u6563\u4E86"],["3","\u665A\u5B89\u5091\u7279","\u62B1\u8457\u6708\u4EAE\u624D\u7761\u5F97\u8457"],["4","\u6176\u795D\u5091\u7279","\u4ECA\u5929\u4E5F\u6709\u597D\u6D88\u606F"],["5","\u4E3B\u6301\u5091\u7279","\u5404\u4F4D\u73A9\u5BB6\uFF0C\u8ACB\u5C31\u5EA7"],["6","\u552E\u7968\u5091\u7279","\u5165\u5834\u8ACB\u5148\u6495\u7968"],["7","\u9A0E\u58EB\u5091\u7279","\u96B1\u85CF\u7248\uFF0C\u5F88\u96E3\u9047\u5230"]],po=n=>(cs.find(t=>t[0]===n)||[])[1],Nx={1:{u:[.14,0,-.18,.1,0,-.07],h:[.06,-.1,-.14],f:[[-.16,.32,-.08],[.48,.32,.02,0,.5]]},2:{u:[0,.1,0,.05,0,.1],h:[-.05,.1,.05],f:[[-.26,.32,.02],[.46,.62,.42,-.6,.2]]},3:{u:[.06,.3,.1,-.12,0,.42],h:[.12,.1,.24],f:[[-.12,.98,.72,-1.15,-.1],[.42,.84,.72,-1.15,.2]]},4:{u:[0,.36,0,.02,0,0],h:[-.02,0,.1],f:[[-.62,.56,.1,-.3,-.75],[.62,.56,.1,-.3,.75]]},5:{u:[.1,0,0,0,0,-.24],h:[0,-.15,.14],f:[[-.16,.32,-.02],[.4,.34,.36,0,.5]]},6:{u:[0,.12,-.14,.26,0,0],h:[-.2,0,.16],f:[[-.31,.32,-.1],[.31,.32,-.1]]},7:{u:[0,-.24,-.12,.2,0,0],h:[.16,0,0],f:[[-.42,.3,-.42,.9,0],[.38,.34,.4]]},w:{u:[0,0,0,0,0,0],h:[0,0,0],f:[[-.3,.2,.04],[.3,.2,.04]]}},wf=(n,t,e,i,s)=>{let r=new Qt;r.position.set(e,i,s);for(let o of n.children.slice(t))o.position.sub(r.position),r.add(o);return n.add(r),r},Sf=null,Fx=()=>Sf=Sf||(()=>{let n=(t,e={})=>new Ve({color:t,roughness:.42,metalness:0,clearcoat:.55,clearcoatRoughness:.25,envMapIntensity:.8,...e});return{fur:n("#f1dfb9"),pale:n("#fff6e2"),tan:n("#d9ab62"),dark:n("#10352a"),ink:n("#0b1f19",{roughness:.2}),white:n("#ffffff"),gold:n("#e9bd5c",{metalness:.72,roughness:.3,clearcoat:.3,envMapIntensity:1.1,emissive:"#6b4710",emissiveIntensity:.55}),steel:n("#c9d2cf",{metalness:1,roughness:.28,clearcoat:0,envMapIntensity:1.1}),red:n("#a8432f"),green:n("#2f7a60")}})();function ri(n,t=!0){let e=Fx(),i=new Qt,s=new Qt,r=Nx[n],o=i,a=(u,b,_)=>new X(u,b,_),l=(u,b,_=0,v=0,I=0,E=1,L=1,P=1,x=o)=>{let S=new Nt(u,b);return S.position.set(_,v,I),S.scale.set(E,L,P),S.castShadow=u!==f,S.receiveShadow=u!==f,x.add(S),S},c=new Ke(1,28,20),f=new Ke(1,14,10),h=(u,b,_,v,I,E=I,L=I,P=o)=>l(I>.12?c:f,u,b,_,v,I,E,L,P),p=n==="7";t&&(l(new $t(.84,.88,.14,48),e.gold,0,.07),l(new $t(.78,.78,.02,48),e.dark,0,.15));let d=[];r.f.forEach(([u,b,_,v=0,I=0],E)=>{let L=i.children.length,P=new Qt,x=p?e.steel:e.fur;P.position.set(u,b,_),P.rotation.set(v,I,0),i.add(P),h(x,0,0,0,.27,.2,.36,P);for(let k of[-1.5,-.5,.5,1.5])h(x,k*.095,-.05,.32,.075,.075,.075,P);let S=a(r.u[0]+(E?.25:-.25),r.u[1]+.62,r.u[2]),C=a(u,b,_-.08*Math.cos(v)),U=C.clone().sub(S);if(U.length()>.36){let k=l(new eo(.2,U.length(),8,18),x);k.position.copy(S).addScaledVector(U,.5),k.quaternion.setFromUnitVectors(a(0,1,0),U.normalize())}n==="w"&&d.push(wf(i,L,E?.28:-.28,.66,0))}),s.position.set(r.u[0],r.u[1]+.5,r.u[2]),s.rotation.set(...r.u.slice(3)),i.add(s);let g=new Qt;if(g.position.y=-.5,s.add(g),o=g,h(p?e.steel:e.dark,0,.93,0,.64,.68,.54),!p){let u=new In;u.moveTo(-.24,.2),u.lineTo(.24,.2),u.lineTo(0,-.22),u.closePath();let b=l(new Ln(u,{depth:.03,bevelEnabled:!1}),e.pale,0,1.22,.42);b.rotation.x=-.42;for(let _ of[.96,.76])h(e.gold,0,_,.545,.045);for(let _ of[-1,1]){let v=l(new ns(.13,.24,20),e.gold,_*.15,1.36,.5,1,1,.6);v.rotation.z=_*Math.PI/2}h(e.gold,0,1.36,.53,.075)}let y=new Qt;y.position.y=1.98,y.rotation.set(...r.h),o.add(y),h(e.fur,0,0,0,.76,.68,.67,y),h(e.pale,0,-.19,.55,.31,.23,.21,y),h(e.ink,0,-.09,.75,.105,.075,.06,y);{let u=new Me(.075,.016,8,18,Math.PI);for(let b of[-1,1]){let _=l(u,e.ink,b*.075,-.2,.755,1,1,1,y);_.rotation.z=Math.PI}}for(let u of[-1,1])n==="3"?l(new Me(.085,.018,8,18,Math.PI),e.ink,u*.27,.08,.65,1,1,1,y).rotation.set(.1,u*.35,Math.PI):(h(e.ink,u*.27,.07,.615,.08,.1,.05,y),h(e.white,u*.27-.02,.11,.66,.026,.026,.02,y)),h(e.fur,u*.62,.42,-.04,.22,.22,.15,y),h(e.tan,u*.62,.42,.07,.13,.13,.07,y);{let u=l(new Me(.18,.028,12,36),e.gold,.27,.07,.655,1,1,1,y);u.rotation.y=.22,y.updateMatrix();let b=a(.2,1.38,.55).applyMatrix4(y.matrix.clone().invert()),_=(v,I,E=1.045)=>a(v*E,I*E,.67*E*Math.sqrt(Math.max(0,1-(v/.76)**2-(I/.68)**2)));l(new is(new zi([a(.44,.02,.62),_(.535,-.08,1.06),_(.575,-.24,1.06),_(.52,-.4,1.07),_(.4,-.52,1.1),b]),60,.0135,8),e.gold,0,0,0,1,1,1,y)}if(p){l(new Ke(.79,36,18,0,Math.PI*2,0,Math.PI*.46),e.steel,0,.09,-.03,1,1,.95,y);let u=l(new Me(.765,.05,12,48),e.gold,0,.2,-.03,1,.95,1,y);u.rotation.x=Math.PI/2;for(let b=0;b<9;b++){let _=.52+b*.115;h(e.gold,0,.09+Math.sin(_)*.8,-.03+Math.cos(_)*.76,.05,.05,.05,y)}for(let b=0;b<6;b++)h(e.red,0,.93+Math.sin(b*.55)*.18,.1-b*.13,.13-.008*b,.15,.13,y)}else{let u=new Qt;u.position.set(0,.5,-.02),u.rotation.z=-.06,y.add(u),l(new Ke(.52,36,18,0,Math.PI*2,0,Math.PI/2),e.dark,0,.05,0,1,.92,1,u),l(new $t(.74,.76,.055,48),e.dark,0,.05,0,1,1,.95,u);let b=l(new Me(.755,.026,10,48),e.gold,0,.05,0,1,.95,1,u);b.rotation.x=Math.PI/2;let _=l(new Me(.525,.035,10,48),e.gold,0,.12,0,1,1,1,u);_.rotation.x=Math.PI/2;let v=new Qt;v.position.set(0,.3,.485),v.rotation.x=-.33,u.add(v);let I=l(new Me(.075,.014,8,18,Math.PI),e.gold,0,.03,0,1,1,1,v);for(let[E,L,P,x]of[[-.075,-.03,.026,.13],[.075,-.03,.026,.13],[0,0,.022,.2],[0,-.09,.17,.026],[0,.02,.15,.02]])l(new te(P,x,.024),e.gold,E,L,0,1,1,1,v)}let m=(u,b,_,v)=>{let I=a(u*.52,1.2,.06),E=a(b,_,v),L=E.clone().sub(I),P=l(new eo(.14,L.length(),8,18),p?e.steel:e.fur);P.position.copy(I).addScaledVector(L,.5),P.quaternion.setFromUnitVectors(a(0,1,0),L.clone().normalize()),h(e.pale,b-L.x*.16,_-L.y*.16,v-L.z*.16,.165),h(e.fur,b,_,v,.18);let x=L.clone().normalize(),S=a(1,0,0).addScaledVector(x,-x.x).normalize();S.lengthSq()<.5&&S.set(0,1,0);for(let C of[-1.5,-.5,.5,1.5]){let U=E.clone().addScaledVector(x,.13).addScaledVector(S,C*.085);h(e.fur,U.x,U.y,U.z,.068)}};if(n==="w"){let u=[-1,1].map(b=>{let _=g.children.length;return m(b,b*.76,.76,.26),wf(g,_,b*.52,1.2,.06)});i.parts={legs:d,arms:u,up:s,head:y}}if(n==="1"){m(-1,-.66,1.44,.6),m(1,1.02,1.5,.28),o=i;let u=-.4,b=.46;l(new $t(.3,.34,.42,36),e.dark,u,.36,b);for(let I of[.17,.57]){let E=l(new Me(I<.3?.34:.3,.025,10,40),e.gold,u,I,b);E.rotation.x=Math.PI/2}l(new $t(.27,.29,.05,36),e.ink,u,.6,b);let _=[[.25,0],[.25,.05],[.235,.11],[.2,.18],[.14,.235],[.06,.262],[0,.265]].map(I=>new St(...I));l(new Cn(_,40),e.gold,u,.64,b);let v=l(new Me(.25,.02,10,40),e.gold,u,.655,b);v.rotation.x=Math.PI/2,l(new $t(.022,.022,.12,12),e.ink,u,.94,b),h(e.gold,u,1,b,.06,.04);for(let I of[-1,1])for(let E of[0,1]){let L=l(new Me(.4+E*.12,.017,8,16,.6),e.gold,u,.8,b);L.rotation.z=I<0?Math.PI-.3:-.3}}if(n==="2"){m(-1,-.66,1.08,.6),m(1,.92,1.98,.2);{let I=new Qt;I.position.set(.95,2,.26),I.rotation.z=-.12,o.add(I),l(new $t(.026,.026,1.5,14),e.gold,0,.35,0,1,1,1,I),h(e.gold,0,1.13,0,.06,.06,.06,I);let E=new In;E.moveTo(0,.24),E.lineTo(.62,0),E.lineTo(0,-.24),E.closePath();let L=l(new Ln(E,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),e.green,.02,.83,-.015,1,1,1,I);L.rotation.y=-.2}let u=new Qt;u.position.set(-.72,.32,.18),u.rotation.set(0,-.12,.1),u.scale.setScalar(.82),o.add(u);let b=document.createElement("canvas");b.width=384,b.height=220;let _=b.getContext("2d");_.fillStyle="#fbf0d2",_.fillRect(0,0,384,220),_.strokeStyle="#2f7a60",_.lineWidth=7,_.setLineDash([15,12]),_.beginPath(),_.moveTo(45,165),_.bezierCurveTo(130,60,210,220,330,70),_.stroke(),_.setLineDash([]),_.fillStyle="#10352a",_.beginPath(),_.arc(45,165,13,0,7),_.fill(),_.fillStyle="#a8432f",_.beginPath(),_.arc(330,55,19,0,7),_.fill(),_.beginPath(),_.moveTo(313,64),_.lineTo(347,64),_.lineTo(330,98),_.fill();let v=new tn(b);v.colorSpace=ge,v.anisotropy=4;for(let I=0;I<3;I++){let E=new Je(.4,.62),L=E.attributes.uv;for(let x=0;x<4;x++)L.setX(x,(L.getX(x)+I)/3);let P=l(E,new Ve({map:v,roughness:.7,side:ze}),(I-1)*.38,.93,.88,1,1,1,u);P.rotation.y=(I%2?-1:1)*.32*1,P.rotation.x=-.18}}if(n==="3"){m(-1,-.3,.98,.66),m(1,.3,.92,.66),o=i;let u=new In,b=1.18,_=[.36,.4],v=.93,I=Math.hypot(..._),E=Math.atan2(_[1],_[0]),L=(b*b-v*v+I*I)/(2*I),P=Math.sqrt(b*b-L*L),x=Math.atan2(P,L),S=Math.atan2(P,L-I);u.absarc(0,0,b,E+x,E-x+Math.PI*2,!1),u.absarc(_[0],_[1],v,E-S,E+S,!0);let C=l(new Ln(u,{depth:.34,bevelEnabled:!0,bevelSize:.07,bevelThickness:.08,bevelSegments:5,curveSegments:40}),e.gold,-.12,1.36,-.2),U=new In;for(let H=0;H<10;H++){let et=H%2?.075:.17,Q=H*Math.PI/5+Math.PI/2;U[H?"lineTo":"moveTo"](Math.cos(Q)*et,Math.sin(Q)*et)}let k=new Ln(U,{depth:.04,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2});l(k,e.gold,-.55,2.72,0),l(new $t(.009,.009,.42,8),e.gold,-.55,2.42,.02)}if(n==="4"){m(-1,-1.02,1.86,.2),m(1,.98,1.8,.28);let u=new Qt;u.position.set(1.08,1.98,.32),u.rotation.z=-.5,u.rotation.x=.25,o.add(u),l(new $t(.23,.06,.62,28),e.pale,0,.12,0,1,1,1,u);for(let[_,v]of[[-.05,.128],[.13,.175],[.31,.218]]){let I=l(new Me(v,.026,8,30),e.green,0,_,0,1,1,1,u);I.rotation.x=Math.PI/2}let b=[e.gold,e.red,e.green,e.pale];for(let _=0;_<13;_++){let v=_*2.4,I=.08+_%4*.09,E=l(_%3?new te(.075,.075,.02):f,b[_%4],Math.cos(v)*I,.56+_%5*.12,Math.sin(v)*I,..._%3?[1,1,1]:[.04,.04,.04],u);_%3&&E.rotation.set(v,v*1.7,v*.6)}o=i,l(new $t(.05,.05,.62,16),e.gold,0,.42,-.12);for(let _=0;_<14;_++){let v=_*2.4,I=.2+_%5*.12,E=l(new te(.1,.02,.08),b[_%4],Math.cos(v)*I,.175,Math.sin(v)*I);E.rotation.y=v}}if(n==="5"){m(-1,-.76,1.2,.5),m(1,1.04,1.62,.3),o=i;let u=new Qt;u.position.set(-.5,.16,.5),u.rotation.z=.13,i.add(u),l(new $t(.26,.29,.06,32),e.ink,0,.03,0,1,1,1,u),l(new $t(.03,.03,1.5,16),e.gold,0,.78,0,1,1,1,u);let b=new Qt;b.position.set(0,1.56,.02),b.rotation.set(.35,0,-.35),u.add(b),l(new $t(.08,.055,.3,20),e.ink,0,-.02,0,1,1,1,b),h(e.gold,0,.2,0,.155,.165,.155,b);let _=l(new Me(.14,.025,8,28),e.dark,0,.15,0,1,1,1,b);_.rotation.x=Math.PI/2}if(n==="6"){m(-1,-.52,1.1,.56),m(1,.62,1.34,.72),o=i;{l(new te(1.36,.74,.36),e.dark,0,.52,.42),l(new te(1.52,.075,.5),e.gold,0,.92,.42),l(new te(1.42,.07,.42),e.gold,0,.185,.42);for(let P of[-.43,0,.43])for(let[x,S,C,U]of[[.38,.018,0,.22],[.38,.018,0,-.22],[.018,.46,-.19,0],[.018,.46,.19,0]])l(new te(x,S,.012),e.gold,P+C,.54+U,.605);let E=l(new $t(.15,.15,.16,30),e.gold,-.12,1.1,.46);E.rotation.x=Math.PI/2;let L=l(new $t(.05,.05,.18,20),e.ink,-.12,1.1,.46);L.rotation.x=Math.PI/2}let u=new In,b=.44,_=.24;u.moveTo(-b,-_),u.lineTo(b,-_),u.lineTo(b,-.08),u.absarc(b,0,.08,-Math.PI/2,Math.PI/2,!0),u.lineTo(b,_),u.lineTo(-b,_),u.lineTo(-b,.08),u.absarc(-b,0,.08,Math.PI/2,-Math.PI/2,!0),u.closePath();let v=l(new Ln(u,{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),e.gold,.74,1.7,.82);v.rotation.set(-.1,-.15,.42);for(let E=-2;E<3;E++)h(e.dark,.12,E*.085,.055,.02,.02,.012,v);let I=l(new te(.3,.028,.01),e.dark,-.16,.06,.055,1,1,1,v);l(new te(.22,.028,.01),e.dark,-.2,-.05,.055,1,1,1,v)}if(p){m(-1,-.13,1.12,.74),m(1,.13,1.12,.74);for(let v of[-1,1])h(e.steel,v*.56,1.24,.04,.25,.2,.25);o=i;let u=new Qt;u.position.set(0,.88,.9),i.add(u),l(new te(.15,.7,.05),e.steel,0,-.36,0,1,1,1,u),l(new te(.5,.08,.11),e.gold,0,.02,0,1,1,1,u),l(new $t(.045,.045,.22,16),e.dark,0,.14,0,1,1,1,u),h(e.gold,0,.28,0,.08,.08,.08,u),h(e.steel,.38,.6,.42,.2,.2,.2);let b=new In;b.moveTo(-.3,.36),b.quadraticCurveTo(0,.44,.3,.36),b.quadraticCurveTo(.32,-.16,0,-.42),b.quadraticCurveTo(-.32,-.16,-.3,.36);let _=new Qt;_.position.set(-.74,.62,.38),_.rotation.set(-.12,-.35,.1),_.scale.setScalar(1.05),i.add(_),l(new Ln(b,{depth:.05,bevelEnabled:!0,bevelSize:.035,bevelThickness:.03,bevelSegments:3}),e.gold,0,0,0,1,1,1,_),l(new Ln(b,{depth:.03,bevelEnabled:!1}),e.dark,0,.005,.07,.9,.9,1,_),l(new te(.045,.56,.02),e.gold,0,0,.11,1,1,1,_),l(new te(.4,.045,.02),e.gold,0,.12,.11,1,1,1,_)}return i}function Tf(n,t){let e=cs.find(h=>h[0]===t),i=e&&an(e[1]);if(!i)return;i.card(""),i.hud.innerHTML=`<div class="cnt nm"><b>${e[1]}</b><small>${e[2]}${n.toys[t]>1?`\uFF0C\u6536\u96C6\u5230 ${n.toys[t]} \u96BB`:""}</small></div>`;let s=xn(i,n,{cone:.42});ls(s.sc,s.gold,2.2);let r=ri(t);r.scale.setScalar(1.05),s.sc.add(r),s.fit=(h,p)=>{let d=Math.tan(h.fov*Math.PI/360);h.position.set(0,3.1,Math.max(2.9/(d*p),2.35/d)),h.lookAt(0,1.35,0)};let o=be?0:.5,a=-.35,l=null,c=0,f=1;i.cv.onpointerdown=h=>{l=h.pointerId,c=h.clientX,o=0;try{i.cv.setPointerCapture(l)}catch{}},i.cv.onpointermove=h=>{if(h.pointerId!==l)return;let p=h.clientX-c;c=h.clientX,a+=p*.011,o=p*.55},i.cv.onpointerup=i.cv.onpointercancel=()=>{l=null},i.D.onkeydown=h=>{h.key==="ArrowLeft"&&(o=-2),h.key==="ArrowRight"&&(o=2)},s.each=h=>{l===null&&(a+=o*h,o+=((be?0:.5)-o)*(1-Math.exp(-1.6*h))),r.rotation.y=a,f>0&&(f-=h*1.6,r.position.y=be?0:Math.max(0,Math.sin(f*Math.PI))*.35)},i.say("\u5DE6\u53F3\u6ED1\u52D5\uFF0C\u8F49\u8457\u770B","tip")}var ai=.47,hs=.13,qe=2.7,Rn=-3.1,oi=2.75,yi=1.2,Ni=.42,fh=20,Ef="mg-push-best",Da=5,dh=[["quake","\u5730\u9707","\u6574\u53F0\u4E00\u8D77\u5F80\u524D\u6ED1"],["giant","\u5DE8\u7121\u9738\u786C\u5E63","\u4E0B\u4E00\u679A\u8B8A\u8D85\u5927"],["rush","\u63A8\u677F\u66B4\u885D","\u63A8\u677F\u885D\u5F97\u66F4\u524D\u9762"],["more","\u52A0\u78BC 3 \u679A","\u624B\u4E0A\u591A\u4E86 3 \u679A\u786C\u5E63"],["wall","\u8B77\u6B04\u5347\u8D77","\u5169\u5074\u66AB\u6642\u4E0D\u6703\u6389\u4E0B\u53BB"],["toy","\u516C\u4ED4\u4F86\u4E86","\u53F0\u4E0A\u591A\u4E86\u4E00\u96BB\u5091\u7279\u516C\u4ED4"]],Ua=(n,t=0)=>-1.15+.72*Math.sin(n*1.75)+t*(.5+.5*Math.sin(n*1.75));function ph(){let n=[],t=0,e=0,i=.4,s={C:n,toys:[],rush:0,wall:0,quake:0},r=(a,l,c,f,h=1)=>{let p={k:a,x:l,z:c,up:f,f:h,r:ai*Math.max(He(a),h),y:f?Ni:0};return n.push(p),p},o=(a,l,c)=>{for(let f=0;f<c;f++){for(let h=0;h<a.length;h++)for(let p=h+1;p<a.length;p++){let d=a[h],g=a[p],y=g.x-d.x,m=g.z-d.z,u=y*y+m*m,b=d.r+g.r;if(u>=b*b)continue;u=Math.sqrt(u),u<1e-4&&(y=.01,m=.01,u=.0141);let _=Math.min(.05,(b-u)/2*.9),v=y/u,I=m/u;d.x-=v*_,d.z-=I*_,g.x+=v*_,g.z+=I*_}for(let h of a)h.z<l+h.r&&(h.z=l+h.r),(h.up||h.z<yi||s.wall>0&&Math.abs(h.x)<qe+.05)&&(h.x=Math.max(-qe+h.r,Math.min(qe-h.r,h.x)))}};return Object.assign(s,{add:r,at:()=>Ua(t,e),step(a){for(let d of n)d.px=d.x,d.pz=d.z;let l=Ua(t,e);if(t+=a,s.wall-=a,s.rush-=a,e+=((s.rush>0?.95:0)-e)*(1-Math.exp(-3*a)),s.quake>0){s.quake-=a;for(let d of s.toys)d.z+=.3*a,d.x+=(Math.random()-.5)*1.5*a;for(let d of n)d.z+=(d.up?.35:.62)*a*(.6+Math.random()*.8),d.x+=(Math.random()-.5)*2.4*a}let c=Ua(t,e),f=n.filter(d=>d.up),h=n.filter(d=>!d.up);for(let d of f)d.z+=c-l;o(f,Rn,5);for(let d of f)d.z>c+.02&&(d.up=!1,d.z=Math.max(d.z,c+d.r*.4),d.v=0,h.push(d));o(h,c,8);let p=[];for(let d=s.toys.length-1;d>=0;d--){let g=s.toys[d],y=0,m=0,u=0,b=0,_=0;for(let E of n)!!E.up===g.up&&Math.hypot(E.x-g.x,E.z-g.z)<E.r+.2&&(y++,m+=E.x-E.px,u+=E.z-E.pz,b+=E.x-g.x,_+=E.z-g.z);if(y&&g.on)g.x+=Math.max(-.05,Math.min(.05,m/y)),g.z+=Math.max(-.05,Math.min(.05,u/y)),g.tx=b/y,g.tz=_/y;else{g.on=!1,g.tx=g.tz=0,g.up&&(g.z+=c-l);for(let E of n)if(!!E.up===g.up){let L=g.x-E.x,P=g.z-E.z,x=Math.hypot(L,P)||.01,S=E.r+i;x<S&&(g.x+=L/x*Math.min(.05,S-x),g.z+=P/x*Math.min(.05,S-x))}}g.z=Math.max(g.z,(g.up?Rn:c)+i),g.up&&g.z>c+.05&&(g.up=!1,g.on=n.some(E=>!E.up&&Math.hypot(E.x-g.x,E.z-g.z)<E.r+.2)),(g.up||g.z<yi||s.wall>0)&&(g.x=Math.max(-qe+i,Math.min(qe-i,g.x)));let v=g.z>oi+.08,I=Math.abs(g.x)>qe+.08;(v||I)&&(g.win=v,g.toy=!0,s.toys.splice(d,1),p.push(g))}for(let d=n.length-1;d>=0;d--){let g=n[d];if(g.up)continue;let y=Math.abs(g.x)>qe,m=g.z>oi;(y||m)&&(g.win=m,n.splice(d,1),p.push(g))}return p}})}function mh(n,t){let e=t.slice();e.splice(0,8).forEach((s,r)=>n.add(s,-qe+ai+.08+r%5*1.12+(r>4?.5:0),Rn+ai+(r>4?.9:.05),!0)),e.forEach((s,r)=>{let o=Math.floor(r/5),a=o%2;n.add(s,-qe+ai+.1+r%5*1.05+(a?.42:0)+(Math.random()-.5)*.08,oi-.28-o*.86+(Math.random()-.5)*.1,!1)});for(let s=0;s<420;s++)n.step(1/60).forEach(r=>{r.toy||n.add(r.k,(Math.random()-.5)*3,Ua(0)+1.2,!1)})}function Af(n){let t=an("\u63A8\u5E63\u6A5F");if(!t)return;let{hud:e,say:i}=t,s=null,r=null,o,a,l,c,f=0,h=[],p=[],d=[],g=!1,y=0,m=0,u=0,b=!1,_=0,v=0,I=[],E=0,L=!1,P=0,x=0,S=0,C=9,U=[],k=0,H=[],et=[],Q=[],ut=0,st=!1,j=new Map,D=T=>n.hosts.find(w=>w.no===T).name,R=()=>{e.innerHTML=`<div class="cnt sm"><span><b>${f}</b><small>\u624B\u4E0A</small></span><span><b>${h.length}<i>\uFF0F${n.hosts.length-1}</i></b><small>\u63A8\u4E0B</small></span><span class="lk5"><i>${[...Array(Da)].map((T,w)=>`<u class="${w<v?"on":""}"></u>`).join("")}</i><small>\u96C6\u6EFF\u62BD\u9A5A\u559C</small></span></div>`,e.append(on())},B=()=>{s=xn(t,n,{R:ai,T:hs,floor:-2.2,light:[0,17,3.4],cone:.4,seg:56});let{sc:T,gold:w}=s,F=new ne({color:"#1c4d3d",roughness:.9}),q=new ne({color:"#0e3126",roughness:.8,metalness:.1}),it=(_t,ft,vt,Tt,Mt,Rt,Bt)=>{let Zt=new Nt(new te(_t,ft,vt),Bt);return Zt.position.set(Tt,Mt,Rt),Zt.castShadow=Zt.receiveShadow=!0,T.add(Zt),Zt};it(qe*2,.5,oi-Rn+1,0,-.25,(oi+Rn-1)/2,F),it(qe*2+.5,1.7,.3,0,-1.35,oi-.25,q),it(qe*2,.07,.08,0,-.03,oi+.01,w);for(let _t of[-1,1])it(.22,1.25,yi-Rn+.6,_t*(qe+.11),.3,(yi+Rn-.6)/2,q),it(.26,.07,yi-Rn+.6,_t*(qe+.11),.95,(yi+Rn-.6)/2,w),it(.06,.05,oi-yi,_t*(qe-.03),-.01,(oi+yi)/2,w);U=[-1,1].map(_t=>{let ft=it(.12,.42,oi-yi-.1,_t*(qe+.06),-.4,(oi+yi)/2,w);return ft.visible=!1,ft}),it(qe*2+.44,2.2,.3,0,.75,Rn-.15,q),it(qe*2+.5,.08,.36,0,1.87,Rn-.15,w),o=it(qe*2-.02,Ni-.02,3,0,Ni/2-.01,-2.6,new ne({color:"#2a6552",roughness:.75,metalness:.1}));let lt=new Nt(new te(qe*2-.02,.06,.05),w);lt.position.set(0,Ni/2-.03,1.49),o.add(lt),s.fit=(_t,ft)=>{let vt=new X(0,.86,.72).normalize(),Tt=Math.tan(_t.fov*Math.PI/360);_t.position.set(0,-.1,.1).addScaledVector(vt,Math.max((qe+.45)/(Tt*ft)+1.3,ft<1?0:4.9/Tt*.86)),_t.lookAt(0,-.1,ft<1?-.35:.1)},s.each=_t=>{if(!(!r||st)){if(Q.length&&!P&&(ut-=_t)<0){Y(Q.shift());return}for(m+=_t;m>=1/60;)m-=1/60,xt(1/60);if(_-=_t,x-=_t,k+=((r.wall>0?1:0)-k)*(1-Math.exp(-9*_t)),U.forEach(ft=>{ft.visible=k>.02,ft.position.y=-.25+k*.42}),o.position.z=r.at()-1.5,g&&I.length&&!d.length&&(E-=_t)<0){E=1.6;let ft=I.shift(),vt=s.mk(ft);vt.position.set((Math.random()-.5)*3.6,2.6,Rn+ai+.2),d.push({g:vt,v:0,k:ft})}for(let ft of r.C){let vt=j.get(ft),Tt=ft.up?Ni:0;if(!ft.up){let Mt=0;for(let Rt of r.C)Rt!==ft&&!Rt.up&&Rt.id<ft.id&&Math.hypot(Rt.x-ft.x,Rt.z-ft.z)<ft.r+Rt.r-.03&&(Mt=Math.max(Mt,1));Tt=Mt*hs}ft.y+=(Tt-ft.y)*(1-Math.exp(-13*_t)),vt.position.set(ft.x,hs/2+ft.y+.002,ft.z),vt.rotation.x*=.86,vt.rotation.z*=.86}for(let ft=d.length-1;ft>=0;ft--){let vt=d[ft];if(vt.v+=22*_t,vt.g.position.y-=vt.v*_t,vt.g.position.y<Ni+hs/2){let Tt=r.add(vt.k||c,vt.g.position.x,vt.g.position.z,!0,vt.f||1);vt.f&&(s.shake(.35),Ct("slam",1),we([20,30,50])),Tt.id=++ht,j.set(Tt,vt.g),d.splice(ft,1),Ct("clink",.5),s.puff(Tt.x,Tt.z,Ni,.4),u=0}}for(let ft=p.length-1;ft>=0;ft--){let vt=p[ft];vt.v.y-=15*_t,vt.g.position.addScaledVector(vt.v,_t),vt.g.rotateX(5*_t),vt.g.position.y<-2&&(s.sc.remove(vt.g),p.splice(ft,1),Ct("clink",vt.win?.9:.25))}for(let ft of r.toys){let vt=j.get(ft),Tt=(ft.up?Ni:0)+(ft.on?hs:0);ft.y+=(Tt-ft.y)*(1-Math.exp(-12*_t)),vt.position.set(ft.x,ft.y+.01,ft.z),ft.wx+=((ft.tz||0)*.22-ft.wx)*.12,ft.wz+=(-(ft.tx||0)*.22-ft.wz)*.12,vt.rotation.set(ft.wx,ft.ry,ft.wz)}for(let ft=et.length-1;ft>=0;ft--){let vt=et[ft];vt.v+=16*_t,vt.g.position.y-=vt.v*_t,vt.g.position.y<hs&&(et.splice(ft,1),V(vt.y,vt.g),s.puff(vt.y.x,vt.y.z,hs,.7),s.shake(.15),Ct("slam",.7))}a.visible=g&&f>0&&_<=0;{let ft=L?1.9:He(c),vt=a.scale.x+(ft-a.scale.x)*.18;a.scale.set(vt,1,vt)}a.position.x+=(y-a.position.x)*(1-Math.exp(-18*_t)),a.position.y=1.75+Math.sin(performance.now()/300)*.04}}},V=(T,w)=>{T.on=!0,r.toys.push(T),j.set(T,w)},O=()=>{let T=[...r.toys,...et.map(F=>F.y)].map(F=>F.k);if(!T.includes("7")&&Math.random()<.07)return"7";let w=cs.slice(0,6).map(F=>F[0]).filter(F=>!T.includes(F)).flatMap(F=>n.toys[F]?[F]:[F,F,F]);return w[Math.floor(Math.random()*w.length)]},K=(T,w,F)=>{let q=O(),it=ri(q),lt={k:q,x:T,z:w,up:!1,y:hs,wx:0,wz:0,ry:(Math.random()-.5)*.9};it.scale.setScalar(q==="7"?.5:.46),it.rotation.y=lt.ry,s.sc.add(it),F?(it.position.set(T,3.6,w),et.push({g:it,y:lt,v:0})):V(lt,it)},tt=(T,w="tip",F="")=>{x<=0&&i(T,w,F)};function Y(T){st=!0,b=!1,i("");let w=Object.keys(n.toys).length-Q.length,F=cs.length,q=document.createElement("div");q.className="nt",q.setAttribute("role","status"),q.innerHTML=`<i class="ry"></i><p class="n1">\u7372\u5F97\u65B0\u516C\u4ED4\uFF01</p><div class="n2"><img src="${n.toyImg(T)}" alt=""></div><b class="n3">${po(T)}</b><p class="n4">${cs.find(ft=>ft[0]===T)[2]}</p><p class="n5"><span>\u5DF2\u6536\u9032\u6536\u96C6\u518A</span><b>${w}\uFF0F${F}</b></p>${w>=F?'<p class="n6">\u4E03\u96BB\u5091\u7279\u5168\u90E8\u5230\u9F4A\uFF01</p>':""}<small>\u9EDE\u4E00\u4E0B\u7E7C\u7E8C</small>`,t.D.append(q),Ct("win",.8),we([30,40,60,40,90]),n.burst();let it=performance.now(),lt=0,_t=()=>{!st||q.classList.contains("out")||(clearTimeout(lt),q.classList.add("out"),Ct("clink",.6),setTimeout(()=>{q.remove(),st=!1,ut=.3,u=0,_=.3},480))};lt=setTimeout(_t,4200),t.gone.push(()=>clearTimeout(lt)),q.onclick=()=>performance.now()-it>700&&_t()}async function nt(){P++,x=9;let T=dh.filter(lt=>!(lt[0]==="wall"&&r.wall>0||lt[0]==="toy"&&(!n.dolls||r.toys.length>2))),w=T[Math.floor(Math.random()*T.length)],F=r,q=()=>t.alive&&g&&r===F;for(let lt=0;lt<9&&q();lt++)i(dh[lt%dh.length][1],"roll"),Ct("up",.35,lt),await le(70+lt*12);if(!q()){P--,x=0;return}i(w[1],"good mid2",w[2]),Ct("win",.55),we([20,30,40]);let it=w[0];it==="quake"&&(r.quake=1.3,s.shake(.5),setTimeout(()=>q()&&s.shake(.45),380),setTimeout(()=>q()&&s.shake(.35),760),Ct("slam",1)),it==="giant"&&(L=!0),it==="rush"&&(r.rush=7),it==="more"&&(f+=3),it==="wall"&&(r.wall=12),it==="toy"&&K((Math.random()-.5)*2.6,.2+Math.random()*.8,!0),it==="giant"&&f<1&&(f=1),u=0,R(),await le(1500),q()&&(x=0,i("")),P--,u=0}let ht=0,xt=T=>{let w=r.step(T);u+=T,C+=T;let F=0;for(let q of w){u=0;let it=j.get(q);if(j.delete(q),q.toy){if(p.push({g:it,win:q.win,v:new X(q.win?0:Math.sign(q.x)*1.1,1.6,q.win?1.7:0)}),!g)continue;if(q.win){H.push(q.k);let lt=!n.toys[q.k];if(n.gotToy(q.k),lt){Q.push(q.k),ut=.55,R();continue}x=1.8,i(`\u63A8\u4E0B ${po(q.k)}\uFF01`,"good mid2","\u53C8\u4E00\u96BB\uFF0C\u6536\u9032\u6536\u96C6\u518A\u4E86"),Ct("win",.7),we([30,40,60]),n.burst()}else tt(`${po(q.k)}\u6389\u5230\u65C1\u908A\u4E86`);continue}p.push({g:it,win:q.win,v:new X(q.win?0:Math.sign(q.x)*1.1,.4,q.win?1.5:0)}),g&&(q.win?q.k===c?(f++,tt("\u81EA\u5DF1\u7684\u786C\u5E63\u56DE\u4F86\u4E86")):(h.push(q.k),F++,S=C<1.5?S+1:1,C=0,Ct("up",.9,h.length%12),we(18),S===3&&(v+=2),v++,S>2?(tt(`\u4E00\u53E3\u6C23 ${S} \u679A\uFF01`,"good mid2",S===3?"\u9A5A\u559C\u591A\u96C6 2 \u683C":""),s.shake(.12)):tt(`\u63A8\u4E0B ${ue(D(q.k))}`)):q.k===c?tt("\u81EA\u5DF1\u7684\u786C\u5E63\u6EFE\u5230\u65C1\u908A\u4E86"):(I.push(q.k),E=Math.max(E,1.2),tt(`${ue(D(q.k))}\u6EFE\u5230\u65C1\u908A\uFF0C\u7B49\u4E00\u4E0B\u6703\u518D\u6389\u56DE\u4F86`)),R())}g&&!P&&!Q.length&&v>=Da&&h.length<n.hosts.length-1&&(v-=Da,R(),nt()),g&&!P&&!Q.length&&!d.length&&(h.length>=n.hosts.length-1||f===0&&u>3.8)&&$()},yt=new xi,J=new On(new X(0,0,1),2.35),at=new St,z=new X,M=qe-ai*1.3-.05,A=T=>{let w=t.cv.getBoundingClientRect();at.set((T.clientX-w.left)/w.width*2-1,-((T.clientY-w.top)/w.height*2-1));let F=Math.tan(s.cam.fov*Math.PI/360)*s.cam.aspect*s.cam.position.distanceTo(new X(0,1,Rn+.9));y=Math.max(-M,Math.min(M,at.x*F))},G=()=>{if(!g||st||f<1||_>0)return;f--,_=.42;let T=L?1.9:0,w=s.mk(c),F=T||He(c);L=!1,w.scale.set(F,T?1.5:1,F);let q=Math.max(-qe+ai*F,Math.min(qe-ai*F,y));w.position.set(q,1.75,Rn+ai*F+.12),d.push({g:w,v:0,f:T}),R(),f===0?tt("\u6700\u5F8C\u4E00\u679A"):f===fh-1&&x<=0&&i("")},Z=()=>{let T=t.cv;T.onpointerdown=w=>{if(!w.button){b=!0;try{T.setPointerCapture(w.pointerId)}catch{}A(w)}},T.onpointermove=w=>{(b||w.pointerType==="mouse")&&A(w)},T.onpointerup=w=>{b&&(b=!1,A(w),G())},T.onpointercancel=()=>{b=!1},t.D.onkeydown=w=>{w.key==="ArrowLeft"?y=Math.max(-M,y-.3):w.key==="ArrowRight"?y=Math.min(M,y+.3):w.key===" "&&!w.target.closest("button")&&!w.repeat&&(w.preventDefault(),G())}};async function $(){if(g=!1,await le(900),!t.alive)return;if(f>0&&h.length<n.hosts.length-1){g=!0;return}let T=+Ge(Ef)||0,w=h.length,F=w===n.hosts.length-1;w>T&&Ge(Ef,w),i(""),w&&(Ct("win",.7),w>=T&&n.burst()),t.card(`<h2>${F?"\u5168\u90E8\u63A8\u4E0B\u4F86\u4E86\uFF01":w?`\u63A8\u4E0B ${w} \u679A`:"\u4E00\u679A\u90FD\u6C92\u6389\u4E0B\u4F86"}</h2><p>${w>T&&T?`\u6253\u7834\u81EA\u5DF1\u7684\u7D00\u9304\uFF0C\u4E4B\u524D\u662F ${T} \u679A`:w>T?"\u7B2C\u4E00\u7B46\u7D00\u9304":`\u81EA\u5DF1\u7684\u6700\u9AD8\u7D00\u9304\u662F ${T} \u679A`}</p>${H.length?`<div class="tys">${H.map(q=>`<span><img src="${n.toyImg(q)}" alt="">${po(q)}</span>`).join("")}</div>`:""}${w?`<div class="loot">${h.map(q=>n.mini(q)).join("")}</div>`:""}${n.score("push",w)}<button type="button" class="gv">\u518D\u73A9\u4E00\u6B21</button>`),Dt(".gv",t.set).onclick=()=>{t.card(""),W()}}function W(){for(let T of j.values())s.sc.remove(T);for(let T of[...p,...d])s.sc.remove(T.g);j.clear(),p=[],d=[],h=[],v=0,I=[],L=!1,x=0,S=0,k=0;for(let T of et)s.sc.remove(T.g);et=[],H=[],Q=[],f=fh,u=0,r=ph(),mh(r,je(n.hosts.map(T=>T.no).filter(T=>T!==l)));for(let T of r.C){T.id=++ht,T.y=T.up?Ni:0;let w=s.mk(T.k);w.children[1].rotation.z=(Math.random()-.5)*.6,j.set(T,w),s.load(T.k).catch(()=>{})}n.dolls&&(K(-1.15+(Math.random()-.5)*.8,.75+Math.random()*.7),K(1.15+(Math.random()-.5)*.8,.1+Math.random()*.8)),g=!0,y=0,Z(),R(),i("\u5DE6\u53F3\u62D6\u66F3\u9078\u4F4D\u7F6E\uFF0C\u653E\u958B\u5C31\u6295\u4E0B\u53BB","tip",`\u6BCF\u63A8\u4E0B ${Da} \u679A\uFF0C\u62BD\u4E00\u6B21\u9A5A\u559C`)}wn(t,n,{title:"\u63A8\u5E63\u6A5F",text:`\u6295\u81EA\u5DF1\u7684\u786C\u5E63\uFF0C\u628A\u5176\u4ED6\u4E3B\u6301\u4EBA\u7684${n.dolls?"\u786C\u5E63\u548C\u5091\u7279\u516C\u4ED4":""}\u63A8\u4E0B\u4F86\u3002\u4E00\u6B21\u6709 ${fh} \u679A\uFF0C\u81EA\u5DF1\u7684\u6389\u4E0B\u4F86\u6703\u56DE\u5230\u624B\u4E0A\u3002`,perk:"\u63A8\u5F97\u66F4\u591A",async go(T){return l=T,c=ln(n,l),s||B(),await Promise.all([s.load(c),s.load("b"),...n.hosts.slice(0,8).map(w=>s.load(w.no))]),a||(a=s.mk(c)),a.wear(c),a.position.set(0,1.75,Rn+ai+.12),a.rotation.x=.35,W}})}var Ox=1,za=.17,Na={yes:["\u8056\u7B4A","\u53EF\u4EE5","\u4E00\u6B63\u4E00\u53CD"],maybe:["\u7B11\u7B4A","\u518D\u554F\u4E00\u6B21\uFF0C\u554F\u984C\u8AAA\u6E05\u695A\u4E00\u9EDE","\u5169\u679A\u90FD\u662F\u6B63\u9762"],no:["\u9670\u7B4A","\u4E0D\u884C","\u5169\u679A\u90FD\u662F\u53CD\u9762"]},gh=(n,t)=>n!==t?"yes":n?"maybe":"no";function Cf(n){let t=an("\u64F2\u7B4A\u554F\u4E8B");if(!t)return;let{hud:e,say:i}=t,s=null,r=[],o="",a=0,l=!0,c="",f=()=>{s=xn(t,n,{R:Ox,T:za}),ls(s.sc,s.gold,3.95),r=[s.mk(),s.mk()],s.fit=(u,b)=>{let _=Math.tan(u.fov*Math.PI/360),v=b<.85?new X(0,.86,.5):new X(0,.74,.67);u.position.set(0,.2,.1).addScaledVector(v.normalize(),Math.max(4.35/(_*b),5.4/_)+.8),u.lookAt(0,.2,.1)},s.each=(u,b)=>{l&&r.forEach((_,v)=>{let I=v?1:-1;_.position.set(I*(r[0].scale.x+.08),1.9+Math.sin(b*1.8+v)*.07,1.5),_.quaternion.setFromAxisAngle(h,.55),_.rotateZ(-I*.16)})}},h=new X(1,0,0),p=new X(0,1,0),d=()=>{e.innerHTML=`<div class="ask"><small>\u60F3\u554F\u7684\u4E8B</small><b>${ue(o)}</b></div>`,e.append(on())};async function g(){let u=[Math.random()<.5,Math.random()<.5],b=Math.random()*.7-.35,_=[{x:-1.6+(Math.random()-.5)*.7,z:-.3+b+(Math.random()-.5)},{x:1.6+(Math.random()-.5)*.7,z:-.3-b+(Math.random()-.5)}],v=r.map(S=>[S.position.clone(),S.quaternion.clone()]);l=!1,i("");let I=r.map((S,C)=>{let U=Math.random()*Math.PI*2,k=new X(Math.cos(U)*.5+.8,0,Math.sin(U)*.6).normalize(),H=new fn().setFromAxisAngle(k,u[C]?0:Math.PI).multiply(new fn().setFromAxisAngle(p,(Math.random()-.5)*1.4));return{ax:k,end:H,t1:.78+Math.random()*.16,turn:be?0:(3+Math.floor(Math.random()*2))*Math.PI*2,h:4.4+Math.random()*.8,hit:0}}),E=2.1,L=new fn;if(await s.anim(be?700:E*1e3,(S,C)=>{be&&(C=S*E),r.forEach((U,k)=>{let H=I[k],et=v[k],Q=_[k],ut,st=H.t1,j=Math.min(1,C/st);if(C<st)ut=et[0].y+(za/2-et[0].y)*j+H.h*4*j*(1-j)*.62,U.quaternion.copy(et[1]).slerp(H.end,j),L.setFromAxisAngle(H.ax,-H.turn*(1-j)),U.quaternion.premultiply(L);else{let R=C-st,B=[.34,.2,.12],V=0,O=0;for(;O<3&&R>V+B[O];)V+=B[O++];let K=O<3?(R-V)/B[O]:1,tt=[.75,.24,.07][O]||0;ut=za/2+tt*4*K*(1-K);let Y=(O<3?[.42,.22,.1][O]:0)*Math.sin(K*Math.PI)+0;L.setFromAxisAngle(H.ax,Y*(k?1:-1)),U.quaternion.copy(H.end).premultiply(L),H.hit<=O&&O<3&&(H.hit=O+1,Ct(O?"clink":"slam",O?.5/O:.55),Ct("clink",.5/(O+1)),O||(s.puff(Q.x,Q.z,0,.8),s.shake(.12),we(20)))}let D=C<st?j*.86:.86+.14*Math.min(1,(C-st)/.6);U.position.set(et[0].x+(Q.x-et[0].x)*D,ut,et[0].z+(Q.z-et[0].z)*D)})}),!t.alive)return;r.forEach((S,C)=>{S.position.set(_[C].x,za/2,_[C].z),S.quaternion.copy(I[C].end)});let P=gh(...u);if(a=P==="yes"?a+1:0,await le(250),!t.alive)return;let x=a>0&&a%3===0;i(Na[P][0],P==="yes"?"good ans":"ans",Na[P][1]),P==="yes"?(Ct("win",.6),x&&n.burst()):Ct("up",.5,0),await le(be?300:1300),t.alive&&(t.set.hidden=!1,t.set.innerHTML=`<div class="bx2 low"><p>${x?`<b>\u9023\u7E8C ${a} \u6B21\u8056\u7B4A\uFF0C\u7B54\u6848\u5F88\u80AF\u5B9A</b>`:`${Na[P][2]}\uFF0C\u662F${Na[P][0]}${a>1?`\uFF0C\u5DF2\u7D93\u9023\u7E8C ${a} \u6B21`:""}`}</p>${a>1?n.score("poe",a):""}<button type="button" class="gv">\u518D\u64F2\u4E00\u6B21</button><button type="button" class="nx2">\u63DB\u4E00\u500B\u554F\u984C</button></div>`,Dt(".gv",t.set).onclick=()=>{t.card(""),y()},Dt(".nx2",t.set).onclick=()=>{t.card(""),m()})}let y=()=>{l=!0,d(),i("\u5FC3\u88E1\u60F3\u8457\u554F\u984C\uFF0C\u9EDE\u4E00\u4E0B\u756B\u9762","tip");let u=b=>{b.type==="keydown"&&(b.key!=="Enter"&&b.key!==" "||b.repeat||b.target.closest("button"))||(b.type==="keydown"&&b.preventDefault(),t.cv.onpointerdown=null,t.D.onkeydown=null,g())};t.cv.onpointerdown=u,setTimeout(()=>{t.cv.onpointerdown===u&&(t.D.onkeydown=u)},300)},m=()=>{a=0,l=!0,wn(t,n,{title:"\u64F2\u7B4A\u554F\u4E8B",text:"\u5148\u8F38\u5165\u60F3\u554F\u7684\u4E8B\uFF0C\u518D\u7528\u5169\u679A\u786C\u5E63\u64F2\u7B4A\u3002\u554F\u984C\u53EA\u6709\u81EA\u5DF1\u770B\u5F97\u5230\uFF0C\u4E0D\u6703\u5B58\u4E0B\u4F86\u3002",extra:'<div class="who"><input type="text" maxlength="40" placeholder="\u4F8B\u5982\uFF1A\u4ECA\u5929\u6703\u4E0D\u6703\u9047\u5230\u96F7\u968A\u53CB" aria-label="\u60F3\u554F\u7684\u4E8B" autocomplete="off"></div>',perk:"\u64F2\u8D77\u4F86\u66F4\u6709\u4EFD\u91CF",label:"\u958B\u59CB\u64F2\u7B4A",first(u){return o=Dt("input",t.set).value.trim(),o||(u.textContent="\u8ACB\u5148\u8F38\u5165\u60F3\u554F\u7684\u4E8B\u3002"),!!o},async go(u){return c=ln(n,u),s||f(),await Promise.all([s.load(c),s.load("b")]),r.forEach(b=>b.wear(c)),y}}),Dt("input",t.set).onkeydown=u=>{u.key==="Enter"&&!u.isComposing&&(u.preventDefault(),Dt(".gv",t.set).click())}};m()}var Us=.62,kx=.15,en=3.85,xh=3,Fa=[Math.PI*.25,Math.PI*.75,-Math.PI/2],vh=.25,Ds=n=>-.95*(1-Math.min(1,(n/en)**2)),Bx=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function yh(n){let t=Bx(n),e=[],i=[],s=0,r={A:e,ev:i,add(o,a,l,c=1){let f=Us*c*He(o),h=2.35,p={k:o,r:f,m:f*f/(Us*Us),s:c,x:Math.cos(l)*h,z:Math.sin(l)*h,w:.42+.7*a,rail:.6,dash:3,live:!0},d=1.8+2.2*a;return p.vx=-Math.sin(l)*d+(t()-.5),p.vz=Math.cos(l)*d+(t()-.5),e.push(p),p},live:()=>e.filter(o=>o.live),dash(o){if(!o.live||o.dash<1||o.hold>0)return!1;let a=r.live().filter(h=>h!==o).sort((h,p)=>Math.hypot(h.x-o.x,h.z-o.z)-Math.hypot(p.x-o.x,p.z-o.z))[0];if(!a)return!1;let l=a.x+a.vx*.18-o.x,c=a.z+a.vz*.18-o.z,f=Math.hypot(l,c)||1;return o.vx=o.vx*.3+l/f*8.2,o.vz=o.vz*.3+c/f*8.2,o.w-=.025,o.dash--,o.hold=.5,o.rush=.55,i.push(["dash",o]),!0},step(o){s+=o;let a=r.live();for(let l of a){let c=Math.hypot(l.x,l.z)||.01,f=-l.z/c,h=l.x/c;l.hold=(l.hold||0)-o,l.rush=(l.rush||0)-o,l.rail-=o,l.vx+=(-l.x*7+f*1.5*l.w+(t()-.5)*16*l.w)*o,l.vz+=(-l.z*7+h*1.5*l.w+(t()-.5)*16*l.w)*o;let p=Math.exp(-(.22+.5*(1-Math.min(1,l.w)))*o);if(l.vx*=p,l.vz*=p,l.x+=l.vx*o,l.z+=l.vz*o,l.w-=o*(.03+.0045*Math.hypot(l.vx,l.vz)*.5),l.rail<0&&l.w>.5&&c>2.55&&c<3.05){l.rail=2.6;let g=l.vx*f+l.vz*h>=0?1:-1;l.vx+=f*g*3.6,l.vz+=h*g*3.6,i.push(["rail",l])}let d=Math.hypot(l.x,l.z);if(d+l.r*.85>en){let g=l.x/d,y=l.z/d,m=l.vx*g+l.vz*y;if(m>0){let u=Math.atan2(l.z,l.x);if(m>5.6&&Fa.some(b=>Math.abs(Math.atan2(Math.sin(u-b),Math.cos(u-b)))<vh)){l.live=!1,l.out=!0,i.push(["out",l]);continue}l.vx-=1.6*m*g,l.vz-=1.6*m*y,l.w-=.006*m,m>1.5&&i.push(["wall",l,m])}l.x=g*(en-l.r*.85),l.z=y*(en-l.r*.85)}l.w<.13&&(l.live=!1,l.w=0,i.push(["stop",l]))}for(let l=0;l<a.length;l++)for(let c=l+1;c<a.length;c++){let f=a[l],h=a[c];if(!f.live||!h.live)continue;let p=h.x-f.x,d=h.z-f.z,g=Math.hypot(p,d)||.01,y=f.r+h.r;if(g>=y)continue;let m=p/g,u=d/g,b=(y-g)/2;f.x-=m*b,f.z-=u*b,h.x+=m*b,h.z+=u*b;let _=(f.vx-h.vx)*m+(f.vz-h.vz)*u;if(_<=0)continue;let v=(1.8*_+1.3*(f.w+h.w))/(1/f.m+1/h.m),I=f.rush>0?1.35:1,E=h.rush>0?1.35:1;f.vx-=m*v/f.m*E,f.vz-=u*v/f.m*E,h.vx+=m*v/h.m*I,h.vz+=u*v/h.m*I;let L=.008+.0085*_;f.w-=L*h.m/f.m*(f.rush>0?.45:1)*E,h.w-=L*f.m/h.m*(h.rush>0?.45:1)*I,i.push(["hit",(f.x+h.x)/2,(f.z+h.z)/2,_])}}};return r}function Rf(n){let t=an("\u6230\u9B25\u786C\u5E63");if(!t)return;let{hud:e,say:i,D:s}=t,r=j=>n.hosts.find(D=>D.no===j).name,o={easy:["\u7C21\u55AE",.45,.25],mid:["\u666E\u901A",.68,.55],hard:["\u56F0\u96E3",.92,1]},a=null,l=null,c,f,h="",p=Ge("mg-spin-mode")||"duel",d="mid",g=null,y=[],m=0,u=null,b=null,_=null,v=document.createElement("button");v.type="button",v.className="dsh",v.hidden=!0,s.append(v);let I={duel:"\u4E00\u5C0D\u4E00",ten:"\u5341\u4EBA\u4E82\u9B25",all:`${n.hosts.length} \u4EBA\u4E82\u9B25`};I[p]||(p="duel");let E=()=>{a=xn(t,n,{R:Us,T:kx,floor:-1.7,light:[0,18,2.5],cone:.42,seg:64});let{sc:j,gold:D}=a;j.background.set("#07130f");let R=new Ve({color:"#174a3a",roughness:.38,metalness:.15,clearcoat:.6,side:ze}),B=new Ve({color:"#0c241c",roughness:.45,clearcoat:.4,flatShading:!0,side:ze}),V=(F,q,it=0,lt=0,_t=0,ft=j)=>{let vt=new Nt(F,q);return vt.position.set(it,lt,_t),vt.castShadow=vt.receiveShadow=!0,ft.add(vt),vt},O=[];for(let F=0;F<=36;F++){let q=en*F/36;O.push(new St(q,Ds(q)))}O.push(new St(en+.06,.22),new St(en+.2,.26)),V(new Cn(O,96),R).castShadow=!1;for(let[F,q,it]of[[2.8,.045,.02],[.95,.022,.01],[en+.13,.075,.27]]){let lt=V(new Me(F,q,12,120),D,0,(F<en?Ds(F):0)+it);lt.rotation.x=Math.PI/2}for(let F=0;F<48;F++){let q=F*Math.PI/24,it=V(new te(.05,.03,.17),D,Math.cos(q)*2.8,Ds(2.8)+.025,Math.sin(q)*2.8);it.rotation.y=-q+Math.PI/2,it.castShadow=!1}let K=V(new Cn([new St(en+.42,.3),new St(en+.42,.62),new St(en+.75,.62),new St(en+1.05,-.62)],8),B,0,-1.06);K.rotation.y=Math.PI/8,V(new Me(en+.72,.07,10,8),D,0,-.42).rotation.set(Math.PI/2,0,Math.PI/8);let Y=new ne({color:"#020806",roughness:1});for(let F of Fa){let q=new Qt;q.position.set(Math.cos(F)*(en+.12),.12,Math.sin(F)*(en+.12)),q.rotation.y=-F+Math.PI/2,j.add(q),V(new te(1.75,.5,.62),Y,0,.05,.12,q);for(let it of[-.95,.95])V(new $t(.1,.12,.72,16),D,it,.1,.05,q);V(new te(1.9,.05,.08),D,0,-.21,-.2,q)}let nt=new Ve({color:"#dff3e8",transparent:!0,opacity:.13,roughness:.05,side:ze,depthWrite:!1});Fa.forEach((F,q)=>{let it=[...Fa].sort((vt,Tt)=>vt-Tt),lt=it.indexOf(F),_t=(it[(lt+1)%3]-F+Math.PI*2)%(Math.PI*2)-vh*2-.08,ft=V(new $t(en+.2,en+.2,.85,48,1,!0,Math.PI/2-F-vh-.04-_t,_t),nt,0,.66);ft.castShadow=ft.receiveShadow=!1}),l=new Qt,j.add(l);let ht=new Ve({color:"#1f6a52",roughness:.35,clearcoat:.7}),xt=new Ve({color:"#0b1f19",roughness:.7});V(new $t(.82,.72,.36,40),ht,0,.42,0,l);let yt=V(new Me(.8,.055,12,60),D,0,.6,0,l);yt.rotation.x=Math.PI/2,l.dial=V(new $t(.56,.62,.17,12),D,0,.68,0,l);for(let F=0;F<6;F++){let q=F*Math.PI/3;V(new te(.1,.08,.34),xt,Math.cos(q)*.3,.78,Math.sin(q)*.3,l.dial).position.set(Math.cos(q)*.32,.1,Math.sin(q)*.32)}V(new te(.62,.34,1.1),ht,0,.42,.95,l);let J=V(new $t(.26,.3,1.5,28),xt,0,-.1,1.62,l);J.rotation.x=-.5;for(let F=0;F<4;F++){let q=V(new Me(.29,.03,8,30),D,0,.32-F*.27,1.4+F*.148,l);q.rotation.x=Math.PI/2-.5}let at=V(new te(.13,.34,.16),D,0,.12,1.14,l);at.rotation.x=.3,V(new $t(.3,.24,.32,24),xt,0,.1,0,l);for(let F=0;F<3;F++){let q=F*Math.PI*2/3,it=V(new te(.09,.3,.16),D,Math.cos(q)*.26,-.02,Math.sin(q)*.26,l);it.rotation.y=-q}l.port=V(new $t(.13,.16,.2,20),D,.86,.42,.25,l),l.port.rotation.z=Math.PI/2,l.cord=V(new $t(.022,.022,1,8),new ne({color:"#fff2cf",roughness:.8}),0,0,0,l),l.pull=new Qt,l.add(l.pull);let z=V(new Me(.25,.065,14,36),D,0,0,0,l.pull);z.rotation.x=Math.PI/2,V(new $t(.07,.07,.5,14),ht,-0,0,-0,l.pull).rotation.z=Math.PI/2;let M=160,A=new Float32Array(M*3).fill(-99),G=new Be;G.setAttribute("position",new Qe(A,3));let Z=new gi(G,new ii({color:"#ffd98a",size:.1,transparent:!0,blending:Bn,depthWrite:!1}));Z.frustumCulled=!1,j.add(Z),b={pp:A,pg:G,q:Array.from({length:M},()=>null),i:0,go(F,q,it,lt){if(!be)for(let _t=0;_t<lt;_t++){let ft=Math.random()*6.28,vt=1.5+Math.random()*4;this.q[this.i]=[Math.cos(ft)*vt,1.5+Math.random()*3.5,Math.sin(ft)*vt,.45+Math.random()*.3],A[this.i*3]=F,A[this.i*3+1]=q,A[this.i*3+2]=it,this.i=(this.i+1)%M}},tick(F){this.q.forEach((q,it)=>{if(q){if(q[3]-=F,q[3]<0){this.q[it]=null,A[it*3+1]=-99;return}q[1]-=11*F,A[it*3]+=q[0]*F,A[it*3+1]+=q[1]*F,A[it*3+2]+=q[2]*F}}),G.attributes.position.needsUpdate=!0}};let $=new X,W=new X,T=new X,w=new X;a.each=(F,q)=>{let it=a.cam.aspect,lt=Math.tan(a.cam.fov*Math.PI/360),_t=Math.max((en+.75)/(lt*it),(en+.9)*1.02/lt);$.set(0,.84,.55).normalize().multiplyScalar(_t+.6),W.set(0,-.35,.1),T.set(it<1?-1.1:-1.6,it<1?4.6:4.3,it<1?11.6:9.4),w.set(.35,1.25,1.5);let ft=m;a.cam.position.lerpVectors($,T,ft),a.cam.lookAt(W.lerp(w,ft)),b.tick(F),u&&u(F,q);for(let vt of y)P(vt,F,q)}},L=(j,D)=>{let R=new Qt,B=a.mk(j);a.sc.remove(B),B.scale.multiplyScalar(D),B.scale.y=D,B.position.y=.36*D,R.add(B);let V=D*He(j),O=new Nt(new ns(.2*D,.3*D,20),a.gold);O.rotation.x=Math.PI,O.position.y=.15*D,R.add(O);for(let K=0;K<3;K++){let tt=K*Math.PI*2/3,Y=new Nt(new te(.34*V,.09*D,.13*V),a.gold);Y.position.set(Math.cos(tt)*Us*.98*V,.36*D,Math.sin(tt)*Us*.98*V),Y.rotation.y=-tt+.7,Y.castShadow=!0,R.add(Y)}return a.sc.add(R),R},P=(j,D,R)=>{let B=j.g;if(!B)return;if(j.out){j.f=(j.f||0)+D,j.vy=(j.vy??5)-13*D,B.position.x+=j.vx*.8*D,B.position.z+=j.vz*.8*D,B.position.y+=j.vy*D,B.rotation.x+=7*D,B.rotation.z+=5*D,B.position.y<-3&&(B.visible=!1);return}let V=Math.hypot(j.x,j.z)||.01,O=Ds(V),K=1.9*V/(en*en);j.a=(j.a||0)+(j.live?Math.min(24,8+j.w*17):0)*D,j.down=(j.down||0)+((j.live?0:1)-(j.down||0))*(1-Math.exp(-5*D));let tt=j.live?Math.max(0,.55-j.w)*.62:0,Y=R*(6+j.w*8)+j.x;B.position.set(j.x,O+.03-j.down*.2*j.s,j.z),B.rotation.order="ZXY",B.rotation.set(j.z/V*K*-(.55+j.down*.45)+Math.cos(Y)*tt,-j.a,j.x/V*K*(.55+j.down*.45)+Math.sin(Y)*tt)},x=(j,D,R)=>{let B=new X(.95,.42,.25),V=new X(j,D,R),O=V.clone().sub(B),K=Math.max(.05,O.length());l.cord.scale.set(1,K,1),l.cord.position.copy(B).addScaledVector(O,.5),l.cord.quaternion.setFromUnitVectors(new X(0,1,0),O.normalize()),l.pull.position.copy(V)},S=()=>new Promise(async j=>{l.visible=!0,l.position.set(0,1.9,2.2),l.rotation.set(.1,-.5,0);let D=L(f,1);l.held=D,a.sc.remove(D),l.add(D),D.position.set(0,-.86,0);let R=0,B=0,V=null,O=0,K=0,tt=0,Y=0,nt=!1,ht=[.75,.66],xt=0,yt=t.cv,J=Math.min(innerWidth,innerHeight)*.42;t.gone.push(()=>{nt=!0,j(null)}),u=z=>{R+=(B-R)*(1-Math.exp(-30*z));let M=.25+R*2.7;x(.95+ht[0]*M,.42-R*.25,.25+ht[1]*M),xt+=(B-R)*9+R*0,l.dial.rotation.y=-R*9,D.rotation.y=R*9,l.position.x=Math.sin(performance.now()/400)*.03+R*.12};let at=()=>{if(nt)return;nt=!0;let z=performance.now(),M=z-tt,A=Math.max(.15,Math.min(1,1.18-M/420)),G=Y?z-Y:-1,Z=!Y,$=Z?A*.5:Math.max(.12,A*(G<450?1:G<1100?.88:.72));yt.onpointerdown=yt.onpointermove=yt.onpointerup=yt.onpointercancel=null,s.onkeydown=null,B=1,Ct("slam",.7),Ct("up",.6,10),we([15,20,40]),i(Z?"\u592A\u65E9\u4E86\uFF01":$>.85?"\u5B8C\u7F8E\u767C\u5C04\uFF01":$>.55?"\u767C\u5C04\uFF01":"\u529B\u9053\u4E0D\u592A\u5920",$>.85?"good":"",`\u529B\u9053 ${Math.round($*100)}`);let W=0,T=D.getWorldPosition(new X);l.remove(D),D.position.copy(T),a.sc.add(D),j({p:$,g:D})};yt.onpointerdown=z=>{if(V===null){V=z.pointerId,O=z.clientX,K=z.clientY,tt=performance.now();try{yt.setPointerCapture(V)}catch{}}},yt.onpointermove=z=>{if(z.pointerId!==V||nt)return;let M=z.clientX-O,A=z.clientY-K,G=Math.hypot(M,A);if(G>6){let $=Math.max(.35,Math.abs(M/G));ht=[Math.max(.15,M/G),Math.max(.1,A/G)]}let Z=Math.min(1,G/J);B<.06&&Z>=.06&&(tt=performance.now()),B=Z,Z>=.98&&at()},yt.onpointerup=yt.onpointercancel=z=>{if(z.pointerId===V&&(V=null,!nt)){if(B>.6)return at();B=0}},s.onkeydown=z=>{(z.key===" "||z.key==="Enter")&&!z.repeat&&!z.target.closest("button")&&(z.preventDefault(),tt=performance.now()-90,at())},x(1.1,.42,.35),i("\u6293\u4F4F\u62C9\u74B0\uFF0C\u6E96\u5099","tip","\u558A\u300C\u767C\u5C04\u300D\u7684\u6642\u5019\uFF0C\u7528\u529B\u5F80\u65C1\u908A\u62C9\u958B"),await le(1700);for(let z of["\u4E09","\u4E8C","\u4E00"]){if(nt||!t.alive)return;i(z),Ct("clink",.5),await le(620)}nt||!t.alive||(Y=performance.now(),i("\u767C\u5C04\uFF01","good"),Ct("win",.35))}),C=(j,D,R,B)=>`<div class="pl ${B}">${n.mini(R)}<span><b>${ue(r(j))}</b><i aria-label="${D} \u5206">${[...Array(xh)].map((V,O)=>`<u class="${O<D?"on":""}"></u>`).join("")}</i></span></div>`,U=[0,0],k=()=>{if(p==="duel")e.innerHTML=C(c,U[0],f,"")+C(h,U[1],h,"r").replace("</b>","\uFF08\u96FB\u8166\uFF09</b>");else{let j=g?g.live().length:0;e.innerHTML=`<div class="cnt"><b>${j}</b><small>\u9084\u5728\u8F49\u7684\u786C\u5E63</small></div>`}p==="duel"?e.firstChild.after(on()):e.append(on())},H=j=>{v.hidden=!j||!j.live,j&&(v.innerHTML=`<b>\u885D\u523A</b><i>${[...Array(p==="duel"?3:5)].map((D,R)=>`<u class="${R<j.dash?"on":""}"></u>`).join("")}</i>`),v.disabled=!j||j.dash<1};async function et(){for(let J of y)a.sc.remove(J.g);l.held&&(l.remove(l.held),a.sc.remove(l.held)),y=[],g=null,k(),v.hidden=!0,m=1,t.gone.length>40&&t.gone.splice(5,t.gone.length-20);let j=await S();if(!j||!t.alive)return null;g=yh(Math.floor(Math.random()*1e9));let D=p==="duel"?[h]:je(n.hosts.map(J=>J.no).filter(J=>J!==c)).slice(0,p==="ten"?9:99),R=p==="duel"?1:p==="ten"?.82:.56,B=g.add(f,j.p,Math.PI/2,R);if(B.g=j.g,R!==1&&(a.sc.remove(j.g),B.g=L(f,R)),B.me=!0,p!=="duel"){B.dash=5;let J=new Nt(new Me(Us*R*He(f)*1.26,.03,10,48),new ne({color:"#fff1c2",emissive:"#ffd36b",emissiveIntensity:1.1}));J.rotation.x=Math.PI/2,J.position.y=.4*R,B.g.add(J)}D.forEach((J,at)=>{let z=Math.max(.1,Math.min(1,o[d][1]+(Math.random()-.5)*.4)),M=g.add(J,z,Math.PI/2+(at+1)*Math.PI*2/(D.length+1),R);if(D.length>12){let A=1+at%3*.62;M.x*=A/2.35,M.z*=A/2.35}M.g=L(J,R),M.ai=1+Math.random()*3,a.load(J).catch(()=>{})}),y=g.A;let V=y.map((J,at)=>at?[J.x*1.25,5.5,J.z*1.25]:[B.g.position.x,B.g.position.y,B.g.position.z]),O=y.map(J=>J.g);u=null;let K=0;for(let J of y)J.g=null;if(await new Promise(J=>{t.gone.push(J),u=at=>{K=Math.min(1,K+at/.55);let z=K*K;m=1-K*K*(3-2*K),l.position.y=1.9+K*4,O.forEach((M,A)=>{let G=y[A];M.position.set(V[A][0]+(G.x-V[A][0])*K,V[A][1]+(Ds(Math.hypot(G.x,G.z))-V[A][1])*z,V[A][2]+(G.z-V[A][2])*K),M.rotation.y-=20*at}),K===1&&(u=null,J())}}),!t.alive)return null;l.visible=!1,y.forEach((J,at)=>J.g=O[at]),a.shake(.35),Ct("slam"),i(""),H(B),k();let tt=()=>{g&&g.dash(B)&&(H(B),we(20))};v.onclick=tt,t.cv.onpointerdown=J=>{J.button||tt()},s.onkeydown=J=>{J.key===" "&&!J.repeat&&!J.target.closest("button")&&(J.preventDefault(),tt())};let Y=0,nt=y.length,ht=0,xt=await new Promise(J=>{t.gone.push(()=>J(null)),u=at=>{for(Y+=at,ht-=at;Y>=1/120;)Y-=1/120,g.step(1/120);for(let M of g.live())M.ai&&(M.ai-=at,M.ai<0&&(M.ai=3+Math.random()*4,Math.random()<o[d][2]&&g.dash(M)));for(let M of g.ev.splice(0))if(M[0]==="hit"){let A=Ds(Math.hypot(M[1],M[2]))+.4;b.go(M[1],A,M[2],Math.min(16,3+Math.round(M[3]*1.6))),ht<0&&(ht=.05,Ct("clink",Math.min(.9,.2+M[3]*.09))),M[3]>5&&(a.shake(Math.min(.3,M[3]*.028)),we(12))}else if(M[0]==="rail")b.go(M[1].x,Ds(2.8)+.1,M[1].z,7),M[1].me&&Ct("up",.3,14);else if(M[0]==="wall")ht<0&&(ht=.05,Ct("clink",.16));else if(M[0]==="dash")b.go(M[1].x,-.2,M[1].z,10),Ct("up",.5,M[1].me?9:4);else{let A=M[1],G=ue(r(A.k==="jett"?c:A.k));M[0]==="out"&&(a.shake(.35),Ct("slam")),p!=="duel"&&g.live().length>1&&i(A.me?A.out?"\u81EA\u5DF1\u98DB\u51FA\u53BB\u4E86":"\u81EA\u5DF1\u505C\u4E0B\u4F86\u4E86":`${G} ${A.out?"\u98DB\u51FA\u53BB\u4E86":"\u505C\u4E0B\u4F86\u4E86"}`,"tip"),A.me&&(v.hidden=!0),k()}let z=g.live();if(z.length<=1){u=null;let M=z[0]||null;setTimeout(()=>J({last:M,by:y.filter(A=>!A.live).pop(),mc:B,rank:0}),350)}}});if(!xt)return null;v.hidden=!0,t.cv.onpointerdown=null;let yt=0;return u=J=>{for(Y+=J;Y>=1/120;){Y-=1/120;for(let at of g.live())at.w=Math.max(at.w,.4);g.step(1/120)}g.ev.length=0},xt}async function Q(){for(U=[0,0];;){let j=await et();if(!j||!t.alive)return;if(p!=="duel"){let D=j.last&&j.last.me;return await le(700),t.alive?ut(D,j.last?j.last.me?f:j.last.k:h,D?"\u6490\u5230\u6700\u5F8C\u4E86\uFF01":"\u5927\u4E82\u9B25\u7D50\u675F",j.last?`\u6700\u5F8C\u9084\u5728\u8F49\u7684\u662F ${ue(r(j.last.me?c:j.last.k))}`:"\u6700\u5F8C\u5169\u679A\u540C\u6642\u505C\u4E0B\u4F86"):void 0}if(!j.last)i("\u540C\u6642\u505C\u4E0B\u4F86\uFF0C\u518D\u4F86\u4E00\u6B21");else{let D=j.last.me?0:1,R=y.find(V=>V!==j.last),B=R.out?2:1;U[D]=Math.min(xh,U[D]+B),k(),i(R.out?D?"\u88AB\u649E\u51FA\u5834\u4E86":"\u649E\u51FA\u5834\u4E86\uFF01":D?"\u5148\u505C\u4E0B\u4F86\u4E86":"\u6490\u5230\u6700\u5F8C\uFF01",D?"bad":"good",`${D?"\u5C0D\u65B9":"\u81EA\u5DF1"} \u5F97 ${B} \u5206`),Ct(D?"lose":"win",.7),D||n.burst()}if(await le(2100),!t.alive)return;if(Math.max(...U)>=xh){let D=U[0]>U[1];return ut(D,D?f:h,D?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86",`${ue(r(c))} <b>${U[0]}\uFF1A${U[1]}</b> ${ue(r(h))}`)}}}let ut=(j,D,R,B)=>{i(""),j&&(n.burst(),Ct("win")),t.card(`<div class="bw">${n.mini(D)}</div><h2>${R}</h2><p>${B}</p>${n.score("spin",j?1:0)}<button type="button" class="gv">\u518D\u4F86\u4E00\u5834</button><button type="button" class="nx2">\u63DB\u6A21\u5F0F\u6216\u5C0D\u624B</button>`,!0),Dt(".gv",t.set).onclick=()=>{t.card(""),Q()},Dt(".nx2",t.set).onclick=st},st=()=>{u=null,v.hidden=!0,(!h||h===n.me)&&(h=je(n.hosts.filter(j=>j.no!==n.me))[0].no),wn(t,n,{title:"\u6230\u9B25\u786C\u5E63",top:'<p class="pc">\u9019\u6B3E\u76EE\u524D\u53EA\u958B\u653E\u8DDF\u96FB\u8166\u5C0D\u6230</p>',text:"\u62C9\u7E69\u628A\u786C\u5E63\u767C\u5C04\u9032\u5834\uFF0C\u518D\u7528\u885D\u523A\u649E\u5C0D\u65B9\u3002\u5C0D\u65B9\u5148\u505C\u4E0B\u4F86\u5F97 1 \u5206\uFF0C\u649E\u51FA\u5834\u5F97 2 \u5206\uFF0C\u5148\u62FF 3 \u5206\u7684\u8D0F\u3002",perk:"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u649E\u98DB",label:"\u6E96\u5099\u767C\u5C04",extra:`<div class="seg" role="group" aria-label="\u6A21\u5F0F" data-q="mode">${Object.keys(I).map(j=>`<button type="button" data-v="${j}" aria-pressed="${j===p}">${I[j]}</button>`).join("")}</div><div class="seg" role="group" aria-label="\u96E3\u5EA6" data-q="lv">${Object.keys(o).map(j=>`<button type="button" data-v="${j}" aria-pressed="${j===d}">${o[j][0]}</button>`).join("")}</div>`,async go(j){return c=j,f=ln(n,c),h===c&&(h=je(n.hosts.filter(D=>D.no!==c))[0].no),a||E(),await Promise.all([a.load(f),a.load(h),a.load("b")]),Ge("mg-spin-mode",p),Q}}),t.set.querySelectorAll(".seg").forEach(j=>j.onclick=D=>{let R=D.target.closest("button");R&&(j.dataset.q==="mode"?p=R.dataset.v:d=R.dataset.v,j.querySelectorAll("button").forEach(B=>B.setAttribute("aria-pressed",String(B===R))))})};st()}var Vx=!1,Pf=.56,mo=.19,us=2.6,Hn=7,Yn=-8.6,Ar=-12,Lf=1.5,zs=4,_h=2.25,If=n=>Math.sqrt(2*Lf*Math.max(0,n));function Mh(n,t,e=0,i=null){let s=[],r=n.filter(o=>o.live);for(let o of r){let a=Math.hypot(o.vx,o.vz);if(!a)continue;let l=Lf*(o===i?1-.32*e:1),c=Math.max(0,a-l*t)/a;o.vx*=c,o.vz*=c,o.x+=o.vx*t,o.z+=o.vz*t,Math.hypot(o.vx,o.vz)<.02&&(o.vx=o.vz=0),(Math.abs(o.x)>us-o.r*.4||o.z<Ar)&&(o.live=!1,s.push(["out",o]))}for(let o=0;o<r.length;o++)for(let a=o+1;a<r.length;a++){let l=r[o],c=r[a];if(!l.live||!c.live)continue;let f=c.x-l.x,h=c.z-l.z,p=Math.hypot(f,h)||.01,d=l.r+c.r;if(p>=d)continue;let g=f/p,y=h/p,m=(d-p)/2;l.x-=g*m,l.z-=y*m,c.x+=g*m,c.z+=y*m;let u=(l.vx-c.vx)*g+(l.vz-c.vz)*y;if(u<=0)continue;let b=1.9*u/(1/l.m+1/c.m);l.vx-=g*b/l.m,l.vz-=y*b/l.m,c.vx+=g*b/c.m,c.vz+=y*b/c.m,s.push(["hit",c,u])}return s}function go(n){let t=s=>n.filter(r=>r.live&&r.s===s).map(r=>Math.hypot(r.x,r.z-Yn)-r.r).filter(r=>r<_h).sort((r,o)=>r-o),e=t(0),i=t(1);return!e.length&&!i.length?[0,0]:(e[0]??99)<(i[0]??99)?[e.filter(s=>s<(i[0]??99)).length,0]:[0,i.filter(s=>s<(e[0]??99)).length]}function Df(n){let t=an("\u7AF6\u6280\u51B0\u5E63");if(!t)return;t.D.classList.add("ice");let{hud:e,say:i}=t,s=R=>n.hosts.find(B=>B.no===R).name,r={easy:["\u7C21\u55AE",1.7],mid:["\u666E\u901A",.95],hard:["\u56F0\u96E3",.45]},o=null,a,l,c="",f="mid",h=[],p,d={x:0,y:4.4,z:Hn+6.2,tx:0,ty:0,tz:Hn-5.5},g=null,y=null,m=0,u,b="",_=null,v=null,I={...d},E=()=>{o=xn(t,n,{R:Pf,T:mo,floor:-.6,light:[0,22,-6],cone:.62});let{sc:R,gold:B}=o;o.spot.target.position.set(0,0,-4);let V=document.createElement("canvas");V.width=512,V.height=2048;let O=V.getContext("2d"),K=Hn+2-Ar+.6,tt=512/(us*2),Y=2048/K,nt=Z=>(Z-(Ar-.6))*Y,ht=O.createLinearGradient(0,0,0,2048);ht.addColorStop(0,"#cfe5d8"),ht.addColorStop(1,"#a9cbbb"),O.fillStyle=ht,O.fillRect(0,0,512,2048);for(let Z=0;Z<5200;Z++)O.fillStyle=`rgba(255,255,255,${Math.random()*.35})`,O.fillRect(Math.random()*512,Math.random()*2048,1+Math.random()*2,1+Math.random()*2);for(let Z=0;Z<60;Z++){O.strokeStyle="rgba(255,255,255,.22)",O.lineWidth=1,O.beginPath();let $=Math.random()*512;O.moveTo($,Math.random()*2048),O.lineTo($+(Math.random()-.5)*40,Math.random()*2048),O.stroke()}O.strokeStyle="rgba(23,74,58,.55)",O.lineWidth=2.5,O.beginPath(),O.moveTo(256,0),O.lineTo(256,2048),O.stroke();for(let Z of[Yn,Hn-2.4])O.lineWidth=Z===Yn?2.5:6,O.beginPath(),O.moveTo(0,nt(Z)),O.lineTo(512,nt(Z)),O.stroke();for(let[Z,$]of[[_h,"#174a3a"],[1.55,"#dcefe4"],[.95,"#c79a45"],[.36,"#fff6df"]])O.fillStyle=$,O.beginPath(),O.ellipse(256,nt(Yn),Z*tt,Z*Y,0,0,7),O.fill(),O.strokeStyle="rgba(214,168,82,.95)",O.lineWidth=4,O.stroke();let xt=new tn(V);xt.colorSpace=ge,xt.anisotropy=16;let yt=new Nt(new Je(us*2,K),new Ve({map:xt,roughness:.62,clearcoat:.25,clearcoatRoughness:.45,color:"#9fb3a9",envMapIntensity:.5}));yt.rotation.x=-Math.PI/2,yt.position.z=(Hn+2+Ar-.6)/2,yt.receiveShadow=!0,R.add(yt);let J=new Ve({color:"#123b2e",roughness:.45,clearcoat:.5});for(let Z of[-1,1]){let $=new Nt(new te(.5,.5,K+1),J);$.position.set(Z*(us+.4),-.12,yt.position.z),$.castShadow=$.receiveShadow=!0,R.add($);let W=new Nt(new te(.08,.05,K+1),B);W.position.set(Z*(us+.19),.15,yt.position.z),R.add(W)}let at=new Nt(new te(us*2+1.3,.7,.4),J);at.position.set(0,-.02,Ar-.7),R.add(at);let z=new Nt(new te(us*2+1.3,.06,.1),B);z.position.set(0,.35,Ar-.52),R.add(z),p=new Qt;let M=new nn({color:"#c08a2c",transparent:!0,opacity:.95});for(let Z=0;Z<12;Z++){let $=new Nt(new Xe(.075,20),M);$.rotation.x=-Math.PI/2,p.add($)}p.visible=!1,R.add(p),u=new Qt;let A=new Nt(new te(.9,.12,.24),new ne({color:"#f3e6c4",roughness:.9})),G=new Nt(new $t(.045,.045,2.6,12),B);A.position.y=.08,G.position.set(.5,1.05,.75),G.rotation.set(.62,0,-.42),u.add(A,G),u.traverse(Z=>Z.castShadow=!0),u.visible=!1,R.add(u),o.each=(Z,$)=>{y&&y(Z,$);for(let T in d)d[T]+=(I[T]-d[T])*(1-Math.exp(-(be?20:4)*Z));let W=o.cam.aspect>1?.82:1;o.cam.position.set(d.x,d.y*W,d.tz+(d.z-d.tz)*W),o.cam.lookAt(d.tx,d.ty,d.tz)}},L=(R,B)=>{if(B){let V=o.cam.aspect<.85?3.15/(.344*o.cam.aspect):10.6;Object.assign(I,{x:0,y:V*.93,z:Yn+.5+V*.37,tz:Yn+.5})}else Object.assign(I,{x:0,y:4.4,z:R+6.2,tz:R-5.5})},P=[zs,zs],x=()=>{let R=(B,V,O,K)=>`<div class="pl ${K}${g===V?" cur":""}">${n.mini(O)}<span><b>${ue(s(B))}${V&&!v?"\uFF08\u96FB\u8166\uFF09":""}</b><i aria-label="\u5269 ${P[V]} \u679A">${[...Array(zs)].map((tt,Y)=>`<u class="${Y<P[V]?"on":""}"></u>`).join("")}</i></span></div>`;e.innerHTML=R(a,0,l,"")+R(c,1,b,"r"),e.firstChild.after(on())},S=R=>{let B=R?b:l,V={s:R,k:B,r:Pf*He(B),m:He(B)**2,x:0,z:Hn,vx:0,vz:0,live:!0,a:0};return V.g=o.mk(B),V.g.position.set(0,mo/2,Hn),h.push(V),V},C=(R,B,V)=>new Promise(O=>{let K=[],tt=()=>O(K);t.gone.push(tt);let Y=0,nt=0,ht=null,xt=0,yt=1;m=0,R.spin=B?1.2:-1.2,u.visible=B||!!V&&V.some(at=>at>5),Ct("up",.35,2);let J=t.cv;B&&(i("\u5DE6\u53F3\u64E6\u87A2\u5E55\u5237\u51B0","tip","\u6ED1\u5F97\u66F4\u9060"),J.onpointerdown=at=>{ht=at.clientX},J.onpointermove=at=>{ht!==null&&(xt=Math.min(1,xt+Math.abs(at.clientX-ht)/170),ht=at.clientX)},J.onpointerup=J.onpointercancel=()=>{ht=null},t.D.onkeydown=at=>{at.key===" "&&(at.preventDefault(),xt=Math.min(1,xt+.35))}),y=(at,z)=>{for(V&&(at*=1.3),xt*=Math.exp(-2.6*at),nt+=at;nt>=1/120;){if(nt-=1/120,Y%12===0){let M=V?V[Y/12]||0:Math.round(xt*100);m=M/100,B&&K.push(M)}Y++;for(let M of Mh(h,1/120,m,R))if(M[0]==="hit")Ct("clink",Math.min(1,.25+M[2]*.12)),M[2]>2&&(o.shake(Math.min(.25,M[2]*.04)),we(20)),u.visible=!1;else{let A=M[1];A.fall=0,Ct("slam",.35)}}for(let M of h)if(M.live){let A=Math.hypot(M.vx,M.vz);M.a+=(M.spin||.6)*Math.min(1,A)*at,M.g.position.set(M.x,mo/2,M.z),M.g.rotation.y=M.a}else M.fall!==void 0&&M.fall<1.2&&(M.fall+=at,M.g.position.x+=Math.sign(M.x)*1.6*at*(Math.abs(M.x)>us-.6?1:0),M.g.position.y-=(1+M.fall*7)*at,M.g.rotation.z-=Math.sign(M.x)*3*at,M.fall>.9&&(M.g.visible=!1));u.visible&&(u.position.set(R.x+Math.sin(z*26)*.32*Math.min(1,m*2),0,R.z-R.r-.32),Math.hypot(R.vx,R.vz)<.25&&(u.visible=!1)),L(Math.max(Yn+3,R.z),R.z<Yn+6),h.every(M=>!M.live||!M.vx&&!M.vz)&&!h.some(M=>M.fall!==void 0&&M.fall<.9)&&(y=null,u.visible=!1,J.onpointerdown=J.onpointermove=J.onpointerup=null,t.D.onkeydown=null,tt())}}),U=R=>{let B=If(R.h.p*20.5);R.x=0,R.z=Hn,R.vx=Math.sin(R.h.an)*B,R.vz=-Math.cos(R.h.an)*B},k=R=>new Promise(B=>{t.gone.push(()=>B(!1));let V=t.cv;_=()=>{_=null,p.visible=!1,V.onpointerdown=V.onpointermove=V.onpointerup=V.onpointercancel=null,t.D.onkeydown=null,B(!1)};let O=null,K=0,tt=0,Y=0,nt=0,ht=!1,xt=()=>Math.min(innerWidth,innerHeight)*.5;i("\u63DB\u6211","tip","\u5F80\u524D\u63A8\u6216\u5F80\u5F8C\u62C9\uFF0C\u653E\u958B\u6ED1\u51FA\u53BB");let yt=()=>{let z=Y*20.5;p.visible=Y>.06,p.children.forEach((A,G)=>{let Z=R.r+.25+G*.42;A.visible=Z<R.r+z*.4,A.position.set(Math.sin(nt)*Z,.012,Hn-Math.cos(nt)*Z)});let M=ht?-.25:.7;R.g.position.set(-Math.sin(nt)*Y*M,mo/2,Hn+Math.cos(nt)*Y*M)},J=(z,M)=>{let A=Math.hypot(z,M);Y=Math.min(1,A/xt()),ht=M<0;let G=Math.abs(M);nt=G>4?Math.max(-.22,Math.min(.22,(ht?z:-z)/Math.max(40,G)*.42)):0,G<=4&&(Y=0),yt(),Y>.06&&i(`\u529B\u9053 ${Math.round(Y*100)}`,"tip")},at=()=>{if(p.visible=!1,Y<.12){Y=0,yt(),i("\u518D\u6ED1\u9577\u4E00\u9EDE","tip");return}V.onpointerdown=V.onpointermove=V.onpointerup=V.onpointercancel=null,t.D.onkeydown=null,_=null,R.h={an:+nt.toFixed(5),p:+Y.toFixed(5)},U(R),we(15),B(!0)};V.onpointerdown=z=>{if(!(O!==null&&!z.isPrimary)){O=z.pointerId,K=z.clientX,tt=z.clientY;try{V.setPointerCapture(O)}catch{}}},V.onpointermove=z=>{z.pointerId===O&&J(z.clientX-K,z.clientY-tt)},V.onpointerup=V.onpointercancel=z=>{z.pointerId===O&&(O=null,at())},t.D.onkeydown=z=>{if(z.target.closest("button"))return;let M=z.key;if(M==="ArrowDown")Y=Math.min(1,Y+.02);else if(M==="ArrowUp")Y=Math.max(0,Y-.02);else if(M==="ArrowLeft")nt=Math.max(-.22,nt-.008);else if(M==="ArrowRight")nt=Math.min(.22,nt+.008);else return M===" "||M==="Enter"?(z.preventDefault(),at()):void 0;z.preventDefault(),yt(),i(`\u529B\u9053 ${Math.round(Y*100)}`,"tip")}}),H=async R=>{if(i(`${ue(s(c))} \u51FA\u624B`,"tip"),await le(850),!t.alive)return!1;let B=r[f][1],V=yt=>Math.hypot(yt.x,yt.z-Yn),O=h.filter(yt=>yt!==R&&yt.live&&V(yt)<_h).sort((yt,J)=>V(yt)-V(J))[0],K=0,tt=Yn,Y=0;O&&O.s===0?(K=O.x,tt=O.z,Y=3.4):O&&(K=(O.x>0?-1:1)*.7);let nt=Math.hypot(K,Hn-tt),ht=If(nt+Y+as()*B*.75),xt=Math.atan2(K,Hn-tt)+as()*B*.022;return R.vx=Math.sin(xt)*ht,R.vz=-Math.cos(xt)*ht,!0},et=async(R,B)=>{i("\u5C0D\u65B9\u51FA\u624B","tip");let V=await j.next(B);return!V||!t.alive||(i(""),R.h=V.h,U(R),await C(R,!1,V.w),!t.alive)?!1:(V.c.forEach((O,K)=>{let tt=h[K];tt&&(tt.x=O[0],tt.z=O[1],tt.vx=tt.vz=0,tt.live!==!!O[2]&&(tt.live=!!O[2],tt.g.visible=tt.live,tt.g.rotation.z=0),tt.live&&tt.g.position.set(tt.x,mo/2,tt.z))}),!0)},Q=()=>{y=null;for(let R of h)o.sc.remove(R.g);h=[]};async function ut(R){v=R||null,b=R&&R.big[1]?"jett":c,R&&(R.onEnd=()=>{_&&_()});for(let K of h)o.sc.remove(K.g);if(h=[],P[0]=P[1]=zs,Object.assign(d,{y:9,z:Yn+6,tz:Yn}),L(0,!0),g=null,x(),i("\u6ED1\u9032\u9776\u5FC3\uFF0C\u96E2\u4E2D\u5FC3\u8D8A\u8FD1\u8D8A\u597D","tip"),await le(1500),!t.alive)return;for(let K=0;K<zs*2;K++){g=R?K%2===R.seat?0:1:K%2?0:1;let tt=S(g);if(await o.load(tt.k).catch(()=>{}),L(Hn),P[g]--,x(),await le(350),!t.alive)return;if(R&&R.over)return j.left(R);if(R&&g){if(!await et(tt,R))return t.alive?j.left(R):void 0}else{if(!await(g?H(tt):k(tt))||!t.alive)return t.alive&&R?j.left(R):void 0;g&&i("");let nt=await C(tt,!g);if(!t.alive)return;R&&R.send({h:tt.h,w:nt,c:h.map(ht=>[+ht.x.toFixed(4),+ht.z.toFixed(4),ht.live?1:0]),s:go(h)})}L(0,!0);let Y=go(h);if(i(Y[0]?`\u76EE\u524D\u9818\u5148 ${Y[0]} \u5206`:Y[1]?`\u5C0D\u65B9\u9818\u5148 ${Y[1]} \u5206`:"\u9776\u4E0A\u9084\u6C92\u6709\u786C\u5E63","tip"),await le(K<zs*2-1?1150:1500),!t.alive)return}g=null,x(),i(""),R&&R.close();let B=go(h),V=B[0]>B[1],O=!B[0]&&!B[1];if(V&&(n.burst(),Ct("win")),t.card(`<div class="bw">${n.mini(V||O?l:b)}</div><h2>${O?"\u5E73\u624B":V?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86"}</h2><p>${ue(s(a))} <b>${B[0]}\uFF1A${B[1]}</b> ${ue(s(c))}</p>${R&&n.duel.tryout?"<small>\u6E2C\u8A66\u7248\u7684\u52DD\u5834\u4E0D\u6703\u8A18\u9032\u6392\u884C\u699C\u3002</small>":n.score("curl",V?1:0)}<button type="button" class="gv">${R?"\u518D\u7D04\u4E00\u5834":"\u518D\u4F86\u4E00\u5834"}</button><button type="button" class="nx2">${R?"\u627E\u5225\u4EBA\u5C0D\u6C7A":"\u63DB\u96E3\u5EA6\u6216\u5C0D\u624B"}</button>`,!0),R){Dt(".gv",t.set).onclick=()=>j.lobby(c),Dt(".nx2",t.set).onclick=()=>j.lobby();return}Dt(".gv",t.set).onclick=()=>{t.card(""),ut()},Dt(".nx2",t.set).onclick=D}let st=`\u8F2A\u6D41\u628A\u786C\u5E63\u6ED1\u5411\u9776\u5FC3\uFF0C\u4E5F\u53EF\u4EE5\u628A\u5C0D\u65B9\u649E\u958B\u3002\u6BCF\u4EBA ${zs} \u679A\uFF0C\u6700\u5F8C\u96E2\u9776\u5FC3\u8FD1\u7684\u4E00\u65B9\u5F97\u5206\u3002`,j=Ia(t,n,{g:"curl",title:"\u7AF6\u6280\u51B0\u5E63",rule:`<p>${st}</p>`,perk:"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u649E\u958B",me:()=>n.me||"",be:R=>{n.me=R,n.onMe&&n.onMe(R)},idle:()=>{o&&Q()},solo:()=>D(),ready:async R=>{a=n.me,c=R.foe,l=R.big[0]?"jett":a,o||E(),await Promise.all([o.load(l),o.load(R.big[1]?"jett":c),o.load("b")])},match:R=>ut(R)}),D=()=>{j.quit(),o&&Q(),c=je(n.hosts.filter(B=>B.no!==n.me))[0].no,wn(t,n,{title:"\u7AF6\u6280\u51B0\u5E63",text:st,top:n.duel&&(n.duel.tryout||Vx)?j.tabs(0):"",perk:"\u6BD4\u8F03\u91CD\uFF0C\u4E0D\u5BB9\u6613\u88AB\u649E\u958B",label:"\u958B\u59CB",extra:`<div class="seg" role="group" aria-label="\u96E3\u5EA6">${Object.keys(r).map(B=>`<button type="button" data-v="${B}" aria-pressed="${B===f}">${r[B][0]}</button>`).join("")}</div>`,async go(B){return a=B,l=ln(n,a),c===a&&(c=je(n.hosts.filter(V=>V.no!==a))[0].no),o||E(),await Promise.all([o.load(l),o.load(c),o.load("b")]),ut}}),j.tab();let R=Dt(".seg:not(.two)",t.set);R.onclick=B=>{let V=B.target.closest("button");V&&(f=V.dataset.v,R.querySelectorAll("button").forEach(O=>O.setAttribute("aria-pressed",String(O===V))))}};n.join?(t.card("<h2>\u7AF6\u6280\u51B0\u5E63</h2><p>\u6E96\u5099\u4E2D\u22EF\u22EF</p>"),j.online(n.join)):D()}var bh=[["\u5165\u9580",6],["\u666E\u901A",12],["\u56F0\u96E3",20],["\u5168\u54E1",30]],Hx=n=>n<60?`${n.toFixed(1)} \u79D2`:`${Math.floor(n/60)} \u5206 ${String(Math.floor(n%60)).padStart(2,"0")} \u79D2`;function Uf(n){let t=an("\u7FFB\u5E63\u914D\u5C0D");if(!t)return;t.D.classList.add("flat");let{hud:e,say:i}=t,s=document.createElement("div");s.className="prs",t.cv.replaceWith(s);let r=+(Ge("mg-pair-lv")||0),o=!1,a,l,c,f=0,h=y=>n.hosts.find(m=>m.no===y).name,p=()=>{let y=s.children.length;if(!y)return;let m=innerWidth-20,u=innerHeight-148,b=[0,1];for(let _=3;_<=15;_++){let v=Math.min(m/_,u/Math.ceil(y/_));v>b[0]+.01&&(b=[v,_])}s.style.setProperty("--s",Math.floor(Math.min(b[0],136))+"px"),s.style.gridTemplateColumns=`repeat(${b[1]},var(--s))`};addEventListener("resize",p),t.gone.push(()=>{removeEventListener("resize",p),f++});async function d(){let y=++f,m=()=>t.alive&&y===f,u=Math.min(bh[r][1],n.hosts.length),b=je(n.hosts.map(R=>R.no).filter(R=>R!==a)).slice(0,u-1).concat(a),_=je(b.concat(b)),v=[0,0],I=new Map,E=[],L=!0,P=0,x=0,S=0,C=0,U=null;t.gone.push(()=>clearInterval(U)),s.innerHTML=_.map((R,B)=>`<button type="button" data-i="${B}" aria-label="\u7B2C ${B+1} \u679A\uFF0C\u84CB\u8457" style="--d:${Math.min(B*14,700)}ms"><span><i class="bk0"><img src="${n.back}" alt=""></i><i class="fr0">${n.mini(R==="x"?a:R===a?l:R)}</i></span></button>`).join(""),p();let k=R=>s.children[R],H=R=>k(R).setAttribute("aria-label",k(R).classList.contains("up")?h(_[R]):`\u7B2C ${R+1} \u679A\uFF0C\u84CB\u8457`),et=()=>{if(o){let R=(B,V,O,K)=>`<div class="pl ${K}${P===V&&x?" cur":""}">${n.mini(O)}<span><b>${ue(h(B))}</b><small class="ct">${v[V]} \u5C0D</small></span></div>`;e.innerHTML=R(a,0,l,"")+R(c,1,c,"r"),e.firstChild.after(on())}else e.innerHTML=`<div class="cnt sm"><span><b class="tm">0.0</b><small>\u79D2</small></span><span><b>${C}<i>\uFF0F${u}</i></b><small>\u914D\u5C0D</small></span></div>`,e.append(on()),Q()},Q=()=>{let R=Dt(".tm",e);if(R&&x){let B=(performance.now()-x)/1e3;R.textContent=B<60?B.toFixed(1):`${Math.floor(B/60)}:${String(Math.floor(B%60)).padStart(2,"0")}`}},ut=(R,B)=>{k(R).classList.toggle("up",B),H(R),Ct("clink",B?.35:.12)};if(et(),await le(be?100:500),!m()||(i("\u5148\u770B\u4E00\u773C","tip"),[...s.children].forEach((R,B)=>R.classList.add("up")),await le(1100+u*60),!m())||([...s.children].forEach(R=>R.classList.remove("up")),i(""),await le(450),!m()))return;x=performance.now(),o||(U=setInterval(Q,100)),L=!1,et(),o&&i("\u63DB\u6211","tip");let st=()=>{let R=(performance.now()-x)/1e3;clearInterval(U);let B=!o||v[0]>v[1],V=o&&v[0]===v[1];setTimeout(()=>{m()&&(B&&(n.burst(),Ct("win")),t.card(`<div class="bw">${n.mini(B||V?l:c)}</div><h2>${o?V?"\u5E73\u624B":B?"\u8D0F\u4E86\uFF01":"\u9019\u5834\u8F38\u4E86":Hx(R)}</h2><p>${o?`${ue(h(a))} <b>${v[0]}\uFF1A${v[1]}</b> ${ue(h(c))}`:`${bh[r][0]}\uFF0C${u} \u5C0D\u90FD\u627E\u5230\u4E86\uFF0C\u7FFB\u4E86 ${S} \u6B21`}</p>${o?"":n.score("pair"+r,R)}<button type="button" class="gv">\u518D\u73A9\u4E00\u6B21</button><button type="button" class="nx2">\u63DB\u96E3\u5EA6</button>`,!0),Dt(".gv",t.set).onclick=()=>{t.card(""),d()},Dt(".nx2",t.set).onclick=g)},800)},j=async R=>{if(k(R).classList.contains("up")||(ut(R,!0),I.set(R,_[R]),E.push(R),E.length<2))return;L=!0,S++;let[V,O]=E;if(E=[],_[V]===_[O]){if(await le(330),!m())return;for(let K of[V,O])k(K).classList.add("ok"),I.delete(K);if(Ct("up",.7,C%12),we(15),C++,v[P]++,et(),C===u)return st();P?await D():L=!1}else{if(await le(o?950:700),!m())return;if(ut(V,!1),ut(O,!1),o)if(P=1-P,et(),P){if(i(`${ue(h(c))} \u7FFB\u5E63`,"tip"),await le(600),!m())return;await D()}else i("\u63DB\u6211","tip"),L=!1;else L=!1}},D=async()=>{if(!m())return;L=!0;let R=[.35,.5,.62,.7][r],B=[...s.children].map((Y,nt)=>nt).filter(Y=>!k(Y).classList.contains("up")),V=B.filter(Y=>I.has(Y)&&Math.random()<R),O={},K=null,tt=null;for(let Y of V){if(O[_[Y]]!==void 0){K=O[_[Y]],tt=Y;break}O[_[Y]]=Y}K===null&&(K=je(B.filter(nt=>!I.has(nt)))[0]??je(B)[0],tt=V.find(nt=>nt!==K&&_[nt]===_[K])??je(B.filter(nt=>nt!==K&&!I.has(nt)))[0]??je(B.filter(nt=>nt!==K))[0]),await le(500),m()&&(await j(K),await le(650),m()&&await j(tt))};s.onclick=R=>{let B=R.target.closest("button");!B||L||P||j(+B.dataset.i)}}let g=()=>{f++,c=je(n.hosts.filter(y=>y.no!==n.me))[0].no,wn(t,n,{title:"\u7FFB\u5E63\u914D\u5C0D",text:"\u4E00\u6B21\u7FFB\u5169\u679A\uFF0C\u628A\u4E00\u6A23\u7684\u786C\u5E63\u627E\u51FA\u4F86\u3002\u958B\u59CB\u524D\u6703\u5148\u4EAE\u4E00\u4E0B\uFF0C\u770B\u6E05\u695A\u518D\u8A18\u3002",perk:"\u81EA\u5DF1\u7684\u90A3\u4E00\u5C0D\u6703\u63DB\u6210\u96B1\u85CF\u7248\u5716\u6848",label:"\u958B\u59CB",extra:`<div class="seg two" role="group" aria-label="\u73A9\u6CD5" data-q="m"><button type="button" data-v="0" aria-pressed="${!o}">\u81EA\u5DF1\u6311\u6230</button><button type="button" data-v="1" aria-pressed="${o}">\u8DDF\u96FB\u8166\u5C0D\u6C7A</button></div><div class="seg four" role="group" aria-label="\u96E3\u5EA6" data-q="l">${bh.map(([y,m],u)=>`<button type="button" data-v="${u}" aria-pressed="${u===r}">${y}<small>${Math.min(m,n.hosts.length)} \u5C0D</small></button>`).join("")}</div>`,async go(y){return a=y,l=ln(n,a),c===a&&(c=je(n.hosts.filter(m=>m.no!==a))[0].no),Ge("mg-pair-lv",String(r)),d}}),t.set.querySelectorAll(".seg").forEach(y=>y.onclick=m=>{let u=m.target.closest("button");u&&(y.dataset.q==="m"?o=u.dataset.v==="1":r=+u.dataset.v,y.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===u))))})};g()}var Gx=.42,Wx=.1,_n=6.2,Xx=8.6;function zf(n){let t=an("\u8A31\u9858\u6C60");if(!t)return;let{hud:e,say:i}=t,s=null,r,o,a="",l=null,c,f,h,p=[],d=0,g=()=>{s=xn(t,n,{R:Gx,T:Wx,floor:-1.9,light:[-3,20,5],cone:.5,seg:56});let{sc:v,gold:I}=s;v.background.set("#05140f");let E=new Ve({color:"#2b5a49",roughness:.55,clearcoat:.35}),L=new ne({color:"#0d3529",roughness:.9}),P=new Nt(new Xe(_n,80),L);P.rotation.x=-Math.PI/2,P.position.y=-1.15,P.receiveShadow=!0,v.add(P);let x=new Nt(new Cn([[_n,-1.2],[_n,.12],[_n+.1,.3],[_n+.75,.34],[_n+.86,.2],[_n+.86,-.05],[_n+.62,-.2],[_n+.7,-1.9]].map(R=>new St(...R)),96),E);x.castShadow=x.receiveShadow=!0,v.add(x);for(let[R,B]of[[_n+.12,.33],[_n+.8,.31]]){let V=new Nt(new Me(R,.045,10,120),I);V.rotation.x=Math.PI/2,V.position.y=B,v.add(V)}for(let R=0;R<30;R++){let B=R/30*Math.PI*2,V=new Nt(new Ke(.085,16,12),I);V.position.set(Math.cos(B)*(_n+.45),.36,Math.sin(B)*(_n+.45)),v.add(V)}let S=new Qt;S.position.z=-1.4,v.add(S);let C=new Nt(new Cn([[.5,-1.2],[.42,-.2],[.62,.25],[1.35,.62],[1.62,.98],[1.56,1.02],[1.25,.78],[0,.72]].map(R=>new St(...R)),64),E);C.castShadow=C.receiveShadow=!0,S.add(C);let U=new Nt(new Me(1.59,.05,10,80),I);U.rotation.x=Math.PI/2,U.position.y=1,S.add(U);let k=ri("3",!1);k.position.y=.66,k.scale.setScalar(.92),k.rotation.y=-.2,S.add(k);let H=new rs("#ffdf9a",14,9,1.6);H.position.set(0,2.2,1.6),S.add(H);for(let R=0;R<34;R++){let B=Math.random()*6.28,V=1.9+Math.random()*(_n-2.4),O=new Nt(new $t(.2,.2,.05,24),I);O.position.set(Math.cos(B)*V,-1.1,Math.sin(B)*V),O.rotation.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.3),v.add(O)}c=new qn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},k:{value:Array.from({length:12},()=>new Ee(0,0,-99,0))},e:{value:new X}},vertexShader:"varying vec3 p;void main(){vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 p;uniform float t;uniform vec4 k[12];uniform vec3 e;
vec2 g(vec2 q){vec2 s=vec2(0.);for(int i=0;i<4;i++){float a=float(i)*1.7+.4,f=1.3+float(i)*.9;vec2 d=vec2(cos(a),sin(a));s+=d*cos(dot(q,d)*f+t*(.8+float(i)*.35))*.022;}
for(int i=0;i<12;i++){float a=t-k[i].z;if(a>0.&&a<5.){vec2 d=q-k[i].xy;float r=length(d)+.001,x=r-a*1.75;s+=d/r*sin(x*7.)*exp(-x*x*2.6)*k[i].w*exp(-a*.85)*.5;}}return s;}
void main(){vec2 s=g(p.xz);vec3 n=normalize(vec3(-s.x,1.,-s.y)),v=normalize(e-p),r=reflect(-v,n);float f=.06+.94*pow(1.-max(dot(n,v),0.),4.);vec3 sky=mix(vec3(.02,.085,.065),vec3(.10,.27,.21),smoothstep(0.,.9,r.y));vec3 l=normalize(vec3(-.35,.8,-.55));float sp=pow(max(dot(r,l),0.),110.)*1.6+pow(max(dot(r,normalize(vec3(.5,.7,-.5))),0.),220.)*1.3;float d=length(p.xz-vec2(0.,-1.4));vec3 c=mix(vec3(.02,.15,.115),sky,f*.8+.15)+vec3(1.,.82,.5)*(sp+.10*exp(-d*.55)+length(s)*.32);gl_FragColor=vec4(c,.62+f*.3+sp*.3);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});let et=new Nt(new Xe(_n+.02,96),c);et.rotation.x=-Math.PI/2,et.renderOrder=2,v.add(et);let Q=220,ut=new Float32Array(Q*3).fill(-99),st=new Be;st.setAttribute("position",new Qe(ut,3));let j=new gi(st,new ii({color:"#d9f3e4",size:.075,transparent:!0,opacity:.9,depthWrite:!1,blending:Bn}));j.frustumCulled=!1,j.renderOrder=3,v.add(j),h={q:Array(Q).fill(null),i:0,go(R,B,V,O=1,K=.02){be&&(V=Math.min(V,8));for(let tt=0;tt<V;tt++){let Y=Math.random()*6.28,nt=(.4+Math.random()*1.3)*O;this.q[this.i]=[Math.cos(Y)*nt,(1.6+Math.random()*2.6)*O,Math.sin(Y)*nt],ut.set([R,K,B],this.i*3),this.i=(this.i+1)%Q}},tick(R){this.q.forEach((B,V)=>{if(B){B[1]-=9*R;for(let O=0;O<3;O++)ut[V*3+O]+=B[O]*R;ut[V*3+1]<0&&(this.q[V]=null,ut[V*3+1]=-99)}}),st.attributes.position.needsUpdate=!0}},f=s.mk(),s.fit=(R,B)=>{let V=Math.tan(R.fov*Math.PI/360);if(B<1){let O=Math.max(17.5,4.1/(V*B));R.position.set(0,O*.66,.4+O*.75),R.lookAt(0,.5,.4)}else R.position.set(0,8.4,14.2),R.lookAt(0,.6,.6)};let D=0;s.each=(R,B)=>{if(c.uniforms.t.value=B,c.uniforms.e.value.copy(s.cam.position),h.tick(R),D-=R,D<0){D=.09;let V=Math.random()*6.28;h.go(Math.cos(V)*1.55,-1.4+Math.sin(V)*1.55,1,.32,.98),Math.random()<.25&&y(Math.cos(V)*1.8,-1.4+Math.sin(V)*1.8,.1)}l&&l(R,B)}},y=(v,I,E)=>{let L=c.uniforms;L.k.value[d].set(v,-I,L.t.value,E),L.k.value[d].y=I,d=(d+1)%12},m=()=>{e.innerHTML=`<div class="ask"><small>\u6211\u7684\u9858\u671B</small><b>${ue(a)}</b></div>`,e.append(on())},u=()=>{m(),f.visible=!0,f.wear(o),i("\u5C0D\u8457\u6C60\u5B50\u5F80\u4E0A\u6ED1\uFF0C\u628A\u786C\u5E63\u6295\u51FA\u53BB","tip","\u6ED1\u5F97\u8D8A\u5FEB\uFF0C\u6C34\u9762\u8DF3\u8D8A\u591A\u4E0B");let v=new X(0,2.55,Xx-.4);l=(C,U)=>{f.position.set(0,v.y+Math.sin(U*1.7)*.07,v.z),f.rotation.set(1,Math.sin(U*.9)*.3,0)};let I=null,E=0,L=0,P=[],x=t.cv,S=()=>{x.onpointerdown=x.onpointermove=x.onpointerup=x.onpointercancel=null,t.D.onkeydown=null};x.onpointerdown=C=>{I=C.pointerId,E=C.clientX,L=C.clientY,P=[[performance.now(),E,L]]},x.onpointermove=C=>{C.pointerId===I&&(P.push([performance.now(),C.clientX,C.clientY]),P.length>9&&P.shift())},x.onpointercancel=()=>{I=null},x.onpointerup=C=>{if(C.pointerId!==I)return;I=null,P.push([performance.now(),C.clientX,C.clientY]);let U=P[P.length-1],k=P.find(st=>U[0]-st[0]<130)||P[0],H=Math.max(16,U[0]-k[0]),et=(k[2]-U[2])/H/innerHeight*1e3,Q=U[1]-E,ut=L-U[2];if(ut<30){i("\u5F80\u4E0A\u6ED1\uFF0C\u628A\u786C\u5E63\u6295\u51FA\u53BB","tip");return}S(),b(Math.max(.05,Math.min(1,et/3.2)),Math.max(-.32,Math.min(.32,Math.atan2(Q,ut)*.6)))},t.D.onkeydown=C=>{(C.key===" "||C.key==="Enter")&&!C.repeat&&!C.target.closest("button")&&(C.preventDefault(),S(),b(.4+Math.random()*.6,(Math.random()-.5)*.3))}};async function b(v,I){i(""),we(12);let E=Math.max(0,Math.min(9,Math.floor(v*6.2+Math.random()*2.6-.5))),L=I||(Math.random()-.5)*.1,P=[],x=f.position.x,S=f.position.z,C=E?3.1:4.6+v,U=[Math.sin(L*2.2),-Math.cos(L*2.2)],k=f.position.clone();for(let K=0;K<=E;K++){let tt=x+U[0]*C,Y=S+U[1]*C;if(Math.hypot(tt,Y+1.4)<2.1){let nt=tt>=0?1:-1;tt=nt*2.3,U=[nt*.55,-.83]}if(Math.hypot(tt,Y)>_n-.6){let nt=(_n-.8)/Math.hypot(tt,Y);tt*=nt,Y*=nt;let ht=Math.hypot(tt,Y),xt=[tt/ht,Y/ht],yt=U[0]*xt[0]+U[1]*xt[1];U=[U[0]-1.7*yt*xt[0],U[1]-1.7*yt*xt[1]]}P.push([tt,Y]),x=tt,S=Y,C=Math.max(.75,C*.76)}let H=0,et=0,Q=k.y,ut=k.x,st=k.z,j=.62;if(await new Promise(K=>{t.gone.push(K),l=tt=>{et=Math.min(1,et+tt/j);let Y=P[H],nt=H?Math.max(.22,1.05*Math.pow(.8,H)):1.1;f.position.set(ut+(Y[0]-ut)*et,Q*(1-et)+nt*4*et*(1-et),st+(Y[1]-st)*et),f.rotation.set(.22*(H<E?1:1+et*2),f.rotation.y+19*tt,.1),et===1&&(y(Y[0],Y[1],H<E?.5:1),h.go(Y[0],Y[1],H<E?14:46,H<E?.75:1.25),Ct(H<E?"up":"slam",H<E?.55:.4,H),H<E&&(Ct("clink",.2),i(`${H+1} \u4E0B`,"good")),we(H<E?10:25),[ut,st]=Y,Q=0,et=0,j=Math.max(.2,H?j*.86:.44),H++===E&&(l=null,K()))}}),!t.alive)return;let D=P[P.length-1],R=0,B=f;f=s.mk(o),f.visible=!1,p.push(B),l=K=>{R=Math.min(1,R+K/1.5),B.position.set(D[0]+Math.sin(R*7)*.12,-1.07*R,D[1]),B.rotation.set(Math.sin(R*8)*.5*(1-R),B.rotation.y+2*K*(1-R),0),R===1&&(l=null)};let V=document.createElement("p");V.className="wsh",V.setAttribute("aria-hidden","true");let O=new X(D[0],.2,D[1]).project(s.cam);V.style.left=Math.max(90,Math.min(innerWidth-90,(O.x+1)/2*innerWidth))+"px",V.style.top=(1-O.y)/2*innerHeight+"px",V.innerHTML=[...a].map((K,tt)=>`<span style="--i:${tt};--r:${(Math.random()-.5).toFixed(2)}">${ue(K)}</span>`).join(""),t.D.append(V),setTimeout(()=>V.remove(),5200),i(E?`\u8DF3\u4E86 ${E} \u4E0B`:"\u64B2\u901A\uFF01",E>4?"good":""),E>4&&(n.burst(),Ct("win",.6)),await le(be?900:3e3),t.alive&&(i("\u9858\u671B\u6295\u9032\u6C60\u5B50\u88E1\u4E86","mid"),t.set.hidden=!1,t.set.innerHTML=`<div class="bx2 low"><p>${E?`\u786C\u5E63\u5728\u6C34\u9762\u8DF3\u4E86 <b>${E}</b> \u4E0B`:"\u786C\u5E63\u76F4\u63A5\u6C89\u4E0B\u53BB\u4E86\uFF0C\u6ED1\u5FEB\u4E00\u9EDE\u6703\u8DF3\u8D77\u4F86"}</p>${n.score("wish",E)}<button type="button" class="gv">\u518D\u6295\u4E00\u679A</button><button type="button" class="nx2">\u63DB\u4E00\u500B\u9858\u671B</button></div>`,Dt(".gv",t.set).onclick=()=>{t.card(""),u()},Dt(".nx2",t.set).onclick=()=>{t.card(""),_()})}let _=()=>{l=null,wn(t,n,{title:"\u8A31\u9858\u6C60",text:"\u5BEB\u4E0B\u9858\u671B\uFF0C\u628A\u81EA\u5DF1\u7684\u786C\u5E63\u6295\u9032\u6C60\u5B50\u3002\u9858\u671B\u53EA\u6709\u81EA\u5DF1\u770B\u5F97\u5230\uFF0C\u4E0D\u6703\u5B58\u4E0B\u4F86\u3002",extra:'<div class="who"><input type="text" maxlength="30" placeholder="\u4F8B\u5982\uFF1A\u9019\u500B\u6708\u5834\u5834\u6EFF\u5718" aria-label="\u6211\u7684\u9858\u671B" autocomplete="off"></div>',perk:"\u6295\u9032\u53BB\u66F4\u6709\u4EFD\u91CF",label:"\u8A31\u9858",first(v){return a=Dt("input",t.set).value.trim(),a||(v.textContent="\u8ACB\u5148\u5BEB\u4E0B\u9858\u671B\u3002"),!!a},async go(v){return r=v,o=ln(n,v),s||g(),await Promise.all([s.load(o),s.load("b")]),u}}),Dt("input",t.set).onkeydown=v=>{v.key==="Enter"&&!v.isComposing&&(v.preventDefault(),Dt(".gv",t.set).click())}};_()}var xo=new X;function Zn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;xo.copy(t),xo[i]=0,xo.normalize();let c=.5*o/(o+a),f=1-xo.angleTo(n)/l;return Math.sign(xo[e])===1?f*c:a/(o+a)+c+c*(1-f)}var Ns=class extends te{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new X,l=new X,c=new X(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,d=f.length/6,g=new X,y=.5/s;for(let m=0,u=0;m<f.length;m+=3,u+=2)switch(a.fromArray(f,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),f[m+0]=c.x*Math.sign(a.x)+l.x*r,f[m+1]=c.y*Math.sign(a.y)+l.y*r,f[m+2]=c.z*Math.sign(a.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),p[u+0]=Zn(g,l,"z","y",r,i),p[u+1]=1-Zn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),p[u+0]=1-Zn(g,l,"z","y",r,i),p[u+1]=1-Zn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),p[u+0]=1-Zn(g,l,"x","z",r,t),p[u+1]=Zn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),p[u+0]=1-Zn(g,l,"x","z",r,t),p[u+1]=1-Zn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),p[u+0]=1-Zn(g,l,"x","y",r,t),p[u+1]=1-Zn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),p[u+0]=Zn(g,l,"x","y",r,t),p[u+1]=1-Zn(g,l,"y","x",r,e);break}}};var $e={x:22,z:17},ci=.5,Fs=.12,qx=7.3,vo=(n,t,e,i,s,r,o=.5)=>[-1,1].flatMap(a=>[-1,1].map(l=>[n+"\u8173",t+a*(i/2-o),e+l*(s/2-o),o,o,0,r])),yo=[["\u6C99\u767C",0,-13.5,16,6.4,1.5,4.4],["\u6C99\u767C\u80CC",0,-15.8,16,1.8,1.5,8.4],["\u6C99\u767C\u624B",-7.3,-13.5,1.5,6.4,1.5,6],["\u6C99\u767C\u624B",7.3,-13.5,1.5,6.4,1.5,6],...vo("\u6C99\u767C",0,-13.5,16,6.4,1.5),["\u55AE\u6905",14.6,-8,7,7,1.4,4.2],["\u55AE\u6905\u80CC",17.4,-8,1.5,7,1.4,8],["\u55AE\u6905\u624B",14.6,-10.9,7,1.2,1.4,5.6],["\u55AE\u6905\u624B",14.6,-5.1,7,1.2,1.4,5.6],...vo("\u55AE\u6905",14.6,-8,7,7,1.4),["\u8336\u51E0",0,-2.6,9.6,4.8,3,3.4],...vo("\u8336\u51E0",0,-2.6,9.6,4.8,3),["\u96FB\u8996\u6AC3",0,15,15,3.6,.62,4.2],["\u96FB\u8996",0,15.6,11.5,.5,4.2,10.8],...vo("\u96FB\u8996\u6AC3",0,15,15,3.6,.62,.7),["\u77EE\u6AC3",20.2,7,3.4,9,.62,6],...vo("\u77EE\u6AC3",20.2,7,3.4,9,.62,.6),["\u66F8\u6AC3",-20.2,-7,3.4,11,0,15],["\u908A\u684C",20,-15,3.4,3.4,4.8,5.2],["\u908A\u684C\u67F1",20,-15,.7,.7,0,4.8],["\u908A\u684C\u5E95",20,-15,2.2,2.2,0,.2],["\u76C6\u683D",-19.6,-15,3,3,0,3],["\u7ACB\u71C8",10.4,-15.2,1.9,1.9,0,.3],["\u7ACB\u71C8\u67F1",10.4,-15.2,.3,.3,.3,12],["\u7D19\u7BB1",-18.8,12.6,.2,5.2,0,4],["\u7D19\u7BB1",-16.2,10.1,5.4,.2,0,4],["\u7D19\u7BB1",-16.2,15.1,5.4,.2,0,4],["\u7D19\u7BB1",-16.2,12.6,5.4,5.2,4,4.2],["\u66F8",11.8,12.8,3.4,2.6,0,.75],["\u66F8",12,12.7,2.8,2.1,.75,1.4],["\u62D6\u978B",-11.9,-13,1.5,3.4,0,.6],["\u62D6\u978B",-9.9,-12.7,1.5,3.4,0,.6]].map(([n,t,e,i,s,r,o])=>({n,x0:t-i/2,x1:t+i/2,z0:e-s/2,z1:e+s/2,y0:r,y1:o})),Sn=[{n:"\u6C99\u767C\u5E95\u4E0B",x:0,z:-13.5,w:16.4,d:6.8,a:[-5.5,-7],b:[5.5,-7],f:[0,-1]},{n:"\u55AE\u6905\u5E95\u4E0B",x:14.8,z:-8,w:7.6,d:7.4,a:[7.6,-9.6],b:[7.6,-6.4],f:[1,0]},{n:"\u8336\u51E0\u5E95\u4E0B",x:0,z:-2.6,w:10,d:5.2,a:[-3,3.2],b:[3,3.2],f:[0,-1]},{n:"\u96FB\u8996\u6AC3\u5E95\u4E0B",x:0,z:15,w:15.4,d:4,a:[-5.5,9.9],b:[5.5,9.9],f:[0,1]},{n:"\u77EE\u6AC3\u5E95\u4E0B",x:20.2,z:7,w:3.8,d:9.4,a:[15,4.4],b:[15,9.6],f:[1,0]},{n:"\u7D19\u7BB1\u88E1\u9762",x:-16.2,z:12.6,w:5.8,d:5.6,a:[-10.4,12],b:[-10.4,13.2],f:[-1,0]},{n:"\u908A\u684C\u5E95\u4E0B",x:20,z:-15,w:3.8,d:3.8,a:[14.6,-14.6],b:[15.4,-13.6],f:[1,0]}],Cr=n=>Sn.findIndex(t=>Math.abs(n.x-t.x)<t.w/2&&Math.abs(n.z-t.z)<t.d/2&&n.y<1),Th=(n,t,e,i)=>t>n.x0-i&&t<n.x1+i&&e>n.z0-i&&e<n.z1+i,Oi=(n,t,e,i=.3)=>{let s=99;for(let r of yo)r.y0>e+.01&&Th(r,n,t,i)&&(s=Math.min(s,r.y0-e));return s};function Rr(n,t){let e=1,i=[t[0]-n[0],t[1]-n[1],t[2]-n[2]];for(let s of yo){let r=0,o=e,a=!0;for(let[l,c,f]of[[0,s.x0,s.x1],[1,s.y0,s.y1],[2,s.z0,s.z1]]){if(Math.abs(i[l])<1e-6){if(n[l]<c||n[l]>f){a=!1;break}continue}let h=(c-n[l])/i[l],p=(f-n[l])/i[l];if(h>p&&([h,p]=[p,h]),r=Math.max(r,h),o=Math.min(o,p),r>o){a=!1;break}}a&&r<e&&(e=r)}return e}var $x=7.6,Yx=3,Zx=6.4,Kx=18,Nf=.24,Va=(n,t)=>({x:n,z:t,y:0,vx:0,vy:0,vz:0,stand:0,h:Fs,face:1,flip:0,air:!1,yaw:0,roll:0,noise:0,still:0,near:null,big:1});function ka(n,t,e=0,i=0,s=0,r=!1){n.noise=0;let o=Oi(n.x,n.z,n.y)<2*ci*n.big+.04;n.flip>0&&(n.flip=Math.max(0,n.flip-t),s=0);let a=Math.hypot(e,i)||1,l=s>.72&&!o,c=l?$x*(n.fast?1.08:1):Yx*Math.min(1,s*1.5),f=n.air?2.2:l?6:9,h=1-Math.exp(-f*t);n.vx+=((s?e/a*c:0)-n.vx)*h,n.vz+=((s?i/a*c:0)-n.vz)*h;let p=Math.hypot(n.vx,n.vz);n.stand+=((l||p>4&&!o?1:0)-n.stand)*(1-Math.exp(-(o?30:11)*t)),o&&n.stand<.5&&(n.stand=0),n.h=Fs+(2*ci*n.big-Fs)*(n.stand>.4?1:0),r&&!n.air&&!n.flip&&(n.vy=Zx,n.air=!0),n.vy-=Kx*t,n.y+=n.vy*t,n.x+=n.vx*t,n.z+=n.vz*t;let d=ci*.86*n.big,g=0;for(let y=0;y<2;y++)for(let m of yo){if(n.y>=m.y1-Nf||n.y+n.h<=m.y0)continue;let u=Math.max(m.x0,Math.min(n.x,m.x1)),b=Math.max(m.z0,Math.min(n.z,m.z1)),_=n.x-u,v=n.z-b,I=Math.hypot(_,v);if(!(I>=d)){if(m.y0>.4&&n.y<m.y0&&n.h>1&&n.vy>0&&I<.01){n.y=m.y0-n.h,n.vy=0;continue}if(I>.001){n.x=u+_/I*d,n.z=b+v/I*d;let E=(n.vx*_+n.vz*v)/I;E<0&&(n.vx-=E*_/I,n.vz-=E*v/I)}else{let E=[[n.x-m.x0,-1,0],[m.x1-n.x,1,0],[n.z-m.z0,0,-1],[m.z1-n.z,0,1]].sort((L,P)=>L[0]-P[0])[0];n.x+=E[1]*(E[0]+d),n.z+=E[2]*(E[0]+d)}}}n.x=Math.max(-$e.x+d,Math.min($e.x-d,n.x)),n.z=Math.max(-$e.z+d,Math.min($e.z-d,n.z));for(let y of yo)Th(y,n.x,n.z,d*.5)&&(y.y1<=n.y+Nf+Math.max(0,-n.vy*t)?g=Math.max(g,y.y1):n.vy>0&&y.y0>=n.y&&n.y+n.h>y.y0&&(n.vy=0,n.y=y.y0-n.h));if(n.y<=g?(n.air&&n.vy<-3&&(n.noise=Math.max(n.noise,.8),n.land=!0),n.y=g,n.vy=0,n.air=!1):n.y>g+.05&&(n.air=!0),p>.3&&(s||p>1)){let m=Math.atan2(n.vx,n.vz)-n.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),n.turn=m,n.yaw+=m*(1-Math.exp(-14*t))}else n.turn=0;return n.roll+=p*t/(ci*n.big),n.stand>.5&&p>4&&!n.air&&(n.noise=Math.max(n.noise,.55)),n.still=p<.35?n.still+t:0,n}var Ae=$e.x*2,Fi=$e.z*2,Bf=(n,t,e)=>{let i=new Uint8Array(Ae*Fi);for(let s=0;s<Ae;s++)for(let r=0;r<Fi;r++){let o=s-$e.x+.5,a=r-$e.z+.5;i[r*Ae+s]=Math.abs(o)>$e.x-n||Math.abs(a)>$e.z-n||yo.some(l=>l.y0<e&&l.y1>t&&Th(l,o,a,n))?1:0}return i},jx=n=>{let t=Math.floor(6+$e.z)*Ae+Math.floor(5+$e.x),e=new Uint8Array(Ae*Fi),i=[t];for(e[t]=1;i.length;){let s=i.pop(),r=s%Ae,o=Math.floor(s/Ae);for(let[a,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=r+a,f=o+l,h=f*Ae+c;c<0||f<0||c>=Ae||f>=Fi||n[h]||e[h]||(e[h]=1,i.push(h))}}return n.map((s,r)=>s||!e[r]?1:0)},Qx=jx(Bf(1.9,.7,11)),Ff=Bf(.55,.3,.5),Ba=(n,t)=>[Math.max(0,Math.min(Ae-1,Math.floor(n+$e.x))),Math.max(0,Math.min(Fi-1,Math.floor(t+$e.z)))],Of=(n,t,e)=>{let[i,s]=Ba(t,e);if(!n[s*Ae+i])return[t,e];let r=null,o=1e9;for(let a=0;a<Ae*Fi;a++)if(!n[a]){let l=a%Ae-$e.x+.5,c=Math.floor(a/Ae)-$e.z+.5,f=(l-t)**2+(c-e)**2;f<o&&(o=f,r=[l,c])}return r},Jx=(n,t,e)=>{let i=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.ceil(i*2);for(let r=0;r<=s;r++){let[o,a]=Ba(t[0]+(e[0]-t[0])*r/(s||1),t[1]+(e[1]-t[1])*r/(s||1));if(n[a*Ae+o])return!1}return!0};function Sh(n,t,e,i,s){let r=Of(n,t,e),o=Of(n,i,s),[a,l]=Ba(...r),[c,f]=Ba(...o),h=l*Ae+a,p=f*Ae+c,d=new Float32Array(Ae*Fi).fill(1e9),g=new Int32Array(Ae*Fi).fill(-1),y=[h];d[h]=0;let m=v=>Math.hypot(v%Ae-c,Math.floor(v/Ae)-f);for(;y.length;){let v=0;for(let P=1;P<y.length;P++)d[y[P]]+m(y[P])<d[y[v]]+m(y[v])&&(v=P);let I=y.splice(v,1)[0];if(I===p)break;let E=I%Ae,L=Math.floor(I/Ae);for(let P=-1;P<2;P++)for(let x=-1;x<2;x++){if(!P&&!x)continue;let S=E+P,C=L+x;if(S<0||C<0||S>=Ae||C>=Fi||n[C*Ae+S]||n[L*Ae+S]||n[C*Ae+E])continue;let U=C*Ae+S,k=d[I]+Math.hypot(P,x);k<d[U]-1e-6&&(d[U]>1e8&&y.push(U),d[U]=k,g[U]=I)}}if(g[p]<0&&p!==h)return[];let u=[];for(let v=p;v!==h&&v>=0;v=g[v])u.unshift([v%Ae-$e.x+.5,Math.floor(v/Ae)-$e.z+.5]);u.length&&(u[u.length-1]=o);let b=[],_=r;for(let v=0;v<u.length;){let I=v;for(let E=u.length-1;E>v;E--)if(Jx(n,_,u[E])){I=E;break}b.push(u[I]),_=u[I],v=I+1}return b}var Dn=(n,t)=>n+Math.random()*(t-n),Oa=(n,t,e)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n))*e,Eh=(n,t)=>({x:n,z:t,yaw:Math.PI/2,head:0,v:0,st:"look",t:1.2,way:[],m:0,see:!1,hunt:null,last:null,zone:null,vac:!1,vt:0,hx:0,hz:0,suck:!1,cd:{vac:24,sit:18},nag:0,camp:Sn.map(()=>0),time:0,ev:[]}),tv=n=>1+Math.min(.7,n/260);function kf(n,t,e=27){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s);if(r>e||n.st==="sit"&&r>9)return 0;let o=Math.atan2(i,s)-n.yaw-n.head,a=Math.abs(Math.atan2(Math.sin(o),Math.cos(o)));if(a>.95&&r>2.6||n.st==="vac"&&a>.5&&r>5)return 0;let l=t.y+t.h*.75;return Rr([n.x,qx,n.z],[t.x,l,t.z])>.985?1:0}var li=(n,t,e)=>{n.way=Sh(Qx,n.x,n.z,t,e)},fs=(n,t,e)=>{if(!n.way.length)return n.v+=(0-n.v)*Math.min(1,t*8),!0;let[i,s]=n.way[0],r=i-n.x,o=s-n.z,a=Math.hypot(r,o);if(a<.35)return n.way.shift(),!n.way.length;let l=Math.atan2(r,o),c=Math.abs(Math.atan2(Math.sin(l-n.yaw),Math.cos(l-n.yaw)));n.yaw=Oa(n.yaw,l,1-Math.exp(-6*t)),n.v+=(e*(c>1?.25:1)-n.v)*Math.min(1,t*5);let f=Math.min(a,n.v*t);return n.x+=r/a*f,n.z+=o/a*f,!1},Ne=(n,t,e=0)=>{n.st=t,n.t=e,t!=="vac"&&(n.suck=!1),n.ev.push(t)};function Ah(n,t,e,i,s=18){if(n.time<4||n.see||!["walk","look","sit"].includes(n.st)||Math.hypot(t-n.x,e-n.z)>(n.st==="sit"?s*.5:s))return 0;n.fool=(n.fool||0)+1;let r=n.fool>2.4;return r&&(n.fool=0),n.last=r?[i.x,i.z]:[t,e],n.way=[],Ne(n,"hear",.9),r?2:1}var wh=16;function Vf(n,t,e,i=[]){n.time+=t,n.fool=Math.max(0,(n.fool||0)-t/14);let s=tv(n.time),r=Math.hypot(e.x-n.x,e.z-n.z),o=Cr(e);for(let d=0;d<Sn.length;d++)n.camp[d]=Math.max(0,n.camp[d]+(d===o?t:-t*.35));for(let d in n.cd)n.cd[d]-=t;!n.spot||Math.hypot(e.x-n.spot[0],e.z-n.spot[1])>4?n.spot=[e.x,e.z,0]:n.spot[2]+=t,["walk","look","sit"].includes(n.st)&&n.time>9&&(o>=0&&n.camp[o]>wh/s?(n.zone=o,n.cd.vac=30/s,n.way=[],li(n,17.4,-1.2),Ne(n,"fetch")):o<0&&n.spot[2]>wh*1.3/s&&!(n.nag>0)&&(n.last=[e.x,e.z],n.way=[],n.nag=6,Ne(n,"hear",.9))),n.nag-=t;let a=kf(n,e)||(o<0&&n.spot[2]>wh*2/s&&r<13&&Oi(e.x,e.z,e.y,.1)>=6?1:0);n.see=!!a;let l=n.st==="chase"||n.st==="grab";if(a){let d=e.still>.4?.42:e.stand>.5?1.15:.6,g=e.face<0?.55:1;n.m=Math.min(1,n.m+t*(n.time<9?.3:1.5)*s*Math.max(.28,Math.min(1.2,1.3-r/20))*d*g)}else n.m=Math.max(0,n.m-t*(l?.12:.32));let c=(n.st==="fetch"||n.vac)&&n.zone===o&&n.st!=="back";if(n.st!=="chase"&&n.st!=="spot"&&n.st!=="grab"&&!c&&n.m>=1?(n.by=0,n.hunt=e,n.vac=!1,n.last=[e.x,e.z],n.way=[],Ne(n,"spot",.75)):(n.st==="walk"||n.st==="look"||n.st==="sit")&&n.time>9&&e.noise&&r<(n.st==="sit"?6:e.noise>.7?13:9.5)&&!a?(n.last=[e.x,e.z],n.way=[],Ne(n,"hear",.9)):(n.st==="walk"||n.st==="look")&&n.m>.4&&a&&(n.last=[e.x,e.z],n.way=[],Ne(n,"hear",.7)),(n.st==="walk"||n.st==="look")&&n.time>14){for(let d of i)if(!d.gone&&!d.cover&&Math.hypot(d.x-n.x,d.z-n.z)<11&&kf(n,d)){n.hunt=d,n.last=[d.x,d.z],n.t2=6,Ne(n,"grab",0);break}}let f=(d,g,y=5)=>{n.yaw=Oa(n.yaw,Math.atan2(d-n.x,g-n.z),1-Math.exp(-y*t))};n.t-=t;let h=0,p=()=>{let d=n.camp.reduce((u,b,_)=>b>n.camp[u]?_:u,0),g=Math.random();if(n.cd.vac<0&&(n.camp[d]>16||g<.4)){n.zone=n.camp[d]>5?d:Math.floor(Math.random()*Sn.length),n.cd.vac=30/s,li(n,17.4,-1.2),Ne(n,"fetch");return}if(n.cd.sit<0&&g>.72){n.cd.sit=48,li(n,(Math.random()<.5?-1:1)*3.2,-7.6),Ne(n,"tosit");return}if(n.time<9){li(n,Dn(10,14),Dn(4,8)),Ne(n,"walk");return}let y=Dn(-19,19),m=Dn(-10,13);Math.random()<Math.min(.55,.22+n.time/400)&&(y=e.x+Dn(-7,7),m=e.z+Dn(-7,7)),li(n,y,m),Ne(n,"walk")};switch(n.st){case"walk":h=Math.sin(n.time*1.3)*.5,fs(n,t,5.4*s)&&Ne(n,"look",Dn(1.6,2.8));break;case"look":n.v=0,h=Math.sin(n.time*2.2)*.95,n.t<0&&p();break;case"hear":n.v=0,f(...n.last,4),n.t<0&&(li(n,...n.last),Ne(n,"check"));break;case"check":(fs(n,t,6.2*s)||Math.hypot(n.last[0]-n.x,n.last[1]-n.z)<3.4)&&(n.way=[],Ne(n,"look",2.2));break;case"spot":n.v=0,f(e.x,e.z,9),n.last=[e.x,e.z],n.t<0&&(n.t2=0,n.rt=0,Ne(n,"chase"));break;case"chase":{let d=Oi(e.x,e.z,e.y,.1)<6;if(a&&!(d&&(r<4.5||n.v<3))?(n.last=[e.x,e.z],n.t2=0):n.t2+=t,n.rt-=t,n.rt<0&&(n.rt=.3,li(n,...n.last)),(fs(n,t,Math.min(8.6,7.2*s))||r<3)&&f(...n.last,8),n.by=r<11&&!d&&a&&n.v<3?(n.by||0)+t:0,(r<2.3||n.by>(r<4.8?.6:1.8))&&!d&&a&&e.y<5)return"hand";if(n.t2>1.8){n.way=[],n.m=.2;let g=Cr(e);g>=0&&(n.camp[g]>7||n.cd.vac<18&&Math.random()<.5)?(n.zone=g,n.cd.vac=30/s,li(n,17.4,-1.2),n.ev.push("lost"),Ne(n,"fetch")):(n.ev.push("lost"),Ne(n,"look",2.6))}break}case"grab":{let d=n.hunt;n.t2-=t,n.rt=(n.rt||0)-t,n.rt<0&&(n.rt=.3,li(n,d.x,d.z)),fs(n,t,6.8*s);let g=Math.hypot(d.x-n.x,d.z-n.z);d.cover||n.t2<0||d.gone?(n.way=[],Ne(n,"look",1.6)):g<2.3&&(d.gone=!0,n.way=[],n.ev.push(["got",d]),Ne(n,"bend",1.3));break}case"bend":n.v=0,n.t<0&&Ne(n,"look",1);break;case"fetch":if(fs(n,t,5.8*s)){n.vac=!0;let d=Sn[n.zone];n.pt=0,li(n,...d.a),Ne(n,"carry")}break;case"carry":fs(n,t,5.4*s)&&(n.vt=0,n.arm=3.4,Ne(n,"vac",9));break;case"vac":{let d=Sn[n.zone],g=o===n.zone;n.vt+=t;let y=Math.min(1,n.vt/8.5),m=(1-Math.cos(y*Math.PI*2))/2,u=(P,x,S)=>Math.max(Math.min(P,x),Math.min(Math.max(P,x),S)),b=g?u(d.a[0],d.b[0],e.x):d.a[0]+(d.b[0]-d.a[0])*m,_=g?u(d.a[1],d.b[1],e.z):d.a[1]+(d.b[1]-d.a[1])*m,v=Math.hypot(b-n.x,_-n.z)||1,I=Math.min(v,(g?4.2:6)*t);n.x+=(b-n.x)/v*I,n.z+=(_-n.z)/v*I,n.v=1;let E=g?Math.atan2(e.x-n.x,e.z-n.z):Math.atan2(d.f[0],d.f[1]);n.yaw=Oa(n.yaw,E,1-Math.exp(-(g?3:7)*t));let L=g?Math.min(12,Math.hypot(e.x-n.x,e.z-n.z)):4.6+Math.sin(n.vt*3.1)*1.7;n.arm+=Math.max(-5*t,Math.min((2.2+n.vt*.25)*s*t,L-n.arm)),n.suck=!0,n.t<0&&(!g||n.vt>22)&&(n.suck=!1,n.camp[n.zone]=0,li(n,17.4,-1.2),Ne(n,"back"));break}case"back":fs(n,t,5.4*s)&&(n.vac=!1,Ne(n,"look",1.4));break;case"tosit":fs(n,t,5)&&Ne(n,"sit",Dn(7,11));break;case"sit":n.v=0,n.yaw=Oa(n.yaw,0,1-Math.exp(-5*t)),h=Math.sin(n.time*.7)*.3,n.t<0&&Ne(n,"look",1.2);break}if(n.head+=(h-n.head)*(1-Math.exp(-6*t)),n.vac){let d=n.st==="vac"?n.arm:3.4;if(n.hx=n.x+Math.sin(n.yaw)*d,n.hz=n.z+Math.cos(n.yaw)*d,n.reach=d,n.suck){let g=n.hx-e.x,y=n.hz-e.z,m=Math.hypot(g,y);if(m<4.4&&e.y<1.5){let u=30*(1-m/4.4);if(e.vx+=g/m*u*t,e.vz+=y/m*u*t,e.pull=1-m/4.4,m<.95)return"vac"}else e.pull=0}else e.pull=0}else e.pull=0;return null}var Hf=(n,t)=>{let e=Sn[t%Sn.length],i=Va(e.x+Dn(-1,1)*e.w*.3,e.z+Dn(-1,1)*e.d*.25);return Object.assign(i,{k:n,way:[],t:Dn(4,16),cover:!0,gone:!1})};function Gf(n,t,e){if(n.gone)return;if(n.cover=Oi(n.x,n.z,n.y,.1)<6,n.t-=t,n.hurt>0){n.hurt-=t,ka(n,t);return}let i=e.hunt===n&&e.st==="grab";if(i&&!n.run){n.run=!0;let a=Sn.map(l=>[Math.hypot(l.x-n.x,l.z-n.z),l]).sort((l,c)=>l[0]-c[0])[0][1];n.way=Sh(Ff,n.x,n.z,a.x,a.z)}if(i||(n.run=!1),!n.way.length&&n.t<0&&!e.suck){n.t=Dn(9,22);let a=Sn[Math.floor(Math.random()*Sn.length)];n.way=Sh(Ff,n.x,n.z,a.x+Dn(-.35,.35)*a.w,a.z+Dn(-.3,.3)*a.d)}let s=0,r=0,o=0;n.way.length&&(s=n.way[0][0]-n.x,r=n.way[0][1]-n.z,Math.hypot(s,r)<.5?n.way.shift():o=n.run?.9:.6),ka(n,t,s,r,o)}var _o=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new tn(i);return s.colorSpace=ge,s.anisotropy=8,s};function Wf(n,t){let e=(x,S={})=>new ne({color:x,roughness:.8,...S}),i=e("#5b3622",{roughness:.55}),s=e("#33201a",{roughness:.6}),r=e("#1f6450",{roughness:.95}),o=e("#2a7a62",{roughness:.95}),a=e("#a5492f",{roughness:.95}),l=e("#bb5a3c",{roughness:.95}),c=e("#ecdcb8"),f=e("#0c1f19",{roughness:.35}),h=e("#2f7a50",{roughness:.7,side:2}),p=e("#b88a55",{roughness:.95,side:2}),d=new Qt;n.add(d);let g=(x,S,C,U,k,H=d)=>{let et=new Nt(x,S);return et.position.set(C,U,k),et.castShadow=et.receiveShadow=!0,H.add(et),et},y=(x,S,C,U,k,H,et,Q=0,ut=d)=>g(Q?new Ns(U,et-H,k,3,Q):new te(U,et-H,k),x,S,(H+et)/2,C,ut),m=(x,S,C,U,k,H,et,Q=24)=>g(new $t(k,H,et,Q),x,S,C,U),u=_o(1024,1024,(x,S)=>{for(let C=0;C<8;C++){let U=C*397%700;for(let k=-1;k<2;k++){let H=U+k*700;x.fillStyle=`hsl(${22+(C*7+k*5)%6},${40+C*13%9}%,${26+(C*5+k*3+9)%5*1.7}%)`,x.fillRect(C*128,H,128,700);for(let et=0;et<26;et++){x.strokeStyle=`rgba(${et%2?"20,8,2":"230,170,110"},.10)`,x.lineWidth=1+Math.random()*2,x.beginPath();let Q=C*128+Math.random()*128;x.moveTo(Q,H),x.bezierCurveTo(Q+6,H+230,Q-6,H+460,Q+3,H+700),x.stroke()}x.fillStyle="rgba(12,5,2,.75)",x.fillRect(C*128,H,128,3)}x.fillStyle="rgba(12,5,2,.75)",x.fillRect(C*128,0,3,S)}});u.wrapS=u.wrapT=ni,u.repeat.set(3,2.4);let b=new Nt(new Je($e.x*2,$e.z*2),new ne({map:u,roughness:.42,metalness:.05}));b.rotation.x=-Math.PI/2,b.receiveShadow=!0,d.add(b);let _=_o(1024,680,(x,S,C)=>{x.fillStyle="#7d2f24",x.fillRect(0,0,S,C);for(let[k,H,et]of[[22,"#e2b862",10],[46,"#e2b862",3],[78,"#1f5a47",26]])x.strokeStyle=H,x.lineWidth=et,x.strokeRect(k,k,S-k*2,C-k*2);x.save(),x.translate(S/2,C/2);for(let k=0;k<36;k++)x.rotate(Math.PI/18),x.fillStyle=k%2?"rgba(226,184,98,.8)":"rgba(236,220,184,.22)",x.beginPath(),x.moveTo(-5,-92),x.lineTo(0,-190),x.lineTo(5,-92),x.fill();x.strokeStyle="#e2b862",x.lineWidth=5;for(let k of[80,205])x.beginPath(),x.arc(0,0,k,0,7),x.stroke();x.restore();let U=x.getImageData(0,0,S,C);for(let k=0;k<U.data.length;k+=4){let H=(Math.random()-.5)*30;U.data[k]+=H,U.data[k+1]+=H,U.data[k+2]+=H}x.putImageData(U,0,0)}),v=new Nt(new te(18,.05,12),[c,c,new ne({map:_,roughness:1}),c,c,c]);v.position.set(0,.012,-2),v.receiveShadow=!0,d.add(v);let I=_o(512,1024,(x,S,C)=>{x.fillStyle="#1b4b3c",x.fillRect(0,0,S,C),x.strokeStyle="rgba(226,184,98,.13)",x.lineWidth=3;for(let U=-1;U<9;U++)for(let k=0;k<4;k++){x.save(),x.translate(k*128+(U%2?64:0)+32,U*82+40);for(let H of[38,28,18])x.beginPath(),x.arc(0,0,H,Math.PI,0),x.stroke();x.restore()}x.fillStyle="#3d251a",x.fillRect(0,690,S,C-690),x.fillStyle="#e2b862",x.fillRect(0,684,S,7),x.strokeStyle="rgba(0,0,0,.45)",x.lineWidth=6,x.strokeRect(34,740,S-68,190),x.strokeStyle="rgba(226,184,98,.3)",x.lineWidth=2,x.strokeRect(42,748,S-84,174),x.fillStyle="#28170f",x.fillRect(0,968,S,56)});I.wrapS=ni;let E=(x,S,C,U)=>{let k=I.clone();k.needsUpdate=!0,k.repeat.set(x/11,1);let H=new Nt(new Je(x,22),new ne({map:k,roughness:.9}));H.position.set(S,11,C),H.rotation.y=U,H.receiveShadow=!0,d.add(H)};E(44,0,-17,0),E(44,0,17,Math.PI),E(34,-22,0,Math.PI/2),E(34,22,0,-Math.PI/2);{let x=new Nt(new Je(44,34),e("#14382d"));x.rotation.x=Math.PI/2,x.position.y=22,d.add(x)}let L=(x,S,C,U,k,H=.5,et=t)=>{for(let Q of[-1,1])for(let ut of[-1,1])m(et,x+Q*(C/2-H),k/2,S+ut*(U/2-H),H*.5,H*.36,k,14)};L(0,-13.5,16,6.4,1.5),y(r,0,-13.5,15.6,6.4,1.5,2.7,.18);for(let x of[-3.3,3.3])y(o,x,-12.7,6.5,4.7,2.6,4.4,.5);y(r,0,-15.8,15.8,1.7,1.5,8.4,.5);for(let x of[-3.4,3.4])y(o,x,-14.7,6.5,1.2,4.2,7.7,.5);for(let x of[-7.3,7.3])y(r,x,-13.5,1.5,6.4,1.5,6,.6);y(l,5,-13.4,2.6,.9,4.4,7,.4).rotation.set(-.3,-.3,.1),y(c,-5.2,-13.5,2.4,.9,4.4,6.8,.4).rotation.set(-.3,.35,-.08),L(14.6,-8,7,7,1.4),y(a,14.6,-8,6.8,7,1.4,2.6,.18),y(l,13.9,-8,5.4,4.6,2.5,4.2,.45),y(a,17.4,-8,1.5,6.8,1.4,8,.6);for(let x of[-10.9,-5.1])y(a,14.5,x,6.7,1.2,1.4,5.6,.5);L(0,-2.6,9.6,4.8,3,.5,i),y(i,0,-2.6,9.6,4.8,3,3.4,.12),y(t,0,-2.6,9.7,4.9,3.12,3.2),m(c,2.6,3.85,-2.4,.55,.42,.9);{let x=g(new Me(.28,.08,10,24),c,3.2,3.85,-2.4);x.rotation.y=0}y(f,-2.2,-2.9,1.1,2.6,3.4,3.62,.1),L(0,15,15,3.6,.62,.7),y(i,0,15,15,3.6,.62,4.2,.1);for(let x of[-5,0,5])y(s,x,13.17,4.4,.08,1,3.8),g(new Ke(.16,14,10),t,x,2.4,13.05);y(f,0,15.6,11.5,.5,4.6,10.8,.15),y(t,0,15.6,3,1.4,4.2,4.4);{let x=_o(512,280,(C,U,k)=>{let H=C.createRadialGradient(256,140,20,256,140,300);H.addColorStop(0,"#2d6f5a"),H.addColorStop(1,"#071a15"),C.fillStyle=H,C.fillRect(0,0,U,k),C.fillStyle="#e9c878",C.font="900 44px serif",C.textAlign="center",C.fillText("MURDER GENTLE",256,155)}),S=new Nt(new Je(11,5.7),new ne({map:x,emissive:"#fff",emissiveMap:x,emissiveIntensity:.7,roughness:.3}));S.position.set(0,7.7,15.33),S.rotation.y=Math.PI,d.add(S)}L(20.2,7,3.4,9,.62,.6),y(i,20.2,7,3.4,9,.62,6,.1);for(let x of[4.9,9.1])for(let S of[1,3.4])y(s,18.47,x,.08,3.7,S,S+2.1),g(new Ke(.15,14,10),t,18.37,S+1.05,x);y(s,-21.7,-7,.3,11,0,15);for(let x of[-12.4,-1.6])y(i,-20.2,x,3.4,.3,0,15);for(let x of[0,3.6,7.2,10.8,14.7])y(i,-20.2,-7,3.4,11,x,x+.4);{let S=new yr(new te(1,1,1),new ne({roughness:.75}),100),C=new Ze,U=["#7d2f24","#1f5a47","#c99b46","#22384a","#d9c69c","#4a2b3c"].map(H=>new ee(H)),k=0;for(let H=0;H<4;H++){let et=-12.1;for(;et<-2.2&&k<100;){let Q=.28+k*37%10/22,ut=2+k*53%10/9;(k*7+H)%11!==3?(C.position.set(-19.9,H*3.6+.4+ut/2,et+Q/2),C.scale.set(2.2,ut,Q*.93),C.updateMatrix(),S.setMatrixAt(k,C.matrix),S.setColorAt(k,U[(k*5+H)%6])):(C.scale.setScalar(0),C.updateMatrix(),S.setMatrixAt(k,C.matrix)),et+=Q,k++}}S.count=k,S.castShadow=!0,d.add(S)}m(i,20,2.4,-15,.3,.38,4.8),m(t,20,.1,-15,1.1,1.15,.2,36),m(i,20,5,-15,1.7,1.7,.4,40);let P=new Qt;P.position.set(20,5.2,-15),P.rotation.y=-.75,d.add(P);{let x=e("#e39a86",{roughness:.3});g(new Ke(1,28,20),x,0,1.15,0,P).scale.set(.95,.85,1.15);let C=m(x,0,0,0,.34,.38,.4);P.add(C),C.position.set(0,1.1,1.2),C.rotation.x=Math.PI/2;for(let U of[-1,1]){g(new Ke(.09,12,8),f,U*.36,1.42,.93,P),g(new Ke(.06,10,8),f,U*.13,1.1,1.41,P);let k=g(new ns(.24,.42,14),x,U*.45,1.98,.5,P);k.rotation.z=-U*.35;for(let H of[-.55,.55]){let et=m(x,0,0,0,.2,.18,.5);P.add(et),et.position.set(U*.45,.25,H)}}g(new te(.14,.05,.75),f,0,1.99,-.05,P)}m(c,-19.6,1.5,-15,1.5,1.1,3,32),m(s,-19.6,2.95,-15,1.35,1.35,.1,32);for(let x=0;x<11;x++){let S=x*2.4,C=g(new Ke(1,14,8),h,-19.6+Math.cos(S)*(.7+x*.09),5+x%5*1.15,-15+Math.sin(S)*(.6+x*.05));C.scale.set(.75,1.9,.12),C.rotation.set(Math.sin(S)*.6,-S,-Math.cos(S)*.6)}m(h,-19.6,4.6,-15,.09,.12,3.6,8),m(t,10.4,.15,-15.2,.9,.95,.3,36),m(t,10.4,6,-15.2,.12,.12,12,12);{let x=g(new $t(1.1,1.9,2.6,36,1,!0),e("#f3dca6",{emissive:"#ffcf80",emissiveIntensity:.9,side:2}),10.4,12.4,-15.2);x.castShadow=!1;let S=new rs("#ffce85",160,30,2);S.position.set(10.4,11,-14),n.add(S)}y(p,-18.8,12.6,.15,5.2,0,4);for(let x of[10.1,15.1])y(p,-16.2,x,5.4,.12,0,4);y(p,-16.2,12.6,5.4,5.2,4,4.12);for(let[x,S]of[[9.5,.9],[15.7,-.9]]){let C=y(p,-13,x,1.6,.1,0,4);C.rotation.y=S}{let x=_o(256,128,C=>{C.fillStyle="#b88a55",C.fillRect(0,0,256,128),C.fillStyle="#4b2d14",C.font="900 44px sans-serif",C.textAlign="center",C.fillText("\u4E0D\u8981\u6253\u958B",128,78)}),S=new Nt(new Je(4,2),new ne({map:x,roughness:.95}));S.position.set(-16.2,2.1,10.02),S.rotation.y=Math.PI,d.add(S)}y(e("#22384a"),11.8,12.8,3.4,2.6,.1,.65),y(c,11.85,12.8,3.3,2.45,.02,.6);{let x=y(e("#7d2f24"),12,12.7,2.8,2.1,.75,1.4,.04);x.rotation.y=.12}for(let[x,S,C]of[[-11.9,-13,.08],[-9.9,-12.7,-.1]]){let U=new Qt;U.position.set(x,0,S),U.rotation.y=C,d.add(U),y(s,0,0,1.4,3.3,0,.22,.1,U),g(new Ke(1,20,12,0,6.3,0,1.57),o,0,.2,-.75,U).scale.set(.72,.62,.9)}return y(s,-21.9,5,.3,7.4,0,15),y(i,-21.75,5,.3,6.4,0,14.4),g(new Ke(.35,18,12),t,-21.3,6.6,7.4),y(e("#4d5b3a",{roughness:1}),-18.7,5,3.6,5,0,.05),y(f,21.6,-1.2,.6,1.6,0,.3),y(f,21.8,-1.2,.3,.8,0,8),{g:d,pig:P}}function Xf(n){let t=new Qt,e=new Qt,i=new ne({color:"#a8432f",roughness:.35}),s=new ne({color:"#14231e",roughness:.4}),r=new ne({color:"#cfd6d2",metalness:.9,roughness:.3}),o=(f,h,p,d,g,y)=>{let m=new Nt(f,h);return m.position.set(p,d,g),m.castShadow=!0,y.add(m),m};o(new Ns(3.4,.55,1.3,3,.2),i,0,.42,0,e),o(new te(3.1,.16,1.1),s,0,.13,.05,e),o(new te(3.2,.08,.1),n,0,.45,.64,e);let a=o(new $t(.17,.17,1,14),r,0,0,0,t),l=o(new $t(.62,.62,2,24),i,0,0,0,t),c=o(new $t(.64,.64,.3,24),n,0,0,0,t);return t.add(e),t.head=e,t.tube=a,t.body=l,t.cap=c,t}var qf=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n/2);let i=new tn(e);return i.colorSpace=ge,i},ev=new X(0,1,0),nv=new X(0,0,1);function $f(n,t){let e=new Qt;n.add(e);let i=new xi,s=[],r=new Map,o=new vr(new Es({map:qf(128,(E,L)=>{E.translate(L,L);let P=E.createRadialGradient(0,0,2,0,0,L);P.addColorStop(0,"#fffbe6"),P.addColorStop(.35,"#ffc655"),P.addColorStop(1,"rgba(255,110,30,0)"),E.fillStyle=P,E.beginPath();for(let x=0;x<18;x++){let S=x*Math.PI/9,C=x%2?L*.38:L*(x%4?.72:1);E.lineTo(Math.cos(S)*C,Math.sin(S)*C)}E.fill()}),transparent:!0,depthWrite:!1,blending:Bn}));o.visible=!1,e.add(o);let a=0,l=Array.from({length:6},()=>{let E=new Nt(new $t(.045,.02,1.5,8),new nn({color:"#ffe9a8"}));return E.visible=!1,e.add(E),E}),c=qf(64,(E,L)=>{E.translate(L,L),E.fillStyle="rgba(226,184,98,.55)",E.beginPath();for(let P=0;P<14;P++){let x=P*Math.PI/7,S=L*(P%2?.62:.95);E.lineTo(Math.cos(x)*S,Math.sin(x)*S)}E.fill(),E.fillStyle="#120b07",E.beginPath(),E.arc(0,0,L*.45,0,7),E.fill()}),f=new nn({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),h=new Xe(.17,16),p=Array.from({length:40},()=>{let E=new Nt(h,f);return E.visible=!1,e.add(E),E}),d=0,g=0,y=90,m=new Float32Array(y*3).fill(-50),u=Array.from({length:y},()=>[0,0,0,0]),b=new Be;b.setAttribute("position",new Qe(m,3));let _=new gi(b,new ii({color:"#ffd27a",size:.13,transparent:!0,depthWrite:!1,blending:Bn}));_.frustumCulled=!1,e.add(_);let v=0,I=(E,L,P=12)=>{for(let x=0;x<P;x++){let S=v++%y;m[S*3]=E.x,m[S*3+1]=E.y,m[S*3+2]=E.z;let C=2+Math.random()*4;u[S]=[L.x*C+(Math.random()-.5)*4,L.y*C+Math.random()*3,L.z*C+(Math.random()-.5)*4,.35+Math.random()*.3]}};return{fire(E,L,P,x){i.set(E,L),i.far=60;let S=null;for(let[et,Q]of[[t.g,"room"],...P]){let ut=i.intersectObject(et,!0).find(st=>st.object.visible);ut&&(!S||ut.distance<S.h.distance)&&(S={h:ut,k:Q})}let C=S?S.h.point.clone():E.clone().addScaledVector(L,40),U=E.distanceTo(C),k=l[g++%l.length];k.quaternion.setFromUnitVectors(ev,L),k.scale.y=Math.min(1,U/1.6),k.visible=!0,o.position.copy(E),o.material.rotation=Math.random()*6.28,a=.09;let H=S&&S.h.face?S.h.face.normal.clone().transformDirection(S.h.object.matrixWorld):L.clone().negate();H.dot(L)>0&&H.negate();for(let et=s.length;et--;)s[et].m===k&&s.splice(et,1);s.push({m:k,from:E.clone(),dir:L.clone(),L:U,d:0,done(){if(S){if(I(C,H,S.k==="room"?12:18),S.k==="room"){let et=p[d++%p.length];et.position.copy(C).addScaledVector(H,.012),et.quaternion.setFromUnitVectors(nv,H),et.visible=!0;let Q=S.h.object;!Q.isInstancedMesh&&Q.geometry.type!=="PlaneGeometry"&&!r.has(Q)&&r.set(Q,{p:Q.position.clone(),t:0,d:L.clone()})}x(S.k,C)}}})},tick(E){a>0&&(a-=E,o.visible=a>0,o.scale.setScalar(.7+a*9));for(let P=s.length;P--;){let x=s[P];x.d+=E*75,x.d>=x.L?(x.m.visible=!1,s.splice(P,1),x.done()):x.m.position.copy(x.from).addScaledVector(x.dir,Math.max(.4,x.d-.4))}for(let[P,x]of r)x.t+=E,x.t>.4?(P.position.copy(x.p),r.delete(P)):P.position.copy(x.p).addScaledVector(x.d,Math.sin(x.t*48)*.1*(1-x.t/.4));let L=!1;for(let P=0;P<y;P++){let x=u[P];x[3]<=0||(L=!0,x[3]-=E,x[1]-=14*E,m[P*3]+=x[0]*E,m[P*3+1]=Math.max(.03,m[P*3+1]+x[1]*E),m[P*3+2]+=x[2]*E,x[3]<=0&&(m[P*3+1]=-50))}L&&(b.attributes.position.needsUpdate=!0)},clear(){s.length=0;for(let E of[...l,...p])E.visible=!1;for(let[E,L]of r)E.position.copy(L.p);r.clear()}}}var Ha=n=>Oi(n.x,n.z,n.y,.1)>=6,Mo=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),Ga={x:0,z:-2.6},Yf={open:()=>({text:"\u5728\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9\u5F85\u6EFF 30 \u79D2",need:30,time:60,step:(n,t,e)=>{Ha(e.C)&&(n.n+=t)},off:n=>Ha(n.C)?"":"\u8981\u5230\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9"}),shoot:()=>({text:"\u958B\u706B\u6253\u4E2D\u5176\u4ED6\u786C\u5E63 3 \u6B21",need:3,time:30,step:(n,t,e)=>{n.n+=e.hits},at:n=>{let t=n.pals.filter(e=>!e.gone).sort((e,i)=>Mo(e,n.C)-Mo(i,n.C))[0];return t&&["\u786C\u5E63",t.x,t.z]}}),lap:()=>({text:"\u7E5E\u8336\u51E0\u8DD1\u4E00\u5708",need:100,time:25,a:null,sum:0,unit:"%",step:(n,t,e)=>{let i=e.C.x-Ga.x,s=e.C.z-Ga.z;if(!(Math.hypot(i,s)<11&&!(Math.abs(i)<4.8&&Math.abs(s)<2.4))){n.a=null;return}let o=Math.atan2(i,s);n.a!==null&&(n.sum+=Math.atan2(Math.sin(o-n.a),Math.cos(o-n.a))),n.a=o,n.n=Math.max(n.n,Math.abs(n.sum)/(Math.PI*2)*100)},at:()=>["\u8336\u51E0",Ga.x,Ga.z]}),go:n=>{let t=Sn.map((s,r)=>[r,Mo(s,n.C)]).filter(s=>s[1]>13&&s[0]!==Cr(n.C)),e=t[Math.floor(Math.random()*t.length)][0],i=Sn[e];return{text:`\u8DD1\u5230${i.n}`,need:1,time:e===3||e===4?24:18,off:s=>(e===3||e===4)&&Mo(i,s.C)<9&&Cr(s.C)!==e?"\u653E\u6162\u624D\u6ED1\u5F97\u9032\u53BB":"",step:(s,r,o)=>{Cr(o.C)===e&&(s.n=1)},at:()=>[i.n.slice(0,-2),i.x,i.z]}},flip:()=>({text:"\u5728\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9\u7FFB\u9762 5 \u6B21",need:5,time:20,was:0,step:(n,t,e)=>{e.C.flip>n.was&&Ha(e.C)&&n.n++,n.was=e.C.flip},off:n=>Ha(n.C)?"":"\u8981\u5230\u6C92\u6709\u906E\u853D\u7684\u5730\u65B9"}),near:()=>({text:"\u5230\u5091\u7279\u8173\u908A\u5F85 3 \u79D2",need:3,time:30,step:(n,t,e)=>{Mo(e.J,e.C)<6.5&&(n.n+=t)},at:n=>["\u5091\u7279",n.J.x,n.J.z]})};function Zf(){let n=20,t=null,e="",i=[],s="";return{get now(){return t},hits:0,force(r){s=r,t=null,n=0},tick(r,o,a,l,c){let f={C:o,J:a,pals:l,hits:this.hits};if(this.hits=0,!t){if(n-=r,n>0||a.st==="chase"||a.st==="spot")return"";let h=Object.keys(Yf).filter(y=>y!==e&&(y!=="shoot"||l.filter(m=>!m.gone).length>1)&&(y!=="near"||c>60)),p=h.filter(y=>!i.includes(y)),d=p.length?p:h,g=s||d[Math.floor(Math.random()*d.length)];return s="",e=g,p.length||(i.length=0),i.push(g),t={...Yf[g](f),kind:g,n:0},t.left=t.time,"new"}return t.left-=r,t.step(t,r,f),t.tip=t.off?t.off(f):"",t.goal=t.at?t.at(f):null,t.n>=t.need-1e-6?(t=null,n=12+Math.random()*8,"done"):t.left<=0?"fail":""}}}var iv=3.6,sv=.26,Kf=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),Un=n=>n*n*(3-2*n),xe=(n,t,e)=>n+(t-n)*e,jf=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=128;let i=e.getContext("2d");i.font="900 118px sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineWidth=14,i.strokeStyle="#071a15",i.strokeText(n,64,68),i.fillStyle=t,i.fillText(n,64,68);let s=new tn(e);s.colorSpace=ge;let r=new vr(new Es({map:s,depthTest:!1,transparent:!0}));return r.scale.setScalar(2.6),r.visible=!1,r},Qf=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function Jf(n){let t=an("\u786C\u5E63\u751F\u5B58\u6230");if(!t)return;t.D.classList.add("esc");let{hud:e,say:i,D:s}=t,r=dt=>(n.hosts.find(At=>At.no===dt)||{}).name||"",o=null,a,l,c=null,f,h=null,p,d,g=[],y=!1,m=null,u=0,b=0,_=.3,v=5,I=0,E=null,L=[0,0],P=!1,x={},S=0,C=0,U=0,k=0,H=0,et=0,Q,ut,st=null,j=0,D=null,R=0,B=!1,V=null,O=-9,K=null,tt=new X,Y=new X,nt=new fn,ht=new fn,xt=new X(1,0,0),yt=new X(0,1,0),J=new X(0,0,1),at=new X,z=new X,M=new X,A=ch("roll"),G=ch("vac");t.gone.push(()=>{A.stop(),G.stop()});let Z=(dt,At,bt,Et)=>{let Pt=At.stand,Jt=At.big||1,jt=Pt*(Math.PI/2-.2-Math.max(-.3,Math.min(.3,(At.turn||0)*.5)));dt.quaternion.setFromAxisAngle(yt,At.yaw).multiply(nt.setFromAxisAngle(J,jt)).multiply(ht.setFromAxisAngle(yt,-bt)).multiply(nt.setFromAxisAngle(xt,Et)),dt.position.set(At.x,At.y+xe(Fs/2,ci*Jt*Math.sin(Math.max(.2,jt)),Pt)+(At.hop||0),At.z)},$=()=>{o=xn(t,n,{R:ci,T:Fs,floor:-.03,light:[4,42,10],cone:.62,seg:64});let{sc:dt,gold:At}=o;o.spot.color.set("#ffe2b4"),o.spot.intensity*=1.25,o.spot.shadow.mapSize.set(2048,2048),o.spot.shadow.normalBias=.04,dt.environmentIntensity=.95,dt.add(new ss("#ffeccb","#8a5a38",1.5));{let bt=new Sa("#ffd9a0",.9);bt.position.set(-6,3,9),dt.add(bt)}o.room=Wf(dt,At),D=$f(dt,o.room),p=ri("w",!1),p.scale.setScalar(iv);{let bt=new Nt(new $t(.44,.44,2.9,12),new nn({colorWrite:!1,depthWrite:!1}));bt.position.y=1.45,p.add(bt)}dt.add(p),d=Xf(At),dt.add(d),Q=jf("!","#ff6a4a"),ut=jf("?","#ffe08a"),dt.add(Q,ut),o.fit=(bt,Et)=>{bt.fov=Et<1?64:50},o.each=bt=>{u+=bt,m&&m(bt),y&&ft(bt),D.tick(bt),W(bt)}},W=dt=>{if(!h)return;let At=p.parts,bt=Math.min(1,h.v/3.4);S+=h.v*dt*.95;let Et=Math.sin(S);At.legs[0].rotation.x=-Et*.75*bt,At.legs[1].rotation.x=Et*.75*bt;let Pt=h.vac?1:0;At.arms[0].rotation.x=xe(Et*.6*bt,-.75,Pt)-H*1.1,At.arms[1].rotation.x=xe(-Et*.6*bt,-.75,Pt)-H*1.1;let Jt=h.st==="vac"?.24:0;At.up.rotation.x+=(Jt+H*.95-At.up.rotation.x)*(1-Math.exp(-7*dt)),At.up.rotation.z=Et*.05*bt,At.head.rotation.y=h.head,At.head.rotation.x=.16-H*.3;let jt=h.st==="sit"?1:0;h.up=(h.up||0)+(jt-(h.up||0))*(1-Math.exp(-5*dt));for(let Ht of At.legs)Ht.rotation.x-=h.up*1.35;p.position.set(h.x,Math.abs(Math.cos(S))*.22*bt+h.up*4.05,h.z-h.up*5.3),p.rotation.y=h.yaw;let de=Math.floor(S/Math.PI);if(de!==C){C=de;let Ht=c?Math.hypot(c.x-h.x,c.z-h.z):12;bt>.4&&Ht<26&&(Ct("step",.9*(1-Ht/30),1),Ht<8&&y&&o.shake(.05*(1-Ht/8)))}for(let[Ht,fe]of[[Q,h.st==="spot"||h.st==="chase"],[ut,h.st==="hear"||h.st==="check"]])Ht.visible=fe,Ht.position.set(h.x,12.4+Math.sin(u*9)*.18,h.z);if(h.vac){let Ht=h.reach||3.4;d.position.set(h.hx,0,h.hz),d.rotation.y=h.yaw;let fe=Math.min(-.7,-Ht+2.4),he=M.set(0,1,fe);F(d.tube,0,.4,-.4,0,he.y,he.z),F(d.body,0,1,fe,0,3.7,-Ht+1.5),d.cap.position.set(0,3.75,-Ht+1.5),d.head.position.y=h.suck?Math.abs(Math.sin(u*38))*.04:0}else d.position.set(20.6,0,-1.2),d.rotation.y=Math.PI/2,F(d.tube,0,.4,0,0,4,.6),F(d.body,0,4,.6,0,6.4,.75),d.cap.position.set(0,6.4,.75);let qt=c?Math.hypot(h.hx-c.x,h.hz-c.z):20;G.set(h.vac&&(h.suck||h.st==="carry")&&(y||m)?(h.suck?.32:.12)*Math.max(.12,1-qt/26):0,h.suck?900:520)},T=new X,w=new X,F=(dt,At,bt,Et,Pt,Jt,jt)=>{T.set(At,bt,Et),w.set(Pt,Jt,jt).sub(T);let de=w.length();dt.scale.y=dt===d.body?de/2:de,dt.position.copy(T).addScaledVector(w,.5),dt.quaternion.setFromUnitVectors(yt,w.normalize())},q=(dt,At)=>{let bt=c.y+(c.stand>.5?.75:.35),Et=Oi(c.x,c.z,c.y,.2)+c.y,Pt=5.2,Jt=.5+Math.sin(_)*Pt,jt=Math.cos(_)*Pt;Et<8&&(Jt=Math.min(Jt,Math.max(.12,Et-bt-.42)));let de=c.x-Math.sin(b)*jt,qt=c.z-Math.cos(b)*jt,Ht=bt+Jt,fe=Rr([c.x,bt,c.z],[de,Ht,qt]);for(let[he,ve,Ut]of[[c.x,de,$e.x-.4],[c.z,qt,$e.z-.4]])Math.abs(ve)>Ut&&(fe=Math.min(fe,(Math.sign(ve)*Ut-he)/(ve-he)));fe=Math.max(.2,fe*.93),v+=(fe-v)*(At?1:1-Math.exp(-(fe<v?16:3.5)*dt)),v>1&&(v=fe),at.set(xe(c.x,de,v),xe(bt,Ht,v),xe(c.z,qt,v)),z.set(c.x+Math.sin(b)*2.2,bt+.35+(Et<8?0:.5),c.z+Math.cos(b)*2.2),o.cam.position.lerp(at,At?1:1-Math.exp(-18*dt)),o.cam.lookAt(z)},it=()=>{let dt=c.y+Math.max(.12,c.h*.6);Y.set(c.x,dt,c.z),V=null;let At=.26;for(let bt of g){if(bt.gone)continue;let Et=bt.x-c.x,Pt=bt.z-c.z,Jt=Math.hypot(Et,Pt);if(Jt>28||Jt<.8)continue;let jt=Math.abs(Kf(b,Math.atan2(Et,Pt)))+Jt*.002;jt<At&&Rr([c.x,dt,c.z],[bt.x,bt.y+Math.max(.1,bt.h*.5),bt.z])>.985&&(At=jt,V=bt)}if(V)tt.set(V.x-c.x,V.y+Math.max(.06,V.h*.5)-dt,V.z-c.z).normalize();else{let bt=Math.max(-.35,Math.min(.75,(.34-_)*1.5));tt.set(Math.sin(b)*Math.cos(bt),Math.sin(bt),Math.cos(b)*Math.cos(bt))}},lt=()=>{R=sv,Ct("bang",.42),we(18),o.shake(.05),Y.addScaledVector(tt,.62*(c.big||1)),c.vx-=tt.x*2.4,c.vz-=tt.z*2.4,c.bang=!0,I=.8,D.fire(Y,tt,[[p,"jett"],...g.filter(dt=>!dt.gone).map(dt=>[dt.g,dt])],(dt,At)=>{if(t.alive)if(dt==="room")Ct("thud",.5),y&&Ah(h,At.x,At.z,c)===2&&_t("\u5091\u7279\u767C\u73FE\u8072\u97F3\u662F\u5F9E\u9019\u908A\u4F86\u7684");else if(dt==="jett"){if(Ct("clink",.25),!y)return;_t("\u5C0D\u5091\u7279\u6C92\u6709\u7528\uFF0C\u53EA\u6703\u8B93\u5091\u7279\u6709\u9EDE\u7662"),Ah(h,c.x,c.z,c,60)}else{Ct("clink",.8);let bt=Math.hypot(dt.x-c.x,dt.z-c.z)||1;dt.vx=(dt.x-c.x)/bt*9,dt.vz=(dt.z-c.z)/bt*9,dt.vy=4.6,dt.air=!0,dt.hurt=.9,dt.spin=2,dt.way=[],dt.t=0,y&&K.hits++,y&&!(K.now&&K.now.kind==="shoot")&&_t(`\u6253\u4E2D${ue(r(dt.k))}\u7684\u786C\u5E63\uFF0C\u5687\u5F97\u63DB\u5730\u65B9\u8EB2`)}})},_t=dt=>{u-O<1.6||(O=u,Mt(dt))},ft=dt=>{et+=dt;let[At,bt]=L,Et=Math.hypot(At,bt);Et||(At=(x.ArrowRight||x.d?1:0)-(x.ArrowLeft||x.a?1:0),bt=(x.ArrowUp||x.w?1:0)-(x.ArrowDown||x.s?1:0),Et=At||bt?x.Shift?.55:1:0);let Pt=Math.sin(b),Jt=Math.cos(b),jt=Pt*bt-Jt*At,de=Jt*bt+Pt*At,qt=c.air;ka(c,dt,jt,de,Et,P),c.bang&&(c.bang=!1,c.noise=1),P&&!qt&&c.air&&Ct("hop",.5),P=!1,c.land&&(c.land=!1,Ct("clink",.35),o.puff(c.x,c.z,c.y,.35)),c.pull>.02&&o.shake(.05+c.pull*.12);let Ht=Math.hypot(c.vx,c.vz);if(c.stand>.4&&(k+=Ht*dt/(ci*c.big)),c.stand>.5&&Ht>3&&!c.air?A.set(.1*Ht/7.6,700+Ht*90):A.set(Et&&Ht>.5&&!c.air?.018:0,1500),I-=dt,I<0&&Ht>1){let Ut=Kf(b,Math.atan2(c.vx,c.vz));Math.abs(Ut)<2.3&&(b+=Ut*(1-Math.exp(-1.5*Math.min(1,Ht/5)*dt)))}let fe=c.face<0?Math.PI:0;if(c.flip>0){let Ut=1-c.flip/.45;U=xe(fe?0:Math.PI,fe?Math.PI:2*Math.PI,Un(Ut)),c.hop=Math.sin(Ut*Math.PI)*.7}else U=fe,c.hop=0;Z(f,c,k,U);for(let Ut of g)if(Gf(Ut,dt,h),!Ut.gone){let cn=Math.hypot(Ut.vx,Ut.vz);Ut.sp=(Ut.sp||0)+(Ut.stand>.4?cn*dt/ci:0),Ut.spin=Math.max(0,(Ut.spin||0)-dt*2.4),Z(Ut.g,Ut,Ut.sp,Ut.spin*Math.PI*2);let De=c.x-Ut.x,hn=c.z-Ut.z,N=Math.hypot(De,hn)||.01,rt=ci*(c.big+1)*.9;if(N<rt&&Math.abs(c.y-Ut.y)<.6){let pt=((Ut.vx-c.vx)*De+(Ut.vz-c.vz)*hn)/N;Ut.x-=De/N*(rt-N),Ut.z-=hn/N*(rt-N),pt>1.2&&Ct("clink",.35),pt>0&&(Ut.vx-=De/N*pt,Ut.vz-=hn/N*pt,c.vx+=De/N*pt*.6,c.vz+=hn/N*pt*.6)}}let he=Vf(h,dt,c,g);for(let Ut of h.ev.splice(0))if(Ut==="spot")Ct("see",.5),we([40,40,40]),j++,Mt("\u88AB\u770B\u5230\u4E86\uFF0C\u5FEB\u8EB2\u8D77\u4F86\uFF01","bad");else if(Ut==="lost")Mt("\u54A6\uFF0C\u8DD1\u53BB\u54EA\u88E1\u4E86\uFF1F");else if(Ut==="carry")Mt(`\u5091\u7279\u62FF\u5438\u5875\u5668\u8981\u5438${Sn[h.zone].n.replace("\u88E1\u9762","")}`);else if(Ut==="sit")Mt("\u5091\u7279\u5750\u4E0B\u4F86\u4F11\u606F\u4E86");else if(Array.isArray(Ut)&&Ut[0]==="got"){let cn=Ut[1];Ct("lose",.35),Mt(`${ue(r(cn.k))}\u7684\u786C\u5E63\u88AB\u64BF\u8D70\u4E86`);let De=cn.g,hn=0,N=De.position.clone();cn.up=rt=>{hn+=rt*1.4,De.position.set(xe(N.x,h.x,Un(Math.min(1,hn))),xe(N.y,4,Un(Math.min(1,hn))),xe(N.z,h.z,Un(Math.min(1,hn)))),De.rotation.y+=rt*9,hn>=1&&(De.visible=!1,cn.up=null)}}for(let Ut of g)Ut.up&&Ut.up(dt);H+=((h.st==="bend"?1:0)-H)*(1-Math.exp(-8*dt)),q(dt),R-=dt,it(),B&&R<0&&lt(),Tt&&(B=Tt=!1);let ve=K.tick(dt,c,h,g,et);ve==="new"?(Ct("hop",.7),Ct("up",.5,7),we([20,40,20]),Mt("\u9650\u6642\u4EFB\u52D9","good")):ve==="done"&&(Ct("up",.6,16),Mt("\u4EFB\u52D9\u5B8C\u6210","good")),re(),he?sn(he):ve==="fail"&&sn("late")},vt=0,Tt=!1,Mt=(dt,At="")=>{clearTimeout(vt),i(dt,"tip mid "+At),vt=setTimeout(()=>i(""),2300)};t.gone.push(()=>clearTimeout(vt));let Rt=()=>{e.innerHTML='<div class="cnt et"><b>0:00</b><small>\u8EB2\u4E86\u591A\u4E45</small></div>',e.append(on()),st=st||(()=>{let Pt=document.createElement("div");return Pt.className="eui",Pt.innerHTML='<div class="alr" role="status"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16c4-7 8-10 13-10s9 3 13 10c-4 7-8 10-13 10S7 23 3 16z"/><circle cx="16" cy="16" r="4.500"/></svg><i><i></i></i><b>\u5B89\u5168</b></div><div class="tsk" hidden><small></small><b></b><span></span><i><i></i></i></div><div class="arw tg"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l11 16H9z"/></svg><b></b></div><div class="arw jt"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l11 16H9z"/></svg><b>\u5091\u7279</b></div><div class="joy"><i></i></div><div class="aim"></div><button type="button" class="ab fr"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l3 8 8-3-4 7 7 4-8 2 1 8-7-5-7 5 1-8-8-2 7-4-4-7 8 3z"/></svg><b>\u958B\u706B</b></button><button type="button" class="ab fl"><svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="20" rx="11" ry="5"/><path d="M6 11c3-6 16-7 20-1M27 4v6h-6"/></svg><b>\u7FFB\u9762</b></button><button type="button" class="ab jp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 21V5M9 12l7-7 7 7"/><path d="M6 27h20"/></svg><b>\u8DF3</b></button>',s.append(Pt),Pt})(),st.hidden=!1;let dt=Dt(".jp",st),At=Dt(".fl",st);dt.onpointerdown=Pt=>{Pt.preventDefault(),P=!0},At.onpointerdown=Pt=>{Pt.preventDefault(),Bt()};let bt=Dt(".fr",st),Et=null;bt.onpointerdown=Pt=>{Pt.preventDefault();try{bt.setPointerCapture(Pt.pointerId)}catch{}Et=[Pt.clientX,Pt.clientY],y&&(B=!0)},bt.onpointermove=Pt=>{Et&&(b-=(Pt.clientX-Et[0])*.0062,_=Math.max(-.12,Math.min(.85,_+(Pt.clientY-Et[1])*.004)),I=1.6,Et=[Pt.clientX,Pt.clientY])},bt.onpointerup=bt.onpointercancel=()=>{Et=null,Tt=!0},bt.onclick=Pt=>{!Pt.detail&&y&&(B=Tt=!0)},dt.onclick=Pt=>{Pt.detail||(P=!0)},At.onclick=Pt=>{Pt.detail||Bt()}},Bt=()=>{!y||c.flip>0||c.air||(c.face*=-1,c.flip=.45,Ct("clink",.3),Ge("mg-esc-flip")||(Ge("mg-esc-flip","1"),Mt(c.face<0?"\u6697\u9762\u671D\u4E0A\uFF0C\u6BD4\u8F03\u4E0D\u53CD\u5149":"\u4EAE\u9762\u671D\u4E0A")))},Zt="",Vt="",Kt=(dt,At,bt)=>{dt["_"+At]!==bt&&(dt["_"+At]=bt,At==="t"?dt.textContent=bt:At==="c"?dt.className=bt:dt.style[At]=bt)},re=()=>{Kt(Dt(".et b",e),"t",Qf(et));let dt=Dt(".alr",st),At=h.st,bt=At==="chase"||At==="spot"?"\u88AB\u767C\u73FE\u4E86":c.pull>.05?"\u88AB\u5438\u4F4F\u4E86\uFF0C\u5FEB\u9003":h.see&&h.m>.4?"\u5FEB\u88AB\u767C\u73FE\u4E86":h.see?"\u5091\u7279\u770B\u5F97\u5230":At==="hear"||At==="check"?"\u5091\u7279\u807D\u5230\u8072\u97F3":Oi(c.x,c.z,c.y,.1)<6?"\u8EB2\u597D\u4E86":"\u5C0F\u5FC3";Kt(dt,"c","alr "+(At==="chase"||At==="spot"||c.pull>.05?"r":h.see||At==="hear"||At==="check"?"y":"")),Kt(Dt("b",dt),"t",bt),Kt(Dt("i i",dt),"width",Math.round(h.m*100)+"%");{let Jt=Dt(".aim",st),jt=V?Math.hypot(V.x-c.x,V.z-c.z):38*Rr([c.x,c.y+.3,c.z],[c.x+tt.x*38,c.y+.3+tt.y*38,c.z+tt.z*38]);M.set(c.x,c.y+Math.max(.12,c.h*.6),c.z).addScaledVector(tt,jt).project(o.cam),Kt(Jt,"c","aim"+(V?" on":"")),Kt(Jt,"transform",`translate(${Math.round((M.x+1)/2*t.cv.clientWidth)}px,${Math.round((1-M.y)/2*t.cv.clientHeight)}px)`),Kt(Jt,"opacity",M.z<1?"1":"0")}{let Jt=Dt(".tsk",st),jt=K.now;if(Jt.hidden!==!jt&&(Jt.hidden=!jt),jt){let de=jt.unit?Math.floor(jt.n)+jt.unit:jt.need>1?`${Math.floor(jt.n)}\uFF0F${jt.need}`:"";Kt(Dt("small",Jt),"t",`\u9650\u6642\u4EFB\u52D9\u30FB\u5269 ${Math.max(0,Math.ceil(jt.left))} \u79D2`),Kt(Dt("b",Jt),"t",jt.text),Kt(Dt("span",Jt),"t",jt.tip||de),Kt(Dt("i i",Jt),"width",Math.round(jt.left/jt.time*100)+"%"),Kt(Jt,"c","tsk"+(jt.left<8?" hot":""))}}o.cam.matrixWorldInverse.copy(o.cam.matrixWorld).invert(),Ce(Dt(".jt",st),h.x,h.z,0,Math.max(.35,1.15-Math.hypot(h.x-c.x,h.z-c.z)/36));let Et=K.now&&K.now.goal,Pt=Dt(".tg",st);!Et||Et[0]==="\u5091\u7279"?Kt(Pt,"opacity","0"):(Kt(Dt("b",Pt),"t",Et[0]),Ce(Pt,Et[1],Et[2],1,1))},Ce=(dt,At,bt,Et,Pt)=>{M.set(At,Et?1:5,bt).applyMatrix4(o.cam.matrixWorldInverse);let Jt=M.z<0,jt=t.cv.clientWidth,de=t.cv.clientHeight,qt=1/Math.tan(o.cam.fov*Math.PI/360),Ht=M.x/-M.z*qt/o.cam.aspect;if(!(!Jt||Math.abs(Ht)>1.02)&&!Et){Kt(dt,"opacity","0");return}let he=Math.atan2(M.x,-M.z),ve=Math.max(-1,Math.min(1,Math.sin(he)*1.6)),Ut=Math.cos(he);Kt(dt,"opacity",String(Math.round(Pt*20)/20)),Kt(dt,"transform",`translate(${Math.round(jt/2+ve*(jt/2-38)-32)}px,${Math.round(de*(Et?.5:.46)-Ut*de*(Et?.14:.2))}px)`),Kt(Dt("svg",dt),"transform",`rotate(${Math.round(he*57.3)}deg)`)},ot=()=>{let dt=t.cv,At={};dt.onpointerdown=Et=>{if(y){try{dt.setPointerCapture(Et.pointerId)}catch{}if(!E&&Et.clientX<dt.clientWidth*.5&&Et.pointerType!=="mouse"){E={id:Et.pointerId,x:Et.clientX,y:Et.clientY};let Pt=Dt(".joy",st);Pt.classList.add("on"),Pt.style.left=Et.clientX+"px",Pt.style.top=Et.clientY+"px",Pt.firstChild.style.transform=""}else At[Et.pointerId]=[Et.clientX,Et.clientY,Et.clientX,Et.clientY]}},dt.onpointermove=Et=>{if(E&&Et.pointerId===E.id){let Pt=Et.clientX-E.x,Jt=Et.clientY-E.y,jt=Math.hypot(Pt,Jt),de=52;jt>de&&(Pt*=de/jt,Jt*=de/jt),L=jt<7?[0,0]:[Pt/de,-Jt/de];let qt=Dt(".joy",st);qt.firstChild.style.transform=`translate(${Pt}px,${Jt}px)`,qt.classList.toggle("run",jt>de*.72)}else if(At[Et.pointerId]){let Pt=At[Et.pointerId];b-=(Et.clientX-Pt[0])*.0062,_=Math.max(-.12,Math.min(.85,_+(Et.clientY-Pt[1])*.004)),I=1.6,Pt[0]=Et.clientX,Pt[1]=Et.clientY}},dt.onpointerup=dt.onpointercancel=Et=>{E&&Et.pointerId===E.id&&(E=null,L=[0,0],Dt(".joy",st).className="joy");let Pt=At[Et.pointerId];Pt&&Et.type==="pointerup"&&Et.pointerType==="mouse"&&y&&Math.hypot(Et.clientX-Pt[2],Et.clientY-Pt[3])<5&&(B=Tt=!0),delete At[Et.pointerId]};let bt=Et=>Et.key.length===1?Et.key.toLowerCase():Et.key;s.onkeydown=Et=>{if(!y)return;let Pt=bt(Et);Pt===" "?(Et.preventDefault(),Et.repeat||(P=!0)):Pt==="f"?Et.repeat||Bt():Pt==="x"?Et.repeat||(B=!0):(Pt.startsWith("Arrow")&&Et.preventDefault(),x[Pt]=!0)},s.onkeyup=Et=>{bt(Et)==="x"&&(Tt=!0),delete x[bt(Et)]},window.addEventListener("blur",Lt),t.gone.push(()=>window.removeEventListener("blur",Lt))},Lt=()=>{B=Tt=!1,x={},L=[0,0],E=null},gt=dt=>At=>new Promise(bt=>{let Et=0;m=Pt=>{Et+=Pt*1e3/dt,At(Math.min(1,Et),Pt),(Et>=1||wt)&&(At(1,Pt),m=null,bt())}}),wt=!1,Ot=async()=>{wt=!1,c=Va(-1.2,-12.8),c.big=He(l),c.k=l,h=Eh(-19,5),h.st="x",h.yaw=Math.PI/2,f.visible=!1,st&&(st.hidden=!0),e.innerHTML="";let dt=!Ge("mg-esc-intro");Ge("mg-esc-intro","1"),be&&(wt=!0),t.cv.onpointerdown=()=>{wt=!0},s.onkeydown=qt=>{(qt.key===" "||qt.key==="Enter")&&(wt=!0)},wt||i("\u5091\u7279\u56DE\u5BB6\u4E86","tip",dt?"":"\u9EDE\u4E00\u4E0B\u8DF3\u904E");let At=(qt,Ht,fe,he,ve,Ut)=>{o.cam.position.set(qt,Ht,fe),o.cam.lookAt(he,ve,Ut)};if(await gt(2600)((qt,Ht)=>{h.v=qt<1?3.6:0,h.x=xe(-19,-10,qt),At(xe(3,1,qt),1.1,xe(11,10,qt),h.x,xe(6.8,5.6,qt),h.z)}),!t.alive)return;h.v=3.6,wt||i("");let bt=[[-9.2,3.2,5.6],[-8.4,0,5],[-7.2,0,-1],[-6,0,-6.5],[-3.6,0,-10.5],[-1.2,0,-12.8]];f.visible=!0;let Et=0,Pt=qt=>{let fe=Math.min(3.9999,qt*4),he=Math.floor(fe),ve=fe-he,Ut=bt[Math.max(1,he)],cn=bt[he+1],De=bt[Math.min(5,he+2)],hn=bt[Math.min(5,he+3)],N=rt=>.5*(2*cn[rt]+(De[rt]-Ut[rt])*ve+(2*Ut[rt]-5*cn[rt]+4*De[rt]-hn[rt])*ve*ve+(3*cn[rt]-Ut[rt]-3*De[rt]+hn[rt])*ve*ve*ve);return[N(0),N(2)]};if(await gt(1100)((qt,Ht)=>{h.x=xe(-10,-6,qt);let fe=qt<.42?3.2*(1-(qt/.42)**2):Math.abs(Math.sin((qt-.42)/.58*Math.PI*1.5))*.9*(1-qt);qt>.42&&!Et&&(Et=1,wt||(Ct("clink",.9),o.puff(bt[1][0],bt[1][2],0,.5))),c.stand=1,c.yaw=2.6,c.turn=0,Z(f,{...c,x:xe(bt[0][0],bt[1][0],qt),z:xe(bt[0][2],bt[1][2],qt),y:fe},qt*14,0),At(xe(1,-2.5,Un(qt)),xe(1.1,.8,qt),xe(10,8.5,qt),f.position.x,xe(5.2,.7,Math.min(1,qt*2)),f.position.z)}),!t.alive)return;let Jt=0,jt=bt[1][0],de=bt[1][2];if(await gt(2700)((qt,Ht)=>{h.x=xe(-6,12,qt),h.v=qt<1?3.8:0;let fe=1-(1-qt)**1.7,[he,ve]=Pt(fe);Math.hypot(he-jt,ve-de)>.001&&(c.yaw=Math.atan2(he-jt,ve-de)),Jt+=Math.hypot(he-jt,ve-de)/ci,jt=he,de=ve,c.stand=qt<.9?1:1-(qt-.9)*10,c.turn=qt>.75?Math.sin(qt*46)*.5:0,Z(f,{...c,x:he,z:ve,y:0},Jt,0),wt||A.set(.09*(1-qt),900);let Ut=Math.min(1,qt*2.2);o.cam.position.lerp(M.set(he-Math.sin(c.yaw)*4,xe(1.5,.95,qt),ve-Math.cos(c.yaw)*4),1-Math.exp(-5*Ht)),o.cam.lookAt(he,.45,ve)}),A.set(0,900),!!t.alive){if(c.stand=0,c.yaw=0,c.turn=0,!wt){if(i("",""),await gt(700)(()=>{}),!t.alive)return;let qt=o.cam.position.clone();if(Ct("hop",.6),i("\u54A6\uFF1F","tip mid"),await gt(1500)(Ht=>{c.hop=Math.max(0,Math.sin(Ht*Math.PI*3))*(Ht<.67?.28:.5),Z(f,c,0,0),o.cam.position.lerpVectors(qt,M.set(c.x,.95,c.z-3),Un(Ht)),o.cam.lookAt(c.x,.35,xe(c.z,c.z+1.5,Ht))}),!t.alive)return;i("\u6211\u6703\u52D5\u4E86\uFF01","tip mid"),Ct("up",.6,12),await gt(900)(Ht=>{c.hop=Math.sin(Ht*Math.PI)*.4,Z(f,c,0,Ht*Math.PI*2),o.cam.lookAt(c.x,.35,c.z+1.5)})}c.hop=0,h.x=12,h.z=5,t.cv.onpointerdown=null}},Ft=()=>{for(let dt of g)o.sc.remove(dt.g);return g=je(n.hosts.filter(dt=>dt.no!==l&&dt.no!==a)).slice(0,4).map((dt,At)=>{let bt=Hf(dt.no,At+1);return bt.g=o.mk(dt.no),bt.g.visible=!0,bt}),f&&o.sc.remove(f),f=o.mk(l),D.clear(),K=Zf(),et=0,k=0,R=0,O=-9,U=0,H=0,j=0,b=0,_=.3,y=!1,Lt(),p.visible=!0,Promise.all([l,"b",...g.map(dt=>dt.k)].map(dt=>o.load(dt)))},ie=async()=>{t.card("");for(let bt of g)Z(bt.g,bt,0,0);if(await Ot(),!t.alive)return;m=null;let dt=c;c=Va(dt.x,dt.z),c.big=He(l),c.fast=l==="jett",h=Eh(12,5),h.yaw=Math.PI/2,Rt(),ot(),q(0,!0),y=!0,s.focus();let At=matchMedia("(pointer:coarse)").matches;i(At?"\u5DE6\u908A\u62D6\u66F3\u79FB\u52D5\uFF0C\u63A8\u5230\u5E95\u6703\u6EFE":"\u65B9\u5411\u9375\u79FB\u52D5\uFF0C\u7A7A\u767D\u9375\u8DF3\uFF0CF \u7FFB\u9762\uFF0CX \u958B\u706B","tip",At?"\u53F3\u908A\u62D6\u66F3\u770B\u56DB\u5468\uFF0C\u6309\u300C\u958B\u706B\u300D\u53EF\u4EE5\u5C04\u64CA":"\u6309\u4F4F Shift \u6162\u6162\u6ED1\uFF0C\u62D6\u66F3\u6ED1\u9F20\u770B\u56DB\u5468"),clearTimeout(vt),vt=setTimeout(()=>i(""),4600),n.probe&&n.probe({get C(){return c},get J(){return h},get TK(){return K},get cam(){return o.cam},pals:g,set yaw(bt){b=bt,I=9},S:o,end:sn,fire(){B=Tt=!0},get aim(){return V}})},Fe={hand:[["\u88AB\u64BF\u56DE\u53E3\u888B\u4E86","\u5091\u7279\u4EE5\u70BA\u81EA\u5DF1\u53EA\u662F\u6389\u4E86\u4E00\u679A\u786C\u5E63\u3002<br>\u4E0B\u8F29\u5B50\u505A\u500B\u597D\u786C\u5E63\u3002"],["\u53C8\u56DE\u5230\u53E3\u888B\u88E1","\u53E3\u888B\u88E1\u6709\u4E00\u9846\u7CD6\u548C\u4E00\u5F35\u767C\u7968\u3002<br>\u4E0B\u8F29\u5B50\u505A\u500B\u597D\u786C\u5E63\u3002"]],pig:[["\u88AB\u6295\u9032\u5B58\u9322\u7B52","\u88E1\u9762\u5F88\u64E0\uFF0C\u5927\u5BB6\u90FD\u8AAA\u81EA\u5DF1\u672C\u4F86\u6703\u52D5\u3002"]],late:[["\u6642\u9593\u5230\u4E86","\u9650\u6642\u4EFB\u52D9\u6C92\u505A\u5B8C\uFF0C\u53C8\u8B8A\u56DE\u4E00\u679A\u666E\u901A\u7684\u786C\u5E63\u3002"]],vac:[["\u88AB\u5438\u5875\u5668\u5438\u8D70\u4E86","\u8DDF\u6BDB\u7403\u548C\u4E00\u96BB\u896A\u5B50\u5F85\u5728\u4E00\u8D77\u3002"]]},sn=async dt=>{if(!y)return;y=!1,Lt(),st.hidden=!0,A.set(0,900);let At=dt==="vac"||dt==="late"?dt:Math.random()<.4?"pig":"hand";clearTimeout(vt),i(""),Ct("lose",.5),we(120);let bt=f.position.clone(),Et=o.cam.position.clone(),Pt=f.quaternion.clone();if(dt==="vac")await gt(700)(Ht=>{f.position.set(xe(bt.x,h.hx,Un(Ht)),xe(bt.y,.35,Ht),xe(bt.z,h.hz,Un(Ht))),f.rotation.y+=.5,f.scale.setScalar(1-Ht*.85)}),f.visible=!1,h.suck=!1;else if(dt==="late")h.v=0,await gt(1500)(Ht=>{let fe=Un(Math.min(1,Ht*1.3)),he=Math.sin(Math.min(1,Ht*1.3)*Math.PI)*1.1;f.position.set(bt.x,xe(bt.y,Fs/2+c.y,fe)+he*.5,bt.z),f.quaternion.copy(Pt).slerp(ht.identity(),fe),Ht<.75&&f.quaternion.premultiply(nt.setFromAxisAngle(yt,Ht*14)),o.cam.lookAt(f.position)});else{h.st="bend",h.v=0;let Ht=Math.sin(h.yaw),fe=Math.cos(h.yaw),he=(()=>{let Ut=null,cn=-1;for(let De=0;De<12;De++){let hn=h.yaw+(De%2?1:-1)*Math.ceil(De/2)*.45,N=Math.max(-21,Math.min(21,h.x+Math.sin(hn)*14)),rt=Math.max(-16,Math.min(16,h.z+Math.cos(hn)*14)),pt=Math.hypot(N-h.x,rt-h.z)*Rr([h.x+Ht*2.6,5,h.z+fe*2.6],[N,6,rt])-De*.35;pt>cn&&(cn=pt,Ut=[N,6,rt])}return Ut})(),ve=()=>{o.cam.position.set(...he),o.cam.lookAt(h.x,5.4,h.z)};if(await gt(650)(Ut=>{H=Un(Ut),ve()}),Ct("clink",.6),await gt(1e3)(Ut=>{H=1-Un(Ut),f.position.set(xe(bt.x,h.x+Ht*2.3,Un(Math.min(1,Ut*1.6))),xe(bt.y,4.3,Un(Ut)),xe(bt.z,h.z+fe*2.3,Un(Math.min(1,Ut*1.6)))),f.quaternion.copy(Pt).multiply(nt.setFromAxisAngle(xt,Ut*7)),ve()}),At==="pig"&&t.alive){let Ut=o.room.pig.position;await gt(1500)(cn=>{o.cam.position.set(Ut.x-4.6,8.3,Ut.z+4.6),o.cam.lookAt(Ut.x,6.8,Ut.z),f.rotation.set(Math.PI/2,0,0),f.quaternion.setFromAxisAngle(yt,-.75).multiply(nt.setFromAxisAngle(J,Math.PI/2));let De=Math.min(1,cn*1.5);f.position.set(Ut.x,xe(9.6,6.5,De*De),Ut.z),De>=1&&f.visible&&(f.visible=!1,Ct("clink",.8),o.shake(.12)),o.room.pig.scale.setScalar(1+Math.max(0,Math.sin((cn-.66)*18))*.05*(cn>.66?1:0))})}else await gt(420)(Ut=>{f.scale.setScalar(1-Ut*.9),f.position.y=xe(4.3,3,Ut)});f.visible=!1}if(!t.alive||(await le(350),!t.alive))return;let[Jt,jt]=Fe[At][Math.floor(Math.random()*Fe[At].length)],de=Math.floor(et),qt=g.filter(Ht=>!Ht.gone).length;e.innerHTML="",t.card(`<div class="bw">${n.mini(l)}</div><h2>${Jt}</h2><p>${jt}<br>\u8EB2\u4E86<b>${Qf(de)}</b>\uFF0C\u88AB\u770B\u5230 ${j} \u6B21\uFF0C\u5BB6\u88E1\u9084\u6709 ${qt} \u679A\u786C\u5E63\u6C92\u88AB\u64BF\u8D70\u3002</p>${n.score("escape",de)||""}<button type="button" class="gv">\u518D\u8EB2\u4E00\u6B21</button><button type="button" class="nx2">\u73A9\u5225\u7684</button>`,!0),Dt(".gv",t.set).onclick=async Ht=>{Ht.target.disabled=!0,m=null,await Ft(),t.alive&&ie()},Dt(".nx2",t.set).onclick=()=>{s.close(),n.again&&n.again()}};wn(t,n,{title:"\u786C\u5E63\u751F\u5B58\u6230",text:"\u786C\u5E63\u5F9E\u5091\u7279\u7684\u53E3\u888B\u6389\u51FA\u4F86\uFF0C\u7A81\u7136\u6703\u52D5\u4E86\u3002\u5728\u5BA2\u5EF3\u88E1\u627E\u5730\u65B9\u8EB2\uFF0C\u4E0D\u8981\u88AB\u64BF\u56DE\u53BB\uFF0C\u8EB2\u8D8A\u4E45\u8D8A\u597D\u3002<br>\u6EFE\u5F97\u5FEB\u6703\u6709\u8072\u97F3\uFF0C\u6162\u6162\u6ED1\u5F88\u5B89\u975C\u3002<br>\u9084\u53EF\u4EE5\u6191\u7A7A\u958B\u706B\uFF0C\u6253\u5F97\u5230\u5176\u4ED6\u786C\u5E63\u548C\u5BB6\u5177\uFF0C<b>\u5C0D\u5091\u7279\u6C92\u6709\u7528</b>\u3002<br>\u4E0D\u6642\u6703\u6709\u9650\u6642\u4EFB\u52D9\uFF0C\u6642\u9593\u5167\u6C92\u505A\u5B8C\u4E5F\u7B97\u8F38\u3002\u540C\u4E00\u500B\u5730\u65B9\u8EB2\u592A\u4E45\uFF0C\u5091\u7279\u6703\u627E\u904E\u4F86\u3002",perk:"\u6EFE\u5F97\u6BD4\u8F03\u5FEB",label:"\u958B\u59CB",go:async dt=>(a=dt,l=ln(n,dt),o||$(),await Ft(),ie)})}var td=[{id:"snack1",art:"steam",title:"\u9EDE\u5FC3\u591C",day:"1/27",wk:"\u4E09",bg:["#17503f","#0a2b22"],ink:"#f4ddaa",hot:"#c4512f"},{id:"spring",art:"toast",title:"\u6625\u9152",day:"2/11",wk:"\u56DB",bg:["#8f2a1c","#4a120c"],ink:"#f7dfa8",hot:"#e9b64f"},{id:"snack2",art:"tea",title:"\u9EDE\u5FC3\u591C",day:"3/9",wk:"\u4E8C",bg:["#ecd9ab","#cfae6c"],ink:"#143c30",hot:"#a63a25"},{id:"nye",art:"nye",title:"\u8DE8\u5E74\u591C\u805A\u6703",day:"12/31",wk:"\u56DB",sub:"\u73FE\u5834\u4EA4\u63DB\u5EE2\u7269",wide:!0,bg:["#123f4a","#071d28"],ink:"#f7dfa8",hot:"#d9603a"}],rv='"Noto Serif TC","Noto Serif CJK TC","Songti TC",serif',ki=Math.PI;function ed(n){let t=n.wide?1440:800,e=n.wide?960:1200,i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d"),r=(u,b)=>{s.fillStyle=u,s.beginPath(),b(),s.fill()},o=(u,b,_)=>{s.strokeStyle=u,s.lineWidth=b,s.lineCap=s.lineJoin="round",s.beginPath(),_(),s.stroke()},a=(u,b,_,v,I=0)=>s.ellipse(u,b,_,v,I,0,ki*2),l=(u,b,_,v,I)=>{s.save(),s.translate(u,b),s.rotate(_),s.scale(v,v),I(),s.restore()},c=(u,b,_,v,I,E=0,L=900)=>{s.fillStyle=I,s.font=`${L} ${v}px ${rv}`,s.textAlign="center",s.textBaseline="alphabetic",s.letterSpacing=E+"px",s.fillText(u,b+E/2,_),s.letterSpacing="0px"},f=s.createLinearGradient(0,0,0,e);f.addColorStop(0,n.bg[0]),f.addColorStop(1,n.bg[1]),s.fillStyle=f,s.fillRect(0,0,t,e);let h=t/2,p=n.wide?e*.98:e*.43;s.save(),s.globalAlpha=n.art==="tea"?.3:.13;for(let u=0;u<36;u+=2)r(n.art==="tea"?"#fff3cf":"#ffe2a0",()=>{s.moveTo(h,p),s.arc(h,p,1500,u*ki/18,(u+1)*ki/18)});if(s.restore(),n.art==="steam"){r("#e9b64f",()=>a(400,500,300,300)),r("#d99a38",()=>a(400,500,268,268));for(let[u,b]of[[270,1],[400,-1],[530,1]])o("rgba(255,246,220,.92)",17,()=>{s.moveTo(u,345),s.bezierCurveTo(u-46*b,300,u+46*b,255,u,208)});for(let u of[700,600]){r("#a86a33",()=>s.roundRect(165,u-6,470,104,16)),r("#c98a48",()=>s.roundRect(165,u-6,470,82,16));for(let b=0;b<12;b++)o("rgba(92,48,18,.5)",3,()=>{s.moveTo(185+b*39,u+2),s.lineTo(185+b*39,u+72)});r("#7c4820",()=>s.rect(165,u+28,470,9)),o("#efc98a",5,()=>{s.moveTo(180,u-1),s.lineTo(620,u-1)})}r("#7c4820",()=>a(400,590,238,62)),r("#e6bd7d",()=>a(400,584,218,51));for(let[u,b,_]of[[300,535,.95],[500,535,.95],[400,552,1.12]])l(u,b,0,_,()=>{r("#e7d9ba",()=>a(0,14,88,56)),r("#fff6e2",()=>{s.moveTo(-86,14),s.bezierCurveTo(-88,-46,-40,-70,0,-76),s.bezierCurveTo(40,-70,88,-46,86,14),s.bezierCurveTo(60,46,-60,46,-86,14)});for(let v of[-1,-.5,0,.5,1])o("rgba(170,132,78,.75)",4,()=>{s.moveTo(v*9,-68),s.quadraticCurveTo(v*36,-42,v*50,-14)});r(n.hot,()=>a(0,-70,9,7))});l(642,640,.32,1,()=>{for(let u of[0,26])r("#8f2a1c",()=>s.roundRect(u,-250,13,420,6)),r("#e9b64f",()=>s.rect(u,-226,13,16))})}if(n.art==="toast"){for(let[b,_,v]of[[150,215,.95],[650,215,.95],[400,170,1.15]])l(b,_,0,v,()=>{o("#e9b64f",5,()=>{s.moveTo(0,-220),s.lineTo(0,-74)}),r("#e4552f",()=>a(0,0,92,70));for(let I of[30,62])o("rgba(255,205,120,.65)",4,()=>a(0,0,I,70));r("#e9b64f",()=>s.roundRect(-38,-82,76,17,5)),r("#e9b64f",()=>s.roundRect(-38,65,76,17,5));for(let I of[-16,0,16])o("#e9b64f",5,()=>{s.moveTo(I,84),s.lineTo(I,140)})});let u=()=>{r("rgba(255,244,214,.3)",()=>{s.moveTo(-86,-210),s.bezierCurveTo(-98,-60,-60,0,0,6),s.bezierCurveTo(60,0,98,-60,86,-210),s.closePath()}),r("#f0b440",()=>{s.moveTo(-90,-142),s.bezierCurveTo(-90,-46,-54,-8,0,-6),s.bezierCurveTo(54,-8,90,-46,90,-142),s.closePath()}),r("#ffd77d",()=>a(0,-142,90,15));for(let[b,_,v]of[[-38,-80,8],[10,-108,6],[36,-62,9],[-8,-44,6],[-56,-116,5]])r("rgba(255,250,225,.75)",()=>a(b,_,v,v));o("#ffeec4",7,()=>{s.moveTo(-86,-210),s.bezierCurveTo(-98,-60,-60,0,0,6),s.bezierCurveTo(60,0,98,-60,86,-210)}),o("#ffeec4",11,()=>{s.moveTo(0,8),s.lineTo(0,150)}),r("#ffeec4",()=>a(0,156,72,14))};l(300,598,.3,1.02,u),l(500,598,-.3,1.02,u);for(let b=0;b<9;b++){let _=-ki/2+(b-4)*.32;o("#ffe6a4",9,()=>{s.moveTo(400+Math.cos(_)*85,382+Math.sin(_)*60),s.lineTo(400+Math.cos(_)*(b%2?128:152),382+Math.sin(_)*(b%2?94:112))})}}if(n.art==="tea"){r("#a63a25",()=>a(400,470,285,285)),r("#b94a30",()=>a(400,470,252,252)),r("#f7ecd0",()=>a(400,705,300,54)),r("#d9c08a",()=>a(400,700,256,38)),l(355,560,0,1.12,()=>{o("#1d5a48",26,()=>{s.moveTo(-112,-46),s.bezierCurveTo(-212,-70,-202,70,-100,58)}),r("#1d5a48",()=>{s.moveTo(98,24),s.bezierCurveTo(150,18,150,-60,196,-84),s.lineTo(222,-64),s.bezierCurveTo(190,-20,180,60,92,76)}),r("#1d5a48",()=>a(0,20,136,108)),r("#2b7a62",()=>a(-26,-8,86,58)),r("#1d5a48",()=>a(-14,-12,96,62)),r("#164636",()=>a(0,-78,76,20)),r("#e9b64f",()=>a(0,-108,17,17)),o("#e9b64f",7,()=>s.arc(0,20,60,.25,ki-.25))}),l(602,640,0,1.05,()=>{r("#8a4a24",()=>{s.moveTo(-56,-10),s.lineTo(56,-10),s.lineTo(40,66),s.lineTo(-40,66),s.closePath()});for(let u of[-30,-10,10,30])o("#c98a48",5,()=>{s.moveTo(u*1.25,-6),s.lineTo(u*.95,62)});for(let[u,b,_]of[[-14,66,28],[-44,50,26],[-70,31,22]])r(u===-44?"#fff1d2":"#ffe2ba",()=>a(0,u,b,_));r("#c4402a",()=>a(0,-98,16,16))});for(let[u,b]of[[228,694],[300,712]]){r("#b9793a",()=>a(u,b,48,20)),r("#d79a55",()=>a(u,b-7,48,20));for(let[_,v]of[[-20,-8],[6,-13],[22,-3],[-4,2]])r("#5a2f16",()=>a(u+_,b-5+v,5,4))}for(let[u,b]of[[600,1],[640,-1]])o("rgba(255,244,214,.9)",11,()=>{s.moveTo(u,420),s.bezierCurveTo(u-30*b,390,u+30*b,360,u,326)})}if(n.art==="nye"){let u=(v,I,E,L,P)=>{for(let x=0;x<P;x++){let S=x/P*ki*2;o(L,6,()=>{s.moveTo(v+Math.cos(S)*E*.3,I+Math.sin(S)*E*.3),s.lineTo(v+Math.cos(S)*E*.82,I+Math.sin(S)*E*.82)}),r(L,()=>a(v+Math.cos(S)*E,I+Math.sin(S)*E,7,7)),r("#fff1cc",()=>a(v+Math.cos(S+ki/P)*E*.58,I+Math.sin(S+ki/P)*E*.58,4.5,4.5))}};u(235,205,150,"#f1bd55",16),u(1215,190,165,"#e8683f",18),u(1010,95,72,"#7fd0b4",12),u(560,96,46,"#7fd0b4",12),s.save();let b=3,_=()=>(b=b*16807%2147483647)/2147483647;for(let v=0;v<t;v+=68){let I=70+_()*150;if(!(v>610&&v<800)){r("#0a2a31",()=>s.rect(v,770-I,64,I+60));for(let E=770-I+16;E<760;E+=25)for(let L=0;L<3;L++)_()>.45&&r("rgba(255,214,130,.8)",()=>s.rect(v+10+L*17,E,9,12))}}r("#0a2a31",()=>{s.moveTo(704,420),s.lineTo(716,420),s.lineTo(724,500),s.lineTo(752,520);for(let v=0;v<5;v++)s.lineTo(764,520+v*52),s.lineTo(750,570+v*52);s.lineTo(752,790),s.lineTo(668,790),s.lineTo(670,778);for(let v=4;v>=0;v--)s.lineTo(670,570+v*52),s.lineTo(656,520+v*52);s.lineTo(696,500)});for(let v=0;v<5;v++)r("rgba(255,214,130,.7)",()=>s.rect(680,536+v*52,60,7));s.restore(),r("#06171d",()=>s.rect(0,768,t,e)),l(255,765,0,1.1,()=>{r("#f3c23c",()=>a(0,0,82,50)),r("#f3c23c",()=>a(44,-56,43,40)),r("#dba52b",()=>a(-14,-4,42,24,-.2)),r("#e8683f",()=>{s.moveTo(80,-60),s.lineTo(118,-50),s.lineTo(80,-38)}),r("#13262b",()=>a(56,-66,6,7)),r("#f3c23c",()=>{s.moveTo(-70,-10),s.lineTo(-108,-44),s.lineTo(-52,-36)})}),l(470,745,-.1,1.05,()=>{r("#c4512f",()=>a(-42,-72,26,20,-.6)),r("#c4512f",()=>a(42,-72,26,20,.6)),o("#c4512f",13,()=>{s.moveTo(-38,56),s.lineTo(-54,78),s.moveTo(38,56),s.lineTo(54,78)}),r("#d9603a",()=>a(0,0,76,76)),r("#fdf1d4",()=>a(0,0,57,57)),o("#17323a",8,()=>{s.moveTo(0,-36),s.lineTo(0,0),s.lineTo(24,15)})}),l(975,800,.18,1.05,()=>{o("#efe0bb",10,()=>{s.moveTo(0,-150),s.lineTo(0,22),s.arc(-20,22,20,0,ki*.9)}),r("#2f8a72",()=>{s.moveTo(-128,-70),s.quadraticCurveTo(-90,-168,0,-170),s.quadraticCurveTo(66,-168,98,-118),s.lineTo(66,-104),s.lineTo(92,-78),s.lineTo(62,-66),s.quadraticCurveTo(38,-92,16,-66),s.quadraticCurveTo(-20,-94,-50,-66),s.quadraticCurveTo(-90,-94,-128,-70)}),o("#1f6252",5,()=>{s.moveTo(0,-168),s.quadraticCurveTo(-44,-130,-50,-68),s.moveTo(0,-168),s.quadraticCurveTo(24,-120,16,-68)})}),l(1190,765,0,1.1,()=>{r("#3b9a72",()=>s.roundRect(-30,-120,60,132,30)),o("#3b9a72",25,()=>{s.moveTo(-26,-36),s.quadraticCurveTo(-66,-36,-64,-78),s.moveTo(26,-50),s.quadraticCurveTo(66,-50,64,-96)});for(let[v,I]of[[-10,-96],[10,-76],[-10,-52],[12,-34]])o("#d5f0da",4,()=>{s.moveTo(v,I),s.lineTo(v+7,I-9)});r("#e8683f",()=>a(0,-122,15,11)),r("#c4512f",()=>{s.moveTo(-50,0),s.lineTo(50,0),s.lineTo(36,60),s.lineTo(-36,60)}),r("#e07a4c",()=>s.roundRect(-56,-6,112,19,6))});for(let[v,I]of[[1,712],[-1,772]])l(720,I,0,1,()=>{s.scale(v,1),o("#f1bd55",13,()=>{s.moveTo(-92,8),s.quadraticCurveTo(0,-34,84,2)}),o("#f1bd55",13,()=>{s.moveTo(58,-22),s.lineTo(88,4),s.lineTo(52,22)})})}if(n.wide)c(n.title,t/2,250,118,n.ink,16),c(n.day,t/2-52,408,150,n.hot==="#d9603a"?"#ffcf6e":n.hot,2),c(`\uFF08${n.wk}\uFF09`,t/2+232,396,62,n.ink),c(n.sub,t/2,908,66,n.ink,14);else{let u=n.art==="tea";c(n.title,t/2,918,n.title.length>2?132:158,n.ink,n.title.length>2?22:46),c(n.day,t/2-58,1086,158,u?n.hot:"#ffcf6e",2),c(`\uFF08${n.wk}\uFF09`,t/2+(n.day.length>3?212:178),1074,64,n.ink)}let d=n.art==="tea"?"#8a5a24":"#e2b45c";o(d,7,()=>s.roundRect(24,24,t-48,e-48,26)),o(d,2.5,()=>s.roundRect(40,40,t-80,e-80,18));let g=document.createElement("canvas");g.width=g.height=256;let y=g.getContext("2d"),m=y.createImageData(256,256);for(let u=0;u<m.data.length;u+=4)m.data[u]=m.data[u+1]=m.data[u+2]=Math.random()*255,m.data[u+3]=15;return y.putImageData(m,0,0),s.fillStyle=s.createPattern(g,"repeat"),s.fillRect(0,0,t,e),i}var _i=["slam","spin","curl","push","pair","wish","poe","stack","escape"],vn=Math.PI*2/9,Pe=7.4,Kn=4.7,ov={slam:[3.3,0],spin:[3.65,0],curl:[3.3,0],push:[5.1,0],pair:[5.5,0],wish:[3.55,0],poe:[4.6,0],stack:[4.35,0],escape:[4.5,0]},Gn=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new tn(i);return s.colorSpace=ge,s.anisotropy=16,s},av='"Noto Serif TC","Noto Serif CJK TC","Songti TC",serif';function lv(n,t){let e=(M,A={})=>new ne({color:M,roughness:.7,...A}),i=(M,A=1,G={})=>new ne({color:M,emissive:M,emissiveIntensity:A,roughness:.6,...G}),s=Gn(256,512,(M,A,G)=>{M.fillStyle="#6b4029",M.fillRect(0,0,A,G);for(let Z=0;Z<150;Z++){M.strokeStyle=`rgba(${Z%3?"28,12,6":"178,112,70"},${.05+Math.random()*.13})`,M.lineWidth=.6+Math.random()*2.2;let $=Math.random()*A,W=Math.random()*9;M.beginPath();for(let T=0;T<=G;T+=16)M.lineTo($+Math.sin(T/70+W)*5,T);M.stroke()}}),r=e("#dcae58",{metalness:1,roughness:.27}),o=new ne({map:s,roughness:.42}),a=e("#2a1812",{roughness:.5}),l=e("#0c1c17",{roughness:.45}),c=e("#efe4c8"),f=e("#e9e4d4",{roughness:.22}),h=e("#124537",{roughness:.3,metalness:.1}),p=new Ve({color:"#124a3a",roughness:.9,sheen:.7,sheenRoughness:.45,sheenColor:new ee("#6fcaa8")}),d=new Ve({color:"#6d2419",roughness:.9,sheen:.6,sheenRoughness:.45,sheenColor:new ee("#e79a7c")}),g=i("#ffdf9c",2.2),y=e("#2f7a55",{roughness:.6,side:ze}),m=(M,A,G,Z=0,$=0,W=0,T=!0)=>{let w=new Nt(A,G);return w.position.set(Z,$,W),w.castShadow=T,w.receiveShadow=!0,M.add(w),w},u=(M,A,G,Z,$,W,T,w,F=0)=>m(M,F?new Ns(W,T,w,3,F):new te(W,T,w),A,G,Z+T/2,$),b=(M,A,G,Z,$,W,T,w,F=40)=>m(M,new $t(W,T,w,F),A,G,Z+w/2,$),_=(M,A,G,Z,$,W)=>m(M,new Ke(W,24,16),A,G,Z,$),v=(M,A,G,Z,$,W,T,w=!0)=>{let F=m(M,new Me(W,T,12,64),A,G,Z,$);return w&&(F.rotation.x=Math.PI/2),F},I=new Mr,E={},L=M=>{if(!E[M]){let A=E[M]=new ne({color:"#17463a",metalness:.4,roughness:.36,envMapIntensity:.9});Promise.resolve(t.coin(M)).then(G=>I.loadAsync(G)).then(G=>{G.colorSpace=ge,G.anisotropy=16,A.map=G,A.color.set("#fff"),A.needsUpdate=!0}).catch(()=>{})}return E[M]},P=(M,A,G,Z,$,W,T=0,w=0)=>{let F=new Qt,q=G*.17;m(F,new $t(G,G,q,48,1,!0),r);for(let it of[1,-1]){let lt=m(F,new Xe(G*.99,48),L(it>0?A:"back"),0,it*q/2,0);lt.rotation.x=-it*Math.PI/2}return F.position.set(Z,$+(T?G:q/2),W),F.rotation.set(T?Math.PI/2:0,0,0),w&&(T?F.rotation.z=w:F.rotation.y=w),M.add(F),F},x=(M,A,G,Z,$,W,T,w=.9)=>m(M,new Je(G,Z),new ne({map:A,emissive:"#fff",emissiveMap:A,emissiveIntensity:w,roughness:.8}),$,W,T,!1),S=(M,A,G,Z,$="#f6e3b4",W="#12382d",T=.08)=>Gn(M,A,w=>{let F=w.createRadialGradient(M/2,A/2,10,M/2,A/2,M*.6);F.addColorStop(0,"#fff6d9"),F.addColorStop(1,$),w.fillStyle=$==="dark"?"#0c241d":F,w.fillRect(0,0,M,A),w.fillStyle=W,w.font=`900 ${Z}px ${av}`,w.textAlign="center",w.textBaseline="middle",w.letterSpacing=Z*T+"px",w.fillText(G,M/2+Z*T/2,A/2+Z*.04)}),C=Math.min(t.fine?4096:3072,t.max||4096),U=Gn(C,C,(M,A)=>{M.fillStyle="#0b2a21",M.fillRect(0,0,A,A),M.translate(A/2,A/2);let G=A/2/Pe;for(let T=26;T>2;T--){let w=T*.3*G,F=Math.max(12,Math.round(w/G*8/2)*2);for(let q=0;q<F;q++){let it=(q+T%2/2)*Math.PI*2/F,lt=Math.PI*w/F*1.02;M.save(),M.rotate(it),M.translate(0,-w);for(let[_t,ft]of[[1,"#7d6433"],[.955,T%3?"#0f3a2d":"#4a1d16"],[.68,"#6b562d"],[.64,"#0b2a21"],[.34,"#7d6433"],[.29,T%3?"#14493a":"#5c241a"]])M.fillStyle=ft,M.beginPath(),M.arc(0,0,lt*_t,Math.PI,0),M.lineTo(0,lt*_t*.95),M.closePath(),M.fill();M.restore()}}M.fillStyle="#0f3429",M.beginPath(),M.arc(0,0,1.05*G,0,7),M.fill(),M.strokeStyle="#a8843f";for(let[T,w]of[[1.05,9],[.98,3],[.42,5]])M.lineWidth=w*A/2048,M.beginPath(),M.arc(0,0,T*G,0,7),M.stroke();for(let T=0;T<18;T++)M.rotate(Math.PI/9),M.beginPath(),M.moveTo(0,-.46*G),M.lineTo(.07*G,-.7*G),M.lineTo(0,-.93*G),M.lineTo(-.07*G,-.7*G),M.closePath(),M.fillStyle=T%2?"#a8843f":"#642a1f",M.fill();M.setTransform(1,0,0,1,0,0);let Z=document.createElement("canvas");Z.width=Z.height=512;let $=Z.getContext("2d"),W=$.createImageData(512,512);for(let T=0;T<W.data.length;T+=4)W.data[T]=W.data[T+1]=W.data[T+2]=Math.random()*255,W.data[T+3]=26;$.putImageData(W,0,0),M.fillStyle=M.createPattern(Z,"repeat"),M.fillRect(0,0,A,A)}),k=m(n,new Xe(Pe+.1,72),new ne({map:U,color:"#b4b4b4",roughness:.96}),0,0,0,!1);k.rotation.x=-Math.PI/2;let H=Gn(2048,2048,(M,A,G)=>{M.scale(2,2),A=G=1024,M.fillStyle="#0f3a2d",M.fillRect(0,0,A,G),M.strokeStyle="rgba(222,178,96,.34)";for(let $=-1;$<10;$++)for(let W=0;W<=8;W++){M.save(),M.translate(W*128+($%2?64:0),$*118+70);for(let T of[58,44,30,15])M.lineWidth=T===58?3.4:1.8,M.beginPath(),M.arc(0,0,T,Math.PI,0),M.stroke();M.beginPath();for(let T of[-.6,-.3,0,.3,.6])M.moveTo(0,0),M.lineTo(Math.sin(T)*58,-Math.cos(T)*58);M.lineWidth=1.3,M.stroke(),M.restore()}M.globalCompositeOperation="lighter";for(let $ of[0,A]){let W=M.createRadialGradient($,G*.4,10,$,G*.4,430);W.addColorStop(0,"rgba(255,196,110,.72)"),W.addColorStop(.35,"rgba(214,140,62,.3)"),W.addColorStop(1,"rgba(160,90,30,0)"),M.fillStyle=W,M.fillRect(0,0,A,G)}M.globalCompositeOperation="multiply";let Z=M.createLinearGradient(0,0,0,G);Z.addColorStop(0,"#8a8a8a"),Z.addColorStop(.25,"#fff"),Z.addColorStop(1,"#c4c4c4"),M.fillStyle=Z,M.fillRect(0,0,A,G)});H.wrapS=ni,H.repeat.set(-9,1);let et=m(n,new $t(Pe,Pe,Kn-1.15,108,1,!0,vn/2+Math.PI),new ne({map:H,emissive:"#fff",emissiveMap:H,emissiveIntensity:.24,roughness:.9,side:yn}),0,1.15+(Kn-1.15)/2,0,!1),Q=Gn(1024,512,(M,A,G)=>{M.scale(2,2),A=512,G=256,M.drawImage(s.image,0,0,A,G);for(let Z=0;Z<3;Z++){let $=Z*A/3+14,W=A/3-28;for(let[T,w,F]of[[0,"rgba(20,8,4,.8)",7],[6,"rgba(226,178,96,.85)",2.4],[14,"rgba(20,8,4,.45)",4]])M.strokeStyle=w,M.lineWidth=F,M.beginPath(),M.roundRect($+T,30+T,W-T*2,G-74-T*2,10),M.stroke()}M.fillStyle="rgba(18,8,4,.75)",M.fillRect(0,G-26,A,26)});Q.wrapS=ni,Q.repeat.set(27,1),m(n,new $t(Pe-.05,Pe-.05,1.15,108,1,!0),new ne({map:Q,roughness:.45,side:yn}),0,.575,0,!1);for(let[M,A]of[[1.16,.045],[Kn-.42,.05],[Kn-.3,.025]])v(n,r,0,M,0,Pe-.07,A);let ut=Gn(2048,2048,(M,A)=>{M.scale(2,2),A=1024,M.fillStyle="#0d2c23",M.fillRect(0,0,A,A),M.translate(A/2,A/2);for(let G=0;G<72;G++)M.rotate(Math.PI/36),M.fillStyle=G%2?"#123d30":"#0d2c23",M.beginPath(),M.moveTo(0,0),M.arc(0,0,A*.47,-.0436,.0436),M.fill(),M.strokeStyle="rgba(222,178,96,.5)",M.lineWidth=1.6,M.beginPath(),M.moveTo(90,0),M.lineTo(A*.47,0),M.stroke();for(let[G,Z]of[[90,8],[104,2],[250,4],[A*.47,9]])M.strokeStyle="#cfa04c",M.lineWidth=Z,M.beginPath(),M.arc(0,0,G,0,7),M.stroke()}),st=m(n,new Xe(Pe+.1,72),new ne({map:ut,emissive:"#fff",emissiveMap:ut,emissiveIntensity:.35,roughness:.8}),0,Kn,0,!1);st.rotation.x=Math.PI/2,v(n,i("#ffcf86",1.5),0,Kn-.12,0,Pe-.35,.035).castShadow=!1;let j=new Qt;j.position.y=Kn-1.05,n.add(j),b(j,r,0,0,0,.03,.03,1.05,12);for(let[M,A,G]of[[1.15,0,18],[.75,.28,12],[.38,.52,7]]){v(j,r,0,A,0,M,.03);for(let Z=0;Z<G;Z++){let $=Z/G*6.283;_(j,g,Math.cos($)*M,A-.09,Math.sin($)*M,.062).castShadow=!1}}_(j,r,0,-.12,0,.1),j.traverse(M=>M.castShadow=!1);let D=M=>{let A=new Qt;return A.rotation.y=-M,n.add(A),A},R=Gn(128,128,M=>{let A=M.createRadialGradient(64,64,2,64,64,64);A.addColorStop(0,"rgba(255,214,140,.9)"),A.addColorStop(.3,"rgba(255,190,100,.28)"),A.addColorStop(1,"rgba(255,170,70,0)"),M.fillStyle=A,M.fillRect(0,0,128,128)}),B=new nn({map:R,transparent:!0,blending:Bn,depthWrite:!1}),V=(M,A,G,Z,$,W=0)=>{let T=new Nt(new Je($,$),B);return T.position.set(A,G,Z),T.rotation.y=W,M.add(T),T};for(let M=0;M<9;M++){let A=D((M+.5)*vn),G=-Pe+.14;u(A,o,0,0,G,.46,Kn-.4,.26);for(let Z of[-.17,.17])u(A,r,Z,1.3,G+.135,.022,Kn-2,.02);u(A,r,0,0,G,.56,.14,.36),u(A,r,0,Kn-.62,G,.6,.12,.4),u(A,r,0,1.12,G,.54,.08,.34);for(let Z=0;Z<3;Z++)m(A,new $t(.13-Z*.03,.05,.16+Z*.13,24,1,!0),Z?r:i("#ffe2ae",1.5,{side:ze}),0,3+Z*0-(Z?.12+Z*.08:0),G+.22,!1);_(A,g,0,3.02,G+.22,.07).castShadow=!1,V(A,0,3.05,G+.36,1.7)}let O=[],K={};_i.forEach((M,A)=>K[M]=D(A*vn));let tt=(M,A,G,Z,$,W,T)=>{let w=new Qt,F=Math.atan2($,Pe-.12);w.position.set(Math.sin(F)*(Pe-.15),W,-Math.cos(F)*(Pe-.15)),w.rotation.y=-F,M.add(w),u(w,r,0,0,0,G+.1,Z+.1,.08,.03);let q=x(w,A,G,Z,0,Z/2+.05,.046,.42);if(T){q.userData.poster=A.image,u(w,r,0,Z+.2,.12,G*.55,.035,.06,.012);for(let it of[-1,1])u(w,r,it*G*.2,Z+.08,.06,.018,.13,.1)}return w},Y=(M,A,G,Z,$)=>{let W=ed(td.find(w=>w.id===A)),T=new tn(W);T.colorSpace=ge,T.anisotropy=16,tt(M,T,$,$*W.height/W.width,G,Z,A)},nt=(M,A,G)=>{let Z=document.createElement("canvas");Z.width=Z.height=512;let $=Z.getContext("2d"),W=new tn(Z);W.colorSpace=ge,W.anisotropy=16,$.fillStyle="#0f3a2e",$.fillRect(0,0,512,512),$.translate(256,256);for(let w=0;w<24;w++)$.fillStyle=w%2?"#154a3a":"#0f3a2e",$.beginPath(),$.moveTo(0,0),$.arc(0,0,400,w*Math.PI/12,(w+1)*Math.PI/12),$.fill();$.strokeStyle="#dcae58";for(let[w,F]of[[214,7],[200,2.5]])$.lineWidth=F,$.beginPath(),$.arc(0,0,w,0,7),$.stroke();let T=new Image;T.onload=()=>{let w=Math.min(330/T.width,330/T.height);$.drawImage(T,-T.width*w/2,-T.height*w/2,T.width*w,T.height*w),W.needsUpdate=!0},T.src=t.toy(A),tt(M,W,1.02,1.02,G,1.62)},ht=(M,A,G,Z,$)=>{let W=new Qt;W.position.set(A,G,Z),M.add(W),v(W,r,0,0,0,$,$*.07,!1),v(W,r,0,0,0,$*.2,$*.06,!1);for(let w=0;w<5;w++){let F=w*1.2566+.3,q=v(W,r,Math.cos(F)*$*.57,Math.sin(F)*$*.57,0,$*.26,$*.035,!1)}let T=m(W,new $t($*.93,$*.93,.03,48),l,0,0,-.03);return T.rotation.x=Math.PI/2,W},xt=(M,A,G,Z,$)=>{let W=new Qt;W.position.set(G,0,Z),W.rotation.y=$,M.add(W);let T=new In;T.absarc(0,0,.52,Math.PI*1,Math.PI*2,!1),T.lineTo(.37,0),T.absarc(0,0,.37,Math.PI*2,Math.PI,!0),T.closePath();let w=m(W,new Ln(T,{depth:.62,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:5,curveSegments:28}),A,0,.86,0);w.rotation.x=Math.PI/2;for(let q of[-.445,.445])u(W,A,q,.2,.17,.24,.52,.36,.09);b(W,A,0,.2,.03,.42,.42,.2);let F=m(W,new Ke(.42,32,16),A,0,.42,.05);F.scale.y=.24;for(let q=0;q<4;q++){let it=q*1.571+.785;b(W,r,Math.cos(it)*.34,0,Math.sin(it)*.34+.03,.025,.016,.2,10)}return W},yt=(M,A,G,Z=1)=>{let $=new Qt;$.position.set(A,0,G),$.scale.setScalar(Z),M.add($),b($,r,0,0,0,.24,.17,.42,28);for(let W=0;W<13;W++){let T=W*2.4,w=.7+W%4*.24,F=new In;F.moveTo(0,0),F.quadraticCurveTo(.13,.4,0,.95),F.quadraticCurveTo(-.13,.4,0,0);let q=m($,new Ln(F,{depth:.006,bevelEnabled:!1}),y,0,.36,0);q.rotation.order="YXZ",q.rotation.set(.22+W%4*.16,T,0),q.scale.y=w}},J=(M,A,G,Z,$,W,T,w,F=.032)=>{for(let q=0;q<T;q++)for(let it of[-1,1])_(M,g,A-$/2+$*q/(T-1),G+it*W/2,Z,F).castShadow=!1;for(let q=1;q<w;q++)for(let it of[-1,1])_(M,g,A+it*$/2,G-W/2+W*q/w,Z,F).castShadow=!1};{let M=K.slam,A=-Pe+.12;u(M,a,0,0,A,2.7,3.05,.14);for(let $ of[-1,1]){u(M,d,$*.62,.06,A+.06,1.18,2.86,.12,.03);for(let w=0;w<4;w++)for(let F=0;F<7;F++)_(M,r,$*.62-.4+w*.267,.42+F*.36,A+.13,.02);let W=v(M,r,$*.62,2.05,A+.13,.27,.035,!1),T=m(M,new Xe(.26,32),i("#ffd894",.9),$*.62,2.05,A+.128,!1);u(M,r,$*.14,.95,A+.15,.05,.6,.05,.02)}for(let[$,W,T]of[[2.9,3.05,.09],[1.44,-1,0]])T&&u(M,r,0,W,A+.02,$,T,.24);u(M,l,0,3.2,A+.2,2.9,.78,.5,.05),u(M,r,0,3.16,A+.2,3,.06,.58),u(M,r,0,3.96,A+.2,3,.06,.58),x(M,S(1024,256,"\u653E\u6620\u5927\u5EF3",150,"#f1d79b","#5e1f16",.18),2.56,.56,0,3.59,A+.462,.95),J(M,0,3.59,A+.47,2.76,.69,17,4);for(let $ of[-1,1]){let W=$*1.02;b(M,r,W,0,-5.6,.15,.17,.05),b(M,r,W,0,-5.6,.025,.025,.95,14),_(M,r,W,.99,-5.6,.055);let T=new zi([[1.02,.86,-5.6],[1.28,.62,-5.75],[1.6,.56,-5.95],[1.9,.72,-6.15],[2.05,.86,-6.3]].map(w=>new X(w[0]*$,w[1],w[2])));m(M,new is(T,30,.035,10),d),b(M,r,$*2.05,0,-6.3,.15,.17,.05),b(M,r,$*2.05,0,-6.3,.025,.025,.95,14),_(M,r,$*2.05,.99,-6.3,.055)}let G=-4.2;b(M,r,0,0,G,.4,.44,.05),b(M,o,0,.05,G,.09,.15,.52),b(M,o,0,.56,G,.86,.8,.1,64),b(M,e("#1d5a47",{roughness:.98}),0,.655,G,.79,.79,.01,64),v(M,r,0,.665,G,.82,.035),v(M,r,0,.666,G,.6,.004),P(M,"13",.21,-.22,.665,G+.3),P(M,"23",.21,.2,.72,G-.16).rotation.set(-.42,0,-.3),xt(M,p,-1.42,G-.25,1.35),xt(M,p,1.42,G-.25,-1.35)}{let M=K.spin,A=-4.8;b(M,r,0,0,A,.62,.68,.07,8),b(M,o,0,.07,A,.4,.54,.7,8);for(let W=0;W<8;W++){let T=(W+.5)*.7854,w=u(M,r,Math.cos(T)*.47,.1,A+Math.sin(T)*.47,.03,.64,.03)}let G=[[0,0],[.35,.02],[.62,.1],[.82,.24],[.92,.4],[.98,.4],[.9,.18],[.66,-.02],[.3,-.1],[0,-.1]].map(W=>new St(...W));m(M,new Cn(G,64),new ne({color:"#17463a",roughness:.3,metalness:.35,side:ze}),0,.87,A),v(M,r,0,1.27,A,.95,.045),v(M,r,0,.975,A,.6,.012);for(let W of[.4,2.5,4.6]){let T=u(M,d,Math.cos(W)*1.02,1.2,A+Math.sin(W)*1.02,.16,.13,.22,.03);T.rotation.y=-W,_(M,r,Math.cos(W)*1.14,1.26,A+Math.sin(W)*1.14,.045)}let Z=P(M,"07",.24,-.2,.92,A+.1,1,.5);Z.rotation.x=1.35;let $=P(M,"20",.24,.24,.94,A-.12,1,-.6);$.rotation.x=1.75,Y(M,"snack1",-1.5,1.42,1.2),Y(M,"spring",0,1.5,1.2),Y(M,"snack2",1.5,1.42,1.2),yt(M,-2.1,-6.35,1.05)}{let M=K.curl,A=-4.95,G=3.4;for(let W of[A-G/2+.35,A+G/2-.35])for(let T of[-.42,.42])b(M,r,T,0,W,.05,.035,.62,16);u(M,o,0,.6,A,1.34,.2,G+.2,.05);let Z=Gn(384,1024,(W,T,w)=>{let F=W.createLinearGradient(0,0,T,w);F.addColorStop(0,"#e6f4f0"),F.addColorStop(.5,"#cfe6e2"),F.addColorStop(1,"#e9f5f2"),W.fillStyle=F,W.fillRect(0,0,T,w),W.strokeStyle="rgba(255,255,255,.75)";for(let q=0;q<70;q++){W.lineWidth=.7+Math.random();let it=Math.random()*T,lt=Math.random()*w;W.beginPath(),W.moveTo(it,lt),W.lineTo(it+(Math.random()-.5)*70,lt+(Math.random()-.5)*190),W.stroke()}for(let[q,it]of[[150,"#1d6a54"],[104,"#eef7f4"],[62,"#a8432f"],[24,"#f4ead0"]])W.fillStyle=it,W.beginPath(),W.arc(T/2,190,q,0,7),W.fill();W.fillStyle="rgba(168,67,47,.7)",W.fillRect(0,760,T,8)}),$=m(M,new Je(1.14,G),new Ve({map:Z,roughness:.12,clearcoat:1,envMapIntensity:1.1}),0,.806,A);$.rotation.x=-Math.PI/2;for(let W of[-1,1])u(M,r,W*.6,.8,A,.05,.05,G+.1,.015);for(let[W,T,w]of[["02",.1,-6],["28",-.26,-5.6],["11",.33,-5.75],["15",-.05,-4.05]])P(M,W,.15,T,.806,w);ht(M,-1.15,2.35,-Pe+.32,.5),ht(M,0,2.75,-Pe+.18,.66),ht(M,1.15,2.35,-Pe+.32,.5),xt(M,d,-1.75,-5.9,.75),xt(M,d,1.75,-5.9,-.75)}{let M=K.push,A=-6.55;u(M,h,0,0,A,1.75,.92,1.05,.05),u(M,o,0,.92,A-.42,1.75,1.75,.2);for(let F of[-1,1])u(M,h,F*.83,.92,A,.1,1.75,1.05,.03),u(M,r,F*.89,.05,A+.53,.03,2.6,.03);u(M,h,0,2.55,A,1.75,.14,1.05,.03),u(M,l,0,2.68,A+.22,1.75,.46,.6,.05),x(M,S(768,192,"\u63A8\u5E63\u6A5F",132,"#ffd98c","#7a2417",.2),1.5,.34,0,2.91,A+.525,1.1),J(M,0,2.91,A+.54,1.64,.42,11,3,.026),u(M,e("#245f4e",{roughness:.5,metalness:.3}),0,.92,A+.02,1.56,.07,.85),u(M,e("#2f7a64",{roughness:.45,metalness:.3}),0,.98,A-.16,1.56,.14,.5);let G=7,Z=()=>(G=G*16807%2147483647)/2147483647;for(let F=0;F<46;F++){let q=F<20,it=String(1+Math.floor(Z()*30)).padStart(2,"0"),lt=P(M,it,.1,(Z()-.5)*1.36,(q?1.12:.99)+Z()*.05,q?A-.34+Z()*.36:A+.16+Z()*.24);lt.rotation.x=(Z()-.5)*.35,lt.rotation.z=(Z()-.5)*.35}let $=ri("4",!0);$.scale.setScalar(.15),$.position.set(.4,1.14,A-.05),M.add($);let W=ri("1",!0);W.scale.setScalar(.15),W.position.set(-.42,1.14,A-.1),M.add(W);let T=x(M,Gn(512,512,(F,q)=>{F.fillStyle="#0f3a2e",F.fillRect(0,0,q,q),F.translate(q/2,q);for(let it=0;it<24;it++)F.fillStyle=it%2?"#e5b75f":"#1d5e4b",F.beginPath(),F.moveTo(0,0),F.arc(0,0,800,Math.PI+it*Math.PI/24,Math.PI+(it+1)*Math.PI/24),F.fill()}),1.56,1.5,0,1.8,A-.31,.55);u(M,l,0,.28,A+.53,1.1,.34,.03,.02),u(M,r,0,.62,A+.54,1.5,.03,.03),u(M,r,.6,.72,A+.55,.16,.1,.04,.01);let w=m(M,new Je(1.6,1.6),new Ve({color:"#dff5ea",transparent:!0,opacity:.07,roughness:.05,metalness:0}),0,1.78,A+.5,!1);nt(M,"5",-1.66),nt(M,"6",1.66)}{let M=K.pair,A=-Pe+.22;u(M,o,0,1.38,A,3,2.5,.12,.04),u(M,r,0,1.46,A+.045,2.86,2.34,.05);let G=u(M,e("#134437",{roughness:.95}),0,1.5,A+.06,2.78,2.26,.05),Z={2:"03",9:"19",14:"03",21:"27",25:"10"};for(let $=0;$<30;$++){let W=-1.12+$%6*.448,T=3.42-Math.floor($/6)*.42,w=P(M,Z[$]||"back",.17,0,0,0);w.position.set(W,T,A+.11),w.rotation.x=Math.PI/2}u(M,r,0,3.98,A+.2,1.5,.05,.08,.02);for(let $ of[-.6,.6])u(M,r,$,3.86,A+.1,.03,.14,.2);u(M,o,0,.72,-6.75,2.5,.09,.5,.03),u(M,r,0,.7,-6.75,2.52,.025,.52);for(let $ of[-1.1,1.1])for(let W of[-6.57,-6.93])b(M,r,$,0,W,.03,.02,.72,12);for(let $ of[-.95,.95])b(M,h,$,.81,-6.75,.05,.1,.26),m(M,new $t(.09,.2,.22,32,1,!0),i("#ffe0a6",1.1,{side:ze}),$,1.17,-6.75,!1),V(M,$,1.15,-6.5,1);u(M,d,-.15,.81,-6.75,.42,.06,.28,.01),u(M,c,-.13,.87,-6.75,.38,.05,.25,.01),ht(M,.38,.97,-6.72,.16),yt(M,-2.05,-6.4),yt(M,2.05,-6.4)}{let M=K.wish,A=-5.25,G=e("#d8d2bd",{roughness:.45}),Z=Gn(512,768,(Tt,Mt,Rt)=>{let Bt=Tt.createLinearGradient(0,0,0,Rt);Bt.addColorStop(0,"#0a2f3a"),Bt.addColorStop(.6,"#175a55"),Bt.addColorStop(1,"#2d7c66"),Tt.fillStyle=Bt,Tt.fillRect(0,0,Mt,Rt);for(let Zt=0;Zt<90;Zt++)Tt.fillStyle=`rgba(255,236,180,${.3+Math.random()*.7})`,Tt.beginPath(),Tt.arc(Math.random()*Mt,Math.random()*Rt*.72,Math.random()*2.6+.6,0,7),Tt.fill();Tt.fillStyle="#ffe9b4",Tt.shadowColor="#ffdf9a",Tt.shadowBlur=50,Tt.beginPath(),Tt.arc(Mt*.66,Rt*.27,46,0,7),Tt.fill(),Tt.shadowBlur=0,Tt.fillStyle="#0f4448",Tt.beginPath(),Tt.arc(Mt*.7,Rt*.255,40,0,7),Tt.fill()}),$=new In;$.moveTo(-1.15,0),$.lineTo(-1.15,2),$.absarc(0,2,1.15,Math.PI,0,!0),$.lineTo(1.15,0),$.closePath();let W=new Ln($,{depth:.02,bevelEnabled:!1,curveSegments:40}),T=W.attributes.uv;for(let Tt=0;Tt<T.count;Tt++)T.setXY(Tt,(T.getX(Tt)+1.15)/2.3,T.getY(Tt)/3.15);m(M,W,new ne({map:Z,emissive:"#fff",emissiveMap:Z,emissiveIntensity:.6}),0,.5,-Pe+.2,!1);let w=[];for(let Tt=0;Tt<=40;Tt++){let Mt=Math.PI-Tt/40*Math.PI;w.push(new X(Math.cos(Mt)*1.2,2.5+Math.sin(Mt)*1.2,-Pe+.24))}m(M,new is(new zi([new X(-1.2,.5,-Pe+.24),new X(-1.2,1.6,-Pe+.24),...w,new X(1.2,1.6,-Pe+.24),new X(1.2,.5,-Pe+.24)]),120,.055,12),r);let F=[[1.02,0],[1.16,.06],[1.12,.14],[1.2,.36],[1.28,.44],[1.27,.5],[1.1,.5],[1.05,.4],[1.02,.12],[0,.12]].map(Tt=>new St(...Tt));m(M,new Cn(F,72),G,0,0,A),v(M,r,0,.46,A,1.285,.018);let q=new Ve({color:"#49b09b",transparent:!0,opacity:.72,roughness:.04,metalness:.05,envMapIntensity:1.6,emissive:"#1b6f62",emissiveIntensity:.35}),it=m(M,new Xe(1.06,64),q,0,.41,A,!1);it.rotation.x=-Math.PI/2,b(M,G,0,.12,A,.12,.2,.7),m(M,new Cn([[0,0],[.2,.02],[.46,.16],[.52,.24],[.45,.24],[.2,.1],[0,.1]].map(Tt=>new St(...Tt)),56),G,0,.8,A);let lt=m(M,new Xe(.46,48),q,0,1,A,!1);lt.rotation.x=-Math.PI/2,b(M,r,0,.95,A,.05,.09,.3),_(M,r,0,1.29,A,.075);let _t=new nn({color:"#d8fff2",transparent:!0,opacity:.34,depthWrite:!1});O.push(Tt=>{_t.opacity=.3+Math.sin(Tt*5)*.07,it.position.y=.41+Math.sin(Tt*1.7)*.004});for(let Tt=0;Tt<9;Tt++){let Mt=Tt*.698,Rt=[[.5,1.04],[.62,1.06],[.74,.86],[.8,.42]].map(Bt=>new X(Math.cos(Mt)*Bt[0],Bt[1],A+Math.sin(Mt)*Bt[0]));m(M,new is(new zi(Rt),18,.012,6),_t,0,0,0,!1)}let ft=5,vt=()=>(ft=ft*16807%2147483647)/2147483647;for(let Tt=0;Tt<16;Tt++){let Mt=vt()*6.28,Rt=.35+vt()*.6,Bt=P(M,String(1+Tt).padStart(2,"0"),.09,Math.cos(Mt)*Rt,.4,A+Math.sin(Mt)*Rt);Bt.rotation.x=(vt()-.5)*.3}P(M,"06",.13,.55,.5,A+1.02,1,.2).rotation.x=1.2,yt(M,-1.75,-6.45,1.15),yt(M,1.75,-6.45,1.15)}{let M=K.poe,A=-6.1,G=Gn(512,512,($,W)=>{let T=$.createRadialGradient(W/2,W/2,40,W/2,W/2,W/2);T.addColorStop(0,"#fff0c4"),T.addColorStop(.75,"#f2c777"),T.addColorStop(1,"#b9762f"),$.fillStyle=T,$.fillRect(0,0,W,W),$.strokeStyle="rgba(120,50,20,.55)",$.lineWidth=7;for(let w=-3;w<4;w++)$.beginPath(),$.moveTo(W/2+w*72,0),$.lineTo(W/2+w*72,W),$.moveTo(0,W/2+w*72),$.lineTo(W,W/2+w*72),$.stroke()});x(M,G,1,1,0,2.45,-Pe+.2,.8).geometry=new Xe(.92,56),v(M,o,0,2.45,-Pe+.24,.98,.08,!1),v(M,r,0,2.45,-Pe+.28,.89,.018,!1),u(M,a,0,.86,A,2.2,.09,.72,.02),u(M,d,0,.62,A+.3,2,.24,.04);for(let $=0;$<9;$++)_(M,r,-.88+$*.22,.74,A+.33,.026);u(M,r,0,.85,A+.365,2.2,.02,.02);for(let $ of[-1,1])for(let W of[-.28,.28])u(M,a,$*.98,0,A+W,.09,.86,.09,.02);for(let $ of[-1,1]){let W=u(M,a,$*1.14,.9,A,.26,.07,.72,.02);W.rotation.z=$*.5}b(M,r,0,.95,A-.12,.2,.13,.16),v(M,r,0,1.11,A-.12,.2,.018);for(let $ of[-.05,0,.05])b(M,d,$,1.08,A-.12,.006,.006,.34,6),_(M,i("#ff8a4a",3),$,1.43,A-.12,.011);for(let $ of[-1,1]){b(M,r,$*.72,.95,A-.1,.05,.09,.1),b(M,d,$*.72,1.05,A-.1,.045,.045,.24,20);let W=_(M,i("#ffd27a",3),$*.72,1.34,A-.1,.026);W.scale.y=1.9,V(M,$*.72,1.36,A,.8)}b(M,r,0,.95,A+.2,.36,.33,.02,48),P(M,"22",.13,-.15,.97,A+.21);let Z=P(M,"back",.13,.16,.97,A+.18);for(let $ of[-1,1]){let W=$*1.5;b(M,r,W,3.5,-6.3,.012,.012,1.2,8);let T=_(M,i("#e0553a",.75),W,3.1,-6.3,.33);T.scale.y=.82;for(let w=0;w<6;w++){let F=v(M,r,W,3.1,-6.3,.335,.007,!1);F.rotation.y=w*.5236,F.scale.y=.82}b(M,r,W,3.35,-6.3,.13,.15,.05),b(M,r,W,2.8,-6.3,.15,.13,.05),b(M,d,W,2.46,-6.3,.02,.045,.34,12),V(M,W,3.1,-5.9,1.9)}for(let $ of[-1,1])b(M,d,$*.62,0,-5.05,.26,.24,.1,36),b(M,d,$*.62,.1,-5.05,.27,.27,.07,36)}{let M=K.stack,A=-5.55;u(M,o,0,0,A,3.1,1.02,.62,.04);for(let T=0;T<5;T++)u(M,h,-1.2+T*.6,.2,A+.31,.48,.62,.03,.02),u(M,r,-1.5+T*.6,.14,A+.325,.02,.74,.02);u(M,r,1.5,.14,A+.325,.02,.74,.02),u(M,r,0,.02,A+.03,3.12,.08,.62),u(M,f,0,1.02,A+.02,3.3,.07,.8,.03);let G=11,Z=()=>(G=G*16807%2147483647)/2147483647;for(let T=0;T<17;T++)P(M,String(1+T*7%30).padStart(2,"0"),.17,-.02+Math.sin(T*.55)*.035+(Z()-.5)*.03,1.09+T*.0292,A+.12+(Z()-.5)*.03,0,Z()*6);{let w=e("#8e2f22",{roughness:.35});u(M,w,-1,1.09,A,.74,.2,.56,.03);for(let lt of[-.34,.34])for(let _t of[-.25,.25])u(M,r,-1+lt,1.29,A+_t,.03,.66,.03);u(M,w,-1,1.95,A,.8,.13,.62,.04),u(M,r,-1,1.94,A,.82,.025,.64),x(M,S(384,96,"\u7206\u7C73\u82B1",66,"#ffdf9a","#7a2417",.2),.6,.1,-1,2.016,A+.315,1);let F=420,q=new yr(new Ke(.032,7,5),i("#f6d77c",.32),F),it=new Ze;for(let lt=0;lt<F;lt++){let _t=Z()*6.28,ft=Math.sqrt(Z());it.position.set(-1+Math.cos(_t)*ft*.3,1.3+Z()*.3*(1-ft*.55),A+Math.sin(_t)*ft*.22),it.scale.setScalar(.7+Z()*.6),it.updateMatrix(),q.setMatrixAt(lt,it.matrix)}M.add(q),b(M,r,-1,1.62,A,.12,.15,.14),b(M,r,-1,1.76,A,.012,.012,.2,8),m(M,new te(.7,.66,.52),new Ve({color:"#e8fff5",transparent:!0,opacity:.09,roughness:.04}),-1,1.62,A,!1),V(M,-1,1.65,A+.33,1.3)}let $=(T,w,F)=>{let q=Gn(256,64,it=>{for(let lt=0;lt<16;lt++)it.fillStyle=lt%2?"#f3e8cb":"#9c3425",it.fillRect(lt*16,0,16,64)});m(M,new $t(.11,.08,F,28,1,!0),new ne({map:q,side:ze}),T,1.09+F/2,w);for(let it=0;it<34;it++){let lt=Z()*6.28,_t=Math.sqrt(Z())*.095;m(M,new Ke(.026,7,5),i("#f6d77c",.25),T+Math.cos(lt)*_t,1.09+F+Z()*.045*(1.3-_t*9),w+Math.sin(lt)*_t)}};$(.62,A+.18,.24),$(.88,A+.02,.24);for(let[T,w]of[[1.2,"#c4502f"],[1.38,"#2f8a66"]])b(M,new Ve({color:w,roughness:.1,transparent:!0,opacity:.85}),T,1.09,A+.1,.06,.048,.2,24),b(M,c,T+.02,1.2,A+.1,.007,.007,.22,8);let W=-Pe+.3;for(let T of[1.75,2.35]){u(M,o,0,T,W,2.7,.05,.3),u(M,r,0,T,W+.15,2.7,.05,.015);for(let w=0;w<15;w++){let F=["#a8432f","#dcae58","#2f8a66","#e9dfc2","#3b6e86"][(w*3+(T>2?1:0))%5],q=.24+w%3*.06,it=-1.24+w*.177;b(M,new Ve({color:F,roughness:.12,clearcoat:.6}),it,T+.05,W,.045,.05,q,18),b(M,r,it,T+.05+q,W,.018,.03,.07,14)}}u(M,l,0,2.95,W+.02,2.3,.62,.16,.03),u(M,r,0,2.92,W+.02,2.36,.03,.2),x(M,S(1024,256,"\u8CA9\u8CE3\u90E8",150,"#f1d79b","#12382d",.3),2.16,.5,0,3.26,W+.105,.95);for(let T of[-.85,.05,.95])b(M,r,T,0,-4.75,.17,.2,.03),b(M,r,T,0,-4.75,.025,.025,.62,14),b(M,d,T,.62,-4.75,.2,.18,.1,36),v(M,r,T,.64,-4.75,.195,.012)}{let M=K.escape,A=-5.9;for(let W of[-1.25,1.25])for(let T of[-.36,.36])b(M,r,W,0,A+T,.035,.022,.24,12);u(M,p,0,.23,A,2.8,.22,1.02,.06);for(let W of[-.62,.62])u(M,p,W,.42,A+.08,1.22,.2,.86,.08);u(M,p,0,.3,A-.42,2.8,.98,.26,.11);for(let W=0;W<6;W++)for(let T=0;T<2;T++)_(M,r,-1.05+W*.42,.82+T*.25,A-.285,.018);for(let W of[-1,1])u(M,p,W*1.36,.23,A,.26,.6,1.02,.1);for(let[W,T,w]of[[-.95,d,.25],[.98,r,-.2]])u(M,T===r?e("#c89a48",{roughness:.95}):T,W,.6,A-.16,.42,.42,.15,.07).rotation.set(-.25,0,w);let G=P(M,"18",.105,.42,0,A+.62,1,-.35);G.rotation.x=1.42,V(M,.42,.12,A+.74,.7);let Z=P(M,"05",.105,-.4,0,A+.2),$=ri("w",!1);$.scale.setScalar(.52),$.position.set(-1,0,-4.75),$.rotation.y=.95,M.add($),O.push(W=>{$.parts.head.rotation.y=Math.sin(W*.7)*.32,$.parts.head.rotation.x=.1+Math.sin(W*1.1)*.05,G.position.x=.42+Math.sin(W*.9)*.05}),b(M,r,1.95,0,-6.2,.2,.22,.04),b(M,r,1.95,0,-6.2,.022,.022,1.75,12),m(M,new $t(.16,.32,.36,40,1,!0),i("#ffdda0",1.1,{side:ze}),1.95,1.86,-6.2,!1),V(M,1.95,1.8,-5.8,1.9);{let W=new Qt;W.position.set(-2,0,-6.2),W.rotation.y=.75,M.add(W);for(let w=0;w<3;w++){let F=w*2.094+.5;b(W,o,Math.cos(F)*.2,0,Math.sin(F)*.2,.02,.026,1.15,10).rotation.set(Math.sin(F)*-.3,0,Math.cos(F)*.3)}u(W,l,0,1.12,0,.3,.36,.5,.04),u(W,r,0,1.12,0,.31,.025,.51);let T=b(W,r,0,1.22,.36,.075,.06,.24,24);T.rotation.x=Math.PI/2;for(let w of[[0,1.72,-.2],[0,1.72,.24]]){let F=ht(W,...w,.21);F.rotation.y=Math.PI/2}}Y(M,"nye",0,1.52,2.35)}let at=Gn(512,512,M=>{let A=M.createRadialGradient(256,256,150,256,256,256);A.addColorStop(0,"rgba(255,200,100,0)"),A.addColorStop(.55,"rgba(255,206,116,.16)"),A.addColorStop(.78,"rgba(255,216,136,.85)"),A.addColorStop(.84,"rgba(255,206,116,.28)"),A.addColorStop(1,"rgba(255,200,100,0)"),M.fillStyle=A,M.fillRect(0,0,512,512)}),z={};for(let[M,A,G,Z]of[["slam",4.2,2.4,2.4],["spin",4.8,2.3,2.3],["curl",4.9,2.3,4.6],["push",6.3,2.7,2.3],["pair",6.5,3.4,1.9],["wish",5.25,3.5,3.5],["poe",5.95,3.3,2.2],["stack",5.4,4.3,2.1],["escape",5.7,4,2.3]]){let $=new Nt(new Je(G,Z),new nn({map:at,transparent:!0,blending:Bn,depthWrite:!1}));$.rotation.x=-Math.PI/2,$.position.set(0,.015,-A),K[M].add($),z[M]=$}return{bay:K,spot:z,live:O}}function cv(n,t){let e=document.createElement("canvas");e.width=512,e.height=256;let i=e.getContext("2d"),s=i.createLinearGradient(0,0,0,256);s.addColorStop(0,"#ffe9bd"),s.addColorStop(.25,"#8d7a55"),s.addColorStop(.5,"#27483b"),s.addColorStop(1,"#0d1f18"),i.fillStyle=s,i.fillRect(0,0,512,256),i.fillStyle="#fff3d0";for(let c=0;c<9;c++)i.fillRect(c*57+10,84,16,26);i.fillRect(190,6,130,26);let r=new tn(e);r.mapping=Ss,r.colorSpace=ge;let o=new es(t);n.environment=o.fromEquirectangular(r).texture,o.dispose(),r.dispose(),n.environmentIntensity=.5;let a=new rs("#ffd79a",30,0,1.7);a.position.set(0,Kn-1.15,0),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-.002,a.shadow.normalBias=.02,a.shadow.radius=5,a.shadow.camera.near=.3,a.shadow.camera.far=12;let l=new wr("#ffdca6",58,14,.62,.9,1.6);return n.add(a,l,l.target,new ss("#ffe2b8","#173c30",.42)),c=>{let f=Math.sin(c),h=-Math.cos(c);l.position.set(f*2.2,Kn-.5,h*2.2),l.target.position.set(f*5.6,.7,h*5.6)}}function hv(n,t,e,i=0,s=0){let r=Math.sin(t),o=-Math.cos(t),a=(e<.8?1.9:1.7)-s*2.6;n.fov=e<.8?57:46,n.aspect=e,n.position.set(-r*a,2.15-s*.35,-o*a),n.lookAt(r*6,1.42+i*6-s*.4,o*6),n.updateProjectionMatrix()}function nd(n){let{cv:t}=n,e=new gr({canvas:t,antialias:!0,powerPreference:"high-performance"}),i=new xr,s=new un(57,1,.1,40),r=devicePixelRatio||1,o=r<1.5?1.25:1.5,a=r<1.5?2:Math.min(r,2.5);n.fine=!matchMedia("(pointer:coarse)").matches,n.max=e.capabilities.maxTextureSize,e.setPixelRatio(a),i.background=new ee("#071a15"),e.toneMapping=lo,e.toneMappingExposure=1.08,e.shadowMap.enabled=!0,e.shadowMap.type=ao;let l=lv(i,n),c=cv(i,e);e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;let f={},h=D=>D-Math.PI*2*Math.round(D/(Math.PI*2));_i.forEach((D,R)=>{let B=document.createElement("button");B.type="button",B.className="tg",B.dataset.room=D,B.innerHTML=`${n.icon(D)}<span><b>${n.names[D]}</b><i>\u9EDE\u4E00\u4E0B\u958B\u59CB\u73A9</i></span>`,B.onclick=()=>k(D),B.onfocus=()=>{B.matches(":focus-visible")&&C(R)},n.tags.append(B),f[D]=B});let p=n.at===void 0?be?0:-.75:n.at,d=n.at||0,g=0,y=!0,m=0,u=0,b=performance.now(),_=null,v=null,I=2,E=0,L=0,P=-1,x=new X,S=new xi,C=D=>{d=p+h(D*vn-p)},U=D=>{d=(Math.round(d/vn)+D)*vn},k=D=>{if(v)return;let R=_i.indexOf(D);C(R),_=null,Ct("clink",.35),f[D].classList.add("wait");let B=performance.now(),V=Math.min(1,Math.abs(h(R*vn-p))/vn);v={z:0,f:O=>{let K=Math.max(0,Math.min(1,(O-B-V*380)/(be?1:720)));v.z=K*K*(3-2*K),n.fade(Math.max(0,(K-.45)/.55)),K===1&&!v.done&&(v.done=1,Promise.resolve(n.play(D)).then(()=>{f[D].classList.remove("wait"),v=null,n.fade(0),I=3}))}}};t.onpointerdown=D=>{v||(t.setPointerCapture(D.pointerId),_={id:D.pointerId,x:D.clientX,y:D.clientY,sx:D.clientX,sy:D.clientY,vx:0,t:D.timeStamp,far:0,yaw:p})},t.onpointermove=D=>{if(!_||D.pointerId!==_.id)return;let R=D.clientX-_.x,B=D.clientY-_.y,V=Math.max(1,D.timeStamp-_.t);_.far=Math.max(_.far,Math.hypot(D.clientX-_.sx,D.clientY-_.sy));let O=-1.05/Math.min(m,620);p+=R*O,g=Math.max(-.2,Math.min(.42,g+B*.0016)),_.vx=_.vx*.6+R*O/V*.4,_.x=D.clientX,_.y=D.clientY,_.t=D.timeStamp,d=p,_.far>24&&n.idle()},t.onpointerup=t.onpointercancel=D=>{if(!_||D.pointerId!==_.id)return;let R=_;if(_=null,R.far<9&&D.type==="pointerup")return d=Math.round(p/vn)*vn,H(D);let B=p-R.yaw,V=D.timeStamp-R.t>90?0:R.vx;d=Math.round((p+V*260+Math.sign(B)*Math.min(.3,Math.abs(B)*1.4)*vn)/vn)*vn};let H=D=>{let R=t.getBoundingClientRect();S.setFromCamera(new St((D.clientX-R.left)/R.width*2-1,1-(D.clientY-R.top)/R.height*2),s);for(let B of S.intersectObjects(_i.map(V=>l.bay[V]),!0)){if(B.object.material.blending===Bn)continue;if(B.object.userData.poster)return n.zoom&&n.zoom(B.object.userData.poster);let V=B.object;for(;V&&!_i.some(tt=>l.bay[tt]===V);)V=V.parent;let O=_i.find(tt=>l.bay[tt]===V),K=Math.hypot(B.point.x,B.point.z);return O!=="pair"&&K>Pe-.4||O==="slam"&&K>6.2?void 0:k(O)}},et=D=>{document.querySelector("dialog[open]:not(#lo)")||(D.key==="ArrowLeft"||D.key==="ArrowRight")&&(U(D.key==="ArrowLeft"?-1:1),n.idle(),D.preventDefault())};document.addEventListener("keydown",et);let Q=D=>{D.preventDefault();let R=Math.abs(D.deltaX)>Math.abs(D.deltaY)?D.deltaX:D.deltaY;Math.abs(R)>8&&D.timeStamp-(Q.t||-1e9)>330&&(Q.t=D.timeStamp,U(R>0?1:-1),n.idle())};t.addEventListener("wheel",Q,{passive:!1});let ut=D=>{if(!y)return;requestAnimationFrame(ut);let R=D-b,B=Math.min(.05,R/1e3);if(document.hidden||!v&&I<1&&document.querySelector("dialog[open]:not(#lo)")){b=D;return}let V=!_&&!v&&Math.abs(d-p)<8e-4;if(V&&I<1&&R<31)return;b=D;let O=t.clientWidth,K=t.clientHeight;if(!O||!K)return;(O!==m||K!==u)&&(m=O,u=K,e.setSize(O,K,!1)),!V&&D-st>2500&&R<400&&L<600&&(L++,E=E*.95+R*.05,L>45&&E>36&&a>o&&(a=Math.max(o,a*.85),e.setPixelRatio(a),e.setSize(m,u,!1),L=0,E=0)),v&&v.f(D),_||(p+=(d-p)*(be?1:1-Math.exp(-(n.at===void 0&&D-st<1800?2.6:7)*B)),g*=Math.exp(-3*B));let tt=D/1e3;for(let ht of l.live)be||ht(tt);hv(s,p,m/u,g,v?v.z:0),c(p);let Y=0,nt=9;_i.forEach((ht,xt)=>{let yt=Math.abs(h(xt*vn-p));yt<nt&&(nt=yt,Y=xt)}),_i.forEach((ht,xt)=>{let yt=h(xt*vn-p),J=xt===Y,[at,z]=ov[ht],M=xt*vn,A=f[ht];l.spot[ht].material.opacity=(J?.95:.55)+(be?0:Math.sin(tt*2.4+xt)*.12),x.set(Math.sin(M)*at,z,-Math.cos(M)*at).project(s);let G=(x.x+1)/2*m,Z=Math.min((1-x.y)/2*u+12,u-(u<560?118:152)),$=Math.abs(yt)<1.1&&x.z<1&&G>-70&&G<m+70;A.style.visibility=$?"":"hidden",$&&(A.style.transform=`translate(${G.toFixed(1)}px,${Z.toFixed(1)}px) translateX(-50%)`,A.classList.toggle("m",J))}),Y!==P&&(P=Y,n.look&&n.look(_i[Y])),e.render(i,s),I>0&&I--},st=performance.now();requestAnimationFrame(ut),t.addEventListener("webglcontextlost",D=>{D.preventDefault(),y&&(j.lost=!0)});let j={lost:!1,step:U,go:k,get yaw(){return Math.round(d/vn)*vn},get at(){return _i[P]},info:()=>({...e.info.render,dpr:a,slow:E}),wake(){I=3},stop(){y=!1,document.removeEventListener("keydown",et),i.traverse(D=>{if(D.geometry&&D.geometry.dispose(),D.material)for(let R of[D.material].flat()){for(let B of["map","emissiveMap"])R[B]&&R[B].dispose();R.dispose()}}),i.environment&&i.environment.dispose(),e.dispose(),e.forceContextLoss()}};return j}return ld(uv);})();
