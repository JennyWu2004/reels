(()=>{var Cf=0,ru=1,If=2;var Qa=1,Pf=2,Vr=3,_s=0,un=1,Ue=2,Ys=0,Ai=1,In=2,au=3,ou=4,Lf=5;var Zs=100,Df=101,Nf=102,Uf=103,Ff=104,Of=200,Bf=201,zf=202,Gf=203,lu=204,cu=205,kf=206,Vf=207,Hf=208,Wf=209,Xf=210,qf=211,Yf=212,Zf=213,$f=214,fl=0,pl=1,ml=2,wr=3,gl=4,xl=5,_l=6,vl=7,Kl=0,Jf=1,Kf=2,Ei=0,hu=1,uu=2,du=3,ja=4,fu=5,pu=6,mu=7;var gu=300,Ji=301,vs=302,to=303,eo=304,Xi=1e3,Mi=1001,yl=1002,We=1003,Ql=1004;var xu=1005;var Rn=1006,Qf=1007;var $s=1008;var Un=1009,_u=1010,vu=1011,Hr=1012,jl=1013,di=1014,Pn=1015,fi=1016,tc=1017,ec=1018,Js=1020,yu=35902,Mu=35899,Su=1021,bu=1022,pi=1023,bi=1026,Ri=1027,nc=1028,ic=1029,ys=1030,sc=1031;var rc=1033,no=33776,io=33777,so=33778,ro=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,dc=37496,fc=37488,pc=37489,ao=37490,mc=37491,gc=37808,xc=37809,_c=37810,vc=37811,yc=37812,Mc=37813,Sc=37814,bc=37815,Tc=37816,wc=37817,Ac=37818,Ec=37819,Rc=37820,Cc=37821,Ic=36492,Pc=36494,Lc=36495,Dc=36283,Nc=36284,oo=36285,Uc=36286;var xa=2300,Ml=2301,ul=2302,Xh=2303,qh=2400,Yh=2401,Zh=2402;var jf=3200;var lo=0,tp=1,Ki="",En="srgb",_a="srgb-linear",va="linear",Ce="srgb";var dl=7680;var ep=519,np=512,ip=513,sp=514,Tu=515,rp=516,ap=517,wu=518,Au=519,Eu=35044;var Ru="300 es",Jn=2e3,Ar=2001;function e0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var n0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(n0.Float16Array=Float16Array);function i0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function op(){let i=ya("canvas");return i.style.display="block",i}var zd={},Er=null;function Ma(...i){let t="THREE."+i.shift();Er?Er("log",t,...i):console.log(t,...i)}function lp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=lp(i);let t="THREE."+i.shift();if(Er)Er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=lp(i);let t="THREE."+i.shift();if(Er)Er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Si(...i){let t=i.join(" ");t in zd||(zd[t]=!0,Qt(...i))}function cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hp={[fl]:fl,[ml]:_l,[gl]:gl,[wr]:xl,[pl]:pl,[_l]:ml,[vl]:vl,[xl]:wr},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gh=Math.PI/180,Sa=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function s0(i,t){return(i%t+t)%t}function xh(i,t,e){return(1-e)*i+e*t}function Fc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function up(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function dp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Nu=class Nu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nu.prototype.isVector2=!0;var ct=Nu,Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],d=r[a+1],f=r[a+2],x=r[a+3];if(p!==x||l!==u||c!==d||h!==f){let m=l*u+c*d+h*f+p*x;m<0&&(u=-u,d=-d,f=-f,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);g=Math.sin(g*v)/w,o=Math.sin(o*v)/w,l=l*g+u*o,c=c*g+d*o,h=h*g+f*o,p=p*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+f*o,p=p*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=v,c*=v,h*=v,p*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],d=r[a+2],f=r[a+3];return t[e]=o*f+h*p+l*d-c*u,t[e+1]=l*f+h*u+c*p-o*d,t[e+2]=c*f+h*d+o*u-l*p,t[e+3]=h*f-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),d=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*d*f,this._y=c*d*p-u*h*f,this._z=c*h*f+u*d*p,this._w=c*h*p-u*d*f;break;case"YXZ":this._x=u*h*p+c*d*f,this._y=c*d*p-u*h*f,this._z=c*h*f-u*d*p,this._w=c*h*p+u*d*f;break;case"ZXY":this._x=u*h*p-c*d*f,this._y=c*d*p+u*h*f,this._z=c*h*f+u*d*p,this._w=c*h*p-u*d*f;break;case"ZYX":this._x=u*h*p-c*d*f,this._y=c*d*p+u*h*f,this._z=c*h*f-u*d*p,this._w=c*h*p+u*d*f;break;case"YZX":this._x=u*h*p+c*d*f,this._y=c*d*p+u*h*f,this._z=c*h*f-u*d*p,this._w=c*h*p-u*d*f;break;case"XZY":this._x=u*h*p-c*d*f,this._y=c*d*p-u*h*f,this._z=c*h*f+u*d*p,this._w=c*h*p+u*d*f;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=n+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uu=class Uu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _h.copy(this).projectOnVector(t),this.sub(_h)}reflect(t){return this.sub(_h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uu.prototype.isVector3=!0;var D=Uu,_h=new D,Gd=new Kn,Fu=class Fu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],d=n[5],f=n[8],x=s[0],m=s[3],g=s[6],v=s[1],w=s[4],M=s[7],A=s[2],b=s[5],_=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*m+o*w+l*b,r[6]=a*g+o*M+l*_,r[1]=c*x+h*v+p*A,r[4]=c*m+h*w+p*b,r[7]=c*g+h*M+p*_,r[2]=u*x+d*v+f*A,r[5]=u*m+d*w+f*b,r[8]=u*g+d*M+f*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,u=o*l-h*r,d=c*r-a*l,f=e*p+n*u+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=p*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fu.prototype.isMatrix3=!0;var se=Fu,vh=new se,kd=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r0(){let i={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_a]:{primaries:t,whitePoint:n,transfer:va,toXYZ:kd,fromXYZ:Vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:kd,fromXYZ:Vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var Se=r0();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,Sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ar===void 0&&(ar=ya("canvas")),ar.width=t.width,ar.height=t.height;let s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ya("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},a0=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yh(s[a].image)):r.push(yh(s[a]))}else r=yh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var o0=0,Mh=new D,Cn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Rn,a=$s,o=pi,l=Un,c=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Ms(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=gu;Cn.DEFAULT_ANISOTROPY=1;var Ou=class Ou{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],d=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(d+1)/2,A=(g+1)/2,b=(h+u)/4,_=(p+x)/4,T=(f+m)/4;return w>M&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=_/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-f)*(m-f)+(p-x)*(p-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(p-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ou.prototype.isVector4=!0;var Ne=Ou,bl=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ba=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jl=class Jl{constructor(t,e,n,s,r,a,o,l,c,h,p,u,d,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,u,d,f,x,m)}set(t,e,n,s,r,a,o,l,c,h,p,u,d,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=u,g[3]=d,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),a=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*p,f=o*h,x=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=d+f*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=f+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*p,f=c*h,x=c*p;e[0]=u+x*o,e[4]=f*o-d,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=d*o-f,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*p,f=c*h,x=c*p;e[0]=u-x*o,e[4]=-a*p,e[8]=f+d*o,e[1]=d+f*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*p,f=o*h,x=o*p;e[0]=l*h,e[4]=f*c-d,e[8]=u*c+x,e[1]=l*p,e[5]=x*c+u,e[9]=d*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-u*p,e[8]=f*p+d,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*p+f,e[10]=u-x*p}else if(t.order==="XZY"){let u=a*l,d=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+x,e[5]=a*h,e[9]=d*p-f,e[2]=f*p-d,e[6]=o*h,e[10]=x*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l0,t,c0)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ls.crossVectors(n,zn),ls.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ls.crossVectors(n,zn)),ls.normalize(),Io.crossVectors(zn,ls),s[0]=ls.x,s[4]=Io.x,s[8]=zn.x,s[1]=ls.y,s[5]=Io.y,s[9]=zn.y,s[2]=ls.z,s[6]=Io.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],d=n[13],f=n[2],x=n[6],m=n[10],g=n[14],v=n[3],w=n[7],M=n[11],A=n[15],b=s[0],_=s[4],T=s[8],P=s[12],C=s[1],N=s[5],O=s[9],F=s[13],z=s[2],H=s[6],$=s[10],G=s[14],et=s[3],q=s[7],it=s[11],xt=s[15];return r[0]=a*b+o*C+l*z+c*et,r[4]=a*_+o*N+l*H+c*q,r[8]=a*T+o*O+l*$+c*it,r[12]=a*P+o*F+l*G+c*xt,r[1]=h*b+p*C+u*z+d*et,r[5]=h*_+p*N+u*H+d*q,r[9]=h*T+p*O+u*$+d*it,r[13]=h*P+p*F+u*G+d*xt,r[2]=f*b+x*C+m*z+g*et,r[6]=f*_+x*N+m*H+g*q,r[10]=f*T+x*O+m*$+g*it,r[14]=f*P+x*F+m*G+g*xt,r[3]=v*b+w*C+M*z+A*et,r[7]=v*_+w*N+M*H+A*q,r[11]=v*T+w*O+M*$+A*it,r[15]=v*P+w*F+M*G+A*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],d=t[14],f=t[3],x=t[7],m=t[11],g=t[15],v=l*d-c*u,w=o*d-c*p,M=o*u-l*p,A=a*d-c*h,b=a*u-l*h,_=a*p-o*h;return e*(x*v-m*w+g*M)-n*(f*v-m*A+g*b)+s*(f*w-x*A+g*_)-r*(f*M-x*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],d=t[11],f=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,w=e*l-s*a,M=e*c-r*a,A=n*l-s*o,b=n*c-r*o,_=s*c-r*l,T=h*x-p*f,P=h*m-u*f,C=h*g-d*f,N=p*m-u*x,O=p*g-d*x,F=u*g-d*m,z=v*F-w*O+M*N+A*C-b*P+_*T;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(o*F-l*O+c*N)*H,t[1]=(s*O-n*F-r*N)*H,t[2]=(x*_-m*b+g*A)*H,t[3]=(u*b-p*_-d*A)*H,t[4]=(l*C-a*F-c*P)*H,t[5]=(e*F-s*C+r*P)*H,t[6]=(m*M-f*_-g*w)*H,t[7]=(h*_-u*M+d*w)*H,t[8]=(a*O-o*C+c*T)*H,t[9]=(n*C-e*O-r*T)*H,t[10]=(f*b-x*M+g*v)*H,t[11]=(p*M-h*b-d*v)*H,t[12]=(o*P-a*N-l*T)*H,t[13]=(e*N-n*P+s*T)*H,t[14]=(x*w-f*A-m*v)*H,t[15]=(h*A-p*w+u*v)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,u=r*c,d=r*h,f=r*p,x=a*h,m=a*p,g=o*p,v=l*c,w=l*h,M=l*p,A=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*A,s[1]=(d+M)*A,s[2]=(f-w)*A,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(u+g))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(f+w)*_,s[9]=(m-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let c=1/a,h=1/o,p=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=p,ai.elements[9]*=p,ai.elements[10]*=p,e.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===Jn)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ar)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===Jn)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ar)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jl.prototype.isMatrix4=!0;var be=Jl,or=new D,ai=new be,l0=new D(0,0,0),c0=new D(1,1,1),ls=new D,Io=new D,zn=new D,Hd=new be,Wd=new Kn,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},h0=0,Xd=new D,lr=new Kn,zi=new be,Po=new D,sa=new D,u0=new D,d0=new Kn,qd=new D(1,0,0),Yd=new D(0,1,0),Zd=new D(0,0,1),$d={type:"added"},f0={type:"removed"},cr={type:"childadded",child:null},Sh={type:"childremoved",child:null},bh=!0,Th=!0,Je=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Qn,n=new Kn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new se}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=bh,this.matrixWorldAutoUpdate=Th,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(qd,t)}rotateY(t){return this.rotateOnAxis(Yd,t)}rotateZ(t){return this.rotateOnAxis(Zd,t)}translateOnAxis(t,e){return Xd.copy(t).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qd,t)}translateY(t){return this.translateOnAxis(Yd,t)}translateZ(t){return this.translateOnAxis(Zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(sa,Po,this.up):zi.lookAt(Po,sa,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(zi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($d),cr.child=t,this.dispatchEvent(cr),cr.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(f0),Sh.child=t,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($d),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,u0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,d0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),u=a(t.skeletons),d=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Th=t}};Je.DEFAULT_UP=new D(0,1,0);var oe=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},p0={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,f=.005;c.inputState.pinching&&u>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function wh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=s0(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wh(a,r,t+1/3),this.g=wh(a,r,t),this.b=wh(a,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=En){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let n=fp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return Se.workingToColorSpace(_n.copy(this),t),Math.round(pe(_n.r*255,0,255))*65536+Math.round(pe(_n.g*255,0,255))*256+Math.round(pe(_n.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=En){Se.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==En?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Fs),oi.s===0&&(oi.h=Fs.h),Fs.s===0&&(Fs.h=oi.h);let n=xh(oi.h,Fs.h,e),s=xh(oi.s,Fs.s,e),r=xh(oi.l,Fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Zt;Zt.NAMES=fp;var wa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Aa=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new D,Gi=new D,Ah=new D,ki=new D,hr=new D,ur=new D,Jd=new D,Eh=new D,Rh=new D,Ch=new D,Ih=new Ne,Ph=new Ne,Lh=new Ne,Ir=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Gi.subVectors(n,e),Ah.subVectors(t,e);let a=li.dot(li),o=li.dot(Gi),l=li.dot(Ah),c=Gi.dot(Gi),h=Gi.dot(Ah),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-d-f,f,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ih.setScalar(0),Ph.setScalar(0),Lh.setScalar(0),Ih.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Lh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ih,r.x),a.addScaledVector(Ph,r.y),a.addScaledVector(Lh,r.z),a}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Gi.subVectors(t,e),li.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),li.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,n),ur.subVectors(r,n),Eh.subVectors(t,n);let l=hr.dot(Eh),c=ur.dot(Eh);if(l<=0&&c<=0)return e.copy(n);Rh.subVectors(t,s);let h=hr.dot(Rh),p=ur.dot(Rh);if(h>=0&&p<=h)return e.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(hr,a);Ch.subVectors(t,r);let d=hr.dot(Ch),f=ur.dot(Ch);if(f>=0&&d<=f)return e.copy(r);let x=d*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(ur,o);let m=h*f-d*p;if(m<=0&&p-h>=0&&d-f>=0)return Jd.subVectors(r,s),o=(p-h)/(p-h+(d-f)),e.copy(s).addScaledVector(Jd,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(hr,a).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ra),Do.subVectors(this.max,ra),dr.subVectors(t.a,ra),fr.subVectors(t.b,ra),pr.subVectors(t.c,ra),!Dh(m0,dr,fr,pr,Do)))return!1;cs.subVectors(fr,dr),hs.subVectors(pr,fr),Os.subVectors(dr,pr);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Os.z,Os.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Os.z,0,-Os.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Os.y,Os.x,0];return Dh(e,dr,fr,pr,Do)?(No.crossVectors(cs,hs),e=[No.x,No.y,No.z],Dh(e,dr,fr,pr,Do)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new D,new D,new D,new D,new D,new D,new D,new D],ci=new D,Lo=new wi,dr=new D,fr=new D,pr=new D,cs=new D,hs=new D,Os=new D,ra=new D,Do=new D,No=new D,Bs=new D,m0=[1,0,0,0,1,0,0,0,1];function Dh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tn=new D,Uo=new ct,g0=0,vn=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eu,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):up(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dp(t,this.array)}};var Pr=class extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},x0=new wi,aa=new D,Nh=new D,jn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):x0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Nh)),this.expandByPoint(aa.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_0=0,$n=new be,Uh=new Je,mr=new D,Gn=new wi,oa=new wi,vi=new D,Fo=new D,Oo=new D,Ee=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e0(t)?Lr:Pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Uh.lookAt(t),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fo.addVectors(this.boundingBox.min,Gn.min),Oo.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Fo),this.boundingBox.expandByPoint(Oo)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Fo.addVectors(Gn.min,oa.min),Oo.addVectors(Gn.max,oa.max),Gn.expandByPoint(Fo),Gn.expandByPoint(Oo)):(Gn.expandByPoint(oa.min),Gn.expandByPoint(oa.max))}Gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(mr.fromBufferAttribute(t,c),vi.add(mr)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;let h=new D,p=new D,u=new D,d=new ct,f=new ct,x=new ct,m=new D,g=new D;function v(P,C,N){c[P]=c[C]=c[N]=1,h.fromBufferAttribute(n,P),p.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,N),p.sub(h),u.sub(h),f.sub(d),x.sub(d);let O=1/(f.x*x.y-x.x*f.y);isFinite(O)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(O),g.copy(u).multiplyScalar(f.x).addScaledVector(p,-x.x).multiplyScalar(O),o[P].add(m),o[C].add(m),o[N].add(m),l[P].add(g),l[C].add(g),l[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,C=w.length;P<C;++P){let N=w[P],O=N.start,F=N.count;for(let z=O,H=Math.min(t.count,O+F);z<H;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new D,A=new D,b=new D,_=new D;function T(P){b.fromBufferAttribute(s,P),_.copy(b);let C=o[P];M.copy(C),M.sub(b.multiplyScalar(b.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),A.crossVectors(_,C);let O=A.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,O)}for(let P=0,C=n.count;P<C;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,p=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){let f=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),d=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[f++]=c[d++]}return new vn(u,h,p)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ea=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Eu,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var An=new D,Dr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Oc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):up(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dp(t,this.data.array)}},Fh=new D,v0=new D,y0=new se,hi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fh.subVectors(n,e).cross(v0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||y0.getNormalMatrix(t),s=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},M0=0,ti=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Ai,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ei=class extends ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gr,la=new D,xr=new D,_r=new D,vr=new ct,ca=new ct,pp=new be,Bo=new D,ha=new D,zo=new D,Qd=new ct,Oh=new ct,jd=new ct,ui=class extends Je{constructor(t=new ei){if(super(),this.isSprite=!0,this.type="Sprite",gr===void 0){gr=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ea(e,5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute("position",new Dr(n,3,0,!1)),gr.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=gr,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xr.setFromMatrixScale(this.matrixWorld),pp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xr.multiplyScalar(-_r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Go(Bo.set(-.5,-.5,0),_r,a,xr,s,r),Go(ha.set(.5,-.5,0),_r,a,xr,s,r),Go(zo.set(.5,.5,0),_r,a,xr,s,r),Qd.set(0,0),Oh.set(1,0),jd.set(1,1);let o=t.ray.intersectTriangle(Bo,ha,zo,!1,la);if(o===null&&(Go(ha.set(-.5,.5,0),_r,a,xr,s,r),Oh.set(0,1),o=t.ray.intersectTriangle(Bo,zo,ha,!1,la),o===null))return;let l=t.ray.origin.distanceTo(la);l<t.near||l>t.far||e.push({distance:l,point:la.clone(),uv:Ir.getInterpolation(la,Bo,ha,zo,Qd,Oh,jd,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Go(i,t,e,n,s,r){vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ca.x=r*vr.x-s*vr.y,ca.y=s*vr.x+r*vr.y):ca.copy(vr),i.copy(t),i.x+=ca.x,i.y+=ca.y,i.applyMatrix4(pp)}var Hi=new D,Bh=new D,ko=new D,Vo=new D,ds=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bh.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Vo.copy(this.origin).sub(Bh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ko),o=Vo.dot(this.direction),l=-Vo.dot(ko),c=Vo.lengthSq(),h=Math.abs(1-a*a),p,u,d,f;if(h>0)if(p=a*l-o,u=a*o-l,f=r*h,p>=0)if(u>=-f)if(u<=f){let x=1/h;p*=x,u*=x,d=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-f?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+c):u<=f?(p=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Bh).addScaledVector(ko,u),d}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,u=t.y-a.y,d=t.z-a.z,f=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,w=n.z-a.z,M=Math.abs(l),A=Math.abs(c),b=Math.abs(h),_,T,P,C,N,O,F,z,H,$,G,et;if(M>=A&&M>=b?(P=l,O=p,H=f,et=g,l>=0?(_=c,T=h,C=u,N=d,F=x,z=m,$=v,G=w):(_=h,T=c,C=d,N=u,F=m,z=x,$=w,G=v)):A>=b?(P=c,O=u,H=x,et=v,c>=0?(_=h,T=l,C=d,N=p,F=m,z=f,$=w,G=g):(_=l,T=h,C=p,N=d,F=f,z=m,$=g,G=w)):(P=h,O=d,H=m,et=w,h>=0?(_=l,T=c,C=p,N=u,F=f,z=x,$=g,G=v):(_=c,T=l,C=u,N=p,F=x,z=f,$=v,G=g)),P===0)return null;let q=_/P,it=T/P,xt=1/P,Pt=C-q*O,te=N-it*O,J=F-q*H,bt=z-it*H,Ft=$-q*et,Yt=G-it*et,Tt=Ft*bt-Yt*J,Wt=Pt*Yt-te*Ft,Le=J*te-bt*Pt;if(s){if(Tt<0||Wt<0||Le<0)return null}else if((Tt<0||Wt<0||Le<0)&&(Tt>0||Wt>0||Le>0))return null;let Xt=Tt+Wt+Le;if(Xt===0)return null;let he=xt*(Tt*O+Wt*H+Le*et);return(Xt>0?he<0:he>0)?null:this.at(he/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tf=new be,zs=new ds,Ho=new jn,ef=new D,Wo=new D,Xo=new D,qo=new D,nf=new D,sf=new D,rf=new D,Yo=new ct,Zo=new ct,$o=new ct,zh=new Ne,Jo=new Ne,af=new D,Ko=new D,X=class extends Je{constructor(t=new Ee,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Jo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(zh.fromBufferAttribute(a[c],e),o?Jo.addScaledVector(zh,p):Jo.addScaledVector(zh.sub(n),p))}n.add(Jo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(Ho.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ho,ef)===null||zs.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(r).invert(),zs.copy(t.ray).applyMatrix4(tf),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],g=a[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=w;M<A;M+=3){let b=o.getX(M),_=o.getX(M+1),T=o.getX(M+2);s=Qo(this,g,t,n,c,h,p,b,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=f,g=x;m<g;m+=3){let v=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=Qo(this,a,t,n,c,h,p,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],g=a[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=w;M<A;M+=3){let b=M,_=M+1,T=M+2;s=Qo(this,g,t,n,c,h,p,b,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=f,g=x;m<g;m+=3){let v=m,w=m+1,M=m+2;s=Qo(this,a,t,n,c,h,p,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function S0(i,t,e,n,s,r,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===_s,o),l===null)return null;Ko.copy(o),Ko.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ko);return c<e.near||c>e.far?null:{distance:c,point:Ko.clone(),object:i}}function Qo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Wo),i.getVertexAttribute("position",l,Xo),i.getVertexAttribute("position",c,qo);let h=S0(i,t,e,n,Wo,Xo,qo,af);if(h){let p=new D;Ir.getBarycoord(af,Wo,Xo,qo,p),s&&(i.getVertexAttribute("uv",o,Yo),i.getVertexAttribute("uv",l,Zo),i.getVertexAttribute("uv",c,$o),h.uv=new ct().addScaledVector(Yo,p.x).addScaledVector(Zo,p.y).addScaledVector($o,p.z)),r&&(i.getVertexAttribute("uv1",o,Yo),i.getVertexAttribute("uv1",l,Zo),i.getVertexAttribute("uv1",c,$o),h.uv1=new ct().addScaledVector(Yo,p.x).addScaledVector(Zo,p.y).addScaledVector($o,p.z)),a&&(i.getVertexAttribute("normal",o,nf),i.getVertexAttribute("normal",l,sf),i.getVertexAttribute("normal",c,rf),h.normal=new D().addScaledVector(nf,p.x).addScaledVector(sf,p.y).addScaledVector(rf,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Ir.getNormal(Wo,Xo,qo,u.normal),h.face=u,h.barycoord=p}return h}var Ra=class extends Cn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=We,h=We,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class extends vn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new be,of=new be,jo=[],lf=new wi,b0=new be,ua=new X,da=new jn,Vs=class extends X{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,b0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),lf.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),da.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),of.multiplyMatrices(n,yr),ua.matrixWorld=of,ua.raycast(t,jo);for(let a=0,o=jo.length;a<o;a++){let l=jo[a];l.instanceId=r,l.object=this,e.push(l)}jo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(s*this.count),s,this.count,nc,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new jn,T0=new ct(.5,.5),tl=new D,fs=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],d=r[7],f=r[8],x=r[9],m=r[10],g=r[11],v=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,g-f,A-v).normalize(),s[1].setComponents(c+a,d+h,g+f,A+v).normalize(),s[2].setComponents(c+o,d+p,g+x,A+w).normalize(),s[3].setComponents(c-o,d-p,g-x,A-w).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,d-u,g-m,A-M).normalize();else if(s[4].setComponents(c-l,d-u,g-m,A-M).normalize(),e===Jn)s[5].setComponents(c+l,d+u,g+m,A+M).normalize();else if(e===Ar)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=T0.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new be,wl=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fs),n[s].setFromProjectionMatrix(cf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Hs=class extends ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Al=new D,El=new D,hf=new be,fa=new ds,el=new jn,Gh=new D,uf=new D,Nr=class extends Je{constructor(t=new Ee,e=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Al.fromBufferAttribute(e,s-1),El.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Al.distanceTo(El);t.setAttribute("lineDistance",new qt(n,1))}else Qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;hf.copy(s).invert(),fa.copy(t.ray).applyMatrix4(hf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=d,m=f-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),w=nl(this,t,fa,l,g,v,x);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(f-1),m=h.getX(d),g=nl(this,t,fa,l,x,m,f-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,m=f-1;x<m;x+=c){let g=nl(this,t,fa,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=nl(this,t,fa,l,f-1,d,f-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Al.fromBufferAttribute(o,s),El.fromBufferAttribute(o,r),e.distanceSqToSegment(Al,El,Gh,uf)>n)return;Gh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Gh);if(!(c<t.near||c>t.far))return{distance:c,point:uf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var df=new D,ff=new D,Ca=class extends Nr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)df.fromBufferAttribute(e,s),ff.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+df.distanceTo(ff);t.setAttribute("lineDistance",new qt(n,1))}else Qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rl=class extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pf=new be,$h=new ds,il=new jn,sl=new D,Ur=class extends Je{constructor(t=new Ee,e=new Rl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;pf.copy(s).invert(),$h.copy(t.ray).applyMatrix4(pf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let f=u,x=d;f<x;f++){let m=c.getX(f);sl.fromBufferAttribute(p,m),mf(sl,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let f=u,x=d;f<x;f++)sl.fromBufferAttribute(p,f),mf(sl,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mf(i,t,e,n,s,r,a){let o=$h.distanceSqToPoint(i);if(o<e){let l=new D;$h.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ia=class extends Cn{constructor(t=[],e=Ji,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pa=class extends Cn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends Cn{constructor(t,e,n=di,s,r,a,o=We,l=We,c,h=bi,p=1){if(h!==bi&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},La=class extends Yi{constructor(t,e=di,n=Ji,s,r,a=We,o=We,l,c=bi){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Da=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ye=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,d=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,s,a,2),f("x","z","y",1,-1,t,n,-e,s,a,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(p,2));function f(x,m,g,v,w,M,A,b,_,T,P){let C=M/_,N=A/T,O=M/2,F=A/2,z=b/2,H=_+1,$=T+1,G=0,et=0,q=new D;for(let it=0;it<$;it++){let xt=it*N-F;for(let Pt=0;Pt<H;Pt++){let te=Pt*C-O;q[x]=te*v,q[m]=xt*w,q[g]=z,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=b>0?1:-1,h.push(q.x,q.y,q.z),p.push(Pt/_),p.push(1-it/T),G+=1}}for(let it=0;it<T;it++)for(let xt=0;xt<_;xt++){let Pt=u+xt+H*it,te=u+xt+H*(it+1),J=u+(xt+1)+H*(it+1),bt=u+(xt+1)+H*it;l.push(Pt,te,bt),l.push(te,J,bt),et+=6}o.addGroup(d,et,P),d+=et,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Zi=class i extends Ee{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,p=Math.PI/2*t,u=e,d=2*p+u,f=n*2+r,x=s+1,m=new D,g=new D;for(let v=0;v<=f;v++){let w=0,M=0,A=0,b=0;if(v<=n){let P=v/n,C=P*Math.PI/2;M=-h-t*Math.cos(C),A=t*Math.sin(C),b=-t*Math.cos(C),w=P*p}else if(v<=n+r){let P=(v-n)/r;M=-h+P*e,A=t,b=0,w=p+P*u}else{let P=(v-n-r)/n,C=P*Math.PI/2;M=h+t*Math.sin(C),A=t*Math.cos(C),b=t*Math.sin(C),w=p+u+P*p}let _=Math.max(0,Math.min(1,w/d)),T=0;v===0?T=-.5/s:v===f&&(T=.5/s);for(let P=0;P<=s;P++){let C=P/s,N=C*Math.PI*2,O=Math.sin(N),F=Math.cos(N);g.x=-A*F,g.y=M,g.z=A*O,o.push(g.x,g.y,g.z),m.set(-A*F,b,A*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+T,_)}if(v>0){let P=(v-1)*x;for(let C=0;C<s;C++){let N=P+C,O=P+C+1,F=v*x+C,z=v*x+C+1;a.push(N,O,F),a.push(O,z,F)}}}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ps=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let d=n+p/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ke=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],f=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(d,2));function v(){let M=new D,A=new D,b=0,_=(e-t)/n;for(let T=0;T<=r;T++){let P=[],C=T/r,N=C*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,z=F*l+o,H=Math.sin(z),$=Math.cos(z);A.x=N*H,A.y=-C*n+m,A.z=N*$,p.push(A.x,A.y,A.z),M.set(H,_,$).normalize(),u.push(M.x,M.y,M.z),d.push(F,1-C),P.push(f++)}x.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let C=x[P][T],N=x[P+1][T],O=x[P+1][T+1],F=x[P][T+1];(t>0||P!==0)&&(h.push(C,N,F),b+=3),(e>0||P!==r-1)&&(h.push(N,O,F),b+=3)}c.addGroup(g,b,0),g+=b}function w(M){let A=f,b=new ct,_=new D,T=0,P=M===!0?t:e,C=M===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),f++;let N=f;for(let O=0;O<=s;O++){let z=O/s*l+o,H=Math.cos(z),$=Math.sin(z);_.x=P*$,_.y=m*C,_.z=P*H,p.push(_.x,_.y,_.z),u.push(0,C,0),b.x=H*.5+.5,b.y=$*.5*C+.5,d.push(b.x,b.y),f++}for(let O=0;O<s;O++){let F=A+O,z=N+O;M===!0?h.push(z,z+1,F):h.push(z+1,z,F),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class i extends Ke{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cl=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new D,M=new D,A=new D;for(let b=0;b<e.length;b+=3)d(e[b+0],w),d(e[b+1],M),d(e[b+2],A),l(w,M,A,v)}function l(v,w,M,A){let b=A+1,_=[];for(let T=0;T<=b;T++){_[T]=[];let P=v.clone().lerp(M,T/b),C=w.clone().lerp(M,T/b),N=b-T;for(let O=0;O<=N;O++)O===0&&T===b?_[T][O]=P:_[T][O]=P.clone().lerp(C,O/N)}for(let T=0;T<b;T++)for(let P=0;P<2*(b-T)-1;P++){let C=Math.floor(P/2);P%2===0?(u(_[T][C+1]),u(_[T+1][C]),u(_[T][C])):(u(_[T][C+1]),u(_[T+1][C+1]),u(_[T+1][C]))}}function c(v){let w=new D;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let v=new D;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;a.push(M,1-A)}f(),p()}function p(){for(let v=0;v<a.length;v+=6){let w=a[v+0],M=a[v+2],A=a[v+4],b=Math.max(w,M,A),_=Math.min(w,M,A);b>.9&&_<.1&&(w<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,w){let M=v*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function f(){let v=new D,w=new D,M=new D,A=new D,b=new ct,_=new ct,T=new ct;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),b.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),T.set(a[C+4],a[C+5]),A.copy(v).add(w).add(M).divideScalar(3);let N=m(A);x(b,C+0,v,N),x(_,C+2,w,N),x(T,C+4,M,N)}}function x(v,w,M,A){A<0&&v.x===1&&(a[w]=v.x-1),M.x===0&&M.z===0&&(a[w]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new be;for(let d=0;d<=t;d++){let f=d/t;s[d]=this.getTangentAt(f,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,f))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],d*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Fr=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*p+this.aX,c=u*p+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Il=class extends Fr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+p)+(l-o)/p;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var gf=new D,xf=new D,kh=new Cu,Vh=new Cu,Hh=new Cu,Pl=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(xf.subVectors(s[0],s[1]).add(s[0]),c=xf);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(p),d),x=Math.pow(p.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),kh.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,f,x,m),Vh.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,f,x,m),Hh.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,f,x,m)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),Vh.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),Hh.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return n.set(kh.calc(l),Vh.calc(l),Hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _f(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function w0(i,t){let e=1-i;return e*e*t}function A0(i,t){return 2*(1-i)*i*t}function E0(i,t){return i*i*t}function ma(i,t,e,n){return w0(i,t)+A0(i,e)+E0(i,n)}function R0(i,t){let e=1-i;return e*e*e*t}function C0(i,t){let e=1-i;return 3*e*e*i*t}function I0(i,t){return 3*(1-i)*i*i*t}function P0(i,t){return i*i*i*t}function ga(i,t,e,n,s){return R0(i,t)+C0(i,e)+I0(i,n)+P0(i,s)}var Na=class extends Vn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(t,s.x,r.x,a.x,o.x),ga(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ll=class extends Vn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(t,s.x,r.x,a.x,o.x),ga(t,s.y,r.y,a.y,o.y),ga(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends Vn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends Vn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Vn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ma(t,s.x,r.x,a.x),ma(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Vn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ma(t,s.x,r.x,a.x),ma(t,s.y,r.y,a.y),ma(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(_f(o,l.x,c.x,h.x,p.x),_f(o,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Jh=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:Pl,CubicBezierCurve:Na,CubicBezierCurve3:Ll,EllipseCurve:Fr,LineCurve:Ua,LineCurve3:Dl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Nl,SplineCurve:Oa}),Ul=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ba=class extends Ul{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ua(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Fa(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Na(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Fr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Or=class extends Ba{constructor(t){super(t),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ba().fromJSON(s))}return this}};function L0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=mp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=O0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,p=l;for(let u=e;u<s;u+=e){let d=i[u],f=i[u+1];d<o&&(o=d),f<l&&(l=f),d>h&&(h=d),f>p&&(p=f)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return za(r,a,e,o,l,c,0),a}function mp(i,t,e,n,s){let r;if(s===Z0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=vf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=vf(a/n|0,i[a],i[a+1],r);return r&&Br(r,r.next)&&(ka(r),r=r.next),r}function Ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||He(e.prev,e,e.next)===0)){if(ka(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function za(i,t,e,n,s,r,a){if(!i)return;!a&&r&&V0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?N0(i,n,s,r):D0(i)){t.push(l.i,i.i,c.i),ka(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=U0(Ws(i),t),za(i,t,e,n,s,r,2)):a===2&&F0(i,t,e,n,s,r):za(Ws(i),t,e,n,s,r,1);break}}}function D0(i){let t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),p=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=p&&f.y<=d&&pa(s,o,r,l,a,c,f.x,f.y)&&He(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function N0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(He(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,u=a.y,d=Math.min(o,l,c),f=Math.min(h,p,u),x=Math.max(o,l,c),m=Math.max(h,p,u),g=Kh(d,f,t,e,n),v=Kh(x,m,t,e,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=g&&M&&M.z<=v;){if(w.x>=d&&w.x<=x&&w.y>=f&&w.y<=m&&w!==s&&w!==a&&pa(o,h,l,p,c,u,w.x,w.y)&&He(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=x&&M.y>=f&&M.y<=m&&M!==s&&M!==a&&pa(o,h,l,p,c,u,M.x,M.y)&&He(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=d&&w.x<=x&&w.y>=f&&w.y<=m&&w!==s&&w!==a&&pa(o,h,l,p,c,u,w.x,w.y)&&He(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=f&&M.y<=m&&M!==s&&M!==a&&pa(o,h,l,p,c,u,M.x,M.y)&&He(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function U0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Br(n,s)&&xp(n,e,e.next,s)&&Ga(n,s)&&Ga(s,n)&&(t.push(n.i,e.i,s.i),ka(e),ka(e.next),e=i=s),e=e.next}while(e!==i);return Ws(e)}function F0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&X0(a,o)){let l=_p(a,o);a=Ws(a,a.next),l=Ws(l,l.next),za(a,t,e,n,s,r,0),za(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function O0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=mp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(W0(c))}s.sort(B0);for(let r=0;r<s.length;r++)e=z0(s[r],e);return e}function B0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function z0(i,t){let e=G0(i,t);if(!e)return t;let n=_p(e,i);return Ws(n,n.next),Ws(e,e.next)}function G0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Br(i,e))return e;do{if(Br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&gp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Ga(e,i)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&k0(a,e)))&&(a=e,h=p)}e=e.next}while(e!==o);return a}function k0(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function V0(i,t,e,n){let s=i;do s.z===0&&(s.z=Kh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,H0(s)}function H0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Kh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function W0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function pa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&gp(i,t,e,n,s,r,a,o)}function X0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!q0(i,t)&&(Ga(i,t)&&Ga(t,i)&&Y0(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||Br(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Br(i,t){return i.x===t.x&&i.y===t.y}function xp(i,t,e,n){let s=al(He(i,t,e)),r=al(He(i,t,n)),a=al(He(e,n,i)),o=al(He(e,n,t));return!!(s!==r&&a!==o||s===0&&rl(i,e,t)||r===0&&rl(i,n,t)||a===0&&rl(e,i,n)||o===0&&rl(e,t,n))}function rl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function al(i){return i>0?1:i<0?-1:0}function q0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ga(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function Y0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _p(i,t){let e=Qh(i.i,i.x,i.y),n=Qh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vf(i,t,e,n){let s=Qh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Z0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var jh=class{static triangulate(t,e,n=2){return L0(t,e,n)}},ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yf(t),Mf(n,t);let a=t.length;e.forEach(yf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Mf(n,e[l]);let o=jh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Mf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Va=class i extends Ee{constructor(t=new Or([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:$0,w,M=!1,A,b,_,T;if(g){w=g.getSpacedPoints(h),M=!0,u=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,nt),b=new D,_=new D,T=new D}u||(m=0,d=0,f=0,x=0);let P=o.extractPoints(c),C=P.shape,N=P.holes;!ks.isClockWise(C)&&(C=C.reverse());for(let nt=0,pt=N.length;nt<pt;nt++){let ut=N[nt];ks.isClockWise(ut)&&(N[nt]=ut.reverse())}function F(nt){let ut=10000000000000001e-36,Dt=nt[0];for(let _t=1;_t<=nt.length;_t++){let ie=_t%nt.length,Bt=nt[ie],ae=Bt.x-Dt.x,me=Bt.y-Dt.y,Jt=ae*ae+me*me,R=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Dt.x),Math.abs(Dt.y)),st=ut*R*R;if(Jt<=st){nt.splice(ie,1),_t--;continue}Dt=Bt}}F(C),N.forEach(F);let z=N.length,H=C;for(let nt=0;nt<z;nt++){let pt=N[nt];C=C.concat(pt)}function $(nt,pt,ut){return pt||Kt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(pt,ut)}let G=C.length;function et(nt,pt,ut){let Dt,_t,ie,Bt=nt.x-pt.x,ae=nt.y-pt.y,me=ut.x-nt.x,Jt=ut.y-nt.y,R=Bt*Bt+ae*ae,st=Bt*Jt-ae*me;if(Math.abs(st)>Number.EPSILON){let lt=Math.sqrt(R),mt=Math.sqrt(me*me+Jt*Jt),K=pt.x-ae/lt,Vt=pt.y+Bt/lt,Lt=ut.x-Jt/mt,Ut=ut.y+me/mt,E=((Lt-K)*Jt-(Ut-Vt)*me)/(Bt*Jt-ae*me);Dt=K+Bt*E-nt.x,_t=Vt+ae*E-nt.y;let y=Dt*Dt+_t*_t;if(y<=2)return new ct(Dt,_t);ie=Math.sqrt(y/2)}else{let lt=!1;Bt>Number.EPSILON?me>Number.EPSILON&&(lt=!0):Bt<-Number.EPSILON?me<-Number.EPSILON&&(lt=!0):Math.sign(ae)===Math.sign(Jt)&&(lt=!0),lt?(Dt=-ae,_t=Bt,ie=Math.sqrt(R)):(Dt=Bt,_t=ae,ie=Math.sqrt(R/2))}return new ct(Dt/ie,_t/ie)}let q=[];for(let nt=0,pt=H.length,ut=pt-1,Dt=nt+1;nt<pt;nt++,ut++,Dt++)ut===pt&&(ut=0),Dt===pt&&(Dt=0),q[nt]=et(H[nt],H[ut],H[Dt]);let it=[],xt,Pt=q.concat();for(let nt=0,pt=z;nt<pt;nt++){let ut=N[nt];xt=[];for(let Dt=0,_t=ut.length,ie=_t-1,Bt=Dt+1;Dt<_t;Dt++,ie++,Bt++)ie===_t&&(ie=0),Bt===_t&&(Bt=0),xt[Dt]=et(ut[Dt],ut[ie],ut[Bt]);it.push(xt),Pt=Pt.concat(xt)}let te;if(m===0)te=ks.triangulateShape(H,N);else{let nt=[],pt=[];for(let ut=0;ut<m;ut++){let Dt=ut/m,_t=d*Math.cos(Dt*Math.PI/2),ie=f*Math.sin(Dt*Math.PI/2)+x;for(let Bt=0,ae=H.length;Bt<ae;Bt++){let me=$(H[Bt],q[Bt],ie);Wt(me.x,me.y,-_t),Dt===0&&nt.push(me)}for(let Bt=0,ae=z;Bt<ae;Bt++){let me=N[Bt];xt=it[Bt];let Jt=[];for(let R=0,st=me.length;R<st;R++){let lt=$(me[R],xt[R],ie);Wt(lt.x,lt.y,-_t),Dt===0&&Jt.push(lt)}Dt===0&&pt.push(Jt)}}te=ks.triangulateShape(nt,pt)}let J=te.length,bt=f+x;for(let nt=0;nt<G;nt++){let pt=u?$(C[nt],Pt[nt],bt):C[nt];M?(_.copy(A.normals[0]).multiplyScalar(pt.x),b.copy(A.binormals[0]).multiplyScalar(pt.y),T.copy(w[0]).add(_).add(b),Wt(T.x,T.y,T.z)):Wt(pt.x,pt.y,0)}for(let nt=1;nt<=h;nt++)for(let pt=0;pt<G;pt++){let ut=u?$(C[pt],Pt[pt],bt):C[pt];M?(_.copy(A.normals[nt]).multiplyScalar(ut.x),b.copy(A.binormals[nt]).multiplyScalar(ut.y),T.copy(w[nt]).add(_).add(b),Wt(T.x,T.y,T.z)):Wt(ut.x,ut.y,p/h*nt)}for(let nt=m-1;nt>=0;nt--){let pt=nt/m,ut=d*Math.cos(pt*Math.PI/2),Dt=f*Math.sin(pt*Math.PI/2)+x;for(let _t=0,ie=H.length;_t<ie;_t++){let Bt=$(H[_t],q[_t],Dt);Wt(Bt.x,Bt.y,p+ut)}for(let _t=0,ie=N.length;_t<ie;_t++){let Bt=N[_t];xt=it[_t];for(let ae=0,me=Bt.length;ae<me;ae++){let Jt=$(Bt[ae],xt[ae],Dt);M?Wt(Jt.x,Jt.y+w[h-1].y,w[h-1].x+ut):Wt(Jt.x,Jt.y,p+ut)}}}Ft(),Yt();function Ft(){let nt=s.length/3;if(u){let pt=0,ut=G*pt;for(let Dt=0;Dt<J;Dt++){let _t=te[Dt];Le(_t[2]+ut,_t[1]+ut,_t[0]+ut)}pt=h+m*2,ut=G*pt;for(let Dt=0;Dt<J;Dt++){let _t=te[Dt];Le(_t[0]+ut,_t[1]+ut,_t[2]+ut)}}else{for(let pt=0;pt<J;pt++){let ut=te[pt];Le(ut[2],ut[1],ut[0])}for(let pt=0;pt<J;pt++){let ut=te[pt];Le(ut[0]+G*h,ut[1]+G*h,ut[2]+G*h)}}n.addGroup(nt,s.length/3-nt,0)}function Yt(){let nt=s.length/3,pt=0;Tt(H,pt),pt+=H.length;for(let ut=0,Dt=N.length;ut<Dt;ut++){let _t=N[ut];Tt(_t,pt),pt+=_t.length}n.addGroup(nt,s.length/3-nt,1)}function Tt(nt,pt){let ut=nt.length;for(;--ut>=0;){let Dt=ut,_t=ut-1;_t<0&&(_t=nt.length-1);for(let ie=0,Bt=h+m*2;ie<Bt;ie++){let ae=G*ie,me=G*(ie+1),Jt=pt+Dt+ae,R=pt+_t+ae,st=pt+_t+me,lt=pt+Dt+me;Xt(Jt,R,st,lt)}}}function Wt(nt,pt,ut){l.push(nt),l.push(pt),l.push(ut)}function Le(nt,pt,ut){he(nt),he(pt),he(ut);let Dt=s.length/3,_t=v.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);re(_t[0]),re(_t[1]),re(_t[2])}function Xt(nt,pt,ut,Dt){he(nt),he(pt),he(Dt),he(pt),he(ut),he(Dt);let _t=s.length/3,ie=v.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);re(ie[0]),re(ie[1]),re(ie[3]),re(ie[1]),re(ie[2]),re(ie[3])}function he(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function re(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return J0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jh[s.type]().fromJSON(s)),new i(n,t.options)}},$0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],u=t[s*3],d=t[s*3+1],f=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-p),new ct(u,1-f),new ct(x,1-g)]:[new ct(o,1-l),new ct(h,1-p),new ct(d,1-f),new ct(m,1-g)]}};function J0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xs=class i extends Cl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ha=class i extends Ee{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=pe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,p=new D,u=new ct,d=new D,f=new D,x=new D,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,f.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(f)}for(let v=0;v<=e;v++){let w=n+v*h*s,M=Math.sin(w),A=Math.cos(w);for(let b=0;b<=t.length-1;b++){p.x=t[b].x*M,p.y=t[b].y,p.z=t[b].x*A,a.push(p.x,p.y,p.z),u.x=v/e,u.y=b/(t.length-1),o.push(u.x,u.y);let _=l[3*b+0]*M,T=l[3*b+1],P=l[3*b+0]*A;c.push(_,T,P)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let M=w+v*t.length,A=M,b=M+t.length,_=M+t.length+1,T=M+1;r.push(A,b,T),r.push(_,T,b)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var hn=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,u=e/l,d=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let w=0;w<c;w++){let M=w*p-r;f.push(M,-v,0),x.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let w=v+c*g,M=v+c*(g+1),A=v+1+c*(g+1),b=v+1+c*g;d.push(w,M,b),d.push(M,A,b)}this.setIndex(d),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Wa=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=t,u=(e-t)/s,d=new D,f=new ct;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=p*Math.cos(g),d.y=p*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),f.x=(d.x/e+1)/2,f.y=(d.y/e+1)/2,h.push(f.x,f.y)}p+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,w=v,M=v+n+1,A=v+n+2,b=v+1;o.push(w,M,b),o.push(M,A,b)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Hn=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new D,u=new D,d=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],w=g/n,M=a+w*o,A=t*Math.cos(M),b=Math.sqrt(t*t-A*A),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let P=T/e,C=s+P*r;p.x=-b*Math.cos(C),p.y=A,p.z=b*Math.sin(C),f.push(p.x,p.y,p.z),u.copy(p).normalize(),x.push(u.x,u.y,u.z),m.push(P+_,1-w),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let w=h[g][v+1],M=h[g][v],A=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&d.push(w,M,b),(g!==n-1||l<Math.PI)&&d.push(M,A,b)}this.setIndex(d),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wn=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=new D,d=new D,f=new D;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(d,u).normalize(),h.push(f.x,f.y,f.z),p.push(g/s),p.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(g,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sf(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let s in n)t[s]=n[s]}return t}function Sf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function K0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var vp={clone:Ks,merge:Mn},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=j0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=K0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fl=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},en=class extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Nn=class extends ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ol=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ol(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,o=2*e-n;break;case Zh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:a=t,l=2*n-e;break;case Zh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-e)/(s-e),x=f*f,m=x*f,g=-u*m+2*u*x-u*f,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*f+1,w=(-1-d)*m+(1.5+d)*x+.5*f,M=d*m-d*x;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+v*a[c+A]+w*a[l+A]+M*a[p+A];return r}},Gl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},kl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vl=class extends ms{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let f=(n-e)/(s-e),x=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*f;return r}let u=o*2,d=t-1;for(let f=0;f!==o;++f){let x=a[c+f],m=a[l+f],g=d*u+f*2,v=p[g],w=p[g+1],M=t*u+f*2,A=h[M],b=h[M+1],_=eg(n,e,v,A,s);r[f]=yp(_,x,w,b,m)}return r}};function yp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function eg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=yp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=tg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ol(t.settings)&&(n.settings={inTangents:Mr(t.settings.inTangents,Array),outTangents:Mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xa:e=this.InterpolantFactoryMethodDiscrete;break;case Ml:e=this.InterpolantFactoryMethodLinear;break;case ul:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return ul;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ol(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ol(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&i0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ul,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,d=p+n;for(let f=0;f!==n;++f){let x=e[p+f];if(x!==e[u+f]||x!==e[d+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Ml;var gs=class extends Xn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=xa;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="color";var Wl=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="number";var Xl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xa=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Xn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=xa;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="vector";var Yl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],f=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mp=new Yl,Zl=class{constructor(t){this.manager=t!==void 0?t:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qa=class extends qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wh=new be,wf=new D,Af=new D,zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ll=new D,cl=new Kn,yi=new D,Ya=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ll,cl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ll,cl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new D,Ef=new ct,Rf=new ct,cn=class extends Ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Ef,Rf),e.subVectors(Rf,Ef)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},tu=class extends zr{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Sa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Za=class extends qs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},eu=class extends zr{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Gr=class extends qs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},$a=class extends Ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nu=class extends zr{constructor(){super(new $a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ja=class extends qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ka=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Sr=-90,br=1,kr=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Sr,br,t,e);s.layers=this.layers,this.add(s);let r=new cn(Sr,br,t,e);r.layers=this.layers,this.add(r);let a=new cn(Sr,br,t,e);a.layers=this.layers,this.add(a);let o=new cn(Sr,br,t,e);o.layers=this.layers,this.add(o);let l=new cn(Sr,br,t,e);l.layers=this.layers,this.add(l);let c=new cn(Sr,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,d),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},$l=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",ng=new RegExp("["+Pu+"]","g"),Lu="[^"+Pu+"]",ig="[^"+Pu.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",Lu),rg=/(WCOD+)?/.source.replace("WCOD",ig),ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),lg=new RegExp("^"+sg+rg+ag+og+"$"),cg=["material","materials","bones","map"],hl=["__proto__","constructor","prototype"],iu=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(t){let e=lg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(hl.includes(n)||hl.includes(e.objectIndex)||hl.includes(s)||hl.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=iu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VM=new Float32Array(1);var Bu=class Bu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Bu.prototype.isMatrix2=!0;var su=Bu;function Du(i,t,e,n){let s=hg(n);switch(e){case Su:return i*t;case nc:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case ys:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case pi:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(i,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(i,8)*Math.max(t,8)/2;case hc:case uc:case fc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dc:case ao:case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Pc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oo:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hg(i){switch(i){case Un:case _u:return{byteLength:1,components:1};case Hr:case vu:case fi:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case di:case jl:case Pn:return{byteLength:4,components:1};case yu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gg(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,p),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let p=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let d=0;for(let f=1;f<u.length;f++){let x=u[d],m=u[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let m=u[f];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_g=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Pg=`#ifdef USE_BUMPMAP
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Gg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,kg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ix=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,px=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,mx=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_x=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ax=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ix=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`#ifdef USE_MORPHTARGETS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,e_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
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
}`,b_=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,T_=`#define DISTANCE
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
}`,w_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#define LAMBERT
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
}`,D_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,N_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,O_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,B_=`#define PHONG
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
}`,z_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,G_=`#define STANDARD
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
}`,k_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,V_=`#define TOON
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
}`,H_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,W_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Z_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:xg,alphahash_pars_fragment:_g,alphamap_fragment:vg,alphamap_pars_fragment:yg,alphatest_fragment:Mg,alphatest_pars_fragment:Sg,aomap_fragment:bg,aomap_pars_fragment:Tg,batching_pars_vertex:wg,batching_vertex:Ag,begin_vertex:Eg,beginnormal_vertex:Rg,bsdfs:Cg,iridescence_fragment:Ig,bumpmap_pars_fragment:Pg,clipping_planes_fragment:Lg,clipping_planes_pars_fragment:Dg,clipping_planes_pars_vertex:Ng,clipping_planes_vertex:Ug,color_fragment:Fg,color_pars_fragment:Og,color_pars_vertex:Bg,color_vertex:zg,common:Gg,defaultnormal_vertex:kg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Hg,emissivemap_fragment:Wg,emissivemap_pars_fragment:Xg,colorspace_fragment:qg,colorspace_pars_fragment:Yg,envmap_fragment:Zg,envmap_common_pars_fragment:$g,envmap_pars_fragment:Jg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:lx,envmap_vertex:Qg,fog_vertex:jg,fog_pars_vertex:tx,fog_fragment:ex,fog_pars_fragment:nx,gradientmap_pars_fragment:ix,lightmap_pars_fragment:sx,lights_lambert_fragment:rx,lights_lambert_pars_fragment:ax,lights_pars_begin:ox,lights_toon_fragment:cx,lights_toon_pars_fragment:hx,lights_phong_fragment:ux,lights_phong_pars_fragment:dx,lights_physical_fragment:fx,lights_physical_pars_fragment:px,lights_fragment_begin:mx,lights_fragment_maps:gx,lights_fragment_end:xx,lightprobes_pars_fragment:_x,logdepthbuf_fragment:vx,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:Sx,map_fragment:bx,map_pars_fragment:Tx,map_particle_fragment:wx,map_particle_pars_fragment:Ax,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:Rx,morphinstance_vertex:Cx,morphcolor_vertex:Ix,morphnormal_vertex:Px,morphtarget_pars_vertex:Lx,morphtarget_vertex:Dx,normal_fragment_begin:Nx,normal_fragment_maps:Ux,normal_pars_fragment:Fx,normal_pars_vertex:Ox,normal_vertex:Bx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:kx,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:Hx,opaque_fragment:Wx,packing:Xx,premultiplied_alpha_fragment:qx,project_vertex:Yx,dithering_fragment:Zx,dithering_pars_fragment:$x,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:Qx,shadowmap_pars_vertex:jx,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:a_,specularmap_pars_fragment:o_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:d_,uv_pars_vertex:f_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:x_,backgroundCube_vert:__,backgroundCube_frag:v_,cube_vert:y_,cube_frag:M_,depth_vert:S_,depth_frag:b_,distance_vert:T_,distance_frag:w_,equirect_vert:A_,equirect_frag:E_,linedashed_vert:R_,linedashed_frag:C_,meshbasic_vert:I_,meshbasic_frag:P_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:O_,meshphong_vert:B_,meshphong_frag:z_,meshphysical_vert:G_,meshphysical_frag:k_,meshtoon_vert:V_,meshtoon_frag:H_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:Y_,sprite_vert:Z_,sprite_frag:$_},uo=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ye(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ys});r.uniforms.tEquirect.value=e;let a=new X(s,r),o=e.minFilter;return e.minFilter===$s&&(e.minFilter=Rn),new kr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new kr(1,10,null),this._boxMesh=new X(new ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ji||t.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(i,t,e){return new uo(i,{minFilter:$s,generateMipmaps:t,type:fi,colorSpace:_a,depthBuffer:e})}function Xr(i,t,e){return new yn({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:un,blending:Ys,depthTest:!1,depthWrite:!1})}function Sp(i){return Xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bp(i){return Xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var J_=256,Tp=256,K_=512,ku=class{constructor(t){this._cubeMapGenerator=new Gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fc(6/r),16),J_),o=Math.min(2*a,Tp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=kc(a,!1,!1),n.texture.minFilter=Rn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Q_());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ji||t.mapping===vs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fc(s),Tp),K_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Q_(){return Xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ct={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ii={basic:{uniforms:Mn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Mn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Mn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Mn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Mn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Mn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Mn([Ct.points,Ct.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Mn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Mn([Ct.common,Ct.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Mn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Mn([Ct.sprite,Ct.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Mn([Ct.common,Ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Mn([Ct.lights,Ct.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Ii.physical={uniforms:Mn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Bc={r:0,b:0,g:0},j_=new be,Wp=new se;Wp.set(-1,0,0,0,1,0,0,0,1);function tv(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,h=null,p=0,u=null,d=new WeakMap,f=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Ji||_===vs||_===to||_===eo)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){let b=A.background,_=d.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(A,_));let T=A.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==T){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;f===null&&(f=new ku(i)),_.renderTarget=f.fromTexture(b,T,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(A){let b=!1,_=x(A);_===null?w(a,o):_&&_.isColor&&(w(_,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new X(new ye(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ks(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j_.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wp),c.material.toneMapped=Se.getTransfer(_.colorSpace)!==Ce,(h!==_||p!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,p=_.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new X(new hn(2,2),new yn({name:"BackgroundMaterial",uniforms:Ks(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Se.getTransfer(_.colorSpace)!==Ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||p!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,p=_.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,b){A.getRGB(Bc,Iu(i)),e.buffers.color.setClear(Bc.r,Bc.g,Bc.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:g,addToRenderList:v,dispose:M}}function ev(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,O,F,z,H){let $=!1,G=p(N,z,F,O);r!==G&&(r=G,c(r.object)),$=d(N,z,F,H),$&&f(N,z,F,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(N,O,F,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function p(N,O,F,z){let H=z.wireframe===!0,$=n[O.id];$===void 0&&($={},n[O.id]=$);let G=N.isInstancedMesh===!0?N.id:0,et=$[G];et===void 0&&(et={},$[G]=et);let q=et[F.id];q===void 0&&(q={},et[F.id]=q);let it=q[H];return it===void 0&&(it=u(l()),q[H]=it),it}function u(N){let O=[],F=[],z=[];for(let H=0;H<e;H++)O[H]=0,F[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:z,object:N,attributes:{},index:null}}function d(N,O,F,z){let H=r.attributes,$=O.attributes,G=0,et=F.getAttributes();for(let q in et)if(et[q].location>=0){let xt=H[q],Pt=$[q];if(Pt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Pt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Pt=N.instanceColor)),xt===void 0||xt.attribute!==Pt||Pt&&xt.data!==Pt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function f(N,O,F,z){let H={},$=O.attributes,G=0,et=F.getAttributes();for(let q in et)if(et[q].location>=0){let xt=$[q];xt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(xt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(xt=N.instanceColor));let Pt={};Pt.attribute=xt,xt&&xt.data&&(Pt.data=xt.data),H[q]=Pt,G++}r.attributes=H,r.attributesNum=G,r.index=z}function x(){let N=r.newAttributes;for(let O=0,F=N.length;O<F;O++)N[O]=0}function m(N){g(N,0)}function g(N,O){let F=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;F[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),H[N]!==O&&(i.vertexAttribDivisor(N,O),H[N]=O)}function v(){let N=r.newAttributes,O=r.enabledAttributes;for(let F=0,z=O.length;F<z;F++)O[F]!==N[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function w(N,O,F,z,H,$,G){G===!0?i.vertexAttribIPointer(N,O,F,H,$):i.vertexAttribPointer(N,O,F,z,H,$)}function M(N,O,F,z){x();let H=z.attributes,$=F.getAttributes(),G=O.defaultAttributeValues;for(let et in $){let q=$[et];if(q.location>=0){let it=H[et];if(it===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(it=N.instanceColor)),it!==void 0){let xt=it.normalized,Pt=it.itemSize,te=t.get(it);if(te===void 0)continue;let J=te.buffer,bt=te.type,Ft=te.bytesPerElement,Yt=bt===i.INT||bt===i.UNSIGNED_INT||it.gpuType===jl;if(it.isInterleavedBufferAttribute){let Tt=it.data,Wt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Le=it.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Xt=0;Xt<q.locationSize;Xt++)g(q.location+Xt,Tt.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Xt=0;Xt<q.locationSize;Xt++)m(q.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Xt=0;Xt<q.locationSize;Xt++)w(q.location+Xt,Pt/q.locationSize,bt,xt,Wt*Ft,(Le+Pt/q.locationSize*Xt)*Ft,Yt)}else{if(it.isInstancedBufferAttribute){for(let Tt=0;Tt<q.locationSize;Tt++)g(q.location+Tt,it.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Tt=0;Tt<q.locationSize;Tt++)m(q.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Tt=0;Tt<q.locationSize;Tt++)w(q.location+Tt,Pt/q.locationSize,bt,xt,Pt*Ft,Pt/q.locationSize*Tt*Ft,Yt)}}else if(G!==void 0){let xt=G[et];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(q.location,xt);break;case 3:i.vertexAttrib3fv(q.location,xt);break;case 4:i.vertexAttrib4fv(q.location,xt);break;default:i.vertexAttrib1fv(q.location,xt)}}}}v()}function A(){P();for(let N in n){let O=n[N];for(let F in O){let z=O[F];for(let H in z){let $=z[H];for(let G in $)h($[G].object),delete $[G];delete z[H]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let F in O){let z=O[F];for(let H in z){let $=z[H];for(let G in $)h($[G].object),delete $[G];delete z[H]}}delete n[N.id]}function _(N){for(let O in n){let F=n[O];for(let z in F){let H=F[z];if(H[N.id]===void 0)continue;let $=H[N.id];for(let G in $)h($[G].object),delete $[G];delete H[N.id]}}}function T(N){for(let O in n){let F=n[O],z=N.isInstancedMesh===!0?N.id:0,H=F[z];if(H!==void 0){for(let $ in H){let G=H[$];for(let et in G)h(G[et].object),delete G[et];delete H[$]}delete F[z],Object.keys(F).length===0&&delete n[O]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function nv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function iv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==pi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Un&&_!==Pn&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:b}}function sv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hi,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,d){let f=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,w=v*4,M=g.clippingState||null;l.value=M,M=h(f,u,w,d);for(let A=0;A!==w;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,d,f){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=d+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=d;w!==x;++w,M+=4)a.copy(p[w]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var wp=256,rv=3,av=20,Xp=256,qp=16,ov=3,lv=new D,cv=new Zt,Vc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=lv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(cv));let m=new kr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wp,Fc(t))}_fromTexture(t,e){t.mapping===Ji||t.mapping===vs?this._setSize(t.image.length===0?wp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kc(t,!1,!1),n=Math.log2(t)-rv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hv(),this._integrationMaterial=uv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ov)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Xp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function hv(){return Xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uv(){return Xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dv(){return Xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${av}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===to||d===eo)if(t.has(u)){let f=t.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let x=new uo(f.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,f=d===to||d===eo,x=d===Ji||d===vs;if(f||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Vc(i)),m=f?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return f&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Vc(i)),m=f?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===to?u.mapping=Ji:d===eo&&(u.mapping=vs),u}function l(u){let d=0,f=6;for(let x=0;x<f;x++)u[x]!==void 0&&d++;return d===f}function c(u){let d=u.target;d.removeEventListener("dispose",c);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function pv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Si("WebGLRenderer: "+n+" extension not supported."),s}}}function mv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function p(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,w=m.count>=65535?Lr:Pr,M=new w(Math.ceil(v/3)*6,1),A=M.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,P=0;T<v;T+=3){let C=_[T+0],N=_[T+1],O=_[T+2];A[P++]=C,A[P++]=N,A[P++]=N,A[P++]=O,A[P++]=O,A[P++]=C}}else{g=m.version;for(let _=0,T=0;_<v;_+=3){let P=_+0,C=_+1,N=_+2;A[T++]=P,A[T++]=C,A[T++]=C,A[T++]=N,A[T++]=N,A[T++]=P}}M.version=g;let b=r.get(f);b&&t.remove(b),r.set(f,M)}function u(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&p(f)}else p(f);return r.get(f)}function d(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function gv(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,p*a,d),e.update(u,n,d))}function h(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _v(i,t,e){let n=new WeakMap,s=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;d===!0&&(w=1),f===!0&&(w=2),x===!0&&(w=3);let M=o.attributes.position.count*w,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*A*4*p),_=new ba(b,M,A,p);_.type=Pn,_.needsUpdate=!0;let T=w*4;for(let C=0;C<p;C++){let N=m[C],O=g[C],F=v[C],z=M*A*4*C;for(let H=0;H<N.count;H++){let $=H*T;d===!0&&(s.fromBufferAttribute(N,H),b[z+$+0]=s.x,b[z+$+1]=s.y,b[z+$+2]=s.z,b[z+$+3]=0),f===!0&&(s.fromBufferAttribute(O,H),b[z+$+4]=s.x,b[z+$+5]=s.y,b[z+$+6]=s.z,b[z+$+7]=0),x===!0&&(s.fromBufferAttribute(F,H),b[z+$+8]=s.x,b[z+$+9]=s.y,b[z+$+10]=s.z,b[z+$+11]=F.itemSize===4?s.w:1)}}u={count:p,texture:_,size:new ct(M,A)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let f=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function vv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var yv={[hu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[ja]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function Mv(i,t,e,n,s,r){let a=new kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ee;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let p=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new X(h,p),d=new $a(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,v=null,w=[],M=!1,A=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let T=0;T<w.length;T++){let P=w[T];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){w=b,M=w.length>0&&w[0].isRenderPass===!0;let _=a.width,T=a.height;w.length>0&&o===null&&(o=new kn(_,T,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new kn(_,T,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Yi(_,T),r===!0&&(c.format=Ri,c.type=Js)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<w.length;C++){let N=w[C];N.setSize&&N.setSize(_,T),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===Ei&&w.length===0)return!1;if(v=_,_!==null){let T=_.width,P=_.height;(a.width!==T||a.height!==P)&&this.setSize(T,P)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Ei,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),T=(_-A)/1e3;A=_;let P=a,C=o;for(let N=0;N<w.length;N++){let O=w[N];O.enabled!==!1&&(O.render(b,C,P,T),O.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(f!==b.outputColorSpace||x!==b.toneMapping){f=b.outputColorSpace,x=b.toneMapping,p.defines={},Se.getTransfer(f)===Ce&&(p.defines.SRGB_TRANSFER="");let N=yv[x];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(v),b.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Yp=new Cn,Zp=new Yi(1,1),$p=new La(1),Jp=new ba,Kp=new Tl,Qp=new Ia,Ap=[],Ep=[],Rp=new Float32Array(16),Cp=new Float32Array(9),Ip=new Float32Array(4);function qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ap[s];if(r===void 0&&(r=new Float32Array(s),Ap[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wc(i,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function Av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Ip.set(n),i.uniformMatrix2fv(this.addr,!1,Ip),an(e,n)}}function Ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Cp.set(n),i.uniformMatrix3fv(this.addr,!1,Cp),an(e,n)}}function Rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Rp.set(n),i.uniformMatrix4fv(this.addr,!1,Rp),an(e,n)}}function Cv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function Dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Xc(i){return i.version===0&&(i.compareFunction=Au,i.needsUpdate=!0),i}function Ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xc(Zp):r=Yp,e.setTexture2D(t||r,s)}function Bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kp,s)}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xc($p):r=Qp,e.setTextureCube(t||r,s)}function Gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jp,s)}function kv(i){switch(i){case 5126:return Sv;case 35664:return bv;case 35665:return Tv;case 35666:return wv;case 35674:return Av;case 35675:return Ev;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Iv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Vv(i,t){i.uniform1fv(this.addr,t)}function Hv(i,t){let e=qr(t,this.size,2);i.uniform2fv(this.addr,e)}function Wv(i,t){let e=qr(t,this.size,3);i.uniform3fv(this.addr,e)}function Xv(i,t){let e=qr(t,this.size,4);i.uniform4fv(this.addr,e)}function qv(i,t){let e=qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yv(i,t){let e=qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zv(i,t){let e=qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $v(i,t){i.uniform1iv(this.addr,t)}function Jv(i,t){i.uniform2iv(this.addr,t)}function Kv(i,t){i.uniform3iv(this.addr,t)}function Qv(i,t){i.uniform4iv(this.addr,t)}function jv(i,t){i.uniform1uiv(this.addr,t)}function ty(i,t){i.uniform2uiv(this.addr,t)}function ey(i,t){i.uniform3uiv(this.addr,t)}function ny(i,t){i.uniform4uiv(this.addr,t)}function iy(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xc(Zp):a=Yp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function sy(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kp,r[a])}function ry(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xc($p):a=Qp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ay(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jp,r[a])}function oy(i){switch(i){case 5126:return Vv;case 35664:return Hv;case 35665:return Wv;case 35666:return Xv;case 35674:return qv;case 35675:return Yv;case 35676:return Zv;case 5124:case 35670:return $v;case 35667:case 35671:return Jv;case 35668:case 35672:return Kv;case 35669:case 35673:return Qv;case 5125:return jv;case 36294:return ty;case 36295:return ey;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return ay}}var Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kv(e.type)}},Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=oy(e.type)}},Wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},zu=/(\w+)(\])?(\[|\.)?/g;function Pp(i,t){i.seq.push(t),i.map[t.id]=t}function ly(i,t,e){let n=i.name,s=n.length;for(zu.lastIndex=0;;){let r=zu.exec(n),a=zu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pp(e,c===void 0?new Vu(o,i,t):new Hu(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Wu(o),Pp(e,p)),e=p}}}var Wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ly(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cy=37297,hy=0;function uy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Dp=new se;function dy(i){Se._getMatrix(Dp,Se.workingColorSpace,i);let t=`mat3( ${Dp.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case va:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Np(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+uy(i.getShaderSource(t),o)}else return r}function fy(i,t){let e=dy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var py={[hu]:"Linear",[uu]:"Reinhard",[du]:"Cineon",[ja]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};function my(i,t){let e=py[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new D;function gy(){Se.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function _y(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ho(i){return i!==""}function Up(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(i){return i.replace(yy,My)}function My(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xu(e)}var Sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(i){return i.replace(Sy,by)}function by(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ty={[Qa]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function wy(i){return Ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ay={[vs]:"ENVMAP_MODE_REFRACTION"};function Ey(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ay[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ry={[Kl]:"ENVMAP_BLENDING_MULTIPLY",[Jf]:"ENVMAP_BLENDING_MIX",[Kf]:"ENVMAP_BLENDING_ADD"};function Cy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ry[i.combine]||"ENVMAP_BLENDING_NONE"}function Iy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=wy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ey(e),p=Cy(e),u=xy(e),d=_y(r),f=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ho).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(x=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?fe.tonemapping_pars_fragment:"",e.toneMapping!==Ei?my("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,fy("linearToOutputTexel",e.outputColorSpace),gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),a=Xu(a),a=Up(a,e),a=Fp(a,e),o=Xu(o),o=Up(o,e),o=Fp(o,e),a=Op(a),o=Op(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,w=g+m+o,M=Lp(s,s.VERTEX_SHADER,v),A=Lp(s,s.FRAGMENT_SHADER,w);s.attachShader(f,M),s.attachShader(f,A),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function b(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(f)||"",O=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(A)||"",z=N.trim(),H=O.trim(),$=F.trim(),G=!0,et=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,M,A);else{let q=Np(s,M,"vertex"),it=Np(s,A,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+q+`
`+it)}else z!==""?Qt("WebGLProgram: Program Info Log:",z):(H===""||$==="")&&(et=!1);et&&(C.diagnostics={runnable:G,programLog:z,vertexShader:{log:H,prefix:x},fragmentShader:{log:$,prefix:m}})}s.deleteShader(M),s.deleteShader(A),_=new Wr(s,f),T=vy(s,f)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(f,cy)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hy++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=A,this}var Py=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yu(t),e.set(t,n)),n}},Yu=class{constructor(t){this.id=Py++,this.code=t,this.usedTimes=0}};function Ly(i){return i===ys||i===ao||i===oo}function Dy(i,t,e,n,s,r){let a=new Ta,o=new qu,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,T,P,C,N,O){let F=C.fog,z=N.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||H,$),et=u[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&Qt("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let it=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,xt=it!==void 0?it.length:0,Pt=0;z.morphAttributes.position!==void 0&&(Pt=1),z.morphAttributes.normal!==void 0&&(Pt=2),z.morphAttributes.color!==void 0&&(Pt=3);let te,J,bt,Ft;if(et){let Et=Ii[et];te=Et.vertexShader,J=Et.fragmentShader}else{te=_.vertexShader,J=_.fragmentShader;let Et=o.getVertexShaderStage(_),de=o.getFragmentShaderStage(_);o.update(_,Et,de),bt=Et.id,Ft=de.id}let Yt=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Wt=N.isInstancedMesh===!0,Le=N.isBatchedMesh===!0,Xt=!!_.map,he=!!_.matcap,re=!!G,nt=re&&G.isPMREMTexture===!0,pt=!!_.aoMap,ut=!!_.lightMap,Dt=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,ie=!!_.displacementMap,Bt=!!_.emissiveMap,ae=!!_.metalnessMap,me=!!_.roughnessMap,Jt=_.anisotropy>0,R=_.clearcoat>0,st=_.diffuseRoughness>0,lt=_.dispersion>0,mt=_.retroreflectivity>0,K=_.iridescence>0,Vt=_.sheen>0,Lt=_.transmission>0,Ut=Jt&&!!_.anisotropyMap,E=R&&!!_.clearcoatMap,y=R&&!!_.clearcoatNormalMap,B=R&&!!_.clearcoatRoughnessMap,rt=st&&!!_.diffuseRoughnessMap,Y=K&&!!_.iridescenceMap,gt=K&&!!_.iridescenceThicknessMap,yt=Vt&&!!_.sheenColorMap,Q=Vt&&!!_.sheenRoughnessMap,j=!!_.specularMap,vt=!!_.specularColorMap,Ot=!!_.specularIntensityMap,L=Lt&&!!_.transmissionMap,Z=Lt&&!!_.thicknessMap,at=!!_.gradientMap,ft=!!_.alphaMap,wt=_.alphaTest>0,At=!!_.alphaHash,ee=!!_.extensions,ot=Ei;_.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let ue=nt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ht={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:te,fragmentShader:J,defines:_.defines,customVertexShaderID:bt,customFragmentShaderID:Ft,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Le,batchingColor:Le&&N._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&N.instanceColor!==null,instancingMorph:Wt&&N.morphTexture!==null,outputColorSpace:Yt===null?i.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:he,envMap:re,envMapMode:re&&G.mapping,envMapPMREM:nt,envMapMaxLod:nt?ue.length-1:null,envMapSize:nt?ue[0].width:null,aoMap:pt,lightMap:ut,bumpMap:Dt,normalMap:_t,displacementMap:ie,emissiveMap:Bt,normalMapObjectSpace:_t&&_.normalMapType===tp,normalMapTangentSpace:_t&&_.normalMapType===lo,packedNormalMap:_t&&_.normalMapType===lo&&Ly(_.normalMap.format),metalnessMap:ae,roughnessMap:me,anisotropy:Jt,anisotropyMap:Ut,clearcoat:R,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:st,diffuseRoughnessMap:rt,dispersion:lt,retroreflection:mt,iridescence:K,iridescenceMap:Y,iridescenceThicknessMap:gt,sheen:Vt,sheenColorMap:yt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:vt,specularIntensityMap:Ot,transmission:Lt,transmissionMap:L,thicknessMap:Z,gradientMap:at,opaque:_.transparent===!1&&_.blending===Ai&&_.alphaToCoverage===!1,alphaMap:ft,alphaTest:wt,alphaHash:At,combine:_.combine,mapUv:Xt&&d(_.map.channel),aoMapUv:pt&&d(_.aoMap.channel),lightMapUv:ut&&d(_.lightMap.channel),bumpMapUv:Dt&&d(_.bumpMap.channel),normalMapUv:_t&&d(_.normalMap.channel),displacementMapUv:ie&&d(_.displacementMap.channel),emissiveMapUv:Bt&&d(_.emissiveMap.channel),metalnessMapUv:ae&&d(_.metalnessMap.channel),roughnessMapUv:me&&d(_.roughnessMap.channel),anisotropyMapUv:Ut&&d(_.anisotropyMap.channel),clearcoatMapUv:E&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(_.sheenRoughnessMap.channel),specularMapUv:j&&d(_.specularMap.channel),specularColorMapUv:vt&&d(_.specularColorMap.channel),specularIntensityMapUv:Ot&&d(_.specularIntensityMap.channel),transmissionMapUv:L&&d(_.transmissionMap.channel),thicknessMapUv:Z&&d(_.thicknessMap.channel),alphaMapUv:ft&&d(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(_t||Jt),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Xt||ft),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Tt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Pt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&Se.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&Se.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ue,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ee&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&_.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)T.push(P),T.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let T=u[_.type],P;if(T){let C=Ii[T];P=vp.clone(C.uniforms)}else P=_.uniforms;return P}function w(_,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new Iy(i,T,_,s),c.push(P),h.set(T,P)),P}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function b(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:b}}function Ny(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,f,x,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:f,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=f,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,d,f,x,m,g,v){v.reversedDepth===!0&&(m=-m);let w=o(u,d,f,x,m,g);f.transmission>0?n.push(w):f.transparent===!0?s.push(w):e.push(w)}function c(u,d,f,x,m,g){let v=o(u,d,f,x,m,g);f.transmission>0?n.unshift(v):f.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||Uy),n.length>1&&n.sort(d||zp),s.length>1&&s.sort(d||zp)}function p(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Fy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gp,i.set(n,[a])):s>=r.length?(a=new Gp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Oy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Zt};break;case"SpotLight":e={position:new D,direction:new D,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function By(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zy=0;function Gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ky(i){let t=new Oy,e=By(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new be,a=new be;function o(c){let h=0,p=0,u=0,d=0,f=0,x=0,m=0,g=0,v=0,w=0,M=0,A=0,b=0,_=0,T=0,P=0;c.sort(Gy);for(let N=0,O=c.length;N<O;N++){let F=c[N],z=F.color,H=F.intensity,$=F.distance,G=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ys?G=F.shadow.map.texture:G=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=z.r*H,p+=z.g*H,u+=z.b*H;else if(F.isSunLight){let et=t.get(F);if(et.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,it=e.get(F);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[f]=it,n.sunShadowMap[f]=G;let xt=q.getViewportCount();for(let Pt=0;Pt<xt;Pt++)n.sunShadowMatrix[x+Pt]=q.getMatrix(Pt),n.sunShadowCascade[x+Pt]=q._cascadeData[Pt];x+=xt,f++}n.sun[d]=et,d++}else if(F.isDirectionalLight){let et=t.get(F);if(et.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,it=e.get(F);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=F.shadow.matrix,A++}n.directional[m]=et,m++}else if(F.isSpotLight){let et=t.get(F);et.position.setFromMatrixPosition(F.matrixWorld),et.color.copy(z).multiplyScalar(H),et.distance=$,et.coneCos=Math.cos(F.angle),et.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),et.decay=F.decay,n.spot[v]=et;let q=F.shadow;if(F.map&&(n.spotLightMap[T]=F.map,T++,q.updateMatrices(F),F.castShadow&&P++),n.spotLightMatrix[v]=q.matrix,F.castShadow){let it=e.get(F);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,n.spotShadow[v]=it,n.spotShadowMap[v]=G,_++}v++}else if(F.isRectAreaLight){let et=t.get(F);et.color.copy(z).multiplyScalar(H),et.halfWidth.set(F.width*.5,0,0),et.halfHeight.set(0,F.height*.5,0),n.rectArea[w]=et,w++}else if(F.isPointLight){let et=t.get(F);if(et.color.copy(F.color).multiplyScalar(F.intensity),et.distance=F.distance,et.decay=F.decay,F.castShadow){let q=F.shadow,it=e.get(F);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,it.shadowCameraNear=q.camera.near,it.shadowCameraFar=q.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=F.shadow.matrix,b++}n.point[g]=et,g++}else if(F.isHemisphereLight){let et=t.get(F);et.skyColor.copy(F.color).multiplyScalar(H),et.groundColor.copy(F.groundColor).multiplyScalar(H),n.hemi[M]=et,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==w||C.hemiLength!==M||C.numSunShadows!==f||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=M,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=w,C.hemiLength=M,C.numSunShadows=f,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=T,n.version=zy++)}function l(c,h){let p=0,u=0,d=0,f=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),p++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(M.isSpotLight){let A=n.spot[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function kp(i){let t=new ky(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kp(i),t.set(s,[o])):r>=a.length?(o=new kp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Xy=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],qy=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Vp=new be,co=new D,Gu=new D;function Yy(i,t,e){let n=new fs,s=new ct,r=new ct,a=new Ne,o=new Ol,l=new Bl,c={},h=e.maxTextureSize,p={[_s]:un,[un]:_s,[Ue]:Ue},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Hy,fragmentShader:Wy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let f=new Ee;f.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new X(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let g=this.type;this.render=function(b,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Pf&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ys),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=g!==this.type;F&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=b.length;z<H;z++){let $=b[z],G=$.shadow;if(G===void 0){Qt("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let et=G.getFrameExtents();s.multiply(et),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,G.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||F===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Vr){if($.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new kn(s.x,s.y,{format:ys,type:fi,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new Yi(s.x,s.y,Pn),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=bi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=We,G.map.depthTexture.magFilter=We}else $.isPointLight?(G.map=new uo(s.x),G.map.depthTexture=new La(s.x,di)):(G.map=new kn(s.x,s.y),G.map.depthTexture=new Yi(s.x,s.y,di)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=bi,this.type===Qa?(G.map.depthTexture.compareFunction=q?wu:Tu,G.map.depthTexture.minFilter=Rn,G.map.depthTexture.magFilter=Rn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=We,G.map.depthTexture.magFilter=We);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let it=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,T);let xt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let Pt=0;Pt<it;Pt++){let te=G.getCamera(Pt);if($.isPointLight){let J=G.camera,bt=G.matrix,Ft=$.distance||J.far;Ft!==J.far&&(J.far=Ft,J.updateProjectionMatrix()),co.setFromMatrixPosition($.matrixWorld),J.position.copy(co),Gu.copy(J.position),Gu.add(Xy[Pt]),J.up.copy(qy[Pt]),J.lookAt(Gu),J.updateMatrixWorld(),bt.makeTranslation(-co.x,-co.y,-co.z),Vp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Vp,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(G.map),i.clear());let J=G.getViewport(Pt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}n=G.getFrustum(Pt),M(_,T,te,$,xt,this.type)}G.isPointLightShadow!==!0&&this.type===Vr&&v(G,T),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,C,N)};function v(b,_){let T=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new kn(s.x,s.y,{format:ys,type:fi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,T,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,T,d,x,null)}function w(b,_,T,P){let C=null,N=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)C=N;else if(C=T.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=C.uuid,F=_.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let H=z[F];H===void 0&&(H=C.clone(),z[F]=H,_.addEventListener("dispose",A)),C=H}if(C.visible=_.visible,C.wireframe=_.wireframe,P===Vr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:p[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=T}return C}function M(b,_,T,P,C,N){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Vr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let z=t.update(b),H=b.material;if(Array.isArray(H)){let $=z.groups;for(let G=0,et=$.length;G<et;G++){let q=$[G],it=H[q.materialIndex];if(it&&it.visible){let xt=w(b,it,P,N);b.onBeforeShadow(i,b,_,T,z,xt,q),i.renderBufferDirect(T,null,z,xt,b,q),b.onAfterShadow(i,b,_,T,z,xt,q)}}}else if(H.visible){let $=w(b,H,P,N);b.onBeforeShadow(i,b,_,T,z,$,null),i.renderBufferDirect(T,null,z,$,b,null),b.onAfterShadow(i,b,_,T,z,$,null)}}let F=b.children;for(let z=0,H=F.length;z<H;z++)M(F[z],_,T,P,C,N)}function A(b){b.target.removeEventListener("dispose",A);for(let T in c){let P=c[T],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Zy(i,t){function e(){let L=!1,Z=new Ne,at=null,ft=new Ne(0,0,0,0);return{setMask:function(wt){at!==wt&&!L&&(i.colorMask(wt,wt,wt,wt),at=wt)},setLocked:function(wt){L=wt},setClear:function(wt,At,ee,ot,ue){ue===!0&&(wt*=ot,At*=ot,ee*=ot),Z.set(wt,At,ee,ot),ft.equals(Z)===!1&&(i.clearColor(wt,At,ee,ot),ft.copy(Z))},reset:function(){L=!1,at=null,ft.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,at=null,ft=null,wt=null;return{setReversed:function(At){if(Z!==At){let ee=t.get("EXT_clip_control");At?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),Z=At;let ot=wt;wt=null,this.setClear(ot)}},getReversed:function(){return Z},setTest:function(At){At?Tt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(At){at!==At&&!L&&(i.depthMask(At),at=At)},setFunc:function(At){if(Z&&(At=hp[At]),ft!==At){switch(At){case fl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case xl:i.depthFunc(i.GEQUAL);break;case _l:i.depthFunc(i.GREATER);break;case vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=At}},setLocked:function(At){L=At},setClear:function(At){wt!==At&&(wt=At,Z&&(At=1-At),i.clearDepth(At))},reset:function(){L=!1,at=null,ft=null,wt=null,Z=!1}}}function s(){let L=!1,Z=null,at=null,ft=null,wt=null,At=null,ee=null,ot=null,ue=null;return{setTest:function(Ht){L||(Ht?Tt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Ht){Z!==Ht&&!L&&(i.stencilMask(Ht),Z=Ht)},setFunc:function(Ht,Et,de){(at!==Ht||ft!==Et||wt!==de)&&(i.stencilFunc(Ht,Et,de),at=Ht,ft=Et,wt=de)},setOp:function(Ht,Et,de){(At!==Ht||ee!==Et||ot!==de)&&(i.stencilOp(Ht,Et,de),At=Ht,ee=Et,ot=de)},setLocked:function(Ht){L=Ht},setClear:function(Ht){ue!==Ht&&(i.clearStencil(Ht),ue=Ht)},reset:function(){L=!1,Z=null,at=null,ft=null,wt=null,At=null,ee=null,ot=null,ue=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},d=new WeakMap,f=[],x=null,m=!1,g=null,v=null,w=null,M=null,A=null,b=null,_=null,T=new Zt(0,0,0),P=0,C=!1,N=null,O=null,F=null,z=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,et=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=et>=2);let it=null,xt={},Pt=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),J=new Ne().fromArray(Pt),bt=new Ne().fromArray(te);function Ft(L,Z,at,ft){let wt=new Uint8Array(4),At=i.createTexture();i.bindTexture(L,At),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<at;ee++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Z+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return At}let Yt={};Yt[i.TEXTURE_2D]=Ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=Ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=Ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=Ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(i.DEPTH_TEST),a.setFunc(wr),_t(!1),ie(ru),Tt(i.CULL_FACE),ut(Ys);function Tt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Wt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Le(L,Z){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[L]===Z?!1:(i.bindFramebuffer(L,Z),u[L]=Z,!0)}function Xt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function he(L,Z){let at=f,ft=!1;if(L){at=d.get(Z),at===void 0&&(at=[],d.set(Z,at));let wt=L.textures;if(at.length!==wt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let At=0,ee=wt.length;At<ee;At++)at[At]=i.COLOR_ATTACHMENT0+At;at.length=wt.length,ft=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ft=!0);ft&&i.drawBuffers(at)}function re(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let nt={[Zs]:i.FUNC_ADD,[Df]:i.FUNC_SUBTRACT,[Nf]:i.FUNC_REVERSE_SUBTRACT};nt[Uf]=i.MIN,nt[Ff]=i.MAX;let pt={[Of]:i.ZERO,[Bf]:i.ONE,[zf]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[Xf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[kf]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[cu]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[qf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[Zf]:i.CONSTANT_ALPHA,[$f]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(L,Z,at,ft,wt,At,ee,ot,ue,Ht){if(L===Ys){m===!0&&(Wt(i.BLEND),m=!1);return}if(m===!1&&(Tt(i.BLEND),m=!0),L!==Lf){if(L!==g||Ht!==C){if((v!==Zs||A!==Zs)&&(i.blendEquation(i.FUNC_ADD),v=Zs,A=Zs),Ht)switch(L){case Ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case In:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case In:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case au:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",L);break}w=null,M=null,b=null,_=null,T.set(0,0,0),P=0,g=L,C=Ht}return}wt=wt||Z,At=At||at,ee=ee||ft,(Z!==v||wt!==A)&&(i.blendEquationSeparate(nt[Z],nt[wt]),v=Z,A=wt),(at!==w||ft!==M||At!==b||ee!==_)&&(i.blendFuncSeparate(pt[at],pt[ft],pt[At],pt[ee]),w=at,M=ft,b=At,_=ee),(ot.equals(T)===!1||ue!==P)&&(i.blendColor(ot.r,ot.g,ot.b,ue),T.copy(ot),P=ue),g=L,C=!1}function Dt(L,Z){L.side===Ue?Wt(i.CULL_FACE):Tt(i.CULL_FACE);let at=L.side===un;Z&&(at=!at),_t(at),L.blending===Ai&&L.transparent===!1?ut(Ys):ut(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ft=L.stencilWrite;o.setTest(ft),ft&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ae(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function ie(L){L!==Cf?(Tt(i.CULL_FACE),L!==O&&(L===ru?i.cullFace(i.BACK):L===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),O=L}function Bt(L){L!==F&&(G&&i.lineWidth(L),F=L)}function ae(L,Z,at){L?(Tt(i.POLYGON_OFFSET_FILL),(z!==Z||H!==at)&&(z=Z,H=at,a.getReversed()&&(Z=-Z,at=-at),i.polygonOffset(Z,at))):Wt(i.POLYGON_OFFSET_FILL)}function me(L){L?Tt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function Jt(L){L===void 0&&(L=i.TEXTURE0+$-1),it!==L&&(i.activeTexture(L),it=L)}function R(L,Z,at){at===void 0&&(it===null?at=i.TEXTURE0+$-1:at=it);let ft=xt[at];ft===void 0&&(ft={type:void 0,texture:void 0},xt[at]=ft),(ft.type!==L||ft.texture!==Z)&&(it!==at&&(i.activeTexture(at),it=at),i.bindTexture(L,Z||Yt[L]),ft.type=L,ft.texture=Z)}function st(){let L=xt[it];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function K(){try{i.texSubImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function E(){try{i.texStorage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function B(){try{i.texImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function rt(){try{i.texImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Y(L){return p[L]!==void 0?p[L]:i.getParameter(L)}function gt(L,Z){p[L]!==Z&&(i.pixelStorei(L,Z),p[L]=Z)}function yt(L){J.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function Q(L){bt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),bt.copy(L))}function j(L,Z){let at=c.get(Z);at===void 0&&(at=new WeakMap,c.set(Z,at));let ft=at.get(L);ft===void 0&&(ft=i.getUniformBlockIndex(Z,L.name),i.uniformBlockBinding(Z,ft,ft),at.set(L,ft))}function vt(L,Z,at){let wt=c.get(Z).get(L);l[wt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,at),l[wt]=at)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},it=null,xt={},u={},l={},d=new WeakMap,f=[],x=null,m=!1,g=null,v=null,w=null,M=null,A=null,b=null,_=null,T=new Zt(0,0,0),P=0,C=!1,N=null,O=null,F=null,z=null,H=null,J.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Wt,bindFramebuffer:Le,getBoundFramebuffer:Xt,drawBuffers:he,useProgram:re,setBlending:ut,setMaterial:Dt,setFlipSided:_t,setCullFace:ie,setLineWidth:Bt,setPolygonOffset:ae,setScissorTest:me,activeTexture:Jt,bindTexture:R,unbindTexture:st,compressedTexImage2D:lt,compressedTexImage3D:mt,texImage2D:B,texImage3D:rt,pixelStorei:gt,getParameter:Y,updateUBOMapping:j,uniformBlockBinding:vt,texStorage2D:E,texStorage3D:y,texSubImage2D:K,texSubImage3D:Vt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ut,scissor:yt,viewport:Q,reset:Ot}}function $y(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,p=new Set,u,d=new WeakMap,f=new Set,x=new FinalizationRegistry(E=>f.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return m?new OffscreenCanvas(E,y):ya("canvas")}function v(E,y,B){let rt=1,Y=Ut(E);if((Y.width>B||Y.height>B)&&(rt=B/Math.max(Y.width,Y.height)),rt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let gt=Math.floor(rt*Y.width),yt=Math.floor(rt*Y.height);u===void 0&&(u=g(gt,yt));let Q=y?g(gt,yt):u;return Q.width=gt,Q.height=yt,Q.getContext("2d").drawImage(E,0,0,gt,yt),Qt("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+gt+"x"+yt+")."),Q}else return"data"in E&&Qt("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),E;return E}function w(E){return E.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,y,B,rt,Y,gt=!1){if(E!==null){if(i[E]!==void 0)return i[E];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let yt;rt&&(yt=t.get("EXT_texture_norm16"),yt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===i.RED&&(B===i.FLOAT&&(Q=i.R32F),B===i.HALF_FLOAT&&(Q=i.R16F),B===i.UNSIGNED_BYTE&&(Q=i.R8),B===i.UNSIGNED_SHORT&&yt&&(Q=yt.R16_EXT),B===i.SHORT&&yt&&(Q=yt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.R8UI),B===i.UNSIGNED_SHORT&&(Q=i.R16UI),B===i.UNSIGNED_INT&&(Q=i.R32UI),B===i.BYTE&&(Q=i.R8I),B===i.SHORT&&(Q=i.R16I),B===i.INT&&(Q=i.R32I)),y===i.RG&&(B===i.FLOAT&&(Q=i.RG32F),B===i.HALF_FLOAT&&(Q=i.RG16F),B===i.UNSIGNED_BYTE&&(Q=i.RG8),B===i.UNSIGNED_SHORT&&yt&&(Q=yt.RG16_EXT),B===i.SHORT&&yt&&(Q=yt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RG8UI),B===i.UNSIGNED_SHORT&&(Q=i.RG16UI),B===i.UNSIGNED_INT&&(Q=i.RG32UI),B===i.BYTE&&(Q=i.RG8I),B===i.SHORT&&(Q=i.RG16I),B===i.INT&&(Q=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),B===i.UNSIGNED_INT&&(Q=i.RGB32UI),B===i.BYTE&&(Q=i.RGB8I),B===i.SHORT&&(Q=i.RGB16I),B===i.INT&&(Q=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),B===i.UNSIGNED_INT&&(Q=i.RGBA32UI),B===i.BYTE&&(Q=i.RGBA8I),B===i.SHORT&&(Q=i.RGBA16I),B===i.INT&&(Q=i.RGBA32I)),y===i.RGB&&(B===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGB16_EXT),B===i.SHORT&&yt&&(Q=yt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),y===i.RGBA){let j=gt?va:Se.getTransfer(Y);B===i.FLOAT&&(Q=i.RGBA32F),B===i.HALF_FLOAT&&(Q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Q=j===Ce?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGBA16_EXT),B===i.SHORT&&yt&&(Q=yt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(E,y){let B;return E?y===null||y===di||y===Js?B=i.DEPTH24_STENCIL8:y===Pn?B=i.DEPTH32F_STENCIL8:y===Hr&&(B=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===di||y===Js?B=i.DEPTH_COMPONENT24:y===Pn?B=i.DEPTH_COMPONENT32F:y===Hr&&(B=i.DEPTH_COMPONENT16),B}function T(E,y){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==We&&E.minFilter!==Rn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function P(E){let y=new WeakRef(E);n.get(E).__ref=y,f.add(y),x.register(E,y,y)}function C(E){let y=n.get(E).__ref;y!==void 0&&(f.delete(y),x.unregister(y))}function N(E){F(E.target)}function O(E){z(E.target)}function F(E){E.removeEventListener("dispose",N),C(E),$(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&p.delete(E)}function z(E){E.removeEventListener("dispose",O),C(E),et(E)}function H(){for(let E of f){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?z(y):F(y))}f.clear(),p.clear()}function $(E){let y=n.get(E);if(y.__webglInit===void 0)return;let B=E.source,rt=d.get(B);if(rt){let Y=rt[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&G(E),Object.keys(rt).length===0&&d.delete(B)}n.remove(E)}function G(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let B=E.source,rt=d.get(B);delete rt[y.__cacheKey],a.memory.textures--}function et(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&F(B),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let gt=0;gt<y.__webglFramebuffer[Y].length;gt++)i.deleteFramebuffer(y.__webglFramebuffer[Y][gt]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let rt=E.textures;for(let Y=0,gt=rt.length;Y<gt;Y++){let yt=n.get(rt[Y]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(rt[Y])}n.remove(E)}let q=0;function it(){q=0}function xt(){return q}function Pt(E){q=E}function te(){let E=q;return E>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function J(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function bt(E,y){let B=n.get(E);if(E.isVideoTexture&&Vt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let rt=E.image;if(rt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(B,E,y);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function Ft(E,y){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ut(B,E,y);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function Yt(E,y){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ut(B,E,y);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function Tt(E,y){let B=n.get(E);if(E.version>0&&B.__version!==E.version){Dt(B,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let Wt={[Xi]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[yl]:i.MIRRORED_REPEAT},Le={[We]:i.NEAREST,[Ql]:i.NEAREST_MIPMAP_NEAREST,[xu]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Qf]:i.LINEAR_MIPMAP_NEAREST,[$s]:i.LINEAR_MIPMAP_LINEAR},Xt={[np]:i.NEVER,[Au]:i.ALWAYS,[ip]:i.LESS,[Tu]:i.LEQUAL,[sp]:i.EQUAL,[wu]:i.GEQUAL,[rp]:i.GREATER,[ap]:i.NOTEQUAL};function he(E,y){let B=y.magFilter,rt=y.minFilter;if(y.type===Pn&&y.format!==bi&&y.format!==Ri&&t.has("OES_texture_float_linear")===!1&&((B!==We||rt!==We&&rt!==Ql)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=We,rt=rt!==We&&rt!==Rn&&y.mipmaps.length>0?Ql:We),i.texParameteri(E,i.TEXTURE_WRAP_S,Wt[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Wt[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Wt[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Le[B]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Le[rt]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===We||y.minFilter!==xu&&y.minFilter!==$s||y.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function re(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",N),P(y));let rt=y.source,Y=d.get(rt);Y===void 0&&(Y={},d.set(rt,Y));let gt=J(y);if(gt!==E.__cacheKey){Y[gt]===void 0&&(Y[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Y[gt].usedTimes++;let yt=Y[E.__cacheKey];yt!==void 0&&(Y[E.__cacheKey].usedTimes--,yt.usedTimes===0&&G(y)),E.__cacheKey=gt,E.__webglTexture=Y[gt].texture}return B}function nt(E,y,B){return Math.floor(Math.floor(E/B)/y)}function pt(E,y,B,rt){let gt=E.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,B,rt,y.data);else{gt.sort((Ot,L)=>Ot.start-L.start);let yt=0;for(let Ot=1;Ot<gt.length;Ot++){let L=gt[yt],Z=gt[Ot],at=L.start+L.count,ft=nt(Z.start,y.width,4),wt=nt(L.start,y.width,4);Z.start<=at+1&&ft===wt&&nt(Z.start+Z.count-1,y.width,4)===ft?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++yt,gt[yt]=Z)}gt.length=yt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Ot=0,L=gt.length;Ot<L;Ot++){let Z=gt[Ot],at=Math.floor(Z.start/4),ft=Math.ceil(Z.count/4),wt=at%y.width,At=Math.floor(at/y.width),ee=ft,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,wt,At,ee,ot,B,rt,y.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function ut(E,y,B){let rt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(rt=i.TEXTURE_3D);let Y=re(E,y),gt=y.source;e.bindTexture(rt,E.__webglTexture,i.TEXTURE0+B);let yt=n.get(gt);if(gt.version!==yt.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ot=Se.getPrimaries(Se.workingColorSpace),ue=y.colorSpace===Ki?null:Se.getPrimaries(y.colorSpace),Ht=y.colorSpace===Ki||ot===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let j=v(y.image,!1,s.maxTextureSize);j=Lt(y,j);let vt=r.convert(y.format,y.colorSpace),Ot=r.convert(y.type),L=b(y.internalFormat,vt,Ot,y.normalized,y.colorSpace,y.isVideoTexture);he(rt,y);let Z,at=y.mipmaps,ft=y.isVideoTexture!==!0,wt=yt.__version===void 0||Y===!0,At=gt.dataReady,ee=T(y,j);if(y.isDepthTexture)L=_(y.format===Ri,y.type),wt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,L,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,L,j.width,j.height,0,vt,Ot,null));else if(y.isDataTexture)if(at.length>0){ft&&wt&&e.texStorage2D(i.TEXTURE_2D,ee,L,at[0].width,at[0].height);for(let ot=0,ue=at.length;ot<ue;ot++)Z=at[ot],ft?At&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,vt,Ot,Z.data):e.texImage2D(i.TEXTURE_2D,ot,L,Z.width,Z.height,0,vt,Ot,Z.data);y.generateMipmaps=!1}else ft?(wt&&e.texStorage2D(i.TEXTURE_2D,ee,L,j.width,j.height),At&&pt(y,j,vt,Ot)):e.texImage2D(i.TEXTURE_2D,0,L,j.width,j.height,0,vt,Ot,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ft&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,L,at[0].width,at[0].height,j.depth);for(let ot=0,ue=at.length;ot<ue;ot++)if(Z=at[ot],y.format!==pi)if(vt!==null)if(ft){if(At)if(y.layerUpdates.size>0){let Ht=Du(Z.width,Z.height,y.format,y.type);for(let Et of y.layerUpdates){let de=Z.data.subarray(Et*Ht/Z.data.BYTES_PER_ELEMENT,(Et+1)*Ht/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Et,Z.width,Z.height,1,vt,de)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,j.depth,vt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,L,Z.width,Z.height,j.depth,0,Z.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,j.depth,vt,Ot,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,L,Z.width,Z.height,j.depth,0,vt,Ot,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ft&&wt&&e.texStorage2D(i.TEXTURE_2D,ee,L,at[0].width,at[0].height);for(let ot=0,ue=at.length;ot<ue;ot++)Z=at[ot],y.format!==pi?vt!==null?ft?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,vt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,L,Z.width,Z.height,0,Z.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?At&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,vt,Ot,Z.data):e.texImage2D(i.TEXTURE_2D,ot,L,Z.width,Z.height,0,vt,Ot,Z.data)}else if(y.isDataArrayTexture)if(ft){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,L,j.width,j.height,j.depth),At)if(y.layerUpdates.size>0){let ot=Du(j.width,j.height,y.format,y.type);for(let ue of y.layerUpdates){let Ht=j.data.subarray(ue*ot/j.data.BYTES_PER_ELEMENT,(ue+1)*ot/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,j.width,j.height,1,vt,Ot,Ht)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,vt,Ot,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,j.width,j.height,j.depth,0,vt,Ot,j.data);else if(y.isData3DTexture)ft?(wt&&e.texStorage3D(i.TEXTURE_3D,ee,L,j.width,j.height,j.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,vt,Ot,j.data)):e.texImage3D(i.TEXTURE_3D,0,L,j.width,j.height,j.depth,0,vt,Ot,j.data);else if(y.isFramebufferTexture){if(wt)if(ft)e.texStorage2D(i.TEXTURE_2D,ee,L,j.width,j.height);else{let ot=j.width,ue=j.height;for(let Ht=0;Ht<ee;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,L,ot,ue,0,vt,Ot,null),ot>>=1,ue>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ot){ot.appendChild(j),p.add(y),ot.onpaint=de=>{let je=de.changedElements;for(let si of p)je.includes(si.image)&&(si.needsUpdate=!0)},ot.requestPaint();return}let ue;try{ue=ot.getElementImageDefaultSize(j)}catch(de){if(de.name!=="InvalidStateError")throw de;ot.requestPaint();return}let Ht=Math.ceil(ue.width),Et=Math.ceil(ue.height);if(Ht===0||Et===0)return;(wt||E.__width!==Ht||E.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Ht,E.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ht,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ft&&wt){let ot=Ut(at[0]);e.texStorage2D(i.TEXTURE_2D,ee,L,ot.width,ot.height)}for(let ot=0,ue=at.length;ot<ue;ot++)Z=at[ot],ft?At&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,vt,Ot,Z):e.texImage2D(i.TEXTURE_2D,ot,L,vt,Ot,Z);y.generateMipmaps=!1}else if(ft){if(wt){let ot=Ut(j);e.texStorage2D(i.TEXTURE_2D,ee,L,ot.width,ot.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ot,j)}else e.texImage2D(i.TEXTURE_2D,0,L,vt,Ot,j);w(y)&&y.mipmapsAutoUpdate===!0&&M(rt),yt.__version=gt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Dt(E,y,B){if(y.image.length!==6)return;let rt=re(E,y),Y=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let gt=n.get(Y);if(Y.version!==gt.__version||rt===!0){e.activeTexture(i.TEXTURE0+B);let yt=Se.getPrimaries(Se.workingColorSpace),Q=y.colorSpace===Ki?null:Se.getPrimaries(y.colorSpace),j=y.colorSpace===Ki||yt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let vt=y.isCompressedTexture||y.image[0].isCompressedTexture,Ot=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Et=0;Et<6;Et++)!vt&&!Ot?L[Et]=v(y.image[Et],!0,s.maxCubemapSize):L[Et]=Ot?y.image[Et].image:y.image[Et],L[Et]=Lt(y,L[Et]);let Z=L[0],at=r.convert(y.format,y.colorSpace),ft=r.convert(y.type),wt=b(y.internalFormat,at,ft,y.normalized,y.colorSpace),At=y.isVideoTexture!==!0,ee=gt.__version===void 0||rt===!0,ot=Y.dataReady,ue=T(y,Z);he(i.TEXTURE_CUBE_MAP,y);let Ht;if(y.isDepthTexture){if(wt=_(y.format===Ri,y.type),ee)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,Z.width,Z.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,Z.width,Z.height,0,at,ft,null)}else if(vt){At&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,wt,Z.width,Z.height);for(let Et=0;Et<6;Et++){Ht=L[Et].mipmaps;for(let de=0;de<Ht.length;de++){let je=Ht[de];y.format!==pi?at!==null?At?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,de,0,0,je.width,je.height,at,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,de,wt,je.width,je.height,0,je.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,de,0,0,je.width,je.height,at,ft,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,de,wt,je.width,je.height,0,at,ft,je.data)}}}else{if(Ht=y.mipmaps,At&&ee){Ht.length>0&&ue++;let Et=Ut(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,wt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Ot){At?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,L[Et].width,L[Et].height,at,ft,L[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,L[Et].width,L[Et].height,0,at,ft,L[Et].data);for(let de=0;de<Ht.length;de++){let si=Ht[de].image[Et].image;At?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,de+1,0,0,si.width,si.height,at,ft,si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,de+1,wt,si.width,si.height,0,at,ft,si.data)}}else{At?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,at,ft,L[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,at,ft,L[Et]);for(let de=0;de<Ht.length;de++){let je=Ht[de];At?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,de+1,0,0,at,ft,je.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,de+1,wt,at,ft,je.image[Et])}}}w(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=Y.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function _t(E,y,B,rt,Y,gt){let yt=r.convert(B.format,B.colorSpace),Q=r.convert(B.type),j=b(B.internalFormat,yt,Q,B.normalized,B.colorSpace),vt=n.get(y),Ot=n.get(B);if(Ot.__renderTarget=y,!vt.__hasExternalTextures){let L=Math.max(1,y.width>>gt),Z=Math.max(1,y.height>>gt);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,gt,j,L,Z,y.depth,0,yt,Q,null):e.texImage2D(Y,gt,j,L,Z,0,yt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),K(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Y,Ot.__webglTexture,0,mt(y)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,Y,Ot.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(E,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let rt=y.depthTexture,Y=rt&&rt.isDepthTexture?rt.type:null,gt=_(y.stencilBuffer,Y),yt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;K(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(y),gt,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(y),gt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,gt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,E)}else{let rt=y.textures;for(let Y=0;Y<rt.length;Y++){let gt=rt[Y],yt=r.convert(gt.format,gt.colorSpace),Q=r.convert(gt.type),j=b(gt.internalFormat,yt,Q,gt.normalized,gt.colorSpace);K(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(y),j,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(y),j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(E,y,B){let rt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(y.depthTexture);Y.__renderTarget=y;let gt=rt?y.depthTexture.image[0]:y.depthTexture.image;(!Y.__webglTexture||gt.width!==y.width||gt.height!==y.height)&&(gt.width=y.width,gt.height=y.height,y.depthTexture.needsUpdate=!0),rt?Tt(y.depthTexture,0):bt(y.depthTexture,0);let yt=Y.__webglTexture,Q=mt(y),j=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,vt=y.depthTexture.format===Ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===bi)K(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,j,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,j,yt,0);else if(y.depthTexture.format===Ri)K(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,j,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,j,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(E){let y=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let rt=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),rt){let Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,rt.removeEventListener("dispose",Y)};rt.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=rt}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let rt=0;rt<6;rt++)Bt(y.__webglFramebuffer[rt],E,rt);else E.texture.mipmaps.length>0?Bt(y.__webglFramebuffer[0],E,0):Bt(y.__webglFramebuffer,E,0);else if(B){y.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[rt]),y.__webglDepthbuffer[rt]===void 0)y.__webglDepthbuffer[rt]=i.createRenderbuffer(),ie(y.__webglDepthbuffer[rt],E,!1);else{let Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=y.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,gt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ie(y.__webglDepthbuffer,E,!1);else{let Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(E,y,B){let rt=n.get(E);y!==void 0&&_t(rt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ae(E)}function Jt(E){let y=E.texture,B=n.get(E),rt=n.get(y);E.addEventListener("dispose",O),P(E);let Y=E.textures,gt=E.isWebGLCubeRenderTarget===!0,yt=Y.length>1;if(yt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=y.version,a.memory.textures++),gt){B.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){B.__webglFramebuffer[Q]=[];for(let j=0;j<y.mipmaps.length;j++)B.__webglFramebuffer[Q][j]=i.createFramebuffer()}else B.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)B.__webglFramebuffer[Q]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(yt)for(let Q=0,j=Y.length;Q<j;Q++){let vt=n.get(Y[Q]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&K(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Q=0;Q<Y.length;Q++){let j=Y[Q];B.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Q]);let vt=r.convert(j.format,j.colorSpace),Ot=r.convert(j.type),L=b(j.internalFormat,vt,Ot,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),Z=mt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,L,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,B.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),he(i.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)_t(B.__webglFramebuffer[Q][j],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else _t(B.__webglFramebuffer[Q],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Q=0,j=Y.length;Q<j;Q++){let vt=Y[Q],Ot=n.get(vt),L=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Ot.__webglTexture),he(L,vt),_t(B.__webglFramebuffer,E,vt,i.COLOR_ATTACHMENT0+Q,L,0),w(vt)&&M(L)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,rt.__webglTexture),he(Q,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)_t(B.__webglFramebuffer[j],E,y,i.COLOR_ATTACHMENT0,Q,j);else _t(B.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,Q,0);w(y)?M(Q):y.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&ae(E)}function R(E){let y=E.textures;for(let B=0,rt=y.length;B<rt;B++){let Y=y[B];if(w(Y)&&Y.mipmapsAutoUpdate===!0){let gt=A(E),yt=n.get(Y).__webglTexture;e.bindTexture(gt,yt),M(gt),e.unbindTexture()}}}let st=[];function lt(E){if(E.samples>0){if(K(E)===!1){let y=E.textures,B=E.width,rt=E.height,Y=i.COLOR_BUFFER_BIT,gt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(E),Q=y.length>1;if(Q)for(let vt=0;vt<y.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<y.length;vt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Ot=n.get(y[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,B,rt,0,0,B,rt,Y,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+vt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&st.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let vt=0;vt<y.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Ot=n.get(y[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function mt(E){return Math.min(s.maxSamples,E.samples)}function K(E){let y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Vt(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Lt(E,y){let B=E.colorSpace,rt=E.format,Y=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==_a&&B!==Ki&&(Se.getTransfer(B)===Ce?(rt!==pi||Y!==Un)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",B)),y}function Ut(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=it,this.getTextureUnits=xt,this.setTextureUnits=Pt,this.setTexture2D=bt,this.setTexture2DArray=Ft,this.setTexture3D=Yt,this.setTextureCube=Tt,this.rebindTextures=me,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=K,this.dispose=H}function Jy(i,t){function e(n,s=Ki){let r,a=Se.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===vu)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===bu)return i.RGB;if(n===pi)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ri)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===ao||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fc)return r.COMPRESSED_R11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return r.COMPRESSED_RG11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===Tc||n===wc||n===Ac||n===Ec||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Pc||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Nc||n===oo||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:Ky,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new X(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$u=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,d=null,f=null,x=typeof XRWebGLBinding<"u",m=new Zu,g={},v=e.getContextAttributes(),w=null,M=null,A=[],b=[],_=new ct,T=null,P=null,C=new cn;C.viewport=new Ne;let N=new cn;N.viewport=new Ne;let O=[C,N],F=new $l,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let bt=A[J];return bt===void 0&&(bt=new Cr,A[J]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(J){let bt=A[J];return bt===void 0&&(bt=new Cr,A[J]=bt),bt.getGripSpace()},this.getHand=function(J){let bt=A[J];return bt===void 0&&(bt=new Cr,A[J]=bt),bt.getHandSpace()};function $(J){let bt=b.indexOf(J.inputSource);if(bt===-1)return;let Ft=A[bt];Ft!==void 0&&(Ft.update(J.inputSource,J.frame,c||a),Ft.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",et);for(let J=0;J<A.length;J++){let bt=b[J];bt!==null&&(b[J]=null,A[J].disconnect(bt))}z=null,H=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(w),d=null,u=null,p=null,s=null,M=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",G),s.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,Yt=null,Tt=null;v.depth&&(Tt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ft=v.stencil?Ri:bi,Yt=v.stencil?Js:di);let Wt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new kn(u.textureWidth,u.textureHeight,{format:pi,type:Un,depthTexture:new Yi(u.textureWidth,u.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ft={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new kn(d.framebufferWidth,d.framebufferHeight,{format:pi,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(J){for(let bt=0;bt<J.removed.length;bt++){let Ft=J.removed[bt],Yt=b.indexOf(Ft);Yt>=0&&(b[Yt]=null,A[Yt].disconnect(Ft))}for(let bt=0;bt<J.added.length;bt++){let Ft=J.added[bt],Yt=b.indexOf(Ft);if(Yt===-1){for(let Wt=0;Wt<A.length;Wt++)if(Wt>=b.length){b.push(Ft),Yt=Wt;break}else if(b[Wt]===null){b[Wt]=Ft,Yt=Wt;break}if(Yt===-1)break}let Tt=A[Yt];Tt&&Tt.connect(Ft)}}function q(J,bt){bt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(bt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let bt=J.near,Ft=J.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(Ft=m.depthFar)),F.near=N.near=C.near=bt,F.far=N.far=C.far=Ft,(z!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,H=F.far),F.layers.mask=J.layers.mask|6,C.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let Yt=J.parent,Tt=F.cameras;q(F,Yt);for(let Wt=0;Wt<Tt.length;Wt++)q(Tt[Wt],Yt);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),it(J,F,Yt)};function it(J,bt,Ft){Ft===null?J.matrix.copy(bt.matrixWorld):(J.matrix.copy(Ft.matrixWorld),J.matrix.invert(),J.matrix.multiply(bt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(bt.projectionMatrix),J.projectionMatrixInverse.copy(bt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Sa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(J){return g[J]};let xt=null;function Pt(J,bt){if(h=bt.getViewerPose(c||a),f=bt,h!==null){let Ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Yt=!1;Ft.length!==F.cameras.length&&(F.cameras.length=0,Yt=!0);for(let Xt=0;Xt<Ft.length;Xt++){let he=Ft[Xt],re=null;if(d!==null)re=d.getViewport(he);else{let pt=p.getViewSubImage(u,he);re=pt.viewport,Xt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let nt=O[Xt];nt===void 0&&(nt=new cn,nt.layers.enable(Xt),nt.viewport=new Ne,O[Xt]=nt),nt.matrix.fromArray(he.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(he.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(re.x,re.y,re.width,re.height),Xt===0&&(F.matrix.copy(nt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Yt===!0&&F.cameras.push(nt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let Xt=p.getDepthInformation(Ft[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let Xt=0;Xt<Ft.length;Xt++){let he=Ft[Xt].camera;if(he){let re=g[he];re||(re=new Da,g[he]=re);let nt=p.getCameraImage(he);re.sourceTexture=nt}}}}for(let Ft=0;Ft<A.length;Ft++){let Yt=b[Ft],Tt=A[Ft];Yt!==null&&Tt!==void 0&&Tt.update(Yt,bt,c||a)}xt&&xt(J,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),f=null}let te=new Hp;te.setAnimationLoop(Pt),this.setAnimationLoop=function(J){xt=J},this.dispose=function(){}}},jy=new be,jp=new se;jp.set(-1,0,0,0,1,0,0,0,1);function tM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Iu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),w=v.envMap,M=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(jy.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eM(i,t,e,n){let s={},r={};function a(v,w){let M=w.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,w){let M=s[v.id];M===void 0&&(f(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(v,A);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let w=i.createBuffer(),M=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,_=M.length;b<_;b++){let T=M[b];if(Array.isArray(T))for(let P=0,C=T.length;P<C;P++)h(T[P],b,P,A);else h(T,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,M,A){if(u(v,w,M,A)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let P=0;P<_.length;P++){let C=_[P],N=x(C,!0);p(C,v.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function p(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function u(v,w,M,A){let b=v.value,_=w+"_"+M;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);let T=A[_],P=!1;for(let C=0;C<b.length;C++)d(b[C],T,C)===!0&&(P=!0);return P}return d(b,A,_)}function d(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let A=w[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function f(v){let w=v.uniforms,M=0,A=16;for(let _=0,T=w.length;_<T;_++){let P=Array.isArray(w[_])?w[_]:[w[_]];for(let C=0,N=P.length;C<N;C++){let O=P[C],F=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(w[_])||Array.isArray(O.value),H=M;for(let G=0,et=F.length;G<et;G++){let q=F[G],it=x(q,z),xt=M%A,Pt=xt%it.boundary,te=xt+Pt;M+=Pt,te!==0&&A-te<it.storage&&(M+=A-te),G===0&&(H=M),M+=it.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((M-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let b=M%A;return b>0&&(M+=A-b),v.__size=M,v.__cache={},this}function x(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var nM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function iM(){return Ci===null&&(Ci=new Ra(nM,16,16,ys,fi),Ci.name="DFG_LUT",Ci.minFilter=Rn,Ci.magFilter=Rn,Ci.wrapS=Mi,Ci.wrapT=Mi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Hc=class{constructor(t={}){let{canvas:e=op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Un}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=d,m=new Set([rc,sc,ic]),g=new Set([Un,di,Hr,Js,tc,ec]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,_=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,O=null,F=null,z=null,H=null;this._outputColorSpace=En;let $=0,G=0,et=null,q=-1,it=null,xt=new Ne,Pt=new Ne,te=null,J=new Zt(0),bt=0,Ft=e.width,Yt=e.height,Tt=1,Wt=null,Le=null,Xt=new Ne(0,0,Ft,Yt),he=new Ne(0,0,Ft,Yt),re=!1,nt=new fs,pt=new wl,ut=!1,Dt=!1,_t=new be,ie=new D,Bt=new Ne,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Jt(){return et===null?Tt:1}let R=n;function st(S,U){return e.getContext(S,U)}let lt,mt,K,Vt,Lt,Ut,E,y,B,rt,Y,gt,yt,Q,j,vt,Ot,L,Z,at,ft,wt,At;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Et,!1),R===null){let U="webgl2";if(R=st(U,S),R===null)throw st(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(S){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Kt("WebGLRenderer: "+S.message),S}function ee(){lt=new pv(R),lt.init(),ft=new Jy(R,lt),mt=new iv(R,lt,t,ft),K=new Zy(R,lt),mt.reversedDepthBuffer&&u&&K.buffers.depth.setReversed(!0),F=R.createFramebuffer(),z=R.createFramebuffer(),H=R.createFramebuffer(),Vt=new xv(R),Lt=new Ny,Ut=new $y(R,lt,K,Lt,mt,ft,Vt),E=new fv(C),y=new gg(R),wt=new ev(R,y),B=new mv(R,y,Vt,wt),rt=new vv(R,B,y,wt,Vt),L=new _v(R,mt,Ut),j=new sv(Lt),Y=new Dy(C,E,lt,mt,wt,j),gt=new tM(C,Lt),yt=new Fy,Q=new Vy(lt),Ot=new tv(C,E,K,rt,f,l),vt=new Yy(C,rt,mt),At=new eM(R,Vt,mt,K),Z=new nv(R,lt,Vt),at=new gv(R,lt,Vt),Vt.programs=Y.programs,C.capabilities=mt,C.extensions=lt,C.properties=Lt,C.renderLists=yt,C.shadowMap=vt,C.state=K,C.info=Vt}x!==Un&&(P=new Mv(x,e.width,e.height,o,s,r));let ot=new $u(C,R);this.xr=ot,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=lt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=lt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(S){S===void 0||S===Tt||(Tt=S,this.setSize(Ft,Yt,!1))},this.getSize=function(S){return S.set(Ft,Yt)},this.setSize=function(S,U,W=!0){if(ot.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ft=S,Yt=U,e.width=Math.floor(S*Tt),e.height=Math.floor(U*Tt),W===!0&&(e.style.width=S+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Ft*Tt,Yt*Tt).floor()},this.setDrawingBufferSize=function(S,U,W){Ft=S,Yt=U,Tt=W,e.width=Math.floor(S*W),e.height=Math.floor(U*W),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===Un){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(xt)},this.getViewport=function(S){return S.copy(Xt)},this.setViewport=function(S,U,W,k){S.isVector4?Xt.set(S.x,S.y,S.z,S.w):Xt.set(S,U,W,k),K.viewport(xt.copy(Xt).multiplyScalar(Jt()).round())},this.getScissor=function(S){return S.copy(he)},this.setScissor=function(S,U,W,k){S.isVector4?he.set(S.x,S.y,S.z,S.w):he.set(S,U,W,k),K.scissor(Pt.copy(he).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(S){K.setScissorTest(re=S)},this.setOpaqueSort=function(S){Wt=S},this.setTransparentSort=function(S){Le=S},this.getClearColor=function(S){return S.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,W=!0){let k=0;if(S){let V=!1;if(et!==null){let Mt=et.texture.format;V=m.has(Mt)}if(V){let Mt=et.texture.type,zt=g.has(Mt),St=Ot.getClearColor(),It=Ot.getClearAlpha(),$t=St.r,ne=St.g,Me=St.b;zt?(v[0]=$t,v[1]=ne,v[2]=Me,v[3]=It,R.clearBufferuiv(R.COLOR,0,v)):(w[0]=$t,w[1]=ne,w[2]=Me,w[3]=It,R.clearBufferiv(R.COLOR,0,w))}else k|=R.COLOR_BUFFER_BIT}U&&(k|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&R.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),P!==null&&P.dispose(),Ot.dispose(),yt.dispose(),Q.dispose(),Ut.dispose(),Lt.dispose(),E.dispose(),rt.dispose(),B.dispose(),wt.dispose(),At.dispose(),Y.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Cd),ot.removeEventListener("sessionend",Id),Ds.stop()};function ue(S){S.preventDefault(),Ma("WebGLRenderer: Context Lost."),N=!0}function Ht(){Ma("WebGLRenderer: Context Restored."),N=!1;let S=Vt.autoReset,U=vt.enabled,W=vt.autoUpdate,k=vt.needsUpdate,V=vt.type;ee(),Vt.autoReset=S,vt.enabled=U,vt.autoUpdate=W,vt.needsUpdate=k,vt.type=V}function Et(S){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function de(S){let U=S.target;U.removeEventListener("dispose",de),je(U)}function je(S){si(S),Lt.remove(S)}function si(S){let U=Lt.get(S).programs;U!==void 0&&(U.forEach(function(W){Y.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&Y.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,W,k,V,Mt){U===null&&(U=ae);let zt=V.isMesh&&V.matrixWorld.determinantAffine()<0,St=Qm(S,U,W,k,V);K.setMaterial(k,zt);let It=W.index,$t=1;if(k.wireframe===!0){if(It=B.getWireframeAttribute(W),It===void 0)return;$t=2}let ne=W.drawRange,Me=W.attributes.position,kt=ne.start*$t,ge=(ne.start+ne.count)*$t;Mt!==null&&(kt=Math.max(kt,Mt.start*$t),ge=Math.min(ge,(Mt.start+Mt.count)*$t)),It!==null?(kt=Math.max(kt,0),ge=Math.min(ge,It.count)):Me!=null&&(kt=Math.max(kt,0),ge=Math.min(ge,Me.count));let Ye=ge-kt;if(Ye<0||Ye===1/0)return;wt.setup(V,k,St,W,It);let Fe,De=Z;if(It!==null&&(Fe=y.get(It),De=at,De.setIndex(Fe)),V.isMesh)k.wireframe===!0?(K.setLineWidth(k.wireframeLinewidth*Jt()),De.setMode(R.LINES)):De.setMode(R.TRIANGLES);else if(V.isLine){let mn=k.linewidth;mn===void 0&&(mn=1),K.setLineWidth(mn*Jt()),V.isLineSegments?De.setMode(R.LINES):V.isLineLoop?De.setMode(R.LINE_LOOP):De.setMode(R.LINE_STRIP)}else V.isPoints?De.setMode(R.POINTS):V.isSprite&&De.setMode(R.TRIANGLES);if(V.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))De.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let mn=V._multiDrawStarts,Gt=V._multiDrawCounts,wn=V._multiDrawCount,Re=It?y.get(It).bytesPerElement:1,Ns=Lt.get(k).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)Ns.setValue(R,"_gl_DrawID",gn),De.render(mn[gn]/Re,Gt[gn])}else if(V.isInstancedMesh)De.renderInstances(kt,Ye,V.count);else if(W.isInstancedBufferGeometry){let mn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Gt=Math.min(W.instanceCount,mn);De.renderInstances(kt,Ye,Gt)}else De.render(kt,Ye)};function Rd(S,U,W,k){O!==null&&S.isNodeMaterial&&O.setObject(k,S),ut===!0&&j.setState(S,W,!1),S.transparent===!0&&S.side===Ue&&S.forceSinglePass===!1?(S.side=un,S.needsUpdate=!0,ia(S,U,k),S.side=_s,S.needsUpdate=!0,ia(S,U,k),S.side=Ue):ia(S,U,k)}this.compile=function(S,U,W=null){W===null&&(W=S),O!==null&&O.renderStart(S,U,W),b=Q.get(W),b.init(U),T.push(b),W.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),S!==W&&S.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Dt=this.localClippingEnabled,ut=j.init(this.clippingPlanes,Dt),ut===!0&&j.setGlobalState(this.clippingPlanes,U),O!==null&&vt.render(b.state.shadowsArray,W,U);let k=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Mt=V.material;if(Mt)if(Array.isArray(Mt))for(let zt=0;zt<Mt.length;zt++){let St=Mt[zt];Rd(St,W,U,V),k.add(St)}else Rd(Mt,W,U,V),k.add(Mt)}),b=T.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(S,U,W=null){let k=this.compile(S,U,W);return new Promise(V=>{function Mt(){if(k.forEach(function(zt){let It=Lt.get(zt).currentProgram;(It===void 0||It.isReady())&&k.delete(zt)}),k.size===0){V(S);return}setTimeout(Mt,10)}lt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ph=null;function Jm(S){ph&&ph(S)}function Cd(){Ds.stop()}function Id(){Ds.start()}let Ds=new Hp;Ds.setAnimationLoop(Jm),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(S){ph=S,ot.setAnimationLoop(S),S===null?Ds.stop():Ds.start()},ot.addEventListener("sessionstart",Cd),ot.addEventListener("sessionend",Id),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(S,U);let W=ot.enabled===!0&&ot.isPresenting===!0,k=P!==null&&(et===null||W)&&P.begin(C,et);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,U,et),b=Q.get(S,T.length),b.init(U),b.state.textureUnits=Ut.getTextureUnits(),T.push(b),_t.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pt.setFromArrayCamera(U):nt.setFromProjectionMatrix(_t,Jn,U.reversedDepth),Dt=this.localClippingEnabled,ut=j.init(this.clippingPlanes,Dt),A=yt.get(S,_.length),A.init(),_.push(A),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let zt=C.xr.getDepthSensingMesh();zt!==null&&mh(zt,U,-1/0,C.sortObjects)}mh(S,U,0,C.sortObjects),A.finish(),O!==null&&O.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Wt,Le),me=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,me&&Ot.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),ut===!0&&j.beginShadows();let V=b.state.shadowsArray;if(vt.render(V,S,U),ut===!0&&j.endShadows(),(k&&P.hasRenderPass())===!1){let zt=A.opaque,St=A.transmissive;if(b.setupLights(),U.isArrayCamera){let It=U.cameras;if(St.length>0)for(let $t=0,ne=It.length;$t<ne;$t++){let Me=It[$t];Ld(zt,St,S,Me)}me&&Ot.render(S);for(let $t=0,ne=It.length;$t<ne;$t++){let Me=It[$t];Pd(A,S,Me,Me.viewport)}}else St.length>0&&Ld(zt,St,S,U),me&&Ot.render(S),Pd(A,S,U)}et!==null&&G===0&&(Ut.updateMultisampleRenderTarget(et),Ut.updateRenderTargetMipmap(et)),k&&P.end(C),S.isScene===!0&&S.onAfterRender(C,S,U),wt.resetDefaultState(),q=-1,it=null,T.pop(),T.length>0?(b=T[T.length-1],Ut.setTextureUnits(b.state.textureUnits),ut===!0&&j.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,O!==null&&O.renderEnd()};function mh(S,U,W,k){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let zt=U.isArrayCamera?pt:nt;if(!S.frustumCulled||S.intersectsFrustum(zt)){k&&Bt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);let St=rt.update(S),It=S.material;It.visible&&A.push(S,St,It,W,Bt.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let zt=U.isArrayCamera?pt:nt;if(!S.frustumCulled||S.intersectsFrustum(zt)){let St=rt.update(S),It=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Bt.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Bt.copy(St.boundingSphere.center)),Bt.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(It)){let $t=St.groups;for(let ne=0,Me=$t.length;ne<Me;ne++){let kt=$t[ne],ge=It[kt.materialIndex];ge&&ge.visible&&A.push(S,St,ge,W,Bt.z,kt,U)}}else It.visible&&A.push(S,St,It,W,Bt.z,null,U)}}}let Mt=S.children;for(let zt=0,St=Mt.length;zt<St;zt++)mh(Mt[zt],U,W,k)}function Pd(S,U,W,k){let{opaque:V,transmissive:Mt,transparent:zt}=S;b.setupLightsView(W),ut===!0&&j.setGlobalState(C.clippingPlanes,W),k&&K.viewport(xt.copy(k)),V.length>0&&Ro(V,U,W),Mt.length>0&&Ro(Mt,U,W),zt.length>0&&Ro(zt,U,W),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Ld(S,U,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){let kt=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new kn(1,1,{generateMipmaps:!0,type:kt?fi:Un,minFilter:$s,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Mt=b.state.transmissionRenderTarget[k.id],zt=k.viewport||xt;Mt.setSize(zt.z*C.transmissionResolutionScale,zt.w*C.transmissionResolutionScale);let St=C.getRenderTarget(),It=C.getActiveCubeFace(),$t=C.getActiveMipmapLevel();C.setRenderTarget(Mt),C.getClearColor(J),bt=C.getClearAlpha(),bt<1&&C.setClearColor(16777215,.5),C.clear(),me&&Ot.render(W);let ne=C.toneMapping;C.toneMapping=Ei;let Me=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),ut===!0&&j.setGlobalState(C.clippingPlanes,k),Ro(S,W,k),Ut.updateMultisampleRenderTarget(Mt),Ut.updateRenderTargetMipmap(Mt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ge=0,Ye=U.length;ge<Ye;ge++){let Fe=U[ge],{object:De,geometry:mn,material:Gt,group:wn}=Fe;if(Gt.side===Ue&&De.layers.test(k.layers)){let Re=Gt.side;Gt.side=un,Gt.needsUpdate=!0,Dd(De,W,k,mn,Gt,wn),Gt.side=Re,Gt.needsUpdate=!0,kt=!0}}kt===!0&&(Ut.updateMultisampleRenderTarget(Mt),Ut.updateRenderTargetMipmap(Mt))}C.setRenderTarget(St,It,$t),C.setClearColor(J,bt),Me!==void 0&&(k.viewport=Me),C.toneMapping=ne}function Ro(S,U,W){let k=U.isScene===!0?U.overrideMaterial:null;for(let V=0,Mt=S.length;V<Mt;V++){let zt=S[V],{object:St,geometry:It,group:$t}=zt,ne=zt.material;ne.allowOverride===!0&&k!==null&&(ne=k),St.layers.test(W.layers)&&Dd(St,U,W,It,ne,$t)}}function Dd(S,U,W,k,V,Mt){O!==null&&V.isNodeMaterial&&O.setObject(S,V),S.onBeforeRender(C,U,W,k,V,Mt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(C,U,W,k,S,Mt),V.transparent===!0&&V.side===Ue&&V.forceSinglePass===!1?(V.side=un,V.needsUpdate=!0,C.renderBufferDirect(W,U,k,V,S,Mt),V.side=_s,V.needsUpdate=!0,C.renderBufferDirect(W,U,k,V,S,Mt),V.side=Ue):C.renderBufferDirect(W,U,k,V,S,Mt),S.onAfterRender(C,U,W,k,V,Mt)}function Nd(S){let U=0;for(let W of S)W.texture!==null&&U++;return U}function ia(S,U,W){U.isScene!==!0&&(U=ae);let k=Lt.get(S),V=b.state.lights,Mt=b.state.shadowsArray,zt=V.state.version,St=Y.getParameters(S,V.state,Mt,U,W,b.state.lightProbeGridArray),It=Y.getProgramCacheKey(St),$t=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let ne=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=E.get(S.envMap||k.environment,ne),k.envMapRotation=k.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,$t===void 0&&(S.addEventListener("dispose",de),$t=new Map,k.programs=$t,k.programVariants=new Map);let Me=$t.get(It);if(Me!==void 0){if(k.currentProgram===Me&&k.lightsStateVersion===zt)return Fd(S,St),Me}else St.uniforms=Y.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,W,St),S.onBeforeCompile(St,C),Me=Y.acquireProgram(St,It),$t.set(It,Me),k.uniforms=St.uniforms;let kt=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(kt.clippingPlanes=j.uniform),Fd(S,St),k.needsLights=t0(S),k.lightsStateVersion=zt,k.needsLights&&(kt.ambientLightColor.value=V.state.ambient,kt.sunLights.value=V.state.sun,kt.sunLightShadows.value=V.state.sunShadow,kt.directionalLights.value=V.state.directional,kt.directionalLightShadows.value=V.state.directionalShadow,kt.spotLights.value=V.state.spot,kt.spotLightShadows.value=V.state.spotShadow,kt.rectAreaLights.value=V.state.rectArea,kt.ltc_1.value=V.state.rectAreaLTC1,kt.ltc_2.value=V.state.rectAreaLTC2,kt.pointLights.value=V.state.point,kt.pointLightShadows.value=V.state.pointShadow,kt.hemisphereLights.value=V.state.hemi,kt.sunShadowMatrix.value=V.state.sunShadowMatrix,kt.sunShadowCascade.value=V.state.sunShadowCascade,kt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,kt.spotLightMatrix.value=V.state.spotLightMatrix,kt.spotLightMap.value=V.state.spotLightMap,kt.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=Nd(b.state.lightProbeGridArray),k.currentProgram=Me,k.uniformsList=null,Me}function Km(S,U,W,k,V){let Mt=Lt.get(S),zt=Mt.currentProgram.id+","+k+","+V,St=Mt.programVariants.get(zt);return St===void 0?(St=ia(S,U,W),Mt.programVariants.set(zt,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=k,Mt.toneMapping=V),St}function Ud(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Wr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Fd(S,U){let W=Lt.get(S);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Qm(S,U,W,k,V){U.isScene!==!0&&(U=ae),Ut.resetTextureUnits();let Mt=U.fog,zt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,St=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Se.workingColorSpace,It=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,$t=E.get(k.envMap||zt,It),ne=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Me=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),kt=!!W.morphAttributes.position,ge=!!W.morphAttributes.normal,Ye=!!W.morphAttributes.color,Fe=Ei;k.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Fe=C.toneMapping);let De=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mn=De!==void 0?De.length:0,Gt=Lt.get(k),wn=b.state.lights;if(ut===!0&&(Dt===!0||S!==it)){let Be=S===it&&k.id===q;j.setState(k,S,Be)}let Re=!1,Ns=!1;k.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==wn.state.version||V.isBatchedMesh&&Gt.batching===!1||!V.isBatchedMesh&&Gt.batching===!0||V.isBatchedMesh&&Gt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Gt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Gt.instancing===!1||!V.isInstancedMesh&&Gt.instancing===!0||V.isSkinnedMesh&&Gt.skinning===!1||!V.isSkinnedMesh&&Gt.skinning===!0||V.isInstancedMesh&&Gt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Gt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Gt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Gt.instancingMorph===!1&&V.morphTexture!==null||Gt.envMap!==$t||k.fog===!0&&Gt.fog!==Mt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==j.numPlanes||Gt.numIntersection!==j.numIntersection)||Gt.vertexAlphas!==ne||Gt.vertexTangents!==Me||Gt.morphTargets!==kt||Gt.morphNormals!==ge||Gt.morphColors!==Ye||Gt.morphTargetsCount!==mn||Gt.numLightProbeGrids!==Nd(b.state.lightProbeGridArray)?Re=!0:(Gt.outputColorSpace!==St||Gt.toneMapping!==Fe)&&(Ns=!0):(Re=!0,Gt.__version=k.version);let gn=Gt.currentProgram;(Re===!0||Ns===!0)&&(gn=Ns===!0?Km(k,U,V,St,Fe):ia(k,U,V),O&&k.isNodeMaterial&&O.onUpdateProgram(k,gn,Gt));let Co=!1,os=!1,Us=!1,Ae=gn.getUniforms(),on=Gt.uniforms;if(K.useProgram(gn.program)&&(Co=!0,os=!0,Us=!0),k.id!==q&&(q=k.id,os=!0),Co||it!==S){K.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ae.setValue(R,"projectionMatrix",S.projectionMatrix),Ae.setValue(R,"viewMatrix",S.matrixWorldInverse);let sn=Ae.map.cameraPosition;sn!==void 0&&sn.setValue(R,ie.setFromMatrixPosition(S.matrixWorld)),mt.logarithmicDepthBuffer&&Ae.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Ae.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),it!==S&&(it=S,os=!0,Us=!0)}if(Gt.needsLights&&(wn.state.sunShadowMap.length>0&&Ae.setValue(R,"sunShadowMap",wn.state.sunShadowMap,Ut),wn.state.directionalShadowMap.length>0&&Ae.setValue(R,"directionalShadowMap",wn.state.directionalShadowMap,Ut),wn.state.spotShadowMap.length>0&&Ae.setValue(R,"spotShadowMap",wn.state.spotShadowMap,Ut),wn.state.pointShadowMap.length>0&&Ae.setValue(R,"pointShadowMap",wn.state.pointShadowMap,Ut)),V.isSkinnedMesh){Ae.setOptional(R,V,"bindMatrix"),Ae.setOptional(R,V,"bindMatrixInverse");let Be=V.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ae.setValue(R,"boneTexture",Be.boneTexture,Ut))}V.isBatchedMesh&&(Ae.setOptional(R,V,"batchingTexture"),Ae.setValue(R,"batchingTexture",V._matricesTexture,Ut),Ae.setOptional(R,V,"batchingIdTexture"),Ae.setValue(R,"batchingIdTexture",V._indirectTexture,Ut),Ae.setOptional(R,V,"batchingColorTexture"),V._colorsTexture!==null&&Ae.setValue(R,"batchingColorTexture",V._colorsTexture,Ut));let ri=W.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&L.update(V,W,gn),(os||Gt.receiveShadow!==V.receiveShadow)&&(Gt.receiveShadow=V.receiveShadow,Ae.setValue(R,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(on.envMapIntensity.value=U.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=iM()),os){if(Ae.setValue(R,"toneMappingExposure",C.toneMappingExposure),Gt.needsLights&&jm(on,Us),Mt&&k.fog===!0&&gt.refreshFogUniforms(on,Mt),gt.refreshMaterialUniforms(on,k,Tt,Yt,b.state.transmissionRenderTarget[S.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Be=M,sn=0;for(let _i of b.state.lightProbeGridArray)_i.texture!==null&&(Be.textures[sn]=_i.texture,Be.min[sn]=_i.boundingBox.min,Be.max[sn]=_i.boundingBox.max,Be.resolution[sn]=_i.resolution,Be.intensity[sn]=_i.intensity,sn++);for(let _i in Be)Be[_i].length=sn;on.probesSH.value=Be.textures,on.probesMin.value=Be.min,on.probesMax.value=Be.max,on.probesResolution.value=Be.resolution,on.probesIntensity.value=Be.intensity}Wr.upload(R,Ud(Gt),on,Ut)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Wr.upload(R,Ud(Gt),on,Ut),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Ae.setValue(R,"center",V.center),Ae.setValue(R,"modelViewMatrix",V.modelViewMatrix),Ae.setValue(R,"normalMatrix",V.normalMatrix),Ae.setValue(R,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let Be=k.uniformsGroups;for(let sn=0,_i=Be.length;sn<_i;sn++){let Bd=Be[sn];At.update(Bd,gn),At.bind(Bd,gn)}}return gn}function jm(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function t0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(S,U,W){let k=Lt.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Lt.get(S.texture).__webglTexture=U,Lt.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let W=Lt.get(S);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,W=0){et=S,$=U,G=W;let k=null,V=!1,Mt=!1;if(S){let St=Lt.get(S);if(St.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(R.FRAMEBUFFER,St.__webglFramebuffer),xt.copy(S.viewport),Pt.copy(S.scissor),te=S.scissorTest,K.viewport(xt),K.scissor(Pt),K.setScissorTest(te),q=-1;return}else if(St.__webglFramebuffer===void 0)Ut.setupRenderTarget(S);else if(St.__hasExternalTextures)Ut.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ne=S.depthTexture;if(St.__boundDepthTexture!==ne){if(ne!==null&&Lt.has(ne)&&(S.width!==ne.image.width||S.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(S)}}let It=S.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Mt=!0);let $t=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray($t[U])?k=$t[U][W]:k=$t[U],V=!0):S.samples>0&&Ut.useMultisampledRTT(S)===!1?k=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray($t)?k=$t[W]:k=$t,xt.copy(S.viewport),Pt.copy(S.scissor),te=S.scissorTest}else xt.copy(Xt).multiplyScalar(Tt).round(),Pt.copy(he).multiplyScalar(Tt).round(),te=re;if(W!==0&&(k=F),K.bindFramebuffer(R.FRAMEBUFFER,k)&&K.drawBuffers(S,k),K.viewport(xt),K.scissor(Pt),K.setScissorTest(te),V){let St=Lt.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,St.__webglTexture,W)}else if(Mt){let St=U;for(let It=0;It<S.textures.length;It++){let $t=Lt.get(S.textures[It]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+It,$t.__webglTexture,W,St)}}else if(S!==null&&W!==0){let St=Lt.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,St.__webglTexture,W)}q=-1};function Od(S){let U=Lt.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=mt.textureFormatReadable(S.format),U.__typeReadable=mt.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,W,k,V,Mt,zt,St=0){if(!(S&&S.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&zt!==void 0&&(It=It[zt]),Array.isArray(It)&&(It=It[0]),It){let $t=K.getBoundFramebuffer(R.READ_FRAMEBUFFER);K.bindFramebuffer(R.READ_FRAMEBUFFER,It);try{let ne=S.textures[St],Me=ne.format,kt=ne.type;S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+St);let ge=Od(ne);if(ge.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-k&&W>=0&&W<=S.height-V&&R.readPixels(U,W,k,V,ft.convert(Me),ft.convert(kt),Mt)}finally{K.bindFramebuffer(R.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(S,U,W,k,V,Mt,zt,St=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&zt!==void 0&&(It=It[zt]),Array.isArray(It)&&(It=It[0]),It)if(U>=0&&U<=S.width-k&&W>=0&&W<=S.height-V){let $t=K.getBoundFramebuffer(R.READ_FRAMEBUFFER);K.bindFramebuffer(R.READ_FRAMEBUFFER,It);let ne=S.textures[St],Me=ne.format,kt=ne.type;S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+St);let ge=Od(ne);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ye),R.bufferData(R.PIXEL_PACK_BUFFER,Mt.byteLength,R.STREAM_READ),R.readPixels(U,W,k,V,ft.convert(Me),ft.convert(kt),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(R.READ_FRAMEBUFFER,$t);let Fe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await cp(R,Fe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ye),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Mt),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Ye),R.deleteSync(Fe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,W=0){let k=Math.pow(2,-W),V=Math.floor(S.image.width*k),Mt=Math.floor(S.image.height*k),zt=U!==null?U.x:0,St=U!==null?U.y:0;Ut.setTexture2D(S,0),K.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,zt,St,V,Mt),K.unbindTexture()},this.copyTextureToTexture=function(S,U,W=null,k=null,V=0,Mt=0){let zt,St,It,$t,ne,Me,kt,ge,Ye,Fe=S.isCompressedTexture?S.mipmaps[Mt]:S.image;if(W!==null)zt=W.max.x-W.min.x,St=W.max.y-W.min.y,It=W.isBox3?W.max.z-W.min.z:1,$t=W.min.x,ne=W.min.y,Me=W.isBox3?W.min.z:0;else{let Ae=Math.pow(2,-V);zt=Math.floor(S.width*Ae),St=Math.floor(S.height*Ae),S.isDataArrayTexture?It=Fe.depth:S.isData3DTexture?It=Math.floor(Fe.depth*Ae):It=1,$t=0,ne=0,Me=0}k!==null?(kt=k.x,ge=k.y,Ye=k.z):(kt=0,ge=0,Ye=0);let De=ft.convert(U.format),mn=ft.convert(U.type),Gt;U.isData3DTexture?(Ut.setTexture3D(U,0),Gt=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ut.setTexture2DArray(U,0),Gt=R.TEXTURE_2D_ARRAY):(Ut.setTexture2D(U,0),Gt=R.TEXTURE_2D),K.activeTexture(R.TEXTURE0),K.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),K.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),K.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let wn=K.getParameter(R.UNPACK_ROW_LENGTH),Re=K.getParameter(R.UNPACK_IMAGE_HEIGHT),Ns=K.getParameter(R.UNPACK_SKIP_PIXELS),gn=K.getParameter(R.UNPACK_SKIP_ROWS),Co=K.getParameter(R.UNPACK_SKIP_IMAGES);K.pixelStorei(R.UNPACK_ROW_LENGTH,Fe.width),K.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Fe.height),K.pixelStorei(R.UNPACK_SKIP_PIXELS,$t),K.pixelStorei(R.UNPACK_SKIP_ROWS,ne),K.pixelStorei(R.UNPACK_SKIP_IMAGES,Me);let os=S.isDataArrayTexture||S.isData3DTexture,Us=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let Ae=Lt.get(S),on=Lt.get(U),ri=Lt.get(Ae.__renderTarget),Be=Lt.get(on.__renderTarget);K.bindFramebuffer(R.READ_FRAMEBUFFER,ri.__webglFramebuffer),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let sn=0;sn<It;sn++)os&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,V,Me+sn),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Lt.get(U).__webglTexture,Mt,Ye+sn)),R.blitFramebuffer($t,ne,$t+zt,ne+St,kt,ge,kt+zt,ge+St,R.DEPTH_BUFFER_BIT,R.NEAREST);K.bindFramebuffer(R.READ_FRAMEBUFFER,null),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Lt.has(S)){let Ae=Lt.get(S),on=Lt.get(U);K.bindFramebuffer(R.READ_FRAMEBUFFER,z),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,H);for(let ri=0;ri<It;ri++)os?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ae.__webglTexture,V,Me+ri):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ae.__webglTexture,V),Us?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,on.__webglTexture,Mt,Ye+ri):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,on.__webglTexture,Mt),V!==0?R.blitFramebuffer($t,ne,$t+zt,ne+St,kt,ge,kt+zt,ge+St,R.COLOR_BUFFER_BIT,R.NEAREST):Us?R.copyTexSubImage3D(Gt,Mt,kt,ge,Ye+ri,$t,ne,zt,St):R.copyTexSubImage2D(Gt,Mt,kt,ge,$t,ne,zt,St);K.bindFramebuffer(R.READ_FRAMEBUFFER,null),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Us?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Gt,Mt,kt,ge,Ye,zt,St,It,De,mn,Fe.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(Gt,Mt,kt,ge,Ye,Fe.width,Fe.height,It,De,Fe.data):R.texSubImage3D(Gt,Mt,kt,ge,Ye,zt,St,It,De,mn,Fe):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Mt,kt,ge,zt,St,De,mn,Fe.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Mt,kt,ge,Fe.width,Fe.height,De,Fe.data):R.texSubImage2D(R.TEXTURE_2D,Mt,kt,ge,zt,St,De,mn,Fe);K.pixelStorei(R.UNPACK_ROW_LENGTH,wn),K.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Re),K.pixelStorei(R.UNPACK_SKIP_PIXELS,Ns),K.pixelStorei(R.UNPACK_SKIP_ROWS,gn),K.pixelStorei(R.UNPACK_SKIP_IMAGES,Co),Mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&R.generateMipmap(Gt),K.unbindTexture()},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&Ut.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ut.setTextureCube(S,0):S.isData3DTexture?Ut.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ut.setTexture2DArray(S,0):Ut.setTexture2D(S,0),K.unbindTexture()},this.resetState=function(){$=0,G=0,et=null,K.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};function Yr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ee;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let p=i[h],u=0,d=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in p.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(p.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in p.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(p.morphAttributes[f]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,p=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let f=0;f<d.count;++f)p.push(d.getX(f)+h);h+=i[u].attributes.position.count}l.setIndex(p)}for(let h in r){let p=tm(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<p;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let f=tm(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function tm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new vn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let p=l/e;for(let u=0,d=h.count;u<d;u++)for(let f=0;f<e;f++){let x=h.getComponent(u,f);o.setComponent(u+p,f,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var sM=new Float64Array(1),Ub=new Int32Array(sM.buffer);var le=104,Sn=-1.05,Ku=7,Pi=()=>(Ku=Ku*16807%2147483647,Ku/2147483647),ht=(i,t)=>i+Pi()*(t-i),qc=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Qs=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(qc(e,n)*(1-a)+qc(e+1,n)*a)*(1-o)+(qc(e,n+1)*(1-a)+qc(e+1,n+1)*a)*o},qn=i=>18*Math.sin(i*.035)+6*Math.sin(i*.09),Zc=[[-50,12],[48,34],[-32,66],[42,-62],[-60,-56],[-82,-14],[76,-18],[78,64],[-78,50],[46,-16],[46,86],[-48,94]].map(i=>[...i,8]),td=[[80,-78,13],[-84,86,13]],ed=[-78,-38,24,70],Ss=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),ju=[...Zc,...td];function ke(i,t){let e=(Qs(i*.03+9,t*.03)-.45)*7+(Qs(i*.11,t*.11+4)-.5)*1.3;for(let r of ju){let a=Ss(r[2]+5,r[2]-2,Math.hypot(i-r[0],t-r[1]));a&&(e=e*(1-a)+.9*a)}let n=Math.max(Math.abs(i),Math.abs(t));e+=Ss(le-6,le+60,n)*26*(.5+Qs(i*.02,t*.02));let s=Math.abs(i-qn(t));return e=Math.max(e,-.25),e*Ss(2.5,11,s)-(1-Ss(1.8,6.5,s))*1.75}var Ge=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Pa(n);return s.colorSpace=En,s.anisotropy=8,s};var Oe={value:0},rM=(i,t)=>(i.onBeforeCompile=e=>{e.uniforms.uT=Oe,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*.35+instanceMatrix[3].z*.27;transformed.x+=sin(uT*1.1+ph+position.y*.4)*${t}*position.y;transformed.z+=cos(uT*.9+ph)*${t}*.6*position.y;`)},i),$c=(i,t,e,n,s,r,a)=>{i.save(),i.translate(t,e),i.rotate(n),i.fillStyle=a,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(s*.4,-r,s,0),i.quadraticCurveTo(s*.4,r,0,0),i.fill(),i.strokeStyle="rgba(190,220,170,.22)",i.lineWidth=1.5,i.beginPath(),i.moveTo(0,0),i.lineTo(s*.9,0),i.stroke(),i.restore()},Jc=(i,t)=>`hsl(${ht(88,140)},${ht(28,46)}%,${ht(i,t)}%)`,aM=()=>Ge(512,512,(i,t,e)=>{i.scale(2,2);for(let n=0;n<170;n++){let s=ht(0,6.3),r=Math.sqrt(Pi())*92;$c(i,128+Math.cos(s)*r,128+Math.sin(s)*r,s+ht(-.9,.9),ht(22,40),ht(6,11),Jc(14+n*.09,24+n*.12))}}),oM=()=>Ge(256,512,i=>{i.scale(2,2),i.strokeStyle="#3c5a32",i.lineWidth=4,i.beginPath(),i.moveTo(64,256),i.lineTo(64,8),i.stroke();for(let t=246;t>10;t-=8){let e=8+52*Math.sin(Math.min(1,(256-t)/250*1.02+.06)*Math.PI*.92);for(let n of[1,-1])$c(i,64,t,n>0?-.45:Math.PI+.45,e,5.5,Jc(20,34))}}),lM=()=>Ge(256,512,i=>{i.scale(2,2);let t=i.createLinearGradient(0,0,128,0);t.addColorStop(0,"#28482f"),t.addColorStop(.5,"#4e7a48"),t.addColorStop(1,"#25432c"),i.fillStyle=t,i.beginPath(),i.moveTo(64,256),i.bezierCurveTo(-26,190,8,40,64,2),i.bezierCurveTo(120,40,154,190,64,256),i.fill(),i.strokeStyle="rgba(190,214,150,.5)",i.lineWidth=4,i.beginPath(),i.moveTo(64,256),i.lineTo(64,10),i.stroke(),i.lineWidth=1.4;for(let e=236;e>30;e-=15)for(let n of[1,-1])i.beginPath(),i.moveTo(64,e),i.quadraticCurveTo(64+n*30,e-10,64+n*56,e-34),i.stroke();i.globalCompositeOperation="destination-out";for(let e=0;e<7;e++){let n=e%2?1:-1,s=ht(60,210);i.beginPath(),i.moveTo(64+n*70,s-10),i.lineTo(64+n*ht(16,30),s+10),i.lineTo(64+n*70,s+4),i.fill()}}),cM=()=>Ge(256,256,i=>{i.scale(2,2);for(let t=0;t<34;t++){let e=ht(8,120),n=e+ht(-22,22),s=ht(40,122);i.strokeStyle=Jc(18,34),i.lineWidth=ht(2,4.5),i.beginPath(),i.moveTo(e,128),i.quadraticCurveTo(e,128-s*.6,n,128-s),i.stroke()}}),hM=()=>Ge(128,512,i=>{i.scale(2,2),i.strokeStyle="#33432b",i.lineWidth=4,i.beginPath(),i.moveTo(32,0),i.bezierCurveTo(20,90,46,160,30,250),i.stroke();for(let t=8;t<246;t+=11)$c(i,32+Math.sin(t*.03)*6,t,ht(.2,2.9),ht(12,20),5,Jc(16,28))}),uM=()=>{let i=Ge(256,512,(t,e,n)=>{t.scale(2,2),e/=2,n/=2,t.fillStyle="#4a4034",t.fillRect(0,0,e,n);for(let s=0;s<260;s++){t.strokeStyle=`rgba(${Pi()<.5?"20,16,12":"120,108,84"},${ht(.1,.4)})`,t.lineWidth=ht(1,4);let r=ht(0,e),a=ht(0,n);t.beginPath(),t.moveTo(r,a),t.bezierCurveTo(r+ht(-5,5),a+20,r+ht(-5,5),a+40,r+ht(-4,4),a+ht(40,90)),t.stroke()}for(let s=0;s<26;s++)t.fillStyle=`rgba(70,104,58,${ht(.12,.4)})`,t.beginPath(),t.ellipse(ht(0,e),ht(0,n),ht(5,18),ht(8,30),0,0,7),t.fill()});return i.wrapS=i.wrapT=Xi,i},dM=()=>{let i=Ge(512,512,(t,e,n)=>{t.scale(2,2),e/=2,n/=2,t.fillStyle="#8d8f7c",t.fillRect(0,0,e,n);for(let s=0;s<1500;s++){let r=ht(60,200);t.fillStyle=`rgba(${r},${r},${r*.82},${ht(.08,.3)})`,t.beginPath(),t.ellipse(ht(0,e),ht(0,n),ht(1,8),ht(1,5),ht(0,3),0,7),t.fill()}for(let s=0;s<130;s++)$c(t,ht(0,e),ht(0,n),ht(0,6.3),ht(8,18),ht(2,5),`hsla(${ht(28,90)},30%,${ht(25,58)}%,.75)`)});return i.wrapS=i.wrapT=Xi,i},Zr=(i,t,e={})=>{let n=new hn(i,t,1,e.seg||1);if(e.root&&n.translate(0,t/2,0),e.bend){let s=n.attributes.position;for(let r=0;r<s.count;r++){let a=s.getY(r)/t;s.setZ(r,e.bend*a*a*t),s.setY(r,s.getY(r)*(1-.35*e.bend*a))}}return n},Qu=(i,t)=>{let e=i.attributes.position,n=i.attributes.normal,s=new D;for(let r=0;r<e.count;r++)s.set(e.getX(r),e.getY(r),e.getZ(r)).sub(t).normalize(),s.y+=.45,s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return i},fM=[],Yc=new Map,pM=(i,t)=>Math.floor(i/6)+","+Math.floor(t/6),em=(i,t,e)=>{let n={x:i,z:t,r:e};fM.push(n);let s=pM(i,t);Yc.has(s)?Yc.get(s).push(n):Yc.set(s,[n])};function js(i,t){let e=[],n=Math.floor(i/6),s=Math.floor(t/6);for(let r=-1;r<2;r++)for(let a=-1;a<2;a++){let o=Yc.get(n+r+","+(s+a));o&&e.push(...o)}return e}function nm(i,t){let e=uM(),n=new be,s=new Kn,r=new Qn,a=new D,o=new D,l=new Zt,c=(R,st,lt,mt)=>{let K=new Vs(R,st,lt.length);return lt.forEach((Vt,Lt)=>{r.set(Vt.tx||0,Vt.a,Vt.tz||0),n.compose(a.set(Vt.x,Vt.y,Vt.z),s.setFromEuler(r),o.set(Vt.s,Vt.s*(Vt.h||1),Vt.s)),K.setMatrixAt(Lt,n),mt&&K.setColorAt(Lt,l.setHSL(.27+ht(-.05,.06),.25,ht(.55,.95)))}),K.frustumCulled=!1,i.add(K),K},h=new Zt("#33452a"),p=new Zt("#574c36"),u=new Zt("#65624a"),d=new Zt("#283d24"),f=dM();f.repeat.set(1,1);let x=new Nn({map:f,vertexColors:!0}),m=(R,st,lt)=>{let mt=new hn(R,R,st,st).rotateX(-Math.PI/2),K=mt.attributes.position,Vt=mt.attributes.uv,Lt=new Float32Array(K.count*3);for(let Ut=0;Ut<K.count;Ut++){let E=K.getX(Ut),y=K.getZ(Ut),B=Math.abs(E-qn(y));K.setY(Ut,ke(E,y)-(lt&&Math.max(Math.abs(E),Math.abs(y))<le+8?2.5:0)),Vt.setXY(Ut,E/4.6,y/4.6),l.copy(h).lerp(d,Qs(E*.08,y*.08)).lerp(p,Ss(.55,.8,Qs(E*.05+20,y*.05))*.8).lerp(u,1-Ss(3,7.5,B));for(let Y of ju)l.lerp(p,Ss(Y[2],Y[2]-5,Math.hypot(E-Y[0],y-Y[1]))*.7);let rt=.82+.36*Qs(E*.35,y*.35);for(let Y of js(E,y))rt*=1-.55*Ss(Y.r+2.6,Y.r,Math.hypot(E-Y.x,y-Y.z));Lt.set([l.r*rt,l.g*rt,l.b*rt],Ut*3)}mt.setAttribute("color",new vn(Lt,3)),mt.computeVertexNormals(),i.add(new X(mt,x))},g=new X(new Wa(240,2600,48).rotateX(-Math.PI/2),new Nn({color:"#121d15"}));g.position.y=10,i.add(g);let v=[],w=[],M=[];for(let R=0;R<=120;R++){let st=-240+R*4,lt=qn(st);if(v.push(lt-6,Sn,st,lt+6,Sn,st),M.push(0,st,1,st),R<120){let mt=R*2;w.push(mt,mt+2,mt+1,mt+1,mt+2,mt+3)}}let A=new Ee;A.setAttribute("position",new qt(v,3)),A.setAttribute("uv",new qt(M,2)),A.setIndex(w);let b=new X(A,new yn({transparent:!0,side:Ue,uniforms:{uT:Oe,uF:{value:.02},uC:{value:new Zt("#0a1720")},uL:{value:new D(0,40,0)}},vertexShader:"varying vec3 w;varying vec2 u;void main(){u=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT,uF;uniform vec3 uC;varying vec3 w;varying vec2 u;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 v=normalize(cameraPosition-w);float d=length(cameraPosition-w);vec2 q=w.xz*vec2(1.4,.8)+vec2(0,-uT*1.3);float e=.12,a=n(q)+.5*n(q*2.7+uT*.5);vec3 N=normalize(vec3(a-n(q+vec2(e,0))-.5*n((q+vec2(e,0))*2.7+uT*.5),.42,a-n(q+vec2(0,e))-.5*n((q+vec2(0,e))*2.7+uT*.5)));
vec3 r=reflect(-v,N);vec3 m=normalize(vec3(-.2,.36,-.91));float s=pow(max(dot(r,m),0.),70.)*1.15+pow(max(dot(r,m),0.),9.)*.16;float fr=pow(1.-max(dot(v,N),0.),3.);vec3 c=mix(vec3(.012,.035,.045),vec3(.07,.15,.2),fr)+vec3(.75,.88,1.)*s;float foam=smoothstep(.74,.95,n(q*vec2(2.,.7)))*smoothstep(.18,.0,min(u.x,1.-u.x)-.12);c+=foam*.09;float f=1.-exp(-uF*uF*d*d);gl_FragColor=vec4(mix(c,uC,f),.9);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));i.add(b);let _=new X(new Hn(1500,32,20),new yn({side:un,depthWrite:!1,fog:!1,uniforms:{uH:{value:new Zt("#0a1720")}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 uH;float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
void main(){vec3 v=normalize(d),m=normalize(vec3(-.2,.36,-.91));float e=max(v.y,0.);vec3 c=mix(uH*1.05,vec3(.008,.017,.04),smoothstep(0.,.55,e));float a=dot(v,m);c+=vec3(.3,.42,.55)*pow(max(a,0.),14.)*.32+vec3(.7,.8,.9)*pow(max(a,0.),220.)*.4;
float k=smoothstep(.9982,.99845,a);vec3 o=(v-m)*30.;float cr=.86+.14*sin(o.x*4.+1.)*sin(o.y*5.)-.16*smoothstep(.6,.1,length(o.xy-vec2(.5,.3)))-.12*smoothstep(.5,.1,length(o.xy+vec2(.6,.2)));c=mix(c,vec3(1.35,1.3,1.12)*cr,k);
vec3 g=floor(v*190.);float s=step(.9965,h(g))*smoothstep(.02,.3,e)*(1.-k);c+=s*vec3(.6,.7,.85)*h(g+3.)*smoothstep(.45,.1,length(fract(v*190.)-.5));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));_.renderOrder=-5,_.frustumCulled=!1,i.add(_);let T=(R,st,lt={})=>rM(new Nn({map:R,alphaTest:.4,alphaToCoverage:!0,side:Ue,...lt}),st),P=aM(),C=[],N=new Ke(.32,.62,11,9,6);{let R=N.attributes.position;for(let st=0;st<R.count;st++){let lt=R.getY(st)/11+.5,mt=Math.atan2(R.getZ(st),R.getX(st)),K=1+Math.pow(1-lt,7)*(1.4+Math.sin(mt*4)*1.1);R.setXYZ(st,R.getX(st)*K+Math.sin(lt*3)*.4,R.getY(st)+5.2,R.getZ(st)*K)}N.computeVertexNormals()}C.push(N);for(let R=0;R<4;R++){let st=new Ke(.07,.17,4.4,5);st.translate(0,2.2,0),st.rotateZ(.95),st.rotateY(R*1.6+.4),st.translate(.3,8+R*.6,0),C.push(st)}let O=Yr(C.map(R=>R.toNonIndexed()));e.repeat.set(2,3);let F=(R,st,lt,mt,K,Vt)=>{let Lt=[],Ut=new D(0,(lt+mt)/2-1.5,0);for(let E=0;E<R;E++){let y=ht(K,Vt),B=Zr(y,y);B.rotateX(ht(-1.3,.4)),B.rotateY(ht(0,6.3));let rt=ht(0,6.3),Y=Math.sqrt(Pi())*st;B.translate(Math.cos(rt)*Y,ht(lt,mt),Math.sin(rt)*Y),Lt.push(Qu(B,Ut))}return Yr(Lt)},z=F(t?20:28,3.9,8.8,13,3.6,5.6),H=F(8,.7,.3,1.2,1.3,2),$=(R,st,lt)=>Math.abs(R-qn(st))>lt&&!ju.some(mt=>Math.hypot(R-mt[0],st-mt[1])<mt[2]+1),G=[];for(let R=0,st=0;R<4e3&&st<(t?210:270);R++){let lt=ht(-le-4,le+4),mt=ht(-le-4,le+4);if(!$(lt,mt,5.2)||G.some(Vt=>Math.hypot(Vt.x-lt,Vt.z-mt)<5))continue;let K=ht(.8,1.5);G.push({x:lt,z:mt,y:ke(lt,mt)-.25,a:ht(0,6.3),s:K,h:ht(.9,1.25)}),em(lt,mt,.72*K),st++}for(let R=0;R<(t?230:380);R++){let st=ht(0,6.3),lt=ht(le+8,235),mt=Math.cos(st)*lt*1.1,K=Math.sin(st)*lt*1.1;Math.max(Math.abs(mt),Math.abs(K))<le+4||Math.abs(mt-qn(K))<6||G.push({x:mt,z:K,y:ke(mt,K)-.4,a:ht(0,6.3),s:ht(1.2,2.1),h:ht(.9,1.2)})}c(O,new Nn({map:e}),G),G.forEach((R,st)=>R.i=st);let et=c(z,T(P,.006),G,1),q=(R,st,lt)=>{let mt=[];for(let K=0;K<R*3&&mt.length<R;K++){let Vt=ht(-le-10,le+10),Lt=ht(-le-10,le+10);$(Vt,Lt,st)&&mt.push({x:Vt,z:Lt,y:ke(Vt,Lt)-.06,a:ht(0,6.3),...lt()})}return mt},it=(R,st,lt,mt,K)=>Yr([...Array(R)].map((Vt,Lt)=>{let Ut=Zr(st,lt,{root:1,seg:4,bend:mt});return Ut.rotateX(K+ht(-.12,.12)),Ut.rotateY(Lt/R*6.283+ht(-.2,.2)),Qu(Ut,new D(0,-.6,0))}));c(it(8,.62,1.7,.75,.35),T(oM(),.03),q(t?520:850,3.6,()=>({s:ht(.6,1.35)})),1),c(it(6,.72,2.3,.6,.22),T(lM(),.025),q(t?150:240,4.2,()=>({s:ht(.7,1.4)})),1),c(H,T(P,.03),q(t?170:280,4.5,()=>({s:ht(.7,1.5)})),1);let xt=Yr([0,1,2].map(R=>{let st=Zr(1.1,.72,{root:1});return st.rotateY(R*1.05),Qu(st,new D(0,-1,0))}));c(xt,T(cM(),.06),q(t?1300:2500,3,()=>({s:ht(.6,1.25)})),1);let Pt=[];G.slice(0,200).forEach(R=>{Pi()<.55&&Pt.push({x:R.x+ht(-2.6,2.6),z:R.z+ht(-2.6,2.6),y:R.y+ht(5,7.5),a:ht(0,6.3),s:ht(.8,1.2)})}),c(Yr([Zr(.7,5.5),Zr(.7,5.5).rotateY(1.57)]),T(hM(),.012),Pt,1);let te=new Xs(1,2);{let R=te.attributes.position,st=new D;for(let lt=0;lt<R.count;lt++){st.fromBufferAttribute(R,lt);let mt=.75+.45*Qs(st.x*1.7+5,st.y*1.7+st.z*2);R.setXYZ(lt,st.x*mt,st.y*mt*.7,st.z*mt)}te.computeVertexNormals()}let J=[];for(let R=0;R<150;R++){let st=ht(-le,le),lt=qn(st)+(Pi()<.5?-1:1)*ht(2.6,6.5);if(ed.some(K=>Math.abs(st-K)<4.5))continue;let mt=ht(.25,1);J.push({x:lt,z:st,y:ke(lt,st)+.05,a:ht(0,6.3),s:mt}),mt>.65&&em(lt,st,mt*.85)}c(te,new Nn({color:"#5a625c"}),J),m((le+12)*2,t?130:160,0),m(560,t?70:100,1);let bt=[];for(let R=0;R<(t?16:26);R++){let st=ht(-le+8,le-8),lt=ht(-le+8,le-8);bt.push({x:st,z:lt,y:ke(st,lt)-.5,a:ht(-.2,.2),s:ht(.8,1.4),tx:-.42})}let Ft=Zr(3.2,17,{root:1});c(Ft,new Ze({map:Ge(64,256,R=>{let st=R.createLinearGradient(0,0,64,0);st.addColorStop(0,"rgba(170,205,240,0)"),st.addColorStop(.35,"rgba(170,205,240,.5)"),st.addColorStop(.55,"rgba(190,215,240,.32)"),st.addColorStop(1,"rgba(170,205,240,0)"),R.fillStyle=st,R.fillRect(0,0,64,256),R.globalCompositeOperation="destination-in";let lt=R.createLinearGradient(0,0,0,256);lt.addColorStop(0,"rgba(0,0,0,0)"),lt.addColorStop(.4,"#000"),lt.addColorStop(1,"rgba(0,0,0,.12)"),R.fillStyle=lt,R.fillRect(0,0,64,256)}),transparent:!0,opacity:.34,blending:In,depthWrite:!1,side:Ue,fog:!1}),bt);let Yt=[],Tt=[];for(let R=0;R<(t?170:300);R++){let st=ht(-le,le),lt=ht(-le,le);Yt.push(st,ke(st,lt)+ht(.4,3),lt),Tt.push(Pi()*100)}let Wt=new Ee;Wt.setAttribute("position",new qt(Yt,3)),Wt.setAttribute("s",new qt(Tt,1));let Le=new Ur(Wt,new yn({transparent:!0,depthWrite:!1,blending:In,uniforms:{uT:Oe,uP:{value:600}},vertexShader:"attribute float s;uniform float uT,uP;varying float a;void main(){vec3 p=position+vec3(sin(uT*.5+s)*1.4,sin(uT*.8+s*2.)*.5,cos(uT*.4+s*1.7)*1.4);vec4 m=modelViewMatrix*vec4(p,1.);a=pow(.5+.5*sin(uT*1.6+s*3.),3.)*smoothstep(60.,10.,-m.z);gl_PointSize=uP*.16/max(-m.z,1.);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.85,1.,.4)*(exp(-d*d*9.)+.25*exp(-d*d*2.5)),a*smoothstep(1.,.6,d));}"}));Le.frustumCulled=!1,i.add(Le);let Xt=t?70:120,he=Ge(256,256,R=>{for(let st=0;st<4;st++){let lt=st%2*128,mt=(st>>1)*128;R.save(),R.beginPath(),R.rect(lt,mt,128,128),R.clip();for(let K=0;K<64;K++){let Vt=Pi(),Lt=lt+64+ht(-34,34)*(1-Vt*.82),Ut=mt+116-Vt*96,E=(1-Vt*.72)*ht(9,21),y=R.createRadialGradient(Lt,Ut,0,Lt,Ut,E),B=Vt<.35?46:Vt<.7?30:14;y.addColorStop(0,`hsla(${B},100%,${66-Vt*22}%,.5)`),y.addColorStop(1,`hsla(${B-8},100%,40%,0)`),R.fillStyle=y,R.fillRect(Lt-E,Ut-E,E*2,E*2)}R.restore()}}),re=new Ka;re.setAttribute("position",new qt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),re.setAttribute("uv",new qt([0,0,1,0,1,1,0,1],2)),re.setIndex([0,1,2,0,2,3]);let nt=new qi(new Float32Array(Xt*3*4),4),pt=new qi(new Float32Array(Xt*3*2),2);re.setAttribute("o",nt),re.setAttribute("w",pt),re.instanceCount=0;let ut=new X(re,new yn({transparent:!0,depthWrite:!1,blending:In,uniforms:{uT:Oe,m:{value:he}},vertexShader:"attribute vec4 o;attribute vec2 w;uniform float uT;varying vec2 u;varying float a;varying vec2 c;void main(){float k=clamp((uT-o.w)/3.,0.,1.);vec3 t=cameraPosition-o.xyz;vec2 d=normalize(t.xz);vec3 r=vec3(d.y,0.,-d.x);float s=(.86+.14*sin(uT*9.+w.y*7.))*k;vec3 p=o.xyz+r*position.x*w.x*k+vec3(0.,position.y*w.x*1.7*s,0.);p+=r*sin(uT*5.+w.y*9.+position.y*2.)*position.y*w.x*.12;u=uv;float f=floor(mod(uT*10.+w.y*13.,4.));c=vec2(mod(f,2.),floor(f/2.));a=k*smoothstep(1.2,5.,length(t));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform sampler2D m;varying vec2 u,c;varying float a;void main(){vec4 q=texture2D(m,(u+c)*.5);gl_FragColor=vec4(q.rgb*1.7,q.a*a);
#include <colorspace_fragment>
}`}));ut.frustumCulled=!1,i.add(ut);let Dt=new Ee,_t=[],ie=[];for(let R=0;R<(t?130:240);R++)_t.push(ht(-26,26),ht(0,20),ht(-26,26)),ie.push(Pi()*100);Dt.setAttribute("position",new qt(_t,3)),Dt.setAttribute("s",new qt(ie,1));let Bt=new Ur(Dt,new yn({transparent:!0,depthWrite:!1,blending:In,uniforms:{uT:Oe,uP:{value:600},uK:{value:0}},vertexShader:"attribute float s;uniform float uT,uP,uK;varying float a;void main(){vec3 q=position;q.y=mod(q.y+uT*(1.2+mod(s,2.)),20.);q.x+=sin(uT*.8+s)*1.6;q.xz=mod(q.xz-cameraPosition.xz+26.,52.)-26.+cameraPosition.xz;q.y+=cameraPosition.y-7.;vec4 m=viewMatrix*vec4(q,1.);a=uK*(.5+.5*sin(uT*6.+s*5.));gl_PointSize=uP*.055/max(-m.z,1.);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,.5,.13,a*smoothstep(1.,.2,d));}"}));Bt.frustumCulled=!1,Bt.visible=!1,i.add(Bt);let ae=G.filter(R=>Math.max(Math.abs(R.x),Math.abs(R.z))<le+5),me=new Float32Array(et.instanceColor.array),Jt={n:0,list:[],lit:new Set,mesh:ut,ember:Bt,cap:Xt,light(R){if(Jt.n>=Xt||Jt.lit.has(R))return 0;let st=ae[R],lt=st.s;return Jt.lit.add(R),Jt.list.push(R),[[0,.6,0,3.4],[ht(-1,1),4.6*lt,ht(-1,1),4.6],[ht(-1.5,1.5),9.3*lt*st.h,ht(-1.5,1.5),7.4]].forEach(([mt,K,Vt,Lt],Ut)=>{let E=Jt.n*3+Ut;nt.setXYZW(E,st.x+mt,st.y+K-.4,st.z+Vt,Oe.value+Ut*.9),pt.setXY(E,Lt*lt,Pi()*10)}),nt.needsUpdate=pt.needsUpdate=!0,Jt.n++,re.instanceCount=Jt.n*3,et.setColorAt(st.i,l.setRGB(1.1,.34,.1)),et.instanceColor.needsUpdate=!0,1},near(R,st,lt){let mt=0;return ae.forEach((K,Vt)=>{Math.hypot(K.x-R,K.z-st)<lt&&(mt+=Jt.light(Vt))}),mt},spread(){if(!Jt.n||Jt.n>=Xt)return;let R=ae[Jt.list[Math.random()*Jt.list.length|0]],st=-1,lt=13;ae.forEach((mt,K)=>{if(!Jt.lit.has(K)){let Vt=Math.hypot(mt.x-R.x,mt.z-R.z)*(.7+Math.random()*.6);Vt<lt&&(lt=Vt,st=K)}}),st>=0&&Jt.light(st)},reset(){Jt.n=0,Jt.list=[],Jt.lit.clear(),re.instanceCount=0,et.instanceColor.array.set(me),et.instanceColor.needsUpdate=!0,Bt.visible=!1}};return{water:b,sky:_,fly:Le,fire:Jt}}var $r=14,Nt=(i,t={})=>new en({color:i,roughness:.7,...t}),xe=(i,t,e,n=0,s=0,r=0,a=18)=>new Hn(1,a,Math.round(a*.75)).scale(i,t,e).translate(n,s,r);function nd(i,t,e=14){let n=new Nn({color:i});return n.onBeforeCompile=s=>{s.uniforms.uL={value:t},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uL;varying vec3 vO;varying float vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=float(gl_InstanceID)/${e}.;vO=position;transformed+=normal*vS*uL;transformed.y-=vS*vS*uL*.55;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;varying float vS;float hh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}`).replace("#include <color_fragment>",`#include <color_fragment>
float fr=hh(floor(vO*115.));if(vS>0.&&fr<vS*1.02)discard;diffuseColor.rgb*=mix(.32,1.25,vS)*(.78+.44*hh(floor(vO*13.)+3.))*(.9+.2*fr);`)},n}var mM=new be,tr=(i,t)=>{let e=new Vs(i,t,$r);for(let n=0;n<$r;n++)e.setMatrixAt(n,mM);return e};function Kc(i="#6b4226",t={}){let e=new oe,n=new oe;e.add(n),n.position.y=.78,$r=t.shells||6;let s=nd(i,.075,$r),r=nd(t.muz||"#c49a68",.04,$r),a=Nt("#17100c",{roughness:.45}),o=new oe;if(n.add(o),t.suit){let m=Nt("#0b0b0d",{roughness:.55});o.add(new X(xe(.51,.67,.46,0,.5,0,20),m));let g=new X(xe(.2,.42,.2,0,.72,.29,14),Nt("#f1ede4"));if(o.add(g),!t.man){let v=new X(new ye(.1,.56,.03).translate(0,.66,.55),m);v.rotation.x=-.06,o.add(v)}}else o.add(tr(xe(.5,.66,.45,0,.5,0,22),s)),o.add(tr(xe(.33,.44,.2,0,.42,.29),r));let l=new oe;l.position.set(0,1.2,.06),o.add(l),l.add(tr(xe(.4,.36,.37,0,.16,0,22),s)),l.add(tr(xe(.18,.135,.2,0,.05,.32),r));for(let m of[1,-1]){l.add(tr(xe(.125,.125,.07,m*.29,.45,-.02,14),s));let g=new X(xe(.07,.07,.03,m*.29,.45,.07,10),Nt("#8a5a3c"));l.add(g)}if(t.man){l.clear();let m=Nt("#f3d3bd",{roughness:.75}),g=Nt("#1c1a1c",{roughness:.85}),v=Nt("#efe9dc",{roughness:.95});l.add(new X(xe(.37,.39,.35,0,.18,0,24),m));for(let A=0;A<34;A++){let b=A*2.4,_=A/34,T=.62-_*.42,P=Math.sqrt(Math.max(0,1-Math.pow((T-.2)/.44,2)))*.36,C=Math.sin(b)*P,N=Math.cos(b)*P;if(N>.2&&T<.4)continue;let O=new X(xe(.13,.1,.13,0,0,0,8),g);O.position.set(C,T,N*.98-.03),O.rotation.set(b,b*2,A),l.add(O)}for(let[A,b,_]of[[-.2,.43,.5],[-.06,.46,.2],[.09,.45,-.25],[.22,.41,-.6]]){let T=new X(xe(.095,.12,.05,0,0,0,10),g);T.position.set(A,b,.31),T.rotation.z=_,l.add(T)}for(let A of[1,-1]){l.add(new X(xe(.05,.07,.04,A*.365,.16,0,10),m)),l.add(new X(xe(.04,.055,.02,A*.135,.17,.342),Nt("#2a1a14",{roughness:.1}))),l.add(new X(xe(.013,.013,.01,A*.135+.014,.19,.36),new Ze({color:"#fff"}))),l.add(new X(new Wn(.105,.011,8,24).translate(A*.135,.165,.365),Nt("#111")));let b=new X(new ye(.13,.022,.02),g);b.position.set(A*.135,.305,.345),b.rotation.z=A*.28,l.add(b)}l.add(new X(new ye(.06,.012,.012).translate(0,.17,.37),Nt("#111")));let w=new X(xe(.075,.045,.02,0,-.02,.345),Nt("#7c1f1c"));l.add(w);let M=new X(ln(.21,.25,.2,18),v);M.position.set(0,1.16,.03),o.add(M)}let c=new X(xe(.075,.055,.05,0,.12,.52),Nt("#0c0808",{roughness:.2}));t.man||l.add(c);let h=new X(new Wn(.06,.009,6,14,Math.PI).rotateZ(Math.PI).translate(0,.045,.535),a);t.man||l.add(h);let p=new X(xe(.06,.05,.03,0,-.01,.515),Nt("#5b1717"));p.scale.setScalar(.01),l.add(p);for(let m of[1,-1]){if(t.man)break;let g=new X(xe(.062,.068,.035,m*.15,.23,.35),Nt("#f4efe4",{roughness:.2}));l.add(g);let v=new X(xe(.034,.038,.02,m*.14,.225,.383),Nt("#0b0705",{roughness:.1}));l.add(v),l.add(new X(xe(.011,.011,.008,m*.14+.012,.243,.402),new Ze({color:"#fff"})))}if(!t.noGlass){let m=Nt("#050505",{roughness:.25});for(let g of[1,-1]){let v=new X(new Wn(.115,.02,8,4,6.284).rotateZ(Math.PI/4).scale(1.12,.98,1).translate(g*.15,.225,.425),m);l.add(v);let w=new X(new ye(.018,.03,.42).translate(g*.3,.245,.22),m);w.rotation.y=g*.1,l.add(w)}l.add(new X(new ye(.09,.022,.022).translate(0,.24,.435),m))}if(t.shades){let m=Nt("#040404",{roughness:.12});for(let g of[1,-1])l.add(new X(new Zi(.07,.09,4,12).rotateZ(1.571).scale(1,1,.3).translate(g*.14,.225,.43),m));l.add(new X(new ye(.1,.03,.03).translate(0,.27,.425),m));for(let g of[1,-1])l.add(new X(new ye(.018,.03,.42).translate(g*.27,.26,.22),m))}if(t.hat){let m=new X(new $i(.2,.42,18).translate(0,.78,0),Nt(t.hat));m.rotation.z=.12,l.add(m)}let u=(m,g,v,w,M)=>{let A=new oe;return A.position.set(m,g,v),A.add(t.suit?new X(w,t.sm||(t.sm=Nt("#0d0d10",{roughness:.6}))):tr(w,s)),A.add(t.man?new X(M,g>.5?Nt("#f3d3bd"):Nt("#15130f")):tr(M,t.paw||(t.paw=nd(new Zt(i).multiplyScalar(.55),.04,$r)))),A},d=m=>{let g=u(m*.44,.86,.04,xe(.165,.4,.175,0,-.3,0),xe(.145,.15,.15,0,-.66,.02,14)),v=new oe;return v.position.set(0,-.7,.12),g.add(v),g.hand=v,o.add(g),g},f=m=>{let g=u(m*.25,.06,0,xe(.22,.4,.235,0,-.3,0),xe(.2,.13,.29,0,-.68,.1,14));return n.add(g),g},x={B:e,hip:n,torso:o,head:l,aL:d(1),aR:d(-1),lL:f(1),lR:f(-1),jaw:p,mats:[s,r,t.paw]};return x.rest=()=>{e.rotation.x=e.rotation.z=0,n.position.y=.78,n.rotation.set(0,0,0),o.rotation.set(0,0,0),l.rotation.set(0,0,0),x.aL.rotation.set(0,0,.18),x.aR.rotation.set(0,0,-.18),x.lL.rotation.set(0,0,0),x.lR.rotation.set(0,0,0),p.scale.setScalar(.01)},x.sit=(m=.42)=>{x.rest(),n.position.y=m,x.lL.rotation.set(-1.4,.28,0),x.lR.rotation.set(-1.4,-.28,0)},x.run=m=>{x.rest();let g=Math.sin(m*15);o.rotation.x=.3,n.position.y=.8+Math.abs(Math.cos(m*15))*.14,x.lL.rotation.x=g*1.05,x.lR.rotation.x=-g*1.05,x.aL.rotation.set(-2.6+Math.sin(m*22)*.5,0,.45),x.aR.rotation.set(-2.6-Math.sin(m*22)*.5,0,-.45),o.rotation.y=g*.16,l.rotation.x=-.2},x.rest(),x}var Di=(i,t,e)=>new en({map:Ge(i,t,e),roughness:.5});function Qi(){let i=new oe,t=Nt("#2a0a05",{roughness:.12});return i.add(new X(new Ha([[0,0],[.05,0],[.055,.03],[.05,.09],[.056,.16],[.045,.22],[.02,.28],[.02,.33],[0,.33]].map(e=>new ct(...e)),14),t)),i.add(new X(new Ke(.0545,.052,.075,14,1,!0).translate(0,.125,0),Di(128,48,e=>{e.fillStyle="#c51212",e.fillRect(0,0,128,48),e.fillStyle="#fff",e.font="italic 900 26px serif",e.textAlign="center",e.fillText("COLA",32,33),e.fillText("COLA",96,33)}))),i.add(new X(new Ke(.022,.022,.02,10).translate(0,.335,0),Nt("#c9b27a"))),i}var Li=i=>Nt(i||"#5a3c22",{roughness:.9}),ln=(i,t,e,n=10)=>new Ke(i,t,e,n),dn=(i,t,e=.5)=>{let n=new ui(new ei({map:id(),color:i,blending:In,depthWrite:!1,transparent:!0,opacity:e,fog:!1}));return n.scale.setScalar(t),n},im,id=()=>im||(im=Ge(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}));var gM=()=>{let i=new oe,t=new Or;t.moveTo(0,0),t.lineTo(.13,.34),t.quadraticCurveTo(0,.4,-.13,.34);let e=new X(new Va(t,{depth:.02,bevelEnabled:!1}),Nt("#e8b13c"));i.add(e),i.add(new X(new Wn(.17,.025,6,12,.85).rotateZ(1.145).translate(0,.2,.01),Nt("#a8642a")));for(let n of[[0,.16],[.045,.27],[-.05,.28]])i.add(new X(ln(.028,.028,.012).rotateX(1.571).translate(n[0],n[1],.026),Nt("#b3261b")));return i};function sm(){let i=new oe,t=new X(xe(.27,.25,.36,0,0,0,20),Di(16,128,o=>{for(let l=0;l<8;l++)o.fillStyle=l%2?"#17120a":"#ffcb1f",o.fillRect(0,l*16,16,16)}));t.rotation.x=1.571,t.scale.set(1,1.3,.78),i.add(t);let e=new X(xe(.23,.22,.21,0,.04,.42,18),Nt("#ffcb1f"));i.add(e);for(let o of[1,-1]){i.add(new X(xe(.07,.085,.04,o*.095,.08,.59),Nt("#17120a",{roughness:.1}))),i.add(new X(xe(.02,.022,.01,o*.095+.02,.11,.627),new Ze({color:"#fff"}))),i.add(new X(xe(.035,.02,.02,o*.17,0,.575),Nt("#ff8a7a")));let l=new X(new Ke(.012,.012,.24,6).translate(0,.12,0),Nt("#17120a"));l.position.set(o*.08,.22,.42),l.rotation.set(.3,0,-o*.35),i.add(l);let c=new X(xe(.035,.035,.035),Nt("#17120a"));c.position.set(o*.165,.445,.49),i.add(c)}i.add(new X(new Wn(.05,.011,6,12,Math.PI).rotateZ(Math.PI).translate(0,-.01,.625),Nt("#17120a")));let n=new X(new $i(.05,.16,10).rotateX(-1.571).translate(0,0,-.5),Nt("#17120a"));i.add(n);let s=new Ze({color:"#dff2ff",transparent:!0,opacity:.5,side:Ue,depthWrite:!1}),r=[1,-1].map(o=>{let l=new oe;l.position.set(o*.12,.22,-.02);let c=new X(new ps(.27,18).scale(1,.55,1).rotateX(-1.571).translate(o*.27,0,-.05),s);return l.add(c),l.s=o,i.add(l),l}),a=new ui(new ei({map:Ge(256,112,o=>{o.fillStyle="#14100a",o.beginPath(),o.roundRect(6,6,244,100,26),o.fill(),o.strokeStyle="#ffd21f",o.lineWidth=7,o.stroke(),o.fillStyle="#ffd21f",o.font='900 64px "Noto Sans TC","PingFang TC",sans-serif',o.textAlign="center",o.fillText("\u55E1\u55E1",128,79)}),depthWrite:!1,depthTest:!1,transparent:!0,fog:!1}));return a.scale.set(.95,.415,1),a.position.y=.86,a.renderOrder=4,i.add(a),i.flap=o=>r.forEach(l=>l.rotation.z=l.s*(.35+Math.sin(o*70)*.7)),i.scale.setScalar(1.15),i}var rm=()=>{let i=Di(512,48,t=>{t.fillStyle="#ffd21f",t.fillRect(0,0,512,48),t.fillStyle="#14100a";for(let e=0;e<9;e++)t.beginPath(),t.moveTo(e*64,48),t.lineTo(e*64+20,48),t.lineTo(e*64+40,0),t.lineTo(e*64+20,0),t.fill()});return i.side=Ue,i.map.wrapS=Xi,i};function am(i){let e=[],n=[],s=[];for(let o=0;o<=240;o++){let l=o/240,c=l*6.283*6.5,h=.62+l*1.12+Math.sin(c*.5)*.06,p=.6+Math.sin(l*3.1)*.09;for(let u of[0,.17])e.push(Math.sin(c)*p,h+u,Math.cos(c)*(p-.04)),n.push(l*14,u?1:0);if(o<240){let u=o*2;s.push(u,u+1,u+2,u+1,u+3,u+2)}}let r=new Ee;r.setAttribute("position",new qt(e,3)),r.setAttribute("uv",new qt(n,2)),r.setIndex(s),r.computeVertexNormals();let a=new X(r,i);return a.draw=o=>r.setDrawRange(0,Math.floor(240*Math.min(1,o))*6),a.draw(0),a}function om(i){let t={},e=(r,a)=>{let o=new oe;i.add(o);let l=t[r]=a(o);l.g=o;let c=new D,h=new D(0,1,0);l.put=(p,u,d=0)=>{l.x=p,l.z=u,l.a=d,o.position.set(p,r==="fish"?Sn-.42:ke(p,u),u),o.rotation.y=d,l.on=1;let f=x=>c.set(...x).applyAxisAngle(h,d).add(o.position).clone();l.bear=f(l.at),l.lamp=f(l.light[2]),l.face=l.r+d}};e("fish",r=>{let a=new oe;return a.add(new X(xe(.09,.13,.28),Nt("#a9c0c8",{roughness:.2,metalness:.5}))),a.add(new X(new $i(.13,.2,4).rotateX(1.571).scale(.3,1,1).translate(0,0,-.34),Nt("#7f98a2"))),r.add(a),{r:Math.PI*.9,at:[0,0,0],light:["#9fd0ff",7,[1,3,1.5]],pose(o,l){o.rest(),o.torso.rotation.x=.52+Math.sin(l*1.7)*.06,o.head.rotation.x=.1;let c=l*.55%1,h=c<.25?Math.sin(c*4*Math.PI):0;o.aR.rotation.set(-.9-h*1.7,0,-.1),o.aL.rotation.set(-1+Math.sin(l*2)*.12,0,.2);let p=(c-.1)/.55;a.visible=p>0&&p<1,a.position.set(-.3+p*1.4,.3+Math.sin(p*Math.PI)*2.1,.9),a.rotation.set(p*6,p*3,0)}}}),e("board",r=>{let a=new X(ln(.95,.95,.09,28).translate(0,.78,0),Li("#6b4526"));r.add(a,new X(ln(.16,.3,.78).translate(0,.39,0),Li("#442b17")));let o=Di(64,96,u=>{u.fillStyle="#8f1512",u.fillRect(0,0,64,96),u.strokeStyle="#ecd6a0",u.lineWidth=5,u.strokeRect(7,7,50,82),u.fillStyle="#ecd6a0",u.font="900 34px serif",u.textAlign="center",u.fillText("\u672C",32,60)});for(let u=0;u<13;u++){let d=new X(new ye(.15,.008,.22),u%3?o:Nt("#efe3c4")),f=u*2.4,x=.25+u%4*.15;d.position.set(Math.cos(f)*x,.832+u*.001,Math.sin(f)*x),d.rotation.y=f*1.7,r.add(d)}let l=new X(ln(.05,.055,.2).translate(0,.93,0),Nt("#f0e6cc")),c=dn("#ffb45c",.9,.9);c.position.y=1.12,r.add(l,c);let h=[["#8d8a86",{hat:"#c9312b",muz:"#c9c4bb",noGlass:1},1.57],["#2c2724",{muz:"#8a6a4a",noGlass:1,hat:"#e2b53c"},3.14],["#c08a4a",{muz:"#ead2a6",noGlass:1},-1.57]].map(([u,d,f])=>{let x=Kc(u,d);x.sit(.62),x.B.position.set(Math.sin(f)*1.62,0,Math.cos(f)*1.62),x.B.rotation.y=f+Math.PI,r.add(x.B),x.aL.rotation.x=x.aR.rotation.x=-1.15;let m=new X(ln(.42,.45,.36),Li());return m.position.set(Math.sin(f)*1.68,.18,Math.cos(f)*1.68),r.add(m),x}),p=new X(ln(.42,.45,.36),Li());return p.position.set(0,.18,1.68),r.add(p),{b:1.1,r:Math.PI,at:[0,0,1.62],friends:h,light:["#ffb066",22,[0,2.1,0]],amb(u){c.scale.setScalar(.8+Math.sin(u*13)*.06+Math.sin(u*7)*.05),h.forEach((d,f)=>{d.head.rotation.set(Math.sin(u*1.3+f*2)*.1,Math.sin(u*.7+f)*.3,0),d.aR.rotation.x=-1.2-Math.max(0,Math.sin(u*1.9+f*2))*.45,d.torso.rotation.z=Math.sin(u*1.1+f)*.04})},pose(u,d){u.sit(.62),u.aL.rotation.set(-1.25,0,.1);let f=Math.sin(d*2.3);u.aR.rotation.set(-1.5-Math.max(0,f)*1.1,0,-.25),u.head.rotation.set(Math.sin(d*4)*.07,Math.sin(d*.9)*.35,0),u.jaw.scale.setScalar(f>0?.6+.4*Math.sin(d*14):.01)}}}),e("cola",r=>{for(let u of[1,-1]){let d=new X(ln(.13,.2,3.2),Li("#3d2a1a"));d.position.set(u*2.1,1.5,0),d.rotation.z=-u*.12,r.add(d)}let a=new oe,o=new hn(3.6,1.25,20,6).rotateX(-1.571),l=o.attributes.position;for(let u=0;u<l.count;u++){let d=l.getX(u)/1.8,f=l.getZ(u)/.62;l.setY(u,d*d*1.15+f*f*.22),l.setZ(u,l.getZ(u)*(1-.62*d*d))}o.computeVertexNormals(),a.add(new X(o,Di(256,64,u=>{for(let d=0;d<16;d++)u.fillStyle=d%2?"#a81f1a":"#ead9ae",u.fillRect(d*16,0,16,64)}))),a.children[0].material.side=Ue,a.position.y=.72,r.add(a);for(let u=0;u<11;u++){let d=Qi(),f=u*1.9,x=.5+u%4*.22;d.position.set(Math.cos(f)*x+.5,u%3?.03:.06,Math.sin(f)*x+1),u%3?d.rotation.set(0,0,0):d.rotation.set(1.571,0,f),r.add(d)}let c=new X(xe(.09,.13,.09),new Ze({color:"#ffc777"}));c.position.set(-1.75,2.2,.2);let h=dn("#ffb35a",1.7,.7);h.position.copy(c.position),r.add(c,h);let p=Qi();return p.position.set(0,-.05,.05),p.rotation.x=.5,{b:0,r:Math.PI/2,at:[0,.62,0],prop:{aR:p},light:["#ffbe74",15,[-1.2,2.3,1]],amb(u){a.rotation.x=Math.sin(u*1.2)*.09},pose(u,d){u.rest(),u.hip.position.y=.35,u.hip.rotation.x=-1.12,u.B.rotation.z=Math.sin(d*1.2)*.07,u.torso.rotation.x=.12,u.lL.rotation.set(-.62,.1,0),u.lR.rotation.set(-.72+Math.sin(d*2.6)*.12,-.1,0),u.head.rotation.x=.5,u.aL.rotation.set(-2.9,0,.7);let f=Math.max(0,Math.sin(d*.9));u.aR.rotation.set(-1-f*1.05,0,-.1+f*.35)}}}),e("phone",r=>{let a=Nt("#23303a"),o=Nt("#8a8f94",{metalness:.7,roughness:.3}),l=new X(new ye(1.1,.05,.8),a);l.position.set(0,.42,0);let c=new X(new ye(1.1,1,.05),a);c.position.set(0,.92,-.5),c.rotation.x=-.28,r.add(l,c);for(let d of[-.56,.56])for(let f of[-.38,.38]){let x=new X(ln(.02,.02,.9),o);x.position.set(d,.42,f),x.rotation.x=f>0?.35:-.35,r.add(x)}let h=new oe;h.add(new X(new ye(.17,.32,.02),Nt("#111")));let p=new X(new hn(.15,.29),new Ze({map:Ge(96,192,d=>{d.fillStyle="#8fb7d8",d.fillRect(0,0,96,192),[[8,14,58],[8,52,66],[8,90,50],[8,128,60]].forEach(f=>{d.fillStyle="#fff",d.fillRect(...f,26),d.fillStyle="#333",d.font="13px sans-serif",d.fillText("\u5DF2\u8B80",72,f[1]+22)})})}));p.position.z=.012,h.add(p),h.rotation.set(-.5,Math.PI,0),h.position.set(0,.02,.12);let u=[];for(let d=0;d<3;d++){let f=new ui(new ei({map:Ge(160,72,x=>{x.fillStyle="#fff",x.beginPath(),x.roundRect(4,4,152,64,22),x.fill(),x.fillStyle="#1d3a52",x.font='700 38px "Noto Sans TC",sans-serif',x.textAlign="center",x.fillText("\u5DF2\u8B80",80,50)}),transparent:!0,depthWrite:!1}));f.scale.set(.62,.28,1),r.add(f),u.push(f)}return{b:.75,r:0,at:[0,0,0],prop:{aR:h},light:["#8fc4ff",9,[0,1.7,1]],amb(d,f){u.forEach((x,m)=>{let g=(d*.28+m/3)%1;x.visible=f,x.position.set(.75+Math.sin(g*5+m)*.15,1.6+g*1.5,.3),x.material.opacity=Math.sin(g*Math.PI)})},pose(d,f){d.sit(.62),d.torso.rotation.x=-.14,d.head.rotation.set(.32,-.12,0),d.aR.rotation.set(-1.62,0,.28),d.aL.rotation.set(-1.45+Math.max(0,Math.sin(f*6))*.12,0,-.42),d.lR.rotation.x=-1.4+Math.max(0,Math.sin(f*5))*.12}}}),e("pizza",r=>{for(let d=0;d<5;d++){let f=new X(ln(.06,.08,.9,7),Li("#2e2016"));f.rotation.set(1.25,d*1.257,0,"YXZ"),f.position.set(Math.sin(d*1.257)*.25,.16,Math.cos(d*1.257)*.25),r.add(f)}let a=[];for(let d=0;d<7;d++){let f=dn(d%2?"#ff7a1c":"#ffc04a",.8,.85);r.add(f),a.push(f)}let o=new X(ln(.27,.3,2.3,12).rotateZ(1.571),Li("#4a3320"));o.position.set(0,.26,1.72),r.add(o);let l=new oe,c=Nt("#c9a06a");l.add(new X(new ye(.72,.06,.72),c));let h=new X(new ye(.72,.72,.03),Di(128,128,d=>{d.fillStyle="#c9a06a",d.fillRect(0,0,128,128),d.fillStyle="#a51a14",d.font="900 34px serif",d.textAlign="center",d.fillText("PIZZA",64,74)}));h.position.set(0,.36,.4),h.rotation.x=.25,l.add(h);let p=new X(ln(.29,.29,.03,24,1),Nt("#e8b13c"));p.geometry=new Ke(.29,.29,.03,24,1,!1,.5,5.1),p.position.y=.05,l.add(p);for(let d=0;d<7;d++){let f=new X(ln(.035,.035,.02),Nt("#b3261b"));f.position.set(Math.cos(d*.7+1.2)*.17,.07,-Math.sin(d*.7+1.2)*.17),l.add(f)}l.position.set(1.05,.1,.9),l.rotation.y=-.7,r.add(l);let u=gM();return u.position.set(0,0,.08),u.rotation.set(-.4,0,Math.PI),{b:.75,r:Math.PI,at:[0,0,1.66],prop:{aR:u},light:["#ff9040",34,[0,1.3,.1]],flick:1,amb(d){a.forEach((f,x)=>{let m=(d*.9+x/7)%1;f.position.set(Math.sin(x*2.4+d)*.13*(1-m),.18+m*.95,Math.cos(x*2.4)*.13),f.scale.setScalar(.85*(1-m*.75)),f.material.opacity=(1-m)*.8})},pose(d,f){d.sit(.72);let x=Math.max(0,Math.sin(f*1.25));d.aR.rotation.set(-1.2-x*1.05,0,.1+x*.42),d.aL.rotation.set(-.9,0,.05),d.head.rotation.set(.12+x*.05,0,0),d.jaw.scale.setScalar(x>.6?1:.4+.35*Math.sin(f*11))}}}),e("fridge",r=>{let a=Nt("#b9141a",{roughness:.35}),o=(f,x,m,g,v,w,M=a)=>{let A=new X(new ye(g,v,w),M);return A.position.set(f,x,m),r.add(A),A};o(0,1.1,-.42,1.2,2.2,.06),o(-.6,1.1,0,.06,2.2,.86),o(.6,1.1,0,.06,2.2,.86),o(0,.08,0,1.2,.16,.86),o(0,2.12,0,1.26,.3,.9,Di(256,64,f=>{f.fillStyle="#b9141a",f.fillRect(0,0,256,64),f.fillStyle="#fff",f.font="italic 900 46px serif",f.textAlign="center",f.fillText("COLA",128,49)})),o(0,1.1,-.38,1.1,1.8,.02,new Ze({color:"#dff1ff"}));for(let f=0;f<4;f++){o(0,.4+f*.42,0,1.14,.02,.7,Nt("#dfe6ea"));for(let x=0;x<5;x++)if((f*5+x)%7!==3){let m=Qi();m.position.set(-.42+x*.21,.41+f*.42,.1),r.add(m)}}let l=new oe;l.position.set(-.6,1.05,.43);let c=new X(new hn(1.2,1.8).translate(.6,0,0),new en({color:"#bfe0f0",transparent:!0,opacity:.16,roughness:.1,side:Ue}));l.add(c);for(let f of[-.9,.9]){let x=new X(new ye(1.2,.05,.05).translate(.6,f,0),Nt("#ddd"));l.add(x)}for(let f of[0,1.2]){let x=new X(new ye(.05,1.85,.05).translate(f,0,0),Nt("#ddd"));l.add(x)}let h=Di(512,48,f=>{f.fillStyle="#f2c316",f.fillRect(0,0,512,48),f.fillStyle="#1a1408";for(let x=0;x<9;x++)f.beginPath(),f.moveTo(x*64,48),f.lineTo(x*64+18,48),f.lineTo(x*64+34,0),f.lineTo(x*64+16,0),f.fill()});h.side=Ue;for(let f of[1,-1]){let x=new X(new hn(1.35,.11),h);x.position.set(.35+f*.02,f*.1,.035),x.rotation.z=f*.9,l.add(x)}let p=new X(new hn(.42,.56),Di(168,224,f=>{f.fillStyle="#ead8a8",f.fillRect(0,0,168,224),f.fillStyle="#2b1a0c",f.font="900 32px serif",f.textAlign="center",f.fillText("WANTED",84,38),f.fillStyle="#5a3822",f.beginPath(),f.arc(84,108,44,0,7),f.arc(50,70,15,0,7),f.arc(118,70,15,0,7),f.fill(),f.strokeStyle="#000",f.lineWidth=6,f.strokeRect(50,90,30,24),f.strokeRect(88,90,30,24),f.fillStyle="#a5120f",f.font="900 34px serif",f.fillText("\u6797\u6BD4\u723E",84,202)}));p.position.set(.62,.42,.04),l.add(p),l.rotation.y=-1.95,r.add(l);let u=dn("#cfeaff",3.2,.3);u.position.set(0,1.2,.5),r.add(u);let d=Qi();return d.position.set(0,-.05,.05),{b:.8,r:Math.PI,at:[.12,0,1.15],prop:{aL:d},light:["#d6eeff",24,[0,1.5,1]],amb(){},pose(f,x){f.rest(),f.torso.rotation.x=.2;let m=Math.max(0,Math.sin(x*1.1));f.aR.rotation.set(-1.45-m*.35,0,.1),f.aL.rotation.set(-.6-Math.max(0,-Math.sin(x*1.1))*1.75,0,-.2),f.head.rotation.set(.1,Math.sin(x*.8)*.3,0),f.hip.rotation.y=Math.sin(x*1.7)*.05}}});let n=(r,a,o,l,c,h,p,u)=>{let d=new X(new ye(c,h,p),u);return d.position.set(a,o,l),r.add(d),d},s=(r,a,o,l={})=>{let c=new ui(new ei({map:Ge(128,128,r),transparent:!0,depthWrite:!1,...l}));return c.scale.set(a,o,1),c};return e("sing",r=>{let a=new X(ln(1.5,1.6,.2,28),Nt("#3b1f2c"));a.position.y=.1,r.add(a);let o=Nt("#121214"),l=Nt("#3a3a40",{roughness:.4});for(let u of[1,-1]){n(r,u*1.75,.75,.2,.7,1.5,.55,o);for(let[d,f]of[[.42,.25],[1.05,.17]]){let x=new X(ln(f,f*.6,.06,20).rotateX(1.571),l);x.position.set(u*1.75,d,.5),r.add(x)}}let c=[...Array(9)].map((u,d)=>{let f=dn(["#ff4d6a","#ffd21f","#4dd8ff"][d%3],.55,.95);return f.position.set(-2+d*.5,2.75-Math.sin(d/8*3.14)*.45,-.5),r.add(f),f}),h=new oe;h.add(new X(ln(.03,.022,.26),o));let p=new X(xe(.06,.065,.06),Nt("#b9bcc2",{metalness:.7,roughness:.35}));return p.position.y=.16,h.add(p),h.position.set(0,0,.05),h.rotation.x=-.5,{b:0,r:0,at:[0,.2,0],prop:{aR:h},light:["#ff8fb0",17,[0,2.5,1.4]],amb(u){c.forEach((d,f)=>d.material.opacity=.35+.6*Math.max(0,Math.sin(u*5+f*2.1)))},pose(u,d){u.rest(),u.aR.rotation.set(-2.05,0,.62),u.aL.rotation.set(-.6-Math.max(0,Math.sin(d*1.1))*2,0,.5),u.torso.rotation.z=Math.sin(d*2.2)*.12,u.hip.rotation.y=Math.sin(d*1.1)*.2,u.head.rotation.set(-.18+Math.sin(d*2.2)*.08,0,Math.sin(d*2.2)*.12),u.lL.rotation.x=Math.max(0,Math.sin(d*4.4))*-.25,u.jaw.scale.setScalar(.7+.5*Math.sin(d*7))}}}),e("game",r=>{n(r,0,.3,2.1,1.1,.6,.7,Li()),n(r,0,1.05,2.1,1.25,.95,.75,Nt("#2a2a2e"));let a=new X(new hn(1,.74).rotateY(Math.PI),new Ze({map:Ge(160,120,c=>{c.fillStyle="#1b2b6b",c.fillRect(0,0,160,120),c.fillStyle="#3fae4a",c.fillRect(0,96,160,24),c.fillStyle="#c7702c";for(let[h,p]of[[20,60],[34,60],[48,60],[100,44],[114,44]])c.fillRect(h,p,13,13);c.fillStyle="#ffd21f",c.fillRect(62,60,10,13),c.fillStyle="#fff",c.font="700 15px monospace",c.fillText("LV 99",104,20),c.fillStyle="#e23b2e",c.fillRect(74,80,12,16)})}));a.position.set(0,1.05,1.72),r.add(a);let o=new X(xe(.8,.42,.75,0,.3,-.15),Nt("#a8261f",{roughness:.95}));r.add(o);for(let c=0;c<3;c++){let h=Qi();h.position.set(.95+c*.16,0,.5+c*.13),r.add(h)}let l=new oe;return l.add(new X(new Zi(.05,.17,4,10).rotateZ(1.571),Nt("#e8e4da"))),l.position.set(.13,-.02,.1),{b:0,r:0,at:[0,0,0],prop:{aR:l},light:["#86a8ff",13,[0,1.3,1.35]],flick:1,amb(){},pose(c,h){c.sit(.72),c.aR.rotation.set(-1.1+Math.sin(h*13)*.04,0,.42),c.aL.rotation.set(-1.1+Math.cos(h*11)*.04,0,-.42),c.torso.rotation.set(.12,0,Math.sin(h*1.6)*.16),c.head.rotation.set(0,0,Math.sin(h*1.6)*.12)}}}),e("bath",r=>{let a=Li("#8a5f38"),o=new X(new Ke(1.02,.92,.86,26,1,!0),new en({color:"#8a5f38",roughness:.85,side:Ue}));o.position.y=.43,r.add(o);for(let d of[.2,.68]){let f=new X(new Wn(.98,.03,6,30).rotateX(1.571),Nt("#c9a45a",{metalness:.6,roughness:.4}));f.position.y=d,r.add(f)}let l=new X(new ps(.98,28).rotateX(-1.571),Nt("#5fb7c4",{roughness:.08,transparent:!0,opacity:.82}));l.position.y=.72,r.add(l);let c=new oe;c.add(new X(xe(.1,.07,.13),Nt("#ffd21f"))),c.add(new X(xe(.06,.06,.06,0,.1,.07),Nt("#ffd21f"))),c.add(new X(xe(.03,.012,.03,0,.09,.14),Nt("#ff7a1c"))),r.add(c);let h=[...Array(7)].map(()=>{let d=dn("#dfe9ee",1,.2);return d.material.blending=Ai,r.add(d),d}),p=dn("#ffb35a",1.4,.8);p.position.set(1.5,1.35,-.4),r.add(p),n(r,1.5,.6,-.4,.08,1.2,.08,a);let u=new X(new ye(.44,.09,.3).translate(0,.55,0),Nt("#f1ede4"));return{b:1.05,r:0,at:[0,-.02,0],prop:{head:u},light:["#ffc07a",17,[1.2,1.9,1]],amb(d){c.position.set(Math.sin(d*.6)*.35,.77,.62+Math.sin(d)*.05),c.rotation.y=d*.5,h.forEach((f,x)=>{let m=(d*.22+x/7)%1;f.position.set(Math.sin(x*2.3+d*.3)*.55,.9+m*1.7,Math.cos(x*1.9)*.5),f.scale.setScalar(.6+m*1.3),f.material.opacity=.2*Math.sin(m*3.14)})},pose(d,f){d.sit(.42),d.torso.rotation.x=-.18,d.aL.rotation.set(-.5,0,1.25),d.aR.rotation.set(-.5,0,-1.25),d.head.rotation.set(-.12,Math.sin(f*.6)*.2,Math.sin(f*1.2)*.06)}}}),e("dance",r=>{let a=Nt("#17171a"),o=new X(new Wn(.34,.045,8,30),new Ze({color:"#fff4dc"}));o.position.set(0,1.65,2.5),r.add(o),n(r,0,.7,2.5,.04,1.4,.04,a);for(let h of[0,2.1,4.2])n(r,Math.sin(h)*.22,.18,2.5+Math.cos(h)*.22,.03,.5,.03,a).rotation.set(Math.cos(h)*-.9,0,Math.sin(h)*.9);n(r,0,1.65,2.5,.17,.32,.02,a);let l=dn("#fff0d0",1.8,.5);l.position.copy(o.position),r.add(l);let c=[0,1,2].map(h=>{let p=s(u=>{u.fillStyle="#ffd21f",u.font="900 96px serif",u.textAlign="center",u.fillText(h%2?"\u266A":"\u266B",64,96)},.4,.4);return r.add(p),p});return{b:0,r:0,at:[0,0,0],light:["#fff0d6",20,[0,1.8,2.1]],amb(h,p){c.forEach((u,d)=>{let f=(h*.35+d/3)%1;u.visible=p,u.position.set((d-1)*.9,1.7+f*1.1,.2),u.material.opacity=Math.sin(f*3.14)})},pose(h,p){h.rest();let u=p*5.2,d=Math.sin(u),f=Math.floor(p/2.4)%3;h.hip.position.y=.78+Math.abs(Math.sin(u))*.07,h.hip.rotation.z=d*.12,h.torso.rotation.z=-d*.2,h.head.rotation.z=d*.15,f===0?(h.aL.rotation.set(-2.6,0,.5+d*.4),h.aR.rotation.set(-2.6,0,-.5+d*.4)):f===1?(h.aL.rotation.set(-1.5,0,d*.9),h.aR.rotation.set(-1.5,0,d*.9),h.hip.rotation.y=d*.4):(h.aL.rotation.set(d>0?-2.9:-.2,0,.4),h.aR.rotation.set(d>0?-.2:-2.9,0,-.4)),h.lL.rotation.x=Math.max(0,d)*-.6,h.lR.rotation.x=Math.max(0,-d)*-.6}}}),e("sleep",r=>{let a=Li("#6b4526");n(r,0,.24,0,1.7,.3,2.9,a),n(r,0,.75,-1.45,1.7,1.1,.1,a),n(r,0,.48,0,1.56,.2,2.76,Nt("#efe6d2"));let o=new X(xe(.55,.14,.3,0,.66,-1.05),Nt("#fff"));r.add(o);let l=new X(new Hn(1,24,12,0,6.283,0,1.571).scale(.86,.46,1),new en({map:Ge(128,128,u=>{u.fillStyle="#ffd21f",u.fillRect(0,0,128,128),u.fillStyle="#14100a";for(let d=0;d<4;d++)u.fillRect(d*32+8,0,8,128)}),roughness:.9}));l.position.set(0,.56,.62),r.add(l);let c=new X(new ye(1.25,.72,.05),Di(256,150,u=>{u.fillStyle="#ead8a8",u.fillRect(0,0,256,150),u.strokeStyle="#5a3822",u.lineWidth=10,u.strokeRect(5,5,246,140),u.fillStyle="#2b1a0c",u.textAlign="center",u.font="900 52px serif",u.fillText("\u51AC\u7720\u4E2D",128,68),u.font="700 32px sans-serif",u.fillText("\u8ACB\u52FF\u6253\u64FE",128,118)}));c.position.set(1.65,.95,.9),c.rotation.y=.35,r.add(c),n(r,1.65,.32,.88,.08,.64,.05,a);let h=[0,1,2].map(u=>{let d=s(f=>{f.fillStyle="#fff",f.font="900 100px serif",f.textAlign="center",f.fillText("Z",64,100)},.4,.4);return r.add(d),d}),p=dn("#ffc777",1.2,.8);return p.position.set(-1.25,1,-1.1),r.add(p),{b:1.1,r:0,at:[0,0,-.35],light:["#ffcf8a",18,[-1,2,.3]],amb(u,d){l.scale.y=1+Math.sin(u*1.6)*.07,h.forEach((f,x)=>{let m=(u*.3+x/3)%1;f.visible=d,f.position.set(.25+m*.6,1.2+m*1.3,-.9),f.scale.setScalar(.2+m*.35),f.material.opacity=Math.sin(m*3.14)})},pose(u,d){u.rest(),u.hip.position.y=.62,u.hip.position.z=.45,u.hip.rotation.x=-1.42,u.lL.rotation.x=u.lR.rotation.x=-.1,u.head.rotation.x=.25+Math.sin(d*1.6)*.03,u.jaw.scale.setScalar(.5+.5*Math.sin(d*1.6))}}}),e("gym",r=>{let a=new oe,o=Nt("#c8ccd2",{metalness:.8,roughness:.25});a.add(new X(ln(.028,.028,2.5).rotateZ(1.571),o));for(let u of[1,-1])for(let[d,f]of[[.98,.34],[1.09,.27]]){let x=new X(ln(f,f,.09,26).rotateZ(1.571),f>.3?Nt("#b9141a"):Nt("#ffd21f"));x.position.x=u*d,a.add(x)}r.add(a);let l=n(r,0,.02,0,2.6,.05,1.6,Nt("#1c1c20")),c=Qi();c.position.set(1.5,.04,.7),r.add(c);let h=dn("#fff0cf",1.6,.8);h.position.set(-1.5,2.4,-.3),r.add(h),n(r,-1.5,1.2,-.3,.06,2.4,.06,Nt("#333"));let p=u=>.5-.5*Math.cos(u*2.1);return{b:0,r:0,at:[0,.04,0],light:["#fff0d0",20,[-1.1,2.6,1]],amb(u,d){let f=d?p(u):0;a.position.set(0,d?1.62+f*.95:.38,d?.38-f*.22:.5),a.rotation.z=d?Math.sin(u*9)*.02*f:0},pose(u,d){u.rest();let f=p(d);u.aL.rotation.set(-1.75-f*1.2,0,.42),u.aR.rotation.set(-1.75-f*1.2,0,-.42),u.lL.rotation.set(-.12*(1-f),0,.14),u.lR.rotation.set(-.12*(1-f),0,-.14),u.head.rotation.x=-.12*f,u.torso.rotation.z=Math.sin(d*18)*.012*f}}}),t}var Rt=null,er,mo,ws,As,Ni=localStorage.getItem("mg-hunt-mute")==="1",Tn=null;function th(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(!Tn){let t=new Uint8Array(4044),e=new DataView(t.buffer),n=(s,r)=>[...r].forEach((a,o)=>t[s+o]=a.charCodeAt(0));n(0,"RIFF"),e.setUint32(4,4036,!0),n(8,"WAVEfmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,8e3,!0),e.setUint32(28,8e3,!0),e.setUint16(32,1,!0),e.setUint16(34,8,!0),n(36,"data"),e.setUint32(40,4e3,!0),t.fill(128,44),Tn=document.createElement("audio"),Tn.loop=!0,Tn.preload="auto",Tn.setAttribute("playsinline",""),Tn.setAttribute("x-webkit-airplay","deny"),Tn.disableRemotePlayback=!0,Tn.src=URL.createObjectURL(new Blob([t],{type:"audio/wav"}))}if(Tn.paused&&!Ni){let i=Tn.play();i&&i.catch&&i.catch(()=>{})}}var hm=()=>Rt?Rt.state:"none";function od(){if(th(),Rt){Rt.state!=="running"&&Rt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Rt=new i,Rt.resume(),er=Rt.createGain(),er.gain.value=Ni?0:1;let t=Rt.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,er.connect(t),t.connect(Rt.destination),As=Rt.createGain(),As.gain.value=1,As.connect(er),ws=Rt.createGain(),ws.gain.value=.62,ws.connect(er),mo=Rt.createBuffer(1,Rt.sampleRate*2,Rt.sampleRate);let e=mo.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;xM(),vM()}for(let i of["pointerup","touchend","keydown"])addEventListener(i,()=>{Rt&&!document.hidden&&(Rt.state!=="running"||Tn&&Tn.paused)&&(th(),Rt.resume())},{passive:!0});function um(){return Ni=!Ni,localStorage.setItem("mg-hunt-mute",Ni?"1":"0"),er&&er.gain.setTargetAtTime(Ni?0:1,Rt.currentTime,.03),Tn&&(Ni?Tn.pause():th()),Ni}var dm=i=>{Rt&&(i?Rt.suspend():Rt.resume(),Tn&&(i?Tn.pause():th()))},Ts={},fo=(i,t,e,n,s=1)=>{let r=Rt.createBufferSource(),a=Rt.createBiquadFilter(),o=Rt.createGain();r.buffer=mo,r.loop=!0,r.playbackRate.value=s,a.type=t,a.frequency.value=e,a.Q.value=n,o.gain.value=0,r.connect(a),a.connect(o),o.connect(As),r.start(),Ts[i]={g:o.gain,f:a.frequency}};function xM(){fo("wind","bandpass",420,.6),fo("river","lowpass",900,.3),fo("plane","lowpass",150,1.2,.5),fo("heli","lowpass",95,2,.4),fo("fire","bandpass",1700,.5,.7);{let n=Rt.createGain(),s=Rt.createOscillator(),r=Rt.createGain(),a=Rt.createBiquadFilter();n.gain.value=0,a.type="bandpass",a.frequency.value=900,a.Q.value=.7,s.frequency.value=9,r.gain.value=16,s.connect(r),s.start();for(let o of[196,392]){let l=Rt.createOscillator();l.type="sawtooth",l.frequency.value=o,r.connect(l.frequency),l.connect(a),l.start()}a.connect(n),n.connect(As),Ts.buzz={g:n.gain}}let i=Rt.createGain();i.gain.value=0,i.connect(As),Ts.crick={g:i.gain};for(let[n,s]of[[4300,15],[3900,11.5],[5100,19]]){let r=Rt.createOscillator(),a=Rt.createGain(),o=Rt.createOscillator(),l=Rt.createOscillator(),c=Rt.createGain(),h=Rt.createGain();r.frequency.value=n,o.type="square",o.frequency.value=s,h.gain.value=.012,o.connect(h),a.gain.value=.012,h.connect(a.gain),c.gain.value=.5,l.frequency.value=.23+s*.01;let p=Rt.createGain();p.gain.value=.5,l.connect(p),p.connect(c.gain),r.connect(a),a.connect(c),c.connect(i),r.start(),o.start(),l.start()}let t=Rt.createOscillator(),e=Rt.createGain();t.type="square",t.frequency.value=11,e.gain.value=0,t.connect(e),e.connect(Ts.heli.g),t.start(),Ts.heli.m=e.gain}var fn=(i,t,e=.2)=>{Rt&&Ts[i]&&(Ts[i].g.setTargetAtTime(t*1.35,Rt.currentTime,e),i==="heli"&&Ts.heli.m.setTargetAtTime(t*.6,Rt.currentTime,e))},ji=0,ad=0,sd=0,Jr=0,lm=0,rd={},eh=i=>{ad=i},_M=i=>440*Math.pow(2,(i-69)/12);function fm(i){if(rd[i])return rd[i];let t=Rt.sampleRate,e=Math.round(t*1.6),n=Rt.createBuffer(1,e,t),s=n.getChannelData(0),r=Math.max(2,Math.round(t/_M(i))),a=0;for(let o=0;o<r;o++){let l=Math.random()*2-1;a=.45*a+.55*l,s[o]=a}for(let o=r;o<e;o++)s[o]=(s[o-r]*.52+s[o-r+(o>r?-1:0)]*.476)*(i<50?1:.998);for(let o=0;o<e;o++)s[o]*=Math.min(1,(e-o)/(t*.2));return rd[i]=n}var jc;function vM(){jc=Rt.createGain(),jc.gain.value=.9;let i=Rt.createGain(),t=Rt.createOscillator(),e=Rt.createGain();t.frequency.value=6.2,e.gain.value=.28,i.gain.value=.72,t.connect(e),e.connect(i.gain),t.start();let n=Rt.createDelay(1),s=Rt.createGain(),r=Rt.createBiquadFilter();n.delayTime.value=.27,s.gain.value=.34,r.type="highpass",r.frequency.value=260,jc.connect(i),i.connect(ws),i.connect(r),r.connect(n),n.connect(s),s.connect(n);let a=Rt.createGain();a.gain.value=.4,n.connect(a),a.connect(ws);for(let o of[33,36,38,40,41,45,48,50,52,53,57,60,62,64,65,69,71,72,76])fm(o);Jr=Rt.currentTime+.1,clearInterval(lm),lm=setInterval(SM,60)}var bs=(i,t,e,n)=>{let s=Rt.createBufferSource(),r=Rt.createGain();s.buffer=fm(i),r.gain.value=e,s.connect(r),r.connect(n?ws:jc),s.start(t)},po=(i,t,e,n=.32)=>{let s=Rt.createOscillator(),r=Rt.createGain();s.frequency.setValueAtTime(t*1.9,i),s.frequency.exponentialRampToValueAtTime(t,i+.07),r.gain.setValueAtTime(e,i),r.gain.exponentialRampToValueAtTime(.001,i+n),s.connect(r),r.connect(ws),s.start(i),s.stop(i+n+.02)},Qc=(i,t,e=6500,n=.05)=>{let s=Rt.createBufferSource(),r=Rt.createBiquadFilter(),a=Rt.createGain();s.buffer=mo,r.type="highpass",r.frequency.value=e,a.gain.setValueAtTime(t,i),a.gain.exponentialRampToValueAtTime(.001,i+n),s.connect(r),r.connect(a),a.connect(ws),s.start(i,Math.random()),s.stop(i+n+.02)},yM=[33,33,41,40,33,38,41,40],cm=["57...60..64...62.","60.57....52......","65...64..60...57.","59...56..52......","57...60..64...69.","65.62....57......","60...57..53...57.","56.......52......"].map(i=>{let t={},e=0,n=0;for(;e<i.length&&n<16;)/\d/.test(i[e])?(t[n]=+i.slice(e,e+2),e+=2):e++,n++;return t}),MM=["57..57.60.57.52.","57..57.60.62.60.","53..53.57.53.60.","52..52.56.59.56.","57..57.64.62.60.","62..62.65.62.57.","53..53.60.57.53.","52..56.59.64.59."].map(i=>{let t={},e=0,n=0;for(;e<i.length&&n<16;)/\d/.test(i[e])?(t[n]=+i.slice(e,e+2),e+=2):e++,n++;return t});function SM(){if(!(!Rt||Rt.state!=="running"))for(Jr<Rt.currentTime-.3&&(Jr=Rt.currentTime+.05);Jr<Rt.currentTime+.2;){let i=sd%16,t=(sd>>4)%8,e=Jr;i%4===0&&ad!==ji&&(ji=ad);let n=yM[t],s=ji===2?.112:ji===3?.17:.148;if(ji===0||ji===3){let r=cm[t][i];r&&bs(r+(ji===0?0:-0),e,.55),i===0&&bs(n,e,.7,1),i===8&&bs(n+7,e,.35,1),ji===0&&(i===0&&po(e,52,.5,.6),(i===6||i===14)&&Qc(e,.05))}else if(ji===1){if([0,3,8,11].includes(i)&&bs(n+(i===11?7:0),e,.5,1),i===0&&t%2===0&&po(e,46,.42,.7),i%4===2&&Qc(e,.035),t%4===3){let r=cm[t][i];r&&bs(r,e,.28)}}else{[0,3,6,8,11,14].includes(i)&&bs(n+(i===14?7:0),e,.72,1);let r=MM[t][i];r&&(bs(r,e,.55),bs(r+12,e,.22)),[0,6,8,10].includes(i)&&po(e,i===0?52:66,i===0?.85:.5,.28),(i===4||i===12)&&(Qc(e,.32,1700,.16),po(e,175,.22,.1)),i%2===0&&Qc(e,.09),t===7&&i>11&&po(e,80+i*6,.5,.16)}Jr+=s,sd++}}var pm=(i,t)=>{let e=Rt.createGain();if(e.gain.value=i,t&&Rt.createStereoPanner){let n=Rt.createStereoPanner();n.pan.value=Math.max(-1,Math.min(1,t)),e.connect(n),n.connect(As)}else e.connect(As);return e};function bn(i,t,e,n,s,r=1,a=0,o=0){if(!Rt)return;i*=1.4;let l=Rt.currentTime+o,c=Rt.createBufferSource(),h=Rt.createBiquadFilter(),p=pm(0,a);c.buffer=mo,h.type=e,h.Q.value=r,h.frequency.setValueAtTime(n,l),h.frequency.exponentialRampToValueAtTime(Math.max(20,s),l+t),p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(i,l+.004),p.gain.exponentialRampToValueAtTime(8e-4,l+t),c.connect(h),h.connect(p),c.start(l,Math.random()),c.stop(l+t+.05)}function Ln(i,t,e,n,s,r=0,a=0){if(!Rt)return;i*=1.4;let o=Rt.currentTime+a,l=Rt.createOscillator(),c=pm(0,r);l.type=e,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,s),o+t),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(8e-4,o+t),l.connect(c),l.start(o),l.stop(o+t+.05)}var _e={shot(i){let t=[[.7,.22,3200],[.95,.42,1900],[.75,.2,4200]][i];bn(t[0],t[1],"lowpass",t[2],180,.7),bn(t[0]*.35,t[1]*3,"bandpass",900,240,.5,0,.03),Ln(t[0]*.7,.12,"sine",170,45)},reload(){[0,.32,.62].forEach((i,t)=>bn(.28,.05,"bandpass",1800+t*700,1200,3,0,i))},hit(i){bn(.35,.08,"bandpass",i?2600:1100,500,2),i&&Ln(.25,.16,"triangle",1500,1480)},step(i){bn(i?.16:.09,i?.2:.1,i?"bandpass":"lowpass",i?1300:520,i?500:160,.8)},pick(){Ln(.18,.1,"triangle",520,540),Ln(.2,.2,"triangle",780,790,0,.09)},growl(i,t){for(let e=0;e<3;e++)Ln(i*.35,.42,"sawtooth",125-e*22,58,t,e*.12);bn(i*.4,.5,"lowpass",480,130,2,t)},talk(i,t,e){for(let n=0;n<e;n++)Ln(i*.16,.09,"sawtooth",150+Math.random()*90,110+Math.random()*50,t,n*.105)},gulp(i,t){[0,.22,.44].forEach(e=>Ln(i*.4,.13,"sine",240,520,t,e))},fizz(i,t){bn(i*.8,2.4,"highpass",1200,5200,.6,t),Ln(i*.35,1.8,"sawtooth",90,620,t)},poof(i,t){bn(i*.7,.7,"lowpass",1100,120,.7,t)},splash(i,t){bn(i*.3,.35,"bandpass",900,2200,.8,t)},chew(i,t){bn(i*.25,.09,"bandpass",1900,900,2,t)},clink(i,t){Ln(i*.14,.22,"triangle",2300,2250,t)},laugh(i,t){for(let e=0;e<4;e++)Ln(i*.14,.13,"sawtooth",210-e*18,150,t,e*.17)},sing(i,t){let e=[330,392,370,440,349];for(let n=0;n<4;n++)Ln(i*.13,.24,"sawtooth",e[Math.random()*5|0]*.5,e[Math.random()*5|0]*.5,t,n*.22)},beep(i,t){for(let e=0;e<4;e++)Ln(i*.1,.08,"square",500+Math.random()*700,600+Math.random()*700,t,e*.1)},snore(i,t){bn(i*.4,1,"bandpass",160,340,3,t),bn(i*.25,.8,"bandpass",600,300,3,t,1.1)},slash(i=0){bn(.5,.22,"highpass",2600,7e3,1.2,0,i),Ln(.1,.3,"triangle",2900,2700,0,i+.02)},chute(){bn(.8,.5,"lowpass",2400,200,.7),bn(.5,.25,"bandpass",500,200,1,0,.35)},land(){bn(.6,.3,"lowpass",500,70,.8)},alert(){Ln(.22,.12,"square",660,660),Ln(.22,.25,"square",990,990,0,.12)}};var mm=["\u570D\u5DFE","Pero","\u8A60\u73A5","\u5C1A","\u9ED1\u718A","\u5C0F\u525B","+N","\u5289\u798E","\u8518\u8518","Quanna","Mi\xFC","Jennny","\u5C0F\u516B","\u8FB0\u8FB0","\u7AE3\u4EC1","\u4ED6\u53E3","Kelly","NECO","\u9F8D\u9F8D","Joy","Sabrina","Hank","\u55E1\u55E1","\u514D\u514D","\u5854\u838E","Biubiu \u7A57\u69CD","\u827E\u6817","\u963F\u5152-R2","DIYA"],gm={fish:["\u7B49\u6211\u6293\u5B8C\u9019\u689D\uFF0C\u6211\u99AC\u4E0A\u5BEB\u3002","\u9B5A\u8DD1\u4E86\uFF0C\u90FD\u662F\u4F60\u5BB3\u7684\uFF0C\u4ECA\u5929\u5BEB\u4E0D\u4E86\u4E86\u3002","\u6211\u5728\u627E\u9748\u611F\uFF0C\u9748\u611F\u5728\u6C34\u88E1\u3002","\u9019\u689D\u8981\u9001\u7D66\u4F60\u7684\uFF0C\u5148\u4E0D\u8981\u958B\u69CD\u3002","\u6EAA\u6C34\u592A\u51B7\uFF0C\u624B\u51CD\u50F5\u4E86\uFF0C\u6253\u4E0D\u4E86\u5B57\u3002"],board:["\u7B49\u6211\u9019\u5834\u73A9\u5B8C\u5C31\u4EA4\u3002","\u5653\uFF0C\u73FE\u5728\u662F\u63A8\u7406\u74B0\u7BC0\u3002","\u6211\u662F\u5147\u624B\u55CE\uFF1F\u4E0D\u662F\uFF1F\u90A3\u6211\u5148\u8D70\u3002","\u89D2\u8272\u4ECB\u7D39\u6211\u90FD\u80CC\u5F97\u8D77\u4F86\uFF0C\u81EA\u5DF1\u7684\u5BEB\u4E0D\u51FA\u4F86\u3002","\u9019\u5834\u7F3A\u4E00\u500B\u4EBA\uFF0C\u4F60\u8981\u4E0D\u8981\u5750\u4E0B\uFF1F"],cola:["\u559D\u5B8C\u9019\u74F6\u5C31\u4EA4\uFF0C\u771F\u7684\u3002","\u6211\u8EBA\u8457\u662F\u5728\u69CB\u601D\u5167\u5BB9\u3002","\u8166\u888B\u9700\u8981\u7CD6\u5206\uFF0C\u9019\u662F\u5DE5\u4F5C\u3002","\u540A\u5E8A\u4E0A\u6536\u4E0D\u5230\u8A0A\u865F\u3002","\u9084\u6709\u5341\u74F6\uFF0C\u559D\u5B8C\u518D\u8AAA\u3002"],phone:["\u6211\u6709\u770B\u5230\u8A0A\u606F\uFF0C\u53EA\u662F\u9084\u6C92\u56DE\u3002","\u6211\u6B63\u8981\u9EDE\u958B\u8868\u55AE\uFF0C\u4F60\u5C31\u4F86\u4E86\u3002","\u5DF2\u8B80\u5C31\u662F\u6211\u6709\u5728\u60F3\u7684\u610F\u601D\u3002","\u87A2\u5E55\u592A\u5C0F\uFF0C\u4E0D\u597D\u6253\u5B57\u3002","\u6211\u5728\u67E5\u300C\u81EA\u6211\u4ECB\u7D39\u600E\u9EBC\u5BEB\u300D\u3002"],pizza:["\u6211\u5148\u5403\u98FD\uFF0C\u624D\u6709\u529B\u6C23\u5BEB\u3002","\u51B7\u6389\u5C31\u4E0D\u597D\u5403\u4E86\uFF0C\u7B49\u6211\u4E00\u4E0B\u3002","\u624B\u4E0A\u90FD\u662F\u6CB9\uFF0C\u4E0D\u80FD\u78B0\u9375\u76E4\u3002","\u5206\u4F60\u4E00\u7247\uFF0C\u9019\u4EF6\u4E8B\u5C31\u7B97\u4E86\u597D\u55CE\uFF1F","\u5403\u5B8C\u6700\u5F8C\u4E00\u7247\u5C31\u958B\u5DE5\u3002"],fridge:["\u6211\u53EA\u662F\u4F86\u770B\u770B\uFF0C\u6C92\u6709\u8981\u62FF\u3002","\u62FF\u5B8C\u9019\u74F6\u6211\u5C31\u56DE\u53BB\u5BEB\u3002","\u5C01\u689D\u672C\u4F86\u5C31\u7834\u4E86\uFF0C\u4E0D\u662F\u6211\u5F04\u7684\u3002","\u6211\u5728\u5E6B\u5FD9\u6AA2\u67E5\u51B0\u7BB1\u51B7\u4E0D\u51B7\u3002","\u9019\u74F6\u662F\u5225\u4EBA\u8A17\u6211\u62FF\u7684\u3002"],sing:["\u526F\u6B4C\u9084\u6C92\u5531\u5B8C\uFF0C\u7B49\u6211\u4E00\u4E0B\u3002","\u5B89\u53EF\uFF01\u807D\u773E\u53EB\u6211\u518D\u5531\u4E00\u9996\u3002","\u6211\u5728\u7DF4\u81EA\u4ECB\u7684\u80CC\u666F\u97F3\u6A02\u3002","\u9019\u9996\u5531\u5B8C\u5C31\u4EA4\uFF0C\u6211\u4FDD\u8B49\u3002"],game:["\u6211\u9084\u6C92\u5B58\u6A94\uFF0C\u4E0D\u80FD\u8D70\u3002","\u9019\u95DC\u904E\u4E86\u6211\u5C31\u4EA4\u3002","\u6211\u5728\u7DF4\u624B\u6307\uFF0C\u7B49\u7B49\u6253\u5B57\u6BD4\u8F03\u5FEB\u3002","\u518D\u4E00\u5834\uFF0C\u6700\u5F8C\u4E00\u5834\u3002"],bath:["\u6211\u5728\u6CE1\u6FA1\uFF0C\u4F60\u600E\u9EBC\u53EF\u4EE5\u9032\u4F86\uFF01","\u6CE1\u5B8C\u6FA1\u624D\u6709\u4E7E\u6DE8\u7684\u9748\u611F\u3002","\u624B\u6307\u6CE1\u76BA\u4E86\uFF0C\u6309\u4E0D\u4E86\u87A2\u5E55\u3002","\u6C34\u9084\u71B1\u8457\uFF0C\u7B49\u5B83\u6DBC\u4E86\u518D\u8AAA\u3002"],dance:["\u6211\u5728\u62CD\u5F71\u7247\uFF0C\u4E0D\u8981\u5165\u93E1\uFF01","\u9019\u652F\u821E\u5C31\u662F\u6211\u7684\u81EA\u4ECB\u3002","\u7B49\u6211\u62CD\u5B8C\u9019\u500B\uFF0C\u9EDE\u95B1\u7387\u5F88\u91CD\u8981\u3002","\u4F60\u8981\u4E0D\u8981\u4E00\u8D77\u8DF3\uFF1F\u6211\u6A19\u4F60\u3002"],sleep:["\u6211\u5728\u51AC\u7720\uFF0C\u4E09\u6708\u518D\u4F86\u3002","\u55EF\u2026\u2026\u518D\u4E94\u5206\u9418\u2026\u2026","\u724C\u5B50\u5BEB\u4E86\uFF0C\u8ACB\u52FF\u6253\u64FE\u3002","\u6211\u5922\u5230\u6211\u4EA4\u4E86\uFF0C\u7B97\u4E0D\u7B97\uFF1F"],gym:["\u5148\u7DF4\u58EF\uFF0C\u81EA\u4ECB\u7167\u7247\u624D\u597D\u770B\u3002","\u505A\u5B8C\u9019\u7D44\u5C31\u4EA4\uFF0C\u9084\u6709\u4E5D\u5341\u7D44\u3002","\u6211\u624B\u81C2\u5F88\u75E0\uFF0C\u4E0D\u80FD\u6253\u5B57\u3002","\u4F60\u5148\u5E6B\u6211\u6276\u4E00\u4E0B\u69D3\u9234\u3002"]},xm=["\u597D\uFF0C\u6211\u6703\u8D95\u5FEB\u4EA4\u5566\uFF01","\u660E\u5929\uFF0C\u660E\u5929\u4E00\u5B9A\u4EA4\uFF01","\u4E0D\u662F\u554A\uFF0C\u6211\u771F\u7684\u6709\u5728\u5BEB\uFF01","\u518D\u7D66\u6211\u4E94\u5206\u9418\uFF01","\u5148\u8B93\u6211\u904E\u5B8C\u5E74\u5566\uFF01","\u6211\u6A94\u6848\u5728\u53E6\u4E00\u53F0\u96FB\u8166\uFF01","\u6211\u5728\u60F3\u8981\u600E\u9EBC\u4ECB\u7D39\u81EA\u5DF1\uFF01","\u525B\u525B\u624B\u6A5F\u6C92\u96FB\uFF01","\u6211\u4EE5\u70BA\u622A\u6B62\u65E5\u662F\u660E\u5E74\uFF01","\u4F60\u5148\u56DE\u53BB\uFF0C\u6211\u7B49\u7B49\u50B3\u7D66\u4F60\uFF01","\u6211\u5BEB\u597D\u4E86\uFF0C\u53EA\u662F\u9084\u6C92\u5B58\uFF01","\u6211\u5BEB\u4E86\u4E09\u500B\u5B57\uFF0C\u7B97\u6709\u9032\u5EA6\u5427\uFF01","\u6211\u7684\u81EA\u4ECB\u592A\u9577\uFF0C\u6B63\u5728\u7E2E\u77ED\uFF01","\u6211\u7684\u81EA\u4ECB\u592A\u77ED\uFF0C\u6B63\u5728\u52A0\u9577\uFF01","\u6211\u5728\u7B49\u4E00\u500B\u597D\u65E5\u5B50\u4EA4\uFF01","\u4ECA\u5929\u65E5\u5B50\u4E0D\u597D\uFF0C\u4E0D\u5B9C\u4EA4\u4EF6\uFF01","\u8868\u55AE\u597D\u50CF\u58DE\u4E86\uFF0C\u4F60\u8981\u4E0D\u8981\u770B\u4E00\u4E0B\uFF01","\u7DB2\u8DEF\u65B7\u4E86\uFF0C\u771F\u7684\u65B7\u4E86\uFF01","\u6211\u5BB6\u7684\u718A\u628A\u6A94\u6848\u5403\u6389\u4E86\uFF01","\u7B49\u7B49\uFF0C\u6211\u5C31\u662F\u718A\uFF01","\u6211\u7167\u7247\u9084\u6C92\u62CD\uFF0C\u6C92\u6709\u71C8\u5149\uFF01","\u6211\u6BDB\u9084\u6C92\u68B3\uFF0C\u4E0D\u80FD\u62CD\u7167\uFF01","\u773C\u93E1\u8D77\u9727\uFF0C\u6211\u770B\u4E0D\u5230\u8868\u55AE\uFF01","\u6211\u6253\u5B57\u5F88\u6162\uFF0C\u6211\u53EA\u6709\u718A\u638C\uFF01","\u9375\u76E4\u592A\u5C0F\uFF0C\u4E00\u6B21\u6309\u5230\u516D\u500B\u9375\uFF01","\u6211\u5361\u5728\u7B2C\u4E00\u500B\u5B57\uFF01","\u4F60\u50AC\u6211\uFF0C\u6211\u6703\u7DCA\u5F35\uFF0C\u66F4\u5BEB\u4E0D\u51FA\u4F86\uFF01","\u6211\u9700\u8981\u4E00\u9EDE\u7A7A\u9593\uFF01","\u5225\u958B\u69CD\uFF0C\u6211\u5728\u919E\u91C0\uFF01","\u6211\u5728\u5BEB\u4E86\uFF0C\u6211\u5728\u5FC3\u88E1\u5BEB\u4E86\uFF01","\u6211\u6628\u5929\u5922\u5230\u6211\u4EA4\u4E86\uFF01","\u6211\u6709\u4EA4\u554A\uFF0C\u4F60\u6C92\u6536\u5230\u55CE\uFF1F","\u6211\u50B3\u932F\u7FA4\u7D44\u4E86\u5566\uFF01","\u53EF\u4EE5\u7528\u53E3\u8FF0\u7684\u55CE\uFF1F","\u53EF\u4EE5\u5148\u4EA4\u4E00\u534A\u55CE\uFF1F","\u53EF\u4EE5\u7528\u756B\u7684\u55CE\uFF1F","\u4E0D\u7136\u4F60\u5E6B\u6211\u5BEB\u597D\u4E86\uFF01","\u5927\u5BB6\u4E0D\u662F\u90FD\u8A8D\u8B58\u6211\u55CE\uFF0C\u9084\u8981\u4ECB\u7D39\uFF1F","\u6211\u662F\u4E00\u500B\u795E\u7955\u7684\u4EBA\uFF01","\u6211\u51AC\u7720\u5230\u4E09\u6708\uFF0C\u4E09\u6708\u518D\u8AAA\uFF01"],_m=["\u597D\u75DB\uFF01\u6211\u5BEB\uFF0C\u6211\u5BEB\uFF01","\u90A3\u662F\u6211\u65B0\u8CB7\u7684\u773C\u93E1\uFF01","\u6253\u5230\u6211\u7684\u53EF\u6A02\u4E86\uFF01","\u53EF\u4EE5\u4E0D\u8981\u6253\u81C9\u55CE\uFF1F","\u4F60\u8A8D\u771F\u7684\u55CE\uFF1F","\u6211\u8981\u8DDF\u5927\u5BB6\u8AAA\u4F60\u6253\u6211\uFF01","\u9019\u662F\u6211\u6700\u597D\u770B\u7684\u90A3\u64AE\u6BDB\uFF01","\u518D\u6253\u6211\u5C31\u771F\u7684\u4E0D\u5BEB\u4E86\uFF01","\u6709\u8A71\u597D\u597D\u8AAA\uFF01","\u6211\u76AE\u5F88\u539A\uFF0C\u4F60\u6162\u6162\u6253\u3002","\u7662\u7662\u7684\u3002","\u525B\u525B\u90A3\u767C\u4E0D\u7B97\uFF01","\u6211\u672C\u4F86\u8981\u5BEB\u4E86\uFF0C\u73FE\u5728\u624B\u75DB\uFF01","\u4F60\u6E96\u982D\u4E0D\u932F\uFF0C\u8981\u4E0D\u8981\u4E00\u8D77\u73A9\u672C\uFF1F"],ld=["\u6211\u5148\u8D70\u4E86\uFF0C\u665A\u9EDE\u50B3\u7D66\u4F60\uFF01","\u6536\u5230\uFF0C\u6211\u8655\u7406\u4E00\u4E0B\uFF01","\u6211\u73FE\u5728\u5C31\u56DE\u5BB6\u5BEB\uFF01","\u597D\u5566\u597D\u5566\uFF0C\u4ECA\u5929\u4E00\u5B9A\u4EA4\uFF01","\u6211\u5011\u4E0B\u6B21\u518D\u804A\uFF01","\u6211\u5148\u53BB\u5FD9\uFF0C\u4FDD\u6301\u806F\u7D61\uFF01","\u6211\u9019\u5C31\u53BB\u627E\u9748\u611F\uFF01","\u6709\u4E8B\u8ACB\u7559\u8A00\uFF0C\u6211\u6703\u5DF2\u8B80\uFF01","\u4F60\u8FFD\u4E0D\u5230\u6211\u7684\uFF0C\u622A\u6B62\u65E5\u4E5F\u4E00\u6A23\uFF01","\u6211\u53BB\u8CB7\u53EF\u6A02\uFF0C\u99AC\u4E0A\u56DE\u4F86\uFF01","\u4EA4\u4EF6\u8DDF\u6211\uFF0C\u4F60\u53EA\u80FD\u8FFD\u5230\u4E00\u500B\uFF01","\u63B0\u63B0\uFF0C\u65B0\u5E74\u5FEB\u6A02\uFF01"],vm=["\u4F86\u4EBA\u554A\uFF0C\u4FDD\u8B77\u6211\uFF01","\u5144\u5F1F\u5011\uFF0C\u64CB\u4F4F\u4ED6\uFF01","\u6211\u6709\u8ACB\u4FDD\u9463\uFF0C\u4F60\u6C92\u60F3\u5230\u5427\uFF01","\u85AA\u6C34\u6211\u51FA\uFF0C\u5FEB\u4E0A\uFF01","\u64CB\u4E94\u5206\u9418\u5C31\u597D\uFF0C\u6211\u53BB\u5BEB\uFF01"],ym=["\u6211\u53EA\u662F\u4F86\u6253\u5DE5\u7684\u3002","\u4ED6\u9084\u6B20\u6211\u4E0A\u500B\u6708\u85AA\u6C34\u3002","\u8001\u95C6\u8AAA\u4ECA\u5929\u53EA\u8981\u7AD9\u8457\u3002","\u5176\u5BE6\u6211\u4E5F\u60F3\u770B\u4ED6\u7684\u81EA\u4ECB\u3002","\u6211\u81EA\u4ECB\u65E9\u5C31\u4EA4\u4E86\u3002","\u4E0B\u73ED\u4E86\uFF0C\u63B0\u63B0\u3002"],Mm=["\u9019\u662F\u4EC0\u9EBC\uFF01\u653E\u958B\u6211\uFF01","\u55E1\u55E1\uFF0C\u6211\u5011\u4E0D\u662F\u670B\u53CB\u55CE\uFF01","\u6211\u6700\u597D\u770B\u7684\u6BDB\u90FD\u88AB\u9ECF\u4F4F\u4E86\uFF01","\u9019\u662F\u51B0\u7BB1\u4E0A\u90A3\u6372\u81A0\u5E36\uFF01","\u6211\u88AB\u7D81\u8457\uFF0C\u66F4\u4E0D\u80FD\u6253\u5B57\u4E86\uFF01"],cd={pop:"\u6211\u525B\u525B\u5403\u592A\u98FD\u4E86\uFF01",hop:"\u7D81\u4F4F\u8173\u53C8\u600E\u6A23\uFF0C\u6211\u6703\u8DF3\uFF01",drill:"\u6211\u5730\u5E95\u4E0B\u6709\u7D04\uFF0C\u5148\u8D70\u4E86\uFF01",roll:"\u6211\u7528\u6EFE\u7684\uFF0C\u8B1D\u8B1D\u4F60\u5E6B\u6211\u6372\u597D\uFF01"};var ce=i=>document.querySelector(i),vd=matchMedia("(pointer:coarse)").matches,bM=vd,Ve=(i,t,e)=>Math.min(e,Math.max(t,i)),ve=(i=0,t=0,e=0)=>new D(i,t,e),we=(i,t)=>i+Math.random()*(t-i),ch=i=>i[Math.random()*i.length|0],Im="\u6797\u6BD4\u723E",TM="#8a5632",Bi;try{Bi=new Hc({canvas:ce("canvas"),antialias:!0,powerPreference:"high-performance"})}catch(i){throw document.body.classList.add("nogl"),i}Bi.toneMapping=ja;Bi.toneMappingExposure=1.55;var Pe=new Aa;Pe.fog=new wa("#0a1720",.02);var Ie=new cn(75,1,.05,3200);Ie.rotation.order="YXZ";Pe.add(Ie);Pe.add(new qa("#86acd0","#2a3a2c",1.7));var Pm=new Ja("#b4d0f2",2.3);Pm.position.set(-20,40,-90);Pe.add(Pm);var ta=new Za("#ffedc8",150,60,.62,.8,1.45);ta.position.set(.25,-.2,0);Ie.add(ta,ta.target);ta.target.position.set(0,-.05,-1);var Mo=new Gr("#ffb45a",0,16,1.6);Mo.position.set(.2,-.1,-1);Ie.add(Mo);var gd=nm(Pe,bM),qe=om(Pe),Yn=new Gr("#fff",0,20,1.4);Pe.add(Yn);var So=Math.min(devicePixelRatio||1,2),Sm=Math.min(So,1.1),Ui=So,go=So;function bo(){let i=innerWidth,t=innerHeight;Bi.setPixelRatio(Ui),Bi.setSize(i,t,!1),Ie.aspect=i/t,gd.fly.material.uniforms.uP.value=t*Ui*.6,Qr=i<t?82:68,Ie.fov=Qr,Ie.updateProjectionMatrix(),ss.position.x=i<t?.13:.24,ss.scale.setScalar(i<t?.74:1)}var Xe=new oe,Fi=new oe;Pe.add(Xe);Xe.add(Fi);{let i=(p,u={})=>new en({color:p,roughness:.6,metalness:.4,side:Ue,...u}),t=new X(new Ke(1.7,1.7,9,28,1,!0).rotateX(1.571),i("#4b5450"));t.position.set(0,.2,2.6),Fi.add(t);for(let p=0;p<8;p++){let u=new X(new Wn(1.62,.06,6,28),i("#6f7a74"));u.position.set(0,.2,-1.7+p*1.15),Fi.add(u)}let e=new X(new ye(2.9,.08,9),i("#2e3431"));e.position.set(0,-1.02,2.6),Fi.add(e);let n=new X(new ye(2.5,.08,1.7),i("#3a423e"));n.position.set(0,-1.28,-2.6),n.rotation.x=.32,Fi.add(n);for(let p of[1,-1]){let u=new X(new ye(.5,.08,7),i("#7a1c18"));u.position.set(p*1.2,-.55,3),Fi.add(u);let d=new X(new ye(.09,.02,5),new Ze({color:"#c99a2e"}));d.position.set(p*.75,-.97,.2),Fi.add(d)}let s=new X(new Hn(.09,12,8),new Ze({color:"#ff3b22"}));s.position.set(0,1.62,-1.5),Fi.add(s),Xe.lamp=s;let r=new oe,a=i("#39423f"),o=new X(new Zi(1.78,15,8,18).rotateX(1.571),a);o.position.z=9;let l=new X(new ye(27,.25,2.8),a);l.position.set(0,1.4,8);let c=new X(new ye(.25,4,2.2),a);c.position.set(0,3,1);let h=new X(new ye(9,.2,1.6),a);h.position.set(0,4.6,.8),r.add(o,l,c,h),[[-13.5,"#ff3020"],[13.5,"#30ff70"]].forEach(([p,u])=>{let d=dn(u,3,.9);d.position.set(p,1.4,8),r.add(d)}),r.visible=!1,Xe.add(r),Xe.out=r}var yd=new oe;Pe.add(yd);{let i=Ge(256,128,t=>{for(let e=0;e<46;e++){let n=we(50,206),s=we(45,85),r=we(14,42),a=t.createRadialGradient(n,s,0,n,s,r);a.addColorStop(0,"rgba(255,255,255,.17)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,256,128)}});for(let t=0;t<46;t++){let e=new ui(new ei({map:i,color:"#8ea6bd",transparent:!0,depthWrite:!1,opacity:we(.3,.6),fog:!1})),n=we(90,220);e.scale.set(n,n*.42,1),e.position.set(we(-420,420),we(215,300),we(-520,260)),yd.add(e)}}var is=new oe;Ie.add(is);{let i=new Hn(4.2,20,9,0,6.284,0,1.15),t=i.attributes.position,e=[];for(let a=0;a<t.count;a++){let o=Math.atan2(t.getZ(a),t.getX(a)),l=Math.floor((o+3.1416)/6.2832*10)%2,c=new Zt(l?"#a4201a":"#e2c37c");e.push(c.r,c.g,c.b)}i.setAttribute("color",new qt(e,3));let n=new X(i,new Nn({vertexColors:!0,side:Ue,emissive:"#3a1410",emissiveIntensity:.5}));n.position.y=.9,is.add(n);let s=[];for(let a=0;a<16;a++){let o=a/16*6.283;s.push(Math.sign(Math.cos(o))*.62,-.5,.05,Math.cos(o)*3.85,2.65,Math.sin(o)*3.85)}let r=new Ee;r.setAttribute("position",new qt(s,3)),is.add(new Ca(r,new Hs({color:"#d8cfae"}))),is.visible=!1}var ni=new oe;Pe.add(ni);{let i=new en({color:"#20272a",roughness:.5}),t=new X(new Hn(1.3,16,12).scale(1,.95,1.7),i),e=new X(new Ke(.14,.34,4.4,8).rotateX(1.571),i);e.position.z=3.6;let n=new X(new ye(11,.04,.26),i);n.position.y=1.5,ni.add(t,e,n),ni.r=n;let s=new Ze({color:"#cfe2ff",transparent:!0,opacity:.055,blending:In,depthWrite:!1,side:Ue,fog:!1}),r=new X(new $i(6,44,24,1,!0).translate(0,-22,0),s);ni.add(r);let a=dn("#ff3020",1.6,.9);a.position.z=5.5,ni.add(a),ni.c=r}var Zn=[{n:"\u624B\u69CD",d:12,mag:12,cd:.2,rl:1.1,sp:.008,rc:.022,z:1.35},{n:"\u9730\u5F48\u69CD",d:8,mag:6,cd:.8,rl:1.9,sp:.055,rc:.075,pel:9,z:1.25},{n:"\u6B65\u69CD",d:20,mag:30,cd:.115,rl:1.7,sp:.011,rc:.017,auto:1,z:3.2,scope:1},{n:"\u6B66\u58EB\u5200",d:34,cd:.42,melee:1,z:1.1}],ss=new oe;Ie.add(ss);var xi=(()=>{let i=new en({color:"#23272a",roughness:.38,metalness:.75}),t=new en({color:"#6b3f20",roughness:.6}),e=new en({color:"#c9a45a",roughness:.3,metalness:.8}),n=new en({color:"#16130f",roughness:.8}),s=new en({map:Ge(256,64,d=>{d.fillStyle="#f4c20d",d.fillRect(0,0,256,64),d.fillStyle="#14100a";for(let f of[52,180])d.fillRect(f,0,24,64)}),roughness:.55}),r=(d,f,x,m,g,v,w,M,A=0)=>{let b=new X(new ye(v,w,M),f);return b.position.set(x,m,g),b.rotation.x=A,d.add(b),b},a=(d,f,x,m,g,v,w)=>{let M=new X(new Ke(v,v,w,14).rotateX(1.571),f);return M.position.set(x,m,g),d.add(M),M},o=(d,f,x,m,g=1)=>{let v=new X(new Hn(.052,14,10).scale(1,.85,1.25),n);v.position.set(f,x,m);let w=new X(new Ke(.036,.046,.42,14).rotateX(1.05),s);w.position.set(f+g*.03,x-.115,m+.2),d.add(v,w);for(let M=0;M<4;M++){let A=new X(new Zi(.012,.045,3,6).rotateZ(1.571),n);A.position.set(f-g*.03,x+.028-M*.02,m-.03),d.add(A)}},l=new oe;r(l,i,0,0,-.08,.042,.05,.26),r(l,i,0,-.035,-.05,.036,.03,.2),r(l,t,0,-.105,.035,.038,.14,.055,.25),r(l,e,0,.03,-.19,.008,.014,.012),a(l,i,0,.002,-.215,.012,.03),o(l,0,-.1,.05),l.tip=-.24;let c=new oe;a(c,i,0,.015,-.36,.019,.62),a(c,i,0,-.027,-.32,.018,.5),r(c,t,0,-.03,-.28,.056,.056,.2),r(c,i,0,-.005,0,.05,.08,.2),r(c,t,0,-.05,.2,.044,.09,.26,-.18),r(c,e,0,.04,-.66,.008,.012,.01),o(c,0,-.07,.07),o(c,-.01,-.065,-.28,-1),c.tip=-.68;let h=new oe;r(h,i,0,0,-.05,.05,.075,.34),a(h,i,0,.008,-.42,.013,.42),r(h,t,0,-.004,-.3,.05,.055,.22),r(h,i,0,-.1,-.08,.034,.15,.065,-.22),r(h,t,0,-.075,.09,.036,.12,.05,.35),r(h,t,0,-.03,.24,.042,.085,.24,-.08),a(h,i,0,.078,-.05,.024,.2),a(h,e,0,.078,-.155,.027,.014),r(h,i,0,.05,-.05,.014,.03,.08),o(h,0,-.075,.11),o(h,-.01,-.05,-.28,-1),h.tip=-.64;let p=new oe,u=new en({color:"#eef3f7",roughness:.12,metalness:.95,emissive:"#5a6670",emissiveIntensity:.35});{let f=[],x=[];for(let g=0;g<=14;g++){let v=g/14,w=-.1-v*.95,M=v*v*.11,A=.034*(1-Math.pow(v,14));if(f.push(.004,M,w,-.004,M,w,0,M-A,w),g<14){let b=g*3;for(let[_,T]of[[0,1],[1,2],[2,0]])x.push(b+_,b+T,b+_+3,b+T,b+T+3,b+_+3)}}let m=new Ee;m.setAttribute("position",new qt(f,3)),m.setIndex(x),m.computeVertexNormals(),u.side=Ue,p.add(new X(m,u))}a(p,e,0,-.015,-.09,.045,.012);{let d=new X(new Ke(.019,.021,.3,12).rotateX(1.571),new en({map:Ge(64,128,f=>{f.fillStyle="#14100a",f.fillRect(0,0,64,128),f.fillStyle="#ffd21f";for(let x=0;x<6;x++)for(let m of[0,32])f.beginPath(),f.moveTo(m+16,x*22),f.lineTo(m+25,x*22+11),f.lineTo(m+16,x*22+22),f.lineTo(m+7,x*22+11),f.fill()}),roughness:.7}));d.position.set(0,-.015,.07),p.add(d)}return o(p,0,-.03,.02),o(p,0,-.03,.15,-1),p.tip=-.9,[l,c,h,p].forEach(d=>{d.visible=!1,ss.add(d),d.traverse(f=>{f.isMesh&&(f.renderOrder=3)})}),[l,c,h,p]})(),ir=dn("#ffd890",.5,1);ir.visible=!1;ss.add(ir);var xd=[...Array(46)].map(()=>{let i=dn("#fff",1,1);return i.visible=!1,Pe.add(i),i.v=ve(),i.t=0,i}),wM=0;function Dn(i,t,e,n={}){for(let s=0;s<e;s++){let r=xd[wM++%xd.length];r.visible=!0,r.material.color.set(t),r.material.blending=n.solid?Ai:In,r.position.copy(i).add(ve(we(-1,1),we(-1,1),we(-1,1)).multiplyScalar(n.r||.1)),r.v.set(we(-1,1),we(-.3,1),we(-1,1)).multiplyScalar(n.v||2),n.dir&&r.v.add(n.dir),r.g=n.g??-5,r.l=r.t=we(.6,1)*(n.t||.5),r.k=n.s||.2,r.w=n.grow||0,r.o=n.o||.9}}var rs=new Nr(new Ee().setFromPoints([ve(),ve()]),new Hs({color:"#ffd58a",transparent:!0,blending:In}));rs.frustumCulled=!1;rs.visible=!1;Pe.add(rs);var AM=Ge(8,128,i=>{let t=i.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(1,"rgba(255,255,255,.75)"),i.fillStyle=t,i.fillRect(0,0,8,128)}),bm={4:"\u5C01\u9396\u81A0\u5E36"};function ah(i,t,e){if(e===3)return EM(i,t);let n=new oe,s=new X(new ye(1,.6,.66),new en({map:Ge(256,160,o=>{o.fillStyle="#7d1a15",o.fillRect(0,0,256,160),o.strokeStyle="#e2c37c",o.lineWidth=10,o.strokeRect(8,8,240,144),o.fillStyle="#ecd6a0",o.font=`900 ${bm[e]?48:56}px "Noto Serif TC",serif`,o.textAlign="center",o.fillText(bm[e]||Zn[e].n,128,100)}),roughness:.6}));s.position.y=.3;let r=new X(new Ke(.35,.35,15,14,1,!0),new Ze({map:AM,color:"#ffc968",transparent:!0,opacity:.5,blending:In,depthWrite:!1,side:Ue,fog:!1}));r.position.y=7.5;let a=dn("#ffc968",3.2,.35);return a.position.y=.6,n.add(s,r,a),n.position.set(i,ke(i,t)-.03,t),n.rotation.y=we(0,6),Pe.add(n),{g:n,x:i,z:t,k:e}}function EM(i,t){let e=new oe,n=new X(new Xs(.62,1),new Nn({color:"#69716b"}));n.scale.y=.6,n.position.y=.12;let s=xi[3].children[0].clone(),r=new oe;r.add(s,xi[3].children[1].clone(),xi[3].children[2].clone()),r.rotation.x=-1.571+.12,r.position.y=1.25,r.scale.setScalar(1.15);let a=dn("#ffe680",2.2,.4);a.position.y=1.1;let o=new Je;return e.add(n,o,a,r),r.traverse(l=>l.renderOrder=0),e.position.set(i,ke(i,t),t),Pe.add(e),{g:e,x:i,z:t,k:3,h:r}}var Es=[],jt=Kc(TM,{shells:vd?11:14}),oh=new X(new ps(.95,20).rotateX(-1.571),new Ze({map:id(),color:"#000",transparent:!0,opacity:.65,depthWrite:!1}));Pe.add(jt.B,oh);var nh={},RM=[["#4a4a4e","#a9a49b"],["#6d4a30","#b98f60"],["#2b2624","#7d5f43"],["#8a6b45","#d8bd8c"]],Cs=RM.map(([i,t])=>{let e=Kc(i,{suit:1,shades:1,noGlass:1,muz:t});return e.B.scale.setScalar(.86),e.B.visible=!1,Pe.add(e.B),{b:e,p:ve(),st:"off",t:0,hp:0,cd:0,r:0,v:ve()}}),Qe=sm();Qe.visible=!1;Pe.add(Qe);var Lm=rm(),ii=am(Lm);ii.visible=!1;jt.B.add(ii);var gi=new X(new hn(1,1).rotateY(1.571),Lm);gi.frustumCulled=!1;gi.visible=!1;Pe.add(gi);var Tm={fish:["\u6293\u9B5A","\u4ED6\u6709\u6642\u9593\u6293\u9B5A\uFF0C\u6C92\u6642\u9593\u4EA4\u4ECB\u7D39\u3002"],board:["\u8DDF\u670B\u53CB\u73A9\u672C","\u4ED6\u6709\u6642\u9593\u73A9\u672C\uFF0C\u6C92\u6642\u9593\u4EA4\u4ECB\u7D39\u3002"],cola:["\u8EBA\u8457\u559D\u53EF\u6A02","\u4ED6\u6709\u6642\u9593\u8EBA\u8457\uFF0C\u6C92\u6642\u9593\u4EA4\u4ECB\u7D39\u3002"],phone:["\u6ED1\u624B\u6A5F","\u8A0A\u606F\u4ED6\u90FD\u770B\u5230\u4E86\uFF0C\u5C31\u662F\u4E0D\u56DE\u3002"],pizza:["\u5403\u62AB\u85A9","\u4ED6\u6709\u6642\u9593\u5403\u62AB\u85A9\uFF0C\u6C92\u6642\u9593\u4EA4\u4ECB\u7D39\u3002"],fridge:["\u958B\u51B0\u7BB1\u62FF\u53EF\u6A02","\u51B0\u7BB1\u90FD\u5C01\u4E86\uFF0C\u4ED6\u9084\u662F\u6253\u5F97\u958B\u3002"],sing:["\u958B\u6F14\u5531\u6703","\u4ED6\u5531\u5F97\u51FA\u6574\u9996\u6B4C\uFF0C\u5BEB\u4E0D\u51FA\u4E00\u53E5\u4ECB\u7D39\u3002"],game:["\u6253\u96FB\u52D5","\u7B49\u7D1A 99\uFF0C\u81EA\u4ECB\u9032\u5EA6 0\u3002"],bath:["\u6CE1\u6FA1","\u4ED6\u6709\u6642\u9593\u6CE1\u6FA1\uFF0C\u6C92\u6642\u9593\u4EA4\u4ECB\u7D39\u3002"],dance:["\u62CD\u8DF3\u821E\u5F71\u7247","\u4ED6\u6709\u6642\u9593\u62CD\u5F71\u7247\uFF0C\u6C92\u6642\u9593\u62CD\u81EA\u4ECB\u7167\u3002"],sleep:["\u51AC\u7720","\u4ECA\u5929\u8DE8\u5E74\uFF0C\u4ED6\u5728\u7761\u89BA\u3002"],gym:["\u8209\u91CD","\u8209\u5F97\u8D77\u4E00\u767E\u516C\u65A4\uFF0C\u8209\u4E0D\u8D77\u4E00\u652F\u7B46\u3002"]},tt={},Qr=70,dt=ve(),$e=ve(),nn=0,Oi=0,xo=0,Kr=0,Te="title",mi=0,On=!1,vo=70,Fn={},ea={x:0,y:0},as=!1,jr=!1,hd=i=>{i=[...i];for(let t=i.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[i[t],i[e]]=[i[e],i[t]]}return i},ud=[];function CM(){let i=hd(Object.keys(qe)).sort((n,s)=>ud.includes(n)-ud.includes(s)),t=hd(i.slice(0,6)),e=hd(Zc);ud=t;for(let n in qe)qe[n].on=0,qe[n].g.visible=!1;return t.forEach((n,s)=>{if(n==="fish"){let r=ch(ed);qe.fish.put(qn(r),r)}else qe[n].put(e[s][0],e[s][1],we(0,6.283))}),t}function Dm(){Cs.forEach(i=>{i.st="off",i.b.B.visible=!1}),Qe.visible=gi.visible=ii.visible=!1,jt.B.scale.setScalar(1),ce("#call").hidden=!0,tt={slots:[null,null,null,null],cur:-1,cd:0,rl:0,shots:0,hits:0,head:0,dmg:0,found:0,excuse:[],colas:0,t:0,order:CM(),men:0,tape:0,cap:0,shake:0},Es.forEach(i=>Pe.remove(i.g)),Es=[],xi.forEach(i=>i.visible=!1),hh(0),jt.B.visible=!0,ce("#slots").innerHTML="",Ao()}function Nm(i){Object.values(nh).forEach(t=>t.forEach(e=>e.visible=!1)),nh[i]||(nh[i]=Object.entries((qe[i]||{}).prop||{}).map(([t,e])=>((jt[t].hand||jt[t]).add(e),e))),nh[i].forEach(t=>t.visible=!0)}var I={k:"fish",st:"idle",t:0,hp:100,p:ve(),r:0};function hh(i){let t=tt.order[i],e=qe[t];Object.assign(I,{k:t,st:"idle",t:0,hp:100,seen:!1,i}),I.p.copy(e.bear),I.r=e.face,Nm(t);let[n,s]=e.light;Yn.color.set(n),Yn.base=s*.95,Yn.position.copy(e.lamp),ii.visible=!1,jt.B.scale.setScalar(1),jt.rest(),jt.B.position.copy(I.p),jt.B.rotation.set(0,I.r,0)}var Rs=()=>{let i=I.p.distanceTo(dt),t=Math.atan2(I.p.x-dt.x,-(I.p.z-dt.z))+nn;return[Ve(1.15-i/46,0,1),Math.sin(t)*.8]},lh=0,uh=(i,t,e=3.2)=>{let n=ce("#sub");n.innerHTML=i?`<b>${i}</b>${t}`:t,n.className="hud on"+(i?" say":""),lh=e},Bn=(i,t,e=3.4)=>{let n=ce("#toast");n.innerHTML=`<b>${i}</b>${t?`<span>${t}</span>`:""}`,n.className="hud on",clearTimeout(Bn.t),Bn.t=setTimeout(()=>n.className="hud",e*1e3)};function es(i,t){uh(Im,"\u300C"+i+"\u300D",3.4);let[e,n]=Rs();_e.talk(Math.max(.35,e),n,Math.min(12,i.length)),t&&!tt.excuse.includes(i)&&tt.excuse.push(i)}function dh(i){I.st==="idle"&&(I.st="alert",I.t=0,tt.found++,_e.alert(),_e.growl(.7,Rs()[1]),Bn("\u4ED6\u767C\u73FE\u4F60\u4E86\uFF0C\u5FEB\u958B\u69CD\uFF01"),es(Ps(gm[I.k]),1),ce("#hp").classList.add("on"),Is.visible=!0)}var Is=new ui(new ei({map:Ge(64,96,i=>{i.fillStyle="#ffd24d",i.strokeStyle="#5a0d08",i.lineWidth=8,i.font="900 88px sans-serif",i.textAlign="center",i.strokeText("!",32,80),i.fillText("!",32,80)}),depthWrite:!1,transparent:!0}));Is.scale.set(.5,.75,1);Is.visible=!1;Pe.add(Is);var yo=new Set;try{yo=new Set(JSON.parse(localStorage.getItem("mg-hunt-told")||"[]"))}catch{}var Ps=i=>{let t=i.filter(n=>!yo.has(n));t.length||(i.forEach(n=>yo.delete(n)),t=i);let e=ch(t);yo.add(e);try{localStorage.setItem("mg-hunt-told",JSON.stringify([...yo]))}catch{}return e},wm=()=>Ps(xm);function Um(){eh(2),I.st="run",I.t=0,I.said=I.drank=I.slow=0,Nm("none");let i=Math.atan2(I.p.x-dt.x,I.p.z-dt.z);I.dir=i+we(-.5,.5),I.y0=0}function ts(){I.st="rocket",I.t=I.fz=0,tt.colas++,Is.visible=!1;let i=Rs()[1];_e.gulp(.9,i),Bn("\u4ED6\u704C\u4E86\u4E00\u53E3\u53EF\u6A02\uFF0C\u9AD4\u529B\u5168\u6EFF",""),I.hp=100,ts.c||(ts.c=Qi(),jt.aR.hand.add(ts.c),ts.c.position.set(0,-.05,.05)),ts.c.visible=!0}function IM(){let i=Rs();_e.poof(.9,i[1]),Dn(I.p.clone().add(ve(0,1,0)),"#b9c4cc",22,{solid:1,r:.8,v:1.6,g:.4,t:1.9,s:1.7,grow:2,o:.55}),Md()}function Md(){Cs.forEach(i=>{i.st==="on"&&(i.st="off",i.b.B.visible=!1,Dn(i.p.clone().add(ve(0,1,0)),"#b9c4cc",7,{solid:1,r:.5,v:1.3,g:.4,t:1.2,s:1.1,grow:1.5,o:.5}))}),To(),eh(1),I.st="gone",I.t=0,jt.B.visible=!1,Is.visible=!1,ts.c&&(ts.c.visible=!1),ce("#hp").classList.remove("on"),tt.excuse.length,tt.found>=tt.order.length?I.last=1:Bn(`\u4ED6\u53C8\u9003\u8D70\u4E86\uFF08\u7B2C ${tt.found} \u6B21\uFF09`,"\u8DDF\u8457\u4E0A\u65B9\u7684\u718A\u638C\uFF0C\u53BB\u4E0B\u4E00\u500B\u5730\u65B9\u627E\u4ED6\u3002",4)}function PM(i){let t=qe[I.k],e=Math.hypot(I.p.x-dt.x,I.p.z-dt.z);I.t+=i;let n=jt.B;for(let a of tt.order){let o=Math.hypot(qe[a].x-dt.x,qe[a].z-dt.z)<58;qe[a].g.visible=o,o&&qe[a].amb&&qe[a].amb(Oe.value,I.k===a&&I.st==="idle")}let s=I.st==="idle"||I.st==="alert";if(!s&&I.st!=="gone"&&(Yn.color.set("#ffe9c8"),Yn.base=I.st==="run"?9:15,Yn.position.set(n.position.x+(dt.x-I.p.x)*.12,n.position.y+2.7,n.position.z+(dt.z-I.p.z)*.12)),Yn.intensity+=((Yn.base||0)*(t.flick?.85+.15*Math.sin(Oe.value*17)*Math.sin(Oe.value*7):1)-Yn.intensity)*.3,s)n.position.copy(I.p),n.rotation.y=I.r,t.pose(jt,Oe.value),I.st==="idle"?(UM(i),Te==="play"&&tt.t>1&&(!I.seen&&e<26&&Math.abs(rr(Math.atan2(I.p.x-dt.x,-(I.p.z-dt.z))+nn))<.5&&(I.seen=1,_e.pick(),Bn(`\u767C\u73FE${Im}\uFF1A${Tm[I.k][0]}`,Tm[I.k][1],4.5)),e<8.5&&dh())):(Is.position.set(I.p.x,I.p.y+2.75,I.p.z),jt.head.rotation.y=Ve(rr(Math.atan2(dt.x-I.p.x,dt.z-I.p.z)-I.r),-1.2,1.2),I.t>1.5&&(Is.visible=!1,Um(),tt.found>1&&Fm()));else if(I.st==="run"){I.slow=(I.slow||0)-i;let a=I.t<.4?3:I.slow>0?3.2:7.9,o=I.dir+Math.sin(I.t*2.1)*.55,l=le-7;I.p.x>l&&(o=-1.571),I.p.x<-l&&(o=1.571),I.p.z>l&&(o=3.1416),I.p.z<-l&&(o=0),Math.max(Math.abs(I.p.x),Math.abs(I.p.z))>l&&(I.dir=o),I.r+=rr(o-I.r)*Math.min(1,i*7),I.p.x+=Math.sin(I.r)*a*i,I.p.z+=Math.cos(I.r)*a*i,na(I.p,.55);let c=Math.max(ke(I.p.x,I.p.z),Sn-.5);if(I.p.y+=(c-I.p.y)*Math.min(1,i*14),jt.run(I.t),n.position.copy(I.p),n.rotation.y=I.r,I.stp=(I.stp||0)+i,I.stp>.21){I.stp=0;let[h,p]=Rs();c<Sn-.2&&_e.splash(h,p),Dn(I.p.clone(),c<Sn?"#9fc4d8":"#4c4a3a",2,{solid:1,r:.2,v:1.2,t:.5,s:.35,o:.4,g:-1})}!I.said&&I.t>1.6&&(I.said=1,es(wm(),1)),I.said===1&&I.t>5.4&&(I.said=2,es(wm(),1)),I.hp<=8&&I.t<9.5?(I.hp=100,I.drank=1,I.slow=1,tt.colas++,_e.gulp(.9,Rs()[1]),Bn("\u4ED6\u704C\u4E86\u4E00\u53E3\u53EF\u6A02\uFF0C\u9AD4\u529B\u5168\u6EFF","",2)):(I.hp<=8||I.t>11.5||e>46)&&(tt.found>=tt.order.length||I.drank||I.hp<=8?ts():(es(Ps(ld)),IM()))}else if(I.st==="rocket")if(jt.rest(),I.t<1.3)jt.aR.rotation.set(-2.15,0,.35),jt.head.rotation.x=-.45,jt.torso.rotation.x=-.12,n.position.x=I.p.x+Math.sin(I.t*50)*.02*I.t;else{let a=I.t-1.3;I.fz||(I.fz=1,_e.fizz(.9,Rs()[1]),es(Ps(ld),1));let o=a*a*7+a*2;n.position.set(I.p.x+Math.sin(a*5)*.4*a,I.p.y+o,I.p.z),n.rotation.y=I.r+a*4,jt.aL.rotation.set(-3,0,.3),jt.aR.rotation.set(-3,0,-.3),jt.lL.rotation.x=Math.sin(a*20)*.3,jt.lR.rotation.x=-Math.sin(a*20)*.3,Dn(n.position.clone().add(ve(0,.1,0)),ch(["#f3e2c4","#b8753a","#ffffff"]),2,{solid:1,r:.18,v:1.6,dir:ve(0,-7,0),g:-3,t:1.1,s:.75,grow:1.4,o:.85}),a>3.4&&(I.fz=0,Md())}else if(I.st==="tied"||I.st==="free")NM(i);else if(I.st==="gone"){if(I.last)I.t>1.6&&(I.last=0,qm());else if(I.t>2.2&&Te==="play"){let a=tt.found;hh(a),n.visible=!0}}let r=Math.max(ke(n.position.x,n.position.z),Sn)+.05;oh.visible=n.visible&&I.k!=="cola"||I.st==="run"||I.st==="tied",oh.position.set(n.position.x,r,n.position.z),oh.material.opacity=.6*Ve(1-(n.position.y-r)/8,0,1)}function Fm(){let i=Math.min(4,tt.found);es(Ps(vm),1),Bn("\u9ED1\u8863\u4EBA\u4F86\u4E86","\u6253\u5012\u4ED6\u5011\uFF0C\u6216\u7E5E\u904E\u53BB\u8FFD\u6BD4\u723E\u3002",2.6),Cs.slice(0,i).forEach((t,e)=>{let n=Math.atan2(dt.x-I.p.x,dt.z-I.p.z)+(e-(i-1)/2)*.75;t.p.set(I.p.x+Math.sin(n)*3.4,0,I.p.z+Math.cos(n)*3.4),na(t.p,.5),t.p.y=Math.max(ke(t.p.x,t.p.z),Sn-.5),Object.assign(t,{st:"on",t:-e*.12,hp:34,cd:.6,r:n}),t.v.set(0,0,0),t.b.B.visible=!0,t.b.B.rotation.set(0,n,0),Dn(t.p.clone().add(ve(0,1,0)),"#3a3f45",6,{solid:1,r:.4,v:1.6,g:.4,t:.8,s:1,grow:1.6,o:.6})})}function LM(i){Cs.forEach((t,e)=>{if(t.st==="off")return;t.t+=i;let n=t.b.B;if(t.st==="on"){let s=dt.x-t.p.x,r=dt.z-t.p.z,a=Math.hypot(s,r);t.r+=rr(Math.atan2(s,r)-t.r)*Math.min(1,i*6),t.cd-=i;let o=a>2.2?5.7:0;if(t.p.x+=Math.sin(t.r)*o*i,t.p.z+=Math.cos(t.r)*o*i,Cs.forEach(l=>{if(l!==t&&l.st==="on"){let c=t.p.x-l.p.x,h=t.p.z-l.p.z,p=Math.hypot(c,h);p<1.1&&p>.01&&(t.p.x+=c/p*i*2.4,t.p.z+=h/p*i*2.4)}}),na(t.p,.5),t.p.y+=(Math.max(ke(t.p.x,t.p.z),Sn-.5)-t.p.y)*Math.min(1,i*14),o?t.b.run(t.t):t.b.rest(),a<2.6){let l=Math.max(0,t.cd);t.b.aR.rotation.set(-1.5-Math.sin(Math.min(1,l*2)*3.14)*1.2,0,.2),t.cd<=0&&(t.cd=1.5,tt.shake=.5,tt.stun=.55,$e.x+=s/(a||1)*13,$e.z+=r/(a||1)*13,_e.land())}n.position.copy(t.p),n.rotation.set(0,t.r,0),t.t>16&&(t.st="off",n.visible=!1)}else{let s=Math.min(1,t.t/.4);n.rotation.x=-1.5*s*s,n.position.y=t.p.y+Math.sin(s*3.14)*.5+.25*s,t.t>1.5&&(t.st="off",n.visible=!1,Dn(t.p.clone().add(ve(0,.4,0)),"#8d969c",5,{solid:1,r:.5,v:1.2,g:.4,t:.8,s:.9,grow:1.4,o:.5}))}})}var Om=()=>Te==="play"&&tt.tape>0&&(I.st==="run"||I.st==="alert")&&!tt.bee&&Math.hypot(I.p.x-dt.x,I.p.z-dt.z)<26;function To(){let i=ce("#call");i.hidden=!(tt.tape>0),i.classList.toggle("on",!!Om())}function Sd(){if(!(!(tt.tape>0)||tt.bee)){if(!Om())return Bn("\u9084\u592A\u9060","\u7B49\u4ED6\u9003\u8DD1\u6642\uFF0C\u9760\u8FD1\u4E00\u9EDE\u518D\u53EB\u55E1\u55E1\u3002",2.4);tt.tape--,tt.bee={t:0,st:"in"},Qe.visible=!0,Qe.position.set(dt.x+Math.sin(nn+1.2)*9,dt.y+7,dt.z+Math.cos(nn+1.2)*9),Bn("\u55E1\u55E1\u4F86\u4E86","\u62C9\u597D\u81A0\u5E36\uFF0C\u6211\u5011\u4E00\u8D77\u6346\u4F4F\u4ED6\u3002",3),To(),I.slow=9}}function DM(i){let t=tt.bee;if(!t)return;t.t+=i,Qe.flap(Oe.value),fn("buzz",Ve(.5-Qe.position.distanceTo(dt)*.012,.1,.5));let e=sr.set(jt.B.position.x,jt.B.position.y+1.2,jt.B.position.z);if(t.st==="in"){let n=Qe.position.distanceTo(e);t.a=Math.atan2(Qe.position.x-e.x,Qe.position.z-e.z),Qe.position.addScaledVector(ve().copy(e).sub(Qe.position).normalize(),Math.min(n,i*Math.max(13,n*1.6))),Qe.lookAt(e),gi.visible=!0,(n<1.9||t.t>4)&&(t.st="wrap",t.t=0,Bm())}else if(t.st==="wrap"){let n=Math.min(1,t.t/2.1),s=t.a+n*6.283*4.5;Qe.position.set(e.x+Math.sin(s)*1.75,e.y-.75+n*1.5,e.z+Math.cos(s)*1.75),Qe.rotation.set(0,s+1.571,0),ii.draw(n),n>=1&&(t.st="hold",t.t=0,_e.pick())}else if(t.st==="hold"){let n=t.a+t.t*1.4;Qe.position.lerp(sr.clone().add(ve(Math.sin(n)*2,1.35+Math.sin(Oe.value*3)*.12,Math.cos(n)*2)),Math.min(1,i*4)),Qe.lookAt(dt),I.st!=="tied"&&(t.st="out",t.t=0,gi.visible=!1)}else Qe.position.y+=i*(1+t.t*6),Qe.position.x+=i*3,t.t>2&&(Qe.visible=!1,tt.bee=null,fn("buzz",0),To());if(gi.visible){let n=sr.set(-.16,-.26,-.7).applyMatrix4(Ie.matrixWorld).clone(),s=t.st==="in"||t.st==="wrap"?Qe.position:ve(jt.B.position.x,jt.B.position.y+1.3,jt.B.position.z);gi.position.copy(n).lerp(s,.5),gi.lookAt(s),gi.scale.set(1,.13,n.distanceTo(s))}}function Bm(){I.st="tied",I.t=0,I.hp=100,ii.visible=!0,ii.draw(0),es(Ps(Mm),1),ce("#hp").classList.add("on"),Bn("\u6346\u4F4F\u4E86\uFF01","\u8D81\u73FE\u5728\uFF0C\u76E1\u91CF\u6253\u3002",2.6)}function NM(i){let t=jt.B;if(I.st==="tied"){jt.rest(),jt.aL.rotation.set(.1,0,-.06),jt.aR.rotation.set(.1,0,.06);let r=Math.sin(I.t*9);if(jt.torso.rotation.z=r*.08,jt.head.rotation.set(-.1,Math.sin(I.t*6)*.4,0),jt.jaw.scale.setScalar(.8),I.r+=rr(Math.atan2(dt.x-I.p.x,dt.z-I.p.z)-I.r)*i*3,I.p.y=Math.max(ke(I.p.x,I.p.z),Sn-.5),t.position.set(I.p.x,I.p.y+Math.abs(Math.sin(I.t*7))*.12,I.p.z),t.rotation.set(0,I.r,r*.05),I.hp<12&&(I.hp=12),I.t>7.2){I.st="free",I.t=0,I.how=ch(Object.keys(cd)),es(cd[I.how],1),gi.visible=!1;let a=Math.atan2(I.p.x-dt.x,I.p.z-dt.z)+we(-.6,.6);I.dir=a}return}let e=I.t,n=I.p.y,s=2.6;if(I.how==="pop"){let r=Math.min(1,e/1.2);jt.rest(),jt.aL.rotation.z=.2+r*1.1,jt.aR.rotation.z=-.2-r*1.1;let a=e<1.2?1+r*r*.75+Math.sin(e*40)*.02:Math.max(1,1.75-(e-1.2)*4);if(t.scale.set(a,1+(a-1)*.35,a),e>=1.2&&ii.visible&&(ii.visible=!1,_e.poof(1,0),Dn(I.p.clone().add(ve(0,1.2,0)),"#ffd21f",22,{solid:1,r:.6,v:6,g:-7,t:1.4,s:.3})),e>1.7){t.scale.setScalar(1),I.st="run",I.t=6,I.drank=1,I.said=2,I.hp=60;return}return}if(I.how==="hop"){let a=Math.floor(e/.62),o=e%.62/.62,l=1.2+a*2.3;I.p.x+=Math.sin(I.dir)*i*(4+a*5),I.p.z+=Math.cos(I.dir)*i*(4+a*5),t.position.set(I.p.x,Math.max(n,ke(I.p.x,I.p.z))+Math.sin(o*3.14)*l,I.p.z),t.rotation.set(0,I.dir,0),t.scale.set(1,o<.12||o>.9?.75:1.1,1),o<i/.62*1.5&&_e.land(),s=3.1}else if(I.how==="drill"){let r=Math.max(0,e-.6);t.rotation.y=I.r+e*e*14,t.position.set(I.p.x,n-r*r*.95,I.p.z),e>.4&&Dn(I.p.clone().add(ve(0,.1,0)),"#5a4a32",2,{solid:1,r:.6,v:3.4,g:-9,t:.8,s:.4}),I.fz||(I.fz=1,_e.growl(.8,0)),s=2.5}else{let r=Math.min(1,e/.45);I.rl=(I.rl||0)+i*(e>.45?11:0);let a=e>.45?3+e*8:0;I.p.x+=Math.sin(I.dir)*a*i,I.p.z+=Math.cos(I.dir)*a*i,na(I.p,.8),I.p.y=Math.max(ke(I.p.x,I.p.z),Sn-.4),t.rotation.set(0,I.dir+1.571,0),jt.hip.rotation.set(0,0,0),t.rotation.order="YXZ",t.rotation.z=1.571*r,t.rotation.x=0,jt.hip.rotation.y=I.rl,t.position.set(I.p.x+Math.cos(t.rotation.y)*1.2*r,I.p.y+.55*r,I.p.z-Math.sin(t.rotation.y)*1.2*r),ii.rotation.y=I.rl,Math.random()<.4&&Dn(I.p.clone(),"#5a4a32",1,{solid:1,r:.4,v:1.6,t:.6,s:.45,o:.5}),s=2.9}e>s&&(t.rotation.set(0,0,0),t.scale.setScalar(1),ii.rotation.y=0,ii.visible=!1,I.rl=I.fz=0,I.how!=="drill"&&Dn(t.position.clone().add(ve(0,1,0)),"#b9c4cc",12,{solid:1,r:.6,v:1.6,g:.4,t:1.3,s:1.3,grow:1.6,o:.5}),Md())}var dd=0;function UM(i){if(dd-=i,dd>0)return;let[t,e]=Rs(),n=I.k;dd=we(.8,2),!(t<=0)&&(n==="fish"?_e.splash(t,e):n==="board"?Math.random()<.5?_e.laugh(t,e):_e.clink(t,e):n==="pizza"?_e.chew(t,e):n==="phone"?_e.clink(t*.7,e):n==="fridge"||n==="gym"?_e.clink(t,e):n==="sing"||n==="dance"?_e.sing(t,e):n==="game"?_e.beep(t,e):n==="sleep"?_e.snore(t,e):n==="bath"?_e.splash(t*.7,e):_e.gulp(t*.6,e))}var rr=i=>(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI);function na(i,t){for(let e of js(i.x,i.z)){let n=i.x-e.x,s=i.z-e.z,r=Math.hypot(n,s),a=e.r+t;r<a&&r>.001&&(i.x=e.x+n/r*a,i.z=e.z+s/r*a)}}var FM=()=>{for(let i of tt.order){let t=qe[i],e=t.b;if(!e)continue;let n=dt.x-t.x,s=dt.z-t.z,r=Math.hypot(n,s);r<e+.3&&r>.001&&(dt.x=t.x+n/r*(e+.3),dt.z=t.z+s/r*(e+.3))}},ih=new ds,sh=new jn,sr=ve(),Am=ve();function zm(){let i=Zn[tt.cur],t=tt.slots[tt.cur];if(!t||tt.rl>0||tt.cd>0)return;if(i.melee)return OM(i);if(t.n<=0){bd();return}t.n--,tt.cd=i.cd,tt.shots++,_e.shot(tt.cur),Kr=Math.min(Kr+i.rc*(On?.6:1),.16),nn+=we(-.3,.3)*i.rc,Mo.intensity=40,ir.visible=!(On&&i.scope),ir.position.set(xi[tt.cur].position.x,xi[tt.cur].position.y,xi[tt.cur].position.z+xi[tt.cur].tip),ir.scale.setScalar(we(.28,.5)),ir.material.rotation=we(0,6),I.st==="idle"&&I.p.distanceTo(dt)<60&&dh(1);let e=0,n=0,s=new Map,r=$e.length()>1?1.5:1;Ie.updateMatrixWorld();for(let a=0;a<(i.pel||1);a++){let o=i.sp*(On?.35:1)*r;ih.origin.setFromMatrixPosition(Ie.matrixWorld),ih.direction.set(we(-o,o),we(-o,o),-1).normalize().transformDirection(Ie.matrixWorld);let l=BM(ih,vd?1.35:1.08);if(a===0){let c=rs.geometry.attributes.position,h=ve(xi[tt.cur].position.x+ss.position.x,-.14,-.8).applyMatrix4(Ie.matrixWorld),p=ih.at(l?l.d:60,ve());c.setXYZ(0,h.x,h.y,h.z),c.setXYZ(1,p.x,p.y,p.z),c.needsUpdate=!0,rs.visible=!0,rs.t=.05}l&&l.man?s.set(l.man,(s.get(l.man)||0)+i.d):l&&l.hit?(e+=i.d*(l.head?2:1),n=n||l.head,Am.copy(l.p)):l&&Dn(l.p,"#8a7a5a",2,{solid:1,t:.4,s:.18,v:1.2})}e&&Vm(e,n,Am);for(let[a,o]of s)Gm(a,o,a.p.clone().add(ve(0,1.2,0)));Ao()}function OM(i){tt.cd=i.cd,tt.sw=1,tt.sd=-(tt.sd||1),tt.shots++,_e.slash();let t=n=>{let s=n.x-dt.x,r=n.z-dt.z;return Math.hypot(s,r)<3.3&&Math.abs(rr(Math.atan2(s,-r)+nn))<.95},e=0;Cs.forEach(n=>{n.st==="on"&&t(n.p)&&(e=1,Gm(n,60,n.p.clone().add(ve(0,1.1,0))))}),jt.B.visible&&t(I.p)&&Math.abs(jt.B.position.y-dt.y+1.6)<3&&(I.st==="idle"&&dh(1),e=1,Vm(i.d,0,I.p.clone().add(ve(0,1.2,0))))}function Gm(i,t,e){i.hp-=t,_e.hit(0),Dn(e,"#1a1a1e",4,{solid:1,t:.5,s:.2,v:2.2}),km(0),Hm(e,t,0),i.hp<=0&&(i.st="down",i.t=0,tt.men++,Math.random()<.5&&uh("\u9ED1\u8863\u4EBA","\u300C"+Ps(ym)+"\u300D",2.6))}function km(i){let t=ce("#mark");t.className="hud",t.offsetWidth,t.className=i?"hud on h":"hud on"}function Vm(i,t,e){I.st==="rocket"||I.st==="gone"||I.st==="free"||(tt.hits++,t&&tt.head++,tt.dmg+=i,I.hp=Math.max(6,I.hp-Math.min(i,40)*.62),_e.hit(t),I.st==="run"&&lh<1.6&&Math.random()<.45&&es(Ps(_m),1),Dn(e,"#7a4a2a",5,{solid:1,t:.6,s:.16,v:2.4}),Dn(e,"#ffe0a0",2,{t:.18,s:.5,v:.5}),km(t),Hm(e,i,t))}function BM(i,t){let e=null,n=jt.B.position,s=I.st==="idle"||I.st==="alert";if(jt.B.visible&&I.st!=="gone"){jt.head.getWorldPosition(sr),sr.y+=.16;for(let[a,o,l]of[[sr.clone(),.44*t,1],[jt.torso.getWorldPosition(ve()).add(ve(0,.5,0)),.6*t,0],[jt.hip.getWorldPosition(ve()).add(ve(0,-.3,0)),.42*t,0]]){sh.set(a,o);let c=i.intersectSphere(sh,ve());if(c){let h=c.distanceTo(i.origin);(!e||h<e.d)&&(e={d:h,p:c,head:l,hit:1})}}}for(let a of Cs)if(a.st==="on")for(let[o,l]of[[1.72,.36],[1.05,.5],[.45,.36]]){sh.set(sr.set(a.p.x,a.p.y+o,a.p.z),l*t);let c=i.intersectSphere(sh,ve());if(c){let h=c.distanceTo(i.origin);(!e||h<e.d)&&(e={d:h,p:c,man:a})}}let r=e?e.d:60;for(let a=1;a<r;a+=.5){let o=i.at(a,ve());if(o.y<ke(o.x,o.z))return{d:a,p:o};if(a>1.5){for(let l of js(o.x,o.z))if(Math.hypot(o.x-l.x,o.z-l.z)<l.r*.7&&o.y<ke(l.x,l.z)+9)return{d:a,p:o}}}return e}function Hm(i,t,e){let n=i.clone().project(Ie),s=document.createElement("i");s.textContent=Math.round(t),s.className=e?"h":"",s.style.left=(n.x*.5+.5)*100+we(-3,3)+"%",s.style.top=(-n.y*.5+.5)*100+"%",ce("#nums").append(s),setTimeout(()=>s.remove(),800)}function bd(){let i=Zn[tt.cur],t=tt.slots[tt.cur];!t||i.melee||tt.rl>0||t.n===i.mag||(tt.rl=i.rl,_e.reload(),Ao())}function wo(i){!tt.slots[i]||tt.cur===i||(tt.cur=i,tt.rl=0,tt.cd=.25,Eo(!1),xi.forEach((t,e)=>t.visible=e===i),tt.up=0,Ao())}function Ao(){let i=Zn[tt.cur];ce("#ammo").innerHTML=i&&i.melee?"":i?`${tt.rl>0?"\u63DB\u5F48\u4E2D":`<b>${tt.slots[tt.cur].n}</b>\uFF0F${i.mag}`}`:"",ce("#slots").innerHTML=Zn.map((t,e)=>tt.slots&&tt.slots[e]?`<button type="button" data-w="${e}" aria-pressed="${e===tt.cur}">${t.n}</button>`:"").join(""),document.body.classList.toggle("armed",tt.cur>=0),document.body.classList.toggle("kat",tt.cur===3),ce("#fire").textContent=tt.cur===3?"\u63EE\u5200":"\u958B\u69CD"}var Eo=i=>{On=i&&tt.cur>=0&&tt.cur<3,document.body.classList.toggle("scope",On&&!!Zn[tt.cur].scope),ce("#aim").setAttribute("aria-pressed",On)};function Ls(i){Te=i,mi=0,eh({title:0,list:0,plane:1,fall:2,chute:1,play:1,end:3}[i]),document.body.dataset.m=i}function Wm(){od(),Ls("list");let i=ce("#ls"),t=i.parentNode,e=3*(3+(Math.random()*4|0))+1,n=[...mm];n.splice(e,0,"\u6797\u6BD4\u723E"),t.style.transition="none",t.style.transform="",i.innerHTML=n.map((c,h)=>`<li><span style="--r:${h*37%9-5}deg">${c}${h===e?'<svg viewBox="0 0 100 40" preserveAspectRatio="none"><path pathLength="1" vector-effect="none" d="M22 9C50-3 98 3 97 21 96 38 52 40 26 36 0 32-2 14 20 7 40 1 66 2 80 6"/></svg>':""}</span></li>`).join("");let s=[...i.children],r=s[e],a=s.filter(c=>c!==r).sort(()=>Math.random()-.5),o=650,l=(c,h)=>setTimeout(()=>Te==="list"&&c(),h);a.forEach((c,h)=>{l(()=>{c.className="x",h%2===0&&_e.slash(.1)},o),o+=150-h*3.4}),l(()=>{let c=r.firstChild,h=c.getBoundingClientRect(),p=t.getBoundingClientRect(),u=innerWidth,d=innerHeight,f=h.left+h.width/2,x=h.top+h.height/2,m=Math.min(u*.62/h.width,d*.3/h.height);t.style.transformOrigin=`${f-p.left}px ${x-p.top}px`,t.style.transition="",t.style.transform=`translate(${u/2-f}px,${d*.44-x}px) scale(${m})`},o+450),l(()=>{r.className="hit",_e.slash(.12)},o+1950),l(()=>_e.land(),o+2050)}function Td(){od(),Dm(),Ls("plane"),Xe.visible=Fi.visible=!0,Xe.out.visible=!1,Xe.position.set(-60,440,40),nn=0,Oi=-.12,ta.intensity=0,fn("plane",.9),fn("wind",.12),uh("","\u53E2\u6797\u4E0A\u7A7A 420 \u516C\u5C3A\uFF0C\u8259\u9580\u5DF2\u958B",4)}function wd(){Te==="plane"&&(dt.set(Xe.position.x,Xe.position.y,Xe.position.z-3.4),Ls("fall"),$e.set(0,-6,-14),fn("wind",.75),fn("plane",.35,1),uh("","\u6ED1\u52D5\u756B\u9762\u770B\u56DB\u5468\uFF0C\u7528\u6416\u687F\u98C4\u79FB",3))}function fh(){Te==="fall"&&(Ls("chute"),is.visible=!0,_e.chute(),fn("wind",.28))}function Xm(){{let o=tt.order,l=h=>Math.hypot(qe[h].x-dt.x,qe[h].z-dt.z),c=o.findIndex(h=>l(h)>45);c>0&&([o[0],o[c]]=[o[c],o[0]],hh(0))}Ls("play"),is.visible=!1,_e.land(),$e.set(0,0,0),ta.intensity=150,fn("wind",.05),fn("plane",0);let i=ve(-Math.sin(nn),0,-Math.cos(nn)),t=dt.x,e=dt.z;for(let o=0;o<30;o++){let l=nn+we(-.5,.5),c=we(7,10);if(t=Ve(dt.x-Math.sin(l)*c,-le+6,le-6),e=Ve(dt.z-Math.cos(l)*c,-le+6,le-6),Math.abs(t-qn(e))>5&&!js(t,e).some(h=>Math.hypot(h.x-t,h.z-e)<h.r+1.2))break}Es.push(ah(t,e,0));let n=I.p,s=ve((dt.x+n.x)/2,0,(dt.z+n.z)/2),r=(o,l,c,h)=>{let p,u;for(let d=0;d<90&&(p=Ve(l+we(-h,h),-le+8,le-8),u=Ve(c+we(-h,h),-le+8,le-8),!(Math.abs(p-qn(u))>5.5&&!js(p,u).some(f=>Math.hypot(f.x-p,f.z-u)<f.r+1.2)&&![...Zc,...td].some(f=>Math.hypot(p-f[0],u-f[1])<f[2]-1)));d++);Es.push(ah(p,u,o))},a=(o,l)=>{let c=qe[tt.order[o]],h=o?qe[tt.order[o-1]]:dt;return[h.x+(c.x-h.x)*l,h.z+(c.z-h.z)*l]};r(1,...a(0,.5),9),r(4,...a(1,.45),9),r(2,...a(2,.5),9),r(4,...a(4,.5),12);{let o,l,c=0;do o=we(-85,85),l=we(-85,85);while(c++<60&&(Math.hypot(o-dt.x,l-dt.z)<45||Math.abs(o-qn(l))<7||js(o,l).some(h=>Math.hypot(h.x-o,h.z-l)<h.r+1.5)));Es.push(ah(o,l,3))}Bn("\u5148\u64BF\u6B66\u5668","\u8D70\u5230\u767C\u5149\u7684\u88DC\u7D66\u7BB1\u65C1\u908A\u5C31\u6703\u64BF\u8D77\u4F86\u3002",5)}function qm(){Ls("end"),as=!1,Eo(!1),document.pointerLockElement&&document.exitPointerLock();let i=tt.shots?Math.round(tt.hits/tt.shots*100):0,t=Math.floor(tt.t/60),e=Math.floor(tt.t%60);ce("#res").innerHTML=[["\u627E\u5230\u4ED6",tt.found+" \u6B21"],["\u6293\u5230\u4ED6","0 \u6B21"],["\u6253\u4E2D",tt.hits+" \u69CD"],["\u547D\u4E2D\u7387",i+"%"],["\u6253\u5012\u9ED1\u8863\u4EBA",tt.men+" \u500B"],["\u8FFD\u6355\u6642\u9593",`${t} \u5206 ${e} \u79D2`]].map(([n,s])=>`<li><span>${n}</span><b>${s}</b></li>`).join(""),ce("#exc").innerHTML=tt.excuse.map(n=>`<li>${n}</li>`).join(""),ce("#exn").textContent=tt.excuse.length}var _d=ce("canvas"),pn=null,ns=null;addEventListener("pointerdown",i=>{if(i.target.closest("dialog,.pg"))return;let t=i.target.closest("button");if(i.pointerType==="mouse"){if(Te==="play"&&!t){if(!document.pointerLockElement&&_d.requestPointerLock)try{let e=_d.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}i.button===2?Eo(!On):as=jr=!0,pn={id:i.pointerId,x:i.clientX,y:i.clientY}}else t||(pn={id:i.pointerId,x:i.clientX,y:i.clientY});return}if(t&&t.id==="fire"){as=jr=!0,pn={id:i.pointerId,x:i.clientX,y:i.clientY,f:1},t.classList.add("d"),i.preventDefault();return}if(!t)if(i.clientX<innerWidth*.45&&i.clientY>innerHeight*.35&&!ns&&Te!=="plane"){ns={id:i.pointerId,x:i.clientX,y:i.clientY};let e=ce("#joy");e.style.left=i.clientX+"px",e.style.top=i.clientY+"px",e.classList.add("on")}else pn||(pn={id:i.pointerId,x:i.clientX,y:i.clientY})},{passive:!1});var Em=(i,t,e)=>{let n=e*(Ie.fov/75);nn-=i*n,Oi=Ve(Oi-t*n,-1.45,1.35)};addEventListener("pointermove",i=>{if(document.pointerLockElement){Em(i.movementX,i.movementY,.0022);return}if(pn&&i.pointerId===pn.id)Em(i.clientX-pn.x,i.clientY-pn.y,.0062),pn.x=i.clientX,pn.y=i.clientY;else if(ns&&i.pointerId===ns.id){let t=(i.clientX-ns.x)/52,e=(i.clientY-ns.y)/52,n=Math.hypot(t,e);n>1&&(t/=n,e/=n),ea.x=t,ea.y=e,ce("#joy i").style.transform=`translate(${t*36}px,${e*36}px)`}});var Ym=i=>{pn&&i.pointerId===pn.id&&((pn.f||i.pointerType==="mouse")&&(as=!1),pn=null,ce("#fire").classList.remove("d")),ns&&i.pointerId===ns.id&&(ns=null,ea.x=ea.y=0,ce("#joy").classList.remove("on"),ce("#joy i").style.transform=""),i.pointerType==="mouse"&&(as=!1)};addEventListener("pointerup",Ym);addEventListener("pointercancel",Ym);for(let i of["touchstart","touchmove","gesturestart","dblclick","contextmenu"])document.addEventListener(i,t=>{(!t.target.closest||!t.target.closest(".pg,button,a"))&&t.preventDefault()},{passive:!1});addEventListener("keydown",i=>{i.repeat||(Fn[i.code]=1,i.code==="Space"&&(i.preventDefault(),Te==="plane"?wd():Te==="fall"&&fh()),Te==="play"&&(i.code==="KeyE"&&Sd(),/^Digit[1234]$/.test(i.code)&&wo(+i.code[5]-1),i.code==="KeyR"&&bd()))});addEventListener("keyup",i=>Fn[i.code]=0);addEventListener("blur",()=>{for(let i in Fn)Fn[i]=0;as=!1});ce("#go").onclick=Wm;ce("#go2").onclick=Td;ce("#again").onclick=Td;ce("#jump").onclick=()=>Te==="plane"?wd():fh();ce("#aim").onclick=()=>Eo(!On);ce("#rel").onclick=bd;ce("#call").onclick=Sd;ce("#slots").onclick=i=>{let t=i.target.closest("button");t&&wo(+t.dataset.w)};var Zm=()=>{ce("#snd").textContent=Ni?"\u958B\u8072\u97F3":"\u95DC\u8072\u97F3"};ce("#snd").onclick=()=>{um(),Zm()};Zm();document.addEventListener("visibilitychange",()=>dm(document.hidden));_d.addEventListener("webglcontextlost",i=>{i.preventDefault(),document.body.classList.add("nogl")});var zM=()=>{let i=ea.x+(Fn.KeyD||Fn.ArrowRight?1:0)-(Fn.KeyA||Fn.ArrowLeft?1:0),t=ea.y+(Fn.KeyS||Fn.ArrowDown?1:0)-(Fn.KeyW||Fn.ArrowUp?1:0),e=Math.hypot(i,t);return e>1?[i/e,t/e]:[i,t]},Rm=ce("#comp"),fd=ce("#paw"),GM=ce("#dist"),pd=0,Cm=0;function Ad(i){Oe.value+=i,mi+=i,lh>0&&(lh-=i)<=0&&(ce("#sub").className="hud");let[t,e]=zM(),n=Math.sin(nn),s=Math.cos(nn),r=t*s+e*n,a=-t*n+e*s,o=0;if(yd.visible=Te!=="play"&&Te!=="end",Te==="title"||Te==="end"||Te==="list"){let x=Oe.value*.05+(Te==="end"?2:0),m=qn(-14)+Math.sin(x)*2;Te!=="end"&&(dt.set(m,1.5+Math.sin(Oe.value*.3)*.1,-14),nn=.05+Math.sin(Oe.value*.12)*.16,Oi=.07),fn("crick",.5),fn("river",.05)}if(Te==="plane"&&(Xe.position.z-=9*i,dt.set(Xe.position.x,Xe.position.y+.55+Math.sin(Oe.value*9)*.012,Xe.position.z+.4),Ie.rotation.z=0,Xe.lamp.material.color.set(mi%1<.5?"#ff3b22":"#5a0d08"),Yn.color.set("#ff5030"),Yn.position.set(dt.x,dt.y+.9,dt.z-.8),Yn.intensity=mi%1<.5?8:2.5,nn=Ve(nn,-1,1)),Te==="fall"||Te==="chute"){let x=Te==="chute",m=x?-(mi<1.2?40-mi*20:Math.max(6.5,Math.min(15,(dt.y-ke(dt.x,dt.z))*.22))):-58;$e.y+=(m-$e.y)*Math.min(1,i*(x?2.5:.9));let g=x?9:17;$e.x+=(r*g-$e.x)*i*1.4,$e.z+=(a*g-$e.z)*i*1.4,dt.addScaledVector($e,i),dt.x=Ve(dt.x,-le+14,le-14),dt.z=Ve(dt.z,-le+14,le-14);let v=dt.y-1.62-Math.max(ke(dt.x,dt.z),Sn);!x&&v<125&&fh(),x&&v<16&&na(dt,1.6),v<=0&&(dt.y-=v,Xm()),ce("#alt").textContent=Math.max(0,Math.round(v)),!x&&mi<1.4&&!pn&&(Oi+=(-.75-Oi)*i*1.6),o=x?Math.sin(Oe.value*1.5)*.045:Math.sin(Oe.value*23)*.004,is.position.y=x?Ve(mi*2.2-1.6,-2,0):0,is.scale.setScalar(x?Ve(mi*1.8,.15,1):1),is.rotation.z=Math.sin(Oe.value*1.3)*.06,Xe.visible&&(Xe.out.visible=mi>.5||x,Fi.visible=!Xe.out.visible,Xe.position.x+=0,Xe.position.z+=(x?0:34)*i,Xe.position.y+=2*i,fn("plane",Ve(.4-mi*.08,0,1)),x&&(Xe.visible=!1)),x||Dn(Ie.position.clone().add(ve(we(-3,3),-6,we(-3,3))),"#a8c4dc",1,{r:1,v:.1,g:0,t:.35,s:.12,o:.35})}if(Te==="play"){tt.t+=i,tt.t<1&&!pn&&(Oi+=(-.08-Oi)*i*4);let x=dt.y-1.62<Sn+.2,m=(Fn.ShiftLeft||Math.hypot(t,e)>.92?6.7:4.4)*(x?.62:1)*(On?.5:1)*(tt.cur===3?1.42:1)*(tt.stun>0?.35:1);tt.stun-=i,$e.x+=(r*m-$e.x)*Math.min(1,i*11),$e.z+=(a*m-$e.z)*Math.min(1,i*11),dt.x=Ve(dt.x+$e.x*i,-le,le),dt.z=Ve(dt.z+$e.z*i,-le,le),na(dt,.38),FM();let g=Math.hypot($e.x,$e.z);xo+=g*i*1.55,pd+=g*i,pd>2.1&&(pd=0,_e.step(x));let v=Math.max(ke(dt.x,dt.z),Sn-.75)+1.62;dt.y+=(v-dt.y)*Math.min(1,i*13);for(let N of Es)N.got||(N.g.children[2].material.opacity=.3+.12*Math.sin(Oe.value*4),Math.hypot(N.x-dt.x,N.z-dt.z)<2.4&&(N.got=1,N.g.children[1].visible=N.g.children[2].visible=!1,_e.pick(),N.k===4?(tt.tape++,To(),Bn("\u64BF\u5230\u5C01\u9396\u81A0\u5E36","\u9760\u8FD1\u6BD4\u723E\u6642\uFF0C\u6309\u300C\u53EB\u55E1\u55E1\u300D\u4E00\u8D77\u6346\u4F4F\u4ED6\u3002",4.5)):(N.h&&(N.h.visible=!1),tt.slots[N.k]={n:Zn[N.k].mag},wo(N.k),Bn("\u64BF\u5230"+Zn[N.k].n,N.k===0?"\u8DDF\u8457\u4E0A\u65B9\u7684\u718A\u638C\u53BB\u627E\u4ED6\u3002":N.k===3?"\u8DD1\u5F97\u6BD4\u8F03\u5FEB\uFF0C\u8FFD\u4E0A\u53BB\u780D\u4ED6\u3002":""))));tt.cd-=i,tt.rl>0&&(tt.rl-=i)<=0&&(tt.slots[tt.cur].n=Zn[tt.cur].mag,Ao()),tt.cur>=0&&as&&(Zn[tt.cur].auto||Zn[tt.cur].melee||jr)&&(zm(),jr=!1),as||(jr=!1);let w=Math.abs(dt.x-qn(dt.z));fn("river",Ve(.34-w*.012,0,.3)),fn("crick",.75),fn("fire",Ve(.13-Math.hypot(dt.x-qe.pizza.x,dt.z-qe.pizza.z)*.008,0,.12)*(qe.pizza.on||0));let M=I.p.x-dt.x,A=I.p.z-dt.z,b=Math.hypot(M,A),_=jt.B.visible,T=b>30?Math.sin(Oe.value*.7)*.13:0,P=rr(Math.atan2(M,-A)+nn+T),C=Rm.clientWidth/2;fd.style.transform=`translateX(${Ve(P/1.35,-1,1)*(C-16)}px)`,fd.classList.toggle("e",Math.abs(P)>1.35),fd.hidden=!_,GM.textContent=_?I.st==="tied"?"\u6346\u4F4F\u4E86":I.st==="idle"?`\u7D04 ${Math.max(10,Math.round(b/10)*10)} \u516C\u5C3A`:"\u9003\u8DD1\u4E2D":"",Rm.style.setProperty("--y",-nn*180/Math.PI*1.6+"px"),ce("#hp i").style.width=I.hp+"%"}let l=Oe.value*.13,c=Math.cos(l)*58,h=Math.sin(l*1.3)*62;ni.visible=Te==="play"||Te==="chute"||Te==="title",ni.position.set(c,44+Math.sin(l*3)*2,h),ni.rotation.y=-l+1.57,ni.r.rotation.y+=i*28,ni.c.rotation.set(Math.sin(l*5)*.3,0,Math.cos(l*4)*.3),fn("heli",Te==="play"?Ve(.55-ni.position.distanceTo(dt)*.006,0,.4):0,.5),Kr*=Math.pow(9e-4,i),Ie.position.copy(dt);let p=Te==="play"?Ve(Math.hypot($e.x,$e.z)/6,0,1):0;Ie.position.y+=Math.abs(Math.sin(xo*1.35))*.06*p,tt.shake=Math.max(0,(tt.shake||0)-i),Ie.rotation.set(Oi+Kr+Math.sin(Oe.value*47)*tt.shake*.09,nn+Math.sin(Oe.value*39)*tt.shake*.07,o+Math.sin(xo*1.35)*.004*p),(jt.B.visible||I.st==="gone")&&PM(i),Te==="play"&&(LM(i),DM(i),(Cm-=i)<0&&(Cm=.2,To()));let u=Zn[tt.cur],d=Te==="play"&&On&&u?Qr/u.z:Te==="fall"?Qr+9:Qr;if(vo+=(d-vo)*Math.min(1,i*12),Math.abs(vo-Ie.fov)>.05&&(Ie.fov=vo,Ie.updateProjectionMatrix()),ss.visible=Te==="play"&&!(On&&u&&u.scope),u){tt.up=Math.min(1,(tt.up||0)+i*4);let x=xi[tt.cur],m=tt.rl>0?Math.sin(Ve(tt.rl/u.rl,0,1)*Math.PI):0;if(x.position.set((On?-ss.position.x/ss.scale.x:0)+Math.sin(xo*1.35)*.012*p,(On?-.085:-.2)-(1-tt.up)*.3-m*.16+Math.abs(Math.cos(xo*1.35))*.012*p,-.5+Kr*1.1),x.rotation.set(Kr*1.6+m*.7,On?0:.05,m*.35),u.melee){tt.sw=Math.max(0,(tt.sw||0)-i*3.6);let g=tt.sw?1-tt.sw:0,v=Math.sin(Math.min(1,g*1.5)*3.14);x.position.set(-.02-v*.12+(tt.sd||1)*(g?(.5-g)*.55:0),-.2-(1-tt.up)*.3+v*.1,-.5-v*.16),x.rotation.set(.62-v*.75,(tt.sd||1)*(g?(.5-g)*2.3:0)+.12,(tt.sd||1)*(g?-1.25*v:0)+.18)}}Mo.intensity*=Math.pow(1e-7,i),Mo.intensity<14&&(ir.visible=!1),rs.visible&&(rs.t-=i)<0&&(rs.visible=!1);for(let x of xd)if(x.visible){if(x.t-=i,x.t<=0){x.visible=!1;continue}x.v.y+=x.g*i,x.position.addScaledVector(x.v,i);let m=x.t/x.l;x.scale.setScalar(x.k*(1+(1-m)*x.w)),x.material.opacity=x.o*m}let f=Ve((dt.y-10)/200,0,1);Pe.fog.density=.0195*(1-f)+.0015*f,gd.water.material.uniforms.uF.value=Pe.fog.density,gd.sky.position.copy(Ie.position)}var md=0,Ed,_o=16.7,rh=0,nr=0;function $m(i){Ed=requestAnimationFrame($m);let t=i-md,e=Math.min(.05,t/1e3||0);md&&!document.hidden&&t<250&&(_o+=(t-_o)*.06,rh=_o>25?rh+t:0,nr=_o<18.6?nr+t:0,rh>1500&&Ui>Sm?(go=Ui,Ui=Math.max(Sm,Ui*.86),rh=nr=0,_o=20,bo()):nr>5e3&&Ui<go*.94?(Ui=Math.min(go*.95,Ui*1.12),nr=0,bo()):nr>3e4&&go<So&&(go=So,nr=0)),md=i,Ad(e),Bi.render(Pe,Ie)}async function kM(){let i=[],t=[0,1,2,3,4].map(n=>ah(0,-20-n*3,n)),e=Qi();Pe.add(e),Pe.traverse(n=>{i.push([n,n.visible,n.frustumCulled]),n.visible=!0,n.frustumCulled=!1});try{await Promise.race([Bi.compileAsync(Pe,Ie),new Promise(n=>setTimeout(n,6e3))])}catch{}Bi.render(Pe,Ie),i.forEach(([n,s,r])=>{n.visible=s,n.frustumCulled=r}),await new Promise(n=>setTimeout(n,60)),t.forEach(n=>Pe.remove(n.g)),Pe.remove(e),document.body.classList.add("ready"),ce("#go").disabled=!1,ce("#go").textContent="\u958B\u59CB\u8FFD\u6BBA",Ed=requestAnimationFrame($m)}addEventListener("resize",bo);bo();vo=Qr;Dm();Ls("title");window.HUNT={step:Ad,go:Ls,land:Xm,board:Td,jump:wd,openChute:fh,alarm:dh,flee:Um,rocket:ts,finish:qm,equip:wo,shoot:zm,goSpot:hh,G:()=>tt,bs:I,P:dt,SC:qe,size:bo,aimSet:Eo,info:Bi.info,cam:Ie,look:(i,t)=>{nn=i,Oi=t},draw:()=>Bi.render(Pe,Ie),stop:()=>cancelAnimationFrame(Ed),dpr:()=>Ui,snd:hm,list:Wm,men:Cs,callMen:Fm,callBee:Sd,tie:Bm,sword:()=>Es.find(i=>i.k===3),mode:()=>Te,crates:()=>Es,give:i=>{tt.slots[i]={n:Zn[i].mag},wo(i)},fire:i=>{as=jr=i},key:Fn};Ad(.016);kM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
