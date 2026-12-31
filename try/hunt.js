(()=>{var gp=0,Ru=1,xp=2;var ga=1,_p=2,no=3,Us=0,Mn=1,Ge=2,sr=0,Vi=1,On=2,Cu=3,Iu=4,yp=5;var rr=100,vp=101,Mp=102,Sp=103,bp=104,Tp=200,wp=201,Ap=202,Ep=203,Pu=204,Lu=205,Rp=206,Cp=207,Ip=208,Pp=209,Lp=210,Np=211,Dp=212,Up=213,Fp=214,kl=0,Gl=1,Vl=2,zr=3,Hl=4,Wl=5,Xl=6,ql=7,Tc=0,Op=1,Bp=2,Hi=0,Nu=1,Du=2,Uu=3,xa=4,Fu=5,Ou=6,Bu=7;var zu=300,ps=301,Fs=302,_a=303,ya=304,cs=1e3,Oi=1001,Yl=1002,en=1003,wc=1004;var ku=1005;var Un=1006,zp=1007;var or=1008;var Wn=1009,Gu=1010,Vu=1011,io=1012,Ac=1013,Ai=1014,Bn=1015,Ei=1016,Ec=1017,Rc=1018,ar=1020,Hu=35902,Wu=35899,Xu=1021,qu=1022,Ri=1023,zi=1026,Wi=1027,Cc=1028,Ic=1029,Os=1030,Pc=1031;var Lc=1033,va=33776,Ma=33777,Sa=33778,ba=33779,Nc=35840,Dc=35841,Uc=35842,Fc=35843,Oc=36196,Bc=37492,zc=37496,kc=37488,Gc=37489,Ta=37490,Vc=37491,Hc=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,Zc=37813,$c=37814,Jc=37815,Kc=37816,Qc=37817,jc=37818,th=37819,eh=37820,nh=37821,ih=36492,sh=36494,rh=36495,oh=36283,ah=36284,wa=36285,lh=36286;var Uo=2300,Zl=2301,Bl=2302,pu=2303,mu=2400,gu=2401,xu=2402;var kp=3200;var Aa=0,Gp=1,ms="",Dn="srgb",Fo="srgb-linear",Oo="linear",Ue="srgb";var zl=7680;var Vp=519,Hp=512,Wp=513,Xp=514,Yu=515,qp=516,Yp=517,Zu=518,$u=519,Ju=35044;var Ku="300 es",oi=2e3,kr=2001;function ig(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sg.Float16Array=Float16Array);function rg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zp(){let n=Bo("canvas");return n.style.display="block",n}var Ef={},Gr=null;function zo(...n){let t="THREE."+n.shift();Gr?Gr("log",t,...n):console.log(t,...n)}function $p(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ne(...n){n=$p(n);let t="THREE."+n.shift();if(Gr)Gr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=$p(n);let t="THREE."+n.shift();if(Gr)Gr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Bi(...n){let t=n.join(" ");t in Ef||(Ef[t]=!0,ne(...n))}function Jp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Kp={[kl]:kl,[Vl]:Xl,[Hl]:Hl,[zr]:Wl,[Gl]:Gl,[Xl]:Vl,[ql]:ql,[Wl]:zr},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zh=Math.PI/180,ko=180/Math.PI;function Bs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function og(n,t){return(n%t+t)%t}function kh(n,t,e){return(1-e)*n+e*t}function ch(n){return Math.pow(2,Math.floor(Math.log2(n)))}function hh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function jp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var id=class id{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};id.prototype.isVector2=!0;var ht=id,ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],d=r[o+0],f=r[o+1],u=r[o+2],x=r[o+3];if(p!==x||l!==d||c!==f||h!==u){let m=l*d+c*f+h*u+p*x;m<0&&(d=-d,f=-f,u=-u,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+d*a,c=c*g+f*a,h=h*g+u*a,p=p*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+u*a,p=p*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=y,c*=y,h*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[o],d=r[o+1],f=r[o+2],u=r[o+3];return t[e]=a*u+h*p+l*f-c*d,t[e+1]=l*u+h*d+c*p-a*f,t[e+2]=c*u+h*f+a*d-l*p,t[e+3]=h*u-a*p-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),p=a(r/2),d=l(i/2),f=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=d*h*p+c*f*u,this._y=c*f*p-d*h*u,this._z=c*h*u+d*f*p,this._w=c*h*p-d*f*u;break;case"YXZ":this._x=d*h*p+c*f*u,this._y=c*f*p-d*h*u,this._z=c*h*u-d*f*p,this._w=c*h*p+d*f*u;break;case"ZXY":this._x=d*h*p-c*f*u,this._y=c*f*p+d*h*u,this._z=c*h*u+d*f*p,this._w=c*h*p-d*f*u;break;case"ZYX":this._x=d*h*p-c*f*u,this._y=c*f*p+d*h*u,this._z=c*h*u-d*f*p,this._w=c*h*p+d*f*u;break;case"YZX":this._x=d*h*p+c*f*u,this._y=c*f*p+d*h*u,this._z=c*h*u-d*f*p,this._w=c*h*p-d*f*u;break;case"XZY":this._x=d*h*p-c*f*u,this._y=c*f*p-d*h*u,this._z=c*h*u+d*f*p,this._w=c*h*p+d*f*u;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],d=i+a+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>p){let f=2*Math.sqrt(1+i-a-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-i-p);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sd=class sd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*c+o*p-a*h,this.y=i+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gh.copy(this).projectOnVector(t),this.sub(Gh)}reflect(t){return this.sub(Gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sd.prototype.isVector3=!0;var D=sd,Gh=new D,Rf=new ai,rd=class rd{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],f=i[5],u=i[8],x=s[0],m=s[3],g=s[6],y=s[1],w=s[4],v=s[7],A=s[2],b=s[5],_=s[8];return r[0]=o*x+a*y+l*A,r[3]=o*m+a*w+l*b,r[6]=o*g+a*v+l*_,r[1]=c*x+h*y+p*A,r[4]=c*m+h*w+p*b,r[7]=c*g+h*v+p*_,r[2]=d*x+f*y+u*A,r[5]=d*m+f*w+u*b,r[8]=d*g+f*v+u*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,d=a*l-h*r,f=c*r-o*l,u=e*p+i*d+s*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return t[0]=p*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vh.makeScale(t,e)),this}rotate(t){return Bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vh.makeRotation(-t)),this}translate(t,e){return Bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};rd.prototype.isMatrix3=!0;var ce=rd,Vh=new ce,Cf=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){let n={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fo]:{primaries:t,whitePoint:i,transfer:Oo,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),n}var Ee=ag();function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vr,$l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vr===void 0&&(vr=Bo("canvas")),vr.width=t.width,vr.height=t.height;let s=vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ls(e[i]/255)*255):e[i]=ls(e[i]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lg=0,Vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hh(s[o].image)):r.push(Hh(s[o]))}else r=Hh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$l.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var cg=0,Wh=new D,Fn=class n extends ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Oi,s=Oi,r=Un,o=or,a=Ri,l=Wn,c=n.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Bs(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=zu;Fn.DEFAULT_ANISOTROPY=1;var od=class od{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],d=l[1],f=l[5],u=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-x)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+x)<.1&&Math.abs(u+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(f+1)/2,A=(g+1)/2,b=(h+d)/4,_=(p+x)/4,S=(u+m)/4;return w>v&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=_/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-u)*(m-u)+(p-x)*(p-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-u)/y,this.y=(p-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};od.prototype.isVector4=!0;var We=od,Jl=class extends ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Jl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Go=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kl=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var bc=class bc{constructor(t,e,i,s,r,o,a,l,c,h,p,d,f,u,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,p,d,f,u,x,m)}set(t,e,i,s,r,o,a,l,c,h,p,d,f,u,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=d,g[3]=f,g[7]=u,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*p,u=a*h,x=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=f+u*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=u+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*p,u=c*h,x=c*p;e[0]=d+x*a,e[4]=u*a-f,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=f*a-u,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*p,u=c*h,x=c*p;e[0]=d-x*a,e[4]=-o*p,e[8]=u+f*a,e[1]=f+u*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*p,u=a*h,x=a*p;e[0]=l*h,e[4]=u*c-f,e[8]=d*c+x,e[1]=l*p,e[5]=x*c+d,e[9]=f*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,u=a*l,x=a*c;e[0]=l*h,e[4]=x-d*p,e[8]=u*p+f,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*p+u,e[10]=d-x*p}else if(t.order==="XZY"){let d=o*l,f=o*c,u=a*l,x=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=d*p+x,e[5]=o*h,e[9]=f*p-u,e[2]=u*p-f,e[6]=a*h,e[10]=x*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hg,t,ug)}lookAt(t,e,i){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ws.crossVectors(i,Jn),ws.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ws.crossVectors(i,Jn)),ws.normalize(),il.crossVectors(Jn,ws),s[0]=ws.x,s[4]=il.x,s[8]=Jn.x,s[1]=ws.y,s[5]=il.y,s[9]=Jn.y,s[2]=ws.z,s[6]=il.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],f=i[13],u=i[2],x=i[6],m=i[10],g=i[14],y=i[3],w=i[7],v=i[11],A=i[15],b=s[0],_=s[4],S=s[8],L=s[12],I=s[1],U=s[5],B=s[9],F=s[13],G=s[2],z=s[6],Y=s[10],V=s[14],nt=s[3],$=s[7],st=s[11],_t=s[15];return r[0]=o*b+a*I+l*G+c*nt,r[4]=o*_+a*U+l*z+c*$,r[8]=o*S+a*B+l*Y+c*st,r[12]=o*L+a*F+l*V+c*_t,r[1]=h*b+p*I+d*G+f*nt,r[5]=h*_+p*U+d*z+f*$,r[9]=h*S+p*B+d*Y+f*st,r[13]=h*L+p*F+d*V+f*_t,r[2]=u*b+x*I+m*G+g*nt,r[6]=u*_+x*U+m*z+g*$,r[10]=u*S+x*B+m*Y+g*st,r[14]=u*L+x*F+m*V+g*_t,r[3]=y*b+w*I+v*G+A*nt,r[7]=y*_+w*U+v*z+A*$,r[11]=y*S+w*B+v*Y+A*st,r[15]=y*L+w*F+v*V+A*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],d=t[10],f=t[14],u=t[3],x=t[7],m=t[11],g=t[15],y=l*f-c*d,w=a*f-c*p,v=a*d-l*p,A=o*f-c*h,b=o*d-l*h,_=o*p-a*h;return e*(x*y-m*w+g*v)-i*(u*y-m*A+g*b)+s*(u*w-x*A+g*_)-r*(u*v-x*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],d=t[10],f=t[11],u=t[12],x=t[13],m=t[14],g=t[15],y=e*a-i*o,w=e*l-s*o,v=e*c-r*o,A=i*l-s*a,b=i*c-r*a,_=s*c-r*l,S=h*x-p*u,L=h*m-d*u,I=h*g-f*u,U=p*m-d*x,B=p*g-f*x,F=d*g-f*m,G=y*F-w*B+v*U+A*I-b*L+_*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/G;return t[0]=(a*F-l*B+c*U)*z,t[1]=(s*B-i*F-r*U)*z,t[2]=(x*_-m*b+g*A)*z,t[3]=(d*b-p*_-f*A)*z,t[4]=(l*I-o*F-c*L)*z,t[5]=(e*F-s*I+r*L)*z,t[6]=(m*v-u*_-g*w)*z,t[7]=(h*_-d*v+f*w)*z,t[8]=(o*B-a*I+c*S)*z,t[9]=(i*I-e*B-r*S)*z,t[10]=(u*b-x*v+g*y)*z,t[11]=(p*v-h*b-f*y)*z,t[12]=(a*L-o*U-l*S)*z,t[13]=(e*U-i*L+s*S)*z,t[14]=(x*w-u*A-m*y)*z,t[15]=(h*A-p*w+d*y)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,d=r*c,f=r*h,u=r*p,x=o*h,m=o*p,g=a*p,y=l*c,w=l*h,v=l*p,A=i.x,b=i.y,_=i.z;return s[0]=(1-(x+g))*A,s[1]=(f+v)*A,s[2]=(u-w)*A,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(u+w)*_,s[9]=(m-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,h=1/a,p=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=p,Mi.elements[9]*=p,Mi.elements[10]*=p,e.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),u,x;if(l)u=r/(o-r),x=o*r/(o-r);else if(a===oi)u=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===kr)u=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(e-t),p=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),u,x;if(l)u=1/(o-r),x=o/(o-r);else if(a===oi)u=-2/(o-r),x=-(o+r)/(o-r);else if(a===kr)u=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};bc.prototype.isMatrix4=!0;var Re=bc,Mr=new D,Mi=new Re,hg=new D(0,0,0),ug=new D(1,1,1),ws=new D,il=new D,Jn=new D,Pf=new Re,Lf=new ai,li=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dg=0,Nf=new D,Sr=new ai,is=new Re,sl=new D,So=new D,fg=new D,pg=new ai,Df=new D(1,0,0),Uf=new D(0,1,0),Ff=new D(0,0,1),Of={type:"added"},mg={type:"removed"},br={type:"childadded",child:null},Xh={type:"childremoved",child:null},qh=!0,Yh=!0,ln=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new li,i=new ai,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ce}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=qh,this.matrixWorldAutoUpdate=Yh,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(Df,t)}rotateY(t){return this.rotateOnAxis(Uf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Df,t)}translateY(t){return this.translateOnAxis(Uf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sl.copy(t):sl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(So,sl,this.up):is.lookAt(sl,So,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(is),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),br.child=t,this.dispatchEvent(br),br.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mg),Xh.child=t,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),d=o(t.skeletons),f=o(t.animations),u=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),u.length>0&&(i.nodes=u)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yh=t}};ln.DEFAULT_UP=new D(0,1,0);var Qt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,u=.005;c.inputState.pinching&&d>f+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function Zh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=og(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Zh(o,r,t+1/3),this.g=Zh(o,r,t),this.b=Zh(o,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function i(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let i=tm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return Ee.workingToColorSpace(An.copy(this),t),Math.round(ve(An.r*255,0,255))*65536+Math.round(ve(An.g*255,0,255))*256+Math.round(ve(An.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(An.copy(this),e);let i=An.r,s=An.g,r=An.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Dn){Ee.workingToColorSpace(An.copy(this),t);let e=An.r,i=An.g,s=An.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Ys),Si.s===0&&(Si.h=Ys.h),Ys.s===0&&(Ys.h=Si.h);let i=kh(Si.h,Ys.h,e),s=kh(Si.s,Ys.s,e),r=kh(Si.l,Ys.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ht;Ht.NAMES=tm;var Ho=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wo=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new D,ss=new D,$h=new D,rs=new D,Tr=new D,wr=new D,Bf=new D,Jh=new D,Kh=new D,Qh=new D,jh=new We,tu=new We,eu=new We,Wr=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bi.subVectors(s,e),ss.subVectors(i,e),$h.subVectors(t,e);let o=bi.dot(bi),a=bi.dot(ss),l=bi.dot($h),c=ss.dot(ss),h=ss.dot($h),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-a*h)*d,u=(o*h-a*l)*d;return r.set(1-f-u,u,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return jh.setScalar(0),tu.setScalar(0),eu.setScalar(0),jh.fromBufferAttribute(t,e),tu.fromBufferAttribute(t,i),eu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(tu,r.y),o.addScaledVector(eu,r.z),o}static isFrontFacing(t,e,i,s){return bi.subVectors(i,e),ss.subVectors(t,e),bi.cross(ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),bi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Tr.subVectors(s,i),wr.subVectors(r,i),Jh.subVectors(t,i);let l=Tr.dot(Jh),c=wr.dot(Jh);if(l<=0&&c<=0)return e.copy(i);Kh.subVectors(t,s);let h=Tr.dot(Kh),p=wr.dot(Kh);if(h>=0&&p<=h)return e.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Tr,o);Qh.subVectors(t,r);let f=Tr.dot(Qh),u=wr.dot(Qh);if(u>=0&&f<=u)return e.copy(r);let x=f*c-l*u;if(x<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(wr,a);let m=h*u-f*p;if(m<=0&&p-h>=0&&f-u>=0)return Bf.subVectors(r,s),a=(p-h)/(p-h+(f-u)),e.copy(s).addScaledVector(Bf,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(i).addScaledVector(Tr,o).addScaledVector(wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rl.copy(i.boundingBox)),rl.applyMatrix4(t.matrixWorld),this.union(rl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(bo),ol.subVectors(this.max,bo),Ar.subVectors(t.a,bo),Er.subVectors(t.b,bo),Rr.subVectors(t.c,bo),!nu(xg,Ar,Er,Rr,ol)))return!1;As.subVectors(Er,Ar),Es.subVectors(Rr,Er),Zs.subVectors(Ar,Rr);let e=[0,-As.z,As.y,0,-Es.z,Es.y,0,-Zs.z,Zs.y,As.z,0,-As.x,Es.z,0,-Es.x,Zs.z,0,-Zs.x,-As.y,As.x,0,-Es.y,Es.x,0,-Zs.y,Zs.x,0];return nu(e,Ar,Er,Rr,ol)?(al.crossVectors(As,Es),e=[al.x,al.y,al.z],nu(e,Ar,Er,Rr,ol)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new D,new D,new D,new D,new D,new D,new D,new D],Ti=new D,rl=new Gi,Ar=new D,Er=new D,Rr=new D,As=new D,Es=new D,Zs=new D,bo=new D,ol=new D,al=new D,$s=new D,xg=[1,0,0,0,1,0,0,0,1];function nu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$s.fromArray(n,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),h=i.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dn=new D,ll=new ht,_g=0,En=class extends ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ju,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ll.fromBufferAttribute(this,e),ll.applyMatrix3(t),this.setXY(e,ll.x,ll.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jp(t,this.array)}};var Xr=class extends En{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qr=class extends En{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends En{constructor(t,e,i){super(new Float32Array(t),e,i)}},yg=new Gi,To=new D,iu=new D,ci=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;To.subVectors(t,this.center);let e=To.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(iu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(To.copy(t.center).add(iu)),this.expandByPoint(To.copy(t.center).sub(iu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vg=0,ri=new Re,su=new ln,Cr=new D,Kn=new Gi,wo=new Gi,Ui=new D,cl=new D,hl=new D,Le=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ig(t)?qr:Xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,i){return ri.makeTranslation(t,e,i),this.applyMatrix4(ri),this}scale(t,e,i){return ri.makeScale(t,e,i),this.applyMatrix4(ri),this}lookAt(t){return su.lookAt(t),su.updateMatrix(),this.applyMatrix4(su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(cl.addVectors(this.boundingBox.min,Kn.min),hl.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(cl),this.boundingBox.expandByPoint(hl)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(cl.addVectors(Kn.min,wo.min),hl.addVectors(Kn.max,wo.max),Kn.expandByPoint(cl),Kn.expandByPoint(hl)):(Kn.expandByPoint(wo.min),Kn.expandByPoint(wo.max))}Kn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ui.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ui));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ui.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(t,c),Ui.add(Cr)),s=Math.max(s,i.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new En(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new D,l[L]=new D;let h=new D,p=new D,d=new D,f=new ht,u=new ht,x=new ht,m=new D,g=new D;function y(L,I,U){c[L]=c[I]=c[U]=1,h.fromBufferAttribute(i,L),p.fromBufferAttribute(i,I),d.fromBufferAttribute(i,U),f.fromBufferAttribute(r,L),u.fromBufferAttribute(r,I),x.fromBufferAttribute(r,U),p.sub(h),d.sub(h),u.sub(f),x.sub(f);let B=1/(u.x*x.y-x.x*u.y);isFinite(B)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(d,-u.y).multiplyScalar(B),g.copy(d).multiplyScalar(u.x).addScaledVector(p,-x.x).multiplyScalar(B),a[L].add(m),a[I].add(m),a[U].add(m),l[L].add(g),l[I].add(g),l[U].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,I=w.length;L<I;++L){let U=w[L],B=U.start,F=U.count;for(let G=B,z=Math.min(t.count,B+F);G<z;G+=3)y(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let v=new D,A=new D,b=new D,_=new D;function S(L){b.fromBufferAttribute(s,L),_.copy(b);let I=a[L];v.copy(I),v.sub(b.multiplyScalar(b.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),A.crossVectors(_,I);let B=A.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,B)}for(let L=0,I=i.count;L<I;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,p=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let u=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(i,u),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(u,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ui.fromBufferAttribute(t,e),Ui.normalize(),t.setXYZ(e,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h),f=0,u=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[u++]=c[f++]}return new En(d,h,p)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ju,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function zf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Bs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Nn=new D,Yr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?hh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new En(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jp(t,this.data.array)}},ru=new D,Mg=new D,Sg=new ce,wi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ru.subVectors(i,e).cross(Mg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ru),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Sg.getNormalMatrix(t),s=this.coplanarPoint(ru).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bg=0,hi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Vi,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Lu,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zl,this.stencilZFail=zl,this.stencilZPass=zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},jn=class extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ir,Ao=new D,Pr=new D,Lr=new D,Nr=new ht,Eo=new ht,em=new Re,ul=new D,Ro=new D,dl=new D,kf=new ht,ou=new ht,Gf=new ht,ui=class extends ln{constructor(t=new jn){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new Le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xo(e,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new Yr(i,3,0,!1)),Ir.setAttribute("uv",new Yr(i,2,3,!1))}this.geometry=Ir,this.material=t,this.center=new ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),em.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Lr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;fl(ul.set(-.5,-.5,0),Lr,o,Pr,s,r),fl(Ro.set(.5,-.5,0),Lr,o,Pr,s,r),fl(dl.set(.5,.5,0),Lr,o,Pr,s,r),kf.set(0,0),ou.set(1,0),Gf.set(1,1);let a=t.ray.intersectTriangle(ul,Ro,dl,!1,Ao);if(a===null&&(fl(Ro.set(-.5,.5,0),Lr,o,Pr,s,r),ou.set(0,1),a=t.ray.intersectTriangle(ul,dl,Ro,!1,Ao),a===null))return;let l=t.ray.origin.distanceTo(Ao);l<t.near||l>t.far||e.push({distance:l,point:Ao.clone(),uv:Wr.getInterpolation(Ao,ul,Ro,dl,kf,ou,Gf,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function fl(n,t,e,i,s,r){Nr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Eo.x=r*Nr.x-s*Nr.y,Eo.y=s*Nr.x+r*Nr.y):Eo.copy(Nr),n.copy(t),n.x+=Eo.x,n.y+=Eo.y,n.applyMatrix4(em)}var as=new D,au=new D,pl=new D,ml=new D,Cs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){au.copy(t).add(e).multiplyScalar(.5),pl.copy(e).sub(t).normalize(),ml.copy(this.origin).sub(au);let r=t.distanceTo(e)*.5,o=-this.direction.dot(pl),a=ml.dot(this.direction),l=-ml.dot(pl),c=ml.lengthSq(),h=Math.abs(1-o*o),p,d,f,u;if(h>0)if(p=o*l-a,d=o*a-l,u=r*h,p>=0)if(d>=-u)if(d<=u){let x=1/h;p*=x,d*=x,f=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d<=-u?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=u?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(au).addScaledVector(pl,d),f}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,d=t.y-o.y,f=t.z-o.z,u=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,w=i.z-o.z,v=Math.abs(l),A=Math.abs(c),b=Math.abs(h),_,S,L,I,U,B,F,G,z,Y,V,nt;if(v>=A&&v>=b?(L=l,B=p,z=u,nt=g,l>=0?(_=c,S=h,I=d,U=f,F=x,G=m,Y=y,V=w):(_=h,S=c,I=f,U=d,F=m,G=x,Y=w,V=y)):A>=b?(L=c,B=d,z=x,nt=y,c>=0?(_=h,S=l,I=f,U=p,F=m,G=u,Y=w,V=g):(_=l,S=h,I=p,U=f,F=u,G=m,Y=g,V=w)):(L=h,B=f,z=m,nt=w,h>=0?(_=l,S=c,I=p,U=d,F=u,G=x,Y=g,V=y):(_=c,S=l,I=d,U=p,F=x,G=u,Y=y,V=g)),L===0)return null;let $=_/L,st=S/L,_t=1/L,Dt=I-$*B,re=U-st*B,Q=F-$*z,wt=G-st*z,Bt=Y-$*nt,Jt=V-st*nt,At=Bt*wt-Jt*Q,Yt=Dt*Jt-re*Bt,ze=Q*re-wt*Dt;if(s){if(At<0||Yt<0||ze<0)return null}else if((At<0||Yt<0||ze<0)&&(At>0||Yt>0||ze>0))return null;let Zt=At+Yt+ze;if(Zt===0)return null;let fe=_t*(At*B+Yt*z+ze*nt);return(Zt>0?fe<0:fe>0)?null:this.at(fe/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vf=new Re,Js=new Cs,gl=new ci,Hf=new D,xl=new D,_l=new D,yl=new D,Wf=new D,Xf=new D,qf=new D,vl=new ht,Ml=new ht,Sl=new ht,lu=new We,bl=new We,Yf=new D,Tl=new D,H=class extends ln{constructor(t=new Le,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){bl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let p=l[c];p!==0&&(lu.fromBufferAttribute(o[c],e),a?bl.addScaledVector(lu,p):bl.addScaledVector(lu.sub(i),p))}i.add(bl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(gl.containsPoint(Js.origin)===!1&&(Js.intersectSphere(gl,Hf)===null||Js.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(Vf.copy(r).invert(),Js.copy(t.ray).applyMatrix4(Vf),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,x=d.length;u<x;u++){let m=d[u],g=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,A=w;v<A;v+=3){let b=a.getX(v),_=a.getX(v+1),S=a.getX(v+2);s=wl(this,g,t,i,c,h,p,b,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=u,g=x;m<g;m+=3){let y=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);s=wl(this,o,t,i,c,h,p,y,w,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,x=d.length;u<x;u++){let m=d[u],g=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,A=w;v<A;v+=3){let b=v,_=v+1,S=v+2;s=wl(this,g,t,i,c,h,p,b,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=u,g=x;m<g;m+=3){let y=m,w=m+1,v=m+2;s=wl(this,o,t,i,c,h,p,y,w,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Tg(n,t,e,i,s,r,o,a){let l;if(t.side===Mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Us,a),l===null)return null;Tl.copy(a),Tl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Tl);return c<e.near||c>e.far?null:{distance:c,point:Tl.clone(),object:n}}function wl(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,xl),n.getVertexAttribute("position",l,_l),n.getVertexAttribute("position",c,yl);let h=Tg(n,t,e,i,xl,_l,yl,Yf);if(h){let p=new D;Wr.getBarycoord(Yf,xl,_l,yl,p),s&&(n.getVertexAttribute("uv",a,vl),n.getVertexAttribute("uv",l,Ml),n.getVertexAttribute("uv",c,Sl),h.uv=new ht().addScaledVector(vl,p.x).addScaledVector(Ml,p.y).addScaledVector(Sl,p.z)),r&&(n.getVertexAttribute("uv1",a,vl),n.getVertexAttribute("uv1",l,Ml),n.getVertexAttribute("uv1",c,Sl),h.uv1=new ht().addScaledVector(vl,p.x).addScaledVector(Ml,p.y).addScaledVector(Sl,p.z)),o&&(n.getVertexAttribute("normal",a,Wf),n.getVertexAttribute("normal",l,Xf),n.getVertexAttribute("normal",c,qf),h.normal=new D().addScaledVector(Wf,p.x).addScaledVector(Xf,p.y).addScaledVector(qf,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Wr.getNormal(xl,_l,yl,d.normal),h.face=d,h.barycoord=p}return h}var qo=class extends Fn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=en,h=en,p,d){super(null,o,a,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class extends En{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new Re,Zf=new Re,Al=[],$f=new Gi,wg=new Re,Co=new H,Io=new ci,js=class extends H{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,wg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),$f.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union($f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),Io.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(i),t.ray.intersectsSphere(Io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Zf.multiplyMatrices(i,Dr),Co.matrixWorld=Zf,Co.raycast(t,Al);for(let o=0,a=Al.length;o<a;o++){let l=Al[o];l.instanceId=r,l.object=this,e.push(l)}Al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(s*this.count),s,this.count,Cc,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ks=new ci,Ag=new ht(.5,.5),El=new D,Is=class{constructor(t=new wi,e=new wi,i=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=oi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],f=r[7],u=r[8],x=r[9],m=r[10],g=r[11],y=r[12],w=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,g-u,A-y).normalize(),s[1].setComponents(c+o,f+h,g+u,A+y).normalize(),s[2].setComponents(c+a,f+p,g+x,A+w).normalize(),s[3].setComponents(c-a,f-p,g-x,A-w).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,g-m,A-v).normalize();else if(s[4].setComponents(c-l,f-d,g-m,A-v).normalize(),e===oi)s[5].setComponents(c+l,f+d,g+m,A+v).normalize();else if(e===kr)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=Ag.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(El.x=s.normal.x>0?t.max.x:t.min.x,El.y=s.normal.y>0?t.max.y:t.min.y,El.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new Re,Ql=class n{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var tr=class extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jl=new D,tc=new D,Kf=new Re,Po=new Cs,Rl=new ci,cu=new D,Qf=new D,Zr=class extends ln{constructor(t=new Le,e=new tr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)jl.fromBufferAttribute(e,s-1),tc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=jl.distanceTo(tc);t.setAttribute("lineDistance",new $t(i,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,t.ray.intersectsSphere(Rl)===!1)return;Kf.copy(s).invert(),Po.copy(t.ray).applyMatrix4(Kf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let x=f,m=u-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),w=Cl(this,t,Po,l,g,y,x);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(u-1),m=h.getX(f),g=Cl(this,t,Po,l,x,m,u-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let x=f,m=u-1;x<m;x+=c){let g=Cl(this,t,Po,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Cl(this,t,Po,l,u-1,f,u-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(jl.fromBufferAttribute(a,s),tc.fromBufferAttribute(a,r),e.distanceSqToSegment(jl,tc,cu,Qf)>i)return;cu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(cu);if(!(c<t.near||c>t.far))return{distance:c,point:Qf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var jf=new D,tp=new D,Yo=class extends Zr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)jf.fromBufferAttribute(e,s),tp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+jf.distanceTo(tp);t.setAttribute("lineDistance",new $t(i,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ec=class extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ep=new Re,_u=new Cs,Il=new ci,Pl=new D,$r=class extends ln{constructor(t=new Le,e=new ec){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,t.ray.intersectsSphere(Il)===!1)return;ep.copy(s).invert(),_u.copy(t.ray).applyMatrix4(ep);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let u=d,x=f;u<x;u++){let m=c.getX(u);Pl.fromBufferAttribute(p,m),np(Pl,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let u=d,x=f;u<x;u++)Pl.fromBufferAttribute(p,u),np(Pl,u,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function np(n,t,e,i,s,r,o){let a=_u.distanceSqToPoint(n);if(a<e){let l=new D;_u.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends Fn{constructor(t=[],e=ps,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$o=class extends Fn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Fn{constructor(t,e,i=Ai,s,r,o,a=en,l=en,c,h=zi,p=1){if(h!==zi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jo=class extends us{constructor(t,e=Ai,i=ps,s,r,o=en,a=en,l,c=zi){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ko=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xe=class n extends Le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],d=0,f=0;u("z","y","x",-1,-1,i,e,t,o,r,0),u("z","y","x",1,-1,i,e,-t,o,r,1),u("x","z","y",1,1,t,i,e,s,o,2),u("x","z","y",1,-1,t,i,-e,s,o,3),u("x","y","z",1,-1,t,e,i,s,r,4),u("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2));function u(x,m,g,y,w,v,A,b,_,S,L){let I=v/_,U=A/S,B=v/2,F=A/2,G=b/2,z=_+1,Y=S+1,V=0,nt=0,$=new D;for(let st=0;st<Y;st++){let _t=st*U-F;for(let Dt=0;Dt<z;Dt++){let re=Dt*I-B;$[x]=re*y,$[m]=_t*w,$[g]=G,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[g]=b>0?1:-1,h.push($.x,$.y,$.z),p.push(Dt/_),p.push(1-st/S),V+=1}}for(let st=0;st<S;st++)for(let _t=0;_t<_;_t++){let Dt=d+_t+z*st,re=d+_t+z*(st+1),Q=d+(_t+1)+z*(st+1),wt=d+(_t+1)+z*st;l.push(Dt,re,wt),l.push(re,Q,wt),nt+=6}a.addGroup(f,nt,L),f+=nt,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ds=class n extends Le{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,p=Math.PI/2*t,d=e,f=2*p+d,u=i*2+r,x=s+1,m=new D,g=new D;for(let y=0;y<=u;y++){let w=0,v=0,A=0,b=0;if(y<=i){let L=y/i,I=L*Math.PI/2;v=-h-t*Math.cos(I),A=t*Math.sin(I),b=-t*Math.cos(I),w=L*p}else if(y<=i+r){let L=(y-i)/r;v=-h+L*e,A=t,b=0,w=p+L*d}else{let L=(y-i-r)/i,I=L*Math.PI/2;v=h+t*Math.sin(I),A=t*Math.cos(I),b=t*Math.sin(I),w=p+d+L*p}let _=Math.max(0,Math.min(1,w/f)),S=0;y===0?S=-.5/s:y===u&&(S=.5/s);for(let L=0;L<=s;L++){let I=L/s,U=I*Math.PI*2,B=Math.sin(U),F=Math.cos(U);g.x=-A*F,g.y=v,g.z=A*B,a.push(g.x,g.y,g.z),m.set(-A*F,b,A*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+S,_)}if(y>0){let L=(y-1)*x;for(let I=0;I<s;I++){let U=L+I,B=L+I+1,F=y*x+I,G=y*x+I+1;o.push(U,B,F),o.push(B,G,F)}}}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ps=class n extends Le{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){let f=i+p/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qe=class n extends Le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],f=[],u=0,x=[],m=i/2,g=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function y(){let v=new D,A=new D,b=0,_=(e-t)/i;for(let S=0;S<=r;S++){let L=[],I=S/r,U=I*(e-t)+t;for(let B=0;B<=s;B++){let F=B/s,G=F*l+a,z=Math.sin(G),Y=Math.cos(G);A.x=U*z,A.y=-I*i+m,A.z=U*Y,p.push(A.x,A.y,A.z),v.set(z,_,Y).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-I),L.push(u++)}x.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let I=x[L][S],U=x[L+1][S],B=x[L+1][S+1],F=x[L][S+1];(t>0||L!==0)&&(h.push(I,U,F),b+=3),(e>0||L!==r-1)&&(h.push(U,B,F),b+=3)}c.addGroup(g,b,0),g+=b}function w(v){let A=u,b=new ht,_=new D,S=0,L=v===!0?t:e,I=v===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,m*I,0),d.push(0,I,0),f.push(.5,.5),u++;let U=u;for(let B=0;B<=s;B++){let G=B/s*l+a,z=Math.cos(G),Y=Math.sin(G);_.x=L*Y,_.y=m*I,_.z=L*z,p.push(_.x,_.y,_.z),d.push(0,I,0),b.x=z*.5+.5,b.y=Y*.5*I+.5,f.push(b.x,b.y),u++}for(let B=0;B<s;B++){let F=A+B,G=U+B;v===!0?h.push(G,G+1,F):h.push(G+1,G,F),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fs=class n extends Qe{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nc=class n extends Le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new D,v=new D,A=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],w),f(e[b+1],v),f(e[b+2],A),l(w,v,A,y)}function l(y,w,v,A){let b=A+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let L=y.clone().lerp(v,S/b),I=w.clone().lerp(v,S/b),U=b-S;for(let B=0;B<=U;B++)B===0&&S===b?_[S][B]=L:_[S][B]=L.clone().lerp(I,B/U)}for(let S=0;S<b;S++)for(let L=0;L<2*(b-S)-1;L++){let I=Math.floor(L/2);L%2===0?(d(_[S][I+1]),d(_[S+1][I]),d(_[S][I])):(d(_[S][I+1]),d(_[S+1][I+1]),d(_[S+1][I]))}}function c(y){let w=new D;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(y),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let y=new D;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let v=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;o.push(v,1-A)}u(),p()}function p(){for(let y=0;y<o.length;y+=6){let w=o[y+0],v=o[y+2],A=o[y+4],b=Math.max(w,v,A),_=Math.min(w,v,A);b>.9&&_<.1&&(w<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let v=y*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function u(){let y=new D,w=new D,v=new D,A=new D,b=new ht,_=new ht,S=new ht;for(let L=0,I=0;L<r.length;L+=9,I+=6){y.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),b.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),S.set(o[I+4],o[I+5]),A.copy(y).add(w).add(v).divideScalar(3);let U=m(A);x(b,I+0,y,U),x(_,I+2,w,U),x(S,I+4,v,U)}}function x(y,w,v,A){A<0&&y.x===1&&(o[w]=y.x-1),v.x===0&&v.z===0&&(o[w]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ht:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],o=[],a=new D,l=new Re;for(let f=0;f<=t;f++){let u=f/t;s[f]=this.getTangentAt(u,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,u))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],f*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends ti{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*p+this.aX,c=d*p+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ic=class extends Jr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,p){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+p)+(l-a)/p;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ip=new D,sp=new D,hu=new Qu,uu=new Qu,du=new Qu,sc=class extends ti{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(sp.subVectors(s[0],s[1]).add(s[0]),c=sp);let p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ip.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ip),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),u<1e-4&&(u=x),m<1e-4&&(m=x),hu.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,u,x,m),uu.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,u,x,m),du.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,u,x,m)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),uu.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),du.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return i.set(hu.calc(l),uu.calc(l),du.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Eg(n,t){let e=1-n;return e*e*t}function Rg(n,t){return 2*(1-n)*n*t}function Cg(n,t){return n*n*t}function No(n,t,e,i){return Eg(n,t)+Rg(n,e)+Cg(n,i)}function Ig(n,t){let e=1-n;return e*e*e*t}function Pg(n,t){let e=1-n;return 3*e*e*n*t}function Lg(n,t){return 3*(1-n)*n*n*t}function Ng(n,t){return n*n*n*t}function Do(n,t,e,i,s){return Ig(n,t)+Pg(n,e)+Lg(n,i)+Ng(n,s)}var Qo=class extends ti{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rc=class extends ti{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y),Do(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends ti{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends ti{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends ti{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends ti{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y),No(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return i.set(rp(a,l.x,c.x,h.x,p.x),rp(a,l.y,c.y,h.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},yu=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:sc,CubicBezierCurve:Qo,CubicBezierCurve3:rc,EllipseCurve:Jr,LineCurve:jo,LineCurve3:oc,QuadraticBezierCurve:ta,QuadraticBezierCurve3:ac,SplineCurve:ea}),lc=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new yu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},na=class extends lc{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new jo(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ta(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Qo(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ea(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Jr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Kr=class extends na{constructor(t){super(t),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new na().fromJSON(s))}return this}};function Dg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=nm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=zg(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,p=l;for(let d=e;d<s;d+=e){let f=n[d],u=n[d+1];f<a&&(a=f),u<l&&(l=u),f>h&&(h=f),u>p&&(p=u)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return ia(r,o,e,a,l,c,0),o}function nm(n,t,e,i,s){let r;if(s===Jg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=op(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=op(o/i|0,n[o],n[o+1],r);return r&&Qr(r,r.next)&&(ra(r),r=r.next),r}function er(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Qr(e,e.next)||tn(e.prev,e,e.next)===0)){if(ra(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ia(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Wg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Fg(n,i,s,r):Ug(n)){t.push(l.i,n.i,c.i),ra(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Og(er(n),t),ia(n,t,e,i,s,r,2)):o===2&&Bg(n,t,e,i,s,r):ia(er(n),t,e,i,s,r,1);break}}}function Ug(n){let t=n.prev,e=n,i=n.next;if(tn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),p=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),u=i.next;for(;u!==t;){if(u.x>=h&&u.x<=d&&u.y>=p&&u.y<=f&&Lo(s,a,r,l,o,c,u.x,u.y)&&tn(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Fg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,d=o.y,f=Math.min(a,l,c),u=Math.min(h,p,d),x=Math.max(a,l,c),m=Math.max(h,p,d),g=vu(f,u,t,e,i),y=vu(x,m,t,e,i),w=n.prevZ,v=n.nextZ;for(;w&&w.z>=g&&v&&v.z<=y;){if(w.x>=f&&w.x<=x&&w.y>=u&&w.y<=m&&w!==s&&w!==o&&Lo(a,h,l,p,c,d,w.x,w.y)&&tn(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=x&&v.y>=u&&v.y<=m&&v!==s&&v!==o&&Lo(a,h,l,p,c,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=x&&w.y>=u&&w.y<=m&&w!==s&&w!==o&&Lo(a,h,l,p,c,d,w.x,w.y)&&tn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=u&&v.y<=m&&v!==s&&v!==o&&Lo(a,h,l,p,c,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Og(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Qr(i,s)&&sm(i,e,e.next,s)&&sa(i,s)&&sa(s,i)&&(t.push(i.i,e.i,s.i),ra(e),ra(e.next),e=n=s),e=e.next}while(e!==n);return er(e)}function Bg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yg(o,a)){let l=rm(o,a);o=er(o,o.next),l=er(l,l.next),ia(o,t,e,i,s,r,0),ia(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function zg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=nm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(qg(c))}s.sort(kg);for(let r=0;r<s.length;r++)e=Gg(s[r],e);return e}function kg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Gg(n,t){let e=Vg(n,t);if(!e)return t;let i=rm(e,n);return er(i,i.next),er(e,e.next)}function Vg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Qr(n,e))return e;do{if(Qr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&im(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let p=Math.abs(s-e.y)/(i-e.x);sa(e,n)&&(p<h||p===h&&(e.x>o.x||e.x===o.x&&Hg(o,e)))&&(o=e,h=p)}e=e.next}while(e!==a);return o}function Hg(n,t){return tn(n.prev,n,t.prev)<0&&tn(t.next,n,n.next)<0}function Wg(n,t,e,i){let s=n;do s.z===0&&(s.z=vu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Xg(s)}function Xg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function vu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function qg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function im(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Lo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&im(n,t,e,i,s,r,o,a)}function Yg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Zg(n,t)&&(sa(n,t)&&sa(t,n)&&$g(n,t)&&(tn(n.prev,n,t.prev)||tn(n,t.prev,t))||Qr(n,t)&&tn(n.prev,n,n.next)>0&&tn(t.prev,t,t.next)>0)}function tn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Qr(n,t){return n.x===t.x&&n.y===t.y}function sm(n,t,e,i){let s=Nl(tn(n,t,e)),r=Nl(tn(n,t,i)),o=Nl(tn(e,i,n)),a=Nl(tn(e,i,t));return!!(s!==r&&o!==a||s===0&&Ll(n,e,t)||r===0&&Ll(n,i,t)||o===0&&Ll(e,n,i)||a===0&&Ll(e,t,i))}function Ll(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Nl(n){return n>0?1:n<0?-1:0}function Zg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&sm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function sa(n,t){return tn(n.prev,n,n.next)<0?tn(n,t,n.next)>=0&&tn(n,n.prev,t)>=0:tn(n,t,n.prev)<0||tn(n,n.next,t)<0}function $g(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function rm(n,t){let e=Mu(n.i,n.x,n.y),i=Mu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function op(n,t,e,i){let s=Mu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ra(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Su=class{static triangulate(t,e,i=2){return Dg(t,e,i)}},Qs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ap(t),lp(i,t);let o=t.length;e.forEach(ap);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,lp(i,e[l]);let a=Su.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ap(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function lp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var oa=class n extends Le{constructor(t=new Kr([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Kg,w,v=!1,A,b,_,S;if(g){w=g.getSpacedPoints(h),v=!0,d=!1;let it=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,it),b=new D,_=new D,S=new D}d||(m=0,f=0,u=0,x=0);let L=a.extractPoints(c),I=L.shape,U=L.holes;!Qs.isClockWise(I)&&(I=I.reverse());for(let it=0,mt=U.length;it<mt;it++){let ft=U[it];Qs.isClockWise(ft)&&(U[it]=ft.reverse())}function F(it){let ft=10000000000000001e-36,Ft=it[0];for(let yt=1;yt<=it.length;yt++){let le=yt%it.length,kt=it[le],de=kt.x-Ft.x,be=kt.y-Ft.y,te=de*de+be*be,C=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Ft.x),Math.abs(Ft.y)),rt=ft*C*C;if(te<=rt){it.splice(le,1),yt--;continue}Ft=kt}}F(I),U.forEach(F);let G=U.length,z=I;for(let it=0;it<G;it++){let mt=U[it];I=I.concat(mt)}function Y(it,mt,ft){return mt||ee("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(mt,ft)}let V=I.length;function nt(it,mt,ft){let Ft,yt,le,kt=it.x-mt.x,de=it.y-mt.y,be=ft.x-it.x,te=ft.y-it.y,C=kt*kt+de*de,rt=kt*te-de*be;if(Math.abs(rt)>Number.EPSILON){let ct=Math.sqrt(C),gt=Math.sqrt(be*be+te*te),j=mt.x-de/ct,Xt=mt.y+kt/ct,Ut=ft.x-te/gt,Ot=ft.y+be/gt,R=((Ut-j)*te-(Ot-Xt)*be)/(kt*te-de*be);Ft=j+kt*R-it.x,yt=Xt+de*R-it.y;let M=Ft*Ft+yt*yt;if(M<=2)return new ht(Ft,yt);le=Math.sqrt(M/2)}else{let ct=!1;kt>Number.EPSILON?be>Number.EPSILON&&(ct=!0):kt<-Number.EPSILON?be<-Number.EPSILON&&(ct=!0):Math.sign(de)===Math.sign(te)&&(ct=!0),ct?(Ft=-de,yt=kt,le=Math.sqrt(C)):(Ft=kt,yt=de,le=Math.sqrt(C/2))}return new ht(Ft/le,yt/le)}let $=[];for(let it=0,mt=z.length,ft=mt-1,Ft=it+1;it<mt;it++,ft++,Ft++)ft===mt&&(ft=0),Ft===mt&&(Ft=0),$[it]=nt(z[it],z[ft],z[Ft]);let st=[],_t,Dt=$.concat();for(let it=0,mt=G;it<mt;it++){let ft=U[it];_t=[];for(let Ft=0,yt=ft.length,le=yt-1,kt=Ft+1;Ft<yt;Ft++,le++,kt++)le===yt&&(le=0),kt===yt&&(kt=0),_t[Ft]=nt(ft[Ft],ft[le],ft[kt]);st.push(_t),Dt=Dt.concat(_t)}let re;if(m===0)re=Qs.triangulateShape(z,U);else{let it=[],mt=[];for(let ft=0;ft<m;ft++){let Ft=ft/m,yt=f*Math.cos(Ft*Math.PI/2),le=u*Math.sin(Ft*Math.PI/2)+x;for(let kt=0,de=z.length;kt<de;kt++){let be=Y(z[kt],$[kt],le);Yt(be.x,be.y,-yt),Ft===0&&it.push(be)}for(let kt=0,de=G;kt<de;kt++){let be=U[kt];_t=st[kt];let te=[];for(let C=0,rt=be.length;C<rt;C++){let ct=Y(be[C],_t[C],le);Yt(ct.x,ct.y,-yt),Ft===0&&te.push(ct)}Ft===0&&mt.push(te)}}re=Qs.triangulateShape(it,mt)}let Q=re.length,wt=u+x;for(let it=0;it<V;it++){let mt=d?Y(I[it],Dt[it],wt):I[it];v?(_.copy(A.normals[0]).multiplyScalar(mt.x),b.copy(A.binormals[0]).multiplyScalar(mt.y),S.copy(w[0]).add(_).add(b),Yt(S.x,S.y,S.z)):Yt(mt.x,mt.y,0)}for(let it=1;it<=h;it++)for(let mt=0;mt<V;mt++){let ft=d?Y(I[mt],Dt[mt],wt):I[mt];v?(_.copy(A.normals[it]).multiplyScalar(ft.x),b.copy(A.binormals[it]).multiplyScalar(ft.y),S.copy(w[it]).add(_).add(b),Yt(S.x,S.y,S.z)):Yt(ft.x,ft.y,p/h*it)}for(let it=m-1;it>=0;it--){let mt=it/m,ft=f*Math.cos(mt*Math.PI/2),Ft=u*Math.sin(mt*Math.PI/2)+x;for(let yt=0,le=z.length;yt<le;yt++){let kt=Y(z[yt],$[yt],Ft);Yt(kt.x,kt.y,p+ft)}for(let yt=0,le=U.length;yt<le;yt++){let kt=U[yt];_t=st[yt];for(let de=0,be=kt.length;de<be;de++){let te=Y(kt[de],_t[de],Ft);v?Yt(te.x,te.y+w[h-1].y,w[h-1].x+ft):Yt(te.x,te.y,p+ft)}}}Bt(),Jt();function Bt(){let it=s.length/3;if(d){let mt=0,ft=V*mt;for(let Ft=0;Ft<Q;Ft++){let yt=re[Ft];ze(yt[2]+ft,yt[1]+ft,yt[0]+ft)}mt=h+m*2,ft=V*mt;for(let Ft=0;Ft<Q;Ft++){let yt=re[Ft];ze(yt[0]+ft,yt[1]+ft,yt[2]+ft)}}else{for(let mt=0;mt<Q;mt++){let ft=re[mt];ze(ft[2],ft[1],ft[0])}for(let mt=0;mt<Q;mt++){let ft=re[mt];ze(ft[0]+V*h,ft[1]+V*h,ft[2]+V*h)}}i.addGroup(it,s.length/3-it,0)}function Jt(){let it=s.length/3,mt=0;At(z,mt),mt+=z.length;for(let ft=0,Ft=U.length;ft<Ft;ft++){let yt=U[ft];At(yt,mt),mt+=yt.length}i.addGroup(it,s.length/3-it,1)}function At(it,mt){let ft=it.length;for(;--ft>=0;){let Ft=ft,yt=ft-1;yt<0&&(yt=it.length-1);for(let le=0,kt=h+m*2;le<kt;le++){let de=V*le,be=V*(le+1),te=mt+Ft+de,C=mt+yt+de,rt=mt+yt+be,ct=mt+Ft+be;Zt(te,C,rt,ct)}}}function Yt(it,mt,ft){l.push(it),l.push(mt),l.push(ft)}function ze(it,mt,ft){fe(it),fe(mt),fe(ft);let Ft=s.length/3,yt=y.generateTopUV(i,s,Ft-3,Ft-2,Ft-1);ue(yt[0]),ue(yt[1]),ue(yt[2])}function Zt(it,mt,ft,Ft){fe(it),fe(mt),fe(Ft),fe(mt),fe(ft),fe(Ft);let yt=s.length/3,le=y.generateSideWallUV(i,s,yt-6,yt-3,yt-2,yt-1);ue(le[0]),ue(le[1]),ue(le[3]),ue(le[1]),ue(le[2]),ue(le[3])}function fe(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function ue(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Qg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yu[s.type]().fromJSON(s)),new n(i,t.options)}},Kg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],p=t[i*3+2],d=t[s*3],f=t[s*3+1],u=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-p),new ht(d,1-u),new ht(x,1-g)]:[new ht(a,1-l),new ht(h,1-p),new ht(f,1-u),new ht(m,1-g)]}};function Qg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nr=class n extends nc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},aa=class n extends Le{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,p=new D,d=new ht,f=new D,u=new D,x=new D,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,u.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(u)}for(let y=0;y<=e;y++){let w=i+y*h*s,v=Math.sin(w),A=Math.cos(w);for(let b=0;b<=t.length-1;b++){p.x=t[b].x*v,p.y=t[b].y,p.z=t[b].x*A,o.push(p.x,p.y,p.z),d.x=y/e,d.y=b/(t.length-1),a.push(d.x,d.y);let _=l[3*b+0]*v,S=l[3*b+1],L=l[3*b+0]*A;c.push(_,S,L)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let v=w+y*t.length,A=v,b=v+t.length,_=v+t.length+1,S=v+1;r.push(A,b,S),r.push(_,S,b)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var mn=class n extends Le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,p=t/a,d=e/l,f=[],u=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let w=0;w<c;w++){let v=w*p-r;u.push(v,-y,0),x.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,v=y+c*(g+1),A=y+1+c*(g+1),b=y+1+c*g;f.push(w,v,b),f.push(v,A,b)}this.setIndex(f),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},la=class n extends Le{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],p=t,d=(e-t)/s,f=new D,u=new ht;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;f.x=p*Math.cos(g),f.y=p*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),u.x=(f.x/e+1)/2,u.y=(f.y/e+1)/2,h.push(u.x,u.y)}p+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let y=g+m,w=y,v=y+i+1,A=y+i+2,b=y+1;a.push(w,v,b),a.push(v,A,b)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Vn=class n extends Le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new D,d=new D,f=[],u=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],w=g/i,v=o+w*a,A=t*Math.cos(v),b=Math.sqrt(t*t-A*A),_=0;g===0&&o===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let L=S/e,I=s+L*r;p.x=-b*Math.cos(I),p.y=A,p.z=b*Math.sin(I),u.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),m.push(L+_,1-w),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let w=h[g][y+1],v=h[g][y],A=h[g+1][y],b=h[g+1][y+1];(g!==0||o>0)&&f.push(w,v,b),(g!==i-1||l<Math.PI)&&f.push(v,A,b)}this.setIndex(f),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ei=class n extends Le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new D,f=new D,u=new D;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),u.subVectors(f,d).normalize(),h.push(u.x,u.y,u.z),p.push(g/s),p.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,v=(s+1)*x+m;l.push(g,y,v),l.push(y,w,v)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(cp(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(cp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Cn(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function cp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ju(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var om={clone:lr,merge:Cn},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new We().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cc=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Je=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Hn=class extends hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hc=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ur(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ls=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Ls{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gu:r=t,a=2*e-i;break;case xu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gu:o=t,l=2*i-e;break;case xu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,u=(i-e)/(s-e),x=u*u,m=x*u,g=-d*m+2*d*x-d*u,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*u+1,w=(-1-f)*m+(1.5+f)*x+.5*u,v=f*m-f*x;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+y*o[c+A]+w*o[l+A]+v*o[p+A];return r}},fc=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),p=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*h;return r}},pc=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mc=class extends Ls{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let u=(i-e)/(s-e),x=1-u;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*u;return r}let d=a*2,f=t-1;for(let u=0;u!==a;++u){let x=o[c+u],m=o[l+u],g=f*d+u*2,y=p[g],w=p[g+1],v=t*d+u*2,A=h[v],b=h[v+1],_=ix(i,e,y,A,s);r[u]=am(_,x,w,b,m)}return r}};function am(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function nx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ix(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=am(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=nx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ni=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Dl(t.settings)&&(i.settings={inTangents:Ur(t.settings.inTangents,Array),outTangents:Ur(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new mc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case Zl:e=this.InterpolantFactoryMethodLinear;break;case Bl:e=this.InterpolantFactoryMethodSmooth;break;case pu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ne("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return pu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Dl(this.settings)&&(hp(this.settings.inTangents,t),hp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Dl(this.settings)&&(up(this.settings.inTangents,t),up(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&rg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*i,d=p-i,f=p+i;for(let u=0;u!==i;++u){let x=e[p+u];if(x!==e[d+u]||x!==e[f+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[p+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function up(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Zl;var Ns=class extends ni{constructor(t,e,i){super(t,e,i)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Uo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};gc.prototype.ValueTypeName="color";var xc=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};xc.prototype.ValueTypeName="number";var _c=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},ca=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ni{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Uo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};yc.prototype.ValueTypeName="vector";var vc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],u=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lm=new vc,Mc=class{constructor(t){this.manager=t!==void 0?t:lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ha=class extends ir{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fu=new Re,dp=new D,fp=new D,jr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dp.setFromMatrixPosition(t.matrixWorld),e.position.copy(dp),fp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(fu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(fu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ul=new D,Fl=new ai,Fi=new D,ua=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ul,Fl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ul,Fl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new D,pp=new ht,mp=new ht,vn=class extends ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,pp,mp),e.subVectors(mp,pp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bu=class extends jr{constructor(){super(new vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ko*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},da=class extends ir{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Tu=class extends jr{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},to=class extends ir{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fa=class extends ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wu=class extends jr{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ma=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Fr=-90,Or=1,eo=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Fr,Or,t,e);s.layers=this.layers,this.add(s);let r=new vn(Fr,Or,t,e);r.layers=this.layers,this.add(r);let o=new vn(Fr,Or,t,e);o.layers=this.layers,this.add(o);let a=new vn(Fr,Or,t,e);a.layers=this.layers,this.add(a);let l=new vn(Fr,Or,t,e);l.layers=this.layers,this.add(l);let c=new vn(Fr,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,d,f),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},Sc=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var td="\\[\\]\\.:\\/",sx=new RegExp("["+td+"]","g"),ed="[^"+td+"]",rx="[^"+td.replace("\\.","")+"]",ox=/((?:WC+[\/:])*)/.source.replace("WC",ed),ax=/(WCOD+)?/.source.replace("WCOD",rx),lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),hx=new RegExp("^"+ox+ax+lx+cx+"$"),ux=["material","materials","bones","map"],Ol=["__proto__","constructor","prototype"],Au=class{constructor(t,e,i){let s=i||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},$e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(t){let e=hx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ol.includes(i)||Ol.includes(e.objectIndex)||Ol.includes(s)||Ol.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Au;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hS=new Float32Array(1);var ad=class ad{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ad.prototype.isMatrix2=!0;var Eu=ad;function nd(n,t,e,i){let s=dx(i);switch(e){case Xu:return n*t;case Cc:return n*t/s.components*s.byteLength;case Ic:return n*t/s.components*s.byteLength;case Os:return n*t*2/s.components*s.byteLength;case Pc:return n*t*2/s.components*s.byteLength;case qu:return n*t*3/s.components*s.byteLength;case Ri:return n*t*4/s.components*s.byteLength;case Lc:return n*t*4/s.components*s.byteLength;case va:case Ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dc:case Fc:return Math.max(n,16)*Math.max(t,8)/4;case Nc:case Uc:return Math.max(n,8)*Math.max(t,8)/2;case Oc:case Bc:case kc:case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zc:case Ta:case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ih:case sh:case rh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case oh:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*8;case wa:case lh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dx(n){switch(n){case Wn:case Gu:return{byteLength:1,components:1};case io:case Vu:case Ei:return{byteLength:2,components:1};case Ec:case Rc:return{byteLength:2,components:4};case Ai:case Ac:case Bn:return{byteLength:4,components:1};case Hu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Im(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _x(n){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,p),l.onUploadCallback();let u;if(h instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=n.HALF_FLOAT;else if(h instanceof Uint16Array)u=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=n.SHORT;else if(h instanceof Uint32Array)u=n.UNSIGNED_INT;else if(h instanceof Int32Array)u=n.INT;else if(h instanceof Int8Array)u=n.BYTE;else if(h instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let p=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,p);else{d.sort(s);let f=0;for(let u=1;u<d.length;u++){let x=d[f],m=d[u];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let u=0,x=d.length;u<x;u++){let m=d[u];n.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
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
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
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
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h_=`#ifdef USE_ANISOTROPY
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
#endif`,u_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m_=`PhysicalMaterial material;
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
#endif`,g_=`uniform sampler2D dfgLUT;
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
}`,x_=`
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R_=`#if defined( USE_POINTS_UV )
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
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L_=`#if defined( USE_MORPHCOLORS )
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
#endif`,N_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`#ifdef USE_MORPHTARGETS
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
#endif`,U_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iy=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yy=`uniform sampler2D t2D;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform float backgroundBlurriness;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`#include <common>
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
}`,wy=`#if DEPTH_PACKING == 3200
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
}`,Ay=`#define DISTANCE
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
}`,Ey=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`uniform float scale;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Dy=`#define LAMBERT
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
}`,Uy=`#define LAMBERT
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
}`,Fy=`#define MATCAP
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
}`,Oy=`#define MATCAP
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
}`,By=`#define NORMAL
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
}`,zy=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,Gy=`#define PHONG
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
}`,Vy=`#define STANDARD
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
}`,Hy=`#define STANDARD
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
}`,Wy=`#define TOON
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
}`,Xy=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,$y=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:yx,alphahash_pars_fragment:vx,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:bx,alphatest_pars_fragment:Tx,aomap_fragment:wx,aomap_pars_fragment:Ax,batching_pars_vertex:Ex,batching_vertex:Rx,begin_vertex:Cx,beginnormal_vertex:Ix,bsdfs:Px,iridescence_fragment:Lx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Ox,color_fragment:Bx,color_pars_fragment:zx,color_pars_vertex:kx,color_vertex:Gx,common:Vx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Wx,displacementmap_vertex:Xx,emissivemap_fragment:qx,emissivemap_pars_fragment:Yx,colorspace_fragment:Zx,colorspace_pars_fragment:$x,envmap_fragment:Jx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:Qx,envmap_pars_vertex:jx,envmap_physical_pars_fragment:h_,envmap_vertex:t_,fog_vertex:e_,fog_pars_vertex:n_,fog_fragment:i_,fog_pars_fragment:s_,gradientmap_pars_fragment:r_,lightmap_pars_fragment:o_,lights_lambert_fragment:a_,lights_lambert_pars_fragment:l_,lights_pars_begin:c_,lights_toon_fragment:u_,lights_toon_pars_fragment:d_,lights_phong_fragment:f_,lights_phong_pars_fragment:p_,lights_physical_fragment:m_,lights_physical_pars_fragment:g_,lights_fragment_begin:x_,lights_fragment_maps:__,lights_fragment_end:y_,lightprobes_pars_fragment:v_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:b_,logdepthbuf_vertex:T_,map_fragment:w_,map_pars_fragment:A_,map_particle_fragment:E_,map_particle_pars_fragment:R_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:I_,morphinstance_vertex:P_,morphcolor_vertex:L_,morphnormal_vertex:N_,morphtarget_pars_vertex:D_,morphtarget_vertex:U_,normal_fragment_begin:F_,normal_fragment_maps:O_,normal_pars_fragment:B_,normal_pars_vertex:z_,normal_vertex:k_,normalmap_pars_fragment:G_,clearcoat_normal_fragment_begin:V_,clearcoat_normal_fragment_maps:H_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:X_,opaque_fragment:q_,packing:Y_,premultiplied_alpha_fragment:Z_,project_vertex:$_,dithering_fragment:J_,dithering_pars_fragment:K_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:j_,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ey,shadowmap_vertex:ny,shadowmask_pars_fragment:iy,skinbase_vertex:sy,skinning_pars_vertex:ry,skinning_vertex:oy,skinnormal_vertex:ay,specularmap_fragment:ly,specularmap_pars_fragment:cy,tonemapping_fragment:hy,tonemapping_pars_fragment:uy,transmission_fragment:dy,transmission_pars_fragment:fy,uv_pars_fragment:py,uv_pars_vertex:my,uv_vertex:gy,worldpos_vertex:xy,background_vert:_y,background_frag:yy,backgroundCube_vert:vy,backgroundCube_frag:My,cube_vert:Sy,cube_frag:by,depth_vert:Ty,depth_frag:wy,distance_vert:Ay,distance_frag:Ey,equirect_vert:Ry,equirect_frag:Cy,linedashed_vert:Iy,linedashed_frag:Py,meshbasic_vert:Ly,meshbasic_frag:Ny,meshlambert_vert:Dy,meshlambert_frag:Uy,meshmatcap_vert:Fy,meshmatcap_frag:Oy,meshnormal_vert:By,meshnormal_frag:zy,meshphong_vert:ky,meshphong_frag:Gy,meshphysical_vert:Vy,meshphysical_frag:Hy,meshtoon_vert:Wy,meshtoon_frag:Xy,points_vert:qy,points_frag:Yy,shadow_vert:Zy,shadow_frag:$y,sprite_vert:Jy,sprite_frag:Ky},Ca=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xe(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:sr});r.uniforms.tEquirect.value=e;let o=new H(s,r),a=e.minFilter;return e.minFilter===or&&(e.minFilter=Un),new eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},fh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new eo(1,10,null),this._boxMesh=new H(new xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ps||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=hm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ph(n,t,e){return new Ca(n,{minFilter:or,generateMipmaps:t,type:Ei,colorSpace:Fo,depthBuffer:e})}function ro(n,t,e){return new Rn({name:n,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:Mn,blending:sr,depthTest:!1,depthWrite:!1})}function cm(n){return ro(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hm(n){return ro(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qy=256,um=256,jy=512,hd=class{constructor(t){this._cubeMapGenerator=new fh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ch(6/r),16),Qy),a=Math.min(2*o,um),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ph(o,!1,!1),i.texture.minFilter=Un);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=tv());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ps||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ch(s),um),jy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ph(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function tv(){return ro("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},qi={basic:{uniforms:Cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Cn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Cn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Cn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Cn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Cn([Lt.points,Lt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Cn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Cn([Lt.common,Lt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Cn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Cn([Lt.sprite,Lt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Cn([Lt.common,Lt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Cn([Lt.lights,Lt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};qi.physical={uniforms:Cn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var uh={r:0,b:0,g:0},ev=new Re,Pm=new ce;Pm.set(-1,0,0,0,1,0,0,0,1);function nv(n,t,e,i,s,r){let o=new Ht(0),a=s===!0?0:1,l,c,h=null,p=0,d=null,f=new WeakMap,u=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ps||_===Fs||_===_a||_===ya)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){let b=A.background,_=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));let S=A.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;u===null&&(u=new hd(n)),_.renderTarget=u.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(A){let b=!1,_=x(A);_===null?w(o,a):_&&_.isColor&&(w(_,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(A,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new H(new xe(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:lr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pm),c.material.toneMapped=Ee.getTransfer(_.colorSpace)!==Ue,(h!==_||p!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,p=_.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new H(new mn(2,2),new Rn({name:"BackgroundMaterial",uniforms:lr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(_.colorSpace)!==Ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||p!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,p=_.version,d=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,b){A.getRGB(uh,ju(n)),e.buffers.color.setClear(uh.r,uh.g,uh.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return o},setClearColor:function(A,b=1){o.set(A),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:g,addToRenderList:y,dispose:v}}function iv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(U,B,F,G,z){let Y=!1,V=p(U,G,F,B);r!==V&&(r=V,c(r.object)),Y=f(U,G,F,z),Y&&u(U,G,F,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(U,B,F,G),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function p(U,B,F,G){let z=G.wireframe===!0,Y=i[B.id];Y===void 0&&(Y={},i[B.id]=Y);let V=U.isInstancedMesh===!0?U.id:0,nt=Y[V];nt===void 0&&(nt={},Y[V]=nt);let $=nt[F.id];$===void 0&&($={},nt[F.id]=$);let st=$[z];return st===void 0&&(st=d(l()),$[z]=st),st}function d(U){let B=[],F=[],G=[];for(let z=0;z<e;z++)B[z]=0,F[z]=0,G[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:F,attributeDivisors:G,object:U,attributes:{},index:null}}function f(U,B,F,G){let z=r.attributes,Y=B.attributes,V=0,nt=F.getAttributes();for(let $ in nt)if(nt[$].location>=0){let _t=z[$],Dt=Y[$];if(Dt===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(Dt=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(Dt=U.instanceColor)),_t===void 0||_t.attribute!==Dt||Dt&&_t.data!==Dt.data)return!0;V++}return r.attributesNum!==V||r.index!==G}function u(U,B,F,G){let z={},Y=B.attributes,V=0,nt=F.getAttributes();for(let $ in nt)if(nt[$].location>=0){let _t=Y[$];_t===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor));let Dt={};Dt.attribute=_t,_t&&_t.data&&(Dt.data=_t.data),z[$]=Dt,V++}r.attributes=z,r.attributesNum=V,r.index=G}function x(){let U=r.newAttributes;for(let B=0,F=U.length;B<F;B++)U[B]=0}function m(U){g(U,0)}function g(U,B){let F=r.newAttributes,G=r.enabledAttributes,z=r.attributeDivisors;F[U]=1,G[U]===0&&(n.enableVertexAttribArray(U),G[U]=1),z[U]!==B&&(n.vertexAttribDivisor(U,B),z[U]=B)}function y(){let U=r.newAttributes,B=r.enabledAttributes;for(let F=0,G=B.length;F<G;F++)B[F]!==U[F]&&(n.disableVertexAttribArray(F),B[F]=0)}function w(U,B,F,G,z,Y,V){V===!0?n.vertexAttribIPointer(U,B,F,z,Y):n.vertexAttribPointer(U,B,F,G,z,Y)}function v(U,B,F,G){x();let z=G.attributes,Y=F.getAttributes(),V=B.defaultAttributeValues;for(let nt in Y){let $=Y[nt];if($.location>=0){let st=z[nt];if(st===void 0&&(nt==="instanceMatrix"&&U.instanceMatrix&&(st=U.instanceMatrix),nt==="instanceColor"&&U.instanceColor&&(st=U.instanceColor)),st!==void 0){let _t=st.normalized,Dt=st.itemSize,re=t.get(st);if(re===void 0)continue;let Q=re.buffer,wt=re.type,Bt=re.bytesPerElement,Jt=wt===n.INT||wt===n.UNSIGNED_INT||st.gpuType===Ac;if(st.isInterleavedBufferAttribute){let At=st.data,Yt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,ze=st.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Zt=0;Zt<$.locationSize;Zt++)g($.location+Zt,At.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Zt=0;Zt<$.locationSize;Zt++)m($.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Zt=0;Zt<$.locationSize;Zt++)w($.location+Zt,Dt/$.locationSize,wt,_t,Yt*Bt,(ze+Dt/$.locationSize*Zt)*Bt,Jt)}else{if(st.isInstancedBufferAttribute){for(let At=0;At<$.locationSize;At++)g($.location+At,st.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let At=0;At<$.locationSize;At++)m($.location+At);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let At=0;At<$.locationSize;At++)w($.location+At,Dt/$.locationSize,wt,_t,Dt*Bt,Dt/$.locationSize*At*Bt,Jt)}}else if(V!==void 0){let _t=V[nt];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv($.location,_t);break;case 3:n.vertexAttrib3fv($.location,_t);break;case 4:n.vertexAttrib4fv($.location,_t);break;default:n.vertexAttrib1fv($.location,_t)}}}}y()}function A(){L();for(let U in i){let B=i[U];for(let F in B){let G=B[F];for(let z in G){let Y=G[z];for(let V in Y)h(Y[V].object),delete Y[V];delete G[z]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;let B=i[U.id];for(let F in B){let G=B[F];for(let z in G){let Y=G[z];for(let V in Y)h(Y[V].object),delete Y[V];delete G[z]}}delete i[U.id]}function _(U){for(let B in i){let F=i[B];for(let G in F){let z=F[G];if(z[U.id]===void 0)continue;let Y=z[U.id];for(let V in Y)h(Y[V].object),delete Y[V];delete z[U.id]}}}function S(U){for(let B in i){let F=i[B],G=U.isInstancedMesh===!0?U.id:0,z=F[G];if(z!==void 0){for(let Y in z){let V=z[Y];for(let nt in V)h(V[nt].object),delete V[nt];delete z[Y]}delete F[G],Object.keys(F).length===0&&delete i[B]}}}function L(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function sv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function rv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ri&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Wn&&_!==Bn&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:A,samples:b}}function ov(n){let t=this,e=null,i=0,s=!1,r=!1,o=new wi,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||i!==0||s;return s=d,i=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,f){let u=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||u===null||u.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,w=y*4,v=g.clippingState||null;l.value=v,v=h(u,d,w,f);for(let A=0;A!==w;++A)v[A]=e[A];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,d,f,u){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,u!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,v=f;w!==x;++w,v+=4)o.copy(p[w]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var dm=256,av=3,lv=20,Lm=256,Nm=16,cv=3,hv=new D,uv=new Ht,mh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=hv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,u=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(uv));let m=new eo(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=u,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dm,ch(t))}_fromTexture(t,e){t.mapping===ps||t.mapping===Fs?this._setSize(t.image.length===0?dm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ph(t,!1,!1),i=Math.log2(t)-av;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ph(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=fv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-cv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Lm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=pv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function dv(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lm}u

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
	`)}function fv(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nm}},`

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
	`)}function pv(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lv}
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
	`)}function mv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===_a||f===ya)if(t.has(d)){let u=t.get(d).texture;return a(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let x=new Ca(u.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,u=f===_a||f===ya,x=f===ps||f===Fs;if(u||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new mh(n)),m=u?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return u&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new mh(n)),m=u?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===_a?d.mapping=ps:f===ya&&(d.mapping=Fs),d}function l(d){let f=0,u=6;for(let x=0;x<u;x++)d[x]!==void 0&&f++;return f===u}function c(d){let f=d.target;f.removeEventListener("dispose",c);let u=t.get(f);u!==void 0&&(t.delete(f),u.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function gv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Bi("WebGLRenderer: "+i+" extension not supported."),s}}}function xv(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let x=r.get(u);x&&(t.remove(x),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(u){let x=u.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function p(u){let x=u.index,m=u.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,w=m.count>=65535?qr:Xr,v=new w(Math.ceil(y/3)*6,1),A=v.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,L=0;S<y;S+=3){let I=_[S+0],U=_[S+1],B=_[S+2];A[L++]=I,A[L++]=U,A[L++]=U,A[L++]=B,A[L++]=B,A[L++]=I}}else{g=m.version;for(let _=0,S=0;_<y;_+=3){let L=_+0,I=_+1,U=_+2;A[S++]=L,A[S++]=I,A[S++]=I,A[S++]=U,A[S++]=U,A[S++]=L}}v.version=g;let b=r.get(u);b&&t.remove(b),r.set(u,v)}function d(u){let x=r.get(u);if(x){let m=u.index;m!==null&&x.version<m.version&&p(u)}else p(u);return r.get(u)}function f(){for(let u in s){let x=s[u].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function _v(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function c(p,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,p*o,f),e.update(d,i,f))}function h(p,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function vv(n,t,e){let i=new WeakMap,s=new We;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==p){let L=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),u===!0&&(w=2),x===!0&&(w=3);let v=a.attributes.position.count*w,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*A*4*p),_=new Go(b,v,A,p);_.type=Bn,_.needsUpdate=!0;let S=w*4;for(let I=0;I<p;I++){let U=m[I],B=g[I],F=y[I],G=v*A*4*I;for(let z=0;z<U.count;z++){let Y=z*S;f===!0&&(s.fromBufferAttribute(U,z),b[G+Y+0]=s.x,b[G+Y+1]=s.y,b[G+Y+2]=s.z,b[G+Y+3]=0),u===!0&&(s.fromBufferAttribute(B,z),b[G+Y+4]=s.x,b[G+Y+5]=s.y,b[G+Y+6]=s.z,b[G+Y+7]=0),x===!0&&(s.fromBufferAttribute(F,z),b[G+Y+8]=s.x,b[G+Y+9]=s.y,b[G+Y+10]=s.z,b[G+Y+11]=F.itemSize===4?s.w:1)}}d={count:p,texture:_,size:new ht(v,A)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let u=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",u),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Mv(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Sv={[Nu]:"LINEAR_TONE_MAPPING",[Du]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[xa]:"ACES_FILMIC_TONE_MAPPING",[Ou]:"AGX_TONE_MAPPING",[Bu]:"NEUTRAL_TONE_MAPPING",[Fu]:"CUSTOM_TONE_MAPPING"};function bv(n,t,e,i,s,r){let o=new Qn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Le;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let p=new cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new H(h,p),f=new fa(-1,1,1,-1,0,1),u=null,x=null,m=!1,g,y=null,w=[],v=!1,A=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let S=0;S<w.length;S++){let L=w[S];L.setSize&&L.setSize(b,_)}},this.setEffects=function(b){w=b,v=w.length>0&&w[0].isRenderPass===!0;let _=o.width,S=o.height;w.length>0&&a===null&&(a=new Qn(_,S,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(_,S,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(I=>I.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new us(_,S),r===!0&&(c.format=Wi,c.type=ar)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let I=0;I<w.length;I++){let U=w[I];U.setSize&&U.setSize(_,S),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===Hi&&w.length===0)return!1;if(y=_,_!==null){let S=_.width,L=_.height;(o.width!==S||o.height!==L)&&this.setSize(S,L)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Hi,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),S=(_-A)/1e3;A=_;let L=o,I=a;for(let U=0;U<w.length;U++){let B=w[U];B.enabled!==!1&&(B.render(b,I,L,S),B.needsSwap!==!1&&(L=I,I=I===a?l:a))}if(u!==b.outputColorSpace||x!==b.toneMapping){u=b.outputColorSpace,x=b.toneMapping,p.defines={},Ee.getTransfer(u)===Ue&&(p.defines.SRGB_TRANSFER="");let U=Sv[x];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(y),b.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Dm=new Fn,Um=new us(1,1),Fm=new Jo(1),Om=new Go,Bm=new Kl,zm=new Zo,fm=[],pm=[],mm=new Float32Array(16),gm=new Float32Array(9),xm=new Float32Array(4);function oo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=fm[s];if(r===void 0&&(r=new Float32Array(s),fm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xh(n,t){let e=pm[t];e===void 0&&(e=new Int32Array(t),pm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Tv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function Rv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;xm.set(i),n.uniformMatrix2fv(this.addr,!1,xm),xn(e,i)}}function Cv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;gm.set(i),n.uniformMatrix3fv(this.addr,!1,gm),xn(e,i)}}function Iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;mm.set(i),n.uniformMatrix4fv(this.addr,!1,mm),xn(e,i)}}function Pv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function Dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function Uv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function _h(n){return n.version===0&&(n.compareFunction=$u,n.needsUpdate=!0),n}function zv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=_h(Um):r=Dm,e.setTexture2D(t||r,s)}function kv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Bm,s)}function Gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=_h(Fm):r=zm,e.setTextureCube(t||r,s)}function Vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Om,s)}function Hv(n){switch(n){case 5126:return Tv;case 35664:return wv;case 35665:return Av;case 35666:return Ev;case 35674:return Rv;case 35675:return Cv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Nv;case 35669:case 35673:return Dv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Vv}}function Wv(n,t){n.uniform1fv(this.addr,t)}function Xv(n,t){let e=oo(t,this.size,2);n.uniform2fv(this.addr,e)}function qv(n,t){let e=oo(t,this.size,3);n.uniform3fv(this.addr,e)}function Yv(n,t){let e=oo(t,this.size,4);n.uniform4fv(this.addr,e)}function Zv(n,t){let e=oo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $v(n,t){let e=oo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jv(n,t){let e=oo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kv(n,t){n.uniform1iv(this.addr,t)}function Qv(n,t){n.uniform2iv(this.addr,t)}function jv(n,t){n.uniform3iv(this.addr,t)}function t1(n,t){n.uniform4iv(this.addr,t)}function e1(n,t){n.uniform1uiv(this.addr,t)}function n1(n,t){n.uniform2uiv(this.addr,t)}function i1(n,t){n.uniform3uiv(this.addr,t)}function s1(n,t){n.uniform4uiv(this.addr,t)}function r1(n,t,e){let i=this.cache,s=t.length,r=xh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=_h(Um):o=Dm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function o1(n,t,e){let i=this.cache,s=t.length,r=xh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bm,r[o])}function a1(n,t,e){let i=this.cache,s=t.length,r=xh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=_h(Fm):o=zm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function l1(n,t,e){let i=this.cache,s=t.length,r=xh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Om,r[o])}function c1(n){switch(n){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return Zv;case 35675:return $v;case 35676:return Jv;case 5124:case 35670:return Kv;case 35667:case 35671:return Qv;case 35668:case 35672:return jv;case 35669:case 35673:return t1;case 5125:return e1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return l1}}var ud=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hv(e.type)}},dd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c1(e.type)}},fd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ld=/(\w+)(\])?(\[|\.)?/g;function _m(n,t){n.seq.push(t),n.map[t.id]=t}function h1(n,t,e){let i=n.name,s=i.length;for(ld.lastIndex=0;;){let r=ld.exec(i),o=ld.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_m(e,c===void 0?new ud(a,n,t):new dd(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new fd(a),_m(e,p)),e=p}}}var so=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);h1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ym(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var u1=37297,d1=0;function f1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var vm=new ce;function p1(n){Ee._getMatrix(vm,Ee.workingColorSpace,n);let t=`mat3( ${vm.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case Oo:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+f1(n.getShaderSource(t),a)}else return r}function m1(n,t){let e=p1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var g1={[Nu]:"Linear",[Du]:"Reinhard",[Uu]:"Cineon",[xa]:"ACESFilmic",[Ou]:"AgX",[Bu]:"Neutral",[Fu]:"Custom"};function x1(n,t){let e=g1[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dh=new D;function _1(){Ee.getLuminanceCoefficients(dh);let n=dh.x.toFixed(4),t=dh.y.toFixed(4),e=dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function v1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function M1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ra(n){return n!==""}function Sm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(n){return n.replace(S1,b1)}function b1(n,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pd(e)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tm(n){return n.replace(T1,w1)}function w1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var A1={[ga]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function E1(n){return A1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R1={[Fs]:"ENVMAP_MODE_REFRACTION"};function C1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":R1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I1={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};function P1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":I1[n.combine]||"ENVMAP_BLENDING_NONE"}function L1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=E1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=C1(e),p=P1(e),d=y1(e),f=v1(r),u=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(x=[wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?_e.tonemapping_pars_fragment:"",e.toneMapping!==Hi?x1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,m1("linearToOutputTexel",e.outputColorSpace),_1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),o=pd(o),o=Sm(o,e),o=bm(o,e),a=pd(a),a=Sm(a,e),a=bm(a,e),o=Tm(o),a=Tm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,w=g+m+a,v=ym(s,s.VERTEX_SHADER,y),A=ym(s,s.FRAGMENT_SHADER,w);s.attachShader(u,v),s.attachShader(u,A),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function b(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(u)||"",B=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(A)||"",G=U.trim(),z=B.trim(),Y=F.trim(),V=!0,nt=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,v,A);else{let $=Mm(s,v,"vertex"),st=Mm(s,A,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+$+`
`+st)}else G!==""?ne("WebGLProgram: Program Info Log:",G):(z===""||Y==="")&&(nt=!1);nt&&(I.diagnostics={runnable:V,programLog:G,vertexShader:{log:z,prefix:x},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(v),s.deleteShader(A),_=new so(s,u),S=M1(s,u)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(u,u1)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d1++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=v,this.fragmentShader=A,this}var N1=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new gd(t),e.set(t,i)),i}},gd=class{constructor(t){this.id=N1++,this.code=t,this.usedTimes=0}};function D1(n){return n===Os||n===Ta||n===wa}function U1(n,t,e,i,s,r){let o=new Vo,a=new md,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function u(_,S,L,I,U,B){let F=I.fog,G=U.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||z,Y),nt=d[_.type],$=i.precision;_.precision!==null&&($=i.getMaxPrecision(_.precision),$!==_.precision&&ne("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));let st=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=st!==void 0?st.length:0,Dt=0;G.morphAttributes.position!==void 0&&(Dt=1),G.morphAttributes.normal!==void 0&&(Dt=2),G.morphAttributes.color!==void 0&&(Dt=3);let re,Q,wt,Bt;if(nt){let It=qi[nt];re=It.vertexShader,Q=It.fragmentShader}else{re=_.vertexShader,Q=_.fragmentShader;let It=a.getVertexShaderStage(_),ge=a.getFragmentShaderStage(_);a.update(_,It,ge),wt=It.id,Bt=ge.id}let Jt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Yt=U.isInstancedMesh===!0,ze=U.isBatchedMesh===!0,Zt=!!_.map,fe=!!_.matcap,ue=!!V,it=ue&&V.isPMREMTexture===!0,mt=!!_.aoMap,ft=!!_.lightMap,Ft=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,le=!!_.displacementMap,kt=!!_.emissiveMap,de=!!_.metalnessMap,be=!!_.roughnessMap,te=_.anisotropy>0,C=_.clearcoat>0,rt=_.diffuseRoughness>0,ct=_.dispersion>0,gt=_.retroreflectivity>0,j=_.iridescence>0,Xt=_.sheen>0,Ut=_.transmission>0,Ot=te&&!!_.anisotropyMap,R=C&&!!_.clearcoatMap,M=C&&!!_.clearcoatNormalMap,k=C&&!!_.clearcoatRoughnessMap,ot=rt&&!!_.diffuseRoughnessMap,J=j&&!!_.iridescenceMap,xt=j&&!!_.iridescenceThicknessMap,Mt=Xt&&!!_.sheenColorMap,tt=Xt&&!!_.sheenRoughnessMap,et=!!_.specularMap,vt=!!_.specularColorMap,zt=!!_.specularIntensityMap,N=Ut&&!!_.transmissionMap,K=Ut&&!!_.thicknessMap,at=!!_.gradientMap,pt=!!_.alphaMap,Et=_.alphaTest>0,Ct=!!_.alphaHash,oe=!!_.extensions,lt=Hi;_.toneMapped&&(Jt===null||Jt.isXRRenderTarget===!0)&&(lt=n.toneMapping);let pe=it?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,qt={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:Q,defines:_.defines,customVertexShaderID:wt,customFragmentShaderID:Bt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:ze,batchingColor:ze&&U._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&U.instanceColor!==null,instancingMorph:Yt&&U.morphTexture!==null,outputColorSpace:Jt===null?n.outputColorSpace:Jt.isXRRenderTarget===!0?Jt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Zt,matcap:fe,envMap:ue,envMapMode:ue&&V.mapping,envMapPMREM:it,envMapMaxLod:it?pe.length-1:null,envMapSize:it?pe[0].width:null,aoMap:mt,lightMap:ft,bumpMap:Ft,normalMap:yt,displacementMap:le,emissiveMap:kt,normalMapObjectSpace:yt&&_.normalMapType===Gp,normalMapTangentSpace:yt&&_.normalMapType===Aa,packedNormalMap:yt&&_.normalMapType===Aa&&D1(_.normalMap.format),metalnessMap:de,roughnessMap:be,anisotropy:te,anisotropyMap:Ot,clearcoat:C,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:rt,diffuseRoughnessMap:ot,dispersion:ct,retroreflection:gt,iridescence:j,iridescenceMap:J,iridescenceThicknessMap:xt,sheen:Xt,sheenColorMap:Mt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:vt,specularIntensityMap:zt,transmission:Ut,transmissionMap:N,thicknessMap:K,gradientMap:at,opaque:_.transparent===!1&&_.blending===Vi&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:Et,alphaHash:Ct,combine:_.combine,mapUv:Zt&&f(_.map.channel),aoMapUv:mt&&f(_.aoMap.channel),lightMapUv:ft&&f(_.lightMap.channel),bumpMapUv:Ft&&f(_.bumpMap.channel),normalMapUv:yt&&f(_.normalMap.channel),displacementMapUv:le&&f(_.displacementMap.channel),emissiveMapUv:kt&&f(_.emissiveMap.channel),metalnessMapUv:de&&f(_.metalnessMap.channel),roughnessMapUv:be&&f(_.roughnessMap.channel),anisotropyMapUv:Ot&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(_.sheenRoughnessMap.channel),specularMapUv:et&&f(_.specularMap.channel),specularColorMapUv:vt&&f(_.specularColorMap.channel),specularIntensityMapUv:zt&&f(_.specularIntensityMap.channel),transmissionMapUv:N&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:pt&&f(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(yt||te),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Zt||pt),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:At,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Dt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Zt&&_.map.isVideoTexture===!0&&Ee.getTransfer(_.map.colorSpace)===Ue,decodeVideoTextureEmissive:kt&&_.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(_.emissiveMap.colorSpace)===Ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ge,flipSided:_.side===Mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:oe&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&_.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let S=d[_.type],L;if(S){let I=qi[S];L=om.clone(I.uniforms)}else L=_.uniforms;return L}function w(_,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new L1(n,S,_,s),c.push(L),h.set(S,L)),L}function v(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function b(){a.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:b}}function F1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function O1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Am(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Em(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,u,x,m,g){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:u,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=u,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,u,x,m,g,y){y.reversedDepth===!0&&(m=-m);let w=a(d,f,u,x,m,g);u.transmission>0?i.push(w):u.transparent===!0?s.push(w):e.push(w)}function c(d,f,u,x,m,g){let y=a(d,f,u,x,m,g);u.transmission>0?i.unshift(y):u.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||O1),i.length>1&&i.sort(f||Am),s.length>1&&s.sort(f||Am)}function p(){for(let d=t,f=n.length;d<f;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function B1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Em,n.set(i,[o])):s>=r.length?(o=new Em,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function z1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Ht};break;case"SpotLight":e={position:new D,direction:new D,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function k1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var G1=0;function V1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function H1(n){let t=new z1,e=k1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Re,o=new Re;function a(c){let h=0,p=0,d=0,f=0,u=0,x=0,m=0,g=0,y=0,w=0,v=0,A=0,b=0,_=0,S=0,L=0;c.sort(V1);for(let U=0,B=c.length;U<B;U++){let F=c[U],G=F.color,z=F.intensity,Y=F.distance,V=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Os?V=F.shadow.map.texture:V=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=G.r*z,p+=G.g*z,d+=G.b*z;else if(F.isSunLight){let nt=t.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let $=F.shadow,st=e.get(F);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[u]=st,i.sunShadowMap[u]=V;let _t=$.getViewportCount();for(let Dt=0;Dt<_t;Dt++)i.sunShadowMatrix[x+Dt]=$.getMatrix(Dt),i.sunShadowCascade[x+Dt]=$._cascadeData[Dt];x+=_t,u++}i.sun[f]=nt,f++}else if(F.isDirectionalLight){let nt=t.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let $=F.shadow,st=e.get(F);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,i.directionalShadow[m]=st,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=F.shadow.matrix,A++}i.directional[m]=nt,m++}else if(F.isSpotLight){let nt=t.get(F);nt.position.setFromMatrixPosition(F.matrixWorld),nt.color.copy(G).multiplyScalar(z),nt.distance=Y,nt.coneCos=Math.cos(F.angle),nt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),nt.decay=F.decay,i.spot[y]=nt;let $=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,$.updateMatrices(F),F.castShadow&&L++),i.spotLightMatrix[y]=$.matrix,F.castShadow){let st=e.get(F);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,i.spotShadow[y]=st,i.spotShadowMap[y]=V,_++}y++}else if(F.isRectAreaLight){let nt=t.get(F);nt.color.copy(G).multiplyScalar(z),nt.halfWidth.set(F.width*.5,0,0),nt.halfHeight.set(0,F.height*.5,0),i.rectArea[w]=nt,w++}else if(F.isPointLight){let nt=t.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),nt.distance=F.distance,nt.decay=F.decay,F.castShadow){let $=F.shadow,st=e.get(F);st.shadowIntensity=$.intensity,st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,st.shadowCameraNear=$.camera.near,st.shadowCameraFar=$.camera.far,i.pointShadow[g]=st,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=F.shadow.matrix,b++}i.point[g]=nt,g++}else if(F.isHemisphereLight){let nt=t.get(F);nt.skyColor.copy(F.color).multiplyScalar(z),nt.groundColor.copy(F.groundColor).multiplyScalar(z),i.hemi[v]=nt,v++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==w||I.hemiLength!==v||I.numSunShadows!==u||I.numDirectionalShadows!==A||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=v,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=y,I.rectAreaLength=w,I.hemiLength=v,I.numSunShadows=u,I.numDirectionalShadows=A,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=S,i.version=G1++)}function l(c,h){let p=0,d=0,f=0,u=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),p++}else if(v.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(v.isSpotLight){let A=i.spot[u];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(v.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Rm(n){let t=new H1(n),e=[],i=[],s=[];function r(p){h.camera=p,e.length=0,i.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){i.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function W1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Rm(n),t.set(s,[a])):r>=o.length?(a=new Rm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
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
}`,Y1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Z1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Cm=new Re,Ea=new D,cd=new D;function $1(n,t,e){let i=new Is,s=new ht,r=new ht,o=new We,a=new hc,l=new uc,c={},h=e.maxTextureSize,p={[Us]:Mn,[Mn]:Us,[Ge]:Ge},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:X1,fragmentShader:q1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let u=new Le;u.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new H(u,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let g=this.type;this.render=function(b,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===_p&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ga);let L=n.getRenderTarget(),I=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(sr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=g!==this.type;F&&_.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(z=>z.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,z=b.length;G<z;G++){let Y=b[G],V=Y.shadow;if(V===void 0){ne("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let nt=V.getFrameExtents();s.multiply(nt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,V.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=$,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===no){if(Y.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Qn(s.x,s.y,{format:Os,type:Ei,minFilter:Un,magFilter:Un,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new us(s.x,s.y,Bn),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=zi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=en,V.map.depthTexture.magFilter=en}else Y.isPointLight?(V.map=new Ca(s.x),V.map.depthTexture=new Jo(s.x,Ai)):(V.map=new Qn(s.x,s.y),V.map.depthTexture=new us(s.x,s.y,Ai)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=zi,this.type===ga?(V.map.depthTexture.compareFunction=$?Zu:Yu,V.map.depthTexture.minFilter=Un,V.map.depthTexture.magFilter=Un):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=en,V.map.depthTexture.magFilter=en);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let st=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,S);let _t=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let Dt=0;Dt<st;Dt++){let re=V.getCamera(Dt);if(Y.isPointLight){let Q=V.camera,wt=V.matrix,Bt=Y.distance||Q.far;Bt!==Q.far&&(Q.far=Bt,Q.updateProjectionMatrix()),Ea.setFromMatrixPosition(Y.matrixWorld),Q.position.copy(Ea),cd.copy(Q.position),cd.add(Y1[Dt]),Q.up.copy(Z1[Dt]),Q.lookAt(cd),Q.updateMatrixWorld(),wt.makeTranslation(-Ea.x,-Ea.y,-Ea.z),Cm.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Cm,Q.coordinateSystem,Q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Dt),n.clear();else{Dt===0&&(n.setRenderTarget(V.map),n.clear());let Q=V.getViewport(Dt);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),B.viewport(o)}i=V.getFrustum(Dt),v(_,S,re,Y,_t,this.type)}V.isPointLightShadow!==!0&&this.type===no&&y(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(L,I,U)};function y(b,_){let S=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Qn(s.x,s.y,{format:Os,type:Ei}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,S,f,x,null)}function w(b,_,S,L){let I=null,U=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)I=U;else if(I=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=I.uuid,F=_.uuid,G=c[B];G===void 0&&(G={},c[B]=G);let z=G[F];z===void 0&&(z=I.clone(),G[F]=z,_.addEventListener("dispose",A)),I=z}if(I.visible=_.visible,I.wireframe=_.wireframe,L===no?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:p[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=n.properties.get(I);B.light=S}return I}function v(b,_,S,L,I,U){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===no)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let G=t.update(b),z=b.material;if(Array.isArray(z)){let Y=G.groups;for(let V=0,nt=Y.length;V<nt;V++){let $=Y[V],st=z[$.materialIndex];if(st&&st.visible){let _t=w(b,st,L,U);b.onBeforeShadow(n,b,_,S,G,_t,$),n.renderBufferDirect(S,null,G,_t,b,$),b.onAfterShadow(n,b,_,S,G,_t,$)}}}else if(z.visible){let Y=w(b,z,L,U);b.onBeforeShadow(n,b,_,S,G,Y,null),n.renderBufferDirect(S,null,G,Y,b,null),b.onAfterShadow(n,b,_,S,G,Y,null)}}let F=b.children;for(let G=0,z=F.length;G<z;G++)v(F[G],_,S,L,I,U)}function A(b){b.target.removeEventListener("dispose",A);for(let S in c){let L=c[S],I=b.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function J1(n,t){function e(){let N=!1,K=new We,at=null,pt=new We(0,0,0,0);return{setMask:function(Et){at!==Et&&!N&&(n.colorMask(Et,Et,Et,Et),at=Et)},setLocked:function(Et){N=Et},setClear:function(Et,Ct,oe,lt,pe){pe===!0&&(Et*=lt,Ct*=lt,oe*=lt),K.set(Et,Ct,oe,lt),pt.equals(K)===!1&&(n.clearColor(Et,Ct,oe,lt),pt.copy(K))},reset:function(){N=!1,at=null,pt.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,at=null,pt=null,Et=null;return{setReversed:function(Ct){if(K!==Ct){let oe=t.get("EXT_clip_control");Ct?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),K=Ct;let lt=Et;Et=null,this.setClear(lt)}},getReversed:function(){return K},setTest:function(Ct){Ct?At(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(Ct){at!==Ct&&!N&&(n.depthMask(Ct),at=Ct)},setFunc:function(Ct){if(K&&(Ct=Kp[Ct]),pt!==Ct){switch(Ct){case kl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case Vl:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case Hl:n.depthFunc(n.EQUAL);break;case Wl:n.depthFunc(n.GEQUAL);break;case Xl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=Ct}},setLocked:function(Ct){N=Ct},setClear:function(Ct){Et!==Ct&&(Et=Ct,K&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){N=!1,at=null,pt=null,Et=null,K=!1}}}function s(){let N=!1,K=null,at=null,pt=null,Et=null,Ct=null,oe=null,lt=null,pe=null;return{setTest:function(qt){N||(qt?At(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(qt){K!==qt&&!N&&(n.stencilMask(qt),K=qt)},setFunc:function(qt,It,ge){(at!==qt||pt!==It||Et!==ge)&&(n.stencilFunc(qt,It,ge),at=qt,pt=It,Et=ge)},setOp:function(qt,It,ge){(Ct!==qt||oe!==It||lt!==ge)&&(n.stencilOp(qt,It,ge),Ct=qt,oe=It,lt=ge)},setLocked:function(qt){N=qt},setClear:function(qt){pe!==qt&&(n.clearStencil(qt),pe=qt)},reset:function(){N=!1,K=null,at=null,pt=null,Et=null,Ct=null,oe=null,lt=null,pe=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},p={},d={},f=new WeakMap,u=[],x=null,m=!1,g=null,y=null,w=null,v=null,A=null,b=null,_=null,S=new Ht(0,0,0),L=0,I=!1,U=null,B=null,F=null,G=null,z=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,nt=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec($)[1]),V=nt>=1):$.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),V=nt>=2);let st=null,_t={},Dt=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),Q=new We().fromArray(Dt),wt=new We().fromArray(re);function Bt(N,K,at,pt){let Et=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(N,Ct),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let oe=0;oe<at;oe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(K+oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return Ct}let Jt={};Jt[n.TEXTURE_2D]=Bt(n.TEXTURE_2D,n.TEXTURE_2D,1),Jt[n.TEXTURE_CUBE_MAP]=Bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Jt[n.TEXTURE_2D_ARRAY]=Bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Jt[n.TEXTURE_3D]=Bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),At(n.DEPTH_TEST),o.setFunc(zr),yt(!1),le(Ru),At(n.CULL_FACE),ft(sr);function At(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Yt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function ze(N,K){return N===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===K&&d[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),d[n.DRAW_FRAMEBUFFER]=K,d[n.READ_FRAMEBUFFER]=K,!0):d[N]===K?!1:(n.bindFramebuffer(N,K),d[N]=K,!0)}function Zt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),d[N]||null}function fe(N,K){let at=u,pt=!1;if(N){at=f.get(K),at===void 0&&(at=[],f.set(K,at));let Et=N.textures;if(at.length!==Et.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,oe=Et.length;Ct<oe;Ct++)at[Ct]=n.COLOR_ATTACHMENT0+Ct;at.length=Et.length,pt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,pt=!0);pt&&n.drawBuffers(at)}function ue(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let it={[rr]:n.FUNC_ADD,[vp]:n.FUNC_SUBTRACT,[Mp]:n.FUNC_REVERSE_SUBTRACT};it[Sp]=n.MIN,it[bp]=n.MAX;let mt={[Tp]:n.ZERO,[wp]:n.ONE,[Ap]:n.SRC_COLOR,[Pu]:n.SRC_ALPHA,[Lp]:n.SRC_ALPHA_SATURATE,[Ip]:n.DST_COLOR,[Rp]:n.DST_ALPHA,[Ep]:n.ONE_MINUS_SRC_COLOR,[Lu]:n.ONE_MINUS_SRC_ALPHA,[Pp]:n.ONE_MINUS_DST_COLOR,[Cp]:n.ONE_MINUS_DST_ALPHA,[Np]:n.CONSTANT_COLOR,[Dp]:n.ONE_MINUS_CONSTANT_COLOR,[Up]:n.CONSTANT_ALPHA,[Fp]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(N,K,at,pt,Et,Ct,oe,lt,pe,qt){if(N===sr){m===!0&&(Yt(n.BLEND),m=!1);return}if(m===!1&&(At(n.BLEND),m=!0),N!==yp){if(N!==g||qt!==I){if((y!==rr||A!==rr)&&(n.blendEquation(n.FUNC_ADD),y=rr,A=rr),qt)switch(N){case Vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case On:n.blendFunc(n.ONE,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",N);break}else switch(N){case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case On:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cu:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",N);break}w=null,v=null,b=null,_=null,S.set(0,0,0),L=0,g=N,I=qt}return}Et=Et||K,Ct=Ct||at,oe=oe||pt,(K!==y||Et!==A)&&(n.blendEquationSeparate(it[K],it[Et]),y=K,A=Et),(at!==w||pt!==v||Ct!==b||oe!==_)&&(n.blendFuncSeparate(mt[at],mt[pt],mt[Ct],mt[oe]),w=at,v=pt,b=Ct,_=oe),(lt.equals(S)===!1||pe!==L)&&(n.blendColor(lt.r,lt.g,lt.b,pe),S.copy(lt),L=pe),g=N,I=!1}function Ft(N,K){N.side===Ge?Yt(n.CULL_FACE):At(n.CULL_FACE);let at=N.side===Mn;K&&(at=!at),yt(at),N.blending===Vi&&N.transparent===!1?ft(sr):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let pt=N.stencilWrite;a.setTest(pt),pt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),de(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?At(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(N){U!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),U=N)}function le(N){N!==gp?(At(n.CULL_FACE),N!==B&&(N===Ru?n.cullFace(n.BACK):N===xp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),B=N}function kt(N){N!==F&&(V&&n.lineWidth(N),F=N)}function de(N,K,at){N?(At(n.POLYGON_OFFSET_FILL),(G!==K||z!==at)&&(G=K,z=at,o.getReversed()&&(K=-K,at=-at),n.polygonOffset(K,at))):Yt(n.POLYGON_OFFSET_FILL)}function be(N){N?At(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function te(N){N===void 0&&(N=n.TEXTURE0+Y-1),st!==N&&(n.activeTexture(N),st=N)}function C(N,K,at){at===void 0&&(st===null?at=n.TEXTURE0+Y-1:at=st);let pt=_t[at];pt===void 0&&(pt={type:void 0,texture:void 0},_t[at]=pt),(pt.type!==N||pt.texture!==K)&&(st!==at&&(n.activeTexture(at),st=at),n.bindTexture(N,K||Jt[N]),pt.type=N,pt.texture=K)}function rt(){let N=_t[st];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ct(){try{n.compressedTexImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function gt(){try{n.compressedTexImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function j(){try{n.texSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function Xt(){try{n.texSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function Ut(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function R(){try{n.texStorage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function M(){try{n.texStorage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function k(){try{n.texImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function ot(){try{n.texImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function J(N){return p[N]!==void 0?p[N]:n.getParameter(N)}function xt(N,K){p[N]!==K&&(n.pixelStorei(N,K),p[N]=K)}function Mt(N){Q.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function tt(N){wt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),wt.copy(N))}function et(N,K){let at=c.get(K);at===void 0&&(at=new WeakMap,c.set(K,at));let pt=at.get(N);pt===void 0&&(pt=n.getUniformBlockIndex(K,N.name),n.uniformBlockBinding(K,pt,pt),at.set(N,pt))}function vt(N,K,at){let Et=c.get(K).get(N);l[Et]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,Et,at),l[Et]=at)}function zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},st=null,_t={},d={},l={},f=new WeakMap,u=[],x=null,m=!1,g=null,y=null,w=null,v=null,A=null,b=null,_=null,S=new Ht(0,0,0),L=0,I=!1,U=null,B=null,F=null,G=null,z=null,Q.set(0,0,n.canvas.width,n.canvas.height),wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:At,disable:Yt,bindFramebuffer:ze,getBoundFramebuffer:Zt,drawBuffers:fe,useProgram:ue,setBlending:ft,setMaterial:Ft,setFlipSided:yt,setCullFace:le,setLineWidth:kt,setPolygonOffset:de,setScissorTest:be,activeTexture:te,bindTexture:C,unbindTexture:rt,compressedTexImage2D:ct,compressedTexImage3D:gt,texImage2D:k,texImage3D:ot,pixelStorei:xt,getParameter:J,updateUBOMapping:et,uniformBlockBinding:vt,texStorage2D:R,texStorage3D:M,texSubImage2D:j,texSubImage3D:Xt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ot,scissor:Mt,viewport:tt,reset:zt}}function K1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,p=new Set,d,f=new WeakMap,u=new Set,x=new FinalizationRegistry(R=>u.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):Bo("canvas")}function y(R,M,k){let ot=1,J=Ot(R);if((J.width>k||J.height>k)&&(ot=k/Math.max(J.width,J.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let xt=Math.floor(ot*J.width),Mt=Math.floor(ot*J.height);d===void 0&&(d=g(xt,Mt));let tt=M?g(xt,Mt):d;return tt.width=xt,tt.height=Mt,tt.getContext("2d").drawImage(R,0,0,xt,Mt),ne("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+xt+"x"+Mt+")."),tt}else return"data"in R&&ne("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function w(R){return R.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,M,k,ot,J,xt=!1){if(R!==null){if(n[R]!==void 0)return n[R];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Mt;ot&&(Mt=t.get("EXT_texture_norm16"),Mt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=M;if(M===n.RED&&(k===n.FLOAT&&(tt=n.R32F),k===n.HALF_FLOAT&&(tt=n.R16F),k===n.UNSIGNED_BYTE&&(tt=n.R8),k===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.R16_EXT),k===n.SHORT&&Mt&&(tt=Mt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.R8UI),k===n.UNSIGNED_SHORT&&(tt=n.R16UI),k===n.UNSIGNED_INT&&(tt=n.R32UI),k===n.BYTE&&(tt=n.R8I),k===n.SHORT&&(tt=n.R16I),k===n.INT&&(tt=n.R32I)),M===n.RG&&(k===n.FLOAT&&(tt=n.RG32F),k===n.HALF_FLOAT&&(tt=n.RG16F),k===n.UNSIGNED_BYTE&&(tt=n.RG8),k===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RG16_EXT),k===n.SHORT&&Mt&&(tt=Mt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RG8UI),k===n.UNSIGNED_SHORT&&(tt=n.RG16UI),k===n.UNSIGNED_INT&&(tt=n.RG32UI),k===n.BYTE&&(tt=n.RG8I),k===n.SHORT&&(tt=n.RG16I),k===n.INT&&(tt=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),k===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),k===n.UNSIGNED_INT&&(tt=n.RGB32UI),k===n.BYTE&&(tt=n.RGB8I),k===n.SHORT&&(tt=n.RGB16I),k===n.INT&&(tt=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),k===n.UNSIGNED_INT&&(tt=n.RGBA32UI),k===n.BYTE&&(tt=n.RGBA8I),k===n.SHORT&&(tt=n.RGBA16I),k===n.INT&&(tt=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGB16_EXT),k===n.SHORT&&Mt&&(tt=Mt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),M===n.RGBA){let et=xt?Oo:Ee.getTransfer(J);k===n.FLOAT&&(tt=n.RGBA32F),k===n.HALF_FLOAT&&(tt=n.RGBA16F),k===n.UNSIGNED_BYTE&&(tt=et===Ue?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGBA16_EXT),k===n.SHORT&&Mt&&(tt=Mt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(R,M){let k;return R?M===null||M===Ai||M===ar?k=n.DEPTH24_STENCIL8:M===Bn?k=n.DEPTH32F_STENCIL8:M===io&&(k=n.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===ar?k=n.DEPTH_COMPONENT24:M===Bn?k=n.DEPTH_COMPONENT32F:M===io&&(k=n.DEPTH_COMPONENT16),k}function S(R,M){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==Un?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function L(R){let M=new WeakRef(R);i.get(R).__ref=M,u.add(M),x.register(R,M,M)}function I(R){let M=i.get(R).__ref;M!==void 0&&(u.delete(M),x.unregister(M))}function U(R){F(R.target)}function B(R){G(R.target)}function F(R){R.removeEventListener("dispose",U),I(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function G(R){R.removeEventListener("dispose",B),I(R),nt(R)}function z(){for(let R of u){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?G(M):F(M))}u.clear(),p.clear()}function Y(R){let M=i.get(R);if(M.__webglInit===void 0)return;let k=R.source,ot=f.get(k);if(ot){let J=ot[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(R),Object.keys(ot).length===0&&f.delete(k)}i.remove(R)}function V(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let k=R.source,ot=f.get(k);delete ot[M.__cacheKey],o.memory.textures--}function nt(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&F(k),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let xt=0;xt<M.__webglFramebuffer[J].length;xt++)n.deleteFramebuffer(M.__webglFramebuffer[J][xt]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ot=R.textures;for(let J=0,xt=ot.length;J<xt;J++){let Mt=i.get(ot[J]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),o.memory.textures--),i.remove(ot[J])}i.remove(R)}let $=0;function st(){$=0}function _t(){return $}function Dt(R){$=R}function re(){let R=$;return R>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function Q(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function wt(R,M){let k=i.get(R);if(R.isVideoTexture&&Xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let ot=R.image;if(ot===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(k,R,M);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function Bt(R,M){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ft(k,R,M);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function Jt(R,M){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ft(k,R,M);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function At(R,M){let k=i.get(R);if(R.version>0&&k.__version!==R.version){Ft(k,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let Yt={[cs]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},ze={[en]:n.NEAREST,[wc]:n.NEAREST_MIPMAP_NEAREST,[ku]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[zp]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},Zt={[Hp]:n.NEVER,[$u]:n.ALWAYS,[Wp]:n.LESS,[Yu]:n.LEQUAL,[Xp]:n.EQUAL,[Zu]:n.GEQUAL,[qp]:n.GREATER,[Yp]:n.NOTEQUAL};function fe(R,M){let k=M.magFilter,ot=M.minFilter;if(M.type===Bn&&M.format!==zi&&M.format!==Wi&&t.has("OES_texture_float_linear")===!1&&((k!==en||ot!==en&&ot!==wc)&&Bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=en,ot=ot!==en&&ot!==Un&&M.mipmaps.length>0?wc:en),n.texParameteri(R,n.TEXTURE_WRAP_S,Yt[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Yt[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Yt[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ze[k]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ze[ot]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Zt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==ku&&M.minFilter!==or||M.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ue(R,M){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",U),L(M));let ot=M.source,J=f.get(ot);J===void 0&&(J={},f.set(ot,J));let xt=Q(M);if(xt!==R.__cacheKey){J[xt]===void 0&&(J[xt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),J[xt].usedTimes++;let Mt=J[R.__cacheKey];Mt!==void 0&&(J[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&V(M)),R.__cacheKey=xt,R.__webglTexture=J[xt].texture}return k}function it(R,M,k){return Math.floor(Math.floor(R/k)/M)}function mt(R,M,k,ot){let xt=R.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,ot,M.data);else{xt.sort((zt,N)=>zt.start-N.start);let Mt=0;for(let zt=1;zt<xt.length;zt++){let N=xt[Mt],K=xt[zt],at=N.start+N.count,pt=it(K.start,M.width,4),Et=it(N.start,M.width,4);K.start<=at+1&&pt===Et&&it(K.start+K.count-1,M.width,4)===pt?N.count=Math.max(N.count,K.start+K.count-N.start):(++Mt,xt[Mt]=K)}xt.length=Mt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let zt=0,N=xt.length;zt<N;zt++){let K=xt[zt],at=Math.floor(K.start/4),pt=Math.ceil(K.count/4),Et=at%M.width,Ct=Math.floor(at/M.width),oe=pt,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(n.TEXTURE_2D,0,Et,Ct,oe,lt,k,ot,M.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function ft(R,M,k){let ot=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ot=n.TEXTURE_3D);let J=ue(R,M),xt=M.source;e.bindTexture(ot,R.__webglTexture,n.TEXTURE0+k);let Mt=i.get(xt);if(xt.version!==Mt.__version||J===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let lt=Ee.getPrimaries(Ee.workingColorSpace),pe=M.colorSpace===ms?null:Ee.getPrimaries(M.colorSpace),qt=M.colorSpace===ms||lt===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let et=y(M.image,!1,s.maxTextureSize);et=Ut(M,et);let vt=r.convert(M.format,M.colorSpace),zt=r.convert(M.type),N=b(M.internalFormat,vt,zt,M.normalized,M.colorSpace,M.isVideoTexture);fe(ot,M);let K,at=M.mipmaps,pt=M.isVideoTexture!==!0,Et=Mt.__version===void 0||J===!0,Ct=xt.dataReady,oe=S(M,et);if(M.isDepthTexture)N=_(M.format===Wi,M.type),Et&&(pt?e.texStorage2D(n.TEXTURE_2D,1,N,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,N,et.width,et.height,0,vt,zt,null));else if(M.isDataTexture)if(at.length>0){pt&&Et&&e.texStorage2D(n.TEXTURE_2D,oe,N,at[0].width,at[0].height);for(let lt=0,pe=at.length;lt<pe;lt++)K=at[lt],pt?Ct&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,K.width,K.height,vt,zt,K.data):e.texImage2D(n.TEXTURE_2D,lt,N,K.width,K.height,0,vt,zt,K.data);M.generateMipmaps=!1}else pt?(Et&&e.texStorage2D(n.TEXTURE_2D,oe,N,et.width,et.height),Ct&&mt(M,et,vt,zt)):e.texImage2D(n.TEXTURE_2D,0,N,et.width,et.height,0,vt,zt,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pt&&Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,N,at[0].width,at[0].height,et.depth);for(let lt=0,pe=at.length;lt<pe;lt++)if(K=at[lt],M.format!==Ri)if(vt!==null)if(pt){if(Ct)if(M.layerUpdates.size>0){let qt=nd(K.width,K.height,M.format,M.type);for(let It of M.layerUpdates){let ge=K.data.subarray(It*qt/K.data.BYTES_PER_ELEMENT,(It+1)*qt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,It,K.width,K.height,1,vt,ge)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,et.depth,vt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,N,K.width,K.height,et.depth,0,K.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,et.depth,vt,zt,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,N,K.width,K.height,et.depth,0,vt,zt,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{pt&&Et&&e.texStorage2D(n.TEXTURE_2D,oe,N,at[0].width,at[0].height);for(let lt=0,pe=at.length;lt<pe;lt++)K=at[lt],M.format!==Ri?vt!==null?pt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,K.width,K.height,vt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,N,K.width,K.height,0,K.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Ct&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,K.width,K.height,vt,zt,K.data):e.texImage2D(n.TEXTURE_2D,lt,N,K.width,K.height,0,vt,zt,K.data)}else if(M.isDataArrayTexture)if(pt){if(Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,N,et.width,et.height,et.depth),Ct)if(M.layerUpdates.size>0){let lt=nd(et.width,et.height,M.format,M.type);for(let pe of M.layerUpdates){let qt=et.data.subarray(pe*lt/et.data.BYTES_PER_ELEMENT,(pe+1)*lt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,et.width,et.height,1,vt,zt,qt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,zt,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,et.width,et.height,et.depth,0,vt,zt,et.data);else if(M.isData3DTexture)pt?(Et&&e.texStorage3D(n.TEXTURE_3D,oe,N,et.width,et.height,et.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,zt,et.data)):e.texImage3D(n.TEXTURE_3D,0,N,et.width,et.height,et.depth,0,vt,zt,et.data);else if(M.isFramebufferTexture){if(Et)if(pt)e.texStorage2D(n.TEXTURE_2D,oe,N,et.width,et.height);else{let lt=et.width,pe=et.height;for(let qt=0;qt<oe;qt++)e.texImage2D(n.TEXTURE_2D,qt,N,lt,pe,0,vt,zt,null),lt>>=1,pe>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let lt=n.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==lt){lt.appendChild(et),p.add(M),lt.onpaint=ge=>{let un=ge.changedElements;for(let yi of p)un.includes(yi.image)&&(yi.needsUpdate=!0)},lt.requestPaint();return}let pe;try{pe=lt.getElementImageDefaultSize(et)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;lt.requestPaint();return}let qt=Math.ceil(pe.width),It=Math.ceil(pe.height);if(qt===0||It===0)return;(Et||R.__width!==qt||R.__height!==It)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,qt,It,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=qt,R.__height=It),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,et,{width:qt,height:It}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(at.length>0){if(pt&&Et){let lt=Ot(at[0]);e.texStorage2D(n.TEXTURE_2D,oe,N,lt.width,lt.height)}for(let lt=0,pe=at.length;lt<pe;lt++)K=at[lt],pt?Ct&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,vt,zt,K):e.texImage2D(n.TEXTURE_2D,lt,N,vt,zt,K);M.generateMipmaps=!1}else if(pt){if(Et){let lt=Ot(et);e.texStorage2D(n.TEXTURE_2D,oe,N,lt.width,lt.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,zt,et)}else e.texImage2D(n.TEXTURE_2D,0,N,vt,zt,et);w(M)&&M.mipmapsAutoUpdate===!0&&v(ot),Mt.__version=xt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ft(R,M,k){if(M.image.length!==6)return;let ot=ue(R,M),J=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);let xt=i.get(J);if(J.version!==xt.__version||ot===!0){e.activeTexture(n.TEXTURE0+k);let Mt=Ee.getPrimaries(Ee.workingColorSpace),tt=M.colorSpace===ms?null:Ee.getPrimaries(M.colorSpace),et=M.colorSpace===ms||Mt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let vt=M.isCompressedTexture||M.image[0].isCompressedTexture,zt=M.image[0]&&M.image[0].isDataTexture,N=[];for(let It=0;It<6;It++)!vt&&!zt?N[It]=y(M.image[It],!0,s.maxCubemapSize):N[It]=zt?M.image[It].image:M.image[It],N[It]=Ut(M,N[It]);let K=N[0],at=r.convert(M.format,M.colorSpace),pt=r.convert(M.type),Et=b(M.internalFormat,at,pt,M.normalized,M.colorSpace),Ct=M.isVideoTexture!==!0,oe=xt.__version===void 0||ot===!0,lt=J.dataReady,pe=S(M,K);fe(n.TEXTURE_CUBE_MAP,M);let qt;if(M.isDepthTexture){if(Et=_(M.format===Wi,M.type),oe)if(Ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Et,K.width,K.height);else for(let It=0;It<6;It++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,K.width,K.height,0,at,pt,null)}else if(vt){Ct&&oe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Et,K.width,K.height);for(let It=0;It<6;It++){qt=N[It].mipmaps;for(let ge=0;ge<qt.length;ge++){let un=qt[ge];M.format!==Ri?at!==null?Ct?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge,0,0,un.width,un.height,at,un.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge,Et,un.width,un.height,0,un.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge,0,0,un.width,un.height,at,pt,un.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge,Et,un.width,un.height,0,at,pt,un.data)}}}else{if(qt=M.mipmaps,Ct&&oe){qt.length>0&&pe++;let It=Ot(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Et,It.width,It.height)}for(let It=0;It<6;It++)if(zt){Ct?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,N[It].width,N[It].height,at,pt,N[It].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,N[It].width,N[It].height,0,at,pt,N[It].data);for(let ge=0;ge<qt.length;ge++){let yi=qt[ge].image[It].image;Ct?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge+1,0,0,yi.width,yi.height,at,pt,yi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge+1,Et,yi.width,yi.height,0,at,pt,yi.data)}}else{Ct?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,at,pt,N[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,at,pt,N[It]);for(let ge=0;ge<qt.length;ge++){let un=qt[ge];Ct?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge+1,0,0,at,pt,un.image[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,ge+1,Et,at,pt,un.image[It])}}}w(M)&&M.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),xt.__version=J.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function yt(R,M,k,ot,J,xt){let Mt=r.convert(k.format,k.colorSpace),tt=r.convert(k.type),et=b(k.internalFormat,Mt,tt,k.normalized,k.colorSpace),vt=i.get(M),zt=i.get(k);if(zt.__renderTarget=M,!vt.__hasExternalTextures){let N=Math.max(1,M.width>>xt),K=Math.max(1,M.height>>xt);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,xt,et,N,K,M.depth,0,Mt,tt,null):e.texImage2D(J,xt,et,N,K,0,Mt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),j(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,J,zt.__webglTexture,0,gt(M)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,J,zt.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(R,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let ot=M.depthTexture,J=ot&&ot.isDepthTexture?ot.type:null,xt=_(M.stencilBuffer,J),Mt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;j(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(M),xt,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(M),xt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,xt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,R)}else{let ot=M.textures;for(let J=0;J<ot.length;J++){let xt=ot[J],Mt=r.convert(xt.format,xt.colorSpace),tt=r.convert(xt.type),et=b(xt.internalFormat,Mt,tt,xt.normalized,xt.colorSpace);j(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(M),et,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(M),et,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,et,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(R,M,k){let ot=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(M.depthTexture);J.__renderTarget=M;let xt=ot?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||xt.width!==M.width||xt.height!==M.height)&&(xt.width=M.width,xt.height=M.height,M.depthTexture.needsUpdate=!0),ot?At(M.depthTexture,0):wt(M.depthTexture,0);let Mt=J.__webglTexture,tt=gt(M),et=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,vt=M.depthTexture.format===Wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===zi)j(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,et,Mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,vt,et,Mt,0);else if(M.depthTexture.format===Wi)j(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,et,Mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,vt,et,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(R){let M=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ot=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ot){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ot.removeEventListener("dispose",J)};ot.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=ot}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let ot=0;ot<6;ot++)kt(M.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?kt(M.__webglFramebuffer[0],R,0):kt(M.__webglFramebuffer,R,0);else if(k){M.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ot]),M.__webglDepthbuffer[ot]===void 0)M.__webglDepthbuffer[ot]=n.createRenderbuffer(),le(M.__webglDepthbuffer[ot],R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,xt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),le(M.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(R,M,k){let ot=i.get(R);M!==void 0&&yt(ot.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&de(R)}function te(R){let M=R.texture,k=i.get(R),ot=i.get(M);R.addEventListener("dispose",B),L(R);let J=R.textures,xt=R.isWebGLCubeRenderTarget===!0,Mt=J.length>1;if(Mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=M.version,o.memory.textures++),xt){k.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(M.mipmaps.length>0){k.__webglFramebuffer[tt]=[];for(let et=0;et<M.mipmaps.length;et++)k.__webglFramebuffer[tt][et]=n.createFramebuffer()}else k.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let tt=0;tt<M.mipmaps.length;tt++)k.__webglFramebuffer[tt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let tt=0,et=J.length;tt<et;tt++){let vt=i.get(J[tt]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&j(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let tt=0;tt<J.length;tt++){let et=J[tt];k.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[tt]);let vt=r.convert(et.format,et.colorSpace),zt=r.convert(et.type),N=b(et.internalFormat,vt,zt,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),K=gt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,N,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,k.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),le(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),fe(n.TEXTURE_CUBE_MAP,M);for(let tt=0;tt<6;tt++)if(M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)yt(k.__webglFramebuffer[tt][et],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else yt(k.__webglFramebuffer[tt],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);w(M)?v(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let tt=0,et=J.length;tt<et;tt++){let vt=J[tt],zt=i.get(vt),N=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,zt.__webglTexture),fe(N,vt),yt(k.__webglFramebuffer,R,vt,n.COLOR_ATTACHMENT0+tt,N,0),w(vt)&&v(N)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,ot.__webglTexture),fe(tt,M),M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)yt(k.__webglFramebuffer[et],R,M,n.COLOR_ATTACHMENT0,tt,et);else yt(k.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,tt,0);w(M)?v(tt):M.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&de(R)}function C(R){let M=R.textures;for(let k=0,ot=M.length;k<ot;k++){let J=M[k];if(w(J)&&J.mipmapsAutoUpdate===!0){let xt=A(R),Mt=i.get(J).__webglTexture;e.bindTexture(xt,Mt),v(xt),e.unbindTexture()}}}let rt=[];function ct(R){if(R.samples>0){if(j(R)===!1){let M=R.textures,k=R.width,ot=R.height,J=n.COLOR_BUFFER_BIT,xt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(R),tt=M.length>1;if(tt)for(let vt=0;vt<M.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let zt=i.get(M[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,zt,0)}n.blitFramebuffer(0,0,k,ot,0,0,k,ot,J,n.NEAREST),l===!0&&(rt.length=0,rt.push(n.COLOR_ATTACHMENT0+vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&rt.push(xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let vt=0;vt<M.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let zt=i.get(M[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function gt(R){return Math.min(s.maxSamples,R.samples)}function j(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Xt(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ut(R,M){let k=R.colorSpace,ot=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Fo&&k!==ms&&(Ee.getTransfer(k)===Ue?(ot!==Ri||J!==Wn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",k)),M}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=st,this.getTextureUnits=_t,this.setTextureUnits=Dt,this.setTexture2D=wt,this.setTexture2DArray=Bt,this.setTexture3D=Jt,this.setTextureCube=At,this.rebindTextures=be,this.setupRenderTarget=te,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=j,this.dispose=z}function Q1(n,t){function e(i,s=ms){let r,o=Ee.getTransfer(s);if(i===Wn)return n.UNSIGNED_BYTE;if(i===Ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gu)return n.BYTE;if(i===Vu)return n.SHORT;if(i===io)return n.UNSIGNED_SHORT;if(i===Ac)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===Ei)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===qu)return n.RGB;if(i===Ri)return n.RGBA;if(i===zi)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===Cc)return n.RED;if(i===Ic)return n.RED_INTEGER;if(i===Os)return n.RG;if(i===Pc)return n.RG_INTEGER;if(i===Lc)return n.RGBA_INTEGER;if(i===va||i===Ma||i===Sa||i===ba)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Dc||i===Uc||i===Fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===Bc||i===zc||i===kc||i===Gc||i===Ta||i===Vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oc||i===Bc)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===kc)return r.COMPRESSED_R11_EAC;if(i===Gc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ta)return r.COMPRESSED_RG11_EAC;if(i===Vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c||i===Jc||i===Kc||i===Qc||i===jc||i===th||i===eh||i===nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$c)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===th)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ih||i===sh||i===rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ih)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oh||i===ah||i===wa||i===lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===oh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var j1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tM=`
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

}`,xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Rn({vertexShader:j1,fragmentShader:tM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new H(new mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_d=class extends ki{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,f=null,u=null,x=typeof XRWebGLBinding<"u",m=new xd,g={},y=e.getContextAttributes(),w=null,v=null,A=[],b=[],_=new ht,S=null,L=null,I=new vn;I.viewport=new We;let U=new vn;U.viewport=new We;let B=[I,U],F=new Sc,G=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let wt=A[Q];return wt===void 0&&(wt=new Hr,A[Q]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(Q){let wt=A[Q];return wt===void 0&&(wt=new Hr,A[Q]=wt),wt.getGripSpace()},this.getHand=function(Q){let wt=A[Q];return wt===void 0&&(wt=new Hr,A[Q]=wt),wt.getHandSpace()};function Y(Q){let wt=b.indexOf(Q.inputSource);if(wt===-1)return;let Bt=A[wt];Bt!==void 0&&(Bt.update(Q.inputSource,Q.frame,c||o),Bt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",nt);for(let Q=0;Q<A.length;Q++){let wt=b[Q];wt!==null&&(b[Q]=null,A[Q].disconnect(wt))}G=null,z=null,m.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(w),f=null,d=null,p=null,s=null,v=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),L!==null){let Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Jt=null,At=null;y.depth&&(At=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=y.stencil?Wi:zi,Jt=y.stencil?ar:Ai);let Yt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Qn(d.textureWidth,d.textureHeight,{format:Ri,type:Wn,depthTexture:new us(d.textureWidth,d.textureHeight,Jt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Qn(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(Q){for(let wt=0;wt<Q.removed.length;wt++){let Bt=Q.removed[wt],Jt=b.indexOf(Bt);Jt>=0&&(b[Jt]=null,A[Jt].disconnect(Bt))}for(let wt=0;wt<Q.added.length;wt++){let Bt=Q.added[wt],Jt=b.indexOf(Bt);if(Jt===-1){for(let Yt=0;Yt<A.length;Yt++)if(Yt>=b.length){b.push(Bt),Jt=Yt;break}else if(b[Yt]===null){b[Yt]=Bt,Jt=Yt;break}if(Jt===-1)break}let At=A[Jt];At&&At.connect(Bt)}}function $(Q,wt){wt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(wt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let wt=Q.near,Bt=Q.far;m.texture!==null&&(m.depthNear>0&&(wt=m.depthNear),m.depthFar>0&&(Bt=m.depthFar)),F.near=U.near=I.near=wt,F.far=U.far=I.far=Bt,(G!==F.near||z!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,z=F.far),F.layers.mask=Q.layers.mask|6,I.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let Jt=Q.parent,At=F.cameras;$(F,Jt);for(let Yt=0;Yt<At.length;Yt++)$(At[Yt],Jt);F.projectionMatrix.copy(I.projectionMatrix),F.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),st(Q,F,Jt)};function st(Q,wt,Bt){Bt===null?Q.matrix.copy(wt.matrixWorld):(Q.matrix.copy(Bt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(wt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(wt.projectionMatrix),Q.projectionMatrixInverse.copy(wt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ko*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Q){return g[Q]};let _t=null;function Dt(Q,wt){if(h=wt.getViewerPose(c||o),u=wt,h!==null){let Bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Jt=!1;Bt.length!==F.cameras.length&&(F.cameras.length=0,Jt=!0);for(let Zt=0;Zt<Bt.length;Zt++){let fe=Bt[Zt],ue=null;if(f!==null)ue=f.getViewport(fe);else{let mt=p.getViewSubImage(d,fe);ue=mt.viewport,Zt===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let it=B[Zt];it===void 0&&(it=new vn,it.layers.enable(Zt),it.viewport=new We,B[Zt]=it),it.matrix.fromArray(fe.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(fe.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ue.x,ue.y,ue.width,ue.height),Zt===0&&(F.matrix.copy(it.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Jt===!0&&F.cameras.push(it)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let Zt=p.getDepthInformation(Bt[0]);Zt&&Zt.isValid&&Zt.texture&&m.init(Zt,s.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),p=i.getBinding();for(let Zt=0;Zt<Bt.length;Zt++){let fe=Bt[Zt].camera;if(fe){let ue=g[fe];ue||(ue=new Ko,g[fe]=ue);let it=p.getCameraImage(fe);ue.sourceTexture=it}}}}for(let Bt=0;Bt<A.length;Bt++){let Jt=b[Bt],At=A[Bt];Jt!==null&&At!==void 0&&At.update(Jt,wt,c||o)}_t&&_t(Q,wt),wt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:wt}),u=null}let re=new Im;re.setAnimationLoop(Dt),this.setAnimationLoop=function(Q){_t=Q},this.dispose=function(){}}},eM=new Re,km=new ce;km.set(-1,0,0,0,1,0,0,0,1);function nM(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ju(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,w,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),u(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,v=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(km),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iM(n,t,e,i){let s={},r={};function o(y,w){let v=w.program;i.uniformBlockBinding(y,v,s[y.id])}function a(y,w){let v=s[y.id];v===void 0&&(u(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let A=w.program;i.updateUBOMapping(y,A);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let w=n.createBuffer(),v=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,v,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],v=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,_=v.length;b<_;b++){let S=v[b];if(Array.isArray(S))for(let L=0,I=S.length;L<I;L++)h(S[L],b,L,A);else h(S,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,v,A){if(d(y,w,v,A)===!0){let b=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){let I=_[L],U=x(I,!0);p(I,y.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function p(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function d(y,w,v,A){let b=y.value,_=w+"_"+v;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);let S=A[_],L=!1;for(let I=0;I<b.length;I++)f(b[I],S,I)===!0&&(L=!0);return L}return f(b,A,_)}function f(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let A=w[v];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function u(y){let w=y.uniforms,v=0,A=16;for(let _=0,S=w.length;_<S;_++){let L=Array.isArray(w[_])?w[_]:[w[_]];for(let I=0,U=L.length;I<U;I++){let B=L[I],F=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(w[_])||Array.isArray(B.value),z=v;for(let V=0,nt=F.length;V<nt;V++){let $=F[V],st=x($,G),_t=v%A,Dt=_t%st.boundary,re=_t+Dt;v+=Dt,re!==0&&A-re<st.storage&&(v+=A-re),V===0&&(z=v),v+=st.storage}let Y=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Y((v-z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=z}}let b=v%A;return b>0&&(v+=A-b),y.__size=v,y.__cache={},this}function x(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let w=y.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var sM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function rM(){return Xi===null&&(Xi=new qo(sM,16,16,Os,Ei),Xi.name="DFG_LUT",Xi.minFilter=Un,Xi.magFilter=Un,Xi.wrapS=Oi,Xi.wrapT=Oi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var gh=class{constructor(t={}){let{canvas:e=Zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wn}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let x=f,m=new Set([Lc,Pc,Ic]),g=new Set([Wn,Ai,io,ar,Ec,Rc]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,_=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,B=null,F=null,G=null,z=null;this._outputColorSpace=Dn;let Y=0,V=0,nt=null,$=-1,st=null,_t=new We,Dt=new We,re=null,Q=new Ht(0),wt=0,Bt=e.width,Jt=e.height,At=1,Yt=null,ze=null,Zt=new We(0,0,Bt,Jt),fe=new We(0,0,Bt,Jt),ue=!1,it=new Is,mt=new Ql,ft=!1,Ft=!1,yt=new Re,le=new D,kt=new We,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function te(){return nt===null?At:1}let C=i;function rt(T,O){return e.getContext(T,O)}let ct,gt,j,Xt,Ut,Ot,R,M,k,ot,J,xt,Mt,tt,et,vt,zt,N,K,at,pt,Et,Ct;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",It,!1),C===null){let O="webgl2";if(C=rt(O,T),C===null)throw rt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(T){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ee("WebGLRenderer: "+T.message),T}function oe(){ct=new gv(C),ct.init(),pt=new Q1(C,ct),gt=new rv(C,ct,t,pt),j=new J1(C,ct),gt.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),F=C.createFramebuffer(),G=C.createFramebuffer(),z=C.createFramebuffer(),Xt=new yv(C),Ut=new F1,Ot=new K1(C,ct,j,Ut,gt,pt,Xt),R=new mv(I),M=new _x(C),Et=new iv(C,M),k=new xv(C,M,Xt,Et),ot=new Mv(C,k,M,Et,Xt),N=new vv(C,gt,Ot),et=new ov(Ut),J=new U1(I,R,ct,gt,Et,et),xt=new nM(I,Ut),Mt=new B1,tt=new W1(ct),zt=new nv(I,R,j,ot,u,l),vt=new $1(I,ot,gt),Ct=new iM(C,Xt,gt,j),K=new sv(C,ct,Xt),at=new _v(C,ct,Xt),Xt.programs=J.programs,I.capabilities=gt,I.extensions=ct,I.properties=Ut,I.renderLists=Mt,I.shadowMap=vt,I.state=j,I.info=Xt}x!==Wn&&(L=new bv(x,e.width,e.height,a,s,r));let lt=new _d(I,C);this.xr=lt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(T){T===void 0||T===At||(At=T,this.setSize(Bt,Jt,!1))},this.getSize=function(T){return T.set(Bt,Jt)},this.setSize=function(T,O,Z=!0){if(lt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=T,Jt=O,e.width=Math.floor(T*At),e.height=Math.floor(O*At),Z===!0&&(e.style.width=T+"px",e.style.height=O+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Bt*At,Jt*At).floor()},this.setDrawingBufferSize=function(T,O,Z){Bt=T,Jt=O,At=Z,e.width=Math.floor(T*Z),e.height=Math.floor(O*Z),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===Wn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(_t)},this.getViewport=function(T){return T.copy(Zt)},this.setViewport=function(T,O,Z,X){T.isVector4?Zt.set(T.x,T.y,T.z,T.w):Zt.set(T,O,Z,X),j.viewport(_t.copy(Zt).multiplyScalar(te()).round())},this.getScissor=function(T){return T.copy(fe)},this.setScissor=function(T,O,Z,X){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,O,Z,X),j.scissor(Dt.copy(fe).multiplyScalar(te()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){j.setScissorTest(ue=T)},this.setOpaqueSort=function(T){Yt=T},this.setTransparentSort=function(T){ze=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Z=!0){let X=0;if(T){let q=!1;if(nt!==null){let St=nt.texture.format;q=m.has(St)}if(q){let St=nt.texture.type,Gt=g.has(St),bt=zt.getClearColor(),Nt=zt.getClearAlpha(),Kt=bt.r,ae=bt.g,Ae=bt.b;Gt?(y[0]=Kt,y[1]=ae,y[2]=Ae,y[3]=Nt,C.clearBufferuiv(C.COLOR,0,y)):(w[0]=Kt,w[1]=ae,w[2]=Ae,w[3]=Nt,C.clearBufferiv(C.COLOR,0,w))}else X|=C.COLOR_BUFFER_BIT}O&&(X|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),L!==null&&L.dispose(),zt.dispose(),Mt.dispose(),tt.dispose(),Ot.dispose(),Ut.dispose(),R.dispose(),ot.dispose(),k.dispose(),Et.dispose(),Ct.dispose(),J.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",xf),lt.removeEventListener("sessionend",_f),Ws.stop()};function pe(T){T.preventDefault(),zo("WebGLRenderer: Context Lost."),U=!0}function qt(){zo("WebGLRenderer: Context Restored."),U=!1;let T=Xt.autoReset,O=vt.enabled,Z=vt.autoUpdate,X=vt.needsUpdate,q=vt.type;oe(),Xt.autoReset=T,vt.enabled=O,vt.autoUpdate=Z,vt.needsUpdate=X,vt.type=q}function It(T){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){let O=T.target;O.removeEventListener("dispose",ge),un(O)}function un(T){yi(T),Ut.remove(T)}function yi(T){let O=Ut.get(T).programs;O!==void 0&&(O.forEach(function(Z){J.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Z,X,q,St){O===null&&(O=de);let Gt=q.isMesh&&q.matrixWorld.determinantAffine()<0,bt=tg(T,O,Z,X,q);j.setMaterial(X,Gt);let Nt=Z.index,Kt=1;if(X.wireframe===!0){if(Nt=k.getWireframeAttribute(Z),Nt===void 0)return;Kt=2}let ae=Z.drawRange,Ae=Z.attributes.position,Wt=ae.start*Kt,Te=(ae.start+ae.count)*Kt;St!==null&&(Wt=Math.max(Wt,St.start*Kt),Te=Math.min(Te,(St.start+St.count)*Kt)),Nt!==null?(Wt=Math.max(Wt,0),Te=Math.min(Te,Nt.count)):Ae!=null&&(Wt=Math.max(Wt,0),Te=Math.min(Te,Ae.count));let rn=Te-Wt;if(rn<0||rn===1/0)return;Et.setup(q,X,bt,Z,Nt);let qe,He=K;if(Nt!==null&&(qe=M.get(Nt),He=at,He.setIndex(qe)),q.isMesh)X.wireframe===!0?(j.setLineWidth(X.wireframeLinewidth*te()),He.setMode(C.LINES)):He.setMode(C.TRIANGLES);else if(q.isLine){let bn=X.linewidth;bn===void 0&&(bn=1),j.setLineWidth(bn*te()),q.isLineSegments?He.setMode(C.LINES):q.isLineLoop?He.setMode(C.LINE_LOOP):He.setMode(C.LINE_STRIP)}else q.isPoints?He.setMode(C.POINTS):q.isSprite&&He.setMode(C.TRIANGLES);if(q.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))He.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let bn=q._multiDrawStarts,Vt=q._multiDrawCounts,Ln=q._multiDrawCount,De=Nt?M.get(Nt).bytesPerElement:1,Xs=Ut.get(X).currentProgram.getUniforms();for(let Tn=0;Tn<Ln;Tn++)Xs.setValue(C,"_gl_DrawID",Tn),He.render(bn[Tn]/De,Vt[Tn])}else if(q.isInstancedMesh)He.renderInstances(Wt,rn,q.count);else if(Z.isInstancedBufferGeometry){let bn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Vt=Math.min(Z.instanceCount,bn);He.renderInstances(Wt,rn,Vt)}else He.render(Wt,rn)};function gf(T,O,Z,X){B!==null&&T.isNodeMaterial&&B.setObject(X,T),ft===!0&&et.setState(T,Z,!1),T.transparent===!0&&T.side===Ge&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,Mo(T,O,X),T.side=Us,T.needsUpdate=!0,Mo(T,O,X),T.side=Ge):Mo(T,O,X)}this.compile=function(T,O,Z=null){Z===null&&(Z=T),B!==null&&B.renderStart(T,O,Z),b=tt.get(Z),b.init(O),S.push(b),Z.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Ft=this.localClippingEnabled,ft=et.init(this.clippingPlanes,Ft),ft===!0&&et.setGlobalState(this.clippingPlanes,O),B!==null&&vt.render(b.state.shadowsArray,Z,O);let X=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Gt=0;Gt<St.length;Gt++){let bt=St[Gt];gf(bt,Z,O,q),X.add(bt)}else gf(St,Z,O,q),X.add(St)}),b=S.pop(),B!==null&&B.renderEnd(),X},this.compileAsync=function(T,O,Z=null){let X=this.compile(T,O,Z);return new Promise(q=>{function St(){if(X.forEach(function(Gt){let Nt=Ut.get(Gt).currentProgram;(Nt===void 0||Nt.isReady())&&X.delete(Gt)}),X.size===0){q(T);return}setTimeout(St,10)}ct.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Oh=null;function Q0(T){Oh&&Oh(T)}function xf(){Ws.stop()}function _f(){Ws.start()}let Ws=new Im;Ws.setAnimationLoop(Q0),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(T){Oh=T,lt.setAnimationLoop(T),T===null?Ws.stop():Ws.start()},lt.addEventListener("sessionstart",xf),lt.addEventListener("sessionend",_f),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(T,O);let Z=lt.enabled===!0&&lt.isPresenting===!0,X=L!==null&&(nt===null||Z)&&L.begin(I,nt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(O),O=lt.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,O,nt),b=tt.get(T,S.length),b.init(O),b.state.textureUnits=Ot.getTextureUnits(),S.push(b),yt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?mt.setFromArrayCamera(O):it.setFromProjectionMatrix(yt,oi,O.reversedDepth),Ft=this.localClippingEnabled,ft=et.init(this.clippingPlanes,Ft),A=Mt.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Gt=I.xr.getDepthSensingMesh();Gt!==null&&Bh(Gt,O,-1/0,I.sortObjects)}Bh(T,O,0,I.sortObjects),A.finish(),B!==null&&B.updateLights(b.state.lightsArray),I.sortObjects===!0&&A.sort(Yt,ze),be=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,be&&zt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ft===!0&&et.beginShadows();let q=b.state.shadowsArray;if(vt.render(q,T,O),ft===!0&&et.endShadows(),(X&&L.hasRenderPass())===!1){let Gt=A.opaque,bt=A.transmissive;if(b.setupLights(),O.isArrayCamera){let Nt=O.cameras;if(bt.length>0)for(let Kt=0,ae=Nt.length;Kt<ae;Kt++){let Ae=Nt[Kt];vf(Gt,bt,T,Ae)}be&&zt.render(T);for(let Kt=0,ae=Nt.length;Kt<ae;Kt++){let Ae=Nt[Kt];yf(A,T,Ae,Ae.viewport)}}else bt.length>0&&vf(Gt,bt,T,O),be&&zt.render(T),yf(A,T,O)}nt!==null&&V===0&&(Ot.updateMultisampleRenderTarget(nt),Ot.updateRenderTargetMipmap(nt)),X&&L.end(I),T.isScene===!0&&T.onAfterRender(I,T,O),Et.resetDefaultState(),$=-1,st=null,S.pop(),S.length>0?(b=S[S.length-1],Ot.setTextureUnits(b.state.textureUnits),ft===!0&&et.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,B!==null&&B.renderEnd()};function Bh(T,O,Z,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Gt=O.isArrayCamera?mt:it;if(!T.frustumCulled||T.intersectsFrustum(Gt)){X&&kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(yt);let bt=ot.update(T),Nt=T.material;Nt.visible&&A.push(T,bt,Nt,Z,kt.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Gt=O.isArrayCamera?mt:it;if(!T.frustumCulled||T.intersectsFrustum(Gt)){let bt=ot.update(T),Nt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),kt.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),kt.copy(bt.boundingSphere.center)),kt.applyMatrix4(T.matrixWorld).applyMatrix4(yt)),Array.isArray(Nt)){let Kt=bt.groups;for(let ae=0,Ae=Kt.length;ae<Ae;ae++){let Wt=Kt[ae],Te=Nt[Wt.materialIndex];Te&&Te.visible&&A.push(T,bt,Te,Z,kt.z,Wt,O)}}else Nt.visible&&A.push(T,bt,Nt,Z,kt.z,null,O)}}}let St=T.children;for(let Gt=0,bt=St.length;Gt<bt;Gt++)Bh(St[Gt],O,Z,X)}function yf(T,O,Z,X){let{opaque:q,transmissive:St,transparent:Gt}=T;b.setupLightsView(Z),ft===!0&&et.setGlobalState(I.clippingPlanes,Z),X&&j.viewport(_t.copy(X)),q.length>0&&el(q,O,Z),St.length>0&&el(St,O,Z),Gt.length>0&&el(Gt,O,Z),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function vf(T,O,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let Wt=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Qn(1,1,{generateMipmaps:!0,type:Wt?Ei:Wn,minFilter:or,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let St=b.state.transmissionRenderTarget[X.id],Gt=X.viewport||_t;St.setSize(Gt.z*I.transmissionResolutionScale,Gt.w*I.transmissionResolutionScale);let bt=I.getRenderTarget(),Nt=I.getActiveCubeFace(),Kt=I.getActiveMipmapLevel();I.setRenderTarget(St),I.getClearColor(Q),wt=I.getClearAlpha(),wt<1&&I.setClearColor(16777215,.5),I.clear(),be&&zt.render(Z);let ae=I.toneMapping;I.toneMapping=Hi;let Ae=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),ft===!0&&et.setGlobalState(I.clippingPlanes,X),el(T,Z,X),Ot.updateMultisampleRenderTarget(St),Ot.updateRenderTargetMipmap(St),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Te=0,rn=O.length;Te<rn;Te++){let qe=O[Te],{object:He,geometry:bn,material:Vt,group:Ln}=qe;if(Vt.side===Ge&&He.layers.test(X.layers)){let De=Vt.side;Vt.side=Mn,Vt.needsUpdate=!0,Mf(He,Z,X,bn,Vt,Ln),Vt.side=De,Vt.needsUpdate=!0,Wt=!0}}Wt===!0&&(Ot.updateMultisampleRenderTarget(St),Ot.updateRenderTargetMipmap(St))}I.setRenderTarget(bt,Nt,Kt),I.setClearColor(Q,wt),Ae!==void 0&&(X.viewport=Ae),I.toneMapping=ae}function el(T,O,Z){let X=O.isScene===!0?O.overrideMaterial:null;for(let q=0,St=T.length;q<St;q++){let Gt=T[q],{object:bt,geometry:Nt,group:Kt}=Gt,ae=Gt.material;ae.allowOverride===!0&&X!==null&&(ae=X),bt.layers.test(Z.layers)&&Mf(bt,O,Z,Nt,ae,Kt)}}function Mf(T,O,Z,X,q,St){B!==null&&q.isNodeMaterial&&B.setObject(T,q),T.onBeforeRender(I,O,Z,X,q,St),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(I,O,Z,X,T,St),q.transparent===!0&&q.side===Ge&&q.forceSinglePass===!1?(q.side=Mn,q.needsUpdate=!0,I.renderBufferDirect(Z,O,X,q,T,St),q.side=Us,q.needsUpdate=!0,I.renderBufferDirect(Z,O,X,q,T,St),q.side=Ge):I.renderBufferDirect(Z,O,X,q,T,St),T.onAfterRender(I,O,Z,X,q,St)}function Sf(T){let O=0;for(let Z of T)Z.texture!==null&&O++;return O}function Mo(T,O,Z){O.isScene!==!0&&(O=de);let X=Ut.get(T),q=b.state.lights,St=b.state.shadowsArray,Gt=q.state.version,bt=J.getParameters(T,q.state,St,O,Z,b.state.lightProbeGridArray),Nt=J.getProgramCacheKey(bt),Kt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let ae=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=R.get(T.envMap||X.environment,ae),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Kt===void 0&&(T.addEventListener("dispose",ge),Kt=new Map,X.programs=Kt,X.programVariants=new Map);let Ae=Kt.get(Nt);if(Ae!==void 0){if(X.currentProgram===Ae&&X.lightsStateVersion===Gt)return Tf(T,bt),Ae}else bt.uniforms=J.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,Z,bt),T.onBeforeCompile(bt,I),Ae=J.acquireProgram(bt,Nt),Kt.set(Nt,Ae),X.uniforms=bt.uniforms;let Wt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Wt.clippingPlanes=et.uniform),Tf(T,bt),X.needsLights=ng(T),X.lightsStateVersion=Gt,X.needsLights&&(Wt.ambientLightColor.value=q.state.ambient,Wt.sunLights.value=q.state.sun,Wt.sunLightShadows.value=q.state.sunShadow,Wt.directionalLights.value=q.state.directional,Wt.directionalLightShadows.value=q.state.directionalShadow,Wt.spotLights.value=q.state.spot,Wt.spotLightShadows.value=q.state.spotShadow,Wt.rectAreaLights.value=q.state.rectArea,Wt.ltc_1.value=q.state.rectAreaLTC1,Wt.ltc_2.value=q.state.rectAreaLTC2,Wt.pointLights.value=q.state.point,Wt.pointLightShadows.value=q.state.pointShadow,Wt.hemisphereLights.value=q.state.hemi,Wt.sunShadowMatrix.value=q.state.sunShadowMatrix,Wt.sunShadowCascade.value=q.state.sunShadowCascade,Wt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Wt.spotLightMatrix.value=q.state.spotLightMatrix,Wt.spotLightMap.value=q.state.spotLightMap,Wt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Sf(b.state.lightProbeGridArray),X.currentProgram=Ae,X.uniformsList=null,Ae}function j0(T,O,Z,X,q){let St=Ut.get(T),Gt=St.currentProgram.id+","+X+","+q,bt=St.programVariants.get(Gt);return bt===void 0?(bt=Mo(T,O,Z),St.programVariants.set(Gt,bt)):(St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=X,St.toneMapping=q),bt}function bf(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=so.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Tf(T,O){let Z=Ut.get(T);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function tg(T,O,Z,X,q){O.isScene!==!0&&(O=de),Ot.resetTextureUnits();let St=O.fog,Gt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,bt=nt===null?I.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ee.workingColorSpace,Nt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Kt=R.get(X.envMap||Gt,Nt),ae=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ae=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Wt=!!Z.morphAttributes.position,Te=!!Z.morphAttributes.normal,rn=!!Z.morphAttributes.color,qe=Hi;X.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(qe=I.toneMapping);let He=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,bn=He!==void 0?He.length:0,Vt=Ut.get(X),Ln=b.state.lights;if(ft===!0&&(Ft===!0||T!==st)){let Ze=T===st&&X.id===$;et.setState(X,T,Ze)}let De=!1,Xs=!1;X.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Ln.state.version||q.isBatchedMesh&&Vt.batching===!1||!q.isBatchedMesh&&Vt.batching===!0||q.isBatchedMesh&&Vt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Vt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Vt.instancing===!1||!q.isInstancedMesh&&Vt.instancing===!0||q.isSkinnedMesh&&Vt.skinning===!1||!q.isSkinnedMesh&&Vt.skinning===!0||q.isInstancedMesh&&Vt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Vt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Vt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Vt.instancingMorph===!1&&q.morphTexture!==null||Vt.envMap!==Kt||X.fog===!0&&Vt.fog!==St||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==et.numPlanes||Vt.numIntersection!==et.numIntersection)||Vt.vertexAlphas!==ae||Vt.vertexTangents!==Ae||Vt.morphTargets!==Wt||Vt.morphNormals!==Te||Vt.morphColors!==rn||Vt.morphTargetsCount!==bn||Vt.numLightProbeGrids!==Sf(b.state.lightProbeGridArray)?De=!0:(Vt.outputColorSpace!==bt||Vt.toneMapping!==qe)&&(Xs=!0):(De=!0,Vt.__version=X.version);let Tn=Vt.currentProgram;(De===!0||Xs===!0)&&(Tn=Xs===!0?j0(X,O,q,bt,qe):Mo(X,O,q),B&&X.isNodeMaterial&&B.onUpdateProgram(X,Tn,Vt));let nl=!1,Ts=!1,qs=!1,Pe=Tn.getUniforms(),yn=Vt.uniforms;if(j.useProgram(Tn.program)&&(nl=!0,Ts=!0,qs=!0),X.id!==$&&($=X.id,Ts=!0),nl||st!==T){j.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Pe.setValue(C,"projectionMatrix",T.projectionMatrix),Pe.setValue(C,"viewMatrix",T.matrixWorldInverse);let pn=Pe.map.cameraPosition;pn!==void 0&&pn.setValue(C,le.setFromMatrixPosition(T.matrixWorld)),gt.logarithmicDepthBuffer&&Pe.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pe.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),st!==T&&(st=T,Ts=!0,qs=!0)}if(Vt.needsLights&&(Ln.state.sunShadowMap.length>0&&Pe.setValue(C,"sunShadowMap",Ln.state.sunShadowMap,Ot),Ln.state.directionalShadowMap.length>0&&Pe.setValue(C,"directionalShadowMap",Ln.state.directionalShadowMap,Ot),Ln.state.spotShadowMap.length>0&&Pe.setValue(C,"spotShadowMap",Ln.state.spotShadowMap,Ot),Ln.state.pointShadowMap.length>0&&Pe.setValue(C,"pointShadowMap",Ln.state.pointShadowMap,Ot)),q.isSkinnedMesh){Pe.setOptional(C,q,"bindMatrix"),Pe.setOptional(C,q,"bindMatrixInverse");let Ze=q.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Pe.setValue(C,"boneTexture",Ze.boneTexture,Ot))}q.isBatchedMesh&&(Pe.setOptional(C,q,"batchingTexture"),Pe.setValue(C,"batchingTexture",q._matricesTexture,Ot),Pe.setOptional(C,q,"batchingIdTexture"),Pe.setValue(C,"batchingIdTexture",q._indirectTexture,Ot),Pe.setOptional(C,q,"batchingColorTexture"),q._colorsTexture!==null&&Pe.setValue(C,"batchingColorTexture",q._colorsTexture,Ot));let vi=Z.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&N.update(q,Z,Tn),(Ts||Vt.receiveShadow!==q.receiveShadow)&&(Vt.receiveShadow=q.receiveShadow,Pe.setValue(C,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(yn.envMapIntensity.value=O.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=rM()),Ts){if(Pe.setValue(C,"toneMappingExposure",I.toneMappingExposure),Vt.needsLights&&eg(yn,qs),St&&X.fog===!0&&xt.refreshFogUniforms(yn,St),xt.refreshMaterialUniforms(yn,X,At,Jt,b.state.transmissionRenderTarget[T.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Ze=v,pn=0;for(let Di of b.state.lightProbeGridArray)Di.texture!==null&&(Ze.textures[pn]=Di.texture,Ze.min[pn]=Di.boundingBox.min,Ze.max[pn]=Di.boundingBox.max,Ze.resolution[pn]=Di.resolution,Ze.intensity[pn]=Di.intensity,pn++);for(let Di in Ze)Ze[Di].length=pn;yn.probesSH.value=Ze.textures,yn.probesMin.value=Ze.min,yn.probesMax.value=Ze.max,yn.probesResolution.value=Ze.resolution,yn.probesIntensity.value=Ze.intensity}so.upload(C,bf(Vt),yn,Ot)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(so.upload(C,bf(Vt),yn,Ot),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pe.setValue(C,"center",q.center),Pe.setValue(C,"modelViewMatrix",q.modelViewMatrix),Pe.setValue(C,"normalMatrix",q.normalMatrix),Pe.setValue(C,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Ze=X.uniformsGroups;for(let pn=0,Di=Ze.length;pn<Di;pn++){let Af=Ze[pn];Ct.update(Af,Tn),Ct.bind(Af,Tn)}}return Tn}function eg(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function ng(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(T,O,Z){let X=Ut.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ut.get(T.texture).__webglTexture=O,Ut.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Z=Ut.get(T);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Z=0){nt=T,Y=O,V=Z;let X=null,q=!1,St=!1;if(T){let bt=Ut.get(T);if(bt.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(C.FRAMEBUFFER,bt.__webglFramebuffer),_t.copy(T.viewport),Dt.copy(T.scissor),re=T.scissorTest,j.viewport(_t),j.scissor(Dt),j.setScissorTest(re),$=-1;return}else if(bt.__webglFramebuffer===void 0)Ot.setupRenderTarget(T);else if(bt.__hasExternalTextures)Ot.rebindTextures(T,Ut.get(T.texture).__webglTexture,Ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ae=T.depthTexture;if(bt.__boundDepthTexture!==ae){if(ae!==null&&Ut.has(ae)&&(T.width!==ae.image.width||T.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(T)}}let Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(St=!0);let Kt=Ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Kt[O])?X=Kt[O][Z]:X=Kt[O],q=!0):T.samples>0&&Ot.useMultisampledRTT(T)===!1?X=Ut.get(T).__webglMultisampledFramebuffer:Array.isArray(Kt)?X=Kt[Z]:X=Kt,_t.copy(T.viewport),Dt.copy(T.scissor),re=T.scissorTest}else _t.copy(Zt).multiplyScalar(At).round(),Dt.copy(fe).multiplyScalar(At).round(),re=ue;if(Z!==0&&(X=F),j.bindFramebuffer(C.FRAMEBUFFER,X)&&j.drawBuffers(T,X),j.viewport(_t),j.scissor(Dt),j.setScissorTest(re),q){let bt=Ut.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,bt.__webglTexture,Z)}else if(St){let bt=O;for(let Nt=0;Nt<T.textures.length;Nt++){let Kt=Ut.get(T.textures[Nt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Nt,Kt.__webglTexture,Z,bt)}}else if(T!==null&&Z!==0){let bt=Ut.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bt.__webglTexture,Z)}$=-1};function wf(T){let O=Ut.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=gt.textureFormatReadable(T.format),O.__typeReadable=gt.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Z,X,q,St,Gt,bt=0){if(!(T&&T.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Gt!==void 0&&(Nt=Nt[Gt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Kt=j.getBoundFramebuffer(C.READ_FRAMEBUFFER);j.bindFramebuffer(C.READ_FRAMEBUFFER,Nt);try{let ae=T.textures[bt],Ae=ae.format,Wt=ae.type;T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+bt);let Te=wf(ae);if(Te.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&Z>=0&&Z<=T.height-q&&C.readPixels(O,Z,X,q,pt.convert(Ae),pt.convert(Wt),St)}finally{j.bindFramebuffer(C.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(T,O,Z,X,q,St,Gt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Gt!==void 0&&(Nt=Nt[Gt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(O>=0&&O<=T.width-X&&Z>=0&&Z<=T.height-q){let Kt=j.getBoundFramebuffer(C.READ_FRAMEBUFFER);j.bindFramebuffer(C.READ_FRAMEBUFFER,Nt);let ae=T.textures[bt],Ae=ae.format,Wt=ae.type;T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+bt);let Te=wf(ae);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,rn),C.bufferData(C.PIXEL_PACK_BUFFER,St.byteLength,C.STREAM_READ),C.readPixels(O,Z,X,q,pt.convert(Ae),pt.convert(Wt),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),j.bindFramebuffer(C.READ_FRAMEBUFFER,Kt);let qe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Jp(C,qe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,rn),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,St),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(rn),C.deleteSync(qe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Z=0){let X=Math.pow(2,-Z),q=Math.floor(T.image.width*X),St=Math.floor(T.image.height*X),Gt=O!==null?O.x:0,bt=O!==null?O.y:0;Ot.setTexture2D(T,0),j.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,Z,0,0,Gt,bt,q,St),j.unbindTexture()},this.copyTextureToTexture=function(T,O,Z=null,X=null,q=0,St=0){let Gt,bt,Nt,Kt,ae,Ae,Wt,Te,rn,qe=T.isCompressedTexture?T.mipmaps[St]:T.image;if(Z!==null)Gt=Z.max.x-Z.min.x,bt=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,Kt=Z.min.x,ae=Z.min.y,Ae=Z.isBox3?Z.min.z:0;else{let Pe=Math.pow(2,-q);Gt=Math.floor(T.width*Pe),bt=Math.floor(T.height*Pe),T.isDataArrayTexture?Nt=qe.depth:T.isData3DTexture?Nt=Math.floor(qe.depth*Pe):Nt=1,Kt=0,ae=0,Ae=0}X!==null?(Wt=X.x,Te=X.y,rn=X.z):(Wt=0,Te=0,rn=0);let He=pt.convert(O.format),bn=pt.convert(O.type),Vt;O.isData3DTexture?(Ot.setTexture3D(O,0),Vt=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ot.setTexture2DArray(O,0),Vt=C.TEXTURE_2D_ARRAY):(Ot.setTexture2D(O,0),Vt=C.TEXTURE_2D),j.activeTexture(C.TEXTURE0),j.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),j.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),j.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);let Ln=j.getParameter(C.UNPACK_ROW_LENGTH),De=j.getParameter(C.UNPACK_IMAGE_HEIGHT),Xs=j.getParameter(C.UNPACK_SKIP_PIXELS),Tn=j.getParameter(C.UNPACK_SKIP_ROWS),nl=j.getParameter(C.UNPACK_SKIP_IMAGES);j.pixelStorei(C.UNPACK_ROW_LENGTH,qe.width),j.pixelStorei(C.UNPACK_IMAGE_HEIGHT,qe.height),j.pixelStorei(C.UNPACK_SKIP_PIXELS,Kt),j.pixelStorei(C.UNPACK_SKIP_ROWS,ae),j.pixelStorei(C.UNPACK_SKIP_IMAGES,Ae);let Ts=T.isDataArrayTexture||T.isData3DTexture,qs=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Pe=Ut.get(T),yn=Ut.get(O),vi=Ut.get(Pe.__renderTarget),Ze=Ut.get(yn.__renderTarget);j.bindFramebuffer(C.READ_FRAMEBUFFER,vi.__webglFramebuffer),j.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let pn=0;pn<Nt;pn++)Ts&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ut.get(T).__webglTexture,q,Ae+pn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ut.get(O).__webglTexture,St,rn+pn)),C.blitFramebuffer(Kt,ae,Kt+Gt,ae+bt,Wt,Te,Wt+Gt,Te+bt,C.DEPTH_BUFFER_BIT,C.NEAREST);j.bindFramebuffer(C.READ_FRAMEBUFFER,null),j.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Ut.has(T)){let Pe=Ut.get(T),yn=Ut.get(O);j.bindFramebuffer(C.READ_FRAMEBUFFER,G),j.bindFramebuffer(C.DRAW_FRAMEBUFFER,z);for(let vi=0;vi<Nt;vi++)Ts?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pe.__webglTexture,q,Ae+vi):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pe.__webglTexture,q),qs?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yn.__webglTexture,St,rn+vi):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,yn.__webglTexture,St),q!==0?C.blitFramebuffer(Kt,ae,Kt+Gt,ae+bt,Wt,Te,Wt+Gt,Te+bt,C.COLOR_BUFFER_BIT,C.NEAREST):qs?C.copyTexSubImage3D(Vt,St,Wt,Te,rn+vi,Kt,ae,Gt,bt):C.copyTexSubImage2D(Vt,St,Wt,Te,Kt,ae,Gt,bt);j.bindFramebuffer(C.READ_FRAMEBUFFER,null),j.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else qs?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(Vt,St,Wt,Te,rn,Gt,bt,Nt,He,bn,qe.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Vt,St,Wt,Te,rn,qe.width,qe.height,Nt,He,qe.data):C.texSubImage3D(Vt,St,Wt,Te,rn,Gt,bt,Nt,He,bn,qe):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,St,Wt,Te,Gt,bt,He,bn,qe.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,St,Wt,Te,qe.width,qe.height,He,qe.data):C.texSubImage2D(C.TEXTURE_2D,St,Wt,Te,Gt,bt,He,bn,qe);j.pixelStorei(C.UNPACK_ROW_LENGTH,Ln),j.pixelStorei(C.UNPACK_IMAGE_HEIGHT,De),j.pixelStorei(C.UNPACK_SKIP_PIXELS,Xs),j.pixelStorei(C.UNPACK_SKIP_ROWS,Tn),j.pixelStorei(C.UNPACK_SKIP_IMAGES,nl),St===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&C.generateMipmap(Vt),j.unbindTexture()},this.initRenderTarget=function(T){Ut.get(T).__webglFramebuffer===void 0&&Ot.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ot.setTextureCube(T,0):T.isData3DTexture?Ot.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ot.setTexture2DArray(T,0):Ot.setTexture2D(T,0),j.unbindTexture()},this.resetState=function(){Y=0,V=0,nt=null,j.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};window.HONOR=(()=>{let i=matchMedia("(prefers-reduced-motion:reduce)").matches,s=/\/try(\/|$)/.test(location.pathname)?"try":"main",r="mg-medal-"+s,o="hunt-m2.webp",a=null,l=()=>a=a||new Promise((y,w)=>{let v=new Image;v.onload=()=>(v.decode?v.decode().catch(()=>{}):Promise.resolve()).then(()=>y(v)),v.onerror=()=>{a=null,w(new Error("medal"))},v.src="hunt-m1.webp"});function c(y,w){if(y.classList.add("mdv"),y.innerHTML=`<canvas width="504" height="726" aria-hidden="true"></canvas><img src="${o}" alt="\u91D1\u8272\u516B\u89D2\u661F\u8292\u52F3\u7AE0\uFF0C\u6DF1\u7DA0\u743A\u746F\u5916\u5708\u5BEB\u8457\u5354\u52A9\u8FFD\u6355\u6709\u529F\u3001\u512A\u96C5\u8B00\u6BBA\uFF0C\u4E2D\u9593\u662F\u6708\u6842\u548C\u718A\u638C" draggable="false">`,w){y.classList.add("no");return}l().then(v=>{if(!y.isConnected)return;let A=y.firstChild,b=A.getContext("2d"),_=0,S=0,L=null,I=performance.now(),U=0,B=-1,F=()=>{let z=Math.max(0,Math.min(20,Math.round((_+1)/2*20)));z!==B&&(B=z,b.clearRect(0,0,504,726),b.drawImage(v,z%7*504,(z/7|0)*726,504,726,0,0,504,726))};_=-.2,F(),y.classList.add("ok"),y.onpointerdown=z=>{L=[z.clientX,_],y.setPointerCapture(z.pointerId)},y.onpointermove=z=>{L&&(_=Math.max(-1,Math.min(1,L[1]+(z.clientX-L[0])/y.clientWidth*1.6)),F())},y.onpointerup=y.onpointercancel=()=>{L=null,U=performance.now(),S=_};let G=z=>{if(!y.isConnected||(requestAnimationFrame(G),L||i))return;let Y=Math.sin((z-I)/1500)*.62,V=Math.min(1,(z-U)/1600);_=U?S+(Y-S)*V*V:Y,F()};requestAnimationFrame(G)}).catch(()=>{})}let h={};try{h=JSON.parse(localStorage.getItem(r)||"{}")}catch{}let p=(y,w)=>{h[y]=w||Date.now();try{localStorage.setItem(r,JSON.stringify(h))}catch{}},d=async y=>{if(!y)return 0;if(h[y])return h[y];let w=await fetch(`/medal?b=${s}&who=${y}`);if(!w.ok)throw new Error("medal");let v=(await w.json()).at||0;return v&&p(y,v),v},f=async(y,w)=>{p(y,h[y]);try{let v=await(await fetch("/medal",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({b:s,who:y,how:w})})).json();v.at&&p(y,v.at)}catch(v){console.warn(v)}},u=y=>new Intl.DateTimeFormat("zh-TW",{timeZone:"Asia/Taipei",year:"numeric",month:"long",day:"numeric"}).format(y),x=y=>String(y).replace(/[&<>"']/g,w=>"&#"+w.charCodeAt(0)+";");function m({who:y,name:w,list:v,how:A,btn:b="\u6536\u9032\u6536\u96C6\u518A",done:_}){if(document.getElementById("mdl"))return;let S=document.createElement("dialog");S.id="mdl",S.setAttribute("aria-label","\u9812\u767C\u69AE\u8B7D\u52F3\u7AE0");let L=z=>`<small>\u9812\u767C\u7D66</small><h2>${x(z)}</h2><p><w>\u611F\u8B1D\u4F60\u5354\u52A9\u8FFD\u6355\u6797\u6BD4\u723E\uFF0C</w><w>\u7279\u9812\u69AE\u8B7D\u52F3\u7AE0\uFF0C</w><w>\u4EE5\u8CC7\u8868\u63DA\u3002</w></p><time>${u(Date.now())}</time><button type="button" class="mdg">${b}</button>`,I=()=>`<small>\u69AE\u8B7D\u52F3\u7AE0</small><h2>\u9812\u767C\u7D66\u8AB0\uFF1F</h2><p><w>\u9078\u597D\u540D\u5B57\uFF0C</w><w>\u52F3\u7AE0\u6703\u6536\u9032\u4F60\u7684\u6536\u96C6\u518A\u3002</w></p><select class="mdn" aria-label="\u4F60\u7684\u540D\u5B57"><option value="">\u9078\u4F60\u7684\u540D\u5B57</option>${v.map(([z,Y])=>`<option value="${z}">${x(Y)}</option>`).join("")}</select><button type="button" class="mdx">\u5148\u4E0D\u9818</button>`;S.innerHTML=`<div class="mdb"><i class="mdr"></i>${i?"":[...Array(16)].map((z,Y)=>`<i class="mds" style="left:${18+Y*41%64}%;top:${8+Y*29%46}%;--x:${(Y%5-2)*9}px;--t:${3+Y%4}s;--d:${1.6+Y*.37%3}s"></i>`).join("")}<div class="mdc"><div></div></div><div class="mdt">${w?L(w):I()}</div></div>`,document.body.append(S),S.showModal(),requestAnimationFrame(()=>S.classList.add("on")),c(S.querySelector(".mdc>div"));let U=!!w,B=S.querySelector(".mdt"),F=()=>{S.classList.remove("on"),setTimeout(()=>S.close(),380)},G=()=>{let z=S.querySelector(".mdg"),Y=S.querySelector(".mdn"),V=S.querySelector(".mdx");z&&(z.onclick=F,z.focus({preventScroll:!0})),V&&(V.onclick=F),Y&&(Y.onchange=()=>{Y.value&&(y=Y.value,w=(v.find(nt=>nt[0]===y)||[])[1],U=!0,B.innerHTML=L(w),B.style.animation="none",G(),A&&f(y,A))})};G(),U&&A&&f(y,A),S.onclose=()=>{S.remove(),_&&_(U?y:"")}}function g(y,w,v){let A=h[w]||0;y.innerHTML=`<div class="mdk"><div></div>${A?`<h3>\u69AE\u8B7D\u52F3\u7AE0</h3><p><w>\u611F\u8B1D\u4F60\u5354\u52A9\u8FFD\u6355\u6797\u6BD4\u723E\u3002</w></p><p>${u(A)} \u9812\u767C</p>`:`<h3>\u9084\u6C92\u6709\u9818\u5230\u52F3\u7AE0</h3><p><w>\u53EA\u8981\u5354\u52A9\u8FFD\u6355\u6797\u6BD4\u723E\u5C31\u6703\u9812\u767C\uFF1A</w><w>\u5728\u901A\u7DDD\u9801\u7559\u4E0B\u76EE\u64CA\u3001\u901A\u806F\u3001\u558A\u8A71\u6216\u56DE\u8986\uFF0C</w><w>\u6216\u662F\u73A9\u5B8C\u300C\u7375\u6BBA\u6BD4\u723E\u300D\u3002</w></p><div class="mda">${v}</div>`}</div>`,c(y.querySelector(".mdk>div"),!A)}return{view:c,give:m,got:d,award:f,page:g,has:y=>!!h[y],B:s}})();(()=>{if(!window.BOOT||!window.REEL)return;let t=/[?&]medal=1/.test(location.search),e=HONOR.B==="try"?["99","98"]:["99"],i=!1,s="",r=async c=>{for(let h of e)if(((await REEL.note.get(h)).says||[]).some(d=>!d.wait&&(d.who===c||d.mine||d.on)))return!0;return!1};async function o(){if(i||location.hash!=="#hosts")return;let c=REEL.me();if(!(!c||c.no==="n01"||s===c.no)){i=!0;try{(t||!await HONOR.got(c.no)&&await r(c.no))&&a(c),s=c.no}catch(h){console.warn(h)}i=!1}}function a(c){if(location.hash!=="#hosts"){s="";return}if(document.querySelector("dialog[open]")||document.getElementById("cine")||document.getElementById("inv"))return void setTimeout(()=>a(c),1200);let h=REEL.me();!h||h.no!==c.no||!t&&HONOR.has(c.no)||HONOR.give({who:c.no,name:c.name,how:t?"":"help"})}let l=()=>setTimeout(o,1400);addEventListener("hashchange",l),l()})();function ao(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Le;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let p=n[h],d=0,f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in p.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(p.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in p.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[u].length!==n[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(p.morphAttributes[u]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=p.index.count;else if(p.attributes.position!==void 0)u=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,p=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let u=0;u<f.count;++u)p.push(f.getX(u)+h);h+=n[d].attributes.position.count}l.setIndex(p)}for(let h in r){let p=Gm(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<p;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let u=Gm(f);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(u)}}}return l}function Gm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?Bn:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new En(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let p=l/e;for(let d=0,f=h.count;d<f;d++)for(let u=0;u<e;u++){let x=h.getComponent(d,u);a.setComponent(d+p,u,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var oM=new Float64Array(1),iw=new Int32Array(oM.buffer);var ie=104,cn=-1.05,vd=7,Yi=()=>(vd=vd*16807%2147483647,vd/2147483647),dt=(n,t)=>n+Yi()*(t-n),yh=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},cr=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return(yh(e,i)*(1-o)+yh(e+1,i)*o)*(1-a)+(yh(e,i+1)*(1-o)+yh(e+1,i+1)*o)*a},Xn=n=>18*Math.sin(n*.035)+6*Math.sin(n*.09),Ia=[[-50,12],[48,34],[-32,66],[42,-62],[-60,-56],[-82,-14],[76,-18],[78,64],[-78,50],[46,-16],[46,86],[-48,94]].map(n=>[...n,8]),co=[[80,-78,13],[-84,86,13]],bd=[-78,-38,24,70],zs=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),Sd=[...Ia,...co];function we(n,t){let e=(cr(n*.03+9,t*.03)-.45)*7+(cr(n*.11,t*.11+4)-.5)*1.3;for(let r of Sd){let o=zs(r[2]+5,r[2]-2,Math.hypot(n-r[0],t-r[1]));o&&(e=e*(1-o)+.9*o)}let i=Math.max(Math.abs(n),Math.abs(t));e+=zs(ie-6,ie+60,i)*26*(.5+cr(n*.02,t*.02));let s=Math.abs(n-Xn(t));return e=Math.max(e,-.25),e*zs(2.5,11,s)-(1-zs(1.8,6.5,s))*1.75}var Ve=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new $o(i);return s.colorSpace=Dn,s.anisotropy=8,s};var Ce={value:0},aM=(n,t)=>(n.onBeforeCompile=e=>{e.uniforms.uT=Ce,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*.35+instanceMatrix[3].z*.27;transformed.x+=sin(uT*1.1+ph+position.y*.4)*${t}*position.y;transformed.z+=cos(uT*.9+ph)*${t}*.6*position.y;`)},n),Mh=(n,t,e,i,s,r,o)=>{n.save(),n.translate(t,e),n.rotate(i),n.fillStyle=o,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(s*.4,-r,s,0),n.quadraticCurveTo(s*.4,r,0,0),n.fill(),n.strokeStyle="rgba(190,220,170,.22)",n.lineWidth=1.5,n.beginPath(),n.moveTo(0,0),n.lineTo(s*.9,0),n.stroke(),n.restore()},Sh=(n,t)=>`hsl(${dt(88,140)},${dt(28,46)}%,${dt(n,t)}%)`,lM=()=>Ve(512,512,(n,t,e)=>{n.scale(2,2);for(let i=0;i<170;i++){let s=dt(0,6.3),r=Math.sqrt(Yi())*92;Mh(n,128+Math.cos(s)*r,128+Math.sin(s)*r,s+dt(-.9,.9),dt(22,40),dt(6,11),Sh(14+i*.09,24+i*.12))}}),cM=()=>Ve(256,512,n=>{n.scale(2,2),n.strokeStyle="#3c5a32",n.lineWidth=4,n.beginPath(),n.moveTo(64,256),n.lineTo(64,8),n.stroke();for(let t=246;t>10;t-=8){let e=8+52*Math.sin(Math.min(1,(256-t)/250*1.02+.06)*Math.PI*.92);for(let i of[1,-1])Mh(n,64,t,i>0?-.45:Math.PI+.45,e,5.5,Sh(20,34))}}),hM=()=>Ve(256,512,n=>{n.scale(2,2);let t=n.createLinearGradient(0,0,128,0);t.addColorStop(0,"#28482f"),t.addColorStop(.5,"#4e7a48"),t.addColorStop(1,"#25432c"),n.fillStyle=t,n.beginPath(),n.moveTo(64,256),n.bezierCurveTo(-26,190,8,40,64,2),n.bezierCurveTo(120,40,154,190,64,256),n.fill(),n.strokeStyle="rgba(190,214,150,.5)",n.lineWidth=4,n.beginPath(),n.moveTo(64,256),n.lineTo(64,10),n.stroke(),n.lineWidth=1.4;for(let e=236;e>30;e-=15)for(let i of[1,-1])n.beginPath(),n.moveTo(64,e),n.quadraticCurveTo(64+i*30,e-10,64+i*56,e-34),n.stroke();n.globalCompositeOperation="destination-out";for(let e=0;e<7;e++){let i=e%2?1:-1,s=dt(60,210);n.beginPath(),n.moveTo(64+i*70,s-10),n.lineTo(64+i*dt(16,30),s+10),n.lineTo(64+i*70,s+4),n.fill()}}),uM=()=>Ve(256,256,n=>{n.scale(2,2);for(let t=0;t<34;t++){let e=dt(8,120),i=e+dt(-22,22),s=dt(40,122);n.strokeStyle=Sh(18,34),n.lineWidth=dt(2,4.5),n.beginPath(),n.moveTo(e,128),n.quadraticCurveTo(e,128-s*.6,i,128-s),n.stroke()}}),dM=()=>Ve(128,512,n=>{n.scale(2,2),n.strokeStyle="#33432b",n.lineWidth=4,n.beginPath(),n.moveTo(32,0),n.bezierCurveTo(20,90,46,160,30,250),n.stroke();for(let t=8;t<246;t+=11)Mh(n,32+Math.sin(t*.03)*6,t,dt(.2,2.9),dt(12,20),5,Sh(16,28))}),fM=()=>{let n=Ve(256,512,(t,e,i)=>{t.scale(2,2),e/=2,i/=2,t.fillStyle="#4a4034",t.fillRect(0,0,e,i);for(let s=0;s<260;s++){t.strokeStyle=`rgba(${Yi()<.5?"20,16,12":"120,108,84"},${dt(.1,.4)})`,t.lineWidth=dt(1,4);let r=dt(0,e),o=dt(0,i);t.beginPath(),t.moveTo(r,o),t.bezierCurveTo(r+dt(-5,5),o+20,r+dt(-5,5),o+40,r+dt(-4,4),o+dt(40,90)),t.stroke()}for(let s=0;s<26;s++)t.fillStyle=`rgba(70,104,58,${dt(.12,.4)})`,t.beginPath(),t.ellipse(dt(0,e),dt(0,i),dt(5,18),dt(8,30),0,0,7),t.fill()});return n.wrapS=n.wrapT=cs,n},pM=()=>{let n=Ve(512,512,(t,e,i)=>{t.scale(2,2),e/=2,i/=2,t.fillStyle="#8d8f7c",t.fillRect(0,0,e,i);for(let s=0;s<1500;s++){let r=dt(60,200);t.fillStyle=`rgba(${r},${r},${r*.82},${dt(.08,.3)})`,t.beginPath(),t.ellipse(dt(0,e),dt(0,i),dt(1,8),dt(1,5),dt(0,3),0,7),t.fill()}for(let s=0;s<130;s++)Mh(t,dt(0,e),dt(0,i),dt(0,6.3),dt(8,18),dt(2,5),`hsla(${dt(28,90)},30%,${dt(25,58)}%,.75)`)});return n.wrapS=n.wrapT=cs,n},lo=(n,t,e={})=>{let i=new mn(n,t,1,e.seg||1);if(e.root&&i.translate(0,t/2,0),e.bend){let s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/t;s.setZ(r,e.bend*o*o*t),s.setY(r,s.getY(r)*(1-.35*e.bend*o))}}return i},Md=(n,t)=>{let e=n.attributes.position,i=n.attributes.normal,s=new D;for(let r=0;r<e.count;r++)s.set(e.getX(r),e.getY(r),e.getZ(r)).sub(t).normalize(),s.y+=.45,s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return n},mM=[],vh=new Map,gM=(n,t)=>Math.floor(n/6)+","+Math.floor(t/6),Vm=(n,t,e)=>{let i={x:n,z:t,r:e};mM.push(i);let s=gM(n,t);vh.has(s)?vh.get(s).push(i):vh.set(s,[i])};function Zi(n,t){let e=[],i=Math.floor(n/6),s=Math.floor(t/6);for(let r=-1;r<2;r++)for(let o=-1;o<2;o++){let a=vh.get(i+r+","+(s+o));a&&e.push(...a)}return e}function Hm(n,t){let e=fM(),i=new Re,s=new ai,r=new li,o=new D,a=new D,l=new Ht,c=(C,rt,ct,gt)=>{let j=new js(C,rt,ct.length);return ct.forEach((Xt,Ut)=>{r.set(Xt.tx||0,Xt.a,Xt.tz||0),i.compose(o.set(Xt.x,Xt.y,Xt.z),s.setFromEuler(r),a.set(Xt.s,Xt.s*(Xt.h||1),Xt.s)),j.setMatrixAt(Ut,i),gt&&j.setColorAt(Ut,l.setHSL(.27+dt(-.05,.06),.25,dt(.55,.95)))}),j.frustumCulled=!1,n.add(j),j},h=new Ht("#33452a"),p=new Ht("#574c36"),d=new Ht("#65624a"),f=new Ht("#283d24"),u=pM();u.repeat.set(1,1);let x=new Hn({map:u,vertexColors:!0}),m=(C,rt,ct)=>{let gt=new mn(C,C,rt,rt).rotateX(-Math.PI/2),j=gt.attributes.position,Xt=gt.attributes.uv,Ut=new Float32Array(j.count*3);for(let Ot=0;Ot<j.count;Ot++){let R=j.getX(Ot),M=j.getZ(Ot),k=Math.abs(R-Xn(M));j.setY(Ot,we(R,M)-(ct&&Math.max(Math.abs(R),Math.abs(M))<ie+8?2.5:0)),Xt.setXY(Ot,R/4.6,M/4.6),l.copy(h).lerp(f,cr(R*.08,M*.08)).lerp(p,zs(.55,.8,cr(R*.05+20,M*.05))*.8).lerp(d,1-zs(3,7.5,k));for(let J of Sd)l.lerp(p,zs(J[2],J[2]-5,Math.hypot(R-J[0],M-J[1]))*.7);let ot=.82+.36*cr(R*.35,M*.35);for(let J of Zi(R,M))ot*=1-.55*zs(J.r+2.6,J.r,Math.hypot(R-J.x,M-J.z));Ut.set([l.r*ot,l.g*ot,l.b*ot],Ot*3)}gt.setAttribute("color",new En(Ut,3)),gt.computeVertexNormals(),n.add(new H(gt,x))},g=new H(new la(240,2600,48).rotateX(-Math.PI/2),new Hn({color:"#121d15"}));g.position.y=10,n.add(g);let y=[],w=[],v=[];for(let C=0;C<=120;C++){let rt=-240+C*4,ct=Xn(rt);if(y.push(ct-6,cn,rt,ct+6,cn,rt),v.push(0,rt,1,rt),C<120){let gt=C*2;w.push(gt,gt+2,gt+1,gt+1,gt+2,gt+3)}}let A=new Le;A.setAttribute("position",new $t(y,3)),A.setAttribute("uv",new $t(v,2)),A.setIndex(w);let b=new H(A,new Rn({transparent:!0,side:Ge,uniforms:{uT:Ce,uF:{value:.02},uC:{value:new Ht("#0a1720")},uL:{value:new D(0,40,0)}},vertexShader:"varying vec3 w;varying vec2 u;void main(){u=uv;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT,uF;uniform vec3 uC;varying vec3 w;varying vec2 u;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 v=normalize(cameraPosition-w);float d=length(cameraPosition-w);vec2 q=w.xz*vec2(1.4,.8)+vec2(0,-uT*1.3);float e=.12,a=n(q)+.5*n(q*2.7+uT*.5);vec3 N=normalize(vec3(a-n(q+vec2(e,0))-.5*n((q+vec2(e,0))*2.7+uT*.5),.42,a-n(q+vec2(0,e))-.5*n((q+vec2(0,e))*2.7+uT*.5)));
vec3 r=reflect(-v,N);vec3 m=normalize(vec3(-.2,.36,-.91));float s=pow(max(dot(r,m),0.),70.)*1.15+pow(max(dot(r,m),0.),9.)*.16;float fr=pow(1.-max(dot(v,N),0.),3.);vec3 c=mix(vec3(.012,.035,.045),vec3(.07,.15,.2),fr)+vec3(.75,.88,1.)*s;float foam=smoothstep(.74,.95,n(q*vec2(2.,.7)))*smoothstep(.18,.0,min(u.x,1.-u.x)-.12);c+=foam*.09;float f=1.-exp(-uF*uF*d*d);gl_FragColor=vec4(mix(c,uC,f),.9);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.add(b);let _=new H(new Vn(1500,32,20),new Rn({side:Mn,depthWrite:!1,fog:!1,uniforms:{uH:{value:new Ht("#0a1720")},uB:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 uH;uniform float uB;float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
void main(){vec3 v=normalize(d),m=normalize(vec3(-.2,.36,-.91));float e=max(v.y,0.);vec3 c=mix(uH*1.05,vec3(.008,.017,.04),smoothstep(0.,.55,e));float a=dot(v,m);c+=vec3(.3,.42,.55)*pow(max(a,0.),14.)*.32+vec3(.7,.8,.9)*pow(max(a,0.),220.)*.4;
float k=smoothstep(.9982,.99845,a);vec3 o=(v-m)*30.;float cr=.86+.14*sin(o.x*4.+1.)*sin(o.y*5.)-.16*smoothstep(.6,.1,length(o.xy-vec2(.5,.3)))-.12*smoothstep(.5,.1,length(o.xy+vec2(.6,.2)));c=mix(c,vec3(1.35,1.3,1.12)*cr,k);
vec3 g=floor(v*190.);float s=step(.9965,h(g))*smoothstep(.02,.3,e)*(1.-k);c+=s*vec3(.6,.7,.85)*h(g+3.)*smoothstep(.45,.1,length(fract(v*190.)-.5));vec3 u=normalize(vec3(-.12,.15,-.98));float w=max(dot(v,u),0.);vec3 q=mix(vec3(1.,.5,.26),vec3(.34,.5,.82),smoothstep(-.02,.6,e));q+=vec3(1.,.6,.25)*pow(w,9.)*.7+vec3(1.3,1.05,.7)*smoothstep(.9965,.9985,w);c=mix(c,q*.42,uB);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));_.renderOrder=-5,_.frustumCulled=!1,n.add(_);let S=(C,rt,ct={})=>aM(new Hn({map:C,alphaTest:.4,alphaToCoverage:!0,side:Ge,...ct}),rt),L=lM(),I=[],U=new Qe(.32,.62,11,9,6);{let C=U.attributes.position;for(let rt=0;rt<C.count;rt++){let ct=C.getY(rt)/11+.5,gt=Math.atan2(C.getZ(rt),C.getX(rt)),j=1+Math.pow(1-ct,7)*(1.4+Math.sin(gt*4)*1.1);C.setXYZ(rt,C.getX(rt)*j+Math.sin(ct*3)*.4,C.getY(rt)+5.2,C.getZ(rt)*j)}U.computeVertexNormals()}I.push(U);for(let C=0;C<4;C++){let rt=new Qe(.07,.17,4.4,5);rt.translate(0,2.2,0),rt.rotateZ(.95),rt.rotateY(C*1.6+.4),rt.translate(.3,8+C*.6,0),I.push(rt)}let B=ao(I.map(C=>C.toNonIndexed()));e.repeat.set(2,3);let F=(C,rt,ct,gt,j,Xt)=>{let Ut=[],Ot=new D(0,(ct+gt)/2-1.5,0);for(let R=0;R<C;R++){let M=dt(j,Xt),k=lo(M,M);k.rotateX(dt(-1.3,.4)),k.rotateY(dt(0,6.3));let ot=dt(0,6.3),J=Math.sqrt(Yi())*rt;k.translate(Math.cos(ot)*J,dt(ct,gt),Math.sin(ot)*J),Ut.push(Md(k,Ot))}return ao(Ut)},G=F(t?20:28,3.9,8.8,13,3.6,5.6),z=F(8,.7,.3,1.2,1.3,2),Y=(C,rt,ct)=>Math.abs(C-Xn(rt))>ct&&!Sd.some(gt=>Math.hypot(C-gt[0],rt-gt[1])<gt[2]+1),V=[];for(let C=0,rt=0;C<4e3&&rt<(t?210:270);C++){let ct=dt(-ie-4,ie+4),gt=dt(-ie-4,ie+4);if(!Y(ct,gt,5.2)||V.some(Xt=>Math.hypot(Xt.x-ct,Xt.z-gt)<5))continue;let j=dt(.8,1.5);V.push({x:ct,z:gt,y:we(ct,gt)-.25,a:dt(0,6.3),s:j,h:dt(.9,1.25)}),Vm(ct,gt,.72*j),rt++}for(let C=0;C<(t?230:380);C++){let rt=dt(0,6.3),ct=dt(ie+8,235),gt=Math.cos(rt)*ct*1.1,j=Math.sin(rt)*ct*1.1;Math.max(Math.abs(gt),Math.abs(j))<ie+4||Math.abs(gt-Xn(j))<6||V.push({x:gt,z:j,y:we(gt,j)-.4,a:dt(0,6.3),s:dt(1.2,2.1),h:dt(.9,1.2)})}c(B,new Hn({map:e}),V),V.forEach((C,rt)=>C.i=rt);let nt=c(G,S(L,.006),V,1),$=(C,rt,ct)=>{let gt=[];for(let j=0;j<C*3&&gt.length<C;j++){let Xt=dt(-ie-10,ie+10),Ut=dt(-ie-10,ie+10);Y(Xt,Ut,rt)&&gt.push({x:Xt,z:Ut,y:we(Xt,Ut)-.06,a:dt(0,6.3),...ct()})}return gt},st=(C,rt,ct,gt,j)=>ao([...Array(C)].map((Xt,Ut)=>{let Ot=lo(rt,ct,{root:1,seg:4,bend:gt});return Ot.rotateX(j+dt(-.12,.12)),Ot.rotateY(Ut/C*6.283+dt(-.2,.2)),Md(Ot,new D(0,-.6,0))}));c(st(8,.62,1.7,.75,.35),S(cM(),.03),$(t?520:850,3.6,()=>({s:dt(.6,1.35)})),1),c(st(6,.72,2.3,.6,.22),S(hM(),.025),$(t?150:240,4.2,()=>({s:dt(.7,1.4)})),1),c(z,S(L,.03),$(t?170:280,4.5,()=>({s:dt(.7,1.5)})),1);let _t=ao([0,1,2].map(C=>{let rt=lo(1.1,.72,{root:1});return rt.rotateY(C*1.05),Md(rt,new D(0,-1,0))}));c(_t,S(uM(),.06),$(t?1300:2500,3,()=>({s:dt(.6,1.25)})),1);let Dt=[];V.slice(0,200).forEach(C=>{Yi()<.55&&Dt.push({x:C.x+dt(-2.6,2.6),z:C.z+dt(-2.6,2.6),y:C.y+dt(5,7.5),a:dt(0,6.3),s:dt(.8,1.2)})}),c(ao([lo(.7,5.5),lo(.7,5.5).rotateY(1.57)]),S(dM(),.012),Dt,1);let re=new nr(1,2);{let C=re.attributes.position,rt=new D;for(let ct=0;ct<C.count;ct++){rt.fromBufferAttribute(C,ct);let gt=.75+.45*cr(rt.x*1.7+5,rt.y*1.7+rt.z*2);C.setXYZ(ct,rt.x*gt,rt.y*gt*.7,rt.z*gt)}re.computeVertexNormals()}let Q=[];for(let C=0;C<150;C++){let rt=dt(-ie,ie),ct=Xn(rt)+(Yi()<.5?-1:1)*dt(2.6,6.5);if(bd.some(j=>Math.abs(rt-j)<4.5))continue;let gt=dt(.25,1);Q.push({x:ct,z:rt,y:we(ct,rt)+.05,a:dt(0,6.3),s:gt}),gt>.65&&Vm(ct,rt,gt*.85)}c(re,new Hn({color:"#5a625c"}),Q),m((ie+12)*2,t?130:160,0),m(560,t?70:100,1);let wt=[];for(let C=0;C<(t?16:26);C++){let rt=dt(-ie+8,ie-8),ct=dt(-ie+8,ie-8);wt.push({x:rt,z:ct,y:we(rt,ct)-.5,a:dt(-.2,.2),s:dt(.8,1.4),tx:-.42})}let Bt=lo(3.2,17,{root:1});c(Bt,new nn({map:Ve(64,256,C=>{let rt=C.createLinearGradient(0,0,64,0);rt.addColorStop(0,"rgba(170,205,240,0)"),rt.addColorStop(.35,"rgba(170,205,240,.5)"),rt.addColorStop(.55,"rgba(190,215,240,.32)"),rt.addColorStop(1,"rgba(170,205,240,0)"),C.fillStyle=rt,C.fillRect(0,0,64,256),C.globalCompositeOperation="destination-in";let ct=C.createLinearGradient(0,0,0,256);ct.addColorStop(0,"rgba(0,0,0,0)"),ct.addColorStop(.4,"#000"),ct.addColorStop(1,"rgba(0,0,0,.12)"),C.fillStyle=ct,C.fillRect(0,0,64,256)}),transparent:!0,opacity:.34,blending:On,depthWrite:!1,side:Ge,fog:!1}),wt);let Jt=[],At=[];for(let C=0;C<(t?170:300);C++){let rt=dt(-ie,ie),ct=dt(-ie,ie);Jt.push(rt,we(rt,ct)+dt(.4,3),ct),At.push(Yi()*100)}let Yt=new Le;Yt.setAttribute("position",new $t(Jt,3)),Yt.setAttribute("s",new $t(At,1));let ze=new $r(Yt,new Rn({transparent:!0,depthWrite:!1,blending:On,uniforms:{uT:Ce,uP:{value:600}},vertexShader:"attribute float s;uniform float uT,uP;varying float a;void main(){vec3 p=position+vec3(sin(uT*.5+s)*1.4,sin(uT*.8+s*2.)*.5,cos(uT*.4+s*1.7)*1.4);vec4 m=modelViewMatrix*vec4(p,1.);a=pow(.5+.5*sin(uT*1.6+s*3.),3.)*smoothstep(60.,10.,-m.z);gl_PointSize=uP*.16/max(-m.z,1.);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.85,1.,.4)*(exp(-d*d*9.)+.25*exp(-d*d*2.5)),a*smoothstep(1.,.6,d));}"}));ze.frustumCulled=!1,n.add(ze);let Zt=t?90:140,fe=Ve(256,256,C=>{for(let rt=0;rt<4;rt++){let ct=rt%2*128,gt=(rt>>1)*128;C.save(),C.beginPath(),C.rect(ct,gt,128,128),C.clip();for(let j=0;j<64;j++){let Xt=Yi(),Ut=ct+64+dt(-34,34)*(1-Xt*.82),Ot=gt+116-Xt*96,R=(1-Xt*.72)*dt(9,21),M=C.createRadialGradient(Ut,Ot,0,Ut,Ot,R),k=Xt<.35?34:Xt<.7?22:9;M.addColorStop(0,`hsla(${k},100%,${66-Xt*22}%,.5)`),M.addColorStop(1,`hsla(${k-8},100%,40%,0)`),C.fillStyle=M,C.fillRect(Ut-R,Ot-R,R*2,R*2)}C.restore()}}),ue=new ma;ue.setAttribute("position",new $t([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),ue.setAttribute("uv",new $t([0,0,1,0,1,1,0,1],2)),ue.setIndex([0,1,2,0,2,3]);let it=new hs(new Float32Array(Zt*3*4),4),mt=new hs(new Float32Array(Zt*3*2),2);ue.setAttribute("o",it),ue.setAttribute("w",mt),ue.instanceCount=0;let ft=new H(ue,new Rn({transparent:!0,depthWrite:!1,blending:On,uniforms:{uT:Ce,m:{value:fe}},vertexShader:"attribute vec4 o;attribute vec2 w;uniform float uT;varying vec2 u;varying float a;varying vec2 c;void main(){float k=clamp((uT-o.w)/3.,0.,1.);vec3 t=cameraPosition-o.xyz;vec2 d=normalize(t.xz);vec3 r=vec3(d.y,0.,-d.x);float s=(.86+.14*sin(uT*9.+w.y*7.))*k;vec3 p=o.xyz+r*position.x*w.x*k+vec3(0.,position.y*w.x*1.7*s,0.);p+=r*sin(uT*5.+w.y*9.+position.y*2.)*position.y*w.x*.12;u=uv;float f=floor(mod(uT*10.+w.y*13.,4.));c=vec2(mod(f,2.),floor(f/2.));a=k*smoothstep(1.2,5.,length(t));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform sampler2D m;varying vec2 u,c;varying float a;void main(){vec4 q=texture2D(m,(u+c)*.5);gl_FragColor=vec4(q.rgb*vec3(1.8,1.35,1.1),q.a*a);
#include <colorspace_fragment>
}`}));ft.frustumCulled=!1,n.add(ft);let Ft=new Le,yt=[],le=[];for(let C=0;C<(t?130:240);C++)yt.push(dt(-26,26),dt(0,20),dt(-26,26)),le.push(Yi()*100);Ft.setAttribute("position",new $t(yt,3)),Ft.setAttribute("s",new $t(le,1));let kt=new $r(Ft,new Rn({transparent:!0,depthWrite:!1,blending:On,uniforms:{uT:Ce,uP:{value:600},uK:{value:0}},vertexShader:"attribute float s;uniform float uT,uP,uK;varying float a;void main(){vec3 q=position;q.y=mod(q.y+uT*(1.2+mod(s,2.)),20.);q.x+=sin(uT*.8+s)*1.6;q.xz=mod(q.xz-cameraPosition.xz+26.,52.)-26.+cameraPosition.xz;q.y+=cameraPosition.y-7.;vec4 m=viewMatrix*vec4(q,1.);a=uK*(.5+.5*sin(uT*6.+s*5.));gl_PointSize=uP*.055/max(-m.z,1.);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,.5,.13,a*smoothstep(1.,.2,d));}"}));kt.frustumCulled=!1,kt.visible=!1,n.add(kt);let de=V.filter(C=>Math.max(Math.abs(C.x),Math.abs(C.z))<ie+5),be=new Float32Array(nt.instanceColor.array),te={n:0,list:[],lit:new Set,mesh:ft,ember:kt,cap:Zt,light(C){if(te.n>=Zt||te.lit.has(C))return 0;let rt=de[C],ct=rt.s;return te.lit.add(C),te.list.push(C),[[0,.6,0,3.4],[dt(-1,1),4.6*ct,dt(-1,1),4.6],[dt(-1.5,1.5),9.3*ct*rt.h,dt(-1.5,1.5),7.4]].forEach(([gt,j,Xt,Ut],Ot)=>{let R=te.n*3+Ot;it.setXYZW(R,rt.x+gt,rt.y+j-.4,rt.z+Xt,Ce.value+Ot*.9),mt.setXY(R,Ut*ct,Yi()*10)}),it.needsUpdate=mt.needsUpdate=!0,te.n++,ue.instanceCount=te.n*3,nt.setColorAt(rt.i,l.setRGB(1.1,.34,.1)),nt.instanceColor.needsUpdate=!0,1},near(C,rt,ct){let gt=0;return de.forEach((j,Xt)=>{Math.hypot(j.x-C,j.z-rt)<ct&&(gt+=te.light(Xt))}),gt},spread(){if(!te.n||te.n>=Zt)return;let C=de[te.list[Math.random()*te.list.length|0]],rt=-1,ct=20;de.forEach((gt,j)=>{if(!te.lit.has(j)){let Xt=Math.hypot(gt.x-C.x,gt.z-C.z)*(.7+Math.random()*.6);Xt<ct&&(ct=Xt,rt=j)}}),rt>=0&&te.light(rt)},at:C=>de[C],reset(){te.n=0,te.list=[],te.lit.clear(),ue.instanceCount=0,nt.instanceColor.array.set(be),nt.instanceColor.needsUpdate=!0,kt.visible=!1}};return{water:b,sky:_,fly:ze,fire:te}}var ho=14,Tt=(n,t={})=>new Je({color:n,roughness:.7,...t}),me=(n,t,e,i=0,s=0,r=0,o=18)=>new Vn(1,o,Math.round(o*.75)).scale(n,t,e).translate(i,s,r);function Td(n,t,e=14){let i=new Hn({color:n});return i.onBeforeCompile=s=>{s.uniforms.uL={value:t},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uL;varying vec3 vO;varying float vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=float(gl_InstanceID)/${e}.;vO=position;transformed+=normal*vS*uL;transformed.y-=vS*vS*uL*.55;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;varying float vS;float hh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}`).replace("#include <color_fragment>",`#include <color_fragment>
float fr=hh(floor(vO*115.));if(vS>0.&&fr<vS*1.02)discard;diffuseColor.rgb*=mix(.32,1.25,vS)*(.78+.44*hh(floor(vO*13.)+3.))*(.9+.2*fr);`)},i}var xM=new Re,hr=(n,t)=>{let e=new js(n,t,ho);for(let i=0;i<ho;i++)e.setMatrixAt(i,xM);return e};function Pa(n="#6b4226",t={}){let e=new Qt,i=new Qt;e.add(i),i.position.y=.78,ho=t.shells||6;let s=Td(n,.075,ho),r=Td(t.muz||"#c49a68",.04,ho),o=Tt("#17100c",{roughness:.45}),a=new Qt;if(i.add(a),t.suit){let m=Tt("#0b0b0d",{roughness:.55});a.add(new H(me(.51,.67,.46,0,.5,0,20),m));let g=new H(me(.2,.42,.2,0,.72,.29,14),Tt("#f1ede4"));if(a.add(g),!t.man){let y=new H(new xe(.1,.56,.03).translate(0,.66,.55),m);y.rotation.x=-.06,a.add(y)}}else a.add(hr(me(.5,.66,.45,0,.5,0,22),s)),a.add(hr(me(.33,.44,.2,0,.42,.29),r));let l=new Qt;l.position.set(0,1.2,.06),a.add(l),l.add(hr(me(.4,.36,.37,0,.16,0,22),s)),l.add(hr(me(.18,.135,.2,0,.05,.32),r));for(let m of[1,-1]){l.add(hr(me(.125,.125,.07,m*.29,.45,-.02,14),s));let g=new H(me(.07,.07,.03,m*.29,.45,.07,10),Tt("#8a5a3c"));l.add(g)}if(t.man){l.clear();let m=Tt("#f3d3bd",{roughness:.75}),g=Tt("#1c1a1c",{roughness:.85}),y=Tt("#efe9dc",{roughness:.95});l.add(new H(me(.37,.39,.35,0,.18,0,24),m));for(let A=0;A<34;A++){let b=A*2.4,_=A/34,S=.62-_*.42,L=Math.sqrt(Math.max(0,1-Math.pow((S-.2)/.44,2)))*.36,I=Math.sin(b)*L,U=Math.cos(b)*L;if(U>.2&&S<.4)continue;let B=new H(me(.13,.1,.13,0,0,0,8),g);B.position.set(I,S,U*.98-.03),B.rotation.set(b,b*2,A),l.add(B)}for(let[A,b,_]of[[-.2,.43,.5],[-.06,.46,.2],[.09,.45,-.25],[.22,.41,-.6]]){let S=new H(me(.095,.12,.05,0,0,0,10),g);S.position.set(A,b,.31),S.rotation.z=_,l.add(S)}for(let A of[1,-1]){l.add(new H(me(.05,.07,.04,A*.365,.16,0,10),m)),l.add(new H(me(.04,.055,.02,A*.135,.17,.342),Tt("#2a1a14",{roughness:.1}))),l.add(new H(me(.013,.013,.01,A*.135+.014,.19,.36),new nn({color:"#fff"}))),l.add(new H(new ei(.105,.011,8,24).translate(A*.135,.165,.365),Tt("#111")));let b=new H(new xe(.13,.022,.02),g);b.position.set(A*.135,.305,.345),b.rotation.z=A*.28,l.add(b)}l.add(new H(new xe(.06,.012,.012).translate(0,.17,.37),Tt("#111")));let w=new H(me(.075,.045,.02,0,-.02,.345),Tt("#7c1f1c"));l.add(w);let v=new H(Xe(.21,.25,.2,18),y);v.position.set(0,1.16,.03),a.add(v)}let c=new H(me(.075,.055,.05,0,.12,.52),Tt("#0c0808",{roughness:.2}));t.man||l.add(c);let h=new H(new ei(.06,.009,6,14,Math.PI).rotateZ(Math.PI).translate(0,.045,.535),o);t.man||l.add(h);let p=new H(me(.06,.05,.03,0,-.01,.515),Tt("#5b1717"));p.scale.setScalar(.01),l.add(p);for(let m of[1,-1]){if(t.man)break;let g=new H(me(.062,.068,.035,m*.15,.23,.35),Tt("#f4efe4",{roughness:.2}));l.add(g);let y=new H(me(.034,.038,.02,m*.14,.225,.383),Tt("#0b0705",{roughness:.1}));l.add(y),l.add(new H(me(.011,.011,.008,m*.14+.012,.243,.402),new nn({color:"#fff"})))}if(!t.noGlass){let m=Tt("#050505",{roughness:.25});for(let g of[1,-1]){let y=new H(new ei(.115,.02,8,4,6.284).rotateZ(Math.PI/4).scale(1.12,.98,1).translate(g*.15,.225,.425),m);l.add(y);let w=new H(new xe(.018,.03,.42).translate(g*.3,.245,.22),m);w.rotation.y=g*.1,l.add(w)}l.add(new H(new xe(.09,.022,.022).translate(0,.24,.435),m))}if(t.shades){let m=Tt("#040404",{roughness:.12});for(let g of[1,-1])l.add(new H(new ds(.07,.09,4,12).rotateZ(1.571).scale(1,1,.3).translate(g*.14,.225,.43),m));l.add(new H(new xe(.1,.03,.03).translate(0,.27,.425),m));for(let g of[1,-1])l.add(new H(new xe(.018,.03,.42).translate(g*.27,.26,.22),m))}if(t.hat){let m=new H(new fs(.2,.42,18).translate(0,.78,0),Tt(t.hat));m.rotation.z=.12,l.add(m)}let d=(m,g,y,w,v)=>{let A=new Qt;return A.position.set(m,g,y),A.add(t.suit?new H(w,t.sm||(t.sm=Tt("#0d0d10",{roughness:.6}))):hr(w,s)),A.add(t.man?new H(v,g>.5?Tt("#f3d3bd"):Tt("#15130f")):hr(v,t.paw||(t.paw=Td(new Ht(n).multiplyScalar(.55),.04,ho)))),A},f=m=>{let g=d(m*.44,.86,.04,me(.165,.4,.175,0,-.3,0),me(.145,.15,.15,0,-.66,.02,14)),y=new Qt;return y.position.set(0,-.7,.12),g.add(y),g.hand=y,a.add(g),g},u=m=>{let g=d(m*.25,.06,0,me(.22,.4,.235,0,-.3,0),me(.2,.13,.29,0,-.68,.1,14));return i.add(g),g},x={B:e,hip:i,torso:a,head:l,aL:f(1),aR:f(-1),lL:u(1),lR:u(-1),jaw:p,mats:[s,r,t.paw]};return x.rest=()=>{e.rotation.x=e.rotation.z=0,i.position.y=.78,i.rotation.set(0,0,0),a.rotation.set(0,0,0),l.rotation.set(0,0,0),x.aL.rotation.set(0,0,.18),x.aR.rotation.set(0,0,-.18),x.lL.rotation.set(0,0,0),x.lR.rotation.set(0,0,0),p.scale.setScalar(.01)},x.sit=(m=.42)=>{x.rest(),i.position.y=m,x.lL.rotation.set(-1.4,.28,0),x.lR.rotation.set(-1.4,-.28,0)},x.run=m=>{x.rest();let g=Math.sin(m*15);a.rotation.x=.3,i.position.y=.8+Math.abs(Math.cos(m*15))*.14,x.lL.rotation.x=g*1.05,x.lR.rotation.x=-g*1.05,x.aL.rotation.set(-2.6+Math.sin(m*22)*.5,0,.45),x.aR.rotation.set(-2.6-Math.sin(m*22)*.5,0,-.45),a.rotation.y=g*.16,l.rotation.x=-.2},x.rest(),x}var Ci=(n,t,e)=>new Je({map:Ve(n,t,e),roughness:.5});function Ji(){let n=new Qt,t=Tt("#2a0a05",{roughness:.12});return n.add(new H(new aa([[0,0],[.05,0],[.055,.03],[.05,.09],[.056,.16],[.045,.22],[.02,.28],[.02,.33],[0,.33]].map(e=>new ht(...e)),14),t)),n.add(new H(new Qe(.0545,.052,.075,14,1,!0).translate(0,.125,0),Ci(128,48,e=>{e.fillStyle="#c51212",e.fillRect(0,0,128,48),e.fillStyle="#fff",e.font="italic 900 26px serif",e.textAlign="center",e.fillText("COLA",32,33),e.fillText("COLA",96,33)}))),n.add(new H(new Qe(.022,.022,.02,10).translate(0,.335,0),Tt("#c9b27a"))),n}var $i=n=>Tt(n||"#5a3c22",{roughness:.9}),Xe=(n,t,e,i=10)=>new Qe(n,t,e,i),on=(n,t,e=.5)=>{let i=new ui(new jn({map:wd(),color:n,blending:On,depthWrite:!1,transparent:!0,opacity:e,fog:!1}));return i.scale.setScalar(t),i},Wm,wd=()=>Wm||(Wm=Ve(128,128,n=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)}));var _M=()=>{let n=new Qt,t=new Kr;t.moveTo(0,0),t.lineTo(.13,.34),t.quadraticCurveTo(0,.4,-.13,.34);let e=new H(new oa(t,{depth:.02,bevelEnabled:!1}),Tt("#e8b13c"));n.add(e),n.add(new H(new ei(.17,.025,6,12,.85).rotateZ(1.145).translate(0,.2,.01),Tt("#a8642a")));for(let i of[[0,.16],[.045,.27],[-.05,.28]])n.add(new H(Xe(.028,.028,.012).rotateX(1.571).translate(i[0],i[1],.026),Tt("#b3261b")));return n};function Xm(){let n=new Qt,t=new H(me(.27,.25,.36,0,0,0,20),Ci(16,128,a=>{for(let l=0;l<8;l++)a.fillStyle=l%2?"#17120a":"#ffcb1f",a.fillRect(0,l*16,16,16)}));t.rotation.x=1.571,t.scale.set(1,1.3,.78),n.add(t);let e=new H(me(.23,.22,.21,0,.04,.42,18),Tt("#ffcb1f"));n.add(e);for(let a of[1,-1]){n.add(new H(me(.07,.085,.04,a*.095,.08,.59),Tt("#17120a",{roughness:.1}))),n.add(new H(me(.02,.022,.01,a*.095+.02,.11,.627),new nn({color:"#fff"}))),n.add(new H(me(.035,.02,.02,a*.17,0,.575),Tt("#ff8a7a")));let l=new H(new Qe(.012,.012,.24,6).translate(0,.12,0),Tt("#17120a"));l.position.set(a*.08,.22,.42),l.rotation.set(.3,0,-a*.35),n.add(l);let c=new H(me(.035,.035,.035),Tt("#17120a"));c.position.set(a*.165,.445,.49),n.add(c)}n.add(new H(new ei(.05,.011,6,12,Math.PI).rotateZ(Math.PI).translate(0,-.01,.625),Tt("#17120a")));let i=new H(new fs(.05,.16,10).rotateX(-1.571).translate(0,0,-.5),Tt("#17120a"));n.add(i);let s=new nn({color:"#dff2ff",transparent:!0,opacity:.5,side:Ge,depthWrite:!1}),r=[1,-1].map(a=>{let l=new Qt;l.position.set(a*.12,.22,-.02);let c=new H(new Ps(.27,18).scale(1,.55,1).rotateX(-1.571).translate(a*.27,0,-.05),s);return l.add(c),l.s=a,n.add(l),l}),o=new ui(new jn({map:Ve(256,112,a=>{a.fillStyle="#14100a",a.beginPath(),a.roundRect(6,6,244,100,26),a.fill(),a.strokeStyle="#ffd21f",a.lineWidth=7,a.stroke(),a.fillStyle="#ffd21f",a.font='900 64px "Noto Sans TC","PingFang TC",sans-serif',a.textAlign="center",a.fillText("\u55E1\u55E1",128,79)}),depthWrite:!1,depthTest:!1,transparent:!0,fog:!1}));return o.scale.set(.95,.415,1),o.position.y=.86,o.renderOrder=4,n.add(o),n.flap=a=>r.forEach(l=>l.rotation.z=l.s*(.35+Math.sin(a*70)*.7)),n.scale.setScalar(1.15),n}var Ad=(n,t=256)=>{let e=new ui(new jn({map:Ve(t,112,i=>{i.fillStyle="#14100a",i.beginPath(),i.roundRect(6,6,t-12,100,26),i.fill(),i.strokeStyle="#ffd21f",i.lineWidth=7,i.stroke(),i.fillStyle="#ffd21f",i.font='900 64px "Noto Sans TC","PingFang TC",sans-serif',i.textAlign="center",i.fillText(n,t/2,79)}),depthWrite:!1,depthTest:!1,transparent:!0,fog:!1}));return e.scale.set(.95*t/256,.415,1),e.renderOrder=4,e};function qm(){let n=new Qt,t=new H(Xe(.035,.035,1.15).translate(0,.45,0),Tt("#14100a"));n.add(t);let e=new H(Xe(.25,.25,.62,22).rotateZ(1.571).translate(0,1.08,0),Tt("#ffd21f",{roughness:.3}));n.add(e);for(let i of[1,-1]){let s=new H(Xe(.265,.265,.1,22).rotateZ(1.571).translate(i*.3,1.08,0),Tt("#d3201a",{roughness:.3}));n.add(s)}return n.rotation.x=1.35,n}function Ym(){let n=new Qt,t=new Qt,e=new Qt;n.add(t,e);let i=Ci(512,256,u=>{for(let x=0;x<64;x++)u.fillStyle=x%2?"#a3201b":"#8a1814",u.fillRect(x*8,0,8,256);u.fillStyle="#ffd98a";for(let x=0;x<6;x++)u.fillRect(30+x*80,60,52,64),u.fillStyle="#5a3a14",u.fillRect(54+x*80,60,4,64),u.fillRect(30+x*80,90,52,4),u.fillStyle="#ffd98a";for(let x=0;x<60;x++)u.fillStyle=`rgba(20,8,6,${Math.random()*.25})`,u.fillRect(Math.random()*512,Math.random()*256,Math.random()*30,60)});i.emissive.set("#ffffff"),i.emissiveMap=i.map,i.emissiveIntensity=.32;let s=(u,x,m,g,y,w,v,A)=>{let b=new H(new xe(y,w,v),A);return b.position.set(x,m,g),u.add(b),b},r=Tt("#6b6660",{roughness:.95}),o=Tt("#3a3d40",{roughness:.7});s(t,0,2.4,0,10,4.8,7.4,i);for(let u=0;u<3;u++){let x=new H(new Qe(1.9,1.9,7.5,3).rotateX(1.571).rotateZ(Math.PI),o);x.position.set(-3.3+u*3.3,5.45,0),x.scale.y=.75,t.add(x)}s(t,0,.1,0,11,.25,8.4,r),s(t,0,1.5,3.75,2.6,3,.12,Tt("#1b1d20"));let a=new H(Xe(.55,.75,9,16),Tt("#8a4a38",{roughness:.95}));a.position.set(-6.2,4.5,-1.6),t.add(a);let l=new H(new mn(6.4,1.6),new nn({map:Ve(512,128,u=>{u.fillStyle="#14100a",u.fillRect(0,0,512,128),u.strokeStyle="#ffd21f",u.lineWidth=8,u.strokeRect(6,6,500,116),u.fillStyle="#ffd21f",u.font='900 84px "Noto Serif TC","Songti TC",serif',u.textAlign="center",u.fillText("\u53EF\u6A02\u5DE5\u5EE0",256,94)})}));l.position.set(0,4.1,3.76),t.add(l);let c=l.clone();c.rotation.y=Math.PI,c.position.z=-3.76,t.add(c);let h=Ji();h.scale.setScalar(13),h.position.set(3.4,5.9,0),n.add(h);for(let[u,x]of[[6.4,1],[6.4,-1.8]]){let m=new H(Xe(1.05,1.05,3.4,20),Tt("#b9bec2",{metalness:.6,roughness:.35}));m.position.set(u,1.7,x),t.add(m)}for(let u=0;u<5;u++)s(t,-3+u*.9,.35,5.2+u%2*.7,.75,.6,.6,Tt(u%2?"#b9141a":"#8a5f38"));let p=on("#ffb45a",11,.35);p.position.set(0,2.6,4.6),t.add(p);let d=Tt("#1d1917",{roughness:1});for(let[u,x,m,g,y,w]of[[-4.8,0,.35,7,2.2,.1],[4.8,-1,.35,5,1.5,-.14],[0,-3.5,9,.35,2.8,0],[-2.8,3.5,3.6,.35,1.2,0]]){let v=s(e,u,y/2,x,m,y,g,d);v.rotation.z=w}for(let u=0;u<14;u++)s(e,Math.sin(u*2.4)*4,.3,Math.cos(u*2.4)*3,1.2,.3,.5,d).rotation.set(u,u*2,u*.6);let f=[...Array(10)].map((u,x)=>{let m=on(x%2?"#ff6a14":"#ffb03a",3,.8);return e.add(m),m});return n.set=u=>{t.visible=u===0,e.visible=u===1,h.visible=u===0,h.position.set(3.4,5.9,0),h.rotation.set(0,0,0)},n.bt=h,n.amb=u=>{e.visible&&f.forEach((x,m)=>{let g=(u*.6+m/10)%1;x.position.set(Math.sin(m*2.4)*3.4,.5+g*3.6,Math.cos(m*2.4)*2.4),x.scale.setScalar(3.6*(1-g*.6)),x.material.opacity=(1-g)*.75})},n.set(0),n}function Zm(){let n=new Qt,t=Tt("#a87c04",{roughness:.45,metalness:.3}),e=Tt("#14100a",{roughness:.5}),i=new Je({color:"#9fd0ea",transparent:!0,opacity:.4,roughness:.05}),s=new H(me(1.15,1.05,1.75,0,1.6,0,24),t);n.add(s);let r=new H(me(1.17,.24,1.77,0,1.45,0,24),e);n.add(r);let o=new H(me(.95,.75,1,0,1.85,1,20),i);n.add(o);let a=new H(Xe(.12,.32,3.8).rotateX(1.571),t);a.position.set(0,1.8,-3.2),n.add(a);let l=new H(new xe(.1,1.2,.7),e);l.position.set(0,2.2,-4.9),n.add(l);for(let d of[1,-1]){let f=new H(Xe(.06,.06,3.2).rotateX(1.571),e);f.position.set(d*.9,.18,.1),n.add(f);for(let u of[-.7,.8]){let x=new H(Xe(.04,.04,.75),e);x.position.set(d*.8,.5,u),x.rotation.z=d*.25,n.add(x)}}let c=new H(Xe(.07,.07,.6),e);c.position.y=2.8,n.add(c);let h=new Qt;h.position.y=3.1;for(let d of[0,1.571]){let f=new H(new xe(7,.05,.28),e);f.rotation.y=d,h.add(f)}n.add(h),n.rot=h;let p=on("#ff3020",1.3,.9);return p.position.set(0,2.4,-5.2),n.add(p),n.lamp=p,n.hull=[s,r,o,a,l,c],n}var $m=()=>{let n=Ci(512,48,t=>{t.fillStyle="#ffd21f",t.fillRect(0,0,512,48),t.fillStyle="#14100a";for(let e=0;e<9;e++)t.beginPath(),t.moveTo(e*64,48),t.lineTo(e*64+20,48),t.lineTo(e*64+40,0),t.lineTo(e*64+20,0),t.fill()});return n.side=Ge,n.map.wrapS=cs,n};function Jm(n){let e=[],i=[],s=[];for(let a=0;a<=240;a++){let l=a/240,c=l*6.283*6.5,h=.62+l*1.12+Math.sin(c*.5)*.06,p=.6+Math.sin(l*3.1)*.09;for(let d of[0,.17])e.push(Math.sin(c)*p,h+d,Math.cos(c)*(p-.04)),i.push(l*14,d?1:0);if(a<240){let d=a*2;s.push(d,d+1,d+2,d+1,d+3,d+2)}}let r=new Le;r.setAttribute("position",new $t(e,3)),r.setAttribute("uv",new $t(i,2)),r.setIndex(s),r.computeVertexNormals();let o=new H(r,n);return o.draw=a=>r.setDrawRange(0,Math.floor(240*Math.min(1,a))*6),o.draw(0),o}function Km(n){let t={},e=(r,o)=>{let a=new Qt;n.add(a);let l=t[r]=o(a);l.g=a;let c=new D,h=new D(0,1,0);l.put=(p,d,f=0)=>{l.x=p,l.z=d,l.a=f,a.position.set(p,r==="fish"?cn-.42:we(p,d),d),a.rotation.y=f,l.on=1;let u=x=>c.set(...x).applyAxisAngle(h,f).add(a.position).clone();l.bear=u(l.at),l.lamp=u(l.light[2]),l.face=l.r+f}};e("fish",r=>{let o=new Qt;return o.add(new H(me(.09,.13,.28),Tt("#a9c0c8",{roughness:.2,metalness:.5}))),o.add(new H(new fs(.13,.2,4).rotateX(1.571).scale(.3,1,1).translate(0,0,-.34),Tt("#7f98a2"))),r.add(o),{r:Math.PI*.9,at:[0,0,0],light:["#9fd0ff",7,[1,3,1.5]],pose(a,l){a.rest(),a.torso.rotation.x=.52+Math.sin(l*1.7)*.06,a.head.rotation.x=.1;let c=l*.55%1,h=c<.25?Math.sin(c*4*Math.PI):0;a.aR.rotation.set(-.9-h*1.7,0,-.1),a.aL.rotation.set(-1+Math.sin(l*2)*.12,0,.2);let p=(c-.1)/.55;o.visible=p>0&&p<1,o.position.set(-.3+p*1.4,.3+Math.sin(p*Math.PI)*2.1,.9),o.rotation.set(p*6,p*3,0)}}}),e("board",r=>{let o=new H(Xe(.95,.95,.09,28).translate(0,.78,0),$i("#6b4526"));r.add(o,new H(Xe(.16,.3,.78).translate(0,.39,0),$i("#442b17")));let a=Ci(64,96,d=>{d.fillStyle="#8f1512",d.fillRect(0,0,64,96),d.strokeStyle="#ecd6a0",d.lineWidth=5,d.strokeRect(7,7,50,82),d.fillStyle="#ecd6a0",d.font="900 34px serif",d.textAlign="center",d.fillText("\u672C",32,60)});for(let d=0;d<13;d++){let f=new H(new xe(.15,.008,.22),d%3?a:Tt("#efe3c4")),u=d*2.4,x=.25+d%4*.15;f.position.set(Math.cos(u)*x,.832+d*.001,Math.sin(u)*x),f.rotation.y=u*1.7,r.add(f)}let l=new H(Xe(.05,.055,.2).translate(0,.93,0),Tt("#f0e6cc")),c=on("#ffb45c",.9,.9);c.position.y=1.12,r.add(l,c);let h=[["#8d8a86",{hat:"#c9312b",muz:"#c9c4bb",noGlass:1},1.57],["#2c2724",{muz:"#8a6a4a",noGlass:1,hat:"#e2b53c"},3.14],["#c08a4a",{muz:"#ead2a6",noGlass:1},-1.57]].map(([d,f,u])=>{let x=Pa(d,f);x.sit(.62),x.B.position.set(Math.sin(u)*1.62,0,Math.cos(u)*1.62),x.B.rotation.y=u+Math.PI,r.add(x.B),x.aL.rotation.x=x.aR.rotation.x=-1.15;let m=new H(Xe(.42,.45,.36),$i());return m.position.set(Math.sin(u)*1.68,.18,Math.cos(u)*1.68),r.add(m),x}),p=new H(Xe(.42,.45,.36),$i());return p.position.set(0,.18,1.68),r.add(p),{b:1.1,r:Math.PI,at:[0,0,1.62],friends:h,light:["#ffb066",22,[0,2.1,0]],amb(d){c.scale.setScalar(.8+Math.sin(d*13)*.06+Math.sin(d*7)*.05),h.forEach((f,u)=>{f.head.rotation.set(Math.sin(d*1.3+u*2)*.1,Math.sin(d*.7+u)*.3,0),f.aR.rotation.x=-1.2-Math.max(0,Math.sin(d*1.9+u*2))*.45,f.torso.rotation.z=Math.sin(d*1.1+u)*.04})},pose(d,f){d.sit(.62),d.aL.rotation.set(-1.25,0,.1);let u=Math.sin(f*2.3);d.aR.rotation.set(-1.5-Math.max(0,u)*1.1,0,-.25),d.head.rotation.set(Math.sin(f*4)*.07,Math.sin(f*.9)*.35,0),d.jaw.scale.setScalar(u>0?.6+.4*Math.sin(f*14):.01)}}}),e("cola",r=>{for(let d of[1,-1]){let f=new H(Xe(.13,.2,3.2),$i("#3d2a1a"));f.position.set(d*2.1,1.5,0),f.rotation.z=-d*.12,r.add(f)}let o=new Qt,a=new mn(3.6,1.25,20,6).rotateX(-1.571),l=a.attributes.position;for(let d=0;d<l.count;d++){let f=l.getX(d)/1.8,u=l.getZ(d)/.62;l.setY(d,f*f*1.15+u*u*.22),l.setZ(d,l.getZ(d)*(1-.62*f*f))}a.computeVertexNormals(),o.add(new H(a,Ci(256,64,d=>{for(let f=0;f<16;f++)d.fillStyle=f%2?"#a81f1a":"#ead9ae",d.fillRect(f*16,0,16,64)}))),o.children[0].material.side=Ge,o.position.y=.72,r.add(o);for(let d=0;d<11;d++){let f=Ji(),u=d*1.9,x=.5+d%4*.22;f.position.set(Math.cos(u)*x+.5,d%3?.03:.06,Math.sin(u)*x+1),d%3?f.rotation.set(0,0,0):f.rotation.set(1.571,0,u),r.add(f)}let c=new H(me(.09,.13,.09),new nn({color:"#ffc777"}));c.position.set(-1.75,2.2,.2);let h=on("#ffb35a",1.7,.7);h.position.copy(c.position),r.add(c,h);let p=Ji();return p.position.set(0,-.05,.05),p.rotation.x=.5,{b:0,r:Math.PI/2,at:[0,.62,0],prop:{aR:p},light:["#ffbe74",15,[-1.2,2.3,1]],amb(d){o.rotation.x=Math.sin(d*1.2)*.09},pose(d,f){d.rest(),d.hip.position.y=.35,d.hip.rotation.x=-1.12,d.B.rotation.z=Math.sin(f*1.2)*.07,d.torso.rotation.x=.12,d.lL.rotation.set(-.62,.1,0),d.lR.rotation.set(-.72+Math.sin(f*2.6)*.12,-.1,0),d.head.rotation.x=.5,d.aL.rotation.set(-2.9,0,.7);let u=Math.max(0,Math.sin(f*.9));d.aR.rotation.set(-1-u*1.05,0,-.1+u*.35)}}}),e("phone",r=>{let o=Tt("#23303a"),a=Tt("#8a8f94",{metalness:.7,roughness:.3}),l=new H(new xe(1.1,.05,.8),o);l.position.set(0,.42,0);let c=new H(new xe(1.1,1,.05),o);c.position.set(0,.92,-.5),c.rotation.x=-.28,r.add(l,c);for(let f of[-.56,.56])for(let u of[-.38,.38]){let x=new H(Xe(.02,.02,.9),a);x.position.set(f,.42,u),x.rotation.x=u>0?.35:-.35,r.add(x)}let h=new Qt;h.add(new H(new xe(.17,.32,.02),Tt("#111")));let p=new H(new mn(.15,.29),new nn({map:Ve(96,192,f=>{f.fillStyle="#8fb7d8",f.fillRect(0,0,96,192),[[8,14,58],[8,52,66],[8,90,50],[8,128,60]].forEach(u=>{f.fillStyle="#fff",f.fillRect(...u,26),f.fillStyle="#333",f.font="13px sans-serif",f.fillText("\u5DF2\u8B80",72,u[1]+22)})})}));p.position.z=.012,h.add(p),h.rotation.set(-.5,Math.PI,0),h.position.set(0,.02,.12);let d=[];for(let f=0;f<3;f++){let u=new ui(new jn({map:Ve(160,72,x=>{x.fillStyle="#fff",x.beginPath(),x.roundRect(4,4,152,64,22),x.fill(),x.fillStyle="#1d3a52",x.font='700 38px "Noto Sans TC",sans-serif',x.textAlign="center",x.fillText("\u5DF2\u8B80",80,50)}),transparent:!0,depthWrite:!1}));u.scale.set(.62,.28,1),r.add(u),d.push(u)}return{b:.75,r:0,at:[0,0,0],prop:{aR:h},light:["#8fc4ff",9,[0,1.7,1]],amb(f,u){d.forEach((x,m)=>{let g=(f*.28+m/3)%1;x.visible=u,x.position.set(.75+Math.sin(g*5+m)*.15,1.6+g*1.5,.3),x.material.opacity=Math.sin(g*Math.PI)})},pose(f,u){f.sit(.62),f.torso.rotation.x=-.14,f.head.rotation.set(.32,-.12,0),f.aR.rotation.set(-1.62,0,.28),f.aL.rotation.set(-1.45+Math.max(0,Math.sin(u*6))*.12,0,-.42),f.lR.rotation.x=-1.4+Math.max(0,Math.sin(u*5))*.12}}}),e("pizza",r=>{for(let f=0;f<5;f++){let u=new H(Xe(.06,.08,.9,7),$i("#2e2016"));u.rotation.set(1.25,f*1.257,0,"YXZ"),u.position.set(Math.sin(f*1.257)*.25,.16,Math.cos(f*1.257)*.25),r.add(u)}let o=[];for(let f=0;f<7;f++){let u=on(f%2?"#ff7a1c":"#ffc04a",.8,.85);r.add(u),o.push(u)}let a=new H(Xe(.27,.3,2.3,12).rotateZ(1.571),$i("#4a3320"));a.position.set(0,.26,1.72),r.add(a);let l=new Qt,c=Tt("#c9a06a");l.add(new H(new xe(.72,.06,.72),c));let h=new H(new xe(.72,.72,.03),Ci(128,128,f=>{f.fillStyle="#c9a06a",f.fillRect(0,0,128,128),f.fillStyle="#a51a14",f.font="900 34px serif",f.textAlign="center",f.fillText("PIZZA",64,74)}));h.position.set(0,.36,.4),h.rotation.x=.25,l.add(h);let p=new H(Xe(.29,.29,.03,24,1),Tt("#e8b13c"));p.geometry=new Qe(.29,.29,.03,24,1,!1,.5,5.1),p.position.y=.05,l.add(p);for(let f=0;f<7;f++){let u=new H(Xe(.035,.035,.02),Tt("#b3261b"));u.position.set(Math.cos(f*.7+1.2)*.17,.07,-Math.sin(f*.7+1.2)*.17),l.add(u)}l.position.set(1.05,.1,.9),l.rotation.y=-.7,r.add(l);let d=_M();return d.position.set(0,0,.08),d.rotation.set(-.4,0,Math.PI),{b:.75,r:Math.PI,at:[0,0,1.66],prop:{aR:d},light:["#ff9040",34,[0,1.3,.1]],flick:1,amb(f){o.forEach((u,x)=>{let m=(f*.9+x/7)%1;u.position.set(Math.sin(x*2.4+f)*.13*(1-m),.18+m*.95,Math.cos(x*2.4)*.13),u.scale.setScalar(.85*(1-m*.75)),u.material.opacity=(1-m)*.8})},pose(f,u){f.sit(.72);let x=Math.max(0,Math.sin(u*1.25));f.aR.rotation.set(-1.2-x*1.05,0,.1+x*.42),f.aL.rotation.set(-.9,0,.05),f.head.rotation.set(.12+x*.05,0,0),f.jaw.scale.setScalar(x>.6?1:.4+.35*Math.sin(u*11))}}}),e("fridge",r=>{let o=Tt("#b9141a",{roughness:.35}),a=(u,x,m,g,y,w,v=o)=>{let A=new H(new xe(g,y,w),v);return A.position.set(u,x,m),r.add(A),A};a(0,1.1,-.42,1.2,2.2,.06),a(-.6,1.1,0,.06,2.2,.86),a(.6,1.1,0,.06,2.2,.86),a(0,.08,0,1.2,.16,.86),a(0,2.12,0,1.26,.3,.9,Ci(256,64,u=>{u.fillStyle="#b9141a",u.fillRect(0,0,256,64),u.fillStyle="#fff",u.font="italic 900 46px serif",u.textAlign="center",u.fillText("COLA",128,49)})),a(0,1.1,-.38,1.1,1.8,.02,new nn({color:"#dff1ff"}));for(let u=0;u<4;u++){a(0,.4+u*.42,0,1.14,.02,.7,Tt("#dfe6ea"));for(let x=0;x<5;x++)if((u*5+x)%7!==3){let m=Ji();m.position.set(-.42+x*.21,.41+u*.42,.1),r.add(m)}}let l=new Qt;l.position.set(-.6,1.05,.43);let c=new H(new mn(1.2,1.8).translate(.6,0,0),new Je({color:"#bfe0f0",transparent:!0,opacity:.16,roughness:.1,side:Ge}));l.add(c);for(let u of[-.9,.9]){let x=new H(new xe(1.2,.05,.05).translate(.6,u,0),Tt("#ddd"));l.add(x)}for(let u of[0,1.2]){let x=new H(new xe(.05,1.85,.05).translate(u,0,0),Tt("#ddd"));l.add(x)}let h=Ci(512,48,u=>{u.fillStyle="#f2c316",u.fillRect(0,0,512,48),u.fillStyle="#1a1408";for(let x=0;x<9;x++)u.beginPath(),u.moveTo(x*64,48),u.lineTo(x*64+18,48),u.lineTo(x*64+34,0),u.lineTo(x*64+16,0),u.fill()});h.side=Ge;for(let u of[1,-1]){let x=new H(new mn(1.35,.11),h);x.position.set(.35+u*.02,u*.1,.035),x.rotation.z=u*.9,l.add(x)}let p=new H(new mn(.42,.56),Ci(168,224,u=>{u.fillStyle="#ead8a8",u.fillRect(0,0,168,224),u.fillStyle="#2b1a0c",u.font="900 32px serif",u.textAlign="center",u.fillText("WANTED",84,38),u.fillStyle="#5a3822",u.beginPath(),u.arc(84,108,44,0,7),u.arc(50,70,15,0,7),u.arc(118,70,15,0,7),u.fill(),u.strokeStyle="#000",u.lineWidth=6,u.strokeRect(50,90,30,24),u.strokeRect(88,90,30,24),u.fillStyle="#a5120f",u.font="900 34px serif",u.fillText("\u6797\u6BD4\u723E",84,202)}));p.position.set(.62,.42,.04),l.add(p),l.rotation.y=-1.95,r.add(l);let d=on("#cfeaff",3.2,.3);d.position.set(0,1.2,.5),r.add(d);let f=Ji();return f.position.set(0,-.05,.05),{b:.8,r:Math.PI,at:[.12,0,1.15],prop:{aL:f},light:["#d6eeff",24,[0,1.5,1]],amb(){},pose(u,x){u.rest(),u.torso.rotation.x=.2;let m=Math.max(0,Math.sin(x*1.1));u.aR.rotation.set(-1.45-m*.35,0,.1),u.aL.rotation.set(-.6-Math.max(0,-Math.sin(x*1.1))*1.75,0,-.2),u.head.rotation.set(.1,Math.sin(x*.8)*.3,0),u.hip.rotation.y=Math.sin(x*1.7)*.05}}});let i=(r,o,a,l,c,h,p,d)=>{let f=new H(new xe(c,h,p),d);return f.position.set(o,a,l),r.add(f),f},s=(r,o,a,l={})=>{let c=new ui(new jn({map:Ve(128,128,r),transparent:!0,depthWrite:!1,...l}));return c.scale.set(o,a,1),c};return e("sing",r=>{let o=new H(Xe(1.5,1.6,.2,28),Tt("#3b1f2c"));o.position.y=.1,r.add(o);let a=Tt("#121214"),l=Tt("#3a3a40",{roughness:.4});for(let d of[1,-1]){i(r,d*1.75,.75,.2,.7,1.5,.55,a);for(let[f,u]of[[.42,.25],[1.05,.17]]){let x=new H(Xe(u,u*.6,.06,20).rotateX(1.571),l);x.position.set(d*1.75,f,.5),r.add(x)}}let c=[...Array(9)].map((d,f)=>{let u=on(["#ff4d6a","#ffd21f","#4dd8ff"][f%3],.55,.95);return u.position.set(-2+f*.5,2.75-Math.sin(f/8*3.14)*.45,-.5),r.add(u),u}),h=new Qt;h.add(new H(Xe(.03,.022,.26),a));let p=new H(me(.06,.065,.06),Tt("#b9bcc2",{metalness:.7,roughness:.35}));return p.position.y=.16,h.add(p),h.position.set(0,0,.05),h.rotation.x=-.5,{b:0,r:0,at:[0,.2,0],prop:{aR:h},light:["#ff8fb0",17,[0,2.5,1.4]],amb(d){c.forEach((f,u)=>f.material.opacity=.35+.6*Math.max(0,Math.sin(d*5+u*2.1)))},pose(d,f){d.rest(),d.aR.rotation.set(-2.05,0,.62),d.aL.rotation.set(-.6-Math.max(0,Math.sin(f*1.1))*2,0,.5),d.torso.rotation.z=Math.sin(f*2.2)*.12,d.hip.rotation.y=Math.sin(f*1.1)*.2,d.head.rotation.set(-.18+Math.sin(f*2.2)*.08,0,Math.sin(f*2.2)*.12),d.lL.rotation.x=Math.max(0,Math.sin(f*4.4))*-.25,d.jaw.scale.setScalar(.7+.5*Math.sin(f*7))}}}),e("game",r=>{i(r,0,.3,2.1,1.1,.6,.7,$i()),i(r,0,1.05,2.1,1.25,.95,.75,Tt("#2a2a2e"));let o=new H(new mn(1,.74).rotateY(Math.PI),new nn({map:Ve(160,120,c=>{c.fillStyle="#1b2b6b",c.fillRect(0,0,160,120),c.fillStyle="#3fae4a",c.fillRect(0,96,160,24),c.fillStyle="#c7702c";for(let[h,p]of[[20,60],[34,60],[48,60],[100,44],[114,44]])c.fillRect(h,p,13,13);c.fillStyle="#ffd21f",c.fillRect(62,60,10,13),c.fillStyle="#fff",c.font="700 15px monospace",c.fillText("LV 99",104,20),c.fillStyle="#e23b2e",c.fillRect(74,80,12,16)})}));o.position.set(0,1.05,1.72),r.add(o);let a=new H(me(.8,.42,.75,0,.3,-.15),Tt("#a8261f",{roughness:.95}));r.add(a);for(let c=0;c<3;c++){let h=Ji();h.position.set(.95+c*.16,0,.5+c*.13),r.add(h)}let l=new Qt;return l.add(new H(new ds(.05,.17,4,10).rotateZ(1.571),Tt("#e8e4da"))),l.position.set(.13,-.02,.1),{b:0,r:0,at:[0,0,0],prop:{aR:l},light:["#86a8ff",13,[0,1.3,1.35]],flick:1,amb(){},pose(c,h){c.sit(.72),c.aR.rotation.set(-1.1+Math.sin(h*13)*.04,0,.42),c.aL.rotation.set(-1.1+Math.cos(h*11)*.04,0,-.42),c.torso.rotation.set(.12,0,Math.sin(h*1.6)*.16),c.head.rotation.set(0,0,Math.sin(h*1.6)*.12)}}}),e("bath",r=>{let o=$i("#8a5f38"),a=new H(new Qe(1.02,.92,.86,26,1,!0),new Je({color:"#8a5f38",roughness:.85,side:Ge}));a.position.y=.43,r.add(a);for(let f of[.2,.68]){let u=new H(new ei(.98,.03,6,30).rotateX(1.571),Tt("#c9a45a",{metalness:.6,roughness:.4}));u.position.y=f,r.add(u)}let l=new H(new Ps(.98,28).rotateX(-1.571),Tt("#5fb7c4",{roughness:.08,transparent:!0,opacity:.82}));l.position.y=.72,r.add(l);let c=new Qt;c.add(new H(me(.1,.07,.13),Tt("#ffd21f"))),c.add(new H(me(.06,.06,.06,0,.1,.07),Tt("#ffd21f"))),c.add(new H(me(.03,.012,.03,0,.09,.14),Tt("#ff7a1c"))),r.add(c);let h=[...Array(7)].map(()=>{let f=on("#dfe9ee",1,.2);return f.material.blending=Vi,r.add(f),f}),p=on("#ffb35a",1.4,.8);p.position.set(1.5,1.35,-.4),r.add(p),i(r,1.5,.6,-.4,.08,1.2,.08,o);let d=new H(new xe(.44,.09,.3).translate(0,.55,0),Tt("#f1ede4"));return{b:1.05,r:0,at:[0,-.02,0],prop:{head:d},light:["#ffc07a",17,[1.2,1.9,1]],amb(f){c.position.set(Math.sin(f*.6)*.35,.77,.62+Math.sin(f)*.05),c.rotation.y=f*.5,h.forEach((u,x)=>{let m=(f*.22+x/7)%1;u.position.set(Math.sin(x*2.3+f*.3)*.55,.9+m*1.7,Math.cos(x*1.9)*.5),u.scale.setScalar(.6+m*1.3),u.material.opacity=.2*Math.sin(m*3.14)})},pose(f,u){f.sit(.42),f.torso.rotation.x=-.18,f.aL.rotation.set(-.5,0,1.25),f.aR.rotation.set(-.5,0,-1.25),f.head.rotation.set(-.12,Math.sin(u*.6)*.2,Math.sin(u*1.2)*.06)}}}),e("dance",r=>{let o=Tt("#17171a"),a=new H(new ei(.34,.045,8,30),new nn({color:"#fff4dc"}));a.position.set(0,1.65,2.5),r.add(a),i(r,0,.7,2.5,.04,1.4,.04,o);for(let h of[0,2.1,4.2])i(r,Math.sin(h)*.22,.18,2.5+Math.cos(h)*.22,.03,.5,.03,o).rotation.set(Math.cos(h)*-.9,0,Math.sin(h)*.9);i(r,0,1.65,2.5,.17,.32,.02,o);let l=on("#fff0d0",1.8,.5);l.position.copy(a.position),r.add(l);let c=[0,1,2].map(h=>{let p=s(d=>{d.fillStyle="#ffd21f",d.font="900 96px serif",d.textAlign="center",d.fillText(h%2?"\u266A":"\u266B",64,96)},.4,.4);return r.add(p),p});return{b:0,r:0,at:[0,0,0],light:["#fff0d6",20,[0,1.8,2.1]],amb(h,p){c.forEach((d,f)=>{let u=(h*.35+f/3)%1;d.visible=p,d.position.set((f-1)*.9,1.7+u*1.1,.2),d.material.opacity=Math.sin(u*3.14)})},pose(h,p){h.rest();let d=p*5.2,f=Math.sin(d),u=Math.floor(p/2.4)%3;h.hip.position.y=.78+Math.abs(Math.sin(d))*.07,h.hip.rotation.z=f*.12,h.torso.rotation.z=-f*.2,h.head.rotation.z=f*.15,u===0?(h.aL.rotation.set(-2.6,0,.5+f*.4),h.aR.rotation.set(-2.6,0,-.5+f*.4)):u===1?(h.aL.rotation.set(-1.5,0,f*.9),h.aR.rotation.set(-1.5,0,f*.9),h.hip.rotation.y=f*.4):(h.aL.rotation.set(f>0?-2.9:-.2,0,.4),h.aR.rotation.set(f>0?-.2:-2.9,0,-.4)),h.lL.rotation.x=Math.max(0,f)*-.6,h.lR.rotation.x=Math.max(0,-f)*-.6}}}),e("sleep",r=>{let o=$i("#6b4526");i(r,0,.24,0,1.7,.3,2.9,o),i(r,0,.75,-1.45,1.7,1.1,.1,o),i(r,0,.48,0,1.56,.2,2.76,Tt("#efe6d2"));let a=new H(me(.55,.14,.3,0,.66,-1.05),Tt("#fff"));r.add(a);let l=new H(new Vn(1,24,12,0,6.283,0,1.571).scale(.86,.46,1),new Je({map:Ve(128,128,d=>{d.fillStyle="#ffd21f",d.fillRect(0,0,128,128),d.fillStyle="#14100a";for(let f=0;f<4;f++)d.fillRect(f*32+8,0,8,128)}),roughness:.9}));l.position.set(0,.56,.62),r.add(l);let c=new H(new xe(1.25,.72,.05),Ci(256,150,d=>{d.fillStyle="#ead8a8",d.fillRect(0,0,256,150),d.strokeStyle="#5a3822",d.lineWidth=10,d.strokeRect(5,5,246,140),d.fillStyle="#2b1a0c",d.textAlign="center",d.font="900 52px serif",d.fillText("\u51AC\u7720\u4E2D",128,68),d.font="700 32px sans-serif",d.fillText("\u8ACB\u52FF\u6253\u64FE",128,118)}));c.position.set(1.65,.95,.9),c.rotation.y=.35,r.add(c),i(r,1.65,.32,.88,.08,.64,.05,o);let h=[0,1,2].map(d=>{let f=s(u=>{u.fillStyle="#fff",u.font="900 100px serif",u.textAlign="center",u.fillText("Z",64,100)},.4,.4);return r.add(f),f}),p=on("#ffc777",1.2,.8);return p.position.set(-1.25,1,-1.1),r.add(p),{b:1.1,r:0,at:[0,0,-.35],light:["#ffcf8a",18,[-1,2,.3]],amb(d,f){l.scale.y=1+Math.sin(d*1.6)*.07,h.forEach((u,x)=>{let m=(d*.3+x/3)%1;u.visible=f,u.position.set(.25+m*.6,1.2+m*1.3,-.9),u.scale.setScalar(.2+m*.35),u.material.opacity=Math.sin(m*3.14)})},pose(d,f){d.rest(),d.hip.position.y=.62,d.hip.position.z=.45,d.hip.rotation.x=-1.42,d.lL.rotation.x=d.lR.rotation.x=-.1,d.head.rotation.x=.25+Math.sin(f*1.6)*.03,d.jaw.scale.setScalar(.5+.5*Math.sin(f*1.6))}}}),e("gym",r=>{let o=new Qt,a=Tt("#c8ccd2",{metalness:.8,roughness:.25});o.add(new H(Xe(.028,.028,2.5).rotateZ(1.571),a));for(let d of[1,-1])for(let[f,u]of[[.98,.34],[1.09,.27]]){let x=new H(Xe(u,u,.09,26).rotateZ(1.571),u>.3?Tt("#b9141a"):Tt("#ffd21f"));x.position.x=d*f,o.add(x)}r.add(o);let l=i(r,0,.02,0,2.6,.05,1.6,Tt("#1c1c20")),c=Ji();c.position.set(1.5,.04,.7),r.add(c);let h=on("#fff0cf",1.6,.8);h.position.set(-1.5,2.4,-.3),r.add(h),i(r,-1.5,1.2,-.3,.06,2.4,.06,Tt("#333"));let p=d=>.5-.5*Math.cos(d*2.1);return{b:0,r:0,at:[0,.04,0],light:["#fff0d0",20,[-1.1,2.6,1]],amb(d,f){let u=f?p(d):0;o.position.set(0,f?1.62+u*.95:.38,f?.38-u*.22:.5),o.rotation.z=f?Math.sin(d*9)*.02*u:0},pose(d,f){d.rest();let u=p(f);d.aL.rotation.set(-1.75-u*1.2,0,.42),d.aR.rotation.set(-1.75-u*1.2,0,-.42),d.lL.rotation.set(-.12*(1-u),0,.14),d.lR.rotation.set(-.12*(1-u),0,-.14),d.head.rotation.x=-.12*u,d.torso.rotation.z=Math.sin(f*18)*.012*u}}}),t}var Pt=null,dr,Da,Gs,Vs,Qi=localStorage.getItem("mg-hunt-mute")==="1",In=null;function Th(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(!In){let t=new Uint8Array(4044),e=new DataView(t.buffer),i=(s,r)=>[...r].forEach((o,a)=>t[s+a]=o.charCodeAt(0));i(0,"RIFF"),e.setUint32(4,4036,!0),i(8,"WAVEfmt "),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,8e3,!0),e.setUint32(28,8e3,!0),e.setUint16(32,1,!0),e.setUint16(34,8,!0),i(36,"data"),e.setUint32(40,4e3,!0),t.fill(128,44),In=document.createElement("audio"),In.loop=!0,In.preload="auto",In.setAttribute("playsinline",""),In.setAttribute("x-webkit-airplay","deny"),In.disableRemotePlayback=!0,In.src=URL.createObjectURL(new Blob([t],{type:"audio/wav"}))}if(In.paused&&!Qi){let n=In.play();n&&n.catch&&n.catch(()=>{})}}var t0=()=>Pt?Pt.state:"none";function Id(){if(Th(),Pt){Pt.state!=="running"&&Pt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Pt=new n,Pt.resume(),dr=Pt.createGain(),dr.gain.value=Qi?0:1;let t=Pt.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,dr.connect(t),t.connect(Pt.destination),Vs=Pt.createGain(),Vs.gain.value=1,Vs.connect(dr),Gs=Pt.createGain(),Gs.gain.value=.62,Gs.connect(dr),Da=Pt.createBuffer(1,Pt.sampleRate*2,Pt.sampleRate);let e=Da.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;yM(),MM()}for(let n of["pointerup","touchend","keydown"])addEventListener(n,()=>{Pt&&!document.hidden&&(Pt.state!=="running"||In&&In.paused)&&(Th(),Pt.resume())},{passive:!0});function e0(){return Qi=!Qi,localStorage.setItem("mg-hunt-mute",Qi?"1":"0"),dr&&dr.gain.setTargetAtTime(Qi?0:1,Pt.currentTime,.03),In&&(Qi?In.pause():Th()),Qi}var n0=n=>{Pt&&(n?Pt.suspend():Pt.resume(),In&&(n?In.pause():Th()))},ks={},La=(n,t,e,i,s=1)=>{let r=Pt.createBufferSource(),o=Pt.createBiquadFilter(),a=Pt.createGain();r.buffer=Da,r.loop=!0,r.playbackRate.value=s,o.type=t,o.frequency.value=e,o.Q.value=i,a.gain.value=0,r.connect(o),o.connect(a),a.connect(Vs),r.start(),ks[n]={g:a.gain,f:o.frequency}};function yM(){La("wind","bandpass",420,.6),La("river","lowpass",900,.3),La("plane","lowpass",150,1.2,.5),La("heli","lowpass",95,2,.4),La("fire","bandpass",1700,.5,.7);{let i=Pt.createGain(),s=Pt.createOscillator(),r=Pt.createGain(),o=Pt.createBiquadFilter();i.gain.value=0,o.type="bandpass",o.frequency.value=900,o.Q.value=.7,s.frequency.value=9,r.gain.value=16,s.connect(r),s.start();for(let a of[196,392]){let l=Pt.createOscillator();l.type="sawtooth",l.frequency.value=a,r.connect(l.frequency),l.connect(o),l.start()}o.connect(i),i.connect(Vs),ks.buzz={g:i.gain}}let n=Pt.createGain();n.gain.value=0,n.connect(Vs),ks.crick={g:n.gain};for(let[i,s]of[[4300,15],[3900,11.5],[5100,19]]){let r=Pt.createOscillator(),o=Pt.createGain(),a=Pt.createOscillator(),l=Pt.createOscillator(),c=Pt.createGain(),h=Pt.createGain();r.frequency.value=i,a.type="square",a.frequency.value=s,h.gain.value=.012,a.connect(h),o.gain.value=.012,h.connect(o.gain),c.gain.value=.5,l.frequency.value=.23+s*.01;let p=Pt.createGain();p.gain.value=.5,l.connect(p),p.connect(c.gain),r.connect(o),o.connect(c),c.connect(n),r.start(),a.start(),l.start()}let t=Pt.createOscillator(),e=Pt.createGain();t.type="square",t.frequency.value=11,e.gain.value=0,t.connect(e),e.connect(ks.heli.g),t.start(),ks.heli.m=e.gain}var hn=(n,t,e=.2)=>{Pt&&ks[n]&&(ks[n].g.setTargetAtTime(t*1.35,Pt.currentTime,e),n==="heli"&&ks.heli.m.setTargetAtTime(t*.6,Pt.currentTime,e))},Ii=0,Cd=0,Ed=0,uo=0,Qm=0,Rd={},Ua=n=>{Cd=n},vM=n=>440*Math.pow(2,(n-69)/12);function i0(n){if(Rd[n])return Rd[n];let t=Pt.sampleRate,e=Math.round(t*1.6),i=Pt.createBuffer(1,e,t),s=i.getChannelData(0),r=Math.max(2,Math.round(t/vM(n))),o=0;for(let a=0;a<r;a++){let l=Math.random()*2-1;o=.45*o+.55*l,s[a]=o}for(let a=r;a<e;a++)s[a]=(s[a-r]*.52+s[a-r+(a>r?-1:0)]*.476)*(n<50?1:.998);for(let a=0;a<e;a++)s[a]*=Math.min(1,(e-a)/(t*.2));return Rd[n]=i}var bh;function MM(){bh=Pt.createGain(),bh.gain.value=.9;let n=Pt.createGain(),t=Pt.createOscillator(),e=Pt.createGain();t.frequency.value=6.2,e.gain.value=.28,n.gain.value=.72,t.connect(e),e.connect(n.gain),t.start();let i=Pt.createDelay(1),s=Pt.createGain(),r=Pt.createBiquadFilter();i.delayTime.value=.27,s.gain.value=.34,r.type="highpass",r.frequency.value=260,bh.connect(n),n.connect(Gs),n.connect(r),r.connect(i),i.connect(s),s.connect(i);let o=Pt.createGain();o.gain.value=.4,i.connect(o),o.connect(Gs);for(let a of[33,36,38,40,41,45,48,50,52,53,57,60,62,64,65,69,71,72,76])i0(a);uo=Pt.currentTime+.1,clearInterval(Qm),Qm=setInterval(TM,60)}var Ki=(n,t,e,i)=>{let s=Pt.createBufferSource(),r=Pt.createGain();s.buffer=i0(n),r.gain.value=e,s.connect(r),r.connect(i?Gs:bh),s.start(t)},ur=(n,t,e,i=.32)=>{let s=Pt.createOscillator(),r=Pt.createGain();s.frequency.setValueAtTime(t*1.9,n),s.frequency.exponentialRampToValueAtTime(t,n+.07),r.gain.setValueAtTime(e,n),r.gain.exponentialRampToValueAtTime(.001,n+i),s.connect(r),r.connect(Gs),s.start(n),s.stop(n+i+.02)},Na=(n,t,e=6500,i=.05)=>{let s=Pt.createBufferSource(),r=Pt.createBiquadFilter(),o=Pt.createGain();s.buffer=Da,r.type="highpass",r.frequency.value=e,o.gain.setValueAtTime(t,n),o.gain.exponentialRampToValueAtTime(.001,n+i),s.connect(r),r.connect(o),o.connect(Gs),s.start(n,Math.random()),s.stop(n+i+.02)},SM=[33,33,41,40,33,38,41,40],jm=["57...60..64...62.","60.57....52......","65...64..60...57.","59...56..52......","57...60..64...69.","65.62....57......","60...57..53...57.","56.......52......"].map(n=>{let t={},e=0,i=0;for(;e<n.length&&i<16;)/\d/.test(n[e])?(t[i]=+n.slice(e,e+2),e+=2):e++,i++;return t}),bM=["57..57.60.57.52.","57..57.60.62.60.","53..53.57.53.60.","52..52.56.59.56.","57..57.64.62.60.","62..62.65.62.57.","53..53.60.57.53.","52..56.59.64.59."].map(n=>{let t={},e=0,i=0;for(;e<n.length&&i<16;)/\d/.test(n[e])?(t[i]=+n.slice(e,e+2),e+=2):e++,i++;return t});function TM(){if(!(!Pt||Pt.state!=="running"))for(uo<Pt.currentTime-.3&&(uo=Pt.currentTime+.05);uo<Pt.currentTime+.2;){let n=Ed%16,t=(Ed>>4)%8,e=uo;n%4===0&&Cd!==Ii&&(Ii=Cd);let i=SM[t],s=Ii===2?.112:Ii===3?.17:Ii===4?.165:.148;if(Ii===4){let r=[36,43,45,41,36,43,41,43][t],o=t===2?3:4,a=[0,7,12,12+o,19,12+o,12,7][n>>1],l=["64..67..72..67..","71..67..62..67..","69..72..76..72..","69..72..77..72..","76..72..67..72..","74..71..67......","72..69..65..69..","71..74.........."][t],c=l.slice(n,n+2);n%2===0&&Ki(r+a,e,n?.36:.7,1),/^\d\d$/.test(c)&&n%3===0&&Ki(+c,e,.5),n===0&&ur(e,50,.4,.6),n===8&&ur(e,66,.25,.3),n%4===2&&Na(e,.03)}else if(Ii===0||Ii===3){let r=jm[t][n];r&&Ki(r+(Ii===0?0:-0),e,.55),n===0&&Ki(i,e,.7,1),n===8&&Ki(i+7,e,.35,1),Ii===0&&(n===0&&ur(e,52,.5,.6),(n===6||n===14)&&Na(e,.05))}else if(Ii===1){if([0,3,8,11].includes(n)&&Ki(i+(n===11?7:0),e,.5,1),n===0&&t%2===0&&ur(e,46,.42,.7),n%4===2&&Na(e,.035),t%4===3){let r=jm[t][n];r&&Ki(r,e,.28)}}else{[0,3,6,8,11,14].includes(n)&&Ki(i+(n===14?7:0),e,.72,1);let r=bM[t][n];r&&(Ki(r,e,.55),Ki(r+12,e,.22)),[0,6,8,10].includes(n)&&ur(e,n===0?52:66,n===0?.85:.5,.28),(n===4||n===12)&&(Na(e,.32,1700,.16),ur(e,175,.22,.1)),n%2===0&&Na(e,.09),t===7&&n>11&&ur(e,80+n*6,.5,.16)}uo+=s,Ed++}}var s0=(n,t)=>{let e=Pt.createGain();if(e.gain.value=n,t&&Pt.createStereoPanner){let i=Pt.createStereoPanner();i.pan.value=Math.max(-1,Math.min(1,t)),e.connect(i),i.connect(Vs)}else e.connect(Vs);return e};function an(n,t,e,i,s,r=1,o=0,a=0){if(!Pt)return;n*=1.4;let l=Pt.currentTime+a,c=Pt.createBufferSource(),h=Pt.createBiquadFilter(),p=s0(0,o);c.buffer=Da,h.type=e,h.Q.value=r,h.frequency.setValueAtTime(i,l),h.frequency.exponentialRampToValueAtTime(Math.max(20,s),l+t),p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(n,l+.004),p.gain.exponentialRampToValueAtTime(8e-4,l+t),c.connect(h),h.connect(p),c.start(l,Math.random()),c.stop(l+t+.05)}function fn(n,t,e,i,s,r=0,o=0){if(!Pt)return;n*=1.4;let a=Pt.currentTime+o,l=Pt.createOscillator(),c=s0(0,r);l.type=e,l.frequency.setValueAtTime(i,a),l.frequency.exponentialRampToValueAtTime(Math.max(20,s),a+t),c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(n,a+.008),c.gain.exponentialRampToValueAtTime(8e-4,a+t),l.connect(c),l.start(a),l.stop(a+t+.05)}var se={shot(n){let t=[[.7,.22,3200],[.95,.42,1900],[.75,.2,4200],0,[.6,.13,3e3]][n];an(t[0],t[1],"lowpass",t[2],180,.7),an(t[0]*.35,t[1]*3,"bandpass",900,240,.5,0,.03),fn(t[0]*.7,.12,"sine",170,45)},reload(){[0,.32,.62].forEach((n,t)=>an(.28,.05,"bandpass",1800+t*700,1200,3,0,n))},hit(n){an(.35,.08,"bandpass",n?2600:1100,500,2),n&&fn(.25,.16,"triangle",1500,1480)},step(n){an(n?.16:.09,n?.2:.1,n?"bandpass":"lowpass",n?1300:520,n?500:160,.8)},pick(){fn(.18,.1,"triangle",520,540),fn(.2,.2,"triangle",780,790,0,.09)},growl(n,t){for(let e=0;e<3;e++)fn(n*.35,.42,"sawtooth",125-e*22,58,t,e*.12);an(n*.4,.5,"lowpass",480,130,2,t)},talk(n,t,e){for(let i=0;i<e;i++)fn(n*.16,.09,"sawtooth",150+Math.random()*90,110+Math.random()*50,t,i*.105)},gulp(n,t){[0,.22,.44].forEach(e=>fn(n*.4,.13,"sine",240,520,t,e))},fizz(n,t){an(n*.8,2.4,"highpass",1200,5200,.6,t),fn(n*.35,1.8,"sawtooth",90,620,t)},poof(n,t){an(n*.7,.7,"lowpass",1100,120,.7,t)},splash(n,t){an(n*.3,.35,"bandpass",900,2200,.8,t)},chew(n,t){an(n*.25,.09,"bandpass",1900,900,2,t)},clink(n,t){fn(n*.14,.22,"triangle",2300,2250,t)},laugh(n,t){for(let e=0;e<4;e++)fn(n*.14,.13,"sawtooth",210-e*18,150,t,e*.17)},sing(n,t){let e=[330,392,370,440,349];for(let i=0;i<4;i++)fn(n*.13,.24,"sawtooth",e[Math.random()*5|0]*.5,e[Math.random()*5|0]*.5,t,i*.22)},beep(n,t){for(let e=0;e<4;e++)fn(n*.1,.08,"square",500+Math.random()*700,600+Math.random()*700,t,e*.1)},snore(n,t){an(n*.4,1,"bandpass",160,340,3,t),an(n*.25,.8,"bandpass",600,300,3,t,1.1)},slash(n=0){an(.5,.22,"highpass",2600,7e3,1.2,0,n),fn(.1,.3,"triangle",2900,2700,0,n+.02)},boom(n=1,t=0){an(n*1.1,1.5,"lowpass",1700,42,.6,t),an(n*.8,.5,"bandpass",420,70,.7,t),fn(n*.95,.75,"sine",105,24,t),an(n*.35,2.4,"lowpass",500,60,.5,t,.12)},squeak(n=1,t=0){fn(n*.3,.09,"triangle",620,1500,0,t),fn(n*.24,.12,"triangle",1450,700,0,t+.09),an(n*.45,.12,"lowpass",420,90,.8,0,t)},bird(n){let t=2600+Math.random()*1600;for(let e=0;e<3;e++)fn(.035,.09,"sine",t,t*1.25,n,e*.13)},whoosh(){an(.3,.25,"bandpass",700,1900,1)},glass(n=1,t=0){an(n*.4,.25,"highpass",3200,6500,1,t),fn(n*.12,.18,"triangle",3100,2500,t)},chute(){an(.8,.5,"lowpass",2400,200,.7),an(.5,.25,"bandpass",500,200,1,0,.35)},land(){an(.6,.3,"lowpass",500,70,.8)},alert(){fn(.22,.12,"square",660,660),fn(.22,.25,"square",990,990,0,.12)}};var r0=["\u570D\u5DFE","Pero","\u8A60\u73A5","\u5C1A","\u9ED1\u718A","\u5C0F\u525B","+N","\u5289\u798E","\u8518\u8518","Quanna","Mi\xFC","Jennny","\u5C0F\u516B","\u8FB0\u8FB0","\u7AE3\u4EC1","\u4ED6\u53E3","Kelly","NECO","\u9F8D\u9F8D","Joy","Sabrina","Hank","\u55E1\u55E1","\u514D\u514D","\u5854\u838E","Biubiu \u7A57\u69CD","\u827E\u6817","\u963F\u5152-R2","DIYA"],o0={fish:["\u7B49\u6211\u6293\u5B8C\u9019\u689D\uFF0C\u6211\u99AC\u4E0A\u5BEB\u3002","\u9B5A\u8DD1\u4E86\uFF0C\u90FD\u662F\u4F60\u5BB3\u7684\uFF0C\u4ECA\u5929\u5BEB\u4E0D\u4E86\u4E86\u3002","\u6211\u5728\u627E\u9748\u611F\uFF0C\u9748\u611F\u5728\u6C34\u88E1\u3002","\u9019\u689D\u8981\u9001\u7D66\u4F60\u7684\uFF0C\u5148\u4E0D\u8981\u958B\u69CD\u3002","\u6EAA\u6C34\u592A\u51B7\uFF0C\u624B\u51CD\u50F5\u4E86\uFF0C\u6253\u4E0D\u4E86\u5B57\u3002"],board:["\u7B49\u6211\u9019\u5834\u73A9\u5B8C\u5C31\u4EA4\u3002","\u5653\uFF0C\u73FE\u5728\u662F\u63A8\u7406\u74B0\u7BC0\u3002","\u6211\u662F\u5147\u624B\u55CE\uFF1F\u4E0D\u662F\uFF1F\u90A3\u6211\u5148\u8D70\u3002","\u89D2\u8272\u4ECB\u7D39\u6211\u90FD\u80CC\u5F97\u8D77\u4F86\uFF0C\u81EA\u5DF1\u7684\u5BEB\u4E0D\u51FA\u4F86\u3002","\u9019\u5834\u7F3A\u4E00\u500B\u4EBA\uFF0C\u4F60\u8981\u4E0D\u8981\u5750\u4E0B\uFF1F"],cola:["\u559D\u5B8C\u9019\u74F6\u5C31\u4EA4\uFF0C\u771F\u7684\u3002","\u6211\u8EBA\u8457\u662F\u5728\u69CB\u601D\u5167\u5BB9\u3002","\u8166\u888B\u9700\u8981\u7CD6\u5206\uFF0C\u9019\u662F\u5DE5\u4F5C\u3002","\u540A\u5E8A\u4E0A\u6536\u4E0D\u5230\u8A0A\u865F\u3002","\u9084\u6709\u5341\u74F6\uFF0C\u559D\u5B8C\u518D\u8AAA\u3002"],phone:["\u6211\u6709\u770B\u5230\u8A0A\u606F\uFF0C\u53EA\u662F\u9084\u6C92\u56DE\u3002","\u6211\u6B63\u8981\u9EDE\u958B\u8868\u55AE\uFF0C\u4F60\u5C31\u4F86\u4E86\u3002","\u5DF2\u8B80\u5C31\u662F\u6211\u6709\u5728\u60F3\u7684\u610F\u601D\u3002","\u87A2\u5E55\u592A\u5C0F\uFF0C\u4E0D\u597D\u6253\u5B57\u3002","\u6211\u5728\u67E5\u300C\u81EA\u6211\u4ECB\u7D39\u600E\u9EBC\u5BEB\u300D\u3002"],pizza:["\u6211\u5148\u5403\u98FD\uFF0C\u624D\u6709\u529B\u6C23\u5BEB\u3002","\u51B7\u6389\u5C31\u4E0D\u597D\u5403\u4E86\uFF0C\u7B49\u6211\u4E00\u4E0B\u3002","\u624B\u4E0A\u90FD\u662F\u6CB9\uFF0C\u4E0D\u80FD\u78B0\u9375\u76E4\u3002","\u5206\u4F60\u4E00\u7247\uFF0C\u9019\u4EF6\u4E8B\u5C31\u7B97\u4E86\u597D\u55CE\uFF1F","\u5403\u5B8C\u6700\u5F8C\u4E00\u7247\u5C31\u958B\u5DE5\u3002"],fridge:["\u6211\u53EA\u662F\u4F86\u770B\u770B\uFF0C\u6C92\u6709\u8981\u62FF\u3002","\u62FF\u5B8C\u9019\u74F6\u6211\u5C31\u56DE\u53BB\u5BEB\u3002","\u5C01\u689D\u672C\u4F86\u5C31\u7834\u4E86\uFF0C\u4E0D\u662F\u6211\u5F04\u7684\u3002","\u6211\u5728\u5E6B\u5FD9\u6AA2\u67E5\u51B0\u7BB1\u51B7\u4E0D\u51B7\u3002","\u9019\u74F6\u662F\u5225\u4EBA\u8A17\u6211\u62FF\u7684\u3002"],sing:["\u526F\u6B4C\u9084\u6C92\u5531\u5B8C\uFF0C\u7B49\u6211\u4E00\u4E0B\u3002","\u5B89\u53EF\uFF01\u807D\u773E\u53EB\u6211\u518D\u5531\u4E00\u9996\u3002","\u6211\u5728\u7DF4\u81EA\u4ECB\u7684\u80CC\u666F\u97F3\u6A02\u3002","\u9019\u9996\u5531\u5B8C\u5C31\u4EA4\uFF0C\u6211\u4FDD\u8B49\u3002"],game:["\u6211\u9084\u6C92\u5B58\u6A94\uFF0C\u4E0D\u80FD\u8D70\u3002","\u9019\u95DC\u904E\u4E86\u6211\u5C31\u4EA4\u3002","\u6211\u5728\u7DF4\u624B\u6307\uFF0C\u7B49\u7B49\u6253\u5B57\u6BD4\u8F03\u5FEB\u3002","\u518D\u4E00\u5834\uFF0C\u6700\u5F8C\u4E00\u5834\u3002"],bath:["\u6211\u5728\u6CE1\u6FA1\uFF0C\u4F60\u600E\u9EBC\u53EF\u4EE5\u9032\u4F86\uFF01","\u6CE1\u5B8C\u6FA1\u624D\u6709\u4E7E\u6DE8\u7684\u9748\u611F\u3002","\u624B\u6307\u6CE1\u76BA\u4E86\uFF0C\u6309\u4E0D\u4E86\u87A2\u5E55\u3002","\u6C34\u9084\u71B1\u8457\uFF0C\u7B49\u5B83\u6DBC\u4E86\u518D\u8AAA\u3002"],dance:["\u6211\u5728\u62CD\u5F71\u7247\uFF0C\u4E0D\u8981\u5165\u93E1\uFF01","\u9019\u652F\u821E\u5C31\u662F\u6211\u7684\u81EA\u4ECB\u3002","\u7B49\u6211\u62CD\u5B8C\u9019\u500B\uFF0C\u9EDE\u95B1\u7387\u5F88\u91CD\u8981\u3002","\u4F60\u8981\u4E0D\u8981\u4E00\u8D77\u8DF3\uFF1F\u6211\u6A19\u4F60\u3002"],sleep:["\u6211\u5728\u51AC\u7720\uFF0C\u4E09\u6708\u518D\u4F86\u3002","\u55EF\u2026\u2026\u518D\u4E94\u5206\u9418\u2026\u2026","\u724C\u5B50\u5BEB\u4E86\uFF0C\u8ACB\u52FF\u6253\u64FE\u3002","\u6211\u5922\u5230\u6211\u4EA4\u4E86\uFF0C\u7B97\u4E0D\u7B97\uFF1F"],gym:["\u5148\u7DF4\u58EF\uFF0C\u81EA\u4ECB\u7167\u7247\u624D\u597D\u770B\u3002","\u505A\u5B8C\u9019\u7D44\u5C31\u4EA4\uFF0C\u9084\u6709\u4E5D\u5341\u7D44\u3002","\u6211\u624B\u81C2\u5F88\u75E0\uFF0C\u4E0D\u80FD\u6253\u5B57\u3002","\u4F60\u5148\u5E6B\u6211\u6276\u4E00\u4E0B\u69D3\u9234\u3002"]},a0=["\u597D\uFF0C\u6211\u6703\u8D95\u5FEB\u4EA4\u5566\uFF01","\u660E\u5929\uFF0C\u660E\u5929\u4E00\u5B9A\u4EA4\uFF01","\u4E0D\u662F\u554A\uFF0C\u6211\u771F\u7684\u6709\u5728\u5BEB\uFF01","\u518D\u7D66\u6211\u4E94\u5206\u9418\uFF01","\u5148\u8B93\u6211\u904E\u5B8C\u5E74\u5566\uFF01","\u6211\u6A94\u6848\u5728\u53E6\u4E00\u53F0\u96FB\u8166\uFF01","\u6211\u5728\u60F3\u8981\u600E\u9EBC\u4ECB\u7D39\u81EA\u5DF1\uFF01","\u525B\u525B\u624B\u6A5F\u6C92\u96FB\uFF01","\u6211\u4EE5\u70BA\u622A\u6B62\u65E5\u662F\u660E\u5E74\uFF01","\u4F60\u5148\u56DE\u53BB\uFF0C\u6211\u7B49\u7B49\u50B3\u7D66\u4F60\uFF01","\u6211\u5BEB\u597D\u4E86\uFF0C\u53EA\u662F\u9084\u6C92\u5B58\uFF01","\u6211\u5BEB\u4E86\u4E09\u500B\u5B57\uFF0C\u7B97\u6709\u9032\u5EA6\u5427\uFF01","\u6211\u7684\u81EA\u4ECB\u592A\u9577\uFF0C\u6B63\u5728\u7E2E\u77ED\uFF01","\u6211\u7684\u81EA\u4ECB\u592A\u77ED\uFF0C\u6B63\u5728\u52A0\u9577\uFF01","\u6211\u5728\u7B49\u4E00\u500B\u597D\u65E5\u5B50\u4EA4\uFF01","\u4ECA\u5929\u65E5\u5B50\u4E0D\u597D\uFF0C\u4E0D\u5B9C\u4EA4\u4EF6\uFF01","\u8868\u55AE\u597D\u50CF\u58DE\u4E86\uFF0C\u4F60\u8981\u4E0D\u8981\u770B\u4E00\u4E0B\uFF01","\u7DB2\u8DEF\u65B7\u4E86\uFF0C\u771F\u7684\u65B7\u4E86\uFF01","\u6211\u5BB6\u7684\u718A\u628A\u6A94\u6848\u5403\u6389\u4E86\uFF01","\u7B49\u7B49\uFF0C\u6211\u5C31\u662F\u718A\uFF01","\u6211\u7167\u7247\u9084\u6C92\u62CD\uFF0C\u6C92\u6709\u71C8\u5149\uFF01","\u6211\u6BDB\u9084\u6C92\u68B3\uFF0C\u4E0D\u80FD\u62CD\u7167\uFF01","\u773C\u93E1\u8D77\u9727\uFF0C\u6211\u770B\u4E0D\u5230\u8868\u55AE\uFF01","\u6211\u6253\u5B57\u5F88\u6162\uFF0C\u6211\u53EA\u6709\u718A\u638C\uFF01","\u9375\u76E4\u592A\u5C0F\uFF0C\u4E00\u6B21\u6309\u5230\u516D\u500B\u9375\uFF01","\u6211\u5361\u5728\u7B2C\u4E00\u500B\u5B57\uFF01","\u4F60\u50AC\u6211\uFF0C\u6211\u6703\u7DCA\u5F35\uFF0C\u66F4\u5BEB\u4E0D\u51FA\u4F86\uFF01","\u6211\u9700\u8981\u4E00\u9EDE\u7A7A\u9593\uFF01","\u5225\u958B\u69CD\uFF0C\u6211\u5728\u919E\u91C0\uFF01","\u6211\u5728\u5BEB\u4E86\uFF0C\u6211\u5728\u5FC3\u88E1\u5BEB\u4E86\uFF01","\u6211\u6628\u5929\u5922\u5230\u6211\u4EA4\u4E86\uFF01","\u6211\u6709\u4EA4\u554A\uFF0C\u4F60\u6C92\u6536\u5230\u55CE\uFF1F","\u6211\u50B3\u932F\u7FA4\u7D44\u4E86\u5566\uFF01","\u53EF\u4EE5\u7528\u53E3\u8FF0\u7684\u55CE\uFF1F","\u53EF\u4EE5\u5148\u4EA4\u4E00\u534A\u55CE\uFF1F","\u53EF\u4EE5\u7528\u756B\u7684\u55CE\uFF1F","\u4E0D\u7136\u4F60\u5E6B\u6211\u5BEB\u597D\u4E86\uFF01","\u5927\u5BB6\u4E0D\u662F\u90FD\u8A8D\u8B58\u6211\u55CE\uFF0C\u9084\u8981\u4ECB\u7D39\uFF1F","\u6211\u662F\u4E00\u500B\u795E\u7955\u7684\u4EBA\uFF01","\u6211\u51AC\u7720\u5230\u4E09\u6708\uFF0C\u4E09\u6708\u518D\u8AAA\uFF01"],l0=["\u597D\u75DB\uFF01\u6211\u5BEB\uFF0C\u6211\u5BEB\uFF01","\u90A3\u662F\u6211\u65B0\u8CB7\u7684\u773C\u93E1\uFF01","\u6253\u5230\u6211\u7684\u53EF\u6A02\u4E86\uFF01","\u53EF\u4EE5\u4E0D\u8981\u6253\u81C9\u55CE\uFF1F","\u4F60\u8A8D\u771F\u7684\u55CE\uFF1F","\u6211\u8981\u8DDF\u5927\u5BB6\u8AAA\u4F60\u6253\u6211\uFF01","\u9019\u662F\u6211\u6700\u597D\u770B\u7684\u90A3\u64AE\u6BDB\uFF01","\u518D\u6253\u6211\u5C31\u771F\u7684\u4E0D\u5BEB\u4E86\uFF01","\u6709\u8A71\u597D\u597D\u8AAA\uFF01","\u6211\u76AE\u5F88\u539A\uFF0C\u4F60\u6162\u6162\u6253\u3002","\u7662\u7662\u7684\u3002","\u525B\u525B\u90A3\u767C\u4E0D\u7B97\uFF01","\u6211\u672C\u4F86\u8981\u5BEB\u4E86\uFF0C\u73FE\u5728\u624B\u75DB\uFF01","\u4F60\u6E96\u982D\u4E0D\u932F\uFF0C\u8981\u4E0D\u8981\u4E00\u8D77\u73A9\u672C\uFF1F"],Pd=["\u6211\u5148\u8D70\u4E86\uFF0C\u665A\u9EDE\u50B3\u7D66\u4F60\uFF01","\u6536\u5230\uFF0C\u6211\u8655\u7406\u4E00\u4E0B\uFF01","\u6211\u73FE\u5728\u5C31\u56DE\u5BB6\u5BEB\uFF01","\u597D\u5566\u597D\u5566\uFF0C\u4ECA\u5929\u4E00\u5B9A\u4EA4\uFF01","\u6211\u5011\u4E0B\u6B21\u518D\u804A\uFF01","\u6211\u5148\u53BB\u5FD9\uFF0C\u4FDD\u6301\u806F\u7D61\uFF01","\u6211\u9019\u5C31\u53BB\u627E\u9748\u611F\uFF01","\u6709\u4E8B\u8ACB\u7559\u8A00\uFF0C\u6211\u6703\u5DF2\u8B80\uFF01","\u4F60\u8FFD\u4E0D\u5230\u6211\u7684\uFF0C\u622A\u6B62\u65E5\u4E5F\u4E00\u6A23\uFF01","\u6211\u53BB\u8CB7\u53EF\u6A02\uFF0C\u99AC\u4E0A\u56DE\u4F86\uFF01","\u4EA4\u4EF6\u8DDF\u6211\uFF0C\u4F60\u53EA\u80FD\u8FFD\u5230\u4E00\u500B\uFF01","\u63B0\u63B0\uFF0C\u65B0\u5E74\u5FEB\u6A02\uFF01"],c0=["\u4F86\u4EBA\u554A\uFF0C\u4FDD\u8B77\u6211\uFF01","\u5144\u5F1F\u5011\uFF0C\u64CB\u4F4F\u4ED6\uFF01","\u6211\u6709\u8ACB\u4FDD\u9463\uFF0C\u4F60\u6C92\u60F3\u5230\u5427\uFF01","\u85AA\u6C34\u6211\u51FA\uFF0C\u5FEB\u4E0A\uFF01","\u64CB\u4E94\u5206\u9418\u5C31\u597D\uFF0C\u6211\u53BB\u5BEB\uFF01"],h0=["\u6211\u53EA\u662F\u4F86\u6253\u5DE5\u7684\u3002","\u4ED6\u9084\u6B20\u6211\u4E0A\u500B\u6708\u85AA\u6C34\u3002","\u8001\u95C6\u8AAA\u4ECA\u5929\u53EA\u8981\u7AD9\u8457\u3002","\u5176\u5BE6\u6211\u4E5F\u60F3\u770B\u4ED6\u7684\u81EA\u4ECB\u3002","\u6211\u81EA\u4ECB\u65E9\u5C31\u4EA4\u4E86\u3002","\u4E0B\u73ED\u4E86\uFF0C\u63B0\u63B0\u3002"],u0=["\u9019\u662F\u4EC0\u9EBC\uFF01\u653E\u958B\u6211\uFF01","\u55E1\u55E1\uFF0C\u6211\u5011\u4E0D\u662F\u670B\u53CB\u55CE\uFF01","\u6211\u6700\u597D\u770B\u7684\u6BDB\u90FD\u88AB\u9ECF\u4F4F\u4E86\uFF01","\u9019\u662F\u51B0\u7BB1\u4E0A\u90A3\u6372\u81A0\u5E36\uFF01","\u6211\u88AB\u7D81\u8457\uFF0C\u66F4\u4E0D\u80FD\u6253\u5B57\u4E86\uFF01"],Ld={pop:"\u6211\u525B\u525B\u5403\u592A\u98FD\u4E86\uFF01",hop:"\u7D81\u4F4F\u8173\u53C8\u600E\u6A23\uFF0C\u6211\u6703\u8DF3\uFF01",drill:"\u6211\u5730\u5E95\u4E0B\u6709\u7D04\uFF0C\u5148\u8D70\u4E86\uFF01",roll:"\u6211\u7528\u6EFE\u7684\uFF0C\u8B1D\u8B1D\u4F60\u5E6B\u6211\u6372\u597D\uFF01"},Fa=[["01","\u570D\u5DFE"],["02","Pero"],["03","\u8A60\u73A5"],["04","Scott/\u5A01\u4F51"],["05","\u5C1A"],["06","\u9ED1\u718A"],["07","\u5C0F\u525B"],["08","+N"],["09","\u5289\u798E"],["10","\u8518\u8518"],["11","Quanna"],["12","Mi\xFC"],["13","Jennny"],["14","\u5C0F\u516B"],["15","\u8FB0\u8FB0"],["16","\u7AE3\u4EC1"],["17","\u4ED6\u53E3"],["18","Kelly"],["19","NECO"],["20","\u9F8D\u9F8D"],["21","Joy"],["22","Sabrina"],["23","Hank"],["24","\u55E1\u55E1"],["25","\u514D\u514D"],["26","\u5854\u838E"],["27","Biubiu \u7A57\u69CD"],["28","\u827E\u6817"],["29","\u963F\u5152-R2"],["30","DIYA"]],d0=["\u6211\u7684\u53EF\u6A02\uFF01\uFF01\uFF01","\u4F60\u70B8\u6211\u5DE5\u5EE0\uFF0C\u6211\u66F4\u6C92\u52D5\u529B\u5BEB\u4E86\uFF01","\u9084\u597D\u6211\u53E3\u888B\u9084\u6709\u4E00\u74F6\uFF01","\u90A3\u662F\u6211\u7684\u7CBE\u795E\u7CE7\u98DF\uFF01"],f0=["\u4F60\u71D2\u5C71\uFF1F\u6211\u53EA\u662F\u6C92\u4EA4\u81EA\u4ECB\uFF01","\u597D\u71B1\uFF0C\u6BDB\u90FD\u6372\u8D77\u4F86\u4E86\uFF01","\u706B\u9019\u9EBC\u5927\uFF0C\u6211\u600E\u9EBC\u5C08\u5FC3\u5BEB\uFF01","\u6211\u7684\u7A3F\u5B50\u71D2\u6389\u4E86\uFF01\u771F\u7684\uFF01"],p0=[["\u6B7B\u5783\u573E\uFF0C\u81EA\u4ECB\u54A7\uFF1F","\u4F60\u624D\u5783\u573E\uFF0C\u6211\u5728\u5FD9\u5566\uFF01","\u5FD9\u4E09\u5C0F\uFF0C\u4F60\u5728\u559D\u53EF\u6A02\uFF0C\u5EE2\u7269\uFF01","\u559D\u53EF\u6A02\u4E5F\u662F\u4E00\u7A2E\u6E96\u5099\u597D\u55CE\uFF01"],["\u5EE2\u7269\uFF0C\u8DD1\u4EC0\u9EBC\u8DD1\uFF01","\u5783\u573E\u624D\u7AD9\u8457\u7D66\u4F60\u8FFD\uFF01","\u4E09\u884C\u5B57\u4F60\u5BEB\u4E09\u500B\u79AE\u62DC\uFF0C\u6B7B\u5EE2\u7269\uFF01","\u6211\u5728\u919E\u91C0\uFF0C\u4F60\u61C2\u4E0D\u61C2\uFF01"],["\u6B7B\u5EE2\u7269\uFF0C\u5168\u516C\u53F8\u90FD\u5728\u7B49\u4F60\uFF01","\u90A3\u5C31\u518D\u7B49\u4E00\u4E0B\u554A\uFF0C\u5783\u573E\uFF01","\u7B49\u4E09\u5C0F\uFF0C\u90FD\u8DE8\u5E74\u4E86\uFF01","\u90A3\u6211\u660E\u5E74\u4EA4\uFF0C\u6C92\u6BDB\u75C5\uFF01"],["\u5783\u573E\uFF0C\u8A0A\u606F\u5DF2\u8B80\u662F\u4E0D\u6703\u56DE\u5594\uFF1F","\u6211\u6709\u56DE\u554A\uFF0C\u6211\u56DE\u5728\u5FC3\u88E1\uFF01","\u56DE\u4E09\u5C0F\u5FC3\u88E1\uFF0C\u6B7B\u5783\u573E\uFF01","\u4F60\u81EA\u5DF1\u4E0D\u6703\u611F\u53D7\u5594\uFF0C\u5EE2\u7269\uFF01"],["\u6B7B\u5783\u573E\uFF0C\u4F60\u8EB2\u9019\u88E1\u5E79\u561B\uFF1F","\u4F60\u624D\u5783\u573E\uFF0C\u6211\u5728\u627E\u9748\u611F\uFF01","\u9748\u611F\u5728\u51B0\u7BB1\u88E1\u5594\uFF0C\u5EE2\u7269\uFF1F","\u5C0D\u554A\uFF0C\u9084\u662F\u51B0\u7684\uFF01"],["\u5EE2\u7269\uFF0C\u6211\u5E6B\u4F60\u5BEB\u597D\u4E86\uFF1A\u6211\u662F\u5783\u573E\u3002","\u4F60\u6284\u6211\u8349\u7A3F\u5594\uFF0C\u6B7B\u5EE2\u7269\uFF01","\u4F60\u6709\u8349\u7A3F\u4E09\u5C0F\uFF01","\u6211\u6709\u6A19\u984C\u554A\uFF01\u6A19\u984C\u5C31\u662F\u8349\u7A3F\uFF01"]],m0=["\u660E\u5929\uFF01\u660E\u5929\u4E00\u5B9A\u4EA4\uFF01","\u5BEB\u4E86\uFF01\u5728\u5BEB\u4E86\uFF01\u5783\u573E\u4F60\u5148\u653E\u624B\uFF01","\u597D\u5566\u597D\u5566\uFF01\u5EE2\u7269\u4F60\u5C0F\u529B\u4E00\u9EDE\uFF01","\u6211\u624B\u88AB\u4F60\u6572\u5230\uFF0C\u660E\u5929\u4E0D\u80FD\u6253\u5B57\u4E86\uFF01"],g0=["\u4F60\u6628\u5929\u4E5F\u9019\u6A23\u8B1B\uFF0C\u5783\u573E\uFF01","\u4FE1\u4F60\u6211\u5C31\u662F\u5EE2\u7269\uFF01","\u4F60\u7684\u660E\u5929\u662F\u54EA\u4E00\u5E74\uFF0C\u6B7B\u5783\u573E\uFF01","\u9019\u53E5\u6211\u807D\u4E09\u767E\u6B21\u4E86\uFF0C\u5EE2\u7269\uFF01"],x0="\u5230\u5E95\u4EA4\u4E0D\u4EA4",_0="\u5783\u573E\uFF01\u5EE2\u7269\uFF01\u7D66\u6211\u5BEB\uFF01\u5FEB\uFF01";var ut=n=>document.querySelector(n),Jd=matchMedia("(pointer:coarse)").matches,wM=Jd,Me=(n,t,e)=>Math.min(e,Math.max(t,n)),jt=(n=0,t=0,e=0)=>new D(n,t,e),ye=(n,t)=>n+Math.random()*(t-n),yr=n=>n[Math.random()*n.length|0],Qa="\u6797\u6BD4\u723E",AM="#8a5632",es;try{es=new gh({canvas:ut("canvas"),antialias:!0,powerPreference:"high-performance"})}catch(n){throw document.body.classList.add("nogl"),n}es.toneMapping=xa;es.toneMappingExposure=1.55;var Se=new Wo;Se.fog=new Ho("#0a1720",.02);var Ne=new vn(75,1,.05,3200);Ne.rotation.order="YXZ";Se.add(Ne);var ka=new ha("#86acd0","#2a3a2c",1.7);Se.add(ka);var fo=new pa("#b4d0f2",2.3);fo.position.set(-20,40,-90);Se.add(fo);var ns=new da("#ffedc8",150,60,.62,.8,1.45);ns.position.set(.06,.02,-1.15);Ne.add(ns,ns.target);ns.target.position.set(0,-.02,-2.4);var Xa=new to("#ffb45a",0,16,1.6);Xa.position.set(.2,-.1,-1);Ne.add(Xa);var $n=Hm(Se,wM),Ke=Km(Se),Yn=new to("#fff",0,20,1.4);Se.add(Yn);var qa=Math.min(devicePixelRatio||1,2),y0=Math.min(qa,1.1),ji=qa,Oa=qa;function Ya(){let n=innerWidth,t=innerHeight;es.setPixelRatio(ji),es.setSize(n,t,!1),Ne.aspect=n/t,$n.fly.material.uniforms.uP.value=t*ji*.6,mo=n<t?82:68,Ne.fov=mo,Ne.updateProjectionMatrix(),_s.position.x=n<t?.13:.24,_s.scale.setScalar(n<t?.74:1)}var sn=new Qt,ts=new Qt;Se.add(sn);sn.add(ts);{let n=(p,d={})=>new Je({color:p,roughness:.6,metalness:.4,side:Ge,...d}),t=new H(new Qe(1.7,1.7,9,28,1,!0).rotateX(1.571),n("#4b5450"));t.position.set(0,.2,2.6),ts.add(t);for(let p=0;p<8;p++){let d=new H(new ei(1.62,.06,6,28),n("#6f7a74"));d.position.set(0,.2,-1.7+p*1.15),ts.add(d)}let e=new H(new xe(2.9,.08,9),n("#2e3431"));e.position.set(0,-1.02,2.6),ts.add(e);let i=new H(new xe(2.5,.08,1.7),n("#3a423e"));i.position.set(0,-1.28,-2.6),i.rotation.x=.32,ts.add(i);for(let p of[1,-1]){let d=new H(new xe(.5,.08,7),n("#7a1c18"));d.position.set(p*1.2,-.55,3),ts.add(d);let f=new H(new xe(.09,.02,5),new nn({color:"#c99a2e"}));f.position.set(p*.75,-.97,.2),ts.add(f)}let s=new H(new Vn(.09,12,8),new nn({color:"#ff3b22"}));s.position.set(0,1.62,-1.5),ts.add(s),sn.lamp=s;let r=new Qt,o=n("#39423f"),a=new H(new ds(1.78,15,8,18).rotateX(1.571),o);a.position.z=9;let l=new H(new xe(27,.25,2.8),o);l.position.set(0,1.4,8);let c=new H(new xe(.25,4,2.2),o);c.position.set(0,3,1);let h=new H(new xe(9,.2,1.6),o);h.position.set(0,4.6,.8),r.add(a,l,c,h),[[-13.5,"#ff3020"],[13.5,"#30ff70"]].forEach(([p,d])=>{let f=on(d,3,.9);f.position.set(p,1.4,8),r.add(f)}),r.visible=!1,sn.add(r),sn.out=r}var Kd=new Qt;Se.add(Kd);{let n=Ve(256,128,t=>{for(let e=0;e<46;e++){let i=ye(50,206),s=ye(45,85),r=ye(14,42),o=t.createRadialGradient(i,s,0,i,s,r);o.addColorStop(0,"rgba(255,255,255,.17)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,256,128)}});for(let t=0;t<46;t++){let e=new ui(new jn({map:n,color:"#8ea6bd",transparent:!0,depthWrite:!1,opacity:ye(.3,.6),fog:!1})),i=ye(90,220);e.scale.set(i,i*.42,1),e.position.set(ye(-420,420),ye(215,300),ye(-520,260)),Kd.add(e)}}var xs=new Qt;Ne.add(xs);{let n=new Vn(4.2,20,9,0,6.284,0,1.15),t=n.attributes.position,e=[];for(let o=0;o<t.count;o++){let a=Math.atan2(t.getZ(o),t.getX(o)),l=Math.floor((a+3.1416)/6.2832*10)%2,c=new Ht(l?"#a4201a":"#e2c37c");e.push(c.r,c.g,c.b)}n.setAttribute("color",new $t(e,3));let i=new H(n,new Hn({vertexColors:!0,side:Ge,emissive:"#3a1410",emissiveIntensity:.5}));i.position.y=.9,xs.add(i);let s=[];for(let o=0;o<16;o++){let a=o/16*6.283;s.push(Math.sign(Math.cos(a))*.62,-.5,.05,Math.cos(a)*3.85,2.65,Math.sin(a)*3.85)}let r=new Le;r.setAttribute("position",new $t(s,3)),xs.add(new Yo(r,new tr({color:"#d8cfae"}))),xs.visible=!1}var fi=new Qt;Se.add(fi);{let n=new Je({color:"#20272a",roughness:.5}),t=new H(new Vn(1.3,16,12).scale(1,.95,1.7),n),e=new H(new Qe(.14,.34,4.4,8).rotateX(1.571),n);e.position.z=3.6;let i=new H(new xe(11,.04,.26),n);i.position.y=1.5,fi.add(t,e,i),fi.r=i;let s=new nn({color:"#cfe2ff",transparent:!0,opacity:.055,blending:On,depthWrite:!1,side:Ge,fog:!1}),r=new H(new fs(6,44,24,1,!0).translate(0,-22,0),s);fi.add(r);let o=on("#ff3020",1.6,.9);o.position.z=5.5,fi.add(o),fi.c=r}var ii=[{n:"\u624B\u69CD",d:12,mag:12,cd:.2,rl:1.1,sp:.008,rc:.022,z:1.35},{n:"\u9730\u5F48\u69CD",d:8,mag:6,cd:.8,rl:1.9,sp:.055,rc:.075,pel:9,z:1.25},{n:"\u6B65\u69CD",d:20,mag:30,cd:.115,rl:1.7,sp:.011,rc:.017,auto:1,z:3.2,scope:1},{n:"\u6B66\u58EB\u5200",d:34,cd:.42,melee:1,z:1.1},{n:"\u6A5F\u69CD",d:15,mag:999,cd:.085,rl:1,sp:.012,rc:.006,auto:1,z:1.7}],_s=new Qt;Ne.add(_s);var pi=(()=>{let n=new Je({color:"#23272a",roughness:.38,metalness:.75}),t=new Je({color:"#6b3f20",roughness:.6}),e=new Je({color:"#c9a45a",roughness:.3,metalness:.8}),i=new Je({color:"#16130f",roughness:.8}),s=new Je({map:Ve(256,64,u=>{u.fillStyle="#f4c20d",u.fillRect(0,0,256,64),u.fillStyle="#14100a";for(let x of[52,180])u.fillRect(x,0,24,64)}),roughness:.55}),r=(u,x,m,g,y,w,v,A,b=0)=>{let _=new H(new xe(w,v,A),x);return _.position.set(m,g,y),_.rotation.x=b,u.add(_),_},o=(u,x,m,g,y,w,v)=>{let A=new H(new Qe(w,w,v,14).rotateX(1.571),x);return A.position.set(m,g,y),u.add(A),A},a=(u,x,m,g,y=1)=>{let w=new H(new Vn(.052,14,10).scale(1,.85,1.25),i);w.position.set(x,m,g);let v=new H(new Qe(.036,.046,.42,14).rotateX(1.05),s);v.position.set(x+y*.03,m-.115,g+.2),u.add(w,v);for(let A=0;A<4;A++){let b=new H(new ds(.012,.045,3,6).rotateZ(1.571),i);b.position.set(x-y*.03,m+.028-A*.02,g-.03),u.add(b)}},l=new Qt;r(l,n,0,0,-.08,.042,.05,.26),r(l,n,0,-.035,-.05,.036,.03,.2),r(l,t,0,-.105,.035,.038,.14,.055,.25),r(l,e,0,.03,-.19,.008,.014,.012),o(l,n,0,.002,-.215,.012,.03),a(l,0,-.1,.05),l.tip=-.24;let c=new Qt;o(c,n,0,.015,-.36,.019,.62),o(c,n,0,-.027,-.32,.018,.5),r(c,t,0,-.03,-.28,.056,.056,.2),r(c,n,0,-.005,0,.05,.08,.2),r(c,t,0,-.05,.2,.044,.09,.26,-.18),r(c,e,0,.04,-.66,.008,.012,.01),a(c,0,-.07,.07),a(c,-.01,-.065,-.28,-1),c.tip=-.68;let h=new Qt;r(h,n,0,0,-.05,.05,.075,.34),o(h,n,0,.008,-.42,.013,.42),r(h,t,0,-.004,-.3,.05,.055,.22),r(h,n,0,-.1,-.08,.034,.15,.065,-.22),r(h,t,0,-.075,.09,.036,.12,.05,.35),r(h,t,0,-.03,.24,.042,.085,.24,-.08),o(h,n,0,.078,-.05,.024,.2),o(h,e,0,.078,-.155,.027,.014),r(h,n,0,.05,-.05,.014,.03,.08),a(h,0,-.075,.11),a(h,-.01,-.05,-.28,-1),h.tip=-.64;let p=new Qt,d=new Je({color:"#eef3f7",roughness:.12,metalness:.95,emissive:"#5a6670",emissiveIntensity:.35});{let x=[],m=[];for(let y=0;y<=14;y++){let w=y/14,v=-.1-w*.95,A=w*w*.11,b=.034*(1-Math.pow(w,14));if(x.push(.004,A,v,-.004,A,v,0,A-b,v),y<14){let _=y*3;for(let[S,L]of[[0,1],[1,2],[2,0]])m.push(_+S,_+L,_+S+3,_+L,_+L+3,_+S+3)}}let g=new Le;g.setAttribute("position",new $t(x,3)),g.setIndex(m),g.computeVertexNormals(),d.side=Ge,p.add(new H(g,d))}o(p,e,0,-.015,-.09,.045,.012);{let u=new H(new Qe(.019,.021,.3,12).rotateX(1.571),new Je({map:Ve(64,128,x=>{x.fillStyle="#14100a",x.fillRect(0,0,64,128),x.fillStyle="#ffd21f";for(let m=0;m<6;m++)for(let g of[0,32])x.beginPath(),x.moveTo(g+16,m*22),x.lineTo(g+25,m*22+11),x.lineTo(g+16,m*22+22),x.lineTo(g+7,m*22+11),x.fill()}),roughness:.7}));u.position.set(0,-.015,.07),p.add(u)}a(p,0,-.03,.02),a(p,0,-.03,.15,-1),p.tip=-.9;let f=new Qt;for(let u=0;u<6;u++){let x=o(f,n,Math.cos(u*1.047)*.03,Math.sin(u*1.047)*.03,-.5,.011,.62)}o(f,e,0,0,-.78,.05,.03),o(f,n,0,0,-.22,.052,.04),r(f,n,0,0,-.05,.13,.13,.3),r(f,e,.1,-.02,-.05,.08,.1,.16);for(let u of[1,-1])r(f,t,u*.07,-.02,.16,.03,.12,.04,.3),a(f,u*.075,-.03,.17,u);return f.tip=-.84,f.r=f.children.slice(0,6),[l,c,h,p,f].forEach(u=>{u.visible=!1,_s.add(u),u.traverse(x=>{x.isMesh&&(x.renderOrder=3)})}),[l,c,h,p,f]})(),pr=on("#ffd890",.5,1);pr.visible=!1;_s.add(pr);var Ih=[...Array(84)].map(()=>{let n=on("#fff",1,1);return n.visible=!1,Se.add(n),n.v=jt(),n.t=0,n}),EM=0;function Ye(n,t,e,i={}){for(let s=0;s<e;s++){let r=Ih[EM++%Ih.length];r.visible=!0,r.material.color.set(t),r.material.blending=i.solid?Vi:On,r.position.copy(n).add(jt(ye(-1,1),ye(-1,1),ye(-1,1)).multiplyScalar(i.r||.1)),r.v.set(ye(-1,1),ye(-.3,1),ye(-1,1)).multiplyScalar(i.v||2),i.dir&&r.v.add(i.dir),r.g=i.g??-5,r.l=r.t=ye(.6,1)*(i.t||.5),r.k=i.s||.2,r.w=i.grow||0,r.o=i.o||.9}}var ys=new Zr(new Le().setFromPoints([jt(),jt()]),new tr({color:"#ffd58a",transparent:!0,blending:On}));ys.frustumCulled=!1;ys.visible=!1;Se.add(ys);var RM=Ve(8,128,n=>{let t=n.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(1,"rgba(255,255,255,.75)"),n.fillStyle=t,n.fillRect(0,0,8,128)}),Hd={4:"\u5C01\u9396\u81A0\u5E36",5:"\u624B\u69B4\u5F48",6:"\u6C7D\u6CB9\u5F48"};function gr(n,t,e){if(e===3)return CM(n,t);let i=new Qt,s=new H(new xe(1,.6,.66),new Je({map:Ve(256,160,a=>{a.fillStyle="#7d1a15",a.fillRect(0,0,256,160),a.strokeStyle="#e2c37c",a.lineWidth=10,a.strokeRect(8,8,240,144),a.fillStyle="#ecd6a0",a.font=`900 ${Hd[e]?48:56}px "Noto Serif TC",serif`,a.textAlign="center",a.fillText(Hd[e]||ii[e].n,128,100)}),roughness:.6}));s.position.y=.3;let r=new H(new Qe(.35,.35,15,14,1,!0),new nn({map:RM,color:"#ffc968",transparent:!0,opacity:.5,blending:On,depthWrite:!1,side:Ge,fog:!1}));r.position.y=7.5;let o=on("#ffc968",3.2,.35);return o.position.y=.6,i.add(s,r,o),i.position.set(n,we(n,t)-.03,t),i.rotation.y=ye(0,6),Se.add(i),{g:i,x:n,z:t,k:e}}function CM(n,t){let e=new Qt,i=new H(new nr(.62,1),new Hn({color:"#69716b"}));i.scale.y=.6,i.position.y=.12;let s=pi[3].children[0].clone(),r=new Qt;r.add(s,pi[3].children[1].clone(),pi[3].children[2].clone()),r.rotation.x=-1.571+.12,r.position.y=1.25,r.scale.setScalar(1.15);let o=on("#ffe680",2.2,.4);o.position.y=1.1;let a=new ln;return e.add(i,a,o,r),r.traverse(l=>l.renderOrder=0),e.position.set(n,we(n,t),t),Se.add(e),{g:e,x:n,z:t,k:3,h:r}}var Gn=[],Rt=Pa(AM,{shells:Jd?11:14}),Wa=new H(new Ps(.95,20).rotateX(-1.571),new nn({map:wd(),color:"#000",transparent:!0,opacity:.65,depthWrite:!1}));Se.add(Rt.B,Wa);var wh={},IM=[["#4a4a4e","#a9a49b"],["#6d4a30","#b98f60"],["#2b2624","#7d5f43"],["#8a6b45","#d8bd8c"]],xi=IM.map(([n,t])=>{let e=Pa(n,{suit:1,shades:1,noGlass:1,muz:t});return e.B.scale.setScalar(.86),e.B.visible=!1,Se.add(e.B),{b:e,p:jt(),st:"off",t:0,hp:0,cd:0,r:0,v:jt()}}),Fe=Xm();Fe.visible=!1;Se.add(Fe);var P0=$m(),Pn=Jm(P0);Pn.visible=!1;Rt.B.add(Pn);var si=new H(new mn(1,1).rotateY(1.571),P0);si.frustumCulled=!1;si.visible=!1;Se.add(si);var v0={fish:["\u6293\u9B5A","\u4ED6\u6709\u6642\u9593\u6293\u9B5A\uFF0C\u6C92\u6642\u9593\u4EA4\u4ECB\u7D39\u3002"],board:["\u8DDF\u670B\u53CB\u73A9\u672C","\u4ED6\u6709\u6642\u9593\u73A9\u672C\uFF0C\u6C92\u6642\u9593\u4EA4\u4ECB\u7D39\u3002"],cola:["\u8EBA\u8457\u559D\u53EF\u6A02","\u4ED6\u6709\u6642\u9593\u8EBA\u8457\uFF0C\u6C92\u6642\u9593\u4EA4\u4ECB\u7D39\u3002"],phone:["\u6ED1\u624B\u6A5F","\u8A0A\u606F\u4ED6\u90FD\u770B\u5230\u4E86\uFF0C\u5C31\u662F\u4E0D\u56DE\u3002"],pizza:["\u5403\u62AB\u85A9","\u4ED6\u6709\u6642\u9593\u5403\u62AB\u85A9\uFF0C\u6C92\u6642\u9593\u4EA4\u4ECB\u7D39\u3002"],fridge:["\u958B\u51B0\u7BB1\u62FF\u53EF\u6A02","\u51B0\u7BB1\u90FD\u5C01\u4E86\uFF0C\u4ED6\u9084\u662F\u6253\u5F97\u958B\u3002"],sing:["\u958B\u6F14\u5531\u6703","\u4ED6\u5531\u5F97\u51FA\u6574\u9996\u6B4C\uFF0C\u5BEB\u4E0D\u51FA\u4E00\u53E5\u4ECB\u7D39\u3002"],game:["\u6253\u96FB\u52D5","\u7B49\u7D1A 99\uFF0C\u81EA\u4ECB\u9032\u5EA6 0\u3002"],bath:["\u6CE1\u6FA1","\u4ED6\u6709\u6642\u9593\u6CE1\u6FA1\uFF0C\u6C92\u6642\u9593\u4EA4\u4ECB\u7D39\u3002"],dance:["\u62CD\u8DF3\u821E\u5F71\u7247","\u4ED6\u6709\u6642\u9593\u62CD\u5F71\u7247\uFF0C\u6C92\u6642\u9593\u62CD\u81EA\u4ECB\u7167\u3002"],sleep:["\u51AC\u7720","\u4ECA\u5929\u8DE8\u5E74\uFF0C\u4ED6\u5728\u7761\u89BA\u3002"],gym:["\u8209\u91CD","\u8209\u5F97\u8D77\u4E00\u767E\u516C\u65A4\uFF0C\u8209\u4E0D\u8D77\u4E00\u652F\u7B46\u3002"]},P={},mo=70,W=jt(),Ie=jt(),Be=0,Li=0,Ba=0,po=0,he="title",di=0,Zn=!1,Ga=70,qn={},xo={x:0,y:0},gi=!1,go=!1,Ch=n=>{n=[...n];for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n},Nd=[];function PM(){let n=Ch(Object.keys(Ke)).sort((i,s)=>Nd.includes(i)-Nd.includes(s)),t=Ch(n.slice(0,6)),e=Ch(Ia);Nd=t;for(let i in Ke)Ke[i].on=0,Ke[i].g.visible=!1;return t.forEach((i,s)=>{if(i==="fish"){let r=yr(bd);Ke.fish.put(Xn(r),r)}else Ke[i].put(e[s][0],e[s][1],ye(0,6.283))}),t}function L0(){Nh=0,yo.visible=!1,ut("#cr").className="",ut("#fd").className="",Rt.B.rotation.order=ke.B.rotation.order="XYZ",xi.forEach(n=>{n.st="off",n.b.B.visible=!1}),Fe.visible=si.visible=Pn.visible=!1,Rt.B.scale.setScalar(1),ut("#call").hidden=!0,P={slots:[null,null,null,null,null],cur:-1,cd:0,rl:0,shots:0,hits:0,head:0,dmg:0,found:0,excuse:[],colas:0,t:0,order:PM(),men:0,tape:0,cap:0,shake:0},Gn.forEach(n=>Se.remove(n.g)),Gn=[],pi.forEach(n=>n.visible=!1),zM(),Uh(0),Rt.B.visible=!0,ut("#slots").innerHTML="",_r()}function Qd(n){Object.values(wh).forEach(t=>t.forEach(e=>e.visible=!1)),wh[n]||(wh[n]=Object.entries((Ke[n]||{}).prop||{}).map(([t,e])=>((Rt[t].hand||Rt[t]).add(e),e))),wh[n].forEach(t=>t.visible=!0)}var E={k:"fish",st:"idle",t:0,hp:100,p:jt(),r:0};function Uh(n){let t=P.order[n],e=Ke[t];Object.assign(E,{k:t,st:"idle",t:0,hp:100,seen:!1,i:n}),E.p.copy(e.bear),E.r=e.face,Qd(t);let[i,s]=e.light;Yn.color.set(i),Yn.base=s*.95,Yn.position.copy(e.lamp),Pn.visible=!1,Rt.B.scale.setScalar(1),Rt.rest(),Rt.B.position.copy(E.p),Rt.B.rotation.set(0,E.r,0)}var vs=()=>{let n=E.p.distanceTo(W),t=Math.atan2(E.p.x-W.x,-(E.p.z-W.z))+Be;return[Me(1.15-n/46,0,1),Math.sin(t)*.8]},Ph=0,ja=(n,t,e=3.2)=>{let i=ut("#sub");i.innerHTML=n?`<b>${n}</b>${t}`:t,i.className="hud on"+(n?" say":""),Ph=e},je=(n,t,e=3.4)=>{let i=ut("#toast");i.innerHTML=`<b>${n}</b>${t?`<span>${t}</span>`:""}`,i.className="hud on",clearTimeout(je.t),je.t=setTimeout(()=>i.className="hud",e*1e3)};function kn(n,t){ja(Qa,"\u300C"+n+"\u300D",3.4);let[e,i]=vs();se.talk(Math.max(.35,e),i,Math.min(12,n.length)),t&&!P.excuse.includes(n)&&P.excuse.push(n)}function tl(n){E.st==="idle"&&(E.st="alert",E.t=0,P.found++,se.alert(),se.growl(.7,vs()[1]),je("\u4ED6\u767C\u73FE\u4F60\u4E86\uFF0C\u5FEB\u958B\u69CD\uFF01"),kn(_i(o0[E.k]),1),ut("#hp").classList.add("on"),Hs.visible=!0)}var Hs=new ui(new jn({map:Ve(64,96,n=>{n.fillStyle="#ffd24d",n.strokeStyle="#5a0d08",n.lineWidth=8,n.font="900 88px sans-serif",n.textAlign="center",n.strokeText("!",32,80),n.fillText("!",32,80)}),depthWrite:!1,transparent:!0}));Hs.scale.set(.5,.75,1);Hs.visible=!1;Se.add(Hs);var Va=new Set;try{Va=new Set(JSON.parse(localStorage.getItem("mg-hunt-told")||"[]"))}catch{}var _i=n=>{let t=n.filter(i=>!Va.has(i));t.length||(n.forEach(i=>Va.delete(i)),t=n);let e=yr(t);Va.add(e);try{localStorage.setItem("mg-hunt-told",JSON.stringify([...Va]))}catch{}return e},M0=()=>_i(a0);function N0(){Ua(2),E.st="run",E.t=0,E.said=E.drank=E.slow=0,Qd("none");let n=Math.atan2(E.p.x-W.x,E.p.z-W.z);E.dir=n+ye(-.5,.5),E.y0=0}function mi(){E.st="rocket",E.t=E.fz=0,P.colas++,Hs.visible=!1;let n=vs()[1];se.gulp(.9,n),je("\u4ED6\u704C\u4E86\u4E00\u53E3\u53EF\u6A02\uFF0C\u9AD4\u529B\u5168\u6EFF",""),E.hp=100,mi.c||(mi.c=Ji(),Rt.aR.hand.add(mi.c),mi.c.position.set(0,-.05,.05)),mi.c.visible=!0}function LM(){let n=vs();se.poof(.9,n[1]),Ye(E.p.clone().add(jt(0,1,0)),"#b9c4cc",22,{solid:1,r:.8,v:1.6,g:.4,t:1.9,s:1.7,grow:2,o:.55}),jd()}function jd(){xi.forEach(n=>{n.st==="on"&&(n.st="off",n.b.B.visible=!1,Ye(n.p.clone().add(jt(0,1,0)),"#b9c4cc",7,{solid:1,r:.5,v:1.3,g:.4,t:1.2,s:1.1,grow:1.5,o:.5}))}),Za(),Ua(1),E.st="gone",E.t=0,Rt.B.visible=!1,Hs.visible=!1,mi.c&&(mi.c.visible=!1),ut("#hp").classList.remove("on"),P.excuse.length,P.found>=P.order.length?E.last=1:je(`\u4ED6\u53C8\u9003\u8D70\u4E86\uFF08\u7B2C ${P.found} \u6B21\uFF09`,"\u8DDF\u8457\u4E0A\u65B9\u7684\u718A\u638C\uFF0C\u53BB\u4E0B\u4E00\u500B\u5730\u65B9\u627E\u4ED6\u3002",4)}function NM(n){let t=Ke[E.k],e=Math.hypot(E.p.x-W.x,E.p.z-W.z);E.t+=n;let i=Rt.B;for(let o of P.order){let a=Math.hypot(Ke[o].x-W.x,Ke[o].z-W.z)<58;Ke[o].g.visible=a,a&&Ke[o].amb&&Ke[o].amb(Ce.value,E.k===o&&E.st==="idle")}let s=E.st==="idle"||E.st==="alert";if(!s&&E.st!=="gone"&&(Yn.color.set("#ffe9c8"),Yn.base=E.st==="run"?9:E.st==="rocket"?15:7,Yn.position.set(i.position.x+(W.x-E.p.x)*.12,i.position.y+2.7,i.position.z+(W.z-E.p.z)*.12)),Yn.intensity+=((Yn.base||0)*(t.flick?.85+.15*Math.sin(Ce.value*17)*Math.sin(Ce.value*7):1)-Yn.intensity)*.3,s)i.position.copy(E.p),i.rotation.y=E.r,t.pose(Rt,Ce.value),E.st==="idle"?(iS(n),he==="play"&&P.t>1&&(!E.seen&&e<26&&Math.abs(Ni(Math.atan2(E.p.x-W.x,-(E.p.z-W.z))+Be))<.5&&(E.seen=1,se.pick(),je(`\u767C\u73FE${Qa}\uFF1A${v0[E.k][0]}`,v0[E.k][1],4.5)),e<8.5&&tl())):(Hs.position.set(E.p.x,E.p.y+2.75,E.p.z),Rt.head.rotation.y=Me(Ni(Math.atan2(W.x-E.p.x,W.z-E.p.z)-E.r),-1.2,1.2),E.t>1.5&&(Hs.visible=!1,N0(),P.found>1&&!P.hel.fly&&D0()));else if(E.st==="run"){E.slow=(E.slow||0)-n;let o=E.t<.4?3:E.slow>0?3.2:7.9,a=E.dir+Math.sin(E.t*2.1)*.55,l=ie-7;E.p.x>l&&(a=-1.571),E.p.x<-l&&(a=1.571),E.p.z>l&&(a=3.1416),E.p.z<-l&&(a=0),Math.max(Math.abs(E.p.x),Math.abs(E.p.z))>l&&(E.dir=a),E.r+=Ni(a-E.r)*Math.min(1,n*7),E.p.x+=Math.sin(E.r)*o*n,E.p.z+=Math.cos(E.r)*o*n,Ss(E.p,.55);let c=Math.max(we(E.p.x,E.p.z),cn-.5);if(E.p.y+=(c-E.p.y)*Math.min(1,n*14),Rt.run(E.t),i.position.copy(E.p),i.rotation.y=E.r,E.stp=(E.stp||0)+n,E.stp>.21){E.stp=0;let[h,p]=vs();c<cn-.2&&se.splash(h,p),Ye(E.p.clone(),c<cn?"#9fc4d8":"#4c4a3a",2,{solid:1,r:.2,v:1.2,t:.5,s:.35,o:.4,g:-1})}!E.said&&E.t>1.6&&(E.said=1,kn(M0(),1)),E.said===1&&E.t>5.4&&(E.said=2,kn(M0(),1)),E.hp<=8&&E.t<9.5?(E.hp=100,E.drank=1,E.slow=1,P.colas++,se.gulp(.9,vs()[1]),je("\u4ED6\u704C\u4E86\u4E00\u53E3\u53EF\u6A02\uFF0C\u9AD4\u529B\u5168\u6EFF","",2)):!P.gg&&(E.hp<=8||E.t>(P.hel.fly?20:11.5)||e>(P.hel.fly?85:46))&&(P.found>=P.order.length||E.drank||E.hp<=8?mi():(kn(_i(Pd)),LM()))}else if(E.st==="rocket")if(Rt.rest(),E.t<1.3)Rt.aR.rotation.set(-2.15,0,.35),Rt.head.rotation.x=-.45,Rt.torso.rotation.x=-.12,i.position.x=E.p.x+Math.sin(E.t*50)*.02*E.t;else{let o=E.t-1.3;E.fz||(E.fz=1,se.fizz(.9,vs()[1]),kn(_i(Pd),1));let a=o*o*7+o*2;i.position.set(E.p.x+Math.sin(o*5)*.4*o,E.p.y+a,E.p.z),i.rotation.y=E.r+o*4,Rt.aL.rotation.set(-3,0,.3),Rt.aR.rotation.set(-3,0,-.3),Rt.lL.rotation.x=Math.sin(o*20)*.3,Rt.lR.rotation.x=-Math.sin(o*20)*.3,Ye(i.position.clone().add(jt(0,.1,0)),yr(["#f3e2c4","#b8753a","#ffffff"]),2,{solid:1,r:.18,v:1.6,dir:jt(0,-7,0),g:-3,t:1.1,s:.75,grow:1.4,o:.85}),o>3.4&&(E.fz=0,jd())}else if(E.st==="tied"||E.st==="free")FM(n);else if(E.st==="down")$M();else{if(E.st==="caught")return jM();if(E.st==="gone"){if(E.last)E.t>1.6&&(E.last=0,of());else if(E.t>2.2&&he==="play"){let o=P.found;Uh(o),i.visible=!0}}}let r=Math.max(we(i.position.x,i.position.z),cn)+.05;Wa.visible=i.visible&&E.k!=="cola"||E.st==="run"||E.st==="tied",Wa.position.set(i.position.x,r,i.position.z),Wa.material.opacity=.6*Me(1-(i.position.y-r)/8,0,1)}function D0(){let n=Math.min(4,P.found);kn(_i(c0),1),je("\u9ED1\u8863\u4EBA\u4F86\u4E86","\u6253\u5012\u4ED6\u5011\uFF0C\u6216\u7E5E\u904E\u53BB\u8FFD\u6BD4\u723E\u3002",2.6),xi.slice(0,n).forEach((t,e)=>{let i=Math.atan2(W.x-E.p.x,W.z-E.p.z)+(e-(n-1)/2)*.75;t.p.set(E.p.x+Math.sin(i)*3.4,0,E.p.z+Math.cos(i)*3.4),Ss(t.p,.5),t.p.y=Math.max(we(t.p.x,t.p.z),cn-.5),Object.assign(t,{st:"on",t:-e*.12,hp:34,cd:.6,r:i}),t.v.set(0,0,0),t.b.B.visible=!0,t.b.B.rotation.set(0,i,0),Ye(t.p.clone().add(jt(0,1,0)),"#3a3f45",6,{solid:1,r:.4,v:1.6,g:.4,t:.8,s:1,grow:1.6,o:.6})})}function DM(n){xi.forEach((t,e)=>{if(t.st==="off")return;t.t+=n;let i=t.b.B;if(t.st==="on"){let s=W.x-t.p.x,r=W.z-t.p.z,o=P.hel.fly?99:Math.hypot(s,r);t.r+=Ni(Math.atan2(s,r)-t.r)*Math.min(1,n*6),t.cd-=n;let a=o>2.2?5.7:0;if(t.p.x+=Math.sin(t.r)*a*n,t.p.z+=Math.cos(t.r)*a*n,xi.forEach(l=>{if(l!==t&&l.st==="on"){let c=t.p.x-l.p.x,h=t.p.z-l.p.z,p=Math.hypot(c,h);p<1.1&&p>.01&&(t.p.x+=c/p*n*2.4,t.p.z+=h/p*n*2.4)}}),Ss(t.p,.5),t.p.y+=(Math.max(we(t.p.x,t.p.z),cn-.5)-t.p.y)*Math.min(1,n*14),a?t.b.run(t.t):t.b.rest(),o<2.6){let l=Math.max(0,t.cd);t.b.aR.rotation.set(-1.5-Math.sin(Math.min(1,l*2)*3.14)*1.2,0,.2),t.cd<=0&&(t.cd=1.5,P.shake=.5,P.stun=.55,Ie.x+=s/(o||1)*13,Ie.z+=r/(o||1)*13,se.land())}i.position.copy(t.p),i.rotation.set(0,t.r,0),t.t>16&&(t.st="off",i.visible=!1)}else{let s=Math.min(1,t.t/.4);i.rotation.x=-1.5*s*s,i.position.y=t.p.y+Math.sin(s*3.14)*.5+.25*s,t.t>1.5&&(t.st="off",i.visible=!1,Ye(t.p.clone().add(jt(0,.4,0)),"#8d969c",5,{solid:1,r:.5,v:1.2,g:.4,t:.8,s:.9,grow:1.4,o:.5}))}})}var U0=()=>he==="play"&&P.tape>0&&(E.st==="run"||E.st==="alert")&&!P.bee&&!P.gg&&!P.hel.fly&&Math.hypot(E.p.x-W.x,E.p.z-W.z)<26;function Za(){let n=ut("#call");n.hidden=!(P.tape>0),n.classList.toggle("on",!!U0())}function tf(){if(!(!(P.tape>0)||P.bee)){if(!U0())return je("\u9084\u592A\u9060","\u7B49\u4ED6\u9003\u8DD1\u6642\uFF0C\u9760\u8FD1\u4E00\u9EDE\u518D\u53EB\u55E1\u55E1\u3002",2.4);P.tape--,P.bee={t:0,st:"in"},Fe.visible=!0,Fe.position.set(W.x+Math.sin(Be+1.2)*9,W.y+7,W.z+Math.cos(Be+1.2)*9),je("\u55E1\u55E1\u4F86\u4E86","\u62C9\u597D\u81A0\u5E36\uFF0C\u6211\u5011\u4E00\u8D77\u6346\u4F4F\u4ED6\u3002",3),Za(),E.slow=9}}function UM(n){let t=P.bee;if(!t)return;t.t+=n,Fe.flap(Ce.value),hn("buzz",Me(.5-Fe.position.distanceTo(W)*.012,.1,.5));let e=mr.set(Rt.B.position.x,Rt.B.position.y+1.2,Rt.B.position.z);if(t.st==="in"){let i=Fe.position.distanceTo(e);t.a=Math.atan2(Fe.position.x-e.x,Fe.position.z-e.z),Fe.position.addScaledVector(jt().copy(e).sub(Fe.position).normalize(),Math.min(i,n*Math.max(13,i*1.6))),Fe.lookAt(e),si.visible=!0,(i<1.9||t.t>4)&&(t.st="wrap",t.t=0,F0())}else if(t.st==="wrap"){let i=Math.min(1,t.t/2.1),s=t.a+i*6.283*4.5;Fe.position.set(e.x+Math.sin(s)*1.75,e.y-.75+i*1.5,e.z+Math.cos(s)*1.75),Fe.rotation.set(0,s+1.571,0),Pn.draw(i),i>=1&&(t.st="hold",t.t=0,se.pick())}else if(t.st==="hold"){let i=t.a+t.t*1.4;Fe.position.lerp(mr.clone().add(jt(Math.sin(i)*2,1.35+Math.sin(Ce.value*3)*.12,Math.cos(i)*2)),Math.min(1,n*4)),Fe.lookAt(W),E.st!=="tied"&&(t.st="out",t.t=0,si.visible=!1)}else Fe.position.y+=n*(1+t.t*6),Fe.position.x+=n*3,t.t>2&&(Fe.visible=!1,P.bee=null,hn("buzz",0),Za());if(si.visible){let i=mr.set(-.16,-.26,-.7).applyMatrix4(Ne.matrixWorld).clone(),s=t.st==="in"||t.st==="wrap"?Fe.position:jt(Rt.B.position.x,Rt.B.position.y+1.3,Rt.B.position.z);si.position.copy(i).lerp(s,.5),si.lookAt(s),si.scale.set(1,.13,i.distanceTo(s))}}function F0(){E.st="tied",E.t=0,E.hp=100,Pn.visible=!0,Pn.draw(0),kn(_i(u0),1),ut("#hp").classList.add("on"),je("\u6346\u4F4F\u4E86\uFF01","\u8D81\u73FE\u5728\uFF0C\u76E1\u91CF\u6253\u3002",2.6)}function FM(n){let t=Rt.B;if(E.st==="tied"){Rt.rest(),Rt.aL.rotation.set(.1,0,-.06),Rt.aR.rotation.set(.1,0,.06);let r=Math.sin(E.t*9);if(Rt.torso.rotation.z=r*.08,Rt.head.rotation.set(-.1,Math.sin(E.t*6)*.4,0),Rt.jaw.scale.setScalar(.8),E.r+=Ni(Math.atan2(W.x-E.p.x,W.z-E.p.z)-E.r)*n*3,E.p.y=Math.max(we(E.p.x,E.p.z),cn-.5),t.position.set(E.p.x,E.p.y+Math.abs(Math.sin(E.t*7))*.12,E.p.z),t.rotation.set(0,E.r,r*.05),E.hp<12&&(E.hp=12),E.t>7.2&&rf())Pn.visible=si.visible=!1,E.st="run",E.t=2.1,E.dir=E.r,P.bee&&(P.bee=null,Fe.visible=!1,hn("buzz",0));else if(E.t>7.2){E.st="free",E.t=0,E.how=yr(Object.keys(Ld)),kn(Ld[E.how],1),si.visible=!1;let o=Math.atan2(E.p.x-W.x,E.p.z-W.z)+ye(-.6,.6);E.dir=o}return}let e=E.t,i=E.p.y,s=2.6;if(E.how==="pop"){let r=Math.min(1,e/1.2);Rt.rest(),Rt.aL.rotation.z=.2+r*1.1,Rt.aR.rotation.z=-.2-r*1.1;let o=e<1.2?1+r*r*.75+Math.sin(e*40)*.02:Math.max(1,1.75-(e-1.2)*4);if(t.scale.set(o,1+(o-1)*.35,o),e>=1.2&&Pn.visible&&(Pn.visible=!1,se.poof(1,0),Ye(E.p.clone().add(jt(0,1.2,0)),"#ffd21f",22,{solid:1,r:.6,v:6,g:-7,t:1.4,s:.3})),e>1.7){t.scale.setScalar(1),E.st="run",E.t=6,E.drank=1,E.said=2,E.hp=60;return}return}if(E.how==="hop"){let o=Math.floor(e/.62),a=e%.62/.62,l=1.2+o*2.3;E.p.x+=Math.sin(E.dir)*n*(4+o*5),E.p.z+=Math.cos(E.dir)*n*(4+o*5),t.position.set(E.p.x,Math.max(i,we(E.p.x,E.p.z))+Math.sin(a*3.14)*l,E.p.z),t.rotation.set(0,E.dir,0),t.scale.set(1,a<.12||a>.9?.75:1.1,1),a<n/.62*1.5&&se.land(),s=3.1}else if(E.how==="drill"){let r=Math.max(0,e-.6);t.rotation.y=E.r+e*e*14,t.position.set(E.p.x,i-r*r*.95,E.p.z),e>.4&&Ye(E.p.clone().add(jt(0,.1,0)),"#5a4a32",2,{solid:1,r:.6,v:3.4,g:-9,t:.8,s:.4}),E.fz||(E.fz=1,se.growl(.8,0)),s=2.5}else{let r=Math.min(1,e/.45);E.rl=(E.rl||0)+n*(e>.45?11:0);let o=e>.45?3+e*8:0;E.p.x+=Math.sin(E.dir)*o*n,E.p.z+=Math.cos(E.dir)*o*n,Ss(E.p,.8),E.p.y=Math.max(we(E.p.x,E.p.z),cn-.4),t.rotation.set(0,E.dir+1.571,0),Rt.hip.rotation.set(0,0,0),t.rotation.order="YXZ",t.rotation.z=1.571*r,t.rotation.x=0,Rt.hip.rotation.y=E.rl,t.position.set(E.p.x+Math.cos(t.rotation.y)*1.2*r,E.p.y+.55*r,E.p.z-Math.sin(t.rotation.y)*1.2*r),Pn.rotation.y=E.rl,Math.random()<.4&&Ye(E.p.clone(),"#5a4a32",1,{solid:1,r:.4,v:1.6,t:.6,s:.45,o:.5}),s=2.9}e>s&&(t.rotation.set(0,0,0),t.scale.setScalar(1),Pn.rotation.y=0,Pn.visible=!1,E.rl=E.fz=0,E.how!=="drill"&&Ye(t.position.clone().add(jt(0,1,0)),"#b9c4cc",12,{solid:1,r:.6,v:1.6,g:.4,t:1.3,s:1.3,grow:1.6,o:.5}),jd())}var zn=Ym();zn.visible=!1;Se.add(zn);var Oe=Zm();Oe.visible=!1;Se.add(Oe);var $a=[],ke=Pa("#f3d3bd",{man:1,suit:1,shells:1}),OM=qm(),O0=Ad("\u5C0F\u525B");ke.aR.hand.add(OM);O0.position.y=2.55;ke.B.add(O0);ke.B.visible=!1;Se.add(ke.B);var _o=Ad("\u6BD4\u723E"),Ms=on("#ff7a2a",3.4,.75);_o.position.y=3;Ms.position.y=1.2;Ms.material.depthTest=!1;Ms.renderOrder=3;Rt.B.add(_o,Ms);_o.visible=Ms.visible=!1;var Ja=[...Array(4)].map((n,t)=>{let e=new Qt,i=new H(new Vn(.11,14,10).scale(1,1.25,1),new Je({color:"#39482c",roughness:.55})),s=new H(new Qe(.035,.045,.09,10).translate(0,.16,0),new Je({color:"#c9a45a",metalness:.8,roughness:.3})),r=new H(new Qe(.05,.08,.3,12),new Je({color:"#3f7a3a",roughness:.15,transparent:!0,opacity:.85})),o=on("#ff9a3a",.75,.95);o.position.y=.24;let a=new Qt,l=new Qt;return a.add(i,s),l.add(r,o),e.add(a,l),e.visible=!1,Se.add(e),{g:e,a,c:l,v:jt(),t:0,on:0}}),BM=(n,t,e,i)=>{let s,r;for(let a=0;a<90&&(s=Me(t+ye(-i,i),-ie+8,ie-8),r=Me(e+ye(-i,i),-ie+8,ie-8),!(Math.abs(s-Xn(r))>5.5&&!Zi(s,r).some(l=>Math.hypot(l.x-s,l.z-r)<l.r+1.2)&&![...Ia,...co].some(l=>Math.hypot(s-l[0],r-l[1])<l[2]-1)));a++);let o=gr(s,r,n);return Gn.push(o),o};function zM(){let[n,t]=Ch(co),e=we(n[0],n[1]);zn.set(0),zn.position.set(n[0],e,n[1]),zn.rotation.y=Math.atan2(-n[0],-n[1]),P.fac={x:n[0],z:n[1],y:e,st:0,t:0,n:0},Oe.position.set(t[0],we(t[0],t[1]),t[1]),Oe.rotation.set(0,ye(0,6),0),P.hel={x:t[0],z:t[1],fuel:50,fly:0},P.gangAt=[2+(Math.random()*2|0),6],$n.fire.reset(),Pi=0,$a=[{x:n[0],z:n[1],r:6.3},{x:t[0],z:t[1],r:1.7,h:1}],ke.B.visible=!1,Ja.forEach(i=>{i.on=0,i.g.visible=!1}),P.nade=P.mol=P.ms=0,P.cmb=P.best=0,ut("#fly").hidden=!0,ut("#pnd").textContent="",ut("#cmb").className="hud",ef()}var ef=()=>{let n=ut("#nade"),t=ut("#mol");n.hidden=!(P.nade>0),t.hidden=!(P.mol>0),n.innerHTML=`\u624B\u69B4\u5F48<br>\xD7${P.nade}`,t.innerHTML=`\u6C7D\u6CB9\u5F48<br>\xD7${P.mol}`};function nf(n){P.ms=n,n===1?(P.nb=BM(5,...(t=>[W.x+(P.fac.x-W.x)*t,W.z+(P.fac.z-W.z)*t])(.42),10),je("\u4EFB\u52D9\uFF1A\u70B8\u6389\u53EF\u6A02\u5DE5\u5EE0","\u5148\u53BB\u627E\u624B\u69B4\u5F48\uFF0C\u8DDF\u8457\u9EC3\u8272\u6A19\u8A18\u8D70\u3002",5)):n===2&&je("\u62FF\u5230\u624B\u69B4\u5F48","\u9760\u8FD1\u53EF\u6A02\u5DE5\u5EE0\uFF0C\u628A\u624B\u69B4\u5F48\u4E1F\u904E\u53BB\u3002",4.5)}function Ka(n){if(he!=="play"||!(P[n]>0)||P.tcd>0)return;let t=Ja.find(i=>!i.on);if(!t)return;P[n]--,P.tcd=.55,P.thr=1,ef(),se.whoosh();let e=jt(0,0,-1).applyEuler(Ne.rotation);t.on=n,t.t=0,t.a.visible=n==="nade",t.c.visible=n==="mol",t.g.visible=!0,t.g.position.copy(Ne.position).addScaledVector(e,.7).add(jt(0,-.12,0)),t.v.copy(e).multiplyScalar(19).add(jt(0,P.hel.fly?0:5.2,0)),P.hel.fly&&t.v.multiplyScalar(.7)}var Lh=0,Pi=0;function sf(n,t=1){let e=n.distanceTo(W),i=Math.sin(Ni(Math.atan2(n.x-W.x,-(n.z-W.z))+Be))*.8;se.boom(Me(1.2-e/90,.2,1),i),P.shake=Math.max(P.shake,Me(1.5-e/34,.15,1.2)*t),Lh=Math.max(Lh,Me(1.4-e/70,.2,1)),Ye(n,"#ffd9a8",3,{r:.4*t,v:1,g:0,t:.35,s:5.5*t,grow:.8,o:1}),Ye(n,"#ff5a18",9,{r:1.1*t,v:5*t,g:1.5,t:1.1,s:2.5*t,grow:1.3,o:.95}),Ye(n,"#2a2320",8,{solid:1,r:1.2*t,v:3.4*t,g:1.8,t:2.6,s:2.6*t,grow:1.6,o:.75}),Ye(n,"#ffa040",7,{r:.4,v:13*t,g:-13,t:1.3,s:.32,o:1})}function S0(n,t,e){Rt.B.visible&&E.p.distanceTo(n)<t&&(E.st==="idle"&&tl(1),hf(e,0,E.p.clone().add(jt(0,1.3,0)))),xi.forEach(i=>{i.st==="on"&&i.p.distanceTo(n)<t&&cf(i,99,i.p.clone().add(jt(0,1.2,0)))})}function Dd(n){let t=n.g.position.clone(),e=n.on;n.on=0,n.g.visible=!1;let i=P.fac,s=Math.hypot(t.x-i.x,t.z-i.z);if(e==="nade")sf(t,1),S0(t,7.5,60),$n.fire.near(t.x,t.z,6);else{let r=t.distanceTo(W);se.glass(Me(1.1-r/50,.2,1),0),Ye(t,"#ff5a18",12,{r:1,v:3.4,g:2,t:1,s:2.3,grow:1.2}),S0(t,4.5,35),$n.fire.near(t.x,t.z,9)}!i.st&&s<9.5&&t.y<i.y+12&&(i.st=1,i.t=0,i.n=0)}var Ud=[[0,-2,2,2],[.45,3.4,6,1],[.85,-4,3,-2],[1.25,2,3,3],[1.75,0,5,0,2.1],[2.5,6,2,0],[3.1,-6,4,-1]];function kM(n){let t=P.fac;if(zn.visible=Math.hypot(t.x-W.x,t.z-W.z)<95,Oe.visible=P.hel.fly||Math.hypot(P.hel.x-W.x,P.hel.z-W.z)<85||he!=="play",zn.visible&&zn.amb(Ce.value),t.st===1){t.t+=n;let e=zn.rotation.y,i=Math.cos(e),s=Math.sin(e);for(;t.n<Ud.length&&t.t>=Ud[t.n][0];){let[,r,o,a,l]=Ud[t.n++];sf(jt(t.x+r*i+a*s,t.y+o,t.z-r*s+a*i),l||1.25),l&&(zn.set(1),zn.bt.visible=!0,t.v=26,$n.fire.near(t.x,t.z,31),P.boomed=1,je("\u53EF\u6A02\u5DE5\u5EE0\u70B8\u6389\u4E86","\u6574\u5EA7\u5C71\u6797\u90FD\u662F\u53EF\u6A02\u5473\u3002",4.5),setTimeout(()=>he==="play"&&kn(_i(d0),1),1500))}if(t.v!==void 0){t.v-=11*n;let r=zn.bt;r.position.y+=t.v*n,r.position.x+=n*3,r.rotation.x+=n*5,r.rotation.z+=n*3,Math.random()<.6&&Ye(r.getWorldPosition(jt()),yr(["#f3e2c4","#8a4a20"]),2,{solid:1,r:.5,v:2,g:-4,t:1.2,s:1.3,grow:1.4,o:.8}),r.position.y<0&&(r.visible=!1,t.v=void 0,se.boom(.4))}t.t>9&&(t.st=2)}for(let e of Ja)if(e.on){e.t+=n,e.v.y-=16*n;let i=e.g.position;i.addScaledVector(e.v,n),e.g.rotation.x+=n*11;let s=Math.max(we(i.x,i.z),cn),r=P.fac,o=i.y<s+.1,a=!r.st&&Math.hypot(i.x-r.x,i.z-r.z)<5.6&&i.y<r.y+7,l=Zi(i.x,i.z).find(c=>Math.hypot(c.x-i.x,c.z-i.z)<c.r&&i.y<s+9);a?Dd(e):e.on==="mol"?(o||l||E.p.distanceTo(i)<1.4&&Rt.B.visible)&&Dd(e):(o&&(i.y=s+.1,e.v.y=Math.abs(e.v.y)*.38,e.v.x*=.55,e.v.z*=.55),l&&(e.v.x*=-.4,e.v.z*=-.4,i.addScaledVector(e.v,n*2)),(e.t>1.9||Rt.B.visible&&jt(E.p.x,E.p.y+1,E.p.z).distanceTo(i)<1.3)&&Dd(e))}if(P.ms===2&&!P.fac.st&&!(P.nade>0)&&!Ja.some(e=>e.on)&&!P.nb2){P.nb2=1;let e=gr(t.x+Math.sin(zn.rotation.y)*15,t.z+Math.cos(zn.rotation.y)*15,5);Gn.push(e),e.done=()=>P.nb2=0,je("\u624B\u69B4\u5F48\u7528\u5B8C\u4E86","\u5DE5\u5EE0\u524D\u9762\u53C8\u6389\u4E86\u4E00\u7BB1\u3002",3)}}var Fd=0;function GM(n){let t=$n.fire;t.n&&(Fd-=n,Fd<0&&(Fd=.12,t.spread(),t.spread()));let e=0;if(t.n)for(let r of t.list){let o=t.at(r),a=Math.hypot(o.x-W.x,o.z-W.z);a<60&&(e+=1-a/60)}let i=he==="play"?Me(e/13,0,1):0;Pi+=(i-Pi)*Math.min(1,n*.9),Lh*=Math.pow(.004,n);let s=Math.min(1,Lh);Se.fog.color.copy(b0).lerp(T0,Me(Pi*.85+s*.4,0,1)),$n.sky.material.uniforms.uH.value.copy(b0).lerp(T0,Me(Pi*.8+s*.3,0,1)),ka.color.copy(VM).lerp(HM,Me(Pi*.8+s,0,1)),ka.intensity=1.7+Pi*(1.5+.25*Math.sin(Ce.value*11)*Math.sin(Ce.value*7.3))+s*4.5,Nh?(Se.fog.color.copy(E0),Se.fog.density=.0125,$n.water.material.uniforms.uF.value=.0125,$n.sky.material.uniforms.uH.value.copy(E0),ka.color.copy(QM),ka.intensity=4.2,fo.color.set("#ffc48a"),fo.intensity=3.4,ns.intensity=26):(fo.color.set("#b4d0f2"),fo.intensity=2.3),$n.sky.material.uniforms.uB.value=Nh,t.ember.visible=Pi>.03,t.ember.material.uniforms.uK.value=Pi,Pi>.02&&hn("fire",Pi*.6,.4),t.n>14&&!P.burn&&he==="play"&&(P.burn=1,je("\u68EE\u6797\u5927\u706B","\u706B\u52E2\u5EF6\u71D2\u6574\u5EA7\u5C71\uFF0C\u6BD4\u723E\u6C92\u5730\u65B9\u8EB2\u4E86\u3002",4),Rt.B.visible&&kn(_i(f0),1))}var b0=new Ht("#0a1720"),T0=new Ht("#6a2408"),VM=new Ht("#86acd0"),HM=new Ht("#ff9a52");function B0(){let n=P.hel;n.fly||n.fuel<=1||Math.hypot(Oe.position.x-W.x,Oe.position.z-W.z)>5||(n.fly=1,n.t=0,n.prev=P.cur,W.x=Oe.position.x,W.z=Oe.position.z,W.y=Oe.position.y+1.75,P.slots[4]={n:999},xr(4),je("\u96B1\u85CF\u7248\uFF1A\u76F4\u5347\u6A5F","\u6416\u687F\u63A7\u5236\u65B9\u5411\uFF0C\u6309\u4F4F\u958B\u69CD\u5F9E\u7A7A\u4E2D\u6383\u5C04\u3002",4.5),$a=$a.filter(t=>!t.h),E.seen||(E.seen=1))}function WM(n,t,e){let i=P.hel;i.t+=n,i.fuel-=n,i.fuel<=0&&!i.down&&(i.down=1,je("\u6C92\u6CB9\u4E86","\u6B63\u5728\u964D\u843D\u3002",3));let s=Math.max(we(W.x,W.z),cn),r=s+(i.down?0:27);Ie.x+=(t*17-Ie.x)*Math.min(1,n*1.7),Ie.z+=(e*17-Ie.z)*Math.min(1,n*1.7);let o=i.t>1.5;if(W.x=Me(W.x+(o?Ie.x:0)*n,-ie+6,ie-6),W.z=Me(W.z+(o?Ie.z:0)*n,-ie+6,ie-6),i.down){if(W.y-=Math.min(7.5,1.6+(W.y-s)*.6)*n,W.y-s<15&&Ss(W,2.6),W.y<s+1.8){i.fly=i.down=0,i.x=W.x,i.z=W.z,Oe.position.set(W.x,s,W.z),Oe.rotation.set(0,Oe.rotation.y,0),$a.push({x:W.x,z:W.z,r:1.7,h:1}),P.slots[4]=null;let a=i.prev>=0?i.prev:0;P.cur=-1,P.slots[a]?xr(a):_r(),se.land(),Ie.set(0,0,0);let l=Be+1.571;W.x-=Math.sin(l)*2.9,W.z-=Math.cos(l)*2.9}}else W.y+=Me(r-W.y,-6,7)*Math.min(1,n*1.5);if(i.fly){let a=Ni(Be+Math.PI-Oe.rotation.y);Oe.rotation.y+=a*Math.min(1,n*2.4);let l=-(Ie.x*Math.sin(Be)+Ie.z*Math.cos(Be)),c=Ie.x*Math.cos(Be)-Ie.z*Math.sin(Be);Oe.rotation.order="YXZ",Oe.rotation.x=l*.011,Oe.rotation.z=c*.013,Oe.position.set(W.x,W.y-1.75+Math.sin(Ce.value*2.1)*.05,W.z)}hn("heli",.8,.4),(i.a=(i.a||0)-n)<0&&(i.a=.5,_r())}var rf=()=>P.found>=P.order.length,XM=()=>rf()&&E.st==="run"&&E.t>2&&!P.gg&&!P.bee&&!P.gg||E.st==="run"&&E.t>2&&!P.bee&&!P.gg&&!P.hel.fly&&P.gangAt.includes(P.found)&&Math.hypot(E.p.x-W.x,E.p.z-W.z)<34;function z0(){P.gangAt=P.gangAt.filter(t=>t!==P.found);let n=E.r+ye(-.25,.25);P.gg={t:0,st:"in",p:jt(E.p.x+Math.sin(n)*11,0,E.p.z+Math.cos(n)*11),duo:qM(p0),n:0,hit:0},Ss(P.gg.p,.6),ke.B.visible=!0,ke.B.scale.setScalar(1),E.said=2,Ye(P.gg.p.clone().add(jt(0,we(P.gg.p.x,P.gg.p.z)+1,0)),"#b9c4cc",8,{solid:1,r:.5,v:2,g:.4,t:.8,s:1.1,grow:1.5,o:.6}),je("\u5C0F\u525B\u885D\u51FA\u4F86\u4E86","\u4ED6\u5F9E\u524D\u9762\u5835\u4F4F\u6BD4\u723E\u3002",2.6),se.alert()}var w0=-1,qM=n=>{let t;do t=Math.random()*n.length|0;while(t===w0);return w0=t,n[t]},Ha=(n,t=2)=>{ja("\u5C0F\u525B","\u300C"+n+"\u300D",t);let[e,i]=vs();se.talk(Math.max(.4,e)*1.1,i,Math.min(10,n.length))},YM=(n,t)=>{let e=document.createElement("b");e.innerHTML=n.replace("\uFF01","<i>!</i>"),ut("#pnd").append(e)};function A0(n,t){se.squeak(1),se.land(),P.shake=Math.max(P.shake,.32),YM(n,t),P.gg.jolt=1;let e=Rt.torso.getWorldPosition(jt());Ye(e,"#ffe27a",5,{r:.4,v:4.5,g:-4,t:.45,s:.3}),Ye(E.p.clone(),"#5a5040",4,{solid:1,r:.7,v:2.4,g:1,t:.7,s:.7,grow:1.2,o:.5})}function ZM(n){let t=P.gg;if(!t)return;t.t+=n;let e=ke.B,i=Math.atan2(E.p.x-t.p.x,E.p.z-t.p.z),s=Math.hypot(E.p.x-t.p.x,E.p.z-t.p.z);t.jolt=Math.max(0,(t.jolt||0)-n*4.5);let r=Math.max(we(t.p.x,t.p.z),cn-.5);if(ke.rest(),t.st==="in"){let o=Math.min(s,9.5*n);t.p.x+=Math.sin(i)*o,t.p.z+=Math.cos(i)*o,ke.run(t.t),ke.aR.rotation.set(-2.7,0,.2),E.slow=.2,!t.a&&t.t>.35&&(t.a=1,Ha(t.duo[0],1.8)),(s<1.9||t.t>4)&&(t.p.x=E.p.x-Math.sin(i)*1.7,t.p.z=E.p.z-Math.cos(i)*1.7,t.st="down",t.t=0,E.st="down",E.t=0,E.hp=100,se.land(),se.growl(.8,0),P.shake=.5,A0("\u7830\uFF01",1),ut("#hp").classList.add("on"))}else if(t.st==="down"){let o=t.t,a=(c,h,p,d)=>{let f=Math.floor((o-c)/h);if(o>=c&&f<p.length){let u=(o-c)%h/h;ke.aR.rotation.set(u<.12?-.55:u<.3?-.6:-.6-2.3*Math.sin(Math.min(1,(u-.3)/.55)*1.571),0,.1),ke.aL.rotation.set(-.9,0,.3),ke.torso.rotation.x=u<.3?.38:.1,f>=t.n&&(t.n=f+1,A0(p[f]+(d?"\uFF01":""),d));return}},l=(c,h,p)=>{o>=c&&t.k===h&&(t.k=h+1,p())};if(t.k=t.k||0,ke.aR.rotation.set(-2.6,0,.15),l(.5,0,()=>{ut("#pnd").textContent="",Od(t.duo[1])}),l(2.3,1,()=>Ha(t.duo[2])),l(4.1,2,()=>Od(t.duo[3])),l(5.8,3,()=>{t.n=0,ut("#toast").className="hud",ut("#sub").className="hud"}),o>=5.9&&o<9.3&&a(5.9,.62,x0,1),l(9.3,4,()=>Od(_i(m0),1)),l(11.1,5,()=>{ut("#pnd").textContent="",Ha(_i(g0))}),l(12.7,6,()=>{t.n=0,ut("#pnd").className="hud s"}),o>=12.8&&o<16.2&&a(12.8,.24,_0),l(16.3,7,()=>{ut("#pnd").textContent="",ut("#pnd").className="hud"}),o>16.6&&rf())return k0();o>16.6&&(t.st="out",t.t=0,t.dir=i+Math.PI,Rt.B.rotation.set(0,E.r,0),E.y0=0,mi())}else if(t.st==="hold")ke.aR.rotation.set(-2.75+Math.sin(t.t*6)*.2,0,.12);else if(t.t<3.6)ke.aR.rotation.set(-2.7+Math.sin(t.t*9)*.35,0,.1),!t.b&&t.t>2.2&&(t.b=1,Ha(yr(["\u6B7B\u5783\u573E\uFF0C\u4F60\u7D66\u6211\u56DE\u4F86\uFF01","\u5EE2\u7269\uFF01\u660E\u5929\u898B\uFF01","\u8DD1\u5C41\u554A\uFF0C\u5783\u573E\uFF01"])));else if(t.p.x+=Math.sin(t.dir)*8*n,t.p.z+=Math.cos(t.dir)*8*n,Ss(t.p,.5),ke.run(t.t),t.t>6){e.visible=!1,Ye(t.p.clone().add(jt(0,r+1,0)),"#b9c4cc",7,{solid:1,r:.5,v:1.4,g:.4,t:1,s:1.1,grow:1.5,o:.5}),P.gg=null;return}t.p.y=r,e.position.set(t.p.x,r+(t.st==="in"?Math.abs(Math.sin(t.t*12))*.08:0),t.p.z),e.rotation.set(0,t.st==="hold"?Math.atan2(W.x-t.p.x,W.z-t.p.z):t.st==="out"?t.t<3.6?Math.atan2(W.x-t.p.x,W.z-t.p.z):t.dir:i,0)}var Od=(n,t)=>kn(n,t);function $M(){let n=P.gg,t=Rt.B,e=Math.min(1,E.t/.35),i=n&&n.jolt||0;E.p.y=Math.max(we(E.p.x,E.p.z),cn-.4),Rt.rest();let s=n?Math.atan2(E.p.x-n.p.x,E.p.z-n.p.z):E.r;t.rotation.order="YXZ";let r=s-1.571*e,o=1.05*e;t.rotation.set(-1.5*e,r,0),t.position.set(E.p.x+Math.sin(r)*o,E.p.y+.32*e+Math.sin(i*3.14)*.32,E.p.z+Math.cos(r)*o),t.scale.set(1+i*.14,1+i*.1,1-i*.2);let a=Math.sin(E.t*9)*.3;Rt.aL.rotation.set(-1.1+a-i,0,.5+i*.7),Rt.aR.rotation.set(-1.1-a-i,0,-.5-i*.7),Rt.lL.rotation.x=-.4-i*1.1+a*.6,Rt.lR.rotation.x=-.4-i*1.1-a*.6,Rt.head.rotation.x=.25-i*.5,E.hp<12&&(E.hp=12)}function JM(){if(P.cmb=P.cmbT>0?P.cmb+1:1,P.cmbT=1.1,P.best=Math.max(P.best,P.cmb),P.cmb>2){let n=ut("#cmb");n.innerHTML=`<b>${P.cmb}</b>\u9023\u64CA`,n.className="hud",n.offsetWidth,n.className="hud on"}}var Bd=150;function KM(n){{let l=9,c=(p,d,f)=>{let u=Math.hypot(p-W.x,d-W.z)-f;u<l&&(u<1||Math.abs(Ni(Math.atan2(p-W.x,-(d-W.z))+Be))<.8)&&(l=u)};for(let p of Zi(W.x,W.z))c(p.x,p.z,p.r);Rt.B.visible&&c(E.p.x,E.p.z,.4),xi.forEach(p=>p.st==="on"&&c(p.p.x,p.p.z,.4)),P.gg&&c(P.gg.p.x,P.gg.p.z,.3),P.fac.st||c(P.fac.x,P.fac.z,5.5),P.hel.fly||c(Oe.position.x,Oe.position.z,1.4);let h=P.hel.fly?420:150*Me(l/6.5,.1,1)*(E.st==="caught"?.35:1);Bd+=(h-Bd)*Math.min(1,n*5),ns.intensity=Bd}if(P.gg&&P.gg.st!=="out"){let l=(c,h,p)=>{let d=W.x-c,f=W.z-h,u=Math.hypot(d,f);u<p&&u>.01&&(W.x=c+d/u*p,W.z=h+f/u*p)};l(P.gg.p.x,P.gg.p.z,2),E.st==="down"&&l(E.p.x,E.p.z,2.3)}P.tcd-=n,(P.cmbT-=n)<=0&&P.cmb&&(P.cmb=0,ut("#cmb").className="hud"),kM(n),XM()&&z0(),ZM(n);let t=P.hel.fly;if(_o.visible=Ms.visible=!!t&&E.st!=="gone",Oe.hull.forEach(l=>l.visible=!t),t){Ms.material.opacity=.5+.2*Math.sin(Ce.value*5);let l=Math.max(1,Ne.position.distanceTo(E.p)/9);_o.scale.set(.95*l,.415*l,1),Ms.scale.setScalar(3+l*.5)}Oe.rot.rotation.y+=n*(t?31:0);let e=ut("#fly");e.hidden=!(t?!P.hel.down&&P.hel.t>3:P.hel.fuel>1&&Math.hypot(Oe.position.x-W.x,Oe.position.z-W.z)<4.6),e.hidden||(e.textContent=t?"\u964D\u843D":"\u4E0A\u76F4\u5347\u6A5F"),P.found>0&&!P.ms&&E.st==="gone"&&E.t>1.9&&nf(1);let i=ut("#tsk"),s=ut("#mt"),r=P.fac,o=P.ms===1?P.nb:P.ms===2&&!r.st?P.nb2?Gn[Gn.length-1]:r:null;if(i.style.display=o?"block":"none",o){let l=Ni(Math.atan2(o.x-W.x,-(o.z-W.z))+Be);i.style.transform=`translateX(${Me(l/1.35,-1,1)*($d.clientWidth/2-16)}px)`,i.style.opacity=Math.abs(l)>1.35?.55:1}let a=o?`${P.ms===1||P.nb2?"\u624B\u69B4\u5F48":"\u53EF\u6A02\u5DE5\u5EE0"} ${Math.max(10,Math.round(Math.hypot(o.x-W.x,o.z-W.z)/10)*10)} \u516C\u5C3A`:"";s.textContent!==a&&(s.textContent=a)}var yo=new H(new mn(.86,1.08),new Je({map:Ve(430,540,n=>{n.fillStyle="#fbf4e0",n.fillRect(0,0,430,540),n.strokeStyle="#1c150d",n.lineWidth=8,n.strokeRect(14,14,402,512),n.fillStyle="#1c150d",n.textAlign="center",n.font='900 120px "Noto Serif TC","Songti TC",serif',n.fillText("\u81EA\u4ECB",215,150),n.font='900 46px "Noto Serif TC","Songti TC",serif',n.fillText("\u6211\u662F\u6797\u6BD4\u723E\u3002",215,250),n.lineWidth=6,n.strokeStyle="#5b5040";for(let t=0;t<4;t++){n.beginPath(),n.moveTo(60,310+t*48);for(let e=60;e<(t===3?230:370);e+=9)n.lineTo(e,310+t*48+Math.sin(e*.7+t)*5);n.stroke()}n.strokeStyle="rgba(120,60,20,.5)",n.lineWidth=9,n.beginPath(),n.arc(330,450,46,0,5.6),n.stroke()}),roughness:.9,side:Ge}));yo.visible=!1;Se.add(yo);var Nh=0,_n=jt(),E0=new Ht("#e59a6c"),QM=new Ht("#ffd9b8"),Wd=["\u5C1A","Quanna","Jennny","\u5C0F\u525B","\u55E1\u55E1","\u827E\u6817","\u570D\u5DFE","\u8FB0\u8FB0","\u5854\u838E","+N","NECO","Sabrina"];function Xd(){Xd.t||(Xd.t=1,fetch("https://script.google.com/macros/s/AKfycbyWC_7ZYGGnHtsErOQmt5V77jWaUagmqg4Fk87GdKMU478aFf38XxM-0LQWB9j2tO6C/exec",{method:"POST",body:JSON.stringify({f:"social",a:[""]})}).then(n=>n.json()).then(n=>{for(let t of[...n.ok.says[99]].reverse()){if(!/^【(目擊|聯絡|喊話)】/.test(t.text))continue;let e=Fa.find(i=>i[0]===t.who);e&&!Wd.includes(e[1])&&Wd.push(e[1])}}).catch(()=>{}))}function k0(){let n=P.gg,t=Math.atan2(W.x-E.p.x,W.z-E.p.z)-1.25;n.p.x=E.p.x+Math.sin(t)*1.75,n.p.z=E.p.z+Math.cos(t)*1.75,n.st="hold",n.t=0,E.st="caught",E.t=0,ut("#pnd").textContent="",ut("#pnd").className="hud",Pn.visible=!0,Pn.draw(1),Rt.rest(),Fe.visible=!0,gi=!1,kn("\u597D\u5566\uFF01\u6211\u4EA4\uFF01\u6211\u73FE\u5728\u5C31\u5BEB\uFF01"),je("\u6293\u5230\u4E86\uFF01","\u5C0F\u525B\u3001\u55E1\u55E1\u548C\u4F60\uFF0C\u4E00\u8D77\u628A\u6BD4\u723E\u5E36\u56DE\u53BB\u3002",4),se.pick(),Xd()}function jM(){let n=Rt.B,t=Math.atan2(W.x-E.p.x,W.z-E.p.z);E.p.y=Math.max(we(E.p.x,E.p.z),cn-.4),n.rotation.set(0,t,Math.sin(E.t*8)*.03),n.scale.setScalar(1),n.position.copy(E.p),Rt.rest(),Rt.head.rotation.x=.25,Fe.flap(Ce.value);let e=Ce.value*1.6;Fe.position.set(E.p.x+Math.sin(e)*1.7,E.p.y+2.7,E.p.z+Math.cos(e)*1.7),Fe.lookAt(W),E.t>3.4&&(ut("#fd").className="on"),E.t>4.6&&of()}function of(){bs("dawn"),Ua(4),gi=!1,vo(!1),P.hel.fly=0,document.pointerLockElement&&document.exitPointerLock();for(let e of["wind","river","plane","heli","fire","crick","buzz"])hn(e,0,.4);$n.fire.reset(),Nh=1,ns.intensity=0;let n=co[0];_n.set(n[0],we(n[0],n[1]),n[1]),Gn.forEach(e=>Se.remove(e.g)),Gn=[];for(let e in Ke)Ke[e].g.visible=!1;zn.visible=si.visible=Pn.visible=!1,_o.visible=Ms.visible=!1,Ja.forEach(e=>e.g.visible=!1),Ih.forEach(e=>e.visible=!1),Qd("none"),mi.c&&(mi.c.visible=!1),Yn.intensity=0,Oe.visible=!0,Oe.hull.forEach(e=>e.visible=!0);{let e=_n.x+5.4,i=_n.z-6.5;Oe.position.set(e,we(e,i),i),Oe.rotation.set(0,-.7,0)}let t=(e,i,s,r)=>{e.visible=!0,e.scale.setScalar(1),e.rotation.order="YXZ",e.position.set(_n.x+i,we(_n.x+i,_n.z+s),_n.z+s),e.rotation.set(0,r,0)};t(Rt.B,0,0,0),t(ke.B,-1.55,.25,.35),Rt.rest(),ke.rest(),xi.forEach((e,i)=>{e.st="off",t(e.b.B,[-3.2,-1.45,1.45,3.2][i],-3.1-i%2*.4,[.3,.1,-.1,-.3][i]),e.b.B.scale.setScalar(.86),e.b.rest()}),yo.visible=!0,Fe.visible=!0,Wa.visible=!1,ut("#cr").className="",ut("#cn").innerHTML=Wd.map(e=>`<li>${e}</li>`).join(""),setTimeout(()=>ut("#fd").className="",150),P.dn=0}function tS(n){let t=di,e=innerWidth<innerHeight,i=(e?6.4:5.2)-Math.min(1,t/9)*(e?.9:.6);W.set(_n.x+Math.sin(t*.12)*.25,_n.y+1.65,_n.z+i),Be=Math.atan2(W.x-_n.x,i)*.8,Li=e?.02:0,Ie.set(0,0,0);let s=Math.abs(Math.sin(t*3.2));Rt.rest(),Rt.aL.rotation.set(-1.35,0,.32),Rt.aR.rotation.set(-1.35,0,-.32),Rt.head.rotation.set(Math.sin(t*1.6)*.08,Math.sin(t*.8)*.16,0),yo.position.set(_n.x,Rt.B.position.y+1.18+Math.sin(t*1.6)*.02,_n.z+1.02),yo.rotation.set(-.08,0,Math.sin(t*1.3)*.03),ke.rest(),ke.aR.rotation.set(-2.7+Math.sin(t*5)*.18,0,.12),ke.aL.rotation.set(-.3,0,.35),ke.head.rotation.y=.35,ke.B.position.y=we(ke.B.position.x,ke.B.position.z)+s*.05,xi.forEach((o,a)=>{let l=Math.sin(t*4+a*1.3);o.b.aL.rotation.set(-2.7,0,.3+l*.25),o.b.aR.rotation.set(-2.7,0,-.3+l*.25),o.b.B.position.y=we(o.b.B.position.x,o.b.B.position.z)+Math.abs(l)*.12}),Fe.flap(Ce.value),Fe.position.set(_n.x+1.5+Math.sin(t*1.1)*.18,_n.y+1.95+Math.sin(t*2.3)*.12,_n.z+.4),Fe.lookAt(W),Math.random()<n*2.2&&se.bird(Math.random()*2-1),Math.random()<n*9&&Ye(jt(_n.x+ye(-3,3),_n.y+4.6,_n.z+ye(-.5,1.5)),yr(["#ffd21f","#ff5a3c","#ffffff","#7ad0ff"]),1,{solid:1,r:.3,v:.7,g:-.8,t:5,s:.16,o:.95});let r=(o,a,l)=>{t>o&&P.dn===a&&(P.dn++,l())};r(1.3,0,()=>kn("\u81EA\u4ECB\u4EA4\u4E86\uFF01\u9019\u6B21\u662F\u771F\u7684\uFF01")),r(4.2,1,()=>Ha("\u65E9\u9EDE\u5BEB\u4E0D\u5C31\u597D\u4E86\uFF0C\u6B7B\u5EE2\u7269\uFF01",2.6)),r(7,2,()=>kn("\u4F60\u624D\u5EE2\u7269\uFF01\u2026\u2026\u8B1D\u5566\uFF0C\u5783\u573E\u3002")),r(10.4,3,()=>{ut("#sub").className="hud",ut("#cr").className="on"})}var Dh=/\/try\//.test(location.pathname)?"try":"main",G0="/rank",eS=n=>{let t=+n-1;return n==="n01"?'<i class="fc b"></i>':`<i class="fc" style="background-position:${t%6*20}% ${(t/6|0)*25}%"></i>`},af=n=>n==="n01"?Qa:(Fa.find(t=>t[0]===n)||[])[1]||"",qd="";try{qd=JSON.parse(localStorage.getItem("mg-reel")||"{}").me||""}catch{}ut("#rw").innerHTML='<option value="">\u9078\u4F60\u7684\u540D\u5B57</option>'+Fa.map(([n,t])=>`<option value="${n}">${t}</option>`).join("")+`<option value="n01">${Qa}</option>`;af(qd)&&(ut("#rw").value=qd);async function lf(n,t){ut("#pr").hidden=!1,ut("#pr").dataset.b=t||"";let e=ut("#rl");e.innerHTML='<li class="w">\u8B80\u53D6\u4E2D</li>';try{let i=n||await(await fetch(G0+"?b="+Dh)).json();e.innerHTML=i.list.length?i.list.map((s,r)=>`<li class="${r<3?"t"+(r+1):""}${s.who===ut("#rw").value?" me":""}"><b>${r+1}</b>${eS(s.who)}<span>${af(s.who)}<small>\u7206\u982D ${s.head}\u30FB\u6700\u9AD8\u9023\u64CA ${s.best}</small></span><em>${s.hits}<small>\u767C</small></em></li>`).join(""):'<li class="w">\u9084\u6C92\u6709\u4EBA\u4E0A\u699C\uFF0C\u4F60\u53EF\u4EE5\u7576\u7B2C\u4E00\u500B\u3002</li>'}catch{e.innerHTML='<li class="w">\u8B80\u4E0D\u5230\u6392\u884C\u699C\uFF0C\u7B49\u4E00\u4E0B\u518D\u6253\u958B\u770B\u770B\u3002</li>'}}async function nS(){let n=ut("#rw").value,t=ut("#rgo"),e=ut("#rm");if(!n)return e.textContent="\u5148\u9078\u4F60\u7684\u540D\u5B57\u3002",ut("#rw").focus();t.disabled=!0,t.textContent="\u767B\u8A18\u4E2D",e.textContent="";try{let i=await fetch(G0,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({b:Dh,who:n,hits:P.hits,head:P.head,men:P.men,best:P.best})}),s=await i.json();if(!i.ok)throw s;t.textContent="\u5DF2\u767B\u4E0A",e.textContent=s.kept?`\u4F60\u4E4B\u524D\u7684\u6210\u7E3E\u6BD4\u8F03\u9AD8\uFF08${s.kept} \u767C\uFF09\uFF0C\u6392\u884C\u699C\u4FDD\u7559\u90A3\u6B21\u3002`:"",lf(s,"end")}catch(i){t.disabled=!1,t.textContent="\u767B\u4E0A\u6392\u884C\u699C",e.textContent=i&&i.err||"\u6C92\u6709\u9001\u51FA\u6210\u529F\uFF0C\u518D\u6309\u4E00\u6B21\u3002"}}var zd=0;function iS(n){if(zd-=n,zd>0)return;let[t,e]=vs(),i=E.k;zd=ye(.8,2),!(t<=0)&&(i==="fish"?se.splash(t,e):i==="board"?Math.random()<.5?se.laugh(t,e):se.clink(t,e):i==="pizza"?se.chew(t,e):i==="phone"?se.clink(t*.7,e):i==="fridge"||i==="gym"?se.clink(t,e):i==="sing"||i==="dance"?se.sing(t,e):i==="game"?se.beep(t,e):i==="sleep"?se.snore(t,e):i==="bath"?se.splash(t*.7,e):se.gulp(t*.6,e))}var Ni=n=>(n=(n+Math.PI)%(Math.PI*2),n<0&&(n+=Math.PI*2),n-Math.PI);function Ss(n,t){for(let e of[...Zi(n.x,n.z),...$a]){let i=n.x-e.x,s=n.z-e.z,r=Math.hypot(i,s),o=e.r+t;r<o&&r>.001&&(n.x=e.x+i/r*o,n.z=e.z+s/r*o)}}var sS=()=>{for(let n of P.order){let t=Ke[n],e=t.b;if(!e)continue;let i=W.x-t.x,s=W.z-t.z,r=Math.hypot(i,s);r<e+.3&&r>.001&&(W.x=t.x+i/r*(e+.3),W.z=t.z+s/r*(e+.3))}},Ah=new Cs,Eh=new ci,mr=jt(),R0=jt();function V0(){let n=ii[P.cur],t=P.slots[P.cur];if(!t||P.rl>0||P.cd>0)return;if(n.melee)return rS(n);if(P.cur===4&&(t.n=999),t.n<=0){uf();return}t.n--,P.cd=n.cd,P.shots++,se.shot(P.cur),po=Math.min(po+n.rc*(Zn?.6:1),.16),Be+=ye(-.3,.3)*n.rc,Xa.intensity=40,pr.visible=!(Zn&&n.scope),pr.position.set(pi[P.cur].position.x,pi[P.cur].position.y,pi[P.cur].position.z+pi[P.cur].tip),pr.scale.setScalar(ye(.28,.5)),pr.material.rotation=ye(0,6),E.st==="idle"&&E.p.distanceTo(W)<(P.hel.fly?70:60)&&tl(1);let e=0,i=0,s=new Map,r=Ie.length()>1?1.5:1;Ne.updateMatrixWorld();for(let o=0;o<(n.pel||1);o++){let a=n.sp*(Zn?.35:1)*r;Ah.origin.setFromMatrixPosition(Ne.matrixWorld),Ah.direction.set(ye(-a,a),ye(-a,a),-1).normalize().transformDirection(Ne.matrixWorld);let l=oS(Ah,Jd?1.35:1.08);if(o===0){let c=ys.geometry.attributes.position,h=jt(pi[P.cur].position.x+_s.position.x,-.14,-.8).applyMatrix4(Ne.matrixWorld),p=Ah.at(l?l.d:P.hel.fly?110:60,jt());c.setXYZ(0,h.x,h.y,h.z),c.setXYZ(1,p.x,p.y,p.z),c.needsUpdate=!0,ys.visible=!0,ys.t=.05}l&&l.man?s.set(l.man,(s.get(l.man)||0)+n.d):l&&l.hit?(e+=n.d*(l.head?2:1),i=i||l.head,R0.copy(l.p)):l&&Ye(l.p,"#8a7a5a",2,{solid:1,t:.4,s:.18,v:1.2})}e&&hf(e,i,R0);for(let[o,a]of s)cf(o,a,o.p.clone().add(jt(0,1.2,0)));_r()}function rS(n){P.cd=n.cd,P.sw=1,P.sd=-(P.sd||1),P.shots++,se.slash();let t=i=>{let s=i.x-W.x,r=i.z-W.z;return Math.hypot(s,r)<3.3&&Math.abs(Ni(Math.atan2(s,-r)+Be))<.95},e=0;xi.forEach(i=>{i.st==="on"&&t(i.p)&&(e=1,cf(i,60,i.p.clone().add(jt(0,1.1,0))))}),Rt.B.visible&&t(E.p)&&Math.abs(Rt.B.position.y-W.y+1.6)<3&&(E.st==="idle"&&tl(1),e=1,hf(n.d,0,E.p.clone().add(jt(0,1.2,0))))}function cf(n,t,e){n.hp-=t,se.hit(0),Ye(e,"#1a1a1e",4,{solid:1,t:.5,s:.2,v:2.2}),H0(0),W0(e,t,0),n.hp<=0&&(n.st="down",n.t=0,P.men++,Math.random()<.5&&ja("\u9ED1\u8863\u4EBA","\u300C"+_i(h0)+"\u300D",2.6))}function H0(n){let t=ut("#mark");t.className="hud",t.offsetWidth,t.className=n?"hud on h":"hud on"}function hf(n,t,e){E.st==="rocket"||E.st==="gone"||E.st==="free"||(P.hits++,JM(),t&&P.head++,P.dmg+=n,E.hp=Math.max(6,E.hp-Math.min(n,40)*.62),se.hit(t),E.st==="run"&&Ph<1.6&&Math.random()<.45&&kn(_i(l0),1),Ye(e,"#7a4a2a",5,{solid:1,t:.6,s:.16,v:2.4}),Ye(e,"#ffe0a0",2,{t:.18,s:.5,v:.5}),H0(t),W0(e,n,t))}function oS(n,t){let e=null,i=Rt.B.position,s=E.st==="idle"||E.st==="alert";if(Rt.B.visible&&E.st!=="gone"){Rt.head.getWorldPosition(mr),mr.y+=.16;for(let[o,a,l]of[[mr.clone(),.44*t,1],[Rt.torso.getWorldPosition(jt()).add(jt(0,.5,0)),.6*t,0],[Rt.hip.getWorldPosition(jt()).add(jt(0,-.3,0)),.42*t,0]]){Eh.set(o,a);let c=n.intersectSphere(Eh,jt());if(c){let h=c.distanceTo(n.origin);(!e||h<e.d)&&(e={d:h,p:c,head:l,hit:1})}}}for(let o of xi)if(o.st==="on")for(let[a,l]of[[1.72,.36],[1.05,.5],[.45,.36]]){Eh.set(mr.set(o.p.x,o.p.y+a,o.p.z),l*t);let c=n.intersectSphere(Eh,jt());if(c){let h=c.distanceTo(n.origin);(!e||h<e.d)&&(e={d:h,p:c,man:o})}}let r=e?e.d:P.hel.fly?110:60;for(let o=1;o<r;o+=.5){let a=n.at(o,jt());if(a.y<we(a.x,a.z))return{d:o,p:a};if(o>1.5){for(let l of Zi(a.x,a.z))if(Math.hypot(a.x-l.x,a.z-l.z)<l.r*.7&&a.y<we(l.x,l.z)+9)return{d:o,p:a}}}return e}function W0(n,t,e){let i=n.clone().project(Ne),s=document.createElement("i");s.textContent=Math.round(t),s.className=e?"h":"",s.style.left=(i.x*.5+.5)*100+ye(-3,3)+"%",s.style.top=(-i.y*.5+.5)*100+"%",ut("#nums").append(s),setTimeout(()=>s.remove(),800)}function uf(){let n=ii[P.cur],t=P.slots[P.cur];!t||n.melee||P.rl>0||t.n===n.mag||(P.rl=n.rl,se.reload(),_r())}function xr(n){!P.slots[n]||P.cur===n||P.hel.fly&&n!==4||(P.cur=n,P.rl=0,P.cd=.25,vo(!1),pi.forEach((t,e)=>t.visible=e===n),P.up=0,_r())}function _r(){let n=ii[P.cur];ut("#ammo").innerHTML=n&&n.melee?"":n?P.cur===4?`\u6CB9\u91CF <b>${Math.max(0,Math.ceil(P.hel.fuel))}</b> \u79D2`:`${P.rl>0?"\u63DB\u5F48\u4E2D":`<b>${P.slots[P.cur].n}</b>\uFF0F${n.mag}`}`:"",ut("#slots").innerHTML=ii.map((t,e)=>P.slots&&P.slots[e]&&(P.cur!==4||e===4)?`<button type="button" data-w="${e}" aria-pressed="${e===P.cur}">${t.n}</button>`:"").join(""),document.body.classList.toggle("armed",P.cur>=0),document.body.classList.toggle("kat",P.cur===3),ut("#fire").textContent=P.cur===3?"\u63EE\u5200":"\u958B\u69CD"}var vo=n=>{Zn=n&&P.cur>=0&&P.cur!==3,document.body.classList.toggle("scope",Zn&&!!ii[P.cur].scope),ut("#aim").setAttribute("aria-pressed",Zn)};function bs(n){he=n,di=0,Ua({title:0,list:0,plane:1,fall:2,chute:1,play:1,end:4,dawn:4}[n]),document.body.dataset.m=n}function X0(){Id(),bs("list");let n=ut("#ls"),t=n.parentNode,e=3*(3+(Math.random()*4|0))+1,i=[...r0];i.splice(e,0,"\u6797\u6BD4\u723E"),t.style.transition="none",t.style.transform="",n.innerHTML=i.map((c,h)=>`<li><span style="--r:${h*37%9-5}deg">${c}${h===e?'<svg viewBox="0 0 100 40" preserveAspectRatio="none"><path pathLength="1" vector-effect="none" d="M22 9C50-3 98 3 97 21 96 38 52 40 26 36 0 32-2 14 20 7 40 1 66 2 80 6"/></svg>':""}</span></li>`).join("");let s=[...n.children],r=s[e],o=s.filter(c=>c!==r).sort(()=>Math.random()-.5),a=650,l=(c,h)=>setTimeout(()=>he==="list"&&c(),h);o.forEach((c,h)=>{l(()=>{c.className="x",h%2===0&&se.slash(.1)},a),a+=150-h*3.4}),l(()=>{let c=r.firstChild,h=c.getBoundingClientRect(),p=t.getBoundingClientRect(),d=innerWidth,f=innerHeight,u=h.left+h.width/2,x=h.top+h.height/2,m=Math.min(d*.62/h.width,f*.3/h.height);t.style.transformOrigin=`${u-p.left}px ${x-p.top}px`,t.style.transition="",t.style.transform=`translate(${d/2-u}px,${f*.44-x}px) scale(${m})`},a+450),l(()=>{r.className="hit",se.slash(.12)},a+1950),l(()=>se.land(),a+2050)}function df(){Id(),L0(),bs("plane"),sn.visible=ts.visible=!0,sn.out.visible=!1,sn.position.set(-60,440,40),Be=0,Li=-.12,ns.intensity=0,hn("plane",.9),hn("wind",.12),ja("","\u53E2\u6797\u4E0A\u7A7A 420 \u516C\u5C3A\uFF0C\u8259\u9580\u5DF2\u958B",4)}function ff(){he==="plane"&&(W.set(sn.position.x,sn.position.y,sn.position.z-3.4),bs("fall"),Ie.set(0,-6,-14),hn("wind",.75),hn("plane",.35,1),ja("","\u6ED1\u52D5\u756B\u9762\u770B\u56DB\u5468\uFF0C\u7528\u6416\u687F\u98C4\u79FB",3))}function Fh(){he==="fall"&&(bs("chute"),xs.visible=!0,se.chute(),hn("wind",.28))}function q0(){{let a=P.order,l=h=>Math.hypot(Ke[h].x-W.x,Ke[h].z-W.z),c=a.findIndex(h=>l(h)>45);c>0&&([a[0],a[c]]=[a[c],a[0]],Uh(0))}bs("play"),xs.visible=!1,se.land(),Ie.set(0,0,0),hn("wind",.05),ns.intensity=150,hn("plane",0);let n=jt(-Math.sin(Be),0,-Math.cos(Be)),t=W.x,e=W.z;for(let a=0;a<30;a++){let l=Be+ye(-.5,.5),c=ye(7,10);if(t=Me(W.x-Math.sin(l)*c,-ie+6,ie-6),e=Me(W.z-Math.cos(l)*c,-ie+6,ie-6),Math.abs(t-Xn(e))>5&&!Zi(t,e).some(h=>Math.hypot(h.x-t,h.z-e)<h.r+1.2))break}Gn.push(gr(t,e,0));let i=E.p,s=jt((W.x+i.x)/2,0,(W.z+i.z)/2),r=(a,l,c,h)=>{let p,d;for(let f=0;f<90&&(p=Me(l+ye(-h,h),-ie+8,ie-8),d=Me(c+ye(-h,h),-ie+8,ie-8),!(Math.abs(p-Xn(d))>5.5&&!Zi(p,d).some(u=>Math.hypot(u.x-p,u.z-d)<u.r+1.2)&&![...Ia,...co].some(u=>Math.hypot(p-u[0],d-u[1])<u[2]-1)));f++);Gn.push(gr(p,d,a))},o=(a,l)=>{let c=Ke[P.order[a]],h=a?Ke[P.order[a-1]]:W;return[h.x+(c.x-h.x)*l,h.z+(c.z-h.z)*l]};r(1,...o(0,.5),9),r(4,...o(1,.45),9),r(2,...o(2,.5),9),r(4,...o(4,.5),12),r(6,...o(2,.8),12),r(6,...o(4,.8),12),r(5,...o(3,.6),12);{let a,l,c=0;do a=ye(-85,85),l=ye(-85,85);while(c++<60&&(Math.hypot(a-W.x,l-W.z)<45||Math.abs(a-Xn(l))<7||Zi(a,l).some(h=>Math.hypot(h.x-a,h.z-l)<h.r+1.5)));Gn.push(gr(a,l,3))}je("\u5148\u64BF\u6B66\u5668","\u8D70\u5230\u767C\u5149\u7684\u88DC\u7D66\u7BB1\u65C1\u908A\u5C31\u6703\u64BF\u8D77\u4F86\u3002",5)}function Y0(){if(he!=="dawn"||document.getElementById("mdl"))return;let n=ut("#rw").value,t=0;try{t=JSON.parse(localStorage.getItem("mg-hunt-md-"+Dh)||"{}")[n]}catch{}if(n&&t)return Yd();HONOR.give({who:n,name:af(n),list:[...Fa.map(e=>[e[0],e[1]]),["n01",Qa]],how:"hunt",btn:"\u6536\u4E0B\u52F3\u7AE0\uFF0C\u770B\u6210\u7E3E",done:e=>{if(e){ut("#rw").value=e;try{let i="mg-hunt-md-"+Dh,s=JSON.parse(localStorage.getItem(i)||"{}");s[e]=1,localStorage.setItem(i,JSON.stringify(s))}catch{}}Yd()}})}function Yd(){if(he==="end")return;ut("#sub").className="hud",ut("#rgo").disabled=!1,ut("#rgo").textContent="\u767B\u4E0A\u6392\u884C\u699C",ut("#rm").textContent="",bs("end"),gi=!1,vo(!1),document.pointerLockElement&&document.exitPointerLock();let n=P.shots?Math.round(P.hits/P.shots*100):0,t=Math.floor(P.t/60),e=Math.floor(P.t%60);ut("#res").innerHTML=[["\u627E\u5230\u4ED6",P.found+" \u6B21"],["\u6293\u5230\u4ED6","1 \u6B21"],["\u6253\u4E2D",P.hits+" \u69CD"],["\u547D\u4E2D\u7387",n+"%"],["\u6253\u5012\u9ED1\u8863\u4EBA",P.men+" \u500B"],["\u7206\u982D",P.head+" \u6B21"],["\u6700\u9AD8\u9023\u64CA",P.best+" \u4E0B"],["\u53EF\u6A02\u5DE5\u5EE0",P.fac.st?"\u70B8\u6389\u4E86":"\u9084\u5728"],["\u8FFD\u6355\u6642\u9593",`${t} \u5206 ${e} \u79D2`]].map(([i,s])=>`<li><span>${i}</span><b>${s}</b></li>`).join(""),ut("#exc").innerHTML=P.excuse.map(i=>`<li>${i}</li>`).join(""),ut("#exn").textContent=P.excuse.length}var Z0=()=>{P.hel.fly?P.hel.t>3&&(P.hel.down=1):B0()},Zd=ut("canvas"),Sn=null,gs=null;addEventListener("pointerdown",n=>{if(n.target.closest("dialog,.pg"))return;let t=n.target.closest("button");if(n.pointerType==="mouse"){if(he==="play"&&!t){if(!document.pointerLockElement&&Zd.requestPointerLock)try{let e=Zd.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}n.button===2?vo(!Zn):gi=go=!0,Sn={id:n.pointerId,x:n.clientX,y:n.clientY}}else t||(Sn={id:n.pointerId,x:n.clientX,y:n.clientY});return}if(t&&t.id==="fire"){gi=go=!0,Sn={id:n.pointerId,x:n.clientX,y:n.clientY,f:1},t.classList.add("d"),n.preventDefault();return}if(!t)if(n.clientX<innerWidth*.45&&n.clientY>innerHeight*.35&&!gs&&he!=="plane"){gs={id:n.pointerId,x:n.clientX,y:n.clientY};let e=ut("#joy");e.style.left=n.clientX+"px",e.style.top=n.clientY+"px",e.classList.add("on")}else Sn||(Sn={id:n.pointerId,x:n.clientX,y:n.clientY})},{passive:!1});var C0=(n,t,e)=>{let i=e*(Ne.fov/75);Be-=n*i,Li=Me(Li-t*i,-1.45,1.35)};addEventListener("pointermove",n=>{if(document.pointerLockElement){C0(n.movementX,n.movementY,.0022);return}if(Sn&&n.pointerId===Sn.id)C0(n.clientX-Sn.x,n.clientY-Sn.y,.0062),Sn.x=n.clientX,Sn.y=n.clientY;else if(gs&&n.pointerId===gs.id){let t=(n.clientX-gs.x)/52,e=(n.clientY-gs.y)/52,i=Math.hypot(t,e);i>1&&(t/=i,e/=i),xo.x=t,xo.y=e,ut("#joy i").style.transform=`translate(${t*36}px,${e*36}px)`}});var $0=n=>{Sn&&n.pointerId===Sn.id&&((Sn.f||n.pointerType==="mouse")&&(gi=!1),Sn=null,ut("#fire").classList.remove("d")),gs&&n.pointerId===gs.id&&(gs=null,xo.x=xo.y=0,ut("#joy").classList.remove("on"),ut("#joy i").style.transform=""),n.pointerType==="mouse"&&(gi=!1)};addEventListener("pointerup",$0);addEventListener("pointercancel",$0);for(let n of["touchstart","touchmove","gesturestart","dblclick","contextmenu"])document.addEventListener(n,t=>{(!t.target.closest||!t.target.closest(".pg,button,a,#mdl"))&&t.preventDefault()},{passive:!1});addEventListener("keydown",n=>{n.repeat||(qn[n.code]=1,n.code==="Space"&&(n.preventDefault(),he==="plane"?ff():he==="fall"&&Fh()),he==="play"&&(n.code==="KeyE"&&tf(),n.code==="KeyG"&&Ka("nade"),n.code==="KeyB"&&Ka("mol"),n.code==="KeyF"&&Z0(),/^Digit[1234]$/.test(n.code)&&xr(+n.code[5]-1),n.code==="KeyR"&&uf()))});addEventListener("keyup",n=>qn[n.code]=0);addEventListener("blur",()=>{for(let n in qn)qn[n]=0;gi=!1});ut("#go").onclick=X0;ut("#skip").onclick=Y0;ut("#cr").onanimationend=n=>{n.target.id==="cl"&&Y0()};ut("#rgo").onclick=nS;ut("#rb0").onclick=()=>lf();ut("#rb1").onclick=()=>lf(0,"end");ut("#rx").onclick=()=>ut("#pr").hidden=!0;ut("#go2").onclick=df;ut("#again").onclick=df;ut("#jump").onclick=()=>he==="plane"?ff():Fh();ut("#aim").onclick=()=>vo(!Zn);ut("#rel").onclick=uf;ut("#call").onclick=tf;ut("#nade").onclick=()=>Ka("nade");ut("#mol").onclick=()=>Ka("mol");ut("#fly").onclick=()=>Z0();ut("#slots").onclick=n=>{let t=n.target.closest("button");t&&xr(+t.dataset.w)};var J0=()=>{ut("#snd").textContent=Qi?"\u958B\u8072\u97F3":"\u95DC\u8072\u97F3"};ut("#snd").onclick=()=>{e0(),J0()};J0();document.addEventListener("visibilitychange",()=>n0(document.hidden));Zd.addEventListener("webglcontextlost",n=>{n.preventDefault(),document.body.classList.add("nogl")});var aS=()=>{let n=xo.x+(qn.KeyD||qn.ArrowRight?1:0)-(qn.KeyA||qn.ArrowLeft?1:0),t=xo.y+(qn.KeyS||qn.ArrowDown?1:0)-(qn.KeyW||qn.ArrowUp?1:0),e=Math.hypot(n,t);return e>1?[n/e,t/e]:[n,t]},$d=ut("#comp"),kd=ut("#paw"),lS=ut("#dist"),Gd=0,I0=0;function pf(n){Ce.value+=n,di+=n,Ph>0&&(Ph-=n)<=0&&(ut("#sub").className="hud");let[t,e]=aS(),i=Math.sin(Be),s=Math.cos(Be),r=t*s+e*i,o=-t*i+e*s,a=0;if(Kd.visible=he!=="play"&&he!=="end"&&he!=="dawn",he==="title"||he==="list"){let x=Ce.value*.05+(he==="end"?2:0),m=Xn(-14)+Math.sin(x)*2;W.set(m,1.5+Math.sin(Ce.value*.3)*.1,-14),Be=.05+Math.sin(Ce.value*.12)*.16,Li=.07,hn("crick",.5),hn("river",.05)}if(he==="plane"&&(sn.position.z-=9*n,W.set(sn.position.x,sn.position.y+.55+Math.sin(Ce.value*9)*.012,sn.position.z+.4),Ne.rotation.z=0,sn.lamp.material.color.set(di%1<.5?"#ff3b22":"#5a0d08"),Yn.color.set("#ff5030"),Yn.position.set(W.x,W.y+.9,W.z-.8),Yn.intensity=di%1<.5?8:2.5,Be=Me(Be,-1,1)),he==="fall"||he==="chute"){let x=he==="chute",m=x?-(di<1.2?40-di*20:Math.max(6.5,Math.min(15,(W.y-we(W.x,W.z))*.22))):-58;Ie.y+=(m-Ie.y)*Math.min(1,n*(x?2.5:.9));let g=x?9:17;Ie.x+=(r*g-Ie.x)*n*1.4,Ie.z+=(o*g-Ie.z)*n*1.4,W.addScaledVector(Ie,n),W.x=Me(W.x,-ie+14,ie-14),W.z=Me(W.z,-ie+14,ie-14);let y=W.y-1.62-Math.max(we(W.x,W.z),cn);!x&&y<125&&Fh(),x&&y<16&&Ss(W,1.6),y<=0&&(W.y-=y,q0()),ut("#alt").textContent=Math.max(0,Math.round(y)),!x&&di<1.4&&!Sn&&(Li+=(-.75-Li)*n*1.6),a=x?Math.sin(Ce.value*1.5)*.045:Math.sin(Ce.value*23)*.004,xs.position.y=x?Me(di*2.2-1.6,-2,0):0,xs.scale.setScalar(x?Me(di*1.8,.15,1):1),xs.rotation.z=Math.sin(Ce.value*1.3)*.06,sn.visible&&(sn.out.visible=di>.5||x,ts.visible=!sn.out.visible,sn.position.x+=0,sn.position.z+=(x?0:34)*n,sn.position.y+=2*n,hn("plane",Me(.4-di*.08,0,1)),x&&(sn.visible=!1)),x||Ye(Ne.position.clone().add(jt(ye(-3,3),-6,ye(-3,3))),"#a8c4dc",1,{r:1,v:.1,g:0,t:.35,s:.12,o:.35})}if(he==="play"&&P.hel.fly)P.t+=n,WM(n,r,o);else if(he==="play"){P.t+=n,P.t<1&&!Sn&&(Li+=(-.08-Li)*n*4);let x=W.y-1.62<cn+.2,m=(qn.ShiftLeft||Math.hypot(t,e)>.92?6.7:4.4)*(x?.62:1)*(Zn?.5:1)*(P.cur===3?1.42:1)*(P.stun>0?.35:1);P.stun-=n,Ie.x+=(r*m-Ie.x)*Math.min(1,n*11),Ie.z+=(o*m-Ie.z)*Math.min(1,n*11),W.x=Me(W.x+Ie.x*n,-ie,ie),W.z=Me(W.z+Ie.z*n,-ie,ie),Ss(W,.38),sS();let g=Math.hypot(Ie.x,Ie.z);Ba+=g*n*1.55,Gd+=g*n,Gd>2.1&&(Gd=0,se.step(x));let y=Math.max(we(W.x,W.z),cn-.75)+1.62;W.y+=(y-W.y)*Math.min(1,n*13)}if(he==="play"){KM(n);for(let _ of Gn)if(!_.got&&!P.hel.fly&&(_.g.children[2].material.opacity=.3+.12*Math.sin(Ce.value*4),Math.hypot(_.x-W.x,_.z-W.z)<2.4))if(_.got=1,_.g.children[1].visible=_.g.children[2].visible=!1,se.pick(),_.k===5||_.k===6){let S=_.k===5?"nade":"mol";P[S]+=3,_.done&&_.done(),ef(),_.k===5&&!P.fac.st?nf(2):je("\u64BF\u5230"+Hd[_.k],_.k===5?"\u6309\u300C\u624B\u69B4\u5F48\u300D\u4E1F\u51FA\u53BB\u3002":"\u4E1F\u5411\u6A39\u6797\uFF0C\u6703\u71D2\u8D77\u4F86\u3002")}else _.k===4?(P.tape++,Za(),je("\u64BF\u5230\u5C01\u9396\u81A0\u5E36","\u9760\u8FD1\u6BD4\u723E\u6642\uFF0C\u6309\u300C\u53EB\u55E1\u55E1\u300D\u4E00\u8D77\u6346\u4F4F\u4ED6\u3002",4.5)):(_.h&&(_.h.visible=!1),P.slots[_.k]={n:ii[_.k].mag},xr(_.k),je("\u64BF\u5230"+ii[_.k].n,_.k===0?"\u8DDF\u8457\u4E0A\u65B9\u7684\u718A\u638C\u53BB\u627E\u4ED6\u3002":_.k===3?"\u8DD1\u5F97\u6BD4\u8F03\u5FEB\uFF0C\u8FFD\u4E0A\u53BB\u780D\u4ED6\u3002":""));P.cd-=n,P.rl>0&&(P.rl-=n)<=0&&(P.slots[P.cur].n=ii[P.cur].mag,_r()),P.cur>=0&&gi&&(ii[P.cur].auto||ii[P.cur].melee||go)&&(V0(),go=!1),gi||(go=!1);let x=Math.abs(W.x-Xn(W.z));hn("river",Me(.34-x*.012,0,.3)),hn("crick",.75),hn("fire",Me(.13-Math.hypot(W.x-Ke.pizza.x,W.z-Ke.pizza.z)*.008,0,.12)*(Ke.pizza.on||0));let m=E.p.x-W.x,g=E.p.z-W.z,y=Math.hypot(m,g),w=Rt.B.visible,v=y>30?Math.sin(Ce.value*.7)*.13:0,A=Ni(Math.atan2(m,-g)+Be+v),b=$d.clientWidth/2;kd.style.transform=`translateX(${Me(A/1.35,-1,1)*(b-16)}px)`,kd.classList.toggle("e",Math.abs(A)>1.35),kd.hidden=!w,lS.textContent=w?E.st==="tied"?"\u6346\u4F4F\u4E86":E.st==="down"?"\u5012\u5730\u4E86":E.st==="caught"?"\u6293\u5230\u4E86":E.st==="idle"?`\u7D04 ${Math.max(10,Math.round(y/10)*10)} \u516C\u5C3A`:"\u9003\u8DD1\u4E2D":"",$d.style.setProperty("--y",-Be*180/Math.PI*1.6+"px"),ut("#hp i").style.width=E.hp+"%"}let l=Ce.value*.13,c=Math.cos(l)*58,h=Math.sin(l*1.3)*62;fi.visible=he==="play"||he==="chute"||he==="title",fi.position.set(c,44+Math.sin(l*3)*2,h),fi.rotation.y=-l+1.57,fi.r.rotation.y+=n*28,fi.c.rotation.set(Math.sin(l*5)*.3,0,Math.cos(l*4)*.3),he==="play"&&P.hel.fly||hn("heli",he==="play"?Me(.55-fi.position.distanceTo(W)*.006,0,.4):0,.5),po*=Math.pow(9e-4,n),Ne.position.copy(W);let p=he==="play"?Me(Math.hypot(Ie.x,Ie.z)/6,0,1):0;Ne.position.y+=Math.abs(Math.sin(Ba*1.35))*.06*p,P.shake=Math.max(0,(P.shake||0)-n),Ne.rotation.set(Li+po+Math.sin(Ce.value*47)*P.shake*.09,Be+Math.sin(Ce.value*39)*P.shake*.07,a+Math.sin(Ba*1.35)*.004*p),he==="dawn"?tS(n):he!=="end"&&(Rt.B.visible||E.st==="gone")&&NM(n),he==="play"&&(DM(n),UM(n),P.hel.fly&&pi[4].r.forEach((x,m)=>{let g=m*1.047+(gi?Ce.value*30:0);x.position.x=Math.cos(g)*.03,x.position.y=Math.sin(g)*.03}),(I0-=n)<0&&(I0=.2,Za()));let d=ii[P.cur],f=he==="play"&&Zn&&d?mo/d.z:he==="fall"?mo+9:mo;if(Ga+=(f-Ga)*Math.min(1,n*12),Math.abs(Ga-Ne.fov)>.05&&(Ne.fov=Ga,Ne.updateProjectionMatrix()),_s.visible=he==="play"&&!(Zn&&d&&d.scope),d){P.up=Math.min(1,(P.up||0)+n*4);let x=pi[P.cur],m=P.rl>0?Math.sin(Me(P.rl/d.rl,0,1)*Math.PI):0;if(x.position.set((Zn?-_s.position.x/_s.scale.x:0)+Math.sin(Ba*1.35)*.012*p,(Zn?-.085:-.2)-(1-P.up)*.3-m*.16+Math.abs(Math.cos(Ba*1.35))*.012*p,-.5+po*1.1),x.rotation.set(po*1.6+m*.7,Zn?0:.05,m*.35),d.melee){P.sw=Math.max(0,(P.sw||0)-n*3.6);let g=P.sw?1-P.sw:0,y=Math.sin(Math.min(1,g*1.5)*3.14);x.position.set(-.02-y*.12+(P.sd||1)*(g?(.5-g)*.55:0),-.2-(1-P.up)*.3+y*.1,-.5-y*.16),x.rotation.set(.62-y*.75,(P.sd||1)*(g?(.5-g)*2.3:0)+.12,(P.sd||1)*(g?-1.25*y:0)+.18)}}Xa.intensity*=Math.pow(1e-7,n),Xa.intensity<14&&(pr.visible=!1),ys.visible&&(ys.t-=n)<0&&(ys.visible=!1);for(let x of Ih)if(x.visible){if(x.t-=n,x.t<=0){x.visible=!1;continue}x.v.y+=x.g*n,x.position.addScaledVector(x.v,n);let m=x.t/x.l;x.scale.setScalar(x.k*(1+(1-m)*x.w)),x.material.opacity=x.o*m}let u=Me((W.y-10)/200,0,1);Se.fog.density=.0195*(1-u)+.0015*u,$n.water.material.uniforms.uF.value=Se.fog.density,$n.sky.position.copy(Ne.position),GM(n)}var Vd=0,mf,za=16.7,Rh=0,fr=0;function K0(n){mf=requestAnimationFrame(K0);let t=n-Vd,e=Math.min(.05,t/1e3||0);Vd&&!document.hidden&&t<250&&(za+=(t-za)*.06,Rh=za>25?Rh+t:0,fr=za<18.6?fr+t:0,Rh>1500&&ji>y0?(Oa=ji,ji=Math.max(y0,ji*.86),Rh=fr=0,za=20,Ya()):fr>5e3&&ji<Oa*.94?(ji=Math.min(Oa*.95,ji*1.12),fr=0,Ya()):fr>3e4&&Oa<qa&&(Oa=qa,fr=0)),Vd=n,pf(e),es.render(Se,Ne)}async function cS(){let n=[],t=[0,1,2,3,4,5,6].map(i=>gr(0,-20-i*3,i)),e=Ji();Se.add(e),Se.traverse(i=>{n.push([i,i.visible,i.frustumCulled]),i.visible=!0,i.frustumCulled=!1});try{await Promise.race([es.compileAsync(Se,Ne),new Promise(i=>setTimeout(i,6e3))])}catch{}es.render(Se,Ne),n.forEach(([i,s,r])=>{i.visible=s,i.frustumCulled=r}),await new Promise(i=>setTimeout(i,60)),t.forEach(i=>Se.remove(i.g)),Se.remove(e),document.body.classList.add("ready"),ut("#go").disabled=!1,ut("#go").textContent="\u958B\u59CB\u8FFD\u6BBA",mf=requestAnimationFrame(K0)}addEventListener("resize",Ya);Ya();Ga=mo;L0();bs("title");window.HUNT={step:pf,torch:()=>ns.intensity=150,go:bs,land:q0,board:df,jump:ff,openChute:Fh,alarm:tl,flee:N0,rocket:mi,finish:Yd,equip:xr,shoot:V0,goSpot:Uh,G:()=>P,bs:E,P:W,SC:Ke,size:Ya,aimSet:vo,info:es.info,cam:Ne,look:(n,t)=>{Be=n,Li=t},draw:()=>es.render(Se,Ne),stop:()=>cancelAnimationFrame(mf),dpr:()=>ji,snd:t0,list:X0,men:xi,callMen:D0,callBee:tf,tie:F0,toss:Ka,mission:nf,board2:B0,callGang:z0,boom:sf,fire2:$n.fire,dawn:of,capture:k0,crate2:n=>{let t=gr(W.x,W.z,n);Gn.push(t)},gang:ke,chop:Oe,sword:()=>Gn.find(n=>n.k===3),mode:()=>he,crates:()=>Gn,give:n=>{P.slots[n]={n:ii[n].mag},xr(n)},fire:n=>{gi=go=n},key:qn};pf(.016);cS();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
