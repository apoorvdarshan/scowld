var Mp=0,su=1,Ep=2;var Ws=1,Sp=2,qr=3,Mi=0,Kt=1,_t=2,Xs=0,vs=1,si=2,ru=3,ou=4,bp=5;var qs=100,wp=101,Tp=102,Ap=103,Rp=104,Cp=200,Pp=201,Ip=202,Lp=203,au=204,lu=205,Np=206,Up=207,Dp=208,Op=209,Fp=210,Bp=211,kp=212,Hp=213,Vp=214,ul=0,dl=1,fl=2,Ar=3,pl=4,ml=5,gl=6,_l=7,Ul=0,zp=1,Gp=2,Ei=0,cu=1,hu=2,uu=3,du=4,fu=5,pu=6,mu=7,Xh="attached",Wp="detached",gu=300,ns=301,ys=302,$o=303,Zo=304,mi=1e3,Hn=1001,ps=1002,At=1003,Yr=1004;var Jo=1005;var Zt=1006,Dl=1007;var Si=1008;var Rn=1009,_u=1010,xu=1011,jr=1012,Ol=1013,ri=1014,fn=1015,Bn=1016,Fl=1017,Bl=1018,Ys=1020,vu=35902,yu=35899,Mu=1021,Eu=1022,Wn=1023,gi=1026,bi=1027,kl=1028,Hl=1029,wi=1030,Vl=1031;var zl=1033,Ko=33776,Qo=33777,ea=33778,ta=33779,Gl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,jl=37492,$l=37496,Zl=37488,Jl=37489,na=37490,Kl=37491,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,_c=36284,ia=36285,xc=36286;var Ds=2300,Os=2301,cl=2302,qh=2303,Yh=2400,jh=2401,$h=2402,Xp=2500;var Su=0,sa=1,$r=2,qp=3200;var js=0,Yp=1,is="",Ht="srgb",vn="srgb-linear",Ro="linear",gt="srgb";var hl=7680;var jp=519,$p=512,Zp=513,Jp=514,bu=515,Kp=516,Qp=517,wu=518,Tu=519,Au=35044,Ru=35048;var Cu="300 es",Vn=2e3,Rr=2001;function __(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var x_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(x_.Float16Array=Float16Array);function v_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function em(){let i=Cr("canvas");return i.style.display="block",i}var Rf={},Pr=null;function Co(...i){let e="THREE."+i.shift();Pr?Pr("log",e,...i):console.log(e,...i)}function tm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=tm(i);let e="THREE."+i.shift();if(Pr)Pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=tm(i);let e="THREE."+i.shift();if(Pr)Pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zn(...i){let e=i.join(" ");e in Rf||(Rf[e]=!0,Ne(...i))}function nm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var im={[ul]:ul,[fl]:gl,[pl]:pl,[Ar]:ml,[dl]:dl,[gl]:fl,[_l]:_l,[ml]:Ar},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cf=1234567,To=Math.PI/180,Fs=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Pu(i,e){return(i%e+e)%e}function y_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function M_(i,e,t){return i!==e?(t-i)/(e-i):0}function Ao(i,e,t){return(1-t)*i+t*e}function E_(i,e,t,n){return Ao(i,e,1-Math.exp(-t*n))}function S_(i,e=1){return e-Math.abs(Pu(i,e*2)-e)}function b_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function w_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function T_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function A_(i,e){return i+Math.random()*(e-i)}function R_(i){return i*(.5-Math.random())}function C_(i){i!==void 0&&(Cf=i);let e=Cf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function P_(i){return i*To}function I_(i){return i*Fs}function L_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function N_(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ra(i){return Math.pow(2,Math.floor(Math.log2(i)))}function U_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ce={DEG2RAD:To,RAD2DEG:Fs,generateUUID:Ti,clamp:nt,euclideanModulo:Pu,mapLinear:y_,inverseLerp:M_,lerp:Ao,damp:E_,pingpong:S_,smoothstep:b_,smootherstep:w_,randInt:T_,randFloat:A_,randFloatSpread:R_,seededRandom:C_,degToRad:P_,radToDeg:I_,isPowerOfTwo:L_,ceilPowerOfTwo:N_,floorPowerOfTwo:ra,setQuaternionFromProperEuler:U_,normalize:Lu,denormalize:Iu},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},K=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){let v=Math.acos(g),T=Math.sin(v);p=Math.sin(p*v)/T,a=Math.sin(a*v)/T,l=l*p+d*a,c=c*p+f*a,h=h*p+m*a,u=u*p+_*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+m*a,u=u*p+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xh.copy(this).projectOnVector(e),this.sub(xh)}reflect(e){return this.sub(xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new A,Pf=new K,Ie=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],v=s[1],T=s[4],E=s[7],S=s[2],M=s[5],x=s[8];return r[0]=o*_+a*v+l*S,r[3]=o*g+a*T+l*M,r[6]=o*p+a*E+l*x,r[1]=c*_+h*v+u*S,r[4]=c*g+h*T+u*M,r[7]=c*p+h*E+u*x,r[2]=d*_+f*v+m*S,r[5]=d*g+f*T+m*M,r[8]=d*p+f*E+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(e,t)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-e)),this}translate(e,t){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vh=new Ie,If=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D_(){let i={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vn]:{primaries:e,whitePoint:n,transfer:Ro,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var Ke=D_();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Cr("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},O_=0,Ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:O_++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yh(s[o].image)):r.push(yh(s[o]))}else r=yh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var F_=0,Mh=new A,Jt=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=Zt,o=Si,a=Wn,l=Rn,c=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=Ti(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mi:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case ps:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mi:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case ps:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=gu;Jt.DEFAULT_ANISOTROPY=1;var ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(f+1)/2,S=(p+1)/2,M=(h+d)/4,x=(u+_)/4,y=(m+g)/4;return T>E&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=x/n):E>S?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=M/s,r=y/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Po=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Me=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B_,e,k_)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),cs.crossVectors(n,Un),cs.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),cs.crossVectors(n,Un)),cs.normalize(),Pa.crossVectors(Un,cs),s[0]=cs.x,s[4]=Pa.x,s[8]=Un.x,s[1]=cs.y,s[5]=Pa.y,s[9]=Un.y,s[2]=cs.z,s[6]=Pa.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],T=n[7],E=n[11],S=n[15],M=s[0],x=s[4],y=s[8],I=s[12],C=s[1],L=s[5],F=s[9],D=s[13],k=s[2],R=s[6],O=s[10],U=s[14],V=s[3],z=s[7],q=s[11],ue=s[15];return r[0]=o*M+a*C+l*k+c*V,r[4]=o*x+a*L+l*R+c*z,r[8]=o*y+a*F+l*O+c*q,r[12]=o*I+a*D+l*U+c*ue,r[1]=h*M+u*C+d*k+f*V,r[5]=h*x+u*L+d*R+f*z,r[9]=h*y+u*F+d*O+f*q,r[13]=h*I+u*D+d*U+f*ue,r[2]=m*M+_*C+g*k+p*V,r[6]=m*x+_*L+g*R+p*z,r[10]=m*y+_*F+g*O+p*q,r[14]=m*I+_*D+g*U+p*ue,r[3]=v*M+T*C+E*k+S*V,r[7]=v*x+T*L+E*R+S*z,r[11]=v*y+T*F+E*O+S*q,r[15]=v*I+T*D+E*U+S*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15],v=l*f-c*d,T=a*f-c*u,E=a*d-l*u,S=o*f-c*h,M=o*d-l*h,x=o*u-a*h;return t*(_*v-g*T+p*E)-n*(m*v-g*S+p*M)+s*(m*T-_*S+p*x)-r*(m*E-_*M+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],v=t*a-n*o,T=t*l-s*o,E=t*c-r*o,S=n*l-s*a,M=n*c-r*a,x=s*c-r*l,y=h*_-u*m,I=h*g-d*m,C=h*p-f*m,L=u*g-d*_,F=u*p-f*_,D=d*p-f*g,k=v*D-T*F+E*L+S*C-M*I+x*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/k;return e[0]=(a*D-l*F+c*L)*R,e[1]=(s*F-n*D-r*L)*R,e[2]=(_*x-g*M+p*S)*R,e[3]=(d*M-u*x-f*S)*R,e[4]=(l*C-o*D-c*I)*R,e[5]=(t*D-s*C+r*I)*R,e[6]=(g*E-m*x-p*T)*R,e[7]=(h*x-d*E+f*T)*R,e[8]=(o*F-a*C+c*y)*R,e[9]=(n*C-t*F-r*y)*R,e[10]=(m*M-_*E+p*v)*R,e[11]=(u*E-h*M-f*v)*R,e[12]=(a*I-o*L-l*y)*R,e[13]=(t*L-n*I+s*y)*R,e[14]=(_*T-m*S-g*v)*R,e[15]=(h*S-u*T+d*v)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,v=l*c,T=l*h,E=l*u,S=n.x,M=n.y,x=n.z;return s[0]=(1-(_+p))*S,s[1]=(f+E)*S,s[2]=(m-T)*S,s[3]=0,s[4]=(f-E)*M,s[5]=(1-(d+p))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(m+T)*x,s[9]=(g-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=cr.set(s[0],s[1],s[2]).length(),a=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,h=1/a,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Vn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Rr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Vn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Rr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new A,Zn=new Me,B_=new A(0,0,0),k_=new A(1,1,1),cs=new A,Pa=new A,Un=new A,Nf=new Me,Uf=new K,mt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mt.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H_=0,Df=new A,hr=new K,Bi=new Me,Ia=new A,fo=new A,V_=new A,z_=new K,Of=new A(1,0,0),Ff=new A(0,1,0),Bf=new A(0,0,1),kf={type:"added"},G_={type:"removed"},ur={type:"childadded",child:null},Eh={type:"childremoved",child:null},Sh=!0,bh=!0,ht=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new mt,n=new K,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ie}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Sh,this.matrixWorldAutoUpdate=bh,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(Ff,e)}rotateZ(e){return this.rotateOnAxis(Bf,e)}translateOnAxis(e,t){return Df.copy(e).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(Ff,e)}translateZ(e){return this.translateOnAxis(Bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ia.copy(e):Ia.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(fo,Ia,this.up):Bi.lookAt(Ia,fo,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Bi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kf),ur.child=e,this.dispatchEvent(ur),ur.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G_),Eh.child=e,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kf),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,V_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,z_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh=e}};ht.DEFAULT_UP=new A(0,1,0);var ot=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},W_={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(W_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function wh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Pu(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wh(o,r,e+1/3),this.g=wh(o,r,e),this.b=wh(o,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=sm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Ke.workingToColorSpace(dn.copy(this),e),Math.round(nt(dn.r*255,0,255))*65536+Math.round(nt(dn.g*255,0,255))*256+Math.round(nt(dn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Ht){Ke.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Ps),Jn.s===0&&(Jn.h=Ps.h),Ps.s===0&&(Ps.h=Jn.h);let n=Ao(Jn.h,Ps.h,t),s=Ao(Jn.s,Ps.s,t),r=Ao(Jn.l,Ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new ee;ee.NAMES=sm;var Xi=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mt,this.environmentIntensity=1,this.environmentRotation=new mt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new A,ki=new A,Th=new A,Hi=new A,dr=new A,fr=new A,Hf=new A,Ah=new A,Rh=new A,Ch=new A,Ph=new ct,Ih=new ct,Lh=new ct,Ur=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),ki.subVectors(n,t),Th.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(ki),l=Kn.dot(Th),c=ki.dot(ki),h=ki.dot(Th),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ph.setScalar(0),Ih.setScalar(0),Lh.setScalar(0),Ph.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,n),Lh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ph,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Lh,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),ki.subVectors(e,t),Kn.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),Kn.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,n),fr.subVectors(r,n),Ah.subVectors(e,n);let l=dr.dot(Ah),c=fr.dot(Ah);if(l<=0&&c<=0)return t.copy(n);Rh.subVectors(e,s);let h=dr.dot(Rh),u=fr.dot(Rh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(dr,o);Ch.subVectors(e,r);let f=dr.dot(Ch),m=fr.dot(Ch);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(fr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Hf.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Hf,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(dr,o).addScaledVector(fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(po),Na.subVectors(this.max,po),pr.subVectors(e.a,po),mr.subVectors(e.b,po),gr.subVectors(e.c,po),!Nh(X_,pr,mr,gr,Na)))return!1;hs.subVectors(mr,pr),us.subVectors(gr,mr),Is.subVectors(pr,gr);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Is.z,Is.y,hs.z,0,-hs.x,us.z,0,-us.x,Is.z,0,-Is.x,-hs.y,hs.x,0,-us.y,us.x,0,-Is.y,Is.x,0];return Nh(t,pr,mr,gr,Na)?(Ua.crossVectors(hs,us),t=[Ua.x,Ua.y,Ua.z],Nh(t,pr,mr,gr,Na)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new A,new A,new A,new A,new A,new A,new A,new A],Qn=new A,La=new On,pr=new A,mr=new A,gr=new A,hs=new A,us=new A,Is=new A,po=new A,Na=new A,Ua=new A,Ls=new A,X_=[1,0,0,0,1,0,0,0,1];function Nh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ls.fromArray(i,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gt=new A,Da=new ve,q_=0,Ue=class extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Au,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Iu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lu(e,this.array)}};var Dr=class extends Ue{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends Ue{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends Ue{constructor(e,t,n){super(new Float32Array(e),t,n)}},Y_=new On,mo=new A,Uh=new A,wn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Y_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(Uh)),this.expandByPoint(mo.copy(e.center).sub(Uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},j_=0,kn=new Me,Dh=new ht,_r=new A,Dn=new On,go=new On,di=new A,Oa=new A,Fa=new A,Be=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(__(e)?Or:Dr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oa.addVectors(this.boundingBox.min,Dn.min),Fa.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Oa),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(Oa.addVectors(Dn.min,go.min),Fa.addVectors(Dn.max,go.max),Dn.expandByPoint(Oa),Dn.expandByPoint(Fa)):(Dn.expandByPoint(go.min),Dn.expandByPoint(go.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)di.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(di));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)di.fromBufferAttribute(a,c),l&&(_r.fromBufferAttribute(e,c),di.add(_r)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new A,l[I]=new A;let h=new A,u=new A,d=new A,f=new ve,m=new ve,_=new ve,g=new A,p=new A;function v(I,C,L){c[I]=c[C]=c[L]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),_.sub(f);let F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(F),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(F),a[I].add(g),a[C].add(g),a[L].add(g),l[I].add(p),l[C].add(p),l[L].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,C=T.length;I<C;++I){let L=T[I],F=L.start,D=L.count;for(let k=F,R=Math.min(e.count,F+D);k<R;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new A,S=new A,M=new A,x=new A;function y(I){M.fromBufferAttribute(s,I),x.copy(M);let C=a[I];E.copy(C),E.sub(M.multiplyScalar(M.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),S.crossVectors(x,C);let F=S.dot(l[I])<0?-1:1;o.setXYZW(I,E.x,E.y,E.z,F)}for(let I=0,C=n.count;I<C;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ue(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Ue(d,h,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Vf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var xn=new A,ti=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?vc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ue(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Iu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lu(e,this.data.array)}},Oh=new A,$_=new A,Z_=new Ie,ei=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oh.subVectors(n,t).cross($_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Z_.getNormalMatrix(e),s=this.coplanarPoint(Oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},J_=0,nn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=vs,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=lu,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fr=class extends nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xr,_o=new A,vr=new A,yr=new A,Mr=new ve,xo=new ve,rm=new Me,Ba=new A,vo=new A,ka=new A,zf=new ve,Fh=new ve,Gf=new ve,Io=class extends ht{constructor(e=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new Be;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xi(t,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new ti(n,3,0,!1)),xr.setAttribute("uv",new ti(n,2,3,!1))}this.geometry=xr,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),rm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ha(Ba.set(-.5,-.5,0),yr,o,vr,s,r),Ha(vo.set(.5,-.5,0),yr,o,vr,s,r),Ha(ka.set(.5,.5,0),yr,o,vr,s,r),zf.set(0,0),Fh.set(1,0),Gf.set(1,1);let a=e.ray.intersectTriangle(Ba,vo,ka,!1,_o);if(a===null&&(Ha(vo.set(-.5,.5,0),yr,o,vr,s,r),Fh.set(0,1),a=e.ray.intersectTriangle(Ba,ka,vo,!1,_o),a===null))return;let l=e.ray.origin.distanceTo(_o);l<e.near||l>e.far||t.push({distance:l,point:_o.clone(),uv:Ur.getInterpolation(_o,Ba,vo,ka,zf,Fh,Gf,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ha(i,e,t,n,s,r){Mr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(xo.x=r*Mr.x-s*Mr.y,xo.y=s*Mr.x+r*Mr.y):xo.copy(Mr),i.copy(e),i.x+=xo.x,i.y+=xo.y,i.applyMatrix4(rm)}var zi=new A,Bh=new A,Va=new A,za=new A,ms=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bh.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),za.copy(this.origin).sub(Bh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=za.dot(this.direction),l=-za.dot(Va),c=za.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bh).addScaledVector(Va,d),f}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,p=n.x-o.x,v=n.y-o.y,T=n.z-o.z,E=Math.abs(l),S=Math.abs(c),M=Math.abs(h),x,y,I,C,L,F,D,k,R,O,U,V;if(E>=S&&E>=M?(I=l,F=u,R=m,V=p,l>=0?(x=c,y=h,C=d,L=f,D=_,k=g,O=v,U=T):(x=h,y=c,C=f,L=d,D=g,k=_,O=T,U=v)):S>=M?(I=c,F=d,R=_,V=v,c>=0?(x=h,y=l,C=f,L=u,D=g,k=m,O=T,U=p):(x=l,y=h,C=u,L=f,D=m,k=g,O=p,U=T)):(I=h,F=f,R=g,V=T,h>=0?(x=l,y=c,C=u,L=d,D=m,k=_,O=p,U=v):(x=c,y=l,C=d,L=u,D=_,k=m,O=v,U=p)),I===0)return null;let z=x/I,q=y/I,ue=1/I,Se=C-z*F,je=L-q*F,J=D-z*R,_e=k-q*R,be=O-z*V,De=U-q*V,xe=be*_e-De*J,We=Se*De-je*be,Nt=J*je-_e*Se;if(s){if(xe<0||We<0||Nt<0)return null}else if((xe<0||We<0||Nt<0)&&(xe>0||We>0||Nt>0))return null;let Fe=xe+We+Nt;if(Fe===0)return null;let dt=ue*(xe*F+We*R+Nt*V);return(Fe>0?dt<0:dt>0)?null:this.at(dt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class extends nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mt,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wf=new Me,Ns=new ms,Ga=new wn,Xf=new A,Wa=new A,Xa=new A,qa=new A,qf=new A,Yf=new A,jf=new A,Ya=new ve,ja=new ve,$a=new ve,kh=new ct,Za=new ct,$f=new A,Ja=new A,it=class extends ht{constructor(e=new Be,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Za.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(kh.fromBufferAttribute(o[c],t),a?Za.addScaledVector(kh,u):Za.addScaledVector(kh.sub(n),u))}n.add(Za)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(Ga.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Ga,Xf)===null||Ns.origin.distanceToSquared(Xf)>(e.far-e.near)**2))&&(Wf.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(Wf),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let E=v,S=T;E<S;E+=3){let M=a.getX(E),x=a.getX(E+1),y=a.getX(E+2);s=Ka(this,p,e,n,c,h,u,M,x,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let v=a.getX(g),T=a.getX(g+1),E=a.getX(g+2);s=Ka(this,o,e,n,c,h,u,v,T,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let E=v,S=T;E<S;E+=3){let M=E,x=E+1,y=E+2;s=Ka(this,p,e,n,c,h,u,M,x,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let v=g,T=g+1,E=g+2;s=Ka(this,o,e,n,c,h,u,v,T,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function K_(i,e,t,n,s,r,o,a){let l;if(e.side===Kt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Mi,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ja);return c<t.near||c>t.far?null:{distance:c,point:Ja.clone(),object:i}}function Ka(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Wa),i.getVertexAttribute("position",l,Xa),i.getVertexAttribute("position",c,qa);let h=K_(i,e,t,n,Wa,Xa,qa,$f);if(h){let u=new A;Ur.getBarycoord($f,Wa,Xa,qa,u),s&&(i.getVertexAttribute("uv",a,Ya),i.getVertexAttribute("uv",l,ja),i.getVertexAttribute("uv",c,$a),h.uv=new ve().addScaledVector(Ya,u.x).addScaledVector(ja,u.y).addScaledVector($a,u.z)),r&&(i.getVertexAttribute("uv1",a,Ya),i.getVertexAttribute("uv1",l,ja),i.getVertexAttribute("uv1",c,$a),h.uv1=new ve().addScaledVector(Ya,u.x).addScaledVector(ja,u.y).addScaledVector($a,u.z)),o&&(i.getVertexAttribute("normal",a,qf),i.getVertexAttribute("normal",l,Yf),i.getVertexAttribute("normal",c,jf),h.normal=new A().addScaledVector(qf,u.x).addScaledVector(Yf,u.y).addScaledVector(jf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};Ur.getNormal(Wa,Xa,qa,d.normal),h.face=d,h.barycoord=u}return h}var yo=new ct,Zf=new ct,Jf=new ct,Kf=new ct,Mo=new ct,Qa=new A,Hh=new wn,Qf=new Me,Vh=new ms,qi=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xh,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hh.copy(this.boundingSphere),Hh.applyMatrix4(s),e.ray.intersectsSphere(Hh)!==!1&&(Qf.copy(s).invert(),Vh.copy(e.ray).applyMatrix4(Qf),!(this.boundingBox!==null&&Vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Mo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Mo),n.x=Mo.x,n.y=Mo.y,n.z=Mo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Zf.fromBufferAttribute(s.attributes.skinIndex,e),Jf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(yo.copy(t),t.set(0,0,0,0)):(yo.set(t.x,t.y,t.z,1),t.set(0,0,0)),yo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Jf.getComponent(r);if(o!==0){let a=Zf.getComponent(r);Kf.copy(yo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Kf,o)}}return t.isVector4&&(t.w=yo.w),t.applyMatrix4(this.bindMatrixInverse)}},Yi=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Br=class extends Jt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=At,h=At,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ep=new Me,Q_=new Me,yn=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Me;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Q_;ep.multiplyMatrices(a,t[r]),ep.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Br(t,e,e,Wn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ne("Skeleton: No bone found with UUID:",r),o=new Yi),this.bones.push(o),this.boneInverses.push(new Me().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ni=class extends Ue{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new Me,tp=new Me,el=[],np=new On,ex=new Me,Eo=new it,So=new wn,Lo=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ex)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),np.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(np)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),So.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),e.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),tp.multiplyMatrices(n,Er),Eo.matrixWorld=tp,Eo.raycast(e,el);for(let o=0,a=el.length;o<a;o++){let l=el[o];l.instanceId=r,l.object=this,t.push(l)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(s*this.count),s,this.count,kl,fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new wn,tx=new ve(.5,.5),tl=new A,gs=class{constructor(e=new ei,t=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],T=r[13],E=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,p-m,S-v).normalize(),s[1].setComponents(c+o,f+h,p+m,S+v).normalize(),s[2].setComponents(c+a,f+u,p+_,S+T).normalize(),s[3].setComponents(c-a,f-u,p-_,S-T).normalize(),n)s[4].setComponents(l,d,g,E).normalize(),s[5].setComponents(c-l,f-d,p-g,S-E).normalize();else if(s[4].setComponents(c-l,f-d,p-g,S-E).normalize(),t===Vn)s[5].setComponents(c+l,f+d,p+g,S+E).normalize();else if(t===Rr)s[5].setComponents(l,d,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=tx.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(tl.x=s.normal.x>0?e.max.x:e.min.x,tl.y=s.normal.y>0?e.max.y:e.min.y,tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ip=new Me,Ml=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ip.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gs),n[s].setFromProjectionMatrix(ip,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var on=class extends nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},El=new A,Sl=new A,sp=new Me,bo=new ms,nl=new wn,zh=new A,rp=new A,ji=class extends ht{constructor(e=new Be,t=new on){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)El.fromBufferAttribute(t,s-1),Sl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=El.distanceTo(Sl);e.setAttribute("lineDistance",new Qe(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;sp.copy(s).invert(),bo.copy(e.ray).applyMatrix4(sp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=h.getX(_),v=h.getX(_+1),T=il(this,e,bo,l,p,v,_);T&&t.push(T)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=il(this,e,bo,l,_,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=il(this,e,bo,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=il(this,e,bo,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function il(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(El.fromBufferAttribute(a,s),Sl.fromBufferAttribute(a,r),t.distanceSqToSegment(El,Sl,zh,rp)>n)return;zh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zh);if(!(c<e.near||c>e.far))return{distance:c,point:rp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var op=new A,ap=new A,Tn=class extends ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)op.fromBufferAttribute(t,s),ap.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+op.distanceTo(ap);e.setAttribute("lineDistance",new Qe(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},No=class extends ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},kr=class extends nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lp=new Me,Zh=new ms,sl=new wn,rl=new A,Bs=class extends ht{constructor(e=new Be,t=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;lp.copy(s).invert(),Zh.copy(e.ray).applyMatrix4(lp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);rl.fromBufferAttribute(u,g),cp(rl,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)rl.fromBufferAttribute(u,m),cp(rl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cp(i,e,t,n,s,r,o){let a=Zh.distanceSqToPoint(i);if(a<t){let l=new A;Zh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Uo=class extends Jt{constructor(e=[],t=ns,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Do=class extends Jt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Jt{constructor(e,t,n=ri,s,r,o,a=At,l=At,c,h=gi,u=1){if(h!==gi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oo=class extends $i{constructor(e,t=ri,n=ns,s,r,o=At,a=At,l,c=gi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fo=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gn=class i extends Be{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function m(_,g,p,v,T,E,S,M,x,y,I){let C=E/x,L=S/y,F=E/2,D=S/2,k=M/2,R=x+1,O=y+1,U=0,V=0,z=new A;for(let q=0;q<O;q++){let ue=q*L-D;for(let Se=0;Se<R;Se++){let je=Se*C-F;z[_]=je*v,z[g]=ue*T,z[p]=k,c.push(z.x,z.y,z.z),z[_]=0,z[g]=0,z[p]=M>0?1:-1,h.push(z.x,z.y,z.z),u.push(Se/x),u.push(1-q/y),U+=1}}for(let q=0;q<y;q++)for(let ue=0;ue<x;ue++){let Se=d+ue+R*q,je=d+ue+R*(q+1),J=d+(ue+1)+R*(q+1),_e=d+(ue+1)+R*q;l.push(Se,je,_e),l.push(je,J,_e),V+=6}a.addGroup(f,V,I),f+=V,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Bo=class i extends Be{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new A,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Hr=class i extends Be{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=n/2,p=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function v(){let E=new A,S=new A,M=0,x=(t-e)/n;for(let y=0;y<=r;y++){let I=[],C=y/r,L=C*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,k=D*l+a,R=Math.sin(k),O=Math.cos(k);S.x=L*R,S.y=-C*n+g,S.z=L*O,u.push(S.x,S.y,S.z),E.set(R,x,O).normalize(),d.push(E.x,E.y,E.z),f.push(D,1-C),I.push(m++)}_.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let C=_[I][y],L=_[I+1][y],F=_[I+1][y+1],D=_[I][y+1];(e>0||I!==0)&&(h.push(C,L,D),M+=3),(t>0||I!==r-1)&&(h.push(L,F,D),M+=3)}c.addGroup(p,M,0),p+=M}function T(E){let S=m,M=new ve,x=new A,y=0,I=E===!0?e:t,C=E===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),m++;let L=m;for(let F=0;F<=s;F++){let k=F/s*l+a,R=Math.cos(k),O=Math.sin(k);x.x=I*O,x.y=g*C,x.z=I*R,u.push(x.x,x.y,x.z),d.push(0,C,0),M.x=R*.5+.5,M.y=O*.5*C+.5,f.push(M.x,M.y),m++}for(let F=0;F<s;F++){let D=S+F,k=L+F;E===!0?h.push(k,k+1,D):h.push(k+1,k,D),y+=3}c.addGroup(p,y,E===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fn=class i extends Hr{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wt=class i extends Be{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let v=p*d-o;for(let T=0;T<c;T++){let E=T*u-r;m.push(E,-v,0),_.push(0,0,1),g.push(T/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let T=v+c*p,E=v+c*(p+1),S=v+1+c*(p+1),M=v+1+c*p;f.push(T,E,M),f.push(E,S,M)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vr=class i extends Be{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,d=new A,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let v=[],T=p/n,E=o+T*a,S=e*Math.cos(E),M=Math.sqrt(e*e-S*S),x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let I=y/t,C=s+I*r;u.x=-M*Math.cos(C),u.y=S,u.z=M*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(I+x,1-T),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let T=h[p][v+1],E=h[p][v],S=h[p+1][v],M=h[p+1][v+1];(p!==0||o>0)&&f.push(T,E,M),(p!==n-1||l<Math.PI)&&f.push(E,S,M)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ks=class i extends Be{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new A,f=new A,m=new A;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,T=(s+1)*(_-1)+g,E=(s+1)*_+g;l.push(p,v,E),l.push(v,T,E)}this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(hp(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let s in n)e[s]=n[s]}return e}function hp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var yc={clone:$s,merge:pn},ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ix,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new A().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bl=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hs=class extends nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends Hs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _s=class extends nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mt,this.combine=Ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wl=class extends nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function rx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function up(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function ox(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jh:r=e,a=2*t-n;break;case $h:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jh:o=e,l=2*n-t;break;case $h:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,T=(-1-f)*g+(1.5+f)*_+.5*m,E=f*g-f*_;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+v*o[c+S]+T*o[l+S]+E*o[u+S];return r}},Rl=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Cl=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pl=class extends vi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],p=f*d+m*2,v=u[p],T=u[p+1],E=e*d+m*2,S=h[E],M=h[E+1],x=lx(n,t,v,S,s);r[m]=om(x,_,T,M,g)}return r}};function om(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ax(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function lx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=om(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ax(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),wo(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break;case qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;wo(this.settings)&&(dp(this.settings.inTangents,e),dp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;wo(this.settings)&&(fp(this.settings.inTangents,e),fp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){He("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&v_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Os;var Zi=class extends An{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ds;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};ko.prototype.ValueTypeName="color";var ii=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};ii.prototype.ValueTypeName="number";var Il=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)K.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ji=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};Ji.prototype.ValueTypeName="quaternion";Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends An{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Ds;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};xs.prototype.ValueTypeName="vector";var Ho=class{constructor(e="",t=-1,n=[],s=Xp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(hx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(An.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=rx(l);l=up(l,1,h),c=up(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ii(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function cx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ii;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return ko;case"quaternion":return Ji;case"bool":case"boolean":return Zi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function hx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=cx(i.type);if(i.times===void 0){let n=[],s=[];ox(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),wo(i.settings)&&(t.settings={inTangents:fs(i.settings.inTangents,Float32Array),outTangents:fs(i.settings.outTangents,Float32Array)}),t}var pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(pp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!pp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function pp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ll=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},am=new Ll,yi=class{constructor(e){this.manager=e!==void 0?e:am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},Jh=class extends Error{constructor(e,t){super(e),this.response=t}},zr=class extends yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:s});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Gi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,g=new ReadableStream({start(p){v();function v(){u.read().then(({done:T,value:E})=>{if(T)p.close();else{_+=E.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let M=0,x=h.length;M<x;M++){let y=h[M];y.onProgress&&y.onProgress(S)}p.enqueue(E),v()}},T=>{p.error(T)})}}});return new Response(g)}else throw new Jh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{pi.add(`file:${e}`,c);let h=Gi[e];delete Gi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Gi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Gi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sr=new WeakMap,Gr=class extends yi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Sr.get(o);u===void 0&&(u=[],Sr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Cr("img");function l(){h(),t&&t(this);let u=Sr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Sr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),pi.remove(`image:${e}`);let d=Sr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Vo=class extends yi{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,o=new Gr(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Vs=class extends ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Gh=new Me,mp=new A,gp=new A,Wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(mp),gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Gh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Rr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ol=new A,al=new K,fi=new A,Qi=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ol,al,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ol,al,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new A,_p=new ve,xp=new ve,$t=class extends Qi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,_p,xp),t.subVectors(xp,_p)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kh=class extends Wr{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Fs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zo=class extends Vs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qh=class extends Wr{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Go=class extends Vs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zs=class extends Qi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eu=class extends Wr{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Wo=class extends Vs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var es=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Xo=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wh=new WeakMap,qo=class extends yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Wh.has(o)===!0?(s&&s(Wh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Wh.set(l,c),pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var br=-90,wr=1,Xr=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(br,wr,e,t);s.layers=this.layers,this.add(s);let r=new $t(br,wr,e,t);r.layers=this.layers,this.add(r);let o=new $t(br,wr,e,t);o.layers=this.layers,this.add(o);let a=new $t(br,wr,e,t);a.layers=this.layers,this.add(a);let l=new $t(br,wr,e,t);l.layers=this.layers,this.add(l);let c=new $t(br,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Nl=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",ux=new RegExp("["+Uu+"]","g"),Du="[^"+Uu+"]",dx="[^"+Uu.replace("\\.","")+"]",fx=/((?:WC+[\/:])*)/.source.replace("WC",Du),px=/(WCOD+)?/.source.replace("WCOD",dx),mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),gx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),_x=new RegExp("^"+fx+px+mx+gx+"$"),xx=["material","materials","bones","map"],ll=["__proto__","constructor","prototype"],tu=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ux,"")}static parseTrackName(e){let t=_x.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(ll.includes(n)||ll.includes(t.objectIndex)||ll.includes(s)||ll.includes(r)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=tu;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uw=new Float32Array(1);var ts=class{constructor(e,t,n,s,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},vp=new Me,Yo=class{constructor(e,t,n=0,s=1/0){this.ray=new ms(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vp),this}intersectObject(e,t=!0,n=[]){return nu(e,this,n,t),n.sort(yp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nu(e[s],this,n,t);return n.sort(yp),n}};function yp(i,e){return i.distance-e.distance}function nu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)nu(r[o],e,t,!0)}}var iu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var jo=class extends Tn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Be;s.setAttribute("position",new Qe(t,3)),s.setAttribute("color",new Qe(n,3));let r=new on({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,n){let s=new ee,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Ou(i,e,t,n){let s=vx(n);switch(t){case Mu:return i*e;case kl:return i*e/s.components*s.byteLength;case Hl:return i*e/s.components*s.byteLength;case wi:return i*e*2/s.components*s.byteLength;case Vl:return i*e*2/s.components*s.byteLength;case Eu:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case zl:return i*e*4/s.components*s.byteLength;case Ko:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:case ql:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case Xl:return Math.max(i,8)*Math.max(e,8)/2;case Yl:case jl:case Zl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $l:case na:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vx(i){switch(i){case Rn:case _u:return{byteLength:1,components:1};case jr:case xu:case Bn:return{byteLength:2,components:1};case Fl:case Bl:return{byteLength:2,components:4};case ri:case Ol:case fn:return{byteLength:4,components:1};case vu:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yx(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let _=d[f],g=d[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){let g=d[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ex=`#ifdef USE_ALPHAHASH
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
#endif`,Sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ax=`#ifdef USE_AOMAP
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
#endif`,Rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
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
#endif`,Px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ux=`#ifdef USE_IRIDESCENCE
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
#endif`,Dx=`#ifdef USE_BUMPMAP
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wx=`#define PI 3.141592653589793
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
} // validated`,Xx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,av=`#ifdef USE_GRADIENTMAP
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
}`,lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dv=`#ifdef USE_ANISOTROPY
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
#endif`,fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_v=`PhysicalMaterial material;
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
#endif`,xv=`uniform sampler2D dfgLUT;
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
}`,vv=`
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ev=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pv=`#if defined( USE_POINTS_UV )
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
#endif`,Iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ov=`#ifdef USE_MORPHTARGETS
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
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gv=`#ifdef USE_NORMALMAP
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
#endif`,Wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ry=`float getShadowMask() {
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
}`,oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,My=`uniform sampler2D t2D;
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform float backgroundBlurriness;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform samplerCube tCube;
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
}`,Ay=`#if DEPTH_PACKING == 3200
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
}`,Ry=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`uniform float scale;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Oy=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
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
}`,By=`#define MATCAP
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
}`,ky=`#define MATCAP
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
}`,Hy=`#define NORMAL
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
}`,Vy=`#define NORMAL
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
}`,zy=`#define PHONG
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define STANDARD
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
}`,qy=`#define TOON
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
}`,Yy=`#define TOON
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
}`,jy=`uniform float size;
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
}`,$y=`uniform vec3 diffuse;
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
}`,Jy=`uniform vec3 color;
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
}`,Ky=`uniform float rotation;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Mx,alphahash_pars_fragment:Ex,alphamap_fragment:Sx,alphamap_pars_fragment:bx,alphatest_fragment:wx,alphatest_pars_fragment:Tx,aomap_fragment:Ax,aomap_pars_fragment:Rx,batching_pars_vertex:Cx,batching_vertex:Px,begin_vertex:Ix,beginnormal_vertex:Lx,bsdfs:Nx,iridescence_fragment:Ux,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Bx,clipping_planes_vertex:kx,color_fragment:Hx,color_pars_fragment:Vx,color_pars_vertex:zx,color_vertex:Gx,common:Wx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:qx,displacementmap_vertex:Yx,emissivemap_fragment:jx,emissivemap_pars_fragment:$x,colorspace_fragment:Zx,colorspace_pars_fragment:Jx,envmap_fragment:Kx,envmap_common_pars_fragment:Qx,envmap_pars_fragment:ev,envmap_pars_vertex:tv,envmap_physical_pars_fragment:dv,envmap_vertex:nv,fog_vertex:iv,fog_pars_vertex:sv,fog_fragment:rv,fog_pars_fragment:ov,gradientmap_pars_fragment:av,lightmap_pars_fragment:lv,lights_lambert_fragment:cv,lights_lambert_pars_fragment:hv,lights_pars_begin:uv,lights_toon_fragment:fv,lights_toon_pars_fragment:pv,lights_phong_fragment:mv,lights_phong_pars_fragment:gv,lights_physical_fragment:_v,lights_physical_pars_fragment:xv,lights_fragment_begin:vv,lights_fragment_maps:yv,lights_fragment_end:Mv,lightprobes_pars_fragment:Ev,logdepthbuf_fragment:Sv,logdepthbuf_pars_fragment:bv,logdepthbuf_pars_vertex:wv,logdepthbuf_vertex:Tv,map_fragment:Av,map_pars_fragment:Rv,map_particle_fragment:Cv,map_particle_pars_fragment:Pv,metalnessmap_fragment:Iv,metalnessmap_pars_fragment:Lv,morphinstance_vertex:Nv,morphcolor_vertex:Uv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Ov,morphtarget_vertex:Fv,normal_fragment_begin:Bv,normal_fragment_maps:kv,normal_pars_fragment:Hv,normal_pars_vertex:Vv,normal_vertex:zv,normalmap_pars_fragment:Gv,clearcoat_normal_fragment_begin:Wv,clearcoat_normal_fragment_maps:Xv,clearcoat_pars_fragment:qv,iridescence_pars_fragment:Yv,opaque_fragment:jv,packing:$v,premultiplied_alpha_fragment:Zv,project_vertex:Jv,dithering_fragment:Kv,dithering_pars_fragment:Qv,roughnessmap_fragment:ey,roughnessmap_pars_fragment:ty,shadowmap_pars_fragment:ny,shadowmap_pars_vertex:iy,shadowmap_vertex:sy,shadowmask_pars_fragment:ry,skinbase_vertex:oy,skinning_pars_vertex:ay,skinning_vertex:ly,skinnormal_vertex:cy,specularmap_fragment:hy,specularmap_pars_fragment:uy,tonemapping_fragment:dy,tonemapping_pars_fragment:fy,transmission_fragment:py,transmission_pars_fragment:my,uv_pars_fragment:gy,uv_pars_vertex:_y,uv_vertex:xy,worldpos_vertex:vy,background_vert:yy,background_frag:My,backgroundCube_vert:Ey,backgroundCube_frag:Sy,cube_vert:by,cube_frag:wy,depth_vert:Ty,depth_frag:Ay,distance_vert:Ry,distance_frag:Cy,equirect_vert:Py,equirect_frag:Iy,linedashed_vert:Ly,linedashed_frag:Ny,meshbasic_vert:Uy,meshbasic_frag:Dy,meshlambert_vert:Oy,meshlambert_frag:Fy,meshmatcap_vert:By,meshmatcap_frag:ky,meshnormal_vert:Hy,meshnormal_frag:Vy,meshphong_vert:zy,meshphong_frag:Gy,meshphysical_vert:Wy,meshphysical_frag:Xy,meshtoon_vert:qy,meshtoon_frag:Yy,points_vert:jy,points_frag:$y,shadow_vert:Zy,shadow_frag:Jy,sprite_vert:Ky,sprite_frag:Qy},la=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Xs});r.uniforms.tEquirect.value=t;let o=new it(s,r),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=Zt),new Xr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Sc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new it(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ns||e.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=cm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bc(i,e,t){return new la(i,{minFilter:Si,generateMipmaps:e,type:Bn,colorSpace:vn,depthBuffer:t})}function Kr(i,e,t){return new Ut({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Kt,blending:Xs,depthTest:!1,depthWrite:!1})}function lm(i){return Kr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cm(i){return Kr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var eM=256,hm=256,tM=512,ku=class{constructor(e){this._cubeMapGenerator=new Sc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ra(6/r),16),eM),a=Math.min(2*o,hm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=bc(o,!1,!1),n.texture.minFilter=Zt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=nM());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ns||e.mapping===ys?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ra(s),hm),tM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function nM(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var pe={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Ri={basic:{uniforms:pn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:pn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:pn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:pn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:pn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new ee(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:pn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:pn([pe.points,pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:pn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:pn([pe.common,pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:pn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:pn([pe.sprite,pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:pn([pe.common,pe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:pn([pe.lights,pe.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ri.physical={uniforms:pn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Mc={r:0,b:0,g:0},iM=new Me,Pm=new Ie;Pm.set(-1,0,0,0,1,0,0,0,1);function sM(i,e,t,n,s,r){let o=new ee(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function _(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let x=M.mapping;(x===ns||x===ys||x===$o||x===Zo)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(S):M=e.get(M)}return M}function g(S){let M=S.background,x=f.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x));let y=S.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==y){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new ku(i)),x.renderTarget=m.fromTexture(M,y,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function p(S){let M=!1,x=_(S);x===null?T(o,a):x&&x.isColor&&(T(x,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new it(new Gn(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:$s(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iM.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pm),c.material.toneMapped=Ke.getTransfer(x.colorSpace)!==gt,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new it(new Wt(2,2),new Ut({name:"BackgroundMaterial",uniforms:$s(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(x.colorSpace)!==gt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,M){S.getRGB(Mc,Nu(i)),t.buffers.color.setClear(Mc.r,Mc.g,Mc.b,M,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,T(o,a)},render:p,addToRenderList:v,dispose:E}}function rM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,F,D,k,R){let O=!1,U=u(L,k,D,F);r!==U&&(r=U,c(r.object)),O=f(L,k,D,R),O&&m(L,k,D,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,E(L,F,D,k),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,F,D,k){let R=k.wireframe===!0,O=n[F.id];O===void 0&&(O={},n[F.id]=O);let U=L.isInstancedMesh===!0?L.id:0,V=O[U];V===void 0&&(V={},O[U]=V);let z=V[D.id];z===void 0&&(z={},V[D.id]=z);let q=z[R];return q===void 0&&(q=d(l()),z[R]=q),q}function d(L){let F=[],D=[],k=[];for(let R=0;R<t;R++)F[R]=0,D[R]=0,k[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:k,object:L,attributes:{},index:null}}function f(L,F,D,k){let R=r.attributes,O=F.attributes,U=0,V=D.getAttributes();for(let z in V)if(V[z].location>=0){let ue=R[z],Se=O[z];if(Se===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(Se=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(Se=L.instanceColor)),ue===void 0||ue.attribute!==Se||Se&&ue.data!==Se.data)return!0;U++}return r.attributesNum!==U||r.index!==k}function m(L,F,D,k){let R={},O=F.attributes,U=0,V=D.getAttributes();for(let z in V)if(V[z].location>=0){let ue=O[z];ue===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor));let Se={};Se.attribute=ue,ue&&ue.data&&(Se.data=ue.data),R[z]=Se,U++}r.attributes=R,r.attributesNum=U,r.index=k}function _(){let L=r.newAttributes;for(let F=0,D=L.length;F<D;F++)L[F]=0}function g(L){p(L,0)}function p(L,F){let D=r.newAttributes,k=r.enabledAttributes,R=r.attributeDivisors;D[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),R[L]!==F&&(i.vertexAttribDivisor(L,F),R[L]=F)}function v(){let L=r.newAttributes,F=r.enabledAttributes;for(let D=0,k=F.length;D<k;D++)F[D]!==L[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function T(L,F,D,k,R,O,U){U===!0?i.vertexAttribIPointer(L,F,D,R,O):i.vertexAttribPointer(L,F,D,k,R,O)}function E(L,F,D,k){_();let R=k.attributes,O=D.getAttributes(),U=F.defaultAttributeValues;for(let V in O){let z=O[V];if(z.location>=0){let q=R[V];if(q===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let ue=q.normalized,Se=q.itemSize,je=e.get(q);if(je===void 0)continue;let J=je.buffer,_e=je.type,be=je.bytesPerElement,De=_e===i.INT||_e===i.UNSIGNED_INT||q.gpuType===Ol;if(q.isInterleavedBufferAttribute){let xe=q.data,We=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Nt=q.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Fe=0;Fe<z.locationSize;Fe++)p(z.location+Fe,xe.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Fe=0;Fe<z.locationSize;Fe++)g(z.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Fe=0;Fe<z.locationSize;Fe++)T(z.location+Fe,Se/z.locationSize,_e,ue,We*be,(Nt+Se/z.locationSize*Fe)*be,De)}else{if(q.isInstancedBufferAttribute){for(let xe=0;xe<z.locationSize;xe++)p(z.location+xe,q.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let xe=0;xe<z.locationSize;xe++)g(z.location+xe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xe=0;xe<z.locationSize;xe++)T(z.location+xe,Se/z.locationSize,_e,ue,Se*be,Se/z.locationSize*xe*be,De)}}else if(U!==void 0){let ue=U[V];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(z.location,ue);break;case 3:i.vertexAttrib3fv(z.location,ue);break;case 4:i.vertexAttrib4fv(z.location,ue);break;default:i.vertexAttrib1fv(z.location,ue)}}}}v()}function S(){I();for(let L in n){let F=n[L];for(let D in F){let k=F[D];for(let R in k){let O=k[R];for(let U in O)h(O[U].object),delete O[U];delete k[R]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let D in F){let k=F[D];for(let R in k){let O=k[R];for(let U in O)h(O[U].object),delete O[U];delete k[R]}}delete n[L.id]}function x(L){for(let F in n){let D=n[F];for(let k in D){let R=D[k];if(R[L.id]===void 0)continue;let O=R[L.id];for(let U in O)h(O[U].object),delete O[U];delete R[L.id]}}}function y(L){for(let F in n){let D=n[F],k=L.isInstancedMesh===!0?L.id:0,R=D[k];if(R!==void 0){for(let O in R){let U=R[O];for(let V in U)h(U[V].object),delete U[V];delete R[O]}delete D[k],Object.keys(D).length===0&&delete n[F]}}}function I(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function oM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function aM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Wn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Rn&&x!==fn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:E,maxSamples:S,samples:M}}function lM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ei,a=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,T=v*4,E=p.clippingState||null;l.value=E,E=h(m,d,T,f);for(let S=0;S!==T;++S)E[S]=t[S];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,E=f;T!==_;++T,E+=4)o.copy(u[T]).applyMatrix4(v,a),o.normal.toArray(g,E),g[E+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var um=256,cM=3,hM=20,Im=256,Lm=16,uM=3,dM=new A,fM=new ee,wc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=dM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(fM));let g=new Xr(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(um,ra(e))}_fromTexture(e,t){e.mapping===ns||e.mapping===ys?this._setSize(e.image.length===0?um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bc(e,!1,!1),n=Math.log2(e)-cM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pM(),this._integrationMaterial=mM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-uM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Im*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function pM(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Im}u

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
	`)}function mM(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lm}},`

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
	`)}function gM(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hM}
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
	`)}function _M(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===$o||f===Zo)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new la(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===$o||f===Zo,_=f===ns||f===ys;if(m||_){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new wc(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new wc(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===$o?d.mapping=ns:f===Zo&&(d.mapping=ys),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function xM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function vM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,T=g.count>=65535?Or:Dr,E=new T(Math.ceil(v/3)*6,1),S=E.array;if(_!==null){let x=_.array;p=_.version;for(let y=0,I=0;y<v;y+=3){let C=x[y+0],L=x[y+1],F=x[y+2];S[I++]=C,S[I++]=L,S[I++]=L,S[I++]=F,S[I++]=F,S[I++]=C}}else{p=g.version;for(let x=0,y=0;x<v;x+=3){let I=x+0,C=x+1,L=x+2;S[y++]=I,S[y++]=C,S[y++]=C,S[y++]=L,S[y++]=L,S[y++]=I}}E.version=p;let M=r.get(m);M&&e.remove(M),r.set(m,E)}function d(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function yM(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function MM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:He("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function EM(i,e,t){let n=new WeakMap,s=new ct;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let E=a.attributes.position.count*T,S=1;E>e.maxTextureSize&&(S=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let M=new Float32Array(E*S*4*u),x=new Po(M,E,S,u);x.type=fn,x.needsUpdate=!0;let y=T*4;for(let C=0;C<u;C++){let L=g[C],F=p[C],D=v[C],k=E*S*4*C;for(let R=0;R<L.count;R++){let O=R*y;f===!0&&(s.fromBufferAttribute(L,R),M[k+O+0]=s.x,M[k+O+1]=s.y,M[k+O+2]=s.z,M[k+O+3]=0),m===!0&&(s.fromBufferAttribute(F,R),M[k+O+4]=s.x,M[k+O+5]=s.y,M[k+O+6]=s.z,M[k+O+7]=0),_===!0&&(s.fromBufferAttribute(D,R),M[k+O+8]=s.x,M[k+O+9]=s.y,M[k+O+10]=s.z,M[k+O+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ve(E,S)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function SM(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var bM={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[du]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function wM(i,e,t,n,s,r){let o=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Be;h.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let u=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new it(h,u),f=new zs(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,v=null,T=[],E=!1,S=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let y=0;y<T.length;y++){let I=T[y];I.setSize&&I.setSize(M,x)}},this.setEffects=function(M){T=M,E=T.length>0&&T[0].isRenderPass===!0;let x=o.width,y=o.height;T.length>0&&a===null&&(a=new rn(x,y,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(x,y,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(C=>C.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new $i(x,y),r===!0&&(c.format=bi,c.type=Ys)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let C=0;C<T.length;C++){let L=T[C];L.setSize&&L.setSize(x,y),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===Ei&&T.length===0)return!1;if(v=x,x!==null){let y=x.width,I=x.height;(o.width!==y||o.height!==I)&&this.setSize(y,I)}return E===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Ei,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=p,g=!0;let x=performance.now(),y=(x-S)/1e3;S=x;let I=o,C=a;for(let L=0;L<T.length;L++){let F=T[L];F.enabled!==!1&&(F.render(M,C,I,y),F.needsSwap!==!1&&(I=C,C=C===a?l:a))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,u.defines={},Ke.getTransfer(m)===gt&&(u.defines.SRGB_TRANSFER="");let L=bM[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(v),M.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Nm=new Jt,Um=new $i(1,1),Dm=new Oo(1),Om=new Po,Fm=new yl,Bm=new Uo,dm=[],fm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dm[s];if(r===void 0&&(r=new Float32Array(s),dm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ac(i,e){let t=fm[e];t===void 0&&(t=new Int32Array(e),fm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function TM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function PM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;gm.set(n),i.uniformMatrix2fv(this.addr,!1,gm),en(t,n)}}function IM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;mm.set(n),i.uniformMatrix3fv(this.addr,!1,mm),en(t,n)}}function LM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;pm.set(n),i.uniformMatrix4fv(this.addr,!1,pm),en(t,n)}}function NM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function DM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function OM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function FM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function BM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function kM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Rc(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function VM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rc(Um):r=Nm,t.setTexture2D(e||r,s)}function zM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Fm,s)}function GM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rc(Dm):r=Bm,t.setTextureCube(e||r,s)}function WM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Om,s)}function XM(i){switch(i){case 5126:return TM;case 35664:return AM;case 35665:return RM;case 35666:return CM;case 35674:return PM;case 35675:return IM;case 35676:return LM;case 5124:case 35670:return NM;case 35667:case 35671:return UM;case 35668:case 35672:return DM;case 35669:case 35673:return OM;case 5125:return FM;case 36294:return BM;case 36295:return kM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return zM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return WM}}function qM(i,e){i.uniform1fv(this.addr,e)}function YM(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function jM(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function $M(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function ZM(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function JM(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function KM(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function QM(i,e){i.uniform1iv(this.addr,e)}function eE(i,e){i.uniform2iv(this.addr,e)}function tE(i,e){i.uniform3iv(this.addr,e)}function nE(i,e){i.uniform4iv(this.addr,e)}function iE(i,e){i.uniform1uiv(this.addr,e)}function sE(i,e){i.uniform2uiv(this.addr,e)}function rE(i,e){i.uniform3uiv(this.addr,e)}function oE(i,e){i.uniform4uiv(this.addr,e)}function aE(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rc(Um):o=Nm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function lE(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Fm,r[o])}function cE(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rc(Dm):o=Bm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function hE(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Om,r[o])}function uE(i){switch(i){case 5126:return qM;case 35664:return YM;case 35665:return jM;case 35666:return $M;case 35674:return ZM;case 35675:return JM;case 35676:return KM;case 5124:case 35670:return QM;case 35667:case 35671:return eE;case 35668:case 35672:return tE;case 35669:case 35673:return nE;case 5125:return iE;case 36294:return sE;case 36295:return rE;case 36296:return oE;case 35678:case 36198:case 36298:case 36306:case 35682:return aE;case 35679:case 36299:case 36307:return lE;case 35680:case 36300:case 36308:case 36293:return cE;case 36289:case 36303:case 36311:case 36292:return hE}}var Hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=XM(t.type)}},Vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uE(t.type)}},zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function _m(i,e){i.seq.push(e),i.map[e.id]=e}function dE(i,e,t){let n=i.name,s=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),o=Fu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_m(t,c===void 0?new Hu(a,i,e):new Vu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new zu(a),_m(t,u)),t=u}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);dE(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function xm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fE=37297,pE=0;function mE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vm=new Ie;function gE(i){Ke._getMatrix(vm,Ke.workingColorSpace,i);let e=`mat3( ${vm.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Ro:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ym(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+mE(i.getShaderSource(e),a)}else return r}function _E(i,e){let t=gE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xE={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[du]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};function vE(i,e){let t=xE[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ec=new A;function yE(){Ke.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ME(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function EE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function SE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function aa(i){return i!==""}function Mm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Em(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(i){return i.replace(bE,wE)}function wE(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gu(t)}var TE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sm(i){return i.replace(TE,AE)}function AE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bm(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var RE={[Ws]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function CE(i){return RE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PE={[ys]:"ENVMAP_MODE_REFRACTION"};function IE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":PE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LE={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[zp]:"ENVMAP_BLENDING_MIX",[Gp]:"ENVMAP_BLENDING_ADD"};function NE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":LE[i.combine]||"ENVMAP_BLENDING_NONE"}function UE(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=CE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=IE(t),u=NE(t),d=ME(t),f=EE(r),m=s.createProgram(),_,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(aa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(aa).join(`
`),g.length>0&&(g+=`
`)):(_=[bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),g=[bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?$e.tonemapping_pars_fragment:"",t.toneMapping!==Ei?vE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,_E("linearToOutputTexel",t.outputColorSpace),yE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),o=Gu(o),o=Mm(o,t),o=Em(o,t),a=Gu(a),a=Mm(a,t),a=Em(a,t),o=Sm(o),a=Sm(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+_+o,T=p+g+a,E=xm(s,s.VERTEX_SHADER,v),S=xm(s,s.FRAGMENT_SHADER,T);s.attachShader(m,E),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(S)||"",k=L.trim(),R=F.trim(),O=D.trim(),U=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,S);else{let z=ym(s,E,"vertex"),q=ym(s,S,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+z+`
`+q)}else k!==""?Ne("WebGLProgram: Program Info Log:",k):(R===""||O==="")&&(V=!1);V&&(C.diagnostics={runnable:U,programLog:k,vertexShader:{log:R,prefix:_},fragmentShader:{log:O,prefix:g}})}s.deleteShader(E),s.deleteShader(S),x=new Zr(s,m),y=SE(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,fE)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pE++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=S,this}var DE=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xu(e),t.set(e,n)),n}},Xu=class{constructor(e){this.id=DE++,this.code=e,this.usedTimes=0}};function OE(i){return i===wi||i===na||i===ia}function FE(i,e,t,n,s,r){let o=new Lr,a=new Wu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,I,C,L,F){let D=C.fog,k=L.geometry,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||R,O),V=d[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ue=q!==void 0?q.length:0,Se=0;k.morphAttributes.position!==void 0&&(Se=1),k.morphAttributes.normal!==void 0&&(Se=2),k.morphAttributes.color!==void 0&&(Se=3);let je,J,_e,be;if(V){let ge=Ri[V];je=ge.vertexShader,J=ge.fragmentShader}else{je=x.vertexShader,J=x.fragmentShader;let ge=a.getVertexShaderStage(x),Ye=a.getFragmentShaderStage(x);a.update(x,ge,Ye),_e=ge.id,be=Ye.id}let De=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),We=L.isInstancedMesh===!0,Nt=L.isBatchedMesh===!0,Fe=!!x.map,dt=!!x.matcap,vt=!!U,Je=vt&&U.isPMREMTexture===!0,Vt=!!x.aoMap,Ct=!!x.lightMap,mn=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,Sn=!!x.displacementMap,zt=!!x.emissiveMap,ln=!!x.metalnessMap,Ln=!!x.roughnessMap,bn=x.anisotropy>0,H=x.clearcoat>0,gn=x.diffuseRoughness>0,bt=x.dispersion>0,wt=x.retroreflectivity>0,he=x.iridescence>0,kt=x.sheen>0,Le=x.transmission>0,Ge=bn&&!!x.anisotropyMap,P=H&&!!x.clearcoatMap,b=H&&!!x.clearcoatNormalMap,G=H&&!!x.clearcoatRoughnessMap,ne=gn&&!!x.diffuseRoughnessMap,Q=he&&!!x.iridescenceMap,oe=he&&!!x.iridescenceThicknessMap,le=kt&&!!x.sheenColorMap,$=kt&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ae=!!x.specularColorMap,we=!!x.specularIntensityMap,N=Le&&!!x.transmissionMap,j=Le&&!!x.thicknessMap,ie=!!x.gradientMap,re=!!x.alphaMap,ce=x.alphaTest>0,me=!!x.alphaHash,ke=!!x.extensions,se=Ei;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(se=i.toneMapping);let qe=Je?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Re={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:je,fragmentShader:J,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Nt,batchingColor:Nt&&L._colorsTexture!==null,instancing:We,instancingColor:We&&L.instanceColor!==null,instancingMorph:We&&L.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:dt,envMap:vt,envMapMode:vt&&U.mapping,envMapPMREM:Je,envMapMaxLod:Je?qe.length-1:null,envMapSize:Je?qe[0].width:null,aoMap:Vt,lightMap:Ct,bumpMap:mn,normalMap:yt,displacementMap:Sn,emissiveMap:zt,normalMapObjectSpace:yt&&x.normalMapType===Yp,normalMapTangentSpace:yt&&x.normalMapType===js,packedNormalMap:yt&&x.normalMapType===js&&OE(x.normalMap.format),metalnessMap:ln,roughnessMap:Ln,anisotropy:bn,anisotropyMap:Ge,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:gn,diffuseRoughnessMap:ne,dispersion:bt,retroreflection:wt,iridescence:he,iridescenceMap:Q,iridescenceThicknessMap:oe,sheen:kt,sheenColorMap:le,sheenRoughnessMap:$,specularMap:Z,specularColorMap:ae,specularIntensityMap:we,transmission:Le,transmissionMap:N,thicknessMap:j,gradientMap:ie,opaque:x.transparent===!1&&x.blending===vs&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:ce,alphaHash:me,combine:x.combine,mapUv:Fe&&f(x.map.channel),aoMapUv:Vt&&f(x.aoMap.channel),lightMapUv:Ct&&f(x.lightMap.channel),bumpMapUv:mn&&f(x.bumpMap.channel),normalMapUv:yt&&f(x.normalMap.channel),displacementMapUv:Sn&&f(x.displacementMap.channel),emissiveMapUv:zt&&f(x.emissiveMap.channel),metalnessMapUv:ln&&f(x.metalnessMap.channel),roughnessMapUv:Ln&&f(x.roughnessMap.channel),anisotropyMapUv:Ge&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:ae&&f(x.specularColorMap.channel),specularIntensityMapUv:we&&f(x.specularIntensityMap.channel),transmissionMapUv:N&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:re&&f(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(yt||bn),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Fe||re),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Se,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_t,flipSided:x.side===Kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&x.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)y.push(I),y.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(y,x),p(y,x)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function p(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let y=d[x.type],I;if(y){let C=Ri[y];I=yc.clone(C.uniforms)}else I=x.uniforms;return I}function T(x,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new UE(i,y,x,s),c.push(I),h.set(y,I)),I}function E(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:M}}function BE(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function kE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,g,p){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function l(d,f,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);let T=a(d,f,m,_,g,p);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(d,f,m,_,g,p){let v=a(d,f,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||kE),n.length>1&&n.sort(f||wm),s.length>1&&s.sort(f||wm)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function HE(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Tm,i.set(n,[o])):s>=r.length?(o=new Tm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function VE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new ee};break;case"SpotLight":t={position:new A,direction:new A,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":t={color:new ee,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function zE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var GE=0;function WE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function XE(i){let e=new VE,t=zE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new A,r=new Me,o=new Me;function a(c){let h=0,u=0,d=0,f=0,m=0,_=0,g=0,p=0,v=0,T=0,E=0,S=0,M=0,x=0,y=0,I=0;c.sort(WE);for(let L=0,F=c.length;L<F;L++){let D=c[L],k=D.color,R=D.intensity,O=D.distance,U=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===wi?U=D.shadow.map.texture:U=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*R,u+=k.g*R,d+=k.b*R;else if(D.isSunLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,q=t.get(D);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=U;let ue=z.getViewportCount();for(let Se=0;Se<ue;Se++)n.sunShadowMatrix[_+Se]=z.getMatrix(Se),n.sunShadowCascade[_+Se]=z._cascadeData[Se];_+=ue,m++}n.sun[f]=V,f++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,q=t.get(D);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=D.shadow.matrix,S++}n.directional[g]=V,g++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(k).multiplyScalar(R),V.distance=O,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[v]=V;let z=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,z.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=z.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=U,x++}v++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(k).multiplyScalar(R),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=V,T++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let z=D.shadow,q=t.get(D);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=D.shadow.matrix,M++}n.point[p]=V,p++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(R),V.groundColor.copy(D.groundColor).multiplyScalar(R),n.hemi[E]=V,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==T||C.hemiLength!==E||C.numSunShadows!==m||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=T,n.point.length=p,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=g,C.pointLength=p,C.spotLength=v,C.rectAreaLength=T,C.hemiLength=E,C.numSunShadows=m,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=y,n.version=GE++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let E=c[v];if(E.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(p),u++}else if(E.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(E.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(E.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function Am(i){let e=new XE(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qE(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Am(i),e.set(s,[a])):r>=o.length?(a=new Am(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var YE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jE=`uniform sampler2D shadow_pass;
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
}`,$E=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],ZE=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Rm=new Me,oa=new A,Bu=new A;function JE(i,e,t){let n=new gs,s=new ve,r=new ve,o=new ct,a=new wl,l=new Tl,c={},h=t.maxTextureSize,u={[Mi]:Kt,[Kt]:Mi,[_t]:_t},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:YE,fragmentShader:jE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new it(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let p=this.type;this.render=function(M,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Sp&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Xs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=p!==this.type;D&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(R=>R.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,R=M.length;k<R;k++){let O=M[k],U=O.shadow;if(U===void 0){Ne("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let V=U.getFrameExtents();s.multiply(V),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,U.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=z,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===qr){if(O.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new rn(s.x,s.y,{format:wi,type:Bn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new $i(s.x,s.y,fn),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=gi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=At,U.map.depthTexture.magFilter=At}else O.isPointLight?(U.map=new la(s.x),U.map.depthTexture=new Oo(s.x,ri)):(U.map=new rn(s.x,s.y),U.map.depthTexture=new $i(s.x,s.y,ri)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=gi,this.type===Ws?(U.map.depthTexture.compareFunction=z?wu:bu,U.map.depthTexture.minFilter=Zt,U.map.depthTexture.magFilter=Zt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=At,U.map.depthTexture.magFilter=At);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,y);let ue=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let Se=0;Se<q;Se++){let je=U.getCamera(Se);if(O.isPointLight){let J=U.camera,_e=U.matrix,be=O.distance||J.far;be!==J.far&&(J.far=be,J.updateProjectionMatrix()),oa.setFromMatrixPosition(O.matrixWorld),J.position.copy(oa),Bu.copy(J.position),Bu.add($E[Se]),J.up.copy(ZE[Se]),J.lookAt(Bu),J.updateMatrixWorld(),_e.makeTranslation(-oa.x,-oa.y,-oa.z),Rm.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Rm,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(U.map),i.clear());let J=U.getViewport(Se);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(o)}n=U.getFrustum(Se),E(x,y,je,O,ue,this.type)}U.isPointLightShadow!==!0&&this.type===qr&&v(U,y),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,C,L)};function v(M,x){let y=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new rn(s.x,s.y,{format:wi,type:Bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,y,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function T(M,x,y,I){let C=null,L=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)C=L;else if(C=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=C.uuid,D=x.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let R=k[D];R===void 0&&(R=C.clone(),k[D]=R,x.addEventListener("dispose",S)),C=R}if(C.visible=x.visible,C.wireframe=x.wireframe,I===qr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=y}return C}function E(M,x,y,I,C,L){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===qr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let k=e.update(M),R=M.material;if(Array.isArray(R)){let O=k.groups;for(let U=0,V=O.length;U<V;U++){let z=O[U],q=R[z.materialIndex];if(q&&q.visible){let ue=T(M,q,I,L);M.onBeforeShadow(i,M,x,y,k,ue,z),i.renderBufferDirect(y,null,k,ue,M,z),M.onAfterShadow(i,M,x,y,k,ue,z)}}}else if(R.visible){let O=T(M,R,I,L);M.onBeforeShadow(i,M,x,y,k,O,null),i.renderBufferDirect(y,null,k,O,M,null),M.onAfterShadow(i,M,x,y,k,O,null)}}let D=M.children;for(let k=0,R=D.length;k<R;k++)E(D[k],x,y,I,C,L)}function S(M){M.target.removeEventListener("dispose",S);for(let y in c){let I=c[y],C=M.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function KE(i,e){function t(){let N=!1,j=new ct,ie=null,re=new ct(0,0,0,0);return{setMask:function(ce){ie!==ce&&!N&&(i.colorMask(ce,ce,ce,ce),ie=ce)},setLocked:function(ce){N=ce},setClear:function(ce,me,ke,se,qe){qe===!0&&(ce*=se,me*=se,ke*=se),j.set(ce,me,ke,se),re.equals(j)===!1&&(i.clearColor(ce,me,ke,se),re.copy(j))},reset:function(){N=!1,ie=null,re.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,ie=null,re=null,ce=null;return{setReversed:function(me){if(j!==me){let ke=e.get("EXT_clip_control");me?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),j=me;let se=ce;ce=null,this.setClear(se)}},getReversed:function(){return j},setTest:function(me){me?xe(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(me){ie!==me&&!N&&(i.depthMask(me),ie=me)},setFunc:function(me){if(j&&(me=im[me]),re!==me){switch(me){case ul:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=me}},setLocked:function(me){N=me},setClear:function(me){ce!==me&&(ce=me,j&&(me=1-me),i.clearDepth(me))},reset:function(){N=!1,ie=null,re=null,ce=null,j=!1}}}function s(){let N=!1,j=null,ie=null,re=null,ce=null,me=null,ke=null,se=null,qe=null;return{setTest:function(Re){N||(Re?xe(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(Re){j!==Re&&!N&&(i.stencilMask(Re),j=Re)},setFunc:function(Re,ge,Ye){(ie!==Re||re!==ge||ce!==Ye)&&(i.stencilFunc(Re,ge,Ye),ie=Re,re=ge,ce=Ye)},setOp:function(Re,ge,Ye){(me!==Re||ke!==ge||se!==Ye)&&(i.stencilOp(Re,ge,Ye),me=Re,ke=ge,se=Ye)},setLocked:function(Re){N=Re},setClear:function(Re){qe!==Re&&(i.clearStencil(Re),qe=Re)},reset:function(){N=!1,j=null,ie=null,re=null,ce=null,me=null,ke=null,se=null,qe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,E=null,S=null,M=null,x=null,y=new ee(0,0,0),I=0,C=!1,L=null,F=null,D=null,k=null,R=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=V>=2);let q=null,ue={},Se=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),J=new ct().fromArray(Se),_e=new ct().fromArray(je);function be(N,j,ie,re){let ce=new Uint8Array(4),me=i.createTexture();i.bindTexture(N,me),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<ie;ke++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(j+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return me}let De={};De[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(i.DEPTH_TEST),o.setFunc(Ar),yt(!1),Sn(su),xe(i.CULL_FACE),Ct(Xs);function xe(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function We(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Nt(N,j){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[N]===j?!1:(i.bindFramebuffer(N,j),d[N]=j,!0)}function Fe(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function dt(N,j){let ie=m,re=!1;if(N){ie=f.get(j),ie===void 0&&(ie=[],f.set(j,ie));let ce=N.textures;if(ie.length!==ce.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let me=0,ke=ce.length;me<ke;me++)ie[me]=i.COLOR_ATTACHMENT0+me;ie.length=ce.length,re=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,re=!0);re&&i.drawBuffers(ie)}function vt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Je={[qs]:i.FUNC_ADD,[wp]:i.FUNC_SUBTRACT,[Tp]:i.FUNC_REVERSE_SUBTRACT};Je[Ap]=i.MIN,Je[Rp]=i.MAX;let Vt={[Cp]:i.ZERO,[Pp]:i.ONE,[Ip]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[Fp]:i.SRC_ALPHA_SATURATE,[Dp]:i.DST_COLOR,[Np]:i.DST_ALPHA,[Lp]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[Op]:i.ONE_MINUS_DST_COLOR,[Up]:i.ONE_MINUS_DST_ALPHA,[Bp]:i.CONSTANT_COLOR,[kp]:i.ONE_MINUS_CONSTANT_COLOR,[Hp]:i.CONSTANT_ALPHA,[Vp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(N,j,ie,re,ce,me,ke,se,qe,Re){if(N===Xs){g===!0&&(We(i.BLEND),g=!1);return}if(g===!1&&(xe(i.BLEND),g=!0),N!==bp){if(N!==p||Re!==C){if((v!==qs||S!==qs)&&(i.blendEquation(i.FUNC_ADD),v=qs,S=qs),Re)switch(N){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case si:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",N);break}else switch(N){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",N);break}T=null,E=null,M=null,x=null,y.set(0,0,0),I=0,p=N,C=Re}return}ce=ce||j,me=me||ie,ke=ke||re,(j!==v||ce!==S)&&(i.blendEquationSeparate(Je[j],Je[ce]),v=j,S=ce),(ie!==T||re!==E||me!==M||ke!==x)&&(i.blendFuncSeparate(Vt[ie],Vt[re],Vt[me],Vt[ke]),T=ie,E=re,M=me,x=ke),(se.equals(y)===!1||qe!==I)&&(i.blendColor(se.r,se.g,se.b,qe),y.copy(se),I=qe),p=N,C=!1}function mn(N,j){N.side===_t?We(i.CULL_FACE):xe(i.CULL_FACE);let ie=N.side===Kt;j&&(ie=!ie),yt(ie),N.blending===vs&&N.transparent===!1?Ct(Xs):Ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let re=N.stencilWrite;a.setTest(re),re&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ln(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function Sn(N){N!==Mp?(xe(i.CULL_FACE),N!==F&&(N===su?i.cullFace(i.BACK):N===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),F=N}function zt(N){N!==D&&(U&&i.lineWidth(N),D=N)}function ln(N,j,ie){N?(xe(i.POLYGON_OFFSET_FILL),(k!==j||R!==ie)&&(k=j,R=ie,o.getReversed()&&(j=-j,ie=-ie),i.polygonOffset(j,ie))):We(i.POLYGON_OFFSET_FILL)}function Ln(N){N?xe(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function bn(N){N===void 0&&(N=i.TEXTURE0+O-1),q!==N&&(i.activeTexture(N),q=N)}function H(N,j,ie){ie===void 0&&(q===null?ie=i.TEXTURE0+O-1:ie=q);let re=ue[ie];re===void 0&&(re={type:void 0,texture:void 0},ue[ie]=re),(re.type!==N||re.texture!==j)&&(q!==ie&&(i.activeTexture(ie),q=ie),i.bindTexture(N,j||De[N]),re.type=N,re.texture=j)}function gn(){let N=ue[q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function wt(){try{i.compressedTexImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function he(){try{i.texSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function kt(){try{i.texSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function P(){try{i.texStorage2D(...arguments)}catch(N){He("WebGLState:",N)}}function b(){try{i.texStorage3D(...arguments)}catch(N){He("WebGLState:",N)}}function G(){try{i.texImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function ne(){try{i.texImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function Q(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function oe(N,j){u[N]!==j&&(i.pixelStorei(N,j),u[N]=j)}function le(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function $(N){_e.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),_e.copy(N))}function Z(N,j){let ie=c.get(j);ie===void 0&&(ie=new WeakMap,c.set(j,ie));let re=ie.get(N);re===void 0&&(re=i.getUniformBlockIndex(j,N.name),i.uniformBlockBinding(j,re,re),ie.set(N,re))}function ae(N,j,ie){let ce=c.get(j).get(N);l[ce]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,ie),l[ce]=ie)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,ue={},d={},l={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,E=null,S=null,M=null,x=null,y=new ee(0,0,0),I=0,C=!1,L=null,F=null,D=null,k=null,R=null,J.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:We,bindFramebuffer:Nt,getBoundFramebuffer:Fe,drawBuffers:dt,useProgram:vt,setBlending:Ct,setMaterial:mn,setFlipSided:yt,setCullFace:Sn,setLineWidth:zt,setPolygonOffset:ln,setScissorTest:Ln,activeTexture:bn,bindTexture:H,unbindTexture:gn,compressedTexImage2D:bt,compressedTexImage3D:wt,texImage2D:G,texImage3D:ne,pixelStorei:oe,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:ae,texStorage2D:P,texStorage3D:b,texSubImage2D:he,texSubImage3D:kt,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ge,scissor:le,viewport:$,reset:we}}function QE(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,b){return g?new OffscreenCanvas(P,b):Cr("canvas")}function v(P,b,G){let ne=1,Q=Ge(P);if((Q.width>G||Q.height>G)&&(ne=G/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let oe=Math.floor(ne*Q.width),le=Math.floor(ne*Q.height);d===void 0&&(d=p(oe,le));let $=b?p(oe,le):d;return $.width=oe,$.height=le,$.getContext("2d").drawImage(P,0,0,oe,le),Ne("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+oe+"x"+le+")."),$}else return"data"in P&&Ne("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function T(P){return P.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function E(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,b,G,ne,Q,oe=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let le;ne&&(le=e.get("EXT_texture_norm16"),le||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8),G===i.UNSIGNED_SHORT&&le&&($=le.R16_EXT),G===i.SHORT&&le&&($=le.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),b===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8),G===i.UNSIGNED_SHORT&&le&&($=le.RG16_EXT),G===i.SHORT&&le&&($=le.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&le&&($=le.RGB16_EXT),G===i.SHORT&&le&&($=le.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){let Z=oe?Ro:Ke.getTransfer(Q);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=Z===gt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&le&&($=le.RGBA16_EXT),G===i.SHORT&&le&&($=le.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(P,b){let G;return P?b===null||b===ri||b===Ys?G=i.DEPTH24_STENCIL8:b===fn?G=i.DEPTH32F_STENCIL8:b===jr&&(G=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ri||b===Ys?G=i.DEPTH_COMPONENT24:b===fn?G=i.DEPTH_COMPONENT32F:b===jr&&(G=i.DEPTH_COMPONENT16),G}function y(P,b){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==At&&P.minFilter!==Zt?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function I(P){let b=new WeakRef(P);n.get(P).__ref=b,m.add(b),_.register(P,b,b)}function C(P){let b=n.get(P).__ref;b!==void 0&&(m.delete(b),_.unregister(b))}function L(P){D(P.target)}function F(P){k(P.target)}function D(P){P.removeEventListener("dispose",L),C(P),O(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function k(P){P.removeEventListener("dispose",F),C(P),V(P)}function R(){for(let P of m){let b=P.deref();b!==void 0&&(b.isRenderTarget===!0?k(b):D(b))}m.clear(),u.clear()}function O(P){let b=n.get(P);if(b.__webglInit===void 0)return;let G=P.source,ne=f.get(G);if(ne){let Q=ne[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&U(P),Object.keys(ne).length===0&&f.delete(G)}n.remove(P)}function U(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let G=P.source,ne=f.get(G);delete ne[b.__cacheKey],o.memory.textures--}function V(P){let b=n.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&D(G),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let oe=0;oe<b.__webglFramebuffer[Q].length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[Q][oe]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ne=P.textures;for(let Q=0,oe=ne.length;Q<oe;Q++){let le=n.get(ne[Q]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(ne[Q])}n.remove(P)}let z=0;function q(){z=0}function ue(){return z}function Se(P){z=P}function je(){let P=z;return P>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,P}function J(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function _e(P,b){let G=n.get(P);if(P.isVideoTexture&&kt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let ne=P.image;if(ne===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(G,P,b);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function be(P,b){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Ct(G,P,b);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function De(P,b){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Ct(G,P,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function xe(P,b){let G=n.get(P);if(P.version>0&&G.__version!==P.version){mn(G,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let We={[mi]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[ps]:i.MIRRORED_REPEAT},Nt={[At]:i.NEAREST,[Yr]:i.NEAREST_MIPMAP_NEAREST,[Jo]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Dl]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},Fe={[$p]:i.NEVER,[Tu]:i.ALWAYS,[Zp]:i.LESS,[bu]:i.LEQUAL,[Jp]:i.EQUAL,[wu]:i.GEQUAL,[Kp]:i.GREATER,[Qp]:i.NOTEQUAL};function dt(P,b){let G=b.magFilter,ne=b.minFilter;if(b.type===fn&&b.format!==gi&&b.format!==bi&&e.has("OES_texture_float_linear")===!1&&((G!==At||ne!==At&&ne!==Yr)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=At,ne=ne!==At&&ne!==Zt&&b.mipmaps.length>0?Yr:At),i.texParameteri(P,i.TEXTURE_WRAP_S,We[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,We[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,We[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Nt[G]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Nt[ne]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===At||b.minFilter!==Jo&&b.minFilter!==Si||b.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function vt(P,b){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",L),I(b));let ne=b.source,Q=f.get(ne);Q===void 0&&(Q={},f.set(ne,Q));let oe=J(b);if(oe!==P.__cacheKey){Q[oe]===void 0&&(Q[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[oe].usedTimes++;let le=Q[P.__cacheKey];le!==void 0&&(Q[P.__cacheKey].usedTimes--,le.usedTimes===0&&U(b)),P.__cacheKey=oe,P.__webglTexture=Q[oe].texture}return G}function Je(P,b,G){return Math.floor(Math.floor(P/G)/b)}function Vt(P,b,G,ne){let oe=P.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,ne,b.data);else{oe.sort((we,N)=>we.start-N.start);let le=0;for(let we=1;we<oe.length;we++){let N=oe[le],j=oe[we],ie=N.start+N.count,re=Je(j.start,b.width,4),ce=Je(N.start,b.width,4);j.start<=ie+1&&re===ce&&Je(j.start+j.count-1,b.width,4)===re?N.count=Math.max(N.count,j.start+j.count-N.start):(++le,oe[le]=j)}oe.length=le+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let we=0,N=oe.length;we<N;we++){let j=oe[we],ie=Math.floor(j.start/4),re=Math.ceil(j.count/4),ce=ie%b.width,me=Math.floor(ie/b.width),ke=re,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,ce,me,ke,se,G,ne,b.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function Ct(P,b,G){let ne=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=i.TEXTURE_3D);let Q=vt(P,b),oe=b.source;t.bindTexture(ne,P.__webglTexture,i.TEXTURE0+G);let le=n.get(oe);if(oe.version!==le.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let se=Ke.getPrimaries(Ke.workingColorSpace),qe=b.colorSpace===is?null:Ke.getPrimaries(b.colorSpace),Re=b.colorSpace===is||se===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Z=v(b.image,!1,s.maxTextureSize);Z=Le(b,Z);let ae=r.convert(b.format,b.colorSpace),we=r.convert(b.type),N=M(b.internalFormat,ae,we,b.normalized,b.colorSpace,b.isVideoTexture);dt(ne,b);let j,ie=b.mipmaps,re=b.isVideoTexture!==!0,ce=le.__version===void 0||Q===!0,me=oe.dataReady,ke=y(b,Z);if(b.isDepthTexture)N=x(b.format===bi,b.type),ce&&(re?t.texStorage2D(i.TEXTURE_2D,1,N,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,N,Z.width,Z.height,0,ae,we,null));else if(b.isDataTexture)if(ie.length>0){re&&ce&&t.texStorage2D(i.TEXTURE_2D,ke,N,ie[0].width,ie[0].height);for(let se=0,qe=ie.length;se<qe;se++)j=ie[se],re?me&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,j.width,j.height,ae,we,j.data):t.texImage2D(i.TEXTURE_2D,se,N,j.width,j.height,0,ae,we,j.data);b.generateMipmaps=!1}else re?(ce&&t.texStorage2D(i.TEXTURE_2D,ke,N,Z.width,Z.height),me&&Vt(b,Z,ae,we)):t.texImage2D(i.TEXTURE_2D,0,N,Z.width,Z.height,0,ae,we,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,N,ie[0].width,ie[0].height,Z.depth);for(let se=0,qe=ie.length;se<qe;se++)if(j=ie[se],b.format!==Wn)if(ae!==null)if(re){if(me)if(b.layerUpdates.size>0){let Re=Ou(j.width,j.height,b.format,b.type);for(let ge of b.layerUpdates){let Ye=j.data.subarray(ge*Re/j.data.BYTES_PER_ELEMENT,(ge+1)*Re/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ge,j.width,j.height,1,ae,Ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,Z.depth,ae,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,N,j.width,j.height,Z.depth,0,j.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,Z.depth,ae,we,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,N,j.width,j.height,Z.depth,0,ae,we,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{re&&ce&&t.texStorage2D(i.TEXTURE_2D,ke,N,ie[0].width,ie[0].height);for(let se=0,qe=ie.length;se<qe;se++)j=ie[se],b.format!==Wn?ae!==null?re?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,j.width,j.height,ae,j.data):t.compressedTexImage2D(i.TEXTURE_2D,se,N,j.width,j.height,0,j.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?me&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,j.width,j.height,ae,we,j.data):t.texImage2D(i.TEXTURE_2D,se,N,j.width,j.height,0,ae,we,j.data)}else if(b.isDataArrayTexture)if(re){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,N,Z.width,Z.height,Z.depth),me)if(b.layerUpdates.size>0){let se=Ou(Z.width,Z.height,b.format,b.type);for(let qe of b.layerUpdates){let Re=Z.data.subarray(qe*se/Z.data.BYTES_PER_ELEMENT,(qe+1)*se/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,Z.width,Z.height,1,ae,we,Re)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ae,we,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Z.width,Z.height,Z.depth,0,ae,we,Z.data);else if(b.isData3DTexture)re?(ce&&t.texStorage3D(i.TEXTURE_3D,ke,N,Z.width,Z.height,Z.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ae,we,Z.data)):t.texImage3D(i.TEXTURE_3D,0,N,Z.width,Z.height,Z.depth,0,ae,we,Z.data);else if(b.isFramebufferTexture){if(ce)if(re)t.texStorage2D(i.TEXTURE_2D,ke,N,Z.width,Z.height);else{let se=Z.width,qe=Z.height;for(let Re=0;Re<ke;Re++)t.texImage2D(i.TEXTURE_2D,Re,N,se,qe,0,ae,we,null),se>>=1,qe>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==se){se.appendChild(Z),u.add(b),se.onpaint=Ye=>{let Ft=Ye.changedElements;for(let Nn of u)Ft.includes(Nn.image)&&(Nn.needsUpdate=!0)},se.requestPaint();return}let qe;try{qe=se.getElementImageDefaultSize(Z)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;se.requestPaint();return}let Re=Math.ceil(qe.width),ge=Math.ceil(qe.height);if(Re===0||ge===0)return;(ce||P.__width!==Re||P.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Re,P.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Re,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(re&&ce){let se=Ge(ie[0]);t.texStorage2D(i.TEXTURE_2D,ke,N,se.width,se.height)}for(let se=0,qe=ie.length;se<qe;se++)j=ie[se],re?me&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ae,we,j):t.texImage2D(i.TEXTURE_2D,se,N,ae,we,j);b.generateMipmaps=!1}else if(re){if(ce){let se=Ge(Z);t.texStorage2D(i.TEXTURE_2D,ke,N,se.width,se.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,we,Z)}else t.texImage2D(i.TEXTURE_2D,0,N,ae,we,Z);T(b)&&b.mipmapsAutoUpdate===!0&&E(ne),le.__version=oe.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function mn(P,b,G){if(b.image.length!==6)return;let ne=vt(P,b),Q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let oe=n.get(Q);if(Q.version!==oe.__version||ne===!0){t.activeTexture(i.TEXTURE0+G);let le=Ke.getPrimaries(Ke.workingColorSpace),$=b.colorSpace===is?null:Ke.getPrimaries(b.colorSpace),Z=b.colorSpace===is||le===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ae=b.isCompressedTexture||b.image[0].isCompressedTexture,we=b.image[0]&&b.image[0].isDataTexture,N=[];for(let ge=0;ge<6;ge++)!ae&&!we?N[ge]=v(b.image[ge],!0,s.maxCubemapSize):N[ge]=we?b.image[ge].image:b.image[ge],N[ge]=Le(b,N[ge]);let j=N[0],ie=r.convert(b.format,b.colorSpace),re=r.convert(b.type),ce=M(b.internalFormat,ie,re,b.normalized,b.colorSpace),me=b.isVideoTexture!==!0,ke=oe.__version===void 0||ne===!0,se=Q.dataReady,qe=y(b,j);dt(i.TEXTURE_CUBE_MAP,b);let Re;if(b.isDepthTexture){if(ce=x(b.format===bi,b.type),ke)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,j.width,j.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ce,j.width,j.height,0,ie,re,null)}else if(ae){me&&ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,ce,j.width,j.height);for(let ge=0;ge<6;ge++){Re=N[ge].mipmaps;for(let Ye=0;Ye<Re.length;Ye++){let Ft=Re[Ye];b.format!==Wn?ie!==null?me?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,0,0,Ft.width,Ft.height,ie,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,ce,Ft.width,Ft.height,0,Ft.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,0,0,Ft.width,Ft.height,ie,re,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,ce,Ft.width,Ft.height,0,ie,re,Ft.data)}}}else{if(Re=b.mipmaps,me&&ke){Re.length>0&&qe++;let ge=Ge(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,ce,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(we){me?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,N[ge].width,N[ge].height,ie,re,N[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ce,N[ge].width,N[ge].height,0,ie,re,N[ge].data);for(let Ye=0;Ye<Re.length;Ye++){let Nn=Re[Ye].image[ge].image;me?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,0,0,Nn.width,Nn.height,ie,re,Nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,ce,Nn.width,Nn.height,0,ie,re,Nn.data)}}else{me?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ie,re,N[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ce,ie,re,N[ge]);for(let Ye=0;Ye<Re.length;Ye++){let Ft=Re[Ye];me?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,0,0,ie,re,Ft.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,ce,ie,re,Ft.image[ge])}}}T(b)&&b.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),oe.__version=Q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function yt(P,b,G,ne,Q,oe){let le=r.convert(G.format,G.colorSpace),$=r.convert(G.type),Z=M(G.internalFormat,le,$,G.normalized,G.colorSpace),ae=n.get(b),we=n.get(G);if(we.__renderTarget=b,!ae.__hasExternalTextures){let N=Math.max(1,b.width>>oe),j=Math.max(1,b.height>>oe);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,oe,Z,N,j,b.depth,0,le,$,null):t.texImage2D(Q,oe,Z,N,j,0,le,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),he(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Q,we.__webglTexture,0,wt(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,Q,we.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(P,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let ne=b.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,oe=x(b.stencilBuffer,Q),le=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(b),oe,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(b),oe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,oe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,P)}else{let ne=b.textures;for(let Q=0;Q<ne.length;Q++){let oe=ne[Q],le=r.convert(oe.format,oe.colorSpace),$=r.convert(oe.type),Z=M(oe.internalFormat,le,$,oe.normalized,oe.colorSpace);he(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(b),Z,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(b),Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(P,b,G){let ne=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(b.depthTexture);Q.__renderTarget=b;let oe=ne?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||oe.width!==b.width||oe.height!==b.height)&&(oe.width=b.width,oe.height=b.height,b.depthTexture.needsUpdate=!0),ne?xe(b.depthTexture,0):_e(b.depthTexture,0);let le=Q.__webglTexture,$=wt(b),Z=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ae=b.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===gi)he(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Z,le,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ae,Z,le,0);else if(b.depthTexture.format===bi)he(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Z,le,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ae,Z,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(P){let b=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ne){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=ne}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)zt(b.__webglFramebuffer[ne],P,ne);else P.texture.mipmaps.length>0?zt(b.__webglFramebuffer[0],P,0):zt(b.__webglFramebuffer,P,0);else if(G){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]===void 0)b.__webglDepthbuffer[ne]=i.createRenderbuffer(),Sn(b.__webglDepthbuffer[ne],P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,oe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Sn(b.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(P,b,G){let ne=n.get(P);b!==void 0&&yt(ne.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ln(P)}function bn(P){let b=P.texture,G=n.get(P),ne=n.get(b);P.addEventListener("dispose",F),I(P);let Q=P.textures,oe=P.isWebGLCubeRenderTarget===!0,le=Q.length>1;if(le||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=b.version,o.memory.textures++),oe){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let Z=0;Z<b.mipmaps.length;Z++)G.__webglFramebuffer[$][Z]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(le)for(let $=0,Z=Q.length;$<Z;$++){let ae=n.get(Q[$]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&he(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let Z=Q[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let ae=r.convert(Z.format,Z.colorSpace),we=r.convert(Z.type),N=M(Z.internalFormat,ae,we,Z.normalized,Z.colorSpace,P.isXRRenderTarget===!0),j=wt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,N,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Sn(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),dt(i.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)yt(G.__webglFramebuffer[$][Z],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else yt(G.__webglFramebuffer[$],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(b)?E(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(le){for(let $=0,Z=Q.length;$<Z;$++){let ae=Q[$],we=n.get(ae),N=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,we.__webglTexture),dt(N,ae),yt(G.__webglFramebuffer,P,ae,i.COLOR_ATTACHMENT0+$,N,0),T(ae)&&E(N)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ne.__webglTexture),dt($,b),b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)yt(G.__webglFramebuffer[Z],P,b,i.COLOR_ATTACHMENT0,$,Z);else yt(G.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,$,0);T(b)?E($):b.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ln(P)}function H(P){let b=P.textures;for(let G=0,ne=b.length;G<ne;G++){let Q=b[G];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let oe=S(P),le=n.get(Q).__webglTexture;t.bindTexture(oe,le),E(oe),t.unbindTexture()}}}let gn=[];function bt(P){if(P.samples>0){if(he(P)===!1){let b=P.textures,G=P.width,ne=P.height,Q=i.COLOR_BUFFER_BIT,oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(P),$=b.length>1;if($)for(let ae=0;ae<b.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ae=0;ae<b.length;ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);let we=n.get(b[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,G,ne,0,0,G,ne,Q,i.NEAREST),l===!0&&(gn.length=0,gn.push(i.COLOR_ATTACHMENT0+ae),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&gn.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ae=0;ae<b.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);let we=n.get(b[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function wt(P){return Math.min(s.maxSamples,P.samples)}function he(P){let b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function kt(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Le(P,b){let G=P.colorSpace,ne=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==vn&&G!==is&&(Ke.getTransfer(G)===gt?(ne!==Wn||Q!==Rn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",G)),b}function Ge(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=q,this.getTextureUnits=ue,this.setTextureUnits=Se,this.setTexture2D=_e,this.setTexture2DArray=be,this.setTexture3D=De,this.setTextureCube=xe,this.rebindTextures=Ln,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=he,this.dispose=R}function eS(i,e){function t(n,s=is){let r,o=Ke.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===xu)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===Eu)return i.RGB;if(n===Wn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===wi)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===Ko||n===Qo||n===ea||n===ta)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===jl||n===$l||n===Zl||n===Jl||n===na||n===Kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===jl)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zl)return r.COMPRESSED_R11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===_c||n===ia||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var tS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nS=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:tS,fragmentShader:nS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends _i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new qu,p={},v=t.getContextAttributes(),T=null,E=null,S=[],M=[],x=new ve,y=null,I=null,C=new $t;C.viewport=new ct;let L=new $t;L.viewport=new ct;let F=[C,L],D=new Nl,k=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let _e=S[J];return _e===void 0&&(_e=new Nr,S[J]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(J){let _e=S[J];return _e===void 0&&(_e=new Nr,S[J]=_e),_e.getGripSpace()},this.getHand=function(J){let _e=S[J];return _e===void 0&&(_e=new Nr,S[J]=_e),_e.getHandSpace()};function O(J){let _e=M.indexOf(J.inputSource);if(_e===-1)return;let be=S[_e];be!==void 0&&(be.update(J.inputSource,J.frame,c||o),be.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let J=0;J<S.length;J++){let _e=M[J];_e!==null&&(M[J]=null,S[J].disconnect(_e))}k=null,R=null,g.reset();for(let J in p)delete p[J];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,E=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,De=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?bi:gi,De=v.stencil?Ys:ri);let We={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new rn(d.textureWidth,d.textureHeight,{format:Wn,type:Rn,depthTexture:new $i(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new rn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(J){for(let _e=0;_e<J.removed.length;_e++){let be=J.removed[_e],De=M.indexOf(be);De>=0&&(M[De]=null,S[De].disconnect(be))}for(let _e=0;_e<J.added.length;_e++){let be=J.added[_e],De=M.indexOf(be);if(De===-1){for(let We=0;We<S.length;We++)if(We>=M.length){M.push(be),De=We;break}else if(M[We]===null){M[We]=be,De=We;break}if(De===-1)break}let xe=S[De];xe&&xe.connect(be)}}function z(J,_e){_e===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(_e.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let _e=J.near,be=J.far;g.texture!==null&&(g.depthNear>0&&(_e=g.depthNear),g.depthFar>0&&(be=g.depthFar)),D.near=L.near=C.near=_e,D.far=L.far=C.far=be,(k!==D.near||R!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,R=D.far),D.layers.mask=J.layers.mask|6,C.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let De=J.parent,xe=D.cameras;z(D,De);for(let We=0;We<xe.length;We++)z(xe[We],De);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),q(J,D,De)};function q(J,_e,be){be===null?J.matrix.copy(_e.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(_e.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(_e.projectionMatrix),J.projectionMatrixInverse.copy(_e.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Fs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let ue=null;function Se(J,_e){if(h=_e.getViewerPose(c||o),m=_e,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let De=!1;be.length!==D.cameras.length&&(D.cameras.length=0,De=!0);for(let Fe=0;Fe<be.length;Fe++){let dt=be[Fe],vt=null;if(f!==null)vt=f.getViewport(dt);else{let Vt=u.getViewSubImage(d,dt);vt=Vt.viewport,Fe===0&&(e.setRenderTargetTextures(E,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(E))}let Je=F[Fe];Je===void 0&&(Je=new $t,Je.layers.enable(Fe),Je.viewport=new ct,F[Fe]=Je),Je.matrix.fromArray(dt.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(dt.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(vt.x,vt.y,vt.width,vt.height),Fe===0&&(D.matrix.copy(Je.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),De===!0&&D.cameras.push(Je)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Fe=u.getDepthInformation(be[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Fe=0;Fe<be.length;Fe++){let dt=be[Fe].camera;if(dt){let vt=p[dt];vt||(vt=new Fo,p[dt]=vt);let Je=u.getCameraImage(dt);vt.sourceTexture=Je}}}}for(let be=0;be<S.length;be++){let De=M[be],xe=S[be];De!==null&&xe!==void 0&&xe.update(De,_e,c||o)}ue&&ue(J,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),m=null}let je=new Cm;je.setAnimationLoop(Se),this.setAnimationLoop=function(J){ue=J},this.dispose=function(){}}},iS=new Me,km=new Ie;km.set(-1,0,0,0,1,0,0,0,1);function sS(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Nu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,T,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,T):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Kt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Kt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),T=v.envMap,E=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(iS.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(km),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=T*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rS(i,e,t,n){let s={},r={};function o(v,T){let E=T.program;n.uniformBlockBinding(v,E,s[v.id])}function a(v,T){let E=s[v.id];E===void 0&&(m(v),E=l(v),s[v.id]=E,v.addEventListener("dispose",g));let S=T.program;n.updateUBOMapping(v,S);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let T=i.createBuffer(),E=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],E=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,x=E.length;M<x;M++){let y=E[M];if(Array.isArray(y))for(let I=0,C=y.length;I<C;I++)h(y[I],M,I,S);else h(y,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,E,S){if(d(v,T,E,S)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let I=0;I<x.length;I++){let C=x[I],L=_(C,!0);u(C,v.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,T,E){typeof v=="number"||typeof v=="boolean"?T[E]=v:v.isMatrix3?(T[E]=v.elements[0],T[E+1]=v.elements[1],T[E+2]=v.elements[2],T[E+3]=0,T[E+4]=v.elements[3],T[E+5]=v.elements[4],T[E+6]=v.elements[5],T[E+7]=0,T[E+8]=v.elements[6],T[E+9]=v.elements[7],T[E+10]=v.elements[8],T[E+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-E),E):v.toArray(T,E)}function d(v,T,E,S){let M=v.value,x=T+"_"+E;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let y=S[x],I=!1;for(let C=0;C<M.length;C++)f(M[C],y,C)===!0&&(I=!0);return I}return f(M,S,x)}function f(v,T,E){if(T[E]===void 0)return typeof v=="number"||typeof v=="boolean"?T[E]=v:ArrayBuffer.isView(v)?T[E]=v.slice():T[E]=v.clone(),!0;{let S=T[E];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return T[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){let T=v.uniforms,E=0,S=16;for(let x=0,y=T.length;x<y;x++){let I=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,L=I.length;C<L;C++){let F=I[C],D=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(T[x])||Array.isArray(F.value),R=E;for(let U=0,V=D.length;U<V;U++){let z=D[U],q=_(z,k),ue=E%S,Se=ue%q.boundary,je=ue+Se;E+=Se,je!==0&&S-je<q.storage&&(E+=S-je),U===0&&(R=E),E+=q.storage}let O=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new O((E-R)/Float32Array.BYTES_PER_ELEMENT),F.__offset=R}}let M=E%S;return M>0&&(E+=S-M),v.__size=E,v.__cache={},this}function _(v,T){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(v){let T=v.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var oS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function aS(){return Ai===null&&(Ai=new Br(oS,16,16,wi,Bn),Ai.name="DFG_LUT",Ai.minFilter=Zt,Ai.magFilter=Zt,Ai.wrapS=Hn,Ai.wrapT=Hn,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Tc=class{constructor(e={}){let{canvas:t=em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Rn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=f,g=new Set([zl,Vl,Hl]),p=new Set([Rn,ri,jr,Ys,Fl,Bl]),v=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,x=[],y=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,F=null,D=null,k=null,R=null;this._outputColorSpace=Ht;let O=0,U=0,V=null,z=-1,q=null,ue=new ct,Se=new ct,je=null,J=new ee(0),_e=0,be=t.width,De=t.height,xe=1,We=null,Nt=null,Fe=new ct(0,0,be,De),dt=new ct(0,0,be,De),vt=!1,Je=new gs,Vt=new Ml,Ct=!1,mn=!1,yt=new Me,Sn=new A,zt=new ct,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ln=!1;function bn(){return V===null?xe:1}let H=n;function gn(w,B){return t.getContext(w,B)}let bt,wt,he,kt,Le,Ge,P,b,G,ne,Q,oe,le,$,Z,ae,we,N,j,ie,re,ce,me;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ge,!1),H===null){let B="webgl2";if(H=gn(B,w),H===null)throw gn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(w){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),He("WebGLRenderer: "+w.message),w}function ke(){bt=new xM(H),bt.init(),re=new eS(H,bt),wt=new aM(H,bt,e,re),he=new KE(H,bt),wt.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),D=H.createFramebuffer(),k=H.createFramebuffer(),R=H.createFramebuffer(),kt=new MM(H),Le=new BE,Ge=new QE(H,bt,he,Le,wt,re,kt),P=new _M(C),b=new yx(H),ce=new rM(H,b),G=new vM(H,b,kt,ce),ne=new SM(H,G,b,ce,kt),N=new EM(H,wt,Ge),Z=new lM(Le),Q=new FE(C,P,bt,wt,ce,Z),oe=new sS(C,Le),le=new HE,$=new qE(bt),we=new sM(C,P,he,ne,m,l),ae=new JE(C,ne,wt),me=new rS(H,kt,wt,he),j=new oM(H,bt,kt),ie=new yM(H,bt,kt),kt.programs=Q.programs,C.capabilities=wt,C.extensions=bt,C.properties=Le,C.renderLists=le,C.shadowMap=ae,C.state=he,C.info=kt}_!==Rn&&(I=new wM(_,t.width,t.height,a,s,r));let se=new Yu(C,H);this.xr=se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(w){w===void 0||w===xe||(xe=w,this.setSize(be,De,!1))},this.getSize=function(w){return w.set(be,De)},this.setSize=function(w,B,Y=!0){if(se.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}be=w,De=B,t.width=Math.floor(w*xe),t.height=Math.floor(B*xe),Y===!0&&(t.style.width=w+"px",t.style.height=B+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(be*xe,De*xe).floor()},this.setDrawingBufferSize=function(w,B,Y){be=w,De=B,xe=Y,t.width=Math.floor(w*Y),t.height=Math.floor(B*Y),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(_===Rn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ue)},this.getViewport=function(w){return w.copy(Fe)},this.setViewport=function(w,B,Y,W){w.isVector4?Fe.set(w.x,w.y,w.z,w.w):Fe.set(w,B,Y,W),he.viewport(ue.copy(Fe).multiplyScalar(bn()).round())},this.getScissor=function(w){return w.copy(dt)},this.setScissor=function(w,B,Y,W){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,B,Y,W),he.scissor(Se.copy(dt).multiplyScalar(bn()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(w){he.setScissorTest(vt=w)},this.setOpaqueSort=function(w){We=w},this.setTransparentSort=function(w){Nt=w},this.getClearColor=function(w){return w.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,Y=!0){let W=0;if(w){let X=!1;if(V!==null){let de=V.texture.format;X=g.has(de)}if(X){let de=V.texture.type,Te=p.has(de),fe=we.getClearColor(),Ee=we.getClearAlpha(),Oe=fe.r,ze=fe.g,rt=fe.b;Te?(v[0]=Oe,v[1]=ze,v[2]=rt,v[3]=Ee,H.clearBufferuiv(H.COLOR,0,v)):(T[0]=Oe,T[1]=ze,T[2]=rt,T[3]=Ee,H.clearBufferiv(H.COLOR,0,T))}else W|=H.COLOR_BUFFER_BIT}B&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),I!==null&&I.dispose(),we.dispose(),le.dispose(),$.dispose(),Ge.dispose(),Le.dispose(),P.dispose(),ne.dispose(),G.dispose(),ce.dispose(),me.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",ba),se.removeEventListener("sessionend",gh),Oi.stop()};function qe(w){w.preventDefault(),Co("WebGLRenderer: Context Lost."),L=!0}function Re(){Co("WebGLRenderer: Context Restored."),L=!1;let w=kt.autoReset,B=ae.enabled,Y=ae.autoUpdate,W=ae.needsUpdate,X=ae.type;ke(),kt.autoReset=w,ae.enabled=B,ae.autoUpdate=Y,ae.needsUpdate=W,ae.type=X}function ge(w){He("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ye(w){let B=w.target;B.removeEventListener("dispose",Ye),Ft(B)}function Ft(w){Nn(w),Le.remove(w)}function Nn(w){let B=Le.get(w).programs;B!==void 0&&(B.forEach(function(Y){Q.releaseProgram(Y)}),(w.isShaderMaterial||w.isNodeMaterial)&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,Y,W,X,de){B===null&&(B=ln);let Te=X.isMesh&&X.matrixWorld.determinantAffine()<0,fe=p_(w,B,Y,W,X);he.setMaterial(W,Te);let Ee=Y.index,Oe=1;if(W.wireframe===!0){if(Ee=G.getWireframeAttribute(Y),Ee===void 0)return;Oe=2}let ze=Y.drawRange,rt=Y.attributes.position,Pe=ze.start*Oe,tt=(ze.start+ze.count)*Oe;de!==null&&(Pe=Math.max(Pe,de.start*Oe),tt=Math.min(tt,(de.start+de.count)*Oe)),Ee!==null?(Pe=Math.max(Pe,0),tt=Math.min(tt,Ee.count)):rt!=null&&(Pe=Math.max(Pe,0),tt=Math.min(tt,rt.count));let Bt=tt-Pe;if(Bt<0||Bt===1/0)return;ce.setup(X,W,fe,Y,Ee);let Tt,Mt=j;if(Ee!==null&&(Tt=b.get(Ee),Mt=ie,Mt.setIndex(Tt)),X.isMesh)W.wireframe===!0?(he.setLineWidth(W.wireframeLinewidth*bn()),Mt.setMode(H.LINES)):Mt.setMode(H.TRIANGLES);else if(X.isLine){let cn=W.linewidth;cn===void 0&&(cn=1),he.setLineWidth(cn*bn()),X.isLineSegments?Mt.setMode(H.LINES):X.isLineLoop?Mt.setMode(H.LINE_LOOP):Mt.setMode(H.LINE_STRIP)}else X.isPoints?Mt.setMode(H.POINTS):X.isSprite&&Mt.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let cn=X._multiDrawStarts,Ae=X._multiDrawCounts,_n=X._multiDrawCount,pt=Ee?b.get(Ee).bytesPerElement:1,Rs=Le.get(W).currentProgram.getUniforms();for(let hn=0;hn<_n;hn++)Rs.setValue(H,"_gl_DrawID",hn),Mt.render(cn[hn]/pt,Ae[hn])}else if(X.isInstancedMesh)Mt.renderInstances(Pe,Bt,X.count);else if(Y.isInstancedBufferGeometry){let cn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ae=Math.min(Y.instanceCount,cn);Mt.renderInstances(Pe,Bt,Ae)}else Mt.render(Pe,Bt)};function rr(w,B,Y,W){F!==null&&w.isNodeMaterial&&F.setObject(W,w),Ct===!0&&Z.setState(w,Y,!1),w.transparent===!0&&w.side===_t&&w.forceSinglePass===!1?(w.side=Kt,w.needsUpdate=!0,as(w,B,W),w.side=Mi,w.needsUpdate=!0,as(w,B,W),w.side=_t):as(w,B,W)}this.compile=function(w,B,Y=null){Y===null&&(Y=w),F!==null&&F.renderStart(w,B,Y),M=$.get(Y),M.init(B),y.push(M),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),w!==Y&&w.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),mn=this.localClippingEnabled,Ct=Z.init(this.clippingPlanes,mn),Ct===!0&&Z.setGlobalState(this.clippingPlanes,B),F!==null&&ae.render(M.state.shadowsArray,Y,B);let W=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let de=X.material;if(de)if(Array.isArray(de))for(let Te=0;Te<de.length;Te++){let fe=de[Te];rr(fe,Y,B,X),W.add(fe)}else rr(de,Y,B,X),W.add(de)}),M=y.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(w,B,Y=null){let W=this.compile(w,B,Y);return new Promise(X=>{function de(){if(W.forEach(function(Te){let Ee=Le.get(Te).currentProgram;(Ee===void 0||Ee.isReady())&&W.delete(Te)}),W.size===0){X(w);return}setTimeout(de,10)}bt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let or=null;function mh(w){or&&or(w)}function ba(){Oi.stop()}function gh(){Oi.start()}let Oi=new Cm;Oi.setAnimationLoop(mh),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(w){or=w,se.setAnimationLoop(w),w===null?Oi.stop():Oi.start()},se.addEventListener("sessionstart",ba),se.addEventListener("sessionend",gh),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(w,B);let Y=se.enabled===!0&&se.isPresenting===!0,W=I!==null&&(V===null||Y)&&I.begin(C,V);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,B,V),M=$.get(w,y.length),M.init(B),M.state.textureUnits=Ge.getTextureUnits(),y.push(M),yt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Vt.setFromArrayCamera(B):Je.setFromProjectionMatrix(yt,Vn,B.reversedDepth),mn=this.localClippingEnabled,Ct=Z.init(this.clippingPlanes,mn),S=le.get(w,x.length),S.init(),x.push(S),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Te=C.xr.getDepthSensingMesh();Te!==null&&ar(Te,B,-1/0,C.sortObjects)}ar(w,B,0,C.sortObjects),S.finish(),F!==null&&F.updateLights(M.state.lightsArray),C.sortObjects===!0&&S.sort(We,Nt),Ln=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ln&&we.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&Z.beginShadows();let X=M.state.shadowsArray;if(ae.render(X,w,B),Ct===!0&&Z.endShadows(),(W&&I.hasRenderPass())===!1){let Te=S.opaque,fe=S.transmissive;if(M.setupLights(),B.isArrayCamera){let Ee=B.cameras;if(fe.length>0)for(let Oe=0,ze=Ee.length;Oe<ze;Oe++){let rt=Ee[Oe];Ta(Te,fe,w,rt)}Ln&&we.render(w);for(let Oe=0,ze=Ee.length;Oe<ze;Oe++){let rt=Ee[Oe];wa(S,w,rt,rt.viewport)}}else fe.length>0&&Ta(Te,fe,w,B),Ln&&we.render(w),wa(S,w,B)}V!==null&&U===0&&(Ge.updateMultisampleRenderTarget(V),Ge.updateRenderTargetMipmap(V)),W&&I.end(C),w.isScene===!0&&w.onAfterRender(C,w,B),ce.resetDefaultState(),z=-1,q=null,y.pop(),y.length>0?(M=y[y.length-1],Ge.setTextureUnits(M.state.textureUnits),Ct===!0&&Z.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,F!==null&&F.renderEnd()};function ar(w,B,Y,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Te=B.isArrayCamera?Vt:Je;if(!w.frustumCulled||w.intersectsFrustum(Te)){W&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(yt);let fe=ne.update(w),Ee=w.material;Ee.visible&&S.push(w,fe,Ee,Y,zt.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Te=B.isArrayCamera?Vt:Je;if(!w.frustumCulled||w.intersectsFrustum(Te)){let fe=ne.update(w),Ee=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),zt.copy(fe.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(yt)),Array.isArray(Ee)){let Oe=fe.groups;for(let ze=0,rt=Oe.length;ze<rt;ze++){let Pe=Oe[ze],tt=Ee[Pe.materialIndex];tt&&tt.visible&&S.push(w,fe,tt,Y,zt.z,Pe,B)}}else Ee.visible&&S.push(w,fe,Ee,Y,zt.z,null,B)}}}let de=w.children;for(let Te=0,fe=de.length;Te<fe;Te++)ar(de[Te],B,Y,W)}function wa(w,B,Y,W){let{opaque:X,transmissive:de,transparent:Te}=w;M.setupLightsView(Y),Ct===!0&&Z.setGlobalState(C.clippingPlanes,Y),W&&he.viewport(ue.copy(W)),X.length>0&&Fi(X,B,Y),de.length>0&&Fi(de,B,Y),Te.length>0&&Fi(Te,B,Y),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ta(w,B,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Pe=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new rn(1,1,{generateMipmaps:!0,type:Pe?Bn:Rn,minFilter:Si,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let de=M.state.transmissionRenderTarget[W.id],Te=W.viewport||ue;de.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);let fe=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Oe=C.getActiveMipmapLevel();C.setRenderTarget(de),C.getClearColor(J),_e=C.getClearAlpha(),_e<1&&C.setClearColor(16777215,.5),C.clear(),Ln&&we.render(Y);let ze=C.toneMapping;C.toneMapping=Ei;let rt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),Ct===!0&&Z.setGlobalState(C.clippingPlanes,W),Fi(w,Y,W),Ge.updateMultisampleRenderTarget(de),Ge.updateRenderTargetMipmap(de),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let tt=0,Bt=B.length;tt<Bt;tt++){let Tt=B[tt],{object:Mt,geometry:cn,material:Ae,group:_n}=Tt;if(Ae.side===_t&&Mt.layers.test(W.layers)){let pt=Ae.side;Ae.side=Kt,Ae.needsUpdate=!0,Aa(Mt,Y,W,cn,Ae,_n),Ae.side=pt,Ae.needsUpdate=!0,Pe=!0}}Pe===!0&&(Ge.updateMultisampleRenderTarget(de),Ge.updateRenderTargetMipmap(de))}C.setRenderTarget(fe,Ee,Oe),C.setClearColor(J,_e),rt!==void 0&&(W.viewport=rt),C.toneMapping=ze}function Fi(w,B,Y){let W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,de=w.length;X<de;X++){let Te=w[X],{object:fe,geometry:Ee,group:Oe}=Te,ze=Te.material;ze.allowOverride===!0&&W!==null&&(ze=W),fe.layers.test(Y.layers)&&Aa(fe,B,Y,Ee,ze,Oe)}}function Aa(w,B,Y,W,X,de){F!==null&&X.isNodeMaterial&&F.setObject(w,X),w.onBeforeRender(C,B,Y,W,X,de),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(C,B,Y,W,w,de),X.transparent===!0&&X.side===_t&&X.forceSinglePass===!1?(X.side=Kt,X.needsUpdate=!0,C.renderBufferDirect(Y,B,W,X,w,de),X.side=Mi,X.needsUpdate=!0,C.renderBufferDirect(Y,B,W,X,w,de),X.side=_t):C.renderBufferDirect(Y,B,W,X,w,de),w.onAfterRender(C,B,Y,W,X,de)}function Ra(w){let B=0;for(let Y of w)Y.texture!==null&&B++;return B}function as(w,B,Y){B.isScene!==!0&&(B=ln);let W=Le.get(w),X=M.state.lights,de=M.state.shadowsArray,Te=X.state.version,fe=Q.getParameters(w,X.state,de,B,Y,M.state.lightProbeGridArray),Ee=Q.getProgramCacheKey(fe),Oe=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=P.get(w.envMap||W.environment,ze),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",Ye),Oe=new Map,W.programs=Oe,W.programVariants=new Map);let rt=Oe.get(Ee);if(rt!==void 0){if(W.currentProgram===rt&&W.lightsStateVersion===Te)return wf(w,fe),rt}else fe.uniforms=Q.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,Y,fe),w.onBeforeCompile(fe,C),rt=Q.acquireProgram(fe,Ee),Oe.set(Ee,rt),W.uniforms=fe.uniforms;let Pe=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=Z.uniform),wf(w,fe),W.needsLights=g_(w),W.lightsStateVersion=Te,W.needsLights&&(Pe.ambientLightColor.value=X.state.ambient,Pe.sunLights.value=X.state.sun,Pe.sunLightShadows.value=X.state.sunShadow,Pe.directionalLights.value=X.state.directional,Pe.directionalLightShadows.value=X.state.directionalShadow,Pe.spotLights.value=X.state.spot,Pe.spotLightShadows.value=X.state.spotShadow,Pe.rectAreaLights.value=X.state.rectArea,Pe.ltc_1.value=X.state.rectAreaLTC1,Pe.ltc_2.value=X.state.rectAreaLTC2,Pe.pointLights.value=X.state.point,Pe.pointLightShadows.value=X.state.pointShadow,Pe.hemisphereLights.value=X.state.hemi,Pe.sunShadowMatrix.value=X.state.sunShadowMatrix,Pe.sunShadowCascade.value=X.state.sunShadowCascade,Pe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pe.spotLightMatrix.value=X.state.spotLightMatrix,Pe.spotLightMap.value=X.state.spotLightMap,Pe.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Ra(M.state.lightProbeGridArray),W.currentProgram=rt,W.uniformsList=null,rt}function _h(w,B,Y,W,X){let de=Le.get(w),Te=de.currentProgram.id+","+W+","+X,fe=de.programVariants.get(Te);return fe===void 0?(fe=as(w,B,Y),de.programVariants.set(Te,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=W,de.toneMapping=X),fe}function bf(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Zr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function wf(w,B){let Y=Le.get(w);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function p_(w,B,Y,W,X){B.isScene!==!0&&(B=ln),Ge.resetTextureUnits();let de=B.fog,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,fe=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ke.workingColorSpace,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Oe=P.get(W.envMap||Te,Ee),ze=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,rt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pe=!!Y.morphAttributes.position,tt=!!Y.morphAttributes.normal,Bt=!!Y.morphAttributes.color,Tt=Ei;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Tt=C.toneMapping);let Mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,cn=Mt!==void 0?Mt.length:0,Ae=Le.get(W),_n=M.state.lights;if(Ct===!0&&(mn===!0||w!==q)){let Pt=w===q&&W.id===z;Z.setState(W,w,Pt)}let pt=!1,Rs=!1;W.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==_n.state.version||X.isBatchedMesh&&Ae.batching===!1||!X.isBatchedMesh&&Ae.batching===!0||X.isBatchedMesh&&Ae.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ae.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ae.instancing===!1||!X.isInstancedMesh&&Ae.instancing===!0||X.isSkinnedMesh&&Ae.skinning===!1||!X.isSkinnedMesh&&Ae.skinning===!0||X.isInstancedMesh&&Ae.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ae.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ae.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ae.instancingMorph===!1&&X.morphTexture!==null||Ae.envMap!==Oe||W.fog===!0&&Ae.fog!==de||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Z.numPlanes||Ae.numIntersection!==Z.numIntersection)||Ae.vertexAlphas!==ze||Ae.vertexTangents!==rt||Ae.morphTargets!==Pe||Ae.morphNormals!==tt||Ae.morphColors!==Bt||Ae.morphTargetsCount!==cn||Ae.numLightProbeGrids!==Ra(M.state.lightProbeGridArray)?pt=!0:(Ae.outputColorSpace!==fe||Ae.toneMapping!==Tt)&&(Rs=!0):(pt=!0,Ae.__version=W.version);let hn=Ae.currentProgram;(pt===!0||Rs===!0)&&(hn=Rs===!0?_h(W,B,X,fe,Tt):as(W,B,X),F&&W.isNodeMaterial&&F.onUpdateProgram(W,hn,Ae));let Ca=!1,ls=!1,Cs=!1,lt=hn.getUniforms(),tn=Ae.uniforms;if(he.useProgram(hn.program)&&(Ca=!0,ls=!0,Cs=!0),W.id!==z&&(z=W.id,ls=!0),Ca||q!==w){he.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),lt.setValue(H,"projectionMatrix",w.projectionMatrix),lt.setValue(H,"viewMatrix",w.matrixWorldInverse);let jt=lt.map.cameraPosition;jt!==void 0&&jt.setValue(H,Sn.setFromMatrixPosition(w.matrixWorld)),wt.logarithmicDepthBuffer&&lt.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&lt.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),q!==w&&(q=w,ls=!0,Cs=!0)}if(Ae.needsLights&&(_n.state.sunShadowMap.length>0&&lt.setValue(H,"sunShadowMap",_n.state.sunShadowMap,Ge),_n.state.directionalShadowMap.length>0&&lt.setValue(H,"directionalShadowMap",_n.state.directionalShadowMap,Ge),_n.state.spotShadowMap.length>0&&lt.setValue(H,"spotShadowMap",_n.state.spotShadowMap,Ge),_n.state.pointShadowMap.length>0&&lt.setValue(H,"pointShadowMap",_n.state.pointShadowMap,Ge)),X.isSkinnedMesh){lt.setOptional(H,X,"bindMatrix"),lt.setOptional(H,X,"bindMatrixInverse");let Pt=X.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),lt.setValue(H,"boneTexture",Pt.boneTexture,Ge))}X.isBatchedMesh&&(lt.setOptional(H,X,"batchingTexture"),lt.setValue(H,"batchingTexture",X._matricesTexture,Ge),lt.setOptional(H,X,"batchingIdTexture"),lt.setValue(H,"batchingIdTexture",X._indirectTexture,Ge),lt.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(H,"batchingColorTexture",X._colorsTexture,Ge));let $n=Y.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&N.update(X,Y,hn),(ls||Ae.receiveShadow!==X.receiveShadow)&&(Ae.receiveShadow=X.receiveShadow,lt.setValue(H,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(tn.envMapIntensity.value=B.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=aS()),ls){if(lt.setValue(H,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&m_(tn,Cs),de&&W.fog===!0&&oe.refreshFogUniforms(tn,de),oe.refreshMaterialUniforms(tn,W,xe,De,M.state.transmissionRenderTarget[w.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Pt=E,jt=0;for(let ui of M.state.lightProbeGridArray)ui.texture!==null&&(Pt.textures[jt]=ui.texture,Pt.min[jt]=ui.boundingBox.min,Pt.max[jt]=ui.boundingBox.max,Pt.resolution[jt]=ui.resolution,Pt.intensity[jt]=ui.intensity,jt++);for(let ui in Pt)Pt[ui].length=jt;tn.probesSH.value=Pt.textures,tn.probesMin.value=Pt.min,tn.probesMax.value=Pt.max,tn.probesResolution.value=Pt.resolution,tn.probesIntensity.value=Pt.intensity}Zr.upload(H,bf(Ae),tn,Ge)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Zr.upload(H,bf(Ae),tn,Ge),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&lt.setValue(H,"center",X.center),lt.setValue(H,"modelViewMatrix",X.modelViewMatrix),lt.setValue(H,"normalMatrix",X.normalMatrix),lt.setValue(H,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Pt=W.uniformsGroups;for(let jt=0,ui=Pt.length;jt<ui;jt++){let Af=Pt[jt];me.update(Af,hn),me.bind(Af,hn)}}return hn}function m_(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function g_(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(w,B,Y){let W=Le.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Le.get(w.texture).__webglTexture=B,Le.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let Y=Le.get(w);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,Y=0){V=w,O=B,U=Y;let W=null,X=!1,de=!1;if(w){let fe=Le.get(w);if(fe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(H.FRAMEBUFFER,fe.__webglFramebuffer),ue.copy(w.viewport),Se.copy(w.scissor),je=w.scissorTest,he.viewport(ue),he.scissor(Se),he.setScissorTest(je),z=-1;return}else if(fe.__webglFramebuffer===void 0)Ge.setupRenderTarget(w);else if(fe.__hasExternalTextures)Ge.rebindTextures(w,Le.get(w.texture).__webglTexture,Le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ze=w.depthTexture;if(fe.__boundDepthTexture!==ze){if(ze!==null&&Le.has(ze)&&(w.width!==ze.image.width||w.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(w)}}let Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(de=!0);let Oe=Le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Oe[B])?W=Oe[B][Y]:W=Oe[B],X=!0):w.samples>0&&Ge.useMultisampledRTT(w)===!1?W=Le.get(w).__webglMultisampledFramebuffer:Array.isArray(Oe)?W=Oe[Y]:W=Oe,ue.copy(w.viewport),Se.copy(w.scissor),je=w.scissorTest}else ue.copy(Fe).multiplyScalar(xe).round(),Se.copy(dt).multiplyScalar(xe).round(),je=vt;if(Y!==0&&(W=D),he.bindFramebuffer(H.FRAMEBUFFER,W)&&he.drawBuffers(w,W),he.viewport(ue),he.scissor(Se),he.setScissorTest(je),X){let fe=Le.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,fe.__webglTexture,Y)}else if(de){let fe=B;for(let Ee=0;Ee<w.textures.length;Ee++){let Oe=Le.get(w.textures[Ee]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ee,Oe.__webglTexture,Y,fe)}}else if(w!==null&&Y!==0){let fe=Le.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fe.__webglTexture,Y)}z=-1};function Tf(w){let B=Le.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=wt.textureFormatReadable(w.format),B.__typeReadable=wt.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,Y,W,X,de,Te,fe=0){if(!(w&&w.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Oe=he.getBoundFramebuffer(H.READ_FRAMEBUFFER);he.bindFramebuffer(H.READ_FRAMEBUFFER,Ee);try{let ze=w.textures[fe],rt=ze.format,Pe=ze.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+fe);let tt=Tf(ze);if(tt.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&Y>=0&&Y<=w.height-X&&H.readPixels(B,Y,W,X,re.convert(rt),re.convert(Pe),de)}finally{he.bindFramebuffer(H.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,B,Y,W,X,de,Te,fe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(B>=0&&B<=w.width-W&&Y>=0&&Y<=w.height-X){let Oe=he.getBoundFramebuffer(H.READ_FRAMEBUFFER);he.bindFramebuffer(H.READ_FRAMEBUFFER,Ee);let ze=w.textures[fe],rt=ze.format,Pe=ze.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+fe);let tt=Tf(ze);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Bt),H.bufferData(H.PIXEL_PACK_BUFFER,de.byteLength,H.STREAM_READ),H.readPixels(B,Y,W,X,re.convert(rt),re.convert(Pe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(H.READ_FRAMEBUFFER,Oe);let Tt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await nm(H,Tt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Bt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,de),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Bt),H.deleteSync(Tt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(w.image.width*W),de=Math.floor(w.image.height*W),Te=B!==null?B.x:0,fe=B!==null?B.y:0;Ge.setTexture2D(w,0),he.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,Te,fe,X,de),he.unbindTexture()},this.copyTextureToTexture=function(w,B,Y=null,W=null,X=0,de=0){let Te,fe,Ee,Oe,ze,rt,Pe,tt,Bt,Tt=w.isCompressedTexture?w.mipmaps[de]:w.image;if(Y!==null)Te=Y.max.x-Y.min.x,fe=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Oe=Y.min.x,ze=Y.min.y,rt=Y.isBox3?Y.min.z:0;else{let lt=Math.pow(2,-X);Te=Math.floor(w.width*lt),fe=Math.floor(w.height*lt),w.isDataArrayTexture?Ee=Tt.depth:w.isData3DTexture?Ee=Math.floor(Tt.depth*lt):Ee=1,Oe=0,ze=0,rt=0}W!==null?(Pe=W.x,tt=W.y,Bt=W.z):(Pe=0,tt=0,Bt=0);let Mt=re.convert(B.format),cn=re.convert(B.type),Ae;B.isData3DTexture?(Ge.setTexture3D(B,0),Ae=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ge.setTexture2DArray(B,0),Ae=H.TEXTURE_2D_ARRAY):(Ge.setTexture2D(B,0),Ae=H.TEXTURE_2D),he.activeTexture(H.TEXTURE0),he.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),he.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),he.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let _n=he.getParameter(H.UNPACK_ROW_LENGTH),pt=he.getParameter(H.UNPACK_IMAGE_HEIGHT),Rs=he.getParameter(H.UNPACK_SKIP_PIXELS),hn=he.getParameter(H.UNPACK_SKIP_ROWS),Ca=he.getParameter(H.UNPACK_SKIP_IMAGES);he.pixelStorei(H.UNPACK_ROW_LENGTH,Tt.width),he.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt.height),he.pixelStorei(H.UNPACK_SKIP_PIXELS,Oe),he.pixelStorei(H.UNPACK_SKIP_ROWS,ze),he.pixelStorei(H.UNPACK_SKIP_IMAGES,rt);let ls=w.isDataArrayTexture||w.isData3DTexture,Cs=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let lt=Le.get(w),tn=Le.get(B),$n=Le.get(lt.__renderTarget),Pt=Le.get(tn.__renderTarget);he.bindFramebuffer(H.READ_FRAMEBUFFER,$n.__webglFramebuffer),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let jt=0;jt<Ee;jt++)ls&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.get(w).__webglTexture,X,rt+jt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.get(B).__webglTexture,de,Bt+jt)),H.blitFramebuffer(Oe,ze,Oe+Te,ze+fe,Pe,tt,Pe+Te,tt+fe,H.DEPTH_BUFFER_BIT,H.NEAREST);he.bindFramebuffer(H.READ_FRAMEBUFFER,null),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Le.has(w)){let lt=Le.get(w),tn=Le.get(B);he.bindFramebuffer(H.READ_FRAMEBUFFER,k),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,R);for(let $n=0;$n<Ee;$n++)ls?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,lt.__webglTexture,X,rt+$n):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,lt.__webglTexture,X),Cs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,tn.__webglTexture,de,Bt+$n):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,tn.__webglTexture,de),X!==0?H.blitFramebuffer(Oe,ze,Oe+Te,ze+fe,Pe,tt,Pe+Te,tt+fe,H.COLOR_BUFFER_BIT,H.NEAREST):Cs?H.copyTexSubImage3D(Ae,de,Pe,tt,Bt+$n,Oe,ze,Te,fe):H.copyTexSubImage2D(Ae,de,Pe,tt,Oe,ze,Te,fe);he.bindFramebuffer(H.READ_FRAMEBUFFER,null),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Cs?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Ae,de,Pe,tt,Bt,Te,fe,Ee,Mt,cn,Tt.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Ae,de,Pe,tt,Bt,Tt.width,Tt.height,Ee,Mt,Tt.data):H.texSubImage3D(Ae,de,Pe,tt,Bt,Te,fe,Ee,Mt,cn,Tt):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,de,Pe,tt,Te,fe,Mt,cn,Tt.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,de,Pe,tt,Tt.width,Tt.height,Mt,Tt.data):H.texSubImage2D(H.TEXTURE_2D,de,Pe,tt,Te,fe,Mt,cn,Tt);he.pixelStorei(H.UNPACK_ROW_LENGTH,_n),he.pixelStorei(H.UNPACK_IMAGE_HEIGHT,pt),he.pixelStorei(H.UNPACK_SKIP_PIXELS,Rs),he.pixelStorei(H.UNPACK_SKIP_ROWS,hn),he.pixelStorei(H.UNPACK_SKIP_IMAGES,Ca),de===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Ae),he.unbindTexture()},this.initRenderTarget=function(w){Le.get(w).__webglFramebuffer===void 0&&Ge.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ge.setTextureCube(w,0):w.isData3DTexture?Ge.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ge.setTexture2DArray(w,0):Ge.setTexture2D(w,0),he.unbindTexture()},this.resetState=function(){O=0,U=0,V=null,he.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};function Vm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Be;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Hm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let m=Hm(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Hm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?fn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ue(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var lS=new Float64Array(1),PR=new Int32Array(lS.buffer);function ju(i,e){if(e===Su)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===$r||e===sa){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===$r)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function zm(i){let e=new Map,t=new Map,n=i.clone();return Gm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Gm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Gm(i.children[n],e.children[n],t)}var Cc=class extends yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Pc(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pc(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new md(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=es.extractUrlBase(e);o=es.resolveURL(c,this.path)}else o=es.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new zr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===jm){try{o[et.KHR_BINARY_GLTF]=new gd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Sd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new Qu;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new _d(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new xd;break;case et.KHR_MESH_QUANTIZATION:o[u]=new vd;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function cS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Dt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ku=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],vn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Go(h),c.distance=u;break;case"spot":c=new zo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Qu=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Rt}extendParams(e,t,n){let s=[];e.color=new ee(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],vn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(r,r)}return Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},sd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},rd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ee(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},ad=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ee().setRGB(r[0],r[1],r[2],vn),Promise.all(s)}},ld=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},cd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ee().setRGB(r[0],r[1],r[2],vn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(s)}},hd=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},ud=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},dd=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},fd=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},pd=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Pc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},md=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Xn.TRIANGLES&&c.mode!==Xn.TRIANGLE_STRIP&&c.mode!==Xn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let _=new Me,g=new A,p=new K,v=new A(1,1,1),T=new Lo(m.geometry,m.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,S),l.SCALE&&v.fromBufferAttribute(l.SCALE,S),T.setMatrixAt(S,_.compose(g,p,v));let E=null;for(let S in l)if(S==="_COLOR_0"){let M=l[S];T.instanceColor=new ni(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(E===null){let x=T.geometry;E=new Be,E.name=x.name;for(let y in x.attributes)E.setAttribute(y,x.attributes[y]);for(let y in x.morphAttributes)E.morphAttributes[y]=x.morphAttributes[y];x.index!==null&&E.setIndex(x.index),E.morphTargetsRelative=x.morphTargetsRelative;for(let y of x.groups)E.addGroup(y.start,y.count,y.materialIndex);x.boundingBox!==null&&(E.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(E.boundingSphere=x.boundingSphere.clone()),E.drawRange.start=x.drawRange.start,E.drawRange.count=x.drawRange.count,E.userData=Object.assign({},x.userData),T.geometry=E}let M=l[S];E.setAttribute(S,new ni(M.array,M.itemSize,M.normalized))}ht.prototype.copy.call(T,m),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},jm="glTF",ca=12,Wm={JSON:1313821514,BIN:5130562},gd=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ca,r=new DataView(e,ca),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Wm.JSON){let c=new Uint8Array(e,ca+o,a);this.content=n.decode(c)}else if(l===Wm.BIN){let c=ca+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_d=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Md[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Md[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=eo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(f)},a,c,vn,d)})})}},xd=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},vd=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},Ic=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,_=m-c,g=-2*f+3*d,p=f-d,v=1-g,T=p-d+u;for(let E=0;E!==a;E++){let S=o[_+E+a],M=o[_+E+l]*h,x=o[m+E+a],y=o[m+E]*h;r[E]=v*S+T*M+g*x+p*y}return r}},hS=new K,yd=class extends Ic{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return hS.fromArray(r).normalize().toArray(r),r}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xm={9728:At,9729:Zt,9984:Yr,9985:Dl,9986:Jo,9987:Si},qm={33071:Hn,33648:ps,10497:mi},$u={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uS={CUBICSPLINE:void 0,LINEAR:Os,STEP:Ds},Zu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Hs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),i.DefaultMaterial}function Zs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function pS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mS(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ju(t.attributes):e=i.indices+":"+Ju(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ju(i.targets[n]);return e}function Ju(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ed(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var _S=new Me,Sd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Vo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new qo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Zs(r,a,s),Ci(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(es.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=$u[s.type],a=eo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ue(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=$u[s.type],c=eo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,T=t.cache.get(v);T||(_=new c(a,p*f,s.count*f/h),T=new xi(_,f/h),t.cache.add(v,T)),g=new ti(T,l,d%f/h,m)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),g=new Ue(_,l,m);if(s.sparse!==void 0){let p=$u.SCALAR,v=eo[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,S=new v(o[1],T,s.sparse.count*p),M=new c(o[2],E,s.sparse.count*l);a!==null&&(g=new Ue(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,y=S.length;x<y;x++){let I=S[x];if(g.setX(I,M[x*l]),l>=2&&g.setY(I,M[x*l+1]),l>=3&&g.setZ(I,M[x*l+2]),l>=4&&g.setW(I,M[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Xm[d.magFilter]||Zt,h.minFilter=Xm[d.minFilter]||Si,h.wrapS=qm[d.wrapS]||mi,h.wrapT=qm[d.wrapT]||mi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==At&&h.minFilter!==Zt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let p=new Jt(g);p.needsUpdate=!0,f(p)}),t.load(es.resolveURL(d,r.path),_,void 0,m)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Ci(d,o),d.userData.mimeType=o.mimeType||gS(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new kr,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new on,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Hs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let u=s[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ee(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],vn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ht)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=_t);let h=r.alphaMode||Zu.OPAQUE;if(h===Zu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Zu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Rt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Rt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Rt){let u=r.emissiveFactor;a.emissive=new ee().setRGB(u[0],u[1],u[2],vn)}return r.emissiveTexture!==void 0&&o!==Rt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ci(u,r),t.associations.set(u,{materials:e}),r.extensions&&Zs(s,u,r),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Ym(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=mS(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Ym(new Be,c,t),c.mode===Xn.TRIANGLE_STRIP?d=d.then(f=>ju(f,sa)):c.mode===Xn.TRIANGLE_FAN&&(d=d.then(f=>ju(f,$r))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?dS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let _=h[f],g=o[f],p,v=c[f];if(g.mode===Xn.TRIANGLES||g.mode===Xn.TRIANGLE_STRIP||g.mode===Xn.TRIANGLE_FAN||g.mode===void 0){let T=r.isSkinnedMesh===!0,E=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");T&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=T&&E?new qi(_,v):new it(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Xn.LINES)p=new Tn(_,v);else if(g.mode===Xn.LINE_STRIP)p=new ji(_,v);else if(g.mode===Xn.LINE_LOOP)p=new No(_,v);else if(g.mode===Xn.POINTS)p=new Bs(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&pS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ci(p,r),g.extensions&&Zs(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Zs(s,u[0],r),u[0];let d=new ot;r.extensions&&Zs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(Ce.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new zs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Me;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new yn(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],_=f.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let T=0,E=d.length;T<E;T++){let S=d[T],M=f[T],x=m[T],y=_[T],I=g[T];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,M,x,y,I);if(C)for(let L=0;L<C.length;L++)p.push(C[L])}let v=new Ho(r,void 0,p);return Ci(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,_S)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new A().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Yi:c.length>1?h=new ot:c.length===1?h=c[0]:h=new ht,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ci(h,r),r.extensions&&Zs(n,h,r),r.matrix!==void 0){let u=new Me;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ot;n.name&&(r.name=s.createUniqueName(n.name)),Ci(r,n),n.extensions&&Zs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(zm(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof nn||d instanceof Jt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ms[r.path]===Ms.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Ms[r.path]){case Ms.weights:h=ii;break;case Ms.rotation:h=Ji;break;case Ms.translation:case Ms.scale:h=xs;break;default:n.itemSize===1?h=ii:h=xs;break}let u=s.interpolation!==void 0?uS[s.interpolation]:Os,d=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let _=new h(l[f]+"."+Ms[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ed(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ji?yd:Ic;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xS(i,e,t){let n=e.attributes,s=new On;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){let h=Ed(eo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new A,l=new A;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=Ed(eo[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new wn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ym(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Md[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ke.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Ci(i,e),xS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?fS(i,e.targets,t):i})}var Lc=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),ft=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),$m=class extends ht{constructor(i){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${i}`,this.expressionName=i,this.type="VRMExpression",this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.outputWeight?1:0:this.overrideBlink==="blend"?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.outputWeight?1:0:this.overrideLookAt==="blend"?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.outputWeight?1:0:this.overrideMouth==="blend"?this.outputWeight:0}get outputWeight(){return this.isBinary?this.weight>.5?1:0:this.weight}addBind(i){this._binds.push(i)}deleteBind(i){let e=this._binds.indexOf(i);e>=0&&this._binds.splice(e,1)}applyWeight(i){var e;let t=this.outputWeight;t*=(e=i?.multiplier)!=null?e:1,this.isBinary&&t<1&&(t=0),this._binds.forEach(n=>n.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(i=>i.clearAppliedWeight())}};function O0(i,e,t){var n,s;let r=i.parser.json,o=(n=r.nodes)==null?void 0:n[e];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;let a=o.mesh;if(a==null)return null;let l=(s=r.meshes)==null?void 0:s[a];if(l==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;let c=l.primitives.length,h=[];return t.traverse(u=>{h.length<c&&u.isMesh&&h.push(u)}),h}function Zm(i,e){return ft(this,null,function*(){let t=yield i.parser.getDependency("node",e);return O0(i,e,t)})}function Jm(i){return ft(this,null,function*(){let e=yield i.parser.getDependencies("node"),t=new Map;return e.forEach((n,s)=>{let r=O0(i,s,n);r!=null&&t.set(s,r)}),t})}var Hd={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};function F0(i){return Math.max(Math.min(i,1),0)}var Km=class B0{constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(Hd));return Object.entries(this._expressionMap).forEach(([n,s])=>{t.has(n)&&(e[n]=s)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(Hd));return Object.entries(this._expressionMap).forEach(([n,s])=>{t.has(n)||(e[n]=s)}),e}copy(e){return this._expressions.concat().forEach(n=>{this.unregisterExpression(n)}),e._expressions.forEach(n=>{this.registerExpression(n)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new B0().copy(this)}getExpression(e){var t;return(t=this._expressionMap[e])!=null?t:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);if(t===-1){console.warn("VRMExpressionManager: The specified expressions is not registered");return}this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){var t;let n=this.getExpression(e);return(t=n?.weight)!=null?t:null}setValue(e,t){let n=this.getExpression(e);n&&(n.weight=F0(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(t=>{t.clearAppliedWeight()}),this._expressions.forEach(t=>{let n=1,s=t.expressionName;this.blinkExpressionNames.indexOf(s)!==-1&&(n*=e.blink),this.lookAtExpressionNames.indexOf(s)!==-1&&(n*=e.lookAt),this.mouthExpressionNames.indexOf(s)!==-1&&(n*=e.mouth),t.applyWeight({multiplier:n})})}_calculateWeightMultipliers(){let e=1,t=1,n=1;return this._expressions.forEach(s=>{e-=s.overrideBlinkAmount,t-=s.overrideLookAtAmount,n-=s.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),n=Math.max(0,n),{blink:e,lookAt:t,mouth:n}}},ha={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},vS={_Color:ha.Color,_EmissionColor:ha.EmissionColor,_ShadeColor:ha.ShadeColor,_RimColor:ha.RimColor,_OutlineColor:ha.OutlineColor},yS=new ee,k0=class H0{constructor({material:e,type:t,targetValue:n,targetAlpha:s}){this.material=e,this.type=t,this.targetValue=n,this.targetAlpha=s??1;let r=this._initColorBindState(),o=this._initAlphaBindState();this._state={color:r,alpha:o}}applyWeight(e){let{color:t,alpha:n}=this._state;if(t!=null){let{propertyName:s,deltaValue:r}=t,o=this.material[s];o?.add(yS.copy(r).multiplyScalar(e))}if(n!=null){let{propertyName:s,deltaValue:r}=n;this.material[s]!=null&&(this.material[s]+=r*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:n,initialValue:s}=e,r=this.material[n];r?.copy(s)}if(t!=null){let{propertyName:n,initialValue:s}=t;this.material[n]!=null&&(this.material[n]=s)}}_initColorBindState(){var e,t,n;let{material:s,type:r,targetValue:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[0])!=null?t:null;if(l==null)return console.warn(`Tried to add a material color bind to the material ${(n=s.name)!=null?n:"(no name)"}, the type ${r} but the material or the type is not supported.`),null;let h=s[l].clone(),u=new ee(o.r-h.r,o.g-h.g,o.b-h.b);return{propertyName:l,initialValue:h,deltaValue:u}}_initAlphaBindState(){var e,t,n;let{material:s,type:r,targetAlpha:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[1])!=null?t:null;if(l==null&&o!==1)return console.warn(`Tried to add a material alpha bind to the material ${(n=s.name)!=null?n:"(no name)"}, the type ${r} but the material or the type does not support alpha.`),null;if(l==null)return null;let c=s[l],h=o-c;return{propertyName:l,initialValue:c,deltaValue:h}}_getPropertyNameMap(){var e,t;return(t=(e=Object.entries(H0._propertyNameMapMap).find(([n])=>this.material[n]===!0))==null?void 0:e[1])!=null?t:null}};k0._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};var Qm=k0,Vc=class{constructor({primitives:i,index:e,weight:t}){this.primitives=i,this.index=e,this.weight=t}applyWeight(i){this.primitives.forEach(e=>{var t;((t=e.morphTargetInfluences)==null?void 0:t[this.index])!=null&&(e.morphTargetInfluences[this.index]+=this.weight*i)})}clearAppliedWeight(){this.primitives.forEach(i=>{var e;((e=i.morphTargetInfluences)==null?void 0:e[this.index])!=null&&(i.morphTargetInfluences[this.index]=0)})}},e0=new ve,V0=class z0{constructor({material:e,scale:t,offset:n}){var s,r;this.material=e,this.scale=t,this.offset=n;let o=(s=Object.entries(z0._propertyNamesMap).find(([a])=>e[a]===!0))==null?void 0:s[1];o==null?(console.warn(`Tried to add a texture transform bind to the material ${(r=e.name)!=null?r:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],o.forEach(a=>{var l;let c=(l=e[a])==null?void 0:l.clone();if(!c)return null;e[a]=c;let h=c.offset.clone(),u=c.repeat.clone(),d=n.clone().sub(h),f=t.clone().sub(u);this._properties.push({name:a,initialOffset:h,deltaOffset:d,initialScale:u,deltaScale:f})}))}applyWeight(e){this._properties.forEach(t=>{let n=this.material[t.name];n!==void 0&&(n.offset.add(e0.copy(t.deltaOffset).multiplyScalar(e)),n.repeat.add(e0.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};V0._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};var t0=V0,MS=new Set(["1.0","1.0-beta"]),G0=class W0{get name(){return"VRMExpressionLoaderPlugin"}constructor(e,t){var n;this.parser=e,this.migrateV0Surprised=(n=t?.migrateV0Surprised)!=null?n:!1}afterRoot(e){return ft(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return ft(this,null,function*(){let t=yield this._v1Import(e);if(t)return t;let n=yield this._v0Import(e);return n||null})}_v1Import(e){return ft(this,null,function*(){var t,n;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(n=s.extensions)==null?void 0:n.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!MS.has(a))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.expressions;if(!l)return null;let c=new Set(Object.values(Hd)),h=new Map;l.preset!=null&&Object.entries(l.preset).forEach(([d,f])=>{if(f!=null){if(!c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${d}" detected. Ignoring the expression`);return}h.set(d,f)}}),l.custom!=null&&Object.entries(l.custom).forEach(([d,f])=>{if(c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${d}". Ignoring the expression`);return}h.set(d,f)});let u=new Km;return yield Promise.all(Array.from(h.entries()).map(d=>ft(this,[d],function*([f,m]){var _,g,p,v,T,E,S;let M=new $m(f);if(e.scene.add(M),M.isBinary=(_=m.isBinary)!=null?_:!1,M.overrideBlink=(g=m.overrideBlink)!=null?g:"none",M.overrideLookAt=(p=m.overrideLookAt)!=null?p:"none",M.overrideMouth=(v=m.overrideMouth)!=null?v:"none",(T=m.morphTargetBinds)==null||T.forEach(x=>ft(this,null,function*(){var y;if(x.node===void 0||x.index===void 0)return;let I=yield Zm(e,x.node),C=x.index;if(!I.every(L=>Array.isArray(L.morphTargetInfluences)&&C<L.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${m.name} attempts to index morph #${C} but not found.`);return}M.addBind(new Vc({primitives:I,index:C,weight:(y=x.weight)!=null?y:1}))})),m.materialColorBinds||m.textureTransformBinds){let x=[];e.scene.traverse(y=>{let I=y.material;I&&(Array.isArray(I)?x.push(...I):x.push(I))}),(E=m.materialColorBinds)==null||E.forEach(y=>ft(this,null,function*(){x.filter(C=>{var L;let F=(L=this.parser.associations.get(C))==null?void 0:L.materials;return y.material===F}).forEach(C=>{M.addBind(new Qm({material:C,type:y.type,targetValue:new ee().fromArray(y.targetValue),targetAlpha:y.targetValue[3]}))})})),(S=m.textureTransformBinds)==null||S.forEach(y=>ft(this,null,function*(){x.filter(C=>{var L;let F=(L=this.parser.associations.get(C))==null?void 0:L.materials;return y.material===F}).forEach(C=>{var L,F;M.addBind(new t0({material:C,offset:new ve().fromArray((L=y.offset)!=null?L:[0,0]),scale:new ve().fromArray((F=y.scale)!=null?F:[1,1])}))})}))}u.registerExpression(M)}))),u})}_v0Import(e){return ft(this,null,function*(){var t;let n=this.parser.json,s=(t=n.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.blendShapeMaster;if(!r)return null;let o=new Km,a=r.blendShapeGroups;if(!a)return o;let l=new Set;return yield Promise.all(a.map(c=>ft(this,null,function*(){var h,u;let d=c.presetName,f=d!=null&&W0.v0v1PresetNameMap[d]||null;this.migrateV0Surprised&&d==="unknown"&&((h=c.name)==null?void 0:h.toLowerCase())==="surprised"&&(f="surprised");let m=f??c.name;if(m==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(l.has(m)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${d} has duplicated entries. Ignoring the expression`);return}l.add(m);let _=new $m(m);e.scene.add(_),_.isBinary=(u=c.isBinary)!=null?u:!1,c.binds&&c.binds.forEach(p=>ft(this,null,function*(){var v;if(p.mesh===void 0||p.index===void 0)return;let T=[];if((v=n.nodes)==null||v.forEach((S,M)=>{S.mesh===p.mesh&&T.push(M)}),T.length===0){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to bind a morph target to the mesh #${p.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}let E=p.index;yield Promise.all(T.map(S=>ft(this,null,function*(){var M;let x=yield Zm(e,S);if(!x.every(y=>Array.isArray(y.morphTargetInfluences)&&E<y.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to index ${E}th morph but not found.`);return}_.addBind(new Vc({primitives:x,index:E,weight:.01*((M=p.weight)!=null?M:100)}))})))}));let g=c.materialValues;g&&g.length!==0&&g.forEach(p=>{if(p.materialName===void 0||p.propertyName===void 0||p.targetValue===void 0)return;let v=[];e.scene.traverse(E=>{if(E.material){let S=E.material;Array.isArray(S)?v.push(...S.filter(M=>(M.name===p.materialName||M.name===p.materialName+" (Outline)")&&v.indexOf(M)===-1)):S.name===p.materialName&&v.indexOf(S)===-1&&v.push(S)}});let T=p.propertyName;v.forEach(E=>{if(T==="_MainTex_ST"){let M=new ve(p.targetValue[0],p.targetValue[1]),x=new ve(p.targetValue[2],p.targetValue[3]);x.y=1-x.y-M.y,_.addBind(new t0({material:E,scale:M,offset:x}));return}let S=vS[T];if(S){_.addBind(new Qm({material:E,type:S,targetValue:new ee().fromArray(p.targetValue),targetAlpha:p.targetValue[3]}));return}console.warn(T+" is not supported")})}),o.registerExpression(_)}))),o})}};G0.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};var ES=G0;var qd=class so{constructor(e,t){this._firstPersonOnlyLayer=so.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=so.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=t}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(t=>({meshes:t.meshes.concat(),type:t.type})),this}clone(){return new so(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=so.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:t=so.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=t,this.meshAnnotations.forEach(n=>{n.meshes.forEach(s=>{n.type==="firstPersonOnly"?(s.layers.set(this._firstPersonOnlyLayer),s.traverse(r=>r.layers.set(this._firstPersonOnlyLayer))):n.type==="thirdPersonOnly"?(s.layers.set(this._thirdPersonOnlyLayer),s.traverse(r=>r.layers.set(this._thirdPersonOnlyLayer))):n.type==="auto"&&this._createHeadlessModel(s)})}),this._initializedLayers=!0)}_excludeTriangles(e,t,n,s){let r=0;if(t!=null&&t.length>0)for(let o=0;o<e.length;o+=3){let a=e[o],l=e[o+1],c=e[o+2],h=t[a],u=n[a];if(h[0]>0&&s.includes(u[0])||h[1]>0&&s.includes(u[1])||h[2]>0&&s.includes(u[2])||h[3]>0&&s.includes(u[3]))continue;let d=t[l],f=n[l];if(d[0]>0&&s.includes(f[0])||d[1]>0&&s.includes(f[1])||d[2]>0&&s.includes(f[2])||d[3]>0&&s.includes(f[3]))continue;let m=t[c],_=n[c];m[0]>0&&s.includes(_[0])||m[1]>0&&s.includes(_[1])||m[2]>0&&s.includes(_[2])||m[3]>0&&s.includes(_[3])||(e[r++]=a,e[r++]=l,e[r++]=c)}return r}_createErasedMesh(e,t){let n=new qi(e.geometry.clone(),e.material);n.name=`${e.name}(erase)`,n.frustumCulled=e.frustumCulled,n.morphTargetInfluences=e.morphTargetInfluences,n.layers.set(this._firstPersonOnlyLayer);let s=n.geometry,r=s.getAttribute("skinIndex"),o=r instanceof ts?[]:r.array,a=[];for(let _=0;_<o.length;_+=4)a.push([o[_],o[_+1],o[_+2],o[_+3]]);let l=s.getAttribute("skinWeight"),c=l instanceof ts?[]:l.array,h=[];for(let _=0;_<c.length;_+=4)h.push([c[_],c[_+1],c[_+2],c[_+3]]);let u=s.getIndex();if(!u)throw new Error("The geometry doesn't have an index buffer");let d=Array.from(u.array),f=this._excludeTriangles(d,h,a,t),m=[];for(let _=0;_<f;_++)m[_]=d[_];return s.setIndex(m),e.onBeforeRender&&(n.onBeforeRender=e.onBeforeRender),n.bind(new yn(e.skeleton.bones,e.skeleton.boneInverses),new Me),n}_createHeadlessModelForSkinnedMesh(e,t){let n=[];if(t.skeleton.bones.forEach((r,o)=>{this._isEraseTarget(r)&&n.push(o)}),!n.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let s=this._createErasedMesh(t,n);e.add(s)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer));else{let t=new ot;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(n=>n.type==="SkinnedMesh").forEach(n=>{let s=n;this._createHeadlessModelForSkinnedMesh(t,s)})}else if(e.type==="SkinnedMesh"){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}};qd.DEFAULT_FIRSTPERSON_ONLY_LAYER=9;qd.DEFAULT_THIRDPERSON_ONLY_LAYER=10;var n0=qd,SS=new Set(["1.0","1.0-beta"]),bS=class{get name(){return"VRMFirstPersonLoaderPlugin"}constructor(i){this.parser=i}afterRoot(i){return ft(this,null,function*(){let e=i.userData.vrmHumanoid;if(e!==null){if(e===void 0)throw new Error("VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");i.userData.vrmFirstPerson=yield this._import(i,e)}})}_import(i,e){return ft(this,null,function*(){if(e==null)return null;let t=yield this._v1Import(i,e);if(t)return t;let n=yield this._v0Import(i,e);return n||null})}_v1Import(i,e){return ft(this,null,function*(){var t,n;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(n=s.extensions)==null?void 0:n.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!SS.has(a))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.firstPerson,c=[],h=yield Jm(i);return Array.from(h.entries()).forEach(([u,d])=>{var f,m;let _=(f=l?.meshAnnotations)==null?void 0:f.find(g=>g.node===u);c.push({meshes:d,type:(m=_?.type)!=null?m:"auto"})}),new n0(e,c)})}_v0Import(i,e){return ft(this,null,function*(){var t;let n=this.parser.json,s=(t=n.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.firstPerson;if(!r)return null;let o=[],a=yield Jm(i);return Array.from(a.entries()).forEach(([l,c])=>{let h=n.nodes[l],u=r.meshAnnotations?r.meshAnnotations.find(d=>d.mesh===h.mesh):void 0;o.push({meshes:c,type:this._convertV0FlagToV1Type(u?.firstPersonFlag)})}),new n0(e,o)})}_convertV0FlagToV1Type(i){return i==="FirstPersonOnly"?"firstPersonOnly":i==="ThirdPersonOnly"?"thirdPersonOnly":i==="Both"?"both":"auto"}};var i0=new A,s0=new A,wS=new K,r0=class extends ot{constructor(i){super(),this.vrmHumanoid=i,this._boneAxesMap=new Map,Object.values(i.humanBones).forEach(e=>{let t=new jo(1);t.matrixAutoUpdate=!1,t.material.depthTest=!1,t.material.depthWrite=!1,this.add(t),this._boneAxesMap.set(e,t)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(i=>{i.geometry.dispose(),i.material.dispose()})}updateMatrixWorld(i){Array.from(this._boneAxesMap.entries()).forEach(([e,t])=>{e.node.updateWorldMatrix(!0,!1),e.node.matrixWorld.decompose(i0,wS,s0);let n=i0.set(.1,.1,.1).divide(s0);t.matrix.copy(e.node.matrixWorld).scale(n)}),super.updateMatrixWorld(i)}},bd=["hips","spine","chest","upperChest","neck","head","leftEye","rightEye","jaw","leftUpperLeg","leftLowerLeg","leftFoot","leftToes","rightUpperLeg","rightLowerLeg","rightFoot","rightToes","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbMetacarpal","leftThumbProximal","leftThumbDistal","leftIndexProximal","leftIndexIntermediate","leftIndexDistal","leftMiddleProximal","leftMiddleIntermediate","leftMiddleDistal","leftRingProximal","leftRingIntermediate","leftRingDistal","leftLittleProximal","leftLittleIntermediate","leftLittleDistal","rightThumbMetacarpal","rightThumbProximal","rightThumbDistal","rightIndexProximal","rightIndexIntermediate","rightIndexDistal","rightMiddleProximal","rightMiddleIntermediate","rightMiddleDistal","rightRingProximal","rightRingIntermediate","rightRingDistal","rightLittleProximal","rightLittleIntermediate","rightLittleDistal"];var TS={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck",leftEye:"head",rightEye:"head",jaw:"head",leftUpperLeg:"hips",leftLowerLeg:"leftUpperLeg",leftFoot:"leftLowerLeg",leftToes:"leftFoot",rightUpperLeg:"hips",rightLowerLeg:"rightUpperLeg",rightFoot:"rightLowerLeg",rightToes:"rightFoot",leftShoulder:"upperChest",leftUpperArm:"leftShoulder",leftLowerArm:"leftUpperArm",leftHand:"leftLowerArm",rightShoulder:"upperChest",rightUpperArm:"rightShoulder",rightLowerArm:"rightUpperArm",rightHand:"rightLowerArm",leftThumbMetacarpal:"leftHand",leftThumbProximal:"leftThumbMetacarpal",leftThumbDistal:"leftThumbProximal",leftIndexProximal:"leftHand",leftIndexIntermediate:"leftIndexProximal",leftIndexDistal:"leftIndexIntermediate",leftMiddleProximal:"leftHand",leftMiddleIntermediate:"leftMiddleProximal",leftMiddleDistal:"leftMiddleIntermediate",leftRingProximal:"leftHand",leftRingIntermediate:"leftRingProximal",leftRingDistal:"leftRingIntermediate",leftLittleProximal:"leftHand",leftLittleIntermediate:"leftLittleProximal",leftLittleDistal:"leftLittleIntermediate",rightThumbMetacarpal:"rightHand",rightThumbProximal:"rightThumbMetacarpal",rightThumbDistal:"rightThumbProximal",rightIndexProximal:"rightHand",rightIndexIntermediate:"rightIndexProximal",rightIndexDistal:"rightIndexIntermediate",rightMiddleProximal:"rightHand",rightMiddleIntermediate:"rightMiddleProximal",rightMiddleDistal:"rightMiddleIntermediate",rightRingProximal:"rightHand",rightRingIntermediate:"rightRingProximal",rightRingDistal:"rightRingIntermediate",rightLittleProximal:"rightHand",rightLittleIntermediate:"rightLittleProximal",rightLittleDistal:"rightLittleIntermediate"},Js=new A,Ks=new K,Vd=class{constructor(i){this.humanBones=i,this.restPose=this.getAbsolutePose()}getAbsolutePose(){let i={};return Object.keys(this.humanBones).forEach(e=>{let t=e,n=this.getBoneNode(t);n&&(Js.copy(n.position),Ks.copy(n.quaternion),i[t]={position:Js.toArray(),rotation:Ks.toArray()})}),i}getPose(){let i={};return Object.keys(this.humanBones).forEach(e=>{let t=e,n=this.getBoneNode(t);if(!n)return;Js.set(0,0,0),Ks.identity();let s=this.restPose[t];s?.position&&Js.fromArray(s.position).negate(),s?.rotation&&Ks.fromArray(s.rotation).invert(),Js.add(n.position),Ks.premultiply(n.quaternion),i[t]={position:Js.toArray(),rotation:Ks.toArray()}}),i}setPose(i){Object.entries(i).forEach(([e,t])=>{let n=e,s=this.getBoneNode(n);if(!s)return;let r=this.restPose[n];r&&(t?.position&&(s.position.fromArray(t.position),r.position&&s.position.add(Js.fromArray(r.position))),t?.rotation&&(s.quaternion.fromArray(t.rotation),r.rotation&&s.quaternion.multiply(Ks.fromArray(r.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([i,e])=>{let t=this.getBoneNode(i);t&&(e?.position&&t.position.fromArray(e.position),e?.rotation&&t.quaternion.fromArray(e.rotation))})}getBone(i){var e;return(e=this.humanBones[i])!=null?e:void 0}getBoneNode(i){var e,t;return(t=(e=this.humanBones[i])==null?void 0:e.node)!=null?t:null}},wd=new A,AS=new K,RS=new Me,CS=new A,o0=class X0 extends Vd{static _setupTransforms(e){let t=new ht;t.name="VRMHumanoidRig";let n={},s={},r={},o={};bd.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=new A,d=new K;h.updateWorldMatrix(!0,!1),h.matrixWorld.decompose(u,d,wd),n[l]=u,s[l]=d,r[l]=h.quaternion.clone();let f=new K;(c=h.parent)==null||c.matrixWorld.decompose(wd,f,wd),o[l]=f}});let a={};return bd.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=n[l],d=l,f;for(;f==null&&(d=TS[d],d!=null);)f=n[d];let m=new ht;m.name="Normalized_"+h.name,(d?(c=a[d])==null?void 0:c.node:t).add(m),m.position.copy(u),f&&m.position.sub(f),a[l]={node:m}}}),{rigBones:a,root:t,parentWorldRotations:o,boneRotations:r}}constructor(e){let{rigBones:t,root:n,parentWorldRotations:s,boneRotations:r}=X0._setupTransforms(e);super(t),this.original=e,this.root=n,this._parentWorldRotations=s,this._boneRotations=r}update(){bd.forEach(e=>{let t=this.original.getBoneNode(e);if(t!=null){let n=this.getBoneNode(e),s=this._parentWorldRotations[e],r=AS.copy(s).invert(),o=this._boneRotations[e];if(t.quaternion.copy(n.quaternion).multiply(s).premultiply(r).multiply(o),e==="hips"){let a=n.getWorldPosition(CS);t.parent.updateWorldMatrix(!0,!1);let l=RS.copy(t.parent.matrixWorld).invert(),c=a.applyMatrix4(l);t.position.copy(c)}}})}},a0=class q0{get restPose(){return console.warn("VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead."),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,t){var n;this.autoUpdateHumanBones=(n=t?.autoUpdateHumanBones)!=null?n:!0,this._rawHumanBones=new Vd(e),this._normalizedHumanBones=new o0(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new Vd(e.humanBones),this._normalizedHumanBones=new o0(this._rawHumanBones),this}clone(){return new q0(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn("VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead."),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn("VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead."),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn("VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead."),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn("VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead."),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn("VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead."),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn("VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead."),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},PS={Hips:"hips",Spine:"spine",Head:"head",LeftUpperLeg:"leftUpperLeg",LeftLowerLeg:"leftLowerLeg",LeftFoot:"leftFoot",RightUpperLeg:"rightUpperLeg",RightLowerLeg:"rightLowerLeg",RightFoot:"rightFoot",LeftUpperArm:"leftUpperArm",LeftLowerArm:"leftLowerArm",LeftHand:"leftHand",RightUpperArm:"rightUpperArm",RightLowerArm:"rightLowerArm",RightHand:"rightHand"},IS=new Set(["1.0","1.0-beta"]),l0={leftThumbProximal:"leftThumbMetacarpal",leftThumbIntermediate:"leftThumbProximal",rightThumbProximal:"rightThumbMetacarpal",rightThumbIntermediate:"rightThumbProximal"},LS=class{get name(){return"VRMHumanoidLoaderPlugin"}constructor(i,e){this.parser=i,this.helperRoot=e?.helperRoot,this.autoUpdateHumanBones=e?.autoUpdateHumanBones}afterRoot(i){return ft(this,null,function*(){i.userData.vrmHumanoid=yield this._import(i)})}_import(i){return ft(this,null,function*(){let e=yield this._v1Import(i);if(e)return e;let t=yield this._v0Import(i);return t||null})}_v1Import(i){return ft(this,null,function*(){var e,t;let n=this.parser.json;if(!(((e=n.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let r=(t=n.extensions)==null?void 0:t.VRMC_vrm;if(!r)return null;let o=r.specVersion;if(!IS.has(o))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${o}"`),null;let a=r.humanoid;if(!a)return null;let l=a.humanBones.leftThumbIntermediate!=null||a.humanBones.rightThumbIntermediate!=null,c={};a.humanBones!=null&&(yield Promise.all(Object.entries(a.humanBones).map(u=>ft(this,[u],function*([d,f]){let m=d,_=f.node;if(l){let p=l0[m];p!=null&&(m=p)}let g=yield this.parser.getDependency("node",_);if(g==null){console.warn(`A glTF node bound to the humanoid bone ${m} (index = ${_}) does not exist`);return}c[m]={node:g}}))));let h=new a0(this._ensureRequiredBonesExist(c),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(i.scene.add(h.normalizedHumanBonesRoot),this.helperRoot){let u=new r0(h);this.helperRoot.add(u),u.renderOrder=this.helperRoot.renderOrder}return h})}_v0Import(i){return ft(this,null,function*(){var e;let n=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!n)return null;let s=n.humanoid;if(!s)return null;let r={};s.humanBones!=null&&(yield Promise.all(s.humanBones.map(a=>ft(this,null,function*(){let l=a.bone,c=a.node;if(l==null||c==null)return;if(c<0){console.warn(`A glTF node index for the humanoid bone ${l} is negative (${c}), ignoring this bone.`);return}let h=yield this.parser.getDependency("node",c);if(h==null){console.warn(`A glTF node bound to the humanoid bone ${l} (index = ${c}) does not exist`);return}let u=l0[l],d=u??l;if(r[d]!=null){console.warn(`Multiple bone entries for ${d} detected (index = ${c}), ignoring duplicated entries.`);return}r[d]={node:h}}))));let o=new a0(this._ensureRequiredBonesExist(r),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(i.scene.add(o.normalizedHumanBonesRoot),this.helperRoot){let a=new r0(o);this.helperRoot.add(a),a.renderOrder=this.helperRoot.renderOrder}return o})}_ensureRequiredBonesExist(i){let e=Object.values(PS).filter(t=>i[t]==null);if(e.length>0)throw new Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${e.join(", ")}`);return i}},c0=class extends Be{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new Ue(new Float32Array(195),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(189),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,i=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,i=!0),i&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let i=0;i<64;i++){let e=i/63*this._currentTheta;this._attrPos.setXYZ(i+1,this._currentRadius*Math.sin(e),0,this._currentRadius*Math.cos(e))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<63;i++)this._attrIndex.setXYZ(i*3,0,i+1,i+2);this._attrIndex.needsUpdate=!0}},NS=class extends Be{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new A,this._currentTail=new A,this._attrPos=new Ue(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,i=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),i=!0),i&&this._buildPosition()}_buildPosition(){for(let i=0;i<32;i++){let e=i/16*Math.PI;this._attrPos.setXYZ(i,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+i,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+i,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<32;i++){let e=(i+1)%32;this._attrIndex.setXY(i*2,i,e),this._attrIndex.setXY(64+i*2,32+i,32+e),this._attrIndex.setXY(128+i*2,64+i,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},Nc=new K,h0=new K,ua=new A,u0=new A,d0=Math.sqrt(2)/2,US=new K(0,0,-d0,d0),DS=new A(0,1,0),OS=class extends ot{constructor(i){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=i;{let e=new c0;e.radius=.5;let t=new Rt({color:65280,transparent:!0,opacity:.5,side:_t,depthTest:!1,depthWrite:!1});this._meshPitch=new it(e,t),this.add(this._meshPitch)}{let e=new c0;e.radius=.5;let t=new Rt({color:16711680,transparent:!0,opacity:.5,side:_t,depthTest:!1,depthWrite:!1});this._meshYaw=new it(e,t),this.add(this._meshYaw)}{let e=new NS;e.radius=.1;let t=new on({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new Tn(e,t),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(i){let e=Ce.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=e,this._meshYaw.geometry.update();let t=Ce.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=t,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(ua),this.vrmLookAt.getLookAtWorldQuaternion(Nc),Nc.multiply(this.vrmLookAt.getFaceFrontQuaternion(h0)),this._meshYaw.position.copy(ua),this._meshYaw.quaternion.copy(Nc),this._meshPitch.position.copy(ua),this._meshPitch.quaternion.copy(Nc),this._meshPitch.quaternion.multiply(h0.setFromAxisAngle(DS,e)),this._meshPitch.quaternion.multiply(US);let{target:n,autoUpdate:s}=this.vrmLookAt;n!=null&&s&&(n.getWorldPosition(u0).sub(ua),this._lineTarget.geometry.tail.copy(u0),this._lineTarget.geometry.update(),this._lineTarget.position.copy(ua)),super.updateMatrixWorld(i)}},FS=new A,BS=new A;function zd(i,e){return i.matrixWorld.decompose(FS,e,BS),e}function Fc(i){return[Math.atan2(-i.z,i.x),Math.atan2(i.y,Math.sqrt(i.x*i.x+i.z*i.z))]}function f0(i){let e=Math.round(i/2/Math.PI);return i-2*Math.PI*e}var p0=new A(0,0,1),kS=new A,HS=new A,VS=new A,zS=new K,Td=new K,m0=new K,GS=new K,Ad=new mt,Y0=class j0{constructor(e,t){this.offsetFromHeadBone=new A,this.autoUpdate=!0,this.faceFront=new A(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new K)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new mt)}getEuler(e){return e.set(Ce.DEG2RAD*this._pitch,Ce.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new j0(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){let t=this.humanoid.getRawBoneNode("head");return zd(t,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(p0)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,n]=Fc(this.faceFront);return Ad.set(0,.5*Math.PI+t,n,"YZX"),e.setFromEuler(Ad).premultiply(GS.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(Td),this.getFaceFrontQuaternion(m0),e.copy(p0).applyQuaternion(Td).applyQuaternion(m0).applyEuler(this.getEuler(Ad))}lookAt(e){let t=zS.copy(this._restHeadWorldQuaternion).multiply(this.getLookAtWorldQuaternion(Td).invert()),n=this.getLookAtWorldPosition(HS),s=VS.copy(e).sub(n).applyQuaternion(t).normalize(),[r,o]=Fc(this.faceFront),[a,l]=Fc(s),c=f0(a-r),h=f0(o-l);this._yaw=Ce.RAD2DEG*c,this._pitch=Ce.RAD2DEG*h,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(kS)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};Y0.EULER_ORDER="YXZ";var WS=Y0,XS=new A(0,0,1),Pi=new K,to=new K,qn=new mt(0,0,0,"YXZ"),Bc=class{constructor(i,e,t,n,s){this.humanoid=i,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=n,this.rangeMapVerticalUp=s,this.faceFront=new A(0,0,1),this._restQuatLeftEye=new K,this._restQuatRightEye=new K,this._restLeftEyeParentWorldQuat=new K,this._restRightEyeParentWorldQuat=new K;let r=this.humanoid.getRawBoneNode("leftEye"),o=this.humanoid.getRawBoneNode("rightEye");r&&(this._restQuatLeftEye.copy(r.quaternion),zd(r.parent,this._restLeftEyeParentWorldQuat)),o&&(this._restQuatRightEye.copy(o.quaternion),zd(o.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(i,e){let t=this.humanoid.getRawBoneNode("leftEye"),n=this.humanoid.getRawBoneNode("rightEye"),s=this.humanoid.getNormalizedBoneNode("leftEye"),r=this.humanoid.getNormalizedBoneNode("rightEye");t&&(e<0?qn.x=-Ce.DEG2RAD*this.rangeMapVerticalDown.map(-e):qn.x=Ce.DEG2RAD*this.rangeMapVerticalUp.map(e),i<0?qn.y=-Ce.DEG2RAD*this.rangeMapHorizontalInner.map(-i):qn.y=Ce.DEG2RAD*this.rangeMapHorizontalOuter.map(i),Pi.setFromEuler(qn),this._getWorldFaceFrontQuat(to),s.quaternion.copy(to).multiply(Pi).multiply(to.invert()),Pi.copy(this._restLeftEyeParentWorldQuat),t.quaternion.copy(s.quaternion).multiply(Pi).premultiply(Pi.invert()).multiply(this._restQuatLeftEye)),n&&(e<0?qn.x=-Ce.DEG2RAD*this.rangeMapVerticalDown.map(-e):qn.x=Ce.DEG2RAD*this.rangeMapVerticalUp.map(e),i<0?qn.y=-Ce.DEG2RAD*this.rangeMapHorizontalOuter.map(-i):qn.y=Ce.DEG2RAD*this.rangeMapHorizontalInner.map(i),Pi.setFromEuler(qn),this._getWorldFaceFrontQuat(to),r.quaternion.copy(to).multiply(Pi).multiply(to.invert()),Pi.copy(this._restRightEyeParentWorldQuat),n.quaternion.copy(r.quaternion).multiply(Pi).premultiply(Pi.invert()).multiply(this._restQuatRightEye))}lookAt(i){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=Ce.RAD2DEG*i.y,t=Ce.RAD2DEG*i.x;this.applyYawPitch(e,t)}_getWorldFaceFrontQuat(i){if(this.faceFront.distanceToSquared(XS)<.01)return i.identity();let[e,t]=Fc(this.faceFront);return qn.set(0,.5*Math.PI+e,t,"YZX"),i.setFromEuler(qn)}};Bc.type="bone";var Gd=class{constructor(i,e,t,n,s){this.expressions=i,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=n,this.rangeMapVerticalUp=s}applyYawPitch(i,e){e<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-e))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(e))),i<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-i))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(i)))}lookAt(i){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=Ce.RAD2DEG*i.y,t=Ce.RAD2DEG*i.x;this.applyYawPitch(e,t)}};Gd.type="expression";var g0=class{constructor(i,e){this.inputMaxValue=i,this.outputScale=e}map(i){return this.outputScale*F0(i/this.inputMaxValue)}},qS=new Set(["1.0","1.0-beta"]),Uc=.01,YS=class{get name(){return"VRMLookAtLoaderPlugin"}constructor(i,e){this.parser=i,this.helperRoot=e?.helperRoot}afterRoot(i){return ft(this,null,function*(){let e=i.userData.vrmHumanoid;if(e===null)return;if(e===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");let t=i.userData.vrmExpressionManager;if(t!==null){if(t===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first");i.userData.vrmLookAt=yield this._import(i,e,t)}})}_import(i,e,t){return ft(this,null,function*(){if(e==null||t==null)return null;let n=yield this._v1Import(i,e,t);if(n)return n;let s=yield this._v0Import(i,e,t);return s||null})}_v1Import(i,e,t){return ft(this,null,function*(){var n,s,r;let o=this.parser.json;if(!(((n=o.extensionsUsed)==null?void 0:n.indexOf("VRMC_vrm"))!==-1))return null;let l=(s=o.extensions)==null?void 0:s.VRMC_vrm;if(!l)return null;let c=l.specVersion;if(!qS.has(c))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${c}"`),null;let h=l.lookAt;if(!h)return null;let u=h.type==="expression"?1:10,d=this._v1ImportRangeMap(h.rangeMapHorizontalInner,u),f=this._v1ImportRangeMap(h.rangeMapHorizontalOuter,u),m=this._v1ImportRangeMap(h.rangeMapVerticalDown,u),_=this._v1ImportRangeMap(h.rangeMapVerticalUp,u),g;h.type==="expression"?g=new Gd(t,d,f,m,_):g=new Bc(e,d,f,m,_);let p=this._importLookAt(e,g);return p.offsetFromHeadBone.fromArray((r=h.offsetFromHeadBone)!=null?r:[0,.06,0]),p})}_v1ImportRangeMap(i,e){var t,n;let s=(t=i?.inputMaxValue)!=null?t:90,r=(n=i?.outputScale)!=null?n:e;return s<Uc&&(console.warn("VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!"),s=Uc),new g0(s,r)}_v0Import(i,e,t){return ft(this,null,function*(){var n,s,r,o;let l=(n=this.parser.json.extensions)==null?void 0:n.VRM;if(!l)return null;let c=l.firstPerson;if(!c)return null;let h=c.lookAtTypeName==="BlendShape"?1:10,u=this._v0ImportDegreeMap(c.lookAtHorizontalInner,h),d=this._v0ImportDegreeMap(c.lookAtHorizontalOuter,h),f=this._v0ImportDegreeMap(c.lookAtVerticalDown,h),m=this._v0ImportDegreeMap(c.lookAtVerticalUp,h),_;c.lookAtTypeName==="BlendShape"?_=new Gd(t,u,d,f,m):_=new Bc(e,u,d,f,m);let g=this._importLookAt(e,_);return c.firstPersonBoneOffset?g.offsetFromHeadBone.set((s=c.firstPersonBoneOffset.x)!=null?s:0,(r=c.firstPersonBoneOffset.y)!=null?r:.06,-((o=c.firstPersonBoneOffset.z)!=null?o:0)):g.offsetFromHeadBone.set(0,.06,0),g.faceFront.set(0,0,-1),_ instanceof Bc&&_.faceFront.set(0,0,-1),g})}_v0ImportDegreeMap(i,e){var t,n;let s=i?.curve;JSON.stringify(s)!=="[0,0,0,1,1,1,1,0]"&&console.warn("Curves of LookAtDegreeMap defined in VRM 0.0 are not supported");let r=(t=i?.xRange)!=null?t:90,o=(n=i?.yRange)!=null?n:e;return r<Uc&&(console.warn("VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!"),r=Uc),new g0(r,o)}_importLookAt(i,e){let t=new WS(i,e);if(this.helperRoot){let n=new OS(t);this.helperRoot.add(n),n.renderOrder=this.helperRoot.renderOrder}return t}};function jS(i,e){return typeof i!="string"||i===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(i)&&(e=e.replace(/(^https?:\/\/[^/]+).*/i,"$1")),/^(https?:)?\/\//i.test(i)||/^data:.*,.*$/i.test(i)||/^blob:.*$/i.test(i)?i:e+i)}var $S=new Set(["1.0","1.0-beta"]),ZS=class{get name(){return"VRMMetaLoaderPlugin"}constructor(i,e){var t,n,s;this.parser=i,this.needThumbnailImage=(t=e?.needThumbnailImage)!=null?t:!1,this.acceptLicenseUrls=(n=e?.acceptLicenseUrls)!=null?n:["https://vrm.dev/licenses/1.0/"],this.acceptV0Meta=(s=e?.acceptV0Meta)!=null?s:!0}afterRoot(i){return ft(this,null,function*(){i.userData.vrmMeta=yield this._import(i)})}_import(i){return ft(this,null,function*(){let e=yield this._v1Import(i);if(e!=null)return e;let t=yield this._v0Import(i);return t??null})}_v1Import(i){return ft(this,null,function*(){var e,t,n;let s=this.parser.json;if(!(((e=s.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let o=(t=s.extensions)==null?void 0:t.VRMC_vrm;if(o==null)return null;let a=o.specVersion;if(!$S.has(a))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.meta;if(!l)return null;let c=l.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(c))throw new Error(`VRMMetaLoaderPlugin: The license url "${c}" is not accepted`);let u;return this.needThumbnailImage&&l.thumbnailImage!=null&&(u=(n=yield this._extractGLTFImage(l.thumbnailImage))!=null?n:void 0),{metaVersion:"1",name:l.name,version:l.version,authors:l.authors,copyrightInformation:l.copyrightInformation,contactInformation:l.contactInformation,references:l.references,thirdPartyLicenses:l.thirdPartyLicenses,thumbnailImage:u,licenseUrl:l.licenseUrl,avatarPermission:l.avatarPermission,allowExcessivelyViolentUsage:l.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:l.allowExcessivelySexualUsage,commercialUsage:l.commercialUsage,allowPoliticalOrReligiousUsage:l.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:l.allowAntisocialOrHateUsage,creditNotation:l.creditNotation,allowRedistribution:l.allowRedistribution,modification:l.modification,otherLicenseUrl:l.otherLicenseUrl}})}_v0Import(i){return ft(this,null,function*(){var e;let n=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!n)return null;let s=n.meta;if(!s)return null;if(!this.acceptV0Meta)throw new Error("VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false");let r;return this.needThumbnailImage&&s.texture!=null&&s.texture!==-1&&(r=yield this.parser.getDependency("texture",s.texture)),{metaVersion:"0",allowedUserName:s.allowedUserName,author:s.author,commercialUssageName:s.commercialUssageName,contactInformation:s.contactInformation,licenseName:s.licenseName,otherLicenseUrl:s.otherLicenseUrl,otherPermissionUrl:s.otherPermissionUrl,reference:s.reference,sexualUssageName:s.sexualUssageName,texture:r??void 0,title:s.title,version:s.version,violentUssageName:s.violentUssageName}})}_extractGLTFImage(i){return ft(this,null,function*(){var e;let n=(e=this.parser.json.images)==null?void 0:e[i];if(n==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${i}] of glTF as a thumbnail but the image doesn't exist`),null;let s=n.uri;if(n.bufferView!=null){let o=yield this.parser.getDependency("bufferView",n.bufferView),a=new Blob([o],{type:n.mimeType});s=URL.createObjectURL(a)}return s==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${i}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new Gr().loadAsync(jS(s,this.parser.options.path)).catch(o=>(console.error(o),console.warn("VRMMetaLoaderPlugin: Failed to load a thumbnail image"),null))})}},JS=class{constructor(i){this.scene=i.scene,this.meta=i.meta,this.humanoid=i.humanoid,this.expressionManager=i.expressionManager,this.firstPerson=i.firstPerson,this.lookAt=i.lookAt}update(i){this.humanoid.update(),this.lookAt&&this.lookAt.update(i),this.expressionManager&&this.expressionManager.update()}};var KS=class extends JS{constructor(i){super(i),this.materials=i.materials,this.springBoneManager=i.springBoneManager,this.nodeConstraintManager=i.nodeConstraintManager}update(i){super.update(i),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(i),this.materials&&this.materials.forEach(e=>{e.update&&e.update(i)})}},QS=Object.defineProperty,_0=Object.getOwnPropertySymbols,e1=Object.prototype.hasOwnProperty,t1=Object.prototype.propertyIsEnumerable,x0=(i,e,t)=>e in i?QS(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t,v0=(i,e)=>{for(var t in e||(e={}))e1.call(e,t)&&x0(i,t,e[t]);if(_0)for(var t of _0(e))t1.call(e,t)&&x0(i,t,e[t]);return i},tr=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),n1={"":3e3,srgb:3001};function i1(i,e){parseInt("188",10)>=152?i.colorSpace=e:i.encoding=n1[e]}var s1=class{get pending(){return Promise.all(this._pendings)}constructor(i,e){this._parser=i,this._materialParams=e,this._pendings=[]}assignPrimitive(i,e){e!=null&&(this._materialParams[i]=e)}assignColor(i,e,t){if(e!=null){let n=new ee().fromArray(e);t&&n.convertSRGBToLinear(),this._materialParams[i]=n}}assignTexture(i,e,t){return tr(this,null,function*(){let n=tr(this,null,function*(){if(e!=null){let s=yield this._parser.assignTexture(this._materialParams,i,e);if(s==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}t&&i1(s,"srgb")}});return this._pendings.push(n),n})}assignTextureByIndex(i,e,t){return tr(this,null,function*(){return this.assignTexture(i,e!=null?{index:e}:void 0,t)})}},r1=`// #define PHONG

varying vec3 vViewPosition;

#ifndef FLAT_SHADED
  varying vec3 vNormal;
#endif

#include <common>

// #include <uv_pars_vertex>
#ifdef MTOON_USE_UV
  varying vec2 vUv;

  // COMPAT: pre-r151 uses a common uvTransform
  #if THREE_VRM_THREE_REVISION < 151
    uniform mat3 uvTransform;
  #endif
#endif

// #include <uv2_pars_vertex>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    attribute vec2 uv2;
    varying vec2 vUv2;
    uniform mat3 uv2Transform;
  #endif
#endif

// #include <displacementmap_pars_vertex>
// #include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
  uniform sampler2D outlineWidthMultiplyTexture;
  uniform mat3 outlineWidthMultiplyTextureUvTransform;
#endif

uniform float outlineWidthFactor;

void main() {

  // #include <uv_vertex>
  #ifdef MTOON_USE_UV
    // COMPAT: pre-r151 uses a common uvTransform
    #if THREE_VRM_THREE_REVISION >= 151
      vUv = uv;
    #else
      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
    #endif
  #endif

  // #include <uv2_vertex>
  // COMAPT: pre-r151 uses uv2 for lightMap and aoMap
  #if THREE_VRM_THREE_REVISION < 151
    #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
      vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
    #endif
  #endif

  #include <color_vertex>

  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>

  // we need this to compute the outline properly
  objectNormal = normalize( objectNormal );

  #include <defaultnormal_vertex>

  #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
    vNormal = normalize( transformedNormal );
  #endif

  #include <begin_vertex>

  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // #include <displacementmap_vertex>
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>

  vViewPosition = - mvPosition.xyz;

  #ifdef OUTLINE
    float worldNormalLength = length( transformedNormal );
    vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;

    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
      outlineOffset *= outlineTex;
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      outlineOffset *= vViewPosition.z / projectionMatrix[ 1 ].y;
    #endif

    gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif

  #include <worldpos_vertex>
  // #include <envmap_vertex>
  #include <shadowmap_vertex>
  #include <fog_vertex>

}`,o1=`// #define PHONG

uniform vec3 litFactor;

uniform float opacity;

uniform vec3 shadeColorFactor;
#ifdef USE_SHADEMULTIPLYTEXTURE
  uniform sampler2D shadeMultiplyTexture;
  uniform mat3 shadeMultiplyTextureUvTransform;
#endif

uniform float shadingShiftFactor;
uniform float shadingToonyFactor;

#ifdef USE_SHADINGSHIFTTEXTURE
  uniform sampler2D shadingShiftTexture;
  uniform mat3 shadingShiftTextureUvTransform;
  uniform float shadingShiftTextureScale;
#endif

uniform float giEqualizationFactor;

uniform vec3 parametricRimColorFactor;
#ifdef USE_RIMMULTIPLYTEXTURE
  uniform sampler2D rimMultiplyTexture;
  uniform mat3 rimMultiplyTextureUvTransform;
#endif
uniform float rimLightingMixFactor;
uniform float parametricRimFresnelPowerFactor;
uniform float parametricRimLiftFactor;

#ifdef USE_MATCAPTEXTURE
  uniform vec3 matcapFactor;
  uniform sampler2D matcapTexture;
  uniform mat3 matcapTextureUvTransform;
#endif

uniform vec3 emissive;
uniform float emissiveIntensity;

uniform vec3 outlineColorFactor;
uniform float outlineLightingMixFactor;

#ifdef USE_UVANIMATIONMASKTEXTURE
  uniform sampler2D uvAnimationMaskTexture;
  uniform mat3 uvAnimationMaskTextureUvTransform;
#endif

uniform float uvAnimationScrollXOffset;
uniform float uvAnimationScrollYOffset;
uniform float uvAnimationRotationPhase;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>

// #include <uv_pars_fragment>
#if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
  varying vec2 vUv;
#endif

// #include <uv2_pars_fragment>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    varying vec2 vUv2;
  #endif
#endif

#include <map_pars_fragment>

#ifdef USE_MAP
  uniform mat3 mapUvTransform;
#endif

// #include <alphamap_pars_fragment>

#include <alphatest_pars_fragment>

#include <aomap_pars_fragment>
// #include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>

#ifdef USE_EMISSIVEMAP
  uniform mat3 emissiveMapUvTransform;
#endif

// #include <envmap_common_pars_fragment>
// #include <envmap_pars_fragment>
// #include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>

// #include <bsdfs>
// COMPAT: pre-r151 doesn't have BRDF_Lambert in <common>
#if THREE_VRM_THREE_REVISION < 151
  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
    return RECIPROCAL_PI * diffuseColor;
  }
#endif

#include <lights_pars_begin>

#include <normal_pars_fragment>

// #include <lights_phong_pars_fragment>
varying vec3 vViewPosition;

struct MToonMaterial {
  vec3 diffuseColor;
  vec3 shadeColor;
  float shadingShift;
};

float linearstep( float a, float b, float t ) {
  return clamp( ( t - a ) / ( b - a ), 0.0, 1.0 );
}

/**
 * Convert NdotL into toon shading factor using shadingShift and shadingToony
 */
float getShading(
  const in float dotNL,
  const in float shadow,
  const in float shadingShift
) {
  float shading = dotNL;
  shading = shading + shadingShift;
  shading = linearstep( -1.0 + shadingToonyFactor, 1.0 - shadingToonyFactor, shading );
  shading *= shadow;
  return shading;
}

/**
 * Mix diffuseColor and shadeColor using shading factor and light color
 */
vec3 getDiffuse(
  const in MToonMaterial material,
  const in float shading,
  in vec3 lightColor
) {
  #ifdef DEBUG_LITSHADERATE
    return vec3( BRDF_Lambert( shading * lightColor ) );
  #endif

  vec3 col = lightColor * BRDF_Lambert( mix( material.shadeColor, material.diffuseColor, shading ) );

  // The "comment out if you want to PBR absolutely" line
  #ifdef V0_COMPAT_SHADE
    col = min( col, material.diffuseColor );
  #endif

  return col;
}

// COMPAT: pre-r156 uses a struct GeometricContext
#if THREE_VRM_THREE_REVISION >= 157
  void RE_Direct_MToon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometryNormal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#else
  void RE_Direct_MToon( const in IncidentLight directLight, const in GeometricContext geometry, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometry.normal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in GeometricContext geometry, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#endif

#define RE_Direct RE_Direct_MToon
#define RE_IndirectDiffuse RE_IndirectDiffuse_MToon
#define Material_LightProbeLOD( material ) (0)

#include <shadowmap_pars_fragment>
// #include <bumpmap_pars_fragment>

// #include <normalmap_pars_fragment>
#ifdef USE_NORMALMAP

  uniform sampler2D normalMap;
  uniform mat3 normalMapUvTransform;
  uniform vec2 normalScale;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
#if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

  uniform mat3 normalMatrix;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( TANGENTSPACE_NORMALMAP ) )

  // Per-Pixel Tangent Space Normal Mapping
  // http://hacksoflife.blogspot.ch/2009/11/per-pixel-tangent-space-normal-mapping.html

  // three-vrm specific change: it requires \`uv\` as an input in order to support uv scrolls

  // Temporary compat against shader change @ Three.js r126, r151
  #if THREE_VRM_THREE_REVISION >= 151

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

  #else

    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {

      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = normalize( surf_norm );

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0
      // TODO: Is this still required? Or shall I make a PR about it?
      if ( length( T ) == 0.0 || length( B ) == 0.0 ) {
        return surf_norm;
      }

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );

      return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );

    }

  #endif

#endif

// #include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

// == post correction ==========================================================
void postCorrection() {
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}

// == main procedure ===========================================================
void main() {
  #include <clipping_planes_fragment>

  vec2 uv = vec2(0.5, 0.5);

  #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
    uv = vUv;

    float uvAnimMask = 1.0;
    #ifdef USE_UVANIMATIONMASKTEXTURE
      vec2 uvAnimationMaskTextureUv = ( uvAnimationMaskTextureUvTransform * vec3( uv, 1 ) ).xy;
      uvAnimMask = texture2D( uvAnimationMaskTexture, uvAnimationMaskTextureUv ).b;
    #endif

    float uvRotCos = cos( uvAnimationRotationPhase * uvAnimMask );
    float uvRotSin = sin( uvAnimationRotationPhase * uvAnimMask );
    uv = mat2( uvRotCos, -uvRotSin, uvRotSin, uvRotCos ) * ( uv - 0.5 ) + 0.5;
    uv = uv + vec2( uvAnimationScrollXOffset, uvAnimationScrollYOffset ) * uvAnimMask;
  #endif

  #ifdef DEBUG_UV
    gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
    #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
      gl_FragColor = vec4( uv, 0.0, 1.0 );
    #endif
    return;
  #endif

  vec4 diffuseColor = vec4( litFactor, opacity );
  ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  vec3 totalEmissiveRadiance = emissive * emissiveIntensity;

  #include <logdepthbuf_fragment>

  // #include <map_fragment>
  #ifdef USE_MAP
    vec2 mapUv = ( mapUvTransform * vec3( uv, 1 ) ).xy;
    vec4 sampledDiffuseColor = texture2D( map, mapUv );
    #ifdef DECODE_VIDEO_TEXTURE
      sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
    #endif
    diffuseColor *= sampledDiffuseColor;
  #endif

  // #include <color_fragment>
  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    diffuseColor.rgb *= vColor;
  #endif

  // #include <alphamap_fragment>

  #include <alphatest_fragment>

  // #include <specularmap_fragment>

  // #include <normal_fragment_begin>
  float faceDirection = gl_FrontFacing ? 1.0 : -1.0;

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

  #ifdef USE_NORMALMAP

    vec2 normalMapUv = ( normalMapUvTransform * vec3( uv, 1 ) ).xy;

  #endif

  #ifdef USE_NORMALMAP_TANGENTSPACE

    #ifdef USE_TANGENT

      mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn = getTangentFrame( - vViewPosition, normal, normalMapUv );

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

  // non perturbed normal for clearcoat among others

  vec3 nonPerturbedNormal = normal;

  #ifdef OUTLINE
    normal *= -1.0;
  #endif

  // #include <normal_fragment_maps>

  // COMPAT: pre-r151
  // USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
  #if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

    normal = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

    #ifdef FLIP_SIDED

      normal = - normal;

    #endif

    #ifdef DOUBLE_SIDED

      normal = normal * faceDirection;

    #endif

    normal = normalize( normalMatrix * normal );

  // COMPAT: pre-r151
  // USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
  #elif defined( USE_NORMALMAP_TANGENTSPACE ) || defined( TANGENTSPACE_NORMALMAP )

    vec3 mapN = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0;
    mapN.xy *= normalScale;

    // COMPAT: pre-r151
    #if THREE_VRM_THREE_REVISION >= 151 || defined( USE_TANGENT )

      normal = normalize( tbn * mapN );

    #else

      normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN, faceDirection );

    #endif

  #endif

  // #include <emissivemap_fragment>
  #ifdef USE_EMISSIVEMAP
    vec2 emissiveMapUv = ( emissiveMapUvTransform * vec3( uv, 1 ) ).xy;
    totalEmissiveRadiance *= texture2D( emissiveMap, emissiveMapUv ).rgb;
  #endif

  #ifdef DEBUG_NORMAL
    gl_FragColor = vec4( 0.5 + 0.5 * normal, 1.0 );
    return;
  #endif

  // -- MToon: lighting --------------------------------------------------------
  // accumulation
  // #include <lights_phong_fragment>
  MToonMaterial material;

  material.diffuseColor = diffuseColor.rgb;

  material.shadeColor = shadeColorFactor;
  #ifdef USE_SHADEMULTIPLYTEXTURE
    vec2 shadeMultiplyTextureUv = ( shadeMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadeColor *= texture2D( shadeMultiplyTexture, shadeMultiplyTextureUv ).rgb;
  #endif

  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    material.shadeColor.rgb *= vColor;
  #endif

  material.shadingShift = shadingShiftFactor;
  #ifdef USE_SHADINGSHIFTTEXTURE
    vec2 shadingShiftTextureUv = ( shadingShiftTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadingShift += texture2D( shadingShiftTexture, shadingShiftTextureUv ).r * shadingShiftTextureScale;
  #endif

  // #include <lights_fragment_begin>

  // MToon Specific changes:
  // Since we want to take shadows into account of shading instead of irradiance,
  // we had to modify the codes that multiplies the results of shadowmap into color of direct lights.

  // COMPAT: pre-r156 uses a struct GeometricContext
  #if THREE_VRM_THREE_REVISION >= 157
    vec3 geometryPosition = - vViewPosition;
    vec3 geometryNormal = normal;
    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    vec3 geometryClearcoatNormal;

    #ifdef USE_CLEARCOAT

      geometryClearcoatNormal = clearcoatNormal;

    #endif
  #else
    GeometricContext geometry;

    geometry.position = - vViewPosition;
    geometry.normal = normal;
    geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    #ifdef USE_CLEARCOAT

      geometry.clearcoatNormal = clearcoatNormal;

    #endif
  #endif

  IncidentLight directLight;

  // since these variables will be used in unrolled loop, we have to define in prior
  float shadow;

  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

    PointLight pointLight;
    #if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
    PointLightShadow pointLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

      pointLight = pointLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getPointLightInfo( pointLight, geometryPosition, directLight );
      #else
        getPointLightInfo( pointLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
      pointLightShadow = pointLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

    SpotLight spotLight;
    // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS, r144+ uses NUM_SPOT_LIGHT_COORDS
    #if THREE_VRM_THREE_REVISION >= 144
      #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_COORDS > 0
      SpotLightShadow spotLightShadow;
      #endif
    #elif defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
    SpotLightShadow spotLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

      spotLight = spotLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getSpotLightInfo( spotLight, geometryPosition, directLight );
      #else
        getSpotLightInfo( spotLight, geometry, directLight );
      #endif

      shadow = 1.0;
      // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS and vSpotShadowCoord, r144+ uses NUM_SPOT_LIGHT_COORDS and vSpotLightCoord
      // COMPAT: pre-r166 does not have shadowIntensity, r166+ has shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif THREE_VRM_THREE_REVISION >= 144
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
      spotLightShadow = spotLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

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

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getDirectionalLightInfo( directionalLight, directLight );
      #else
        getDirectionalLightInfo( directionalLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      directionalLightShadow = directionalLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  // #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

  //   RectAreaLight rectAreaLight;

  //   #pragma unroll_loop_start
  //   for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

  //     rectAreaLight = rectAreaLights[ i ];
  //     RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

  //   }
  //   #pragma unroll_loop_end

  // #endif

  #if defined( RE_IndirectDiffuse )

    vec3 iblIrradiance = vec3( 0.0 );

    vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

    // COMPAT: pre-r156 uses a struct GeometricContext
    // COMPAT: pre-r156 doesn't have a define USE_LIGHT_PROBES
    #if THREE_VRM_THREE_REVISION >= 157
      #if defined( USE_LIGHT_PROBES )
        irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
      #endif
    #else
      irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
    #endif

    #if ( NUM_HEMI_LIGHTS > 0 )

      #pragma unroll_loop_start
      for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

        // COMPAT: pre-r156 uses a struct GeometricContext
        #if THREE_VRM_THREE_REVISION >= 157
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
        #else
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
        #endif

      }
      #pragma unroll_loop_end

    #endif

  #endif

  // #if defined( RE_IndirectSpecular )

  //   vec3 radiance = vec3( 0.0 );
  //   vec3 clearcoatRadiance = vec3( 0.0 );

  // #endif

  #include <lights_fragment_maps>
  #include <lights_fragment_end>

  // modulation
  #include <aomap_fragment>

  vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;

  #ifdef DEBUG_LITSHADERATE
    gl_FragColor = vec4( col, diffuseColor.a );
    postCorrection();
    return;
  #endif

  // -- MToon: rim lighting -----------------------------------------
  vec3 viewDir = normalize( vViewPosition );

  #ifndef PHYSICALLY_CORRECT_LIGHTS
    reflectedLight.directSpecular /= PI;
  #endif
  vec3 rimMix = mix( vec3( 1.0 ), reflectedLight.directSpecular, rimLightingMixFactor );

  vec3 rim = parametricRimColorFactor * pow( saturate( 1.0 - dot( viewDir, normal ) + parametricRimLiftFactor ), parametricRimFresnelPowerFactor );

  #ifdef USE_MATCAPTEXTURE
    {
      vec3 x = normalize( vec3( viewDir.z, 0.0, -viewDir.x ) );
      vec3 y = cross( viewDir, x ); // guaranteed to be normalized
      vec2 sphereUv = 0.5 + 0.5 * vec2( dot( x, normal ), -dot( y, normal ) );
      sphereUv = ( matcapTextureUvTransform * vec3( sphereUv, 1 ) ).xy;
      vec3 matcap = texture2D( matcapTexture, sphereUv ).rgb;
      rim += matcapFactor * matcap;
    }
  #endif

  #ifdef USE_RIMMULTIPLYTEXTURE
    vec2 rimMultiplyTextureUv = ( rimMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    rim *= texture2D( rimMultiplyTexture, rimMultiplyTextureUv ).rgb;
  #endif

  col += rimMix * rim;

  // -- MToon: Emission --------------------------------------------------------
  col += totalEmissiveRadiance;

  // #include <envmap_fragment>

  // -- Almost done! -----------------------------------------------------------
  #if defined( OUTLINE )
    col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );
  #endif

  #ifdef OPAQUE
    diffuseColor.a = 1.0;
  #endif

  gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
}
`,a1={None:"none",Normal:"normal",LitShadeRate:"litShadeRate",UV:"uv"},y0={None:"none",WorldCoordinates:"worldCoordinates",ScreenCoordinates:"screenCoordinates"},l1={3e3:"",3001:"srgb"};function Rd(i){return parseInt("188",10)>=152?i.colorSpace:l1[i.encoding]}var c1=class extends Ut{constructor(i={}){var e;super({vertexShader:r1,fragmentShader:o1}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=js,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=a1.None,this._outlineWidthMode=y0.None,this._isOutline=!1,i.transparentWithZWrite&&(i.depthWrite=!0),delete i.transparentWithZWrite,i.fog=!0,i.lights=!0,i.clipping=!0,this.uniforms=yc.merge([pe.common,pe.normalmap,pe.emissivemap,pe.fog,pe.lights,{litFactor:{value:new ee(1,1,1)},mapUvTransform:{value:new Ie},colorAlpha:{value:1},normalMapUvTransform:{value:new Ie},shadeColorFactor:{value:new ee(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new Ie},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new Ie},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new ee(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new Ie},parametricRimColorFactor:{value:new ee(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new Ie},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new ee(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new Ie},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new Ie},outlineWidthFactor:{value:0},outlineColorFactor:{value:new ee(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new Ie},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(e=i.uniforms)!=null?e:{}]),this.setValues(i),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([t,n])=>`${t}:${n}`),this.matcapTexture?`matcapTextureColorSpace:${Rd(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${Rd(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${Rd(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=t=>{let n=parseInt("188",10),s=Object.entries(v0(v0({},this._generateDefines()),this.defines)).filter(([r,o])=>!!o).map(([r,o])=>`#define ${r} ${o}`).join(`
`)+`
`;t.vertexShader=s+t.vertexShader,t.fragmentShader=s+t.fragmentShader,n<154&&(t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(i){this.uniforms.litFactor.value=i}get map(){return this.uniforms.map.value}set map(i){this.uniforms.map.value=i}get normalMap(){return this.uniforms.normalMap.value}set normalMap(i){this.uniforms.normalMap.value=i}get normalScale(){return this.uniforms.normalScale.value}set normalScale(i){this.uniforms.normalScale.value=i}get emissive(){return this.uniforms.emissive.value}set emissive(i){this.uniforms.emissive.value=i}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(i){this.uniforms.emissiveIntensity.value=i}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(i){this.uniforms.emissiveMap.value=i}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(i){this.uniforms.shadeColorFactor.value=i}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(i){this.uniforms.shadeMultiplyTexture.value=i}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(i){this.uniforms.shadingShiftFactor.value=i}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(i){this.uniforms.shadingShiftTexture.value=i}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(i){this.uniforms.shadingShiftTextureScale.value=i}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(i){this.uniforms.shadingToonyFactor.value=i}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(i){this.uniforms.giEqualizationFactor.value=i}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(i){this.uniforms.matcapFactor.value=i}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(i){this.uniforms.matcapTexture.value=i}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(i){this.uniforms.parametricRimColorFactor.value=i}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(i){this.uniforms.rimMultiplyTexture.value=i}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(i){this.uniforms.rimLightingMixFactor.value=i}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(i){this.uniforms.parametricRimFresnelPowerFactor.value=i}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(i){this.uniforms.parametricRimLiftFactor.value=i}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(i){this.uniforms.outlineWidthMultiplyTexture.value=i}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(i){this.uniforms.outlineWidthFactor.value=i}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(i){this.uniforms.outlineColorFactor.value=i}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(i){this.uniforms.outlineLightingMixFactor.value=i}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(i){this.uniforms.uvAnimationMaskTexture.value=i}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(i){this.uniforms.uvAnimationScrollXOffset.value=i}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(i){this.uniforms.uvAnimationScrollYOffset.value=i}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(i){this.uniforms.uvAnimationRotationPhase.value=i}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(i){this._ignoreVertexColor=i,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(i){this._v0CompatShade=i,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(i){this._debugMode=i,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(i){this._outlineWidthMode=i,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(i){this._isOutline=i,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(i){this._uploadUniformsWorkaround(),this._updateUVAnimation(i)}copy(i){return super.copy(i),this.map=i.map,this.normalMap=i.normalMap,this.emissiveMap=i.emissiveMap,this.shadeMultiplyTexture=i.shadeMultiplyTexture,this.shadingShiftTexture=i.shadingShiftTexture,this.matcapTexture=i.matcapTexture,this.rimMultiplyTexture=i.rimMultiplyTexture,this.outlineWidthMultiplyTexture=i.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=i.uvAnimationMaskTexture,this.normalMapType=i.normalMapType,this.uvAnimationScrollXSpeedFactor=i.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=i.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=i.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=i.ignoreVertexColor,this.v0CompatShade=i.v0CompatShade,this.debugMode=i.debugMode,this.outlineWidthMode=i.outlineWidthMode,this.isOutline=i.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(i){this.uniforms.uvAnimationScrollXOffset.value+=i*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=i*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=i*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let i=parseInt("188",10),e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:i,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===y0.ScreenCoordinates}}_updateTextureMatrix(i,e){i.value&&(i.value.matrixAutoUpdate&&i.value.updateMatrix(),e.value.copy(i.value.matrix))}},h1=new Set(["1.0","1.0-beta"]),$0=class kc{get name(){return kc.EXTENSION_NAME}constructor(e,t={}){var n,s,r,o;this.parser=e,this.materialType=(n=t.materialType)!=null?n:c1,this.renderOrderOffset=(s=t.renderOrderOffset)!=null?s:0,this.v0CompatShade=(r=t.v0CompatShade)!=null?r:!1,this.debugMode=(o=t.debugMode)!=null?o:"none",this._mToonMaterialSet=new Set}beforeRoot(){return tr(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return tr(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,t){let n=this._getMToonExtension(e);return n?this._extendMaterialParams(n,t):null}loadMesh(e){return tr(this,null,function*(){var t;let n=this.parser,r=(t=n.json.meshes)==null?void 0:t[e];if(r==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let o=r.primitives,a=yield n.loadMesh(e);if(o.length===1){let l=a,c=o[0].material;c!=null&&this._setupPrimitive(l,c)}else{let l=a;for(let c=0;c<o.length;c++){let h=l.children[c],u=o[c].material;u!=null&&this._setupPrimitive(h,u)}}return a})}_removeUnlitExtensionIfMToonExists(){let n=this.parser.json.materials;n?.map((s,r)=>{var o;this._getMToonExtension(r)&&((o=s.extensions)!=null&&o.KHR_materials_unlit)&&delete s.extensions.KHR_materials_unlit})}_getMToonExtension(e){var t,n;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(n=o.extensions)==null?void 0:n[kc.EXTENSION_NAME];if(a==null)return;let l=a.specVersion;if(!h1.has(l)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${kc.EXTENSION_NAME} specVersion "${l}"`);return}return a}_extendMaterialParams(e,t){return tr(this,null,function*(){var n;delete t.metalness,delete t.roughness;let s=new s1(this.parser,t);s.assignPrimitive("transparentWithZWrite",e.transparentWithZWrite),s.assignColor("shadeColorFactor",e.shadeColorFactor),s.assignTexture("shadeMultiplyTexture",e.shadeMultiplyTexture,!0),s.assignPrimitive("shadingShiftFactor",e.shadingShiftFactor),s.assignTexture("shadingShiftTexture",e.shadingShiftTexture,!0),s.assignPrimitive("shadingShiftTextureScale",(n=e.shadingShiftTexture)==null?void 0:n.scale),s.assignPrimitive("shadingToonyFactor",e.shadingToonyFactor),s.assignPrimitive("giEqualizationFactor",e.giEqualizationFactor),s.assignColor("matcapFactor",e.matcapFactor),s.assignTexture("matcapTexture",e.matcapTexture,!0),s.assignColor("parametricRimColorFactor",e.parametricRimColorFactor),s.assignTexture("rimMultiplyTexture",e.rimMultiplyTexture,!0),s.assignPrimitive("rimLightingMixFactor",e.rimLightingMixFactor),s.assignPrimitive("parametricRimFresnelPowerFactor",e.parametricRimFresnelPowerFactor),s.assignPrimitive("parametricRimLiftFactor",e.parametricRimLiftFactor),s.assignPrimitive("outlineWidthMode",e.outlineWidthMode),s.assignPrimitive("outlineWidthFactor",e.outlineWidthFactor),s.assignTexture("outlineWidthMultiplyTexture",e.outlineWidthMultiplyTexture,!1),s.assignColor("outlineColorFactor",e.outlineColorFactor),s.assignPrimitive("outlineLightingMixFactor",e.outlineLightingMixFactor),s.assignTexture("uvAnimationMaskTexture",e.uvAnimationMaskTexture,!1),s.assignPrimitive("uvAnimationScrollXSpeedFactor",e.uvAnimationScrollXSpeedFactor),s.assignPrimitive("uvAnimationScrollYSpeedFactor",e.uvAnimationScrollYSpeedFactor),s.assignPrimitive("uvAnimationRotationSpeedFactor",e.uvAnimationRotationSpeedFactor),s.assignPrimitive("v0CompatShade",this.v0CompatShade),s.assignPrimitive("debugMode",this.debugMode),yield s.pending})}_setupPrimitive(e,t){let n=this._getMToonExtension(t);if(n){let s=this._parseRenderOrder(n);e.renderOrder=s+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode=="string"&&e.outlineWidthMode!=="none"&&typeof e.outlineWidthFactor=="number"&&e.outlineWidthFactor>0}_generateOutline(e){let t=e.material;if(!(t instanceof nn)||!this._shouldGenerateOutline(t))return;e.material=[t];let n=t.clone();n.name+=" (Outline)",n.isOutline=!0,n.side=Kt,e.material.push(n);let s=e.geometry,r=s.index?s.index.count:s.attributes.position.count/3;s.addGroup(0,r,0),s.addGroup(0,r,1)}_addToMaterialSet(e){let t=e.material,n=new Set;Array.isArray(t)?t.forEach(s=>n.add(s)):n.add(t);for(let s of n)this._mToonMaterialSet.add(s)}_parseRenderOrder(e){var t;return(e.transparentWithZWrite?0:19)+((t=e.renderQueueOffsetNumber)!=null?t:0)}};$0.EXTENSION_NAME="VRMC_materials_mtoon";var u1=$0,d1=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),Z0=class Wd{get name(){return Wd.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return d1(this,null,function*(){let n=this._getHDREmissiveMultiplierExtension(e);if(n==null)return;console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");let s=n.emissiveMultiplier;t.emissiveIntensity=s})}_getHDREmissiveMultiplierExtension(e){var t,n;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(n=o.extensions)==null?void 0:n[Wd.EXTENSION_NAME];if(a!=null)return a}};Z0.EXTENSION_NAME="VRMC_materials_hdr_emissiveMultiplier";var f1=Z0,p1=Object.defineProperty,m1=Object.defineProperties,g1=Object.getOwnPropertyDescriptors,M0=Object.getOwnPropertySymbols,_1=Object.prototype.hasOwnProperty,x1=Object.prototype.propertyIsEnumerable,E0=(i,e,t)=>e in i?p1(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t,Ii=(i,e)=>{for(var t in e||(e={}))_1.call(e,t)&&E0(i,t,e[t]);if(M0)for(var t of M0(e))x1.call(e,t)&&E0(i,t,e[t]);return i},S0=(i,e)=>m1(i,g1(e)),v1=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())});function no(i){return Math.pow(i,2.2)}var y1=class{get name(){return"VRMMaterialsV0CompatPlugin"}constructor(i){var e;this.parser=i,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;let t=this.parser.json;t.extensionsUsed=(e=t.extensionsUsed)!=null?e:[],t.extensionsUsed.indexOf("KHR_texture_transform")===-1&&t.extensionsUsed.push("KHR_texture_transform")}beforeRoot(){return v1(this,null,function*(){var i;let e=this.parser.json,t=(i=e.extensions)==null?void 0:i.VRM,n=t?.materialProperties;n&&(this._populateRenderQueueMap(n),n.forEach((s,r)=>{var o,a;let l=(o=e.materials)==null?void 0:o[r];if(l==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${r}] of glTF but the material doesn't exist`);return}if(s.shader==="VRM/MToon"){let c=this._parseV0MToonProperties(s,l);e.materials[r]=c}else if((a=s.shader)!=null&&a.startsWith("VRM/Unlit")){let c=this._parseV0UnlitProperties(s,l);e.materials[r]=c}else s.shader==="VRM_USE_GLTFSHADER"||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${s.shader}`)}))})}_parseV0MToonProperties(i,e){var t,n,s,r,o,a,l,c,h,u,d,f,m,_,g,p,v,T,E,S,M,x,y,I,C,L,F,D,k,R,O,U,V,z,q,ue,Se,je,J,_e,be,De,xe,We,Nt,Fe,dt,vt,Je,Vt,Ct,mn,yt,Sn,zt;let ln=(n=(t=i.keywordMap)==null?void 0:t._ALPHABLEND_ON)!=null?n:!1,bn=((s=i.floatProperties)==null?void 0:s._ZWrite)===1&&ln,H=this._v0ParseRenderQueue(i),gn=(o=(r=i.keywordMap)==null?void 0:r._ALPHATEST_ON)!=null?o:!1,bt=ln?"BLEND":gn?"MASK":"OPAQUE",wt=gn?(l=(a=i.floatProperties)==null?void 0:a._Cutoff)!=null?l:.5:void 0,kt=((h=(c=i.floatProperties)==null?void 0:c._CullMode)!=null?h:2)===0,Le=this._portTextureTransform(i),Ge=((d=(u=i.vectorProperties)==null?void 0:u._Color)!=null?d:[1,1,1,1]).map((as,_h)=>_h===3?as:no(as)),P=(f=i.textureProperties)==null?void 0:f._MainTex,b=P!=null?{index:P,extensions:Ii({},Le)}:void 0,G=(_=(m=i.floatProperties)==null?void 0:m._BumpScale)!=null?_:1,ne=(g=i.textureProperties)==null?void 0:g._BumpMap,Q=ne!=null?{index:ne,scale:G,extensions:Ii({},Le)}:void 0,oe=((v=(p=i.vectorProperties)==null?void 0:p._EmissionColor)!=null?v:[0,0,0,1]).map(no),le=(T=i.textureProperties)==null?void 0:T._EmissionMap,$=le!=null?{index:le,extensions:Ii({},Le)}:void 0,Z=((S=(E=i.vectorProperties)==null?void 0:E._ShadeColor)!=null?S:[.97,.81,.86,1]).map(no),ae=(M=i.textureProperties)==null?void 0:M._ShadeTexture,we=ae!=null?{index:ae,extensions:Ii({},Le)}:void 0,N=(y=(x=i.floatProperties)==null?void 0:x._ShadeShift)!=null?y:0,j=(C=(I=i.floatProperties)==null?void 0:I._ShadeToony)!=null?C:.9;j=Ce.lerp(j,1,.5+.5*N),N=-N-(1-j);let ie=(F=(L=i.floatProperties)==null?void 0:L._IndirectLightIntensity)!=null?F:.1,re=ie?1-ie:void 0,ce=(D=i.textureProperties)==null?void 0:D._SphereAdd,me=ce!=null?[1,1,1]:void 0,ke=ce!=null?{index:ce}:void 0,se=(R=(k=i.floatProperties)==null?void 0:k._RimLightingMix)!=null?R:0,qe=(O=i.textureProperties)==null?void 0:O._RimTexture,Re=qe!=null?{index:qe,extensions:Ii({},Le)}:void 0,ge=((V=(U=i.vectorProperties)==null?void 0:U._RimColor)!=null?V:[0,0,0,1]).map(no),Ye=(q=(z=i.floatProperties)==null?void 0:z._RimFresnelPower)!=null?q:1,Ft=(Se=(ue=i.floatProperties)==null?void 0:ue._RimLift)!=null?Se:0,Nn=["none","worldCoordinates","screenCoordinates"][(J=(je=i.floatProperties)==null?void 0:je._OutlineWidthMode)!=null?J:0],rr=(be=(_e=i.floatProperties)==null?void 0:_e._OutlineWidth)!=null?be:0;rr=.01*rr;let or=(De=i.textureProperties)==null?void 0:De._OutlineWidthTexture,mh=or!=null?{index:or,extensions:Ii({},Le)}:void 0,ba=((We=(xe=i.vectorProperties)==null?void 0:xe._OutlineColor)!=null?We:[0,0,0]).map(no),Oi=((Fe=(Nt=i.floatProperties)==null?void 0:Nt._OutlineColorMode)!=null?Fe:0)===1?(vt=(dt=i.floatProperties)==null?void 0:dt._OutlineLightingMix)!=null?vt:1:0,ar=(Je=i.textureProperties)==null?void 0:Je._UvAnimMaskTexture,wa=ar!=null?{index:ar,extensions:Ii({},Le)}:void 0,Ta=(Ct=(Vt=i.floatProperties)==null?void 0:Vt._UvAnimScrollX)!=null?Ct:0,Fi=(yt=(mn=i.floatProperties)==null?void 0:mn._UvAnimScrollY)!=null?yt:0;Fi!=null&&(Fi=-Fi);let Aa=(zt=(Sn=i.floatProperties)==null?void 0:Sn._UvAnimRotation)!=null?zt:0,Ra={specVersion:"1.0",transparentWithZWrite:bn,renderQueueOffsetNumber:H,shadeColorFactor:Z,shadeMultiplyTexture:we,shadingShiftFactor:N,shadingToonyFactor:j,giEqualizationFactor:re,matcapFactor:me,matcapTexture:ke,rimLightingMixFactor:se,rimMultiplyTexture:Re,parametricRimColorFactor:ge,parametricRimFresnelPowerFactor:Ye,parametricRimLiftFactor:Ft,outlineWidthMode:Nn,outlineWidthFactor:rr,outlineWidthMultiplyTexture:mh,outlineColorFactor:ba,outlineLightingMixFactor:Oi,uvAnimationMaskTexture:wa,uvAnimationScrollXSpeedFactor:Ta,uvAnimationScrollYSpeedFactor:Fi,uvAnimationRotationSpeedFactor:Aa};return S0(Ii({},e),{pbrMetallicRoughness:{baseColorFactor:Ge,baseColorTexture:b},normalTexture:Q,emissiveTexture:$,emissiveFactor:oe,alphaMode:bt,alphaCutoff:wt,doubleSided:kt,extensions:{VRMC_materials_mtoon:Ra}})}_parseV0UnlitProperties(i,e){var t,n,s,r,o;let a=i.shader==="VRM/UnlitTransparentZWrite",l=i.shader==="VRM/UnlitTransparent"||a,c=this._v0ParseRenderQueue(i),h=i.shader==="VRM/UnlitCutout",u=l?"BLEND":h?"MASK":"OPAQUE",d=h?(n=(t=i.floatProperties)==null?void 0:t._Cutoff)!=null?n:.5:void 0,f=this._portTextureTransform(i),m=((r=(s=i.vectorProperties)==null?void 0:s._Color)!=null?r:[1,1,1,1]).map(no),_=(o=i.textureProperties)==null?void 0:o._MainTex,g=_!=null?{index:_,extensions:Ii({},f)}:void 0,p={specVersion:"1.0",transparentWithZWrite:a,renderQueueOffsetNumber:c,shadeColorFactor:m,shadeMultiplyTexture:g};return S0(Ii({},e),{pbrMetallicRoughness:{baseColorFactor:m,baseColorTexture:g},alphaMode:u,alphaCutoff:d,extensions:{VRMC_materials_mtoon:p}})}_portTextureTransform(i){var e,t,n,s,r;let o=(e=i.vectorProperties)==null?void 0:e._MainTex;if(o==null)return{};let a=[(t=o?.[0])!=null?t:0,(n=o?.[1])!=null?n:0],l=[(s=o?.[2])!=null?s:1,(r=o?.[3])!=null?r:1];return a[1]=1-l[1]-a[1],{KHR_texture_transform:{offset:a,scale:l}}}_v0ParseRenderQueue(i){var e,t;let n=i.shader==="VRM/UnlitTransparentZWrite",s=((e=i.keywordMap)==null?void 0:e._ALPHABLEND_ON)!=null||i.shader==="VRM/UnlitTransparent"||n,r=((t=i.floatProperties)==null?void 0:t._ZWrite)===1||n,o=0;if(s){let a=i.renderQueue;a!=null&&(r?o=this._renderQueueMapTransparentZWrite.get(a):o=this._renderQueueMapTransparent.get(a))}return o}_populateRenderQueueMap(i){let e=new Set,t=new Set;i.forEach(n=>{var s,r;let o=n.shader==="VRM/UnlitTransparentZWrite",a=((s=n.keywordMap)==null?void 0:s._ALPHABLEND_ON)!=null||n.shader==="VRM/UnlitTransparent"||o,l=((r=n.floatProperties)==null?void 0:r._ZWrite)===1||o;if(a){let c=n.renderQueue;c!=null&&(l?t.add(c):e.add(c))}}),e.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${e.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),t.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${t.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(e).sort().forEach((n,s)=>{let r=Math.min(Math.max(s-e.size+1,-9),0);this._renderQueueMapTransparent.set(n,r)}),Array.from(t).sort().forEach((n,s)=>{let r=Math.min(Math.max(s,0),9);this._renderQueueMapTransparentZWrite.set(n,r)})}},b0=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),Es=new A,Cd=class extends ot{constructor(i){super(),this._attrPosition=new Ue(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(Ru);let e=new Be;e.setAttribute("position",this._attrPosition);let t=new on({color:16711935,depthTest:!1,depthWrite:!1});this._line=new ji(e,t),this.add(this._line),this.constraint=i}updateMatrixWorld(i){Es.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,Es.x,Es.y,Es.z),this.constraint.source&&Es.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,Es.x,Es.y,Es.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(i)}};function w0(i,e){return e.set(i.elements[12],i.elements[13],i.elements[14])}var M1=new A,E1=new A;function S1(i,e){return i.decompose(M1,e,E1),e}var Yd=class{constructor(i,e){this.destination=i,this.source=e,this.weight=1}},b1=new A,w1=new A,T1=new A,A1=new K,R1=new K,C1=new K,P1=class extends Yd{get aimAxis(){return this._aimAxis}set aimAxis(i){this._aimAxis=i,this._v3AimAxis.set(i==="PositiveX"?1:i==="NegativeX"?-1:0,i==="PositiveY"?1:i==="NegativeY"?-1:0,i==="PositiveZ"?1:i==="NegativeZ"?-1:0)}get dependencies(){let i=new Set([this.source]);return this.destination.parent&&i.add(this.destination.parent),i}constructor(i,e){super(i,e),this._aimAxis="PositiveX",this._v3AimAxis=new A(1,0,0),this._dstRestQuat=new K}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let i=A1.identity(),e=R1.identity();this.destination.parent&&(S1(this.destination.parent.matrixWorld,i),e.copy(i).invert());let t=b1.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(i),n=w0(this.source.matrixWorld,w1).sub(w0(this.destination.matrixWorld,T1)).normalize(),s=C1.setFromUnitVectors(t,n).premultiply(e).multiply(i).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(s,this.weight)}};function I1(i,e){let t=[i],n=i.parent;for(;n!==null;)t.unshift(n),n=n.parent;t.forEach(s=>{e(s)})}var L1=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(i){this._constraints.add(i);let e=this._objectConstraintsMap.get(i.destination);e==null&&(e=new Set,this._objectConstraintsMap.set(i.destination,e)),e.add(i)}deleteConstraint(i){this._constraints.delete(i),this._objectConstraintsMap.get(i.destination).delete(i)}setInitState(){let i=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,i,e,n=>n.setInitState())}update(){let i=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,i,e,n=>n.update())}_processConstraint(i,e,t,n){if(t.has(i))return;if(e.has(i))throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");e.add(i);let s=i.dependencies;for(let r of s)I1(r,o=>{let a=this._objectConstraintsMap.get(o);if(a)for(let l of a)this._processConstraint(l,e,t,n)});n(i),t.add(i)}},N1=new K,U1=new K,D1=class extends Yd{get dependencies(){return new Set([this.source])}constructor(i,e){super(i,e),this._dstRestQuat=new K,this._invSrcRestQuat=new K}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),this._invSrcRestQuat.copy(this.source.quaternion).invert()}update(){let i=N1.copy(this._invSrcRestQuat).multiply(this.source.quaternion),e=U1.copy(this._dstRestQuat).multiply(i);this.destination.quaternion.copy(this._dstRestQuat).slerp(e,this.weight)}},O1=new A,F1=new K,B1=new K,k1=class extends Yd{get rollAxis(){return this._rollAxis}set rollAxis(i){this._rollAxis=i,this._v3RollAxis.set(i==="X"?1:0,i==="Y"?1:0,i==="Z"?1:0)}get dependencies(){return new Set([this.source])}constructor(i,e){super(i,e),this._rollAxis="X",this._v3RollAxis=new A(1,0,0),this._dstRestQuat=new K,this._invDstRestQuat=new K,this._invSrcRestQuatMulDstRestQuat=new K}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),this._invDstRestQuat.copy(this._dstRestQuat).invert(),this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion).invert().multiply(this._dstRestQuat)}update(){let i=F1.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),e=O1.copy(this._v3RollAxis).applyQuaternion(i),n=B1.setFromUnitVectors(e,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(i);this.destination.quaternion.copy(this._dstRestQuat).slerp(n,this.weight)}},H1=new Set(["1.0","1.0-beta"]),J0=class pa{get name(){return pa.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return b0(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(e){return b0(this,null,function*(){var t;let n=this.parser.json;if(!(((t=n.extensionsUsed)==null?void 0:t.indexOf(pa.EXTENSION_NAME))!==-1))return null;let r=new L1,o=yield this.parser.getDependencies("node");return o.forEach((a,l)=>{var c;let h=n.nodes[l],u=(c=h?.extensions)==null?void 0:c[pa.EXTENSION_NAME];if(u==null)return;let d=u.specVersion;if(!H1.has(d)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${pa.EXTENSION_NAME} specVersion "${d}"`);return}let f=u.constraint;if(f.roll!=null){let m=this._importRollConstraint(a,o,f.roll);r.addConstraint(m)}else if(f.aim!=null){let m=this._importAimConstraint(a,o,f.aim);r.addConstraint(m)}else if(f.rotation!=null){let m=this._importRotationConstraint(a,o,f.rotation);r.addConstraint(m)}}),e.scene.updateMatrixWorld(),r.setInitState(),r})}_importRollConstraint(e,t,n){let{source:s,rollAxis:r,weight:o}=n,a=t[s],l=new k1(e,a);if(r!=null&&(l.rollAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new Cd(l);this.helperRoot.add(c)}return l}_importAimConstraint(e,t,n){let{source:s,aimAxis:r,weight:o}=n,a=t[s],l=new P1(e,a);if(r!=null&&(l.aimAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new Cd(l);this.helperRoot.add(c)}return l}_importRotationConstraint(e,t,n){let{source:s,weight:r}=n,o=t[s],a=new D1(e,o);if(r!=null&&(a.weight=r),this.helperRoot){let l=new Cd(a);this.helperRoot.add(l)}return a}};J0.EXTENSION_NAME="VRMC_node_constraint";var V1=J0,Dc=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),jd=class{},Pd=new A,Qs=new A,K0=class extends jd{get type(){return"capsule"}constructor(i){var e,t,n,s;super(),this.offset=(e=i?.offset)!=null?e:new A(0,0,0),this.tail=(t=i?.tail)!=null?t:new A(0,0,0),this.radius=(n=i?.radius)!=null?n:0,this.inside=(s=i?.inside)!=null?s:!1}calculateCollision(i,e,t,n){Pd.setFromMatrixPosition(i),Qs.subVectors(this.tail,this.offset).applyMatrix4(i),Qs.sub(Pd);let s=Qs.lengthSq();n.copy(e).sub(Pd);let r=Qs.dot(n);r<=0||(s<=r||Qs.multiplyScalar(r/s),n.sub(Qs));let o=n.length(),a=this.inside?this.radius-t-o:o-t-this.radius;return a<0&&(n.multiplyScalar(1/o),this.inside&&n.negate()),a}},Id=new A,T0=new Ie,Q0=class extends jd{get type(){return"plane"}constructor(i){var e,t;super(),this.offset=(e=i?.offset)!=null?e:new A(0,0,0),this.normal=(t=i?.normal)!=null?t:new A(0,0,1)}calculateCollision(i,e,t,n){n.setFromMatrixPosition(i),n.negate().add(e),T0.getNormalMatrix(i),Id.copy(this.normal).applyNormalMatrix(T0).normalize();let s=n.dot(Id)-t;return n.copy(Id),s}},z1=new A,eg=class extends jd{get type(){return"sphere"}constructor(i){var e,t,n;super(),this.offset=(e=i?.offset)!=null?e:new A(0,0,0),this.radius=(t=i?.radius)!=null?t:0,this.inside=(n=i?.inside)!=null?n:!1}calculateCollision(i,e,t,n){n.subVectors(e,z1.setFromMatrixPosition(i));let s=n.length(),r=this.inside?this.radius-t-s:s-t-this.radius;return r<0&&(n.multiplyScalar(1/s),this.inside&&n.negate()),r}},Li=new A,G1=class extends Be{constructor(i){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new A,this._currentTail=new A,this._shape=i,this._attrPos=new Ue(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,i=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),i=!0);let t=Li.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(t)>1e-10&&(this._currentTail.copy(t),i=!0),i&&this._buildPosition()}_buildPosition(){Li.copy(this._currentTail).sub(this._currentOffset);let i=Li.length()/this._currentRadius;for(let n=0;n<=16;n++){let s=n/16*Math.PI;this._attrPos.setXYZ(n,-Math.sin(s),-Math.cos(s),0),this._attrPos.setXYZ(17+n,i+Math.sin(s),Math.cos(s),0),this._attrPos.setXYZ(34+n,-Math.sin(s),0,-Math.cos(s)),this._attrPos.setXYZ(51+n,i+Math.sin(s),0,Math.cos(s))}for(let n=0;n<32;n++){let s=n/16*Math.PI;this._attrPos.setXYZ(68+n,0,Math.sin(s),Math.cos(s)),this._attrPos.setXYZ(100+n,i,Math.sin(s),Math.cos(s))}let e=Math.atan2(Li.y,Math.sqrt(Li.x*Li.x+Li.z*Li.z)),t=-Math.atan2(Li.z,Li.x);this.rotateZ(e),this.rotateY(t),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<34;i++){let e=(i+1)%34;this._attrIndex.setXY(i*2,i,e),this._attrIndex.setXY(68+i*2,34+i,34+e)}for(let i=0;i<32;i++){let e=(i+1)%32;this._attrIndex.setXY(136+i*2,68+i,68+e),this._attrIndex.setXY(200+i*2,100+i,100+e)}this._attrIndex.needsUpdate=!0}},W1=class extends Be{constructor(i){super(),this.worldScale=1,this._currentOffset=new A,this._currentNormal=new A,this._shape=i,this._attrPos=new Ue(new Float32Array(18),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),i=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),i=!0),i&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},X1=class extends Be{constructor(i){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new A,this._shape=i,this._attrPos=new Ue(new Float32Array(288),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(192),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,i=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),i=!0),i&&this._buildPosition()}_buildPosition(){for(let i=0;i<32;i++){let e=i/16*Math.PI;this._attrPos.setXYZ(i,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+i,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+i,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<32;i++){let e=(i+1)%32;this._attrIndex.setXY(i*2,i,e),this._attrIndex.setXY(64+i*2,32+i,32+e),this._attrIndex.setXY(128+i*2,64+i,64+e)}this._attrIndex.needsUpdate=!0}},q1=new A,Ld=class extends ot{constructor(i){if(super(),this.matrixAutoUpdate=!1,this.collider=i,this.collider.shape instanceof eg)this._geometry=new X1(this.collider.shape);else if(this.collider.shape instanceof K0)this._geometry=new G1(this.collider.shape);else if(this.collider.shape instanceof Q0)this._geometry=new W1(this.collider.shape);else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");let e=new on({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Tn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(i){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=q1.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(i)}},Y1=class extends Be{constructor(i){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new A,this._springBone=i,this._attrPos=new Ue(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let i=!1,e=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,i=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),i=!0),i&&this._buildPosition()}_buildPosition(){for(let i=0;i<32;i++){let e=i/16*Math.PI;this._attrPos.setXYZ(i,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+i,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+i,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<32;i++){let e=(i+1)%32;this._attrIndex.setXY(i*2,i,e),this._attrIndex.setXY(64+i*2,32+i,32+e),this._attrIndex.setXY(128+i*2,64+i,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},j1=new A,$1=class extends ot{constructor(i){super(),this.matrixAutoUpdate=!1,this.springBone=i,this._geometry=new Y1(this.springBone);let e=new on({color:16776960,depthTest:!1,depthWrite:!1});this._line=new Tn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(i){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=j1.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(i)}},Z1=new A(1,0,0),J1=new A(0,1,0),K1=new A(0,-1,0),Nd=new K,$d=class{get internalTotalRotationCache(){return this._totalRotationCache}constructor(){this.rotation=new K,this._totalRotationCache=new K,this._totalRotationInvCache=new K}internalPrecalcRotation(i,e){e.equals(K1)?Nd.setFromAxisAngle(Z1,Math.PI):Nd.setFromUnitVectors(J1,e),this._totalRotationCache.copy(i).multiply(Nd).multiply(this.rotation),this._totalRotationInvCache.copy(this._totalRotationCache).invert()}},Q1=Math.sqrt(Number.EPSILON),tg=class extends $d{constructor(i){var e,t;super(),this.angle=Ce.clamp((e=i?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=i?.rotation)!=null?t:new K}calculateLimit(i){i.applyQuaternion(this._totalRotationInvCache);let e=Math.cos(this.angle),t=!1;if(i.y<e){t=!0;let n=1-i.y*i.y;if(n<Q1)i.x=0,i.z=Math.sqrt(1-e*e);else{let s=Math.sqrt((1-e*e)/n);i.x*=s,i.z*=s}i.y=e}return i.applyQuaternion(this._totalRotationCache),t}},Hc=4,En=4*Hc,eb=class extends Be{constructor(i){super(),this._limit=i,this._currentAngle=i.angle,this._attrPos=new Ue(new Float32Array(3*(En+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(2*(En+4)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let i=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,i=!0),i&&this._buildPosition()}_buildPosition(){let i=Math.cos(this._currentAngle),e=Math.sin(this._currentAngle);for(let t=0;t<En;t++){let n=2*Math.PI*(t/En);this._attrPos.setXYZ(t,e*Math.cos(n),i,e*Math.sin(n))}this._attrPos.setXYZ(En,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<En;i++){let e=(i+1)%En;this._attrIndex.setXY(i*2,i,e)}this._attrIndex.setXY(En*2,En,0),this._attrIndex.setXY(En*2+2,En,Hc),this._attrIndex.setXY(En*2+4,En,2*Hc),this._attrIndex.setXY(En*2+6,En,3*Hc),this._attrIndex.needsUpdate=!0}},tb=Math.sqrt(Number.EPSILON),ng=class extends $d{constructor(i){var e,t;super(),this.angle=Ce.clamp((e=i?.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=i?.rotation)!=null?t:new K}calculateLimit(i){i.applyQuaternion(this._totalRotationInvCache);let e=!1,t=i.y*i.y+i.z*i.z;if(t<tb)e=!0,i.set(0,1,0);else{if(i.x!==0){e=!0;let s=1/Math.sqrt(t);i.set(0,i.y*s,i.z*s)}let n=Math.cos(this.angle);if(i.y<n){e=!0;let s=Math.sqrt(1-n*n),r=i.z<0?-1:1;i.y=n,i.z=s*r}}return i.applyQuaternion(this._totalRotationCache),e}},oi=17,nb=class extends Be{constructor(i){super(),this._limit=i,this._currentAngle=i.angle,this._attrPos=new Ue(new Float32Array(3*(oi+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(2*(oi+1)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let i=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,i=!0),i&&this._buildPosition()}_buildPosition(){for(let i=0;i<oi;i++){let e=this._currentAngle*(2*(i/(oi-1))-1);this._attrPos.setXYZ(i,0,Math.cos(e),Math.sin(e))}this._attrPos.setXYZ(oi,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<oi-1;i++)this._attrIndex.setXY(i*2,i,i+1);this._attrIndex.setXY(oi*2-2,oi-1,oi),this._attrIndex.setXY(oi*2,oi,0),this._attrIndex.needsUpdate=!0}},A0=Math.sqrt(Number.EPSILON),ig=class extends $d{constructor(i){var e,t,n;super(),this.pitch=Ce.clamp((e=i?.pitch)!=null?e:Math.PI,0,Math.PI),this.yaw=Ce.clamp((t=i?.yaw)!=null?t:Math.PI/2,0,Math.PI/2),this.rotation=(n=i?.rotation)!=null?n:new K}calculateLimit(i){i.applyQuaternion(this._totalRotationInvCache);let e=!1,t;i.y<-1+A0?t=Math.PI:Math.abs(i.x)>1-A0?t=0:t=Math.atan2(i.z,i.y);let n=Math.asin(Ce.clamp(i.x,-1,1));Math.abs(t)>this.pitch&&(e=!0,t=this.pitch*Math.sign(t)),Math.abs(n)>this.yaw&&(e=!0,n=this.yaw*Math.sign(n));let s=Math.cos(n),r=Math.sin(n);return i.set(r,s*Math.cos(t),s*Math.sin(t)),i.applyQuaternion(this._totalRotationCache),e}},Ve=17,ib=class extends Be{constructor(i){super(),this._limit=i,this._currentPitch=i.pitch,this._currentYaw=i.yaw,this._attrPos=new Ue(new Float32Array(3*(Ve+4*(Ve-1)+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(2*(5*(Ve-1)+6)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let i=!1;this._currentPitch!==this._limit.pitch&&(this._currentPitch=this._limit.pitch,i=!0),this._currentYaw!==this._limit.yaw&&(this._currentYaw=this._limit.yaw,i=!0),i&&this._buildPosition()}_buildPosition(){for(let i=0;i<Ve;i++){let e=this._currentPitch*(2*(i/(Ve-1))-1);this._attrPos.setXYZ(i,0,Math.cos(e),Math.sin(e))}{let i=Math.cos(this._currentYaw),e=Math.sin(this._currentYaw);for(let t=0;t<Ve-1;t++){let n=this._currentPitch*(2*(t/(Ve-1))-1),s=Math.cos(n),r=Math.sin(n);this._attrPos.setXYZ(Ve+t,e,i*s,i*r),this._attrPos.setXYZ(Ve+2*(Ve-1)+t,-e,i*s,-i*r)}}{let i=Math.cos(this._currentPitch),e=Math.sin(this._currentPitch);for(let t=0;t<Ve-1;t++){let n=this._currentYaw*(2*(t/(Ve-1))-1),s=Math.cos(n),r=Math.sin(n);this._attrPos.setXYZ(Ve+Ve-1+t,-r,s*i,s*e),this._attrPos.setXYZ(Ve+3*(Ve-1)+t,r,s*i,-s*e)}}this._attrPos.setXYZ(Ve+4*(Ve-1),0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let i=0;i<Ve-1;i++)this._attrIndex.setXY(i*2,i,i+1);for(let i=0;i<4*(Ve-1);i++){let e=(i+1)%(4*(Ve-1));this._attrIndex.setXY(2*(Ve-1+i),Ve+i,Ve+e)}this._attrIndex.setXY(2*(5*(Ve-1)),Ve+4*(Ve-1),0),this._attrIndex.setXY(2*(5*(Ve-1)+1),Ve+4*(Ve-1),Ve-1),this._attrIndex.setXY(2*(5*(Ve-1)+2),Ve+4*(Ve-1),Ve),this._attrIndex.setXY(2*(5*(Ve-1)+3),Ve+4*(Ve-1),Ve+(Ve-1)),this._attrIndex.setXY(2*(5*(Ve-1)+4),Ve+4*(Ve-1),Ve+2*(Ve-1)),this._attrIndex.setXY(2*(5*(Ve-1)+5),Ve+4*(Ve-1),Ve+3*(Ve-1)),this._attrIndex.needsUpdate=!0}},R0=new A,C0=new A,Ud=class extends ot{constructor(i,e){if(super(),this.matrixAutoUpdate=!1,this.limit=i,this.joint=e,this.limit instanceof tg)this._geometry=new eb(this.limit);else if(this.limit instanceof ng)this._geometry=new nb(this.limit);else if(this.limit instanceof ig)this._geometry=new ib(this.limit);else throw new Error("VRMSpringBoneLimitHelper: Unknown limit type detected");let t=new on({color:65535,depthTest:!1,depthWrite:!1});this._line=new Tn(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(i){this.joint.bone.updateWorldMatrix(!0,!1),this.joint.bone.getWorldPosition(R0),C0.setScalar(.5*this.joint.worldSpaceBoneLength),this.matrix.compose(R0,this.limit.internalTotalRotationCache,C0),this._geometry.update(),super.updateMatrixWorld(i)}},Dd=class extends ht{constructor(i){super(),this.colliderMatrix=new Me,this.shape=i}updateWorldMatrix(i,e){super.updateWorldMatrix(i,e),sb(this.colliderMatrix,this.matrixWorld,this.shape.offset)}};function sb(i,e,t){let n=e.elements;i.copy(e),t&&(i.elements[12]=n[0]*t.x+n[4]*t.y+n[8]*t.z+n[12],i.elements[13]=n[1]*t.x+n[5]*t.y+n[9]*t.z+n[13],i.elements[14]=n[2]*t.x+n[6]*t.y+n[10]*t.z+n[14])}var rb=new A,ob=new A;function ab(i,e){return i.matrixWorld.decompose(rb,e,ob),e}var P0=new WeakMap,Od=new Me,io=new A,da=new A,Oc=new K,Fd=new Me,I0=new Me,fa=new A,er=new A,lb=class{constructor(i,e,t={},n=[]){this._currentTail=new A,this._prevTail=new A,this._boneAxis=new A,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new Me,this._initialLocalRotation=new K,this._initialLocalChildPosition=new A;var s,r,o,a,l,c;this.bone=i,this.bone.matrixAutoUpdate=!1,this.child=e,this.settings={hitRadius:(s=t.hitRadius)!=null?s:0,stiffness:(r=t.stiffness)!=null?r:1,gravityPower:(o=t.gravityPower)!=null?o:0,gravityDir:(l=(a=t.gravityDir)==null?void 0:a.clone())!=null?l:new A(0,-1,0),dragForce:(c=t.dragForce)!=null?c:.4},this.limit=null,this.colliderGroups=n}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){let i=new Set,e=this.bone.parent;e&&i.add(e);for(let t=0;t<this.colliderGroups.length;t++)for(let n=0;n<this.colliderGroups[t].colliders.length;n++)i.add(this.colliderGroups[t].colliders[n]);return i}get center(){return this._center}set center(i){this._center=i}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:Od}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let i=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(i),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let i=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(i),this._prevTail.copy(this._currentTail)}update(i){var e;if(i<=0)return;this._calcWorldSpaceBoneLength(),Fd.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),I0.copy(Fd).invert(),fa.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?ab(this.bone.parent,Oc):Oc.identity(),Oc.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(Oc,this._boneAxis));let t=da.copy(this._boneAxis).transformDirection(Fd);er.copy(this._currentTail).add(io.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(t,this.settings.stiffness*i).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*i),er.sub(fa).normalize(),(e=this.limit)==null||e.calculateLimit(er),er.multiplyScalar(this._worldSpaceBoneLength).add(fa),this._collision(er),this._prevTail.copy(this._currentTail),this._currentTail.copy(er).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,io.copy(er).applyMatrix4(I0).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(i){var e;for(let t=0;t<this.colliderGroups.length;t++)for(let n=0;n<this.colliderGroups[t].colliders.length;n++){let s=this.colliderGroups[t].colliders[n],r=s.shape.calculateCollision(s.colliderMatrix,i,this.settings.hitRadius,io);r<0&&(i.addScaledVector(io,-r),i.sub(fa).normalize(),(e=this.limit)==null||e.calculateLimit(i),i.multiplyScalar(this._worldSpaceBoneLength).add(fa))}}_calcWorldSpaceBoneLength(){io.setFromMatrixPosition(this.bone.matrixWorld),this.child?da.setFromMatrixPosition(this.child.matrixWorld):(da.copy(this._initialLocalChildPosition),da.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=io.sub(da).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:Od}_getMatrixWorldToCenter(){let i=this._center;if(i==null)return Od;let e=P0.get(i);return e==null?(e={matrixWorld:i.matrixWorld.clone(),inverse:i.matrixWorld.clone().invert()},P0.set(i,e)):e.matrixWorld.equals(i.matrixWorld)||(e.matrixWorld.copy(i.matrixWorld),e.inverse.copy(i.matrixWorld).invert()),e.inverse}};function cb(i,e){let t=[],n=i;for(;n!==null;)t.unshift(n),n=n.parent;t.forEach(s=>{e(s)})}function Xd(i,e){i.children.forEach(t=>{e(t)||Xd(t,e)})}function hb(i){var e;let t=new Map;for(let n of i){let s=n;do{let r=((e=t.get(s))!=null?e:0)+1;if(r===i.size)return s;t.set(s,r),s=s.parent}while(s!==null)}return null}var L0=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){let i=new Set;return this._joints.forEach(e=>{e.colliderGroups.forEach(t=>{i.add(t)})}),Array.from(i)}get colliders(){let i=new Set;return this.colliderGroups.forEach(e=>{e.colliders.forEach(t=>{i.add(t)})}),Array.from(i)}addJoint(i){this._joints.add(i);let e=this._objectSpringBonesMap.get(i.bone);e==null&&(e=new Set,this._objectSpringBonesMap.set(i.bone,e)),e.add(i),this._isSortedJointsDirty=!0}addSpringBone(i){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(i)}deleteJoint(i){this._joints.delete(i),this._objectSpringBonesMap.get(i.bone).delete(i),this._isSortedJointsDirty=!0}deleteSpringBone(i){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(i)}setInitState(){this._sortJoints();for(let i=0;i<this._sortedJoints.length;i++){let e=this._sortedJoints[i];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.setInitState()}}reset(){this._sortJoints();for(let i=0;i<this._sortedJoints.length;i++){let e=this._sortedJoints[i];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.reset()}}update(i){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.update(i),Xd(t.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let i=[],e=new Set,t=new Set,n=new Set;for(let r of this._joints)this._insertJointSort(r,e,t,i,n);this._sortedJoints=i;let s=hb(n);this._ancestors=[],s&&(this._ancestors.push(s),Xd(s,r=>{var o,a;return((a=(o=this._objectSpringBonesMap.get(r))==null?void 0:o.size)!=null?a:0)>0?!0:(this._ancestors.push(r),!1)})),this._isSortedJointsDirty=!1}_insertJointSort(i,e,t,n,s){if(t.has(i))return;if(e.has(i)){this._hasWarnedCircularDependency||(console.warn("VRMSpringBoneManager: Circular dependency detected"),this._hasWarnedCircularDependency=!0);return}e.add(i);let r=i.dependencies;for(let o of r){let a=!1,l=null;cb(o,c=>{let h=this._objectSpringBonesMap.get(c);if(h)for(let u of h)a=!0,this._insertJointSort(u,e,t,n,s);else a||(l=c)}),l&&s.add(l)}n.push(i),t.add(i)}_relevantChildrenUpdated(i){var e,t;return((t=(e=this._objectSpringBonesMap.get(i))==null?void 0:e.size)!=null?t:0)>0?!0:(i.updateWorldMatrix(!1,!1),!1)}},N0="VRMC_springBone_extended_collider",Bd="VRMC_springBone_limit",ub=new Set(["1.0","1.0-beta"]),db=new Set(["1.0"]),fb=new Set(["1.0","1.0-draft"]),sg=class ro{get name(){return ro.EXTENSION_NAME}constructor(e,t){var n,s;this.parser=e,this.jointHelperRoot=t?.jointHelperRoot,this.colliderHelperRoot=t?.colliderHelperRoot,this.limitHelperRoot=t?.limitHelperRoot,this.useExtendedColliders=(n=t?.useExtendedColliders)!=null?n:!0,this.useLimits=(s=t?.useLimits)!=null?s:!0}afterRoot(e){return Dc(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return Dc(this,null,function*(){let t=yield this._v1Import(e);if(t!=null)return t;let n=yield this._v0Import(e);return n??null})}_v1Import(e){return Dc(this,null,function*(){var t,n,s,r,o;let a=e.parser.json;if(!(((t=a.extensionsUsed)==null?void 0:t.indexOf(ro.EXTENSION_NAME))!==-1))return null;let c=new L0,h=yield e.parser.getDependencies("node"),u=(n=a.extensions)==null?void 0:n[ro.EXTENSION_NAME];if(!u)return null;let d=u.specVersion;if(!ub.has(d))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${ro.EXTENSION_NAME} specVersion "${d}"`),null;let f=(s=u.colliders)==null?void 0:s.map((_,g)=>{var p,v,T,E,S,M,x,y,I,C,L,F,D,k,R;let O=h[_.node];if(O==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${g} attempted to reference a node #${_.node} but not found. Skipping the collider`),null;let U=_.shape,V=(p=_.extensions)==null?void 0:p[N0];if(this.useExtendedColliders&&V!=null){let z=V.specVersion;if(!db.has(z))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${N0} specVersion "${z}". Fallbacking to the ${ro.EXTENSION_NAME} definition`);else{let q=V.shape;if(q.sphere)return this._importSphereCollider(O,{offset:new A().fromArray((v=q.sphere.offset)!=null?v:[0,0,0]),radius:(T=q.sphere.radius)!=null?T:0,inside:(E=q.sphere.inside)!=null?E:!1});if(q.capsule)return this._importCapsuleCollider(O,{offset:new A().fromArray((S=q.capsule.offset)!=null?S:[0,0,0]),radius:(M=q.capsule.radius)!=null?M:0,tail:new A().fromArray((x=q.capsule.tail)!=null?x:[0,0,0]),inside:(y=q.capsule.inside)!=null?y:!1});if(q.plane)return this._importPlaneCollider(O,{offset:new A().fromArray((I=q.plane.offset)!=null?I:[0,0,0]),normal:new A().fromArray((C=q.plane.normal)!=null?C:[0,0,1])})}}if(U.sphere)return this._importSphereCollider(O,{offset:new A().fromArray((L=U.sphere.offset)!=null?L:[0,0,0]),radius:(F=U.sphere.radius)!=null?F:0,inside:!1});if(U.capsule)return this._importCapsuleCollider(O,{offset:new A().fromArray((D=U.capsule.offset)!=null?D:[0,0,0]),radius:(k=U.capsule.radius)!=null?k:0,tail:new A().fromArray((R=U.capsule.tail)!=null?R:[0,0,0]),inside:!1});console.warn(`VRMSpringBoneLoaderPlugin: The collider #${g} has no valid shape. Skipping the collider`)}),m=(r=u.colliderGroups)==null?void 0:r.map((_,g)=>{var p;return{colliders:((p=_.colliders)!=null?p:[]).map(T=>{let E=f?.[T];return E??(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${g} attempted to reference a collider #${T} but not found. Skipping the collider`),null)}).filter(T=>T!=null),name:_.name}});return(o=u.springs)==null||o.forEach((_,g)=>{var p;let v=_.joints;if(v==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring #${g} has no joints. Skipping the spring`);return}let T=(p=_.colliderGroups)==null?void 0:p.map(M=>{let x=m?.[M];return x??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${g} attempted to reference a collider group #${M} but not found. Skipping the collider group`),null)}).filter(M=>M!=null),E=_.center!=null?h[_.center]:void 0,S;v.forEach(M=>{if(S){let x=S.node,y=h[x],I=M.node,C=h[I],L={hitRadius:S.hitRadius,dragForce:S.dragForce,gravityPower:S.gravityPower,stiffness:S.stiffness,gravityDir:S.gravityDir!=null?new A().fromArray(S.gravityDir):void 0},F=this._importJoint(y,C,L,T);E&&(F.center=E);let D=this._tryImportLimitFromSchema(F,S);D&&(F.limit=D),c.addJoint(F)}S=M})}),c.setInitState(),c})}_v0Import(e){return Dc(this,null,function*(){var t,n,s;let r=e.parser.json;if(!(((t=r.extensionsUsed)==null?void 0:t.indexOf("VRM"))!==-1))return null;let a=(n=r.extensions)==null?void 0:n.VRM,l=a?.secondaryAnimation;if(!l)return null;let c=l?.boneGroups;if(!c)return null;let h=new L0,u=yield e.parser.getDependencies("node"),d=(s=l.colliderGroups)==null?void 0:s.map((f,m)=>{var _;let g=u[f.node];return g==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${m} attempted to reference a node #${f.node} but not found. Skipping the collider group`),null):{colliders:((_=f.colliders)!=null?_:[]).map((v,T)=>{var E,S,M;let x=new A(0,0,0);return v.offset&&x.set((E=v.offset.x)!=null?E:0,(S=v.offset.y)!=null?S:0,v.offset.z?-v.offset.z:0),this._importSphereCollider(g,{offset:x,radius:(M=v.radius)!=null?M:0,inside:!1})})}});return c?.forEach((f,m)=>{let _=f.bones;_&&_.forEach(g=>{var p,v,T,E;let S=u[g];if(S==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring bone group #${m} attempted to reference a node #${g} but not found. Skipping the node`);return}let M=new A;f.gravityDir?M.set((p=f.gravityDir.x)!=null?p:0,(v=f.gravityDir.y)!=null?v:0,(T=f.gravityDir.z)!=null?T:0):M.set(0,-1,0);let x=f.center!=null?u[f.center]:void 0,y={hitRadius:f.hitRadius,dragForce:f.dragForce,gravityPower:f.gravityPower,stiffness:f.stiffiness,gravityDir:M},I=(E=f.colliderGroups)==null?void 0:E.map(C=>{let L=d?.[C];return L??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${m} attempted to reference a collider group #${C} but not found. Skipping the collider group`),null)}).filter(C=>C!=null);S.traverse(C=>{var L;let F=(L=C.children[0])!=null?L:null,D=this._importJoint(C,F,y,I);x&&(D.center=x),h.addJoint(D)})})}),e.scene.updateMatrixWorld(),h.setInitState(),h})}_importJoint(e,t,n,s){let r=new lb(e,t,n,s);if(this.jointHelperRoot){let o=new $1(r);this.jointHelperRoot.add(o),o.renderOrder=this.jointHelperRoot.renderOrder}return r}_importSphereCollider(e,t){let n=new eg(t),s=new Dd(n);if(e.add(s),this.colliderHelperRoot){let r=new Ld(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importCapsuleCollider(e,t){let n=new K0(t),s=new Dd(n);if(e.add(s),this.colliderHelperRoot){let r=new Ld(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importPlaneCollider(e,t){let n=new Q0(t),s=new Dd(n);if(e.add(s),this.colliderHelperRoot){let r=new Ld(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importLimitCone(e,t){let n=new tg(t);if(this.limitHelperRoot){let s=new Ud(n,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return n}_importLimitHinge(e,t){let n=new ng(t);if(this.limitHelperRoot){let s=new Ud(n,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return n}_importLimitSpherical(e,t){let n=new ig(t);if(this.limitHelperRoot){let s=new Ud(n,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return n}_tryImportLimitFromSchema(e,t){var n,s,r,o;if(!this.useLimits)return;let a=(n=t.extensions)==null?void 0:n[Bd];if(a!=null){let l=a.specVersion;if(!fb.has(l))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Bd} specVersion "${l}". Ignoring the limit`);else{l==="1.0-draft"&&console.warn(`VRMSpringBoneLoaderPlugin: Using a draft spec version of ${Bd}: 1.0-draft. Some behaviors may be different. Consider updating the model file.`);let c=a.limit;if(c.cone)return this._importLimitCone(e,{angle:c.cone.angle,rotation:new K().fromArray((s=c.cone.rotation)!=null?s:[0,0,0,1])});if(c.hinge)return this._importLimitHinge(e,{angle:c.hinge.angle,rotation:new K().fromArray((r=c.hinge.rotation)!=null?r:[0,0,0,1])});if(c.spherical)return this._importLimitSpherical(e,{pitch:c.spherical.pitch,yaw:c.spherical.yaw,rotation:new K().fromArray((o=c.spherical.rotation)!=null?o:[0,0,0,1])});console.warn("VRMSpringBoneLoaderPlugin: Unknown limit type. Ignoring the limit");return}}}};sg.EXTENSION_NAME="VRMC_springBone";var pb=sg,rg=class{get name(){return"VRMLoaderPlugin"}constructor(i,e){var t,n,s,r,o,a,l,c,h,u;this.parser=i;let d=e?.helperRoot,f=e?.autoUpdateHumanBones,m=e?.migrateV0Surprised;this.expressionPlugin=(t=e?.expressionPlugin)!=null?t:new ES(i,{migrateV0Surprised:m}),this.firstPersonPlugin=(n=e?.firstPersonPlugin)!=null?n:new bS(i),this.humanoidPlugin=(s=e?.humanoidPlugin)!=null?s:new LS(i,{helperRoot:d,autoUpdateHumanBones:f}),this.lookAtPlugin=(r=e?.lookAtPlugin)!=null?r:new YS(i,{helperRoot:d}),this.metaPlugin=(o=e?.metaPlugin)!=null?o:new ZS(i),this.mtoonMaterialPlugin=(a=e?.mtoonMaterialPlugin)!=null?a:new u1(i),this.materialsHDREmissiveMultiplierPlugin=(l=e?.materialsHDREmissiveMultiplierPlugin)!=null?l:new f1(i),this.materialsV0CompatPlugin=(c=e?.materialsV0CompatPlugin)!=null?c:new y1(i),this.springBonePlugin=(h=e?.springBonePlugin)!=null?h:new pb(i,{colliderHelperRoot:d,jointHelperRoot:d}),this.nodeConstraintPlugin=(u=e?.nodeConstraintPlugin)!=null?u:new V1(i,{helperRoot:d})}beforeRoot(){return Lc(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(i){return Lc(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(i)})}getMaterialType(i){let e=this.mtoonMaterialPlugin.getMaterialType(i);return e??null}extendMaterialParams(i,e){return Lc(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(i,e),yield this.mtoonMaterialPlugin.extendMaterialParams(i,e)})}afterRoot(i){return Lc(this,null,function*(){yield this.metaPlugin.afterRoot(i),yield this.humanoidPlugin.afterRoot(i),yield this.expressionPlugin.afterRoot(i),yield this.lookAtPlugin.afterRoot(i),yield this.firstPersonPlugin.afterRoot(i),yield this.springBonePlugin.afterRoot(i),yield this.nodeConstraintPlugin.afterRoot(i),yield this.mtoonMaterialPlugin.afterRoot(i);let e=i.userData.vrmMeta,t=i.userData.vrmHumanoid;if(e&&t){let n=new KS({scene:i.scene,expressionManager:i.userData.vrmExpressionManager,firstPerson:i.userData.vrmFirstPerson,humanoid:t,lookAt:i.userData.vrmLookAt,meta:e,materials:i.userData.vrmMToonMaterials,springBoneManager:i.userData.vrmSpringBoneManager,nodeConstraintManager:i.userData.vrmNodeConstraintManager});i.userData.vrm=n}})}};function mb(i){let e=new Set;return i.traverse(t=>{if(!t.isMesh)return;let n=t;e.add(n)}),e}function U0(i,e,t){if(e.size===1){let o=e.values().next().value;if(o.weight===1)return i[o.index]}let n=new Float32Array(i[0].count*3),s=0;if(t)s=1;else for(let o of e)s+=o.weight;for(let o of e){let a=i[o.index],l=o.weight/s;for(let c=0;c<a.count;c++)n[c*3+0]+=a.getX(c)*l,n[c*3+1]+=a.getY(c)*l,n[c*3+2]+=a.getZ(c)*l}return new Ue(n,3)}function gb(i){var e;let t=mb(i.scene),n=new Map,s=(e=i.expressionManager)==null?void 0:e.expressionMap;if(s!=null)for(let[r,o]of Object.entries(s)){let a=new Set;for(let l of o.binds)if(l instanceof Vc){if(l.weight!==0)for(let c of l.primitives){let h=n.get(c);h==null&&(h=new Map,n.set(c,h));let u=h.get(r);u==null&&(u=new Set,h.set(r,u)),u.add(l)}a.add(l)}for(let l of a)o.deleteBind(l)}for(let r of t){let o=n.get(r);if(o==null)continue;let a=r.geometry.morphAttributes;r.geometry.morphAttributes={};let l=r.geometry.clone();r.geometry=l;let c=l.morphTargetsRelative,h=a.position!=null,u=a.normal!=null,d={},f={},m=[];if(h||u){h&&(d.position=[]),u&&(d.normal=[]);let _=0;for(let[g,p]of o)h&&(d.position[_]=U0(a.position,p,c)),u&&(d.normal[_]=U0(a.normal,p,c)),s?.[g].addBind(new Vc({index:_,weight:1,primitives:[r]})),f[g]=_,m.push(0),_++}l.morphAttributes=d,r.morphTargetDictionary=f,r.morphTargetInfluences=m}}function zc(i,e,t){if(i.getComponent)return i.getComponent(e,t);{let n=i.array[e*i.itemSize+t];return i.normalized&&(n=Ce.denormalize(n,i.array)),n}}function og(i,e,t,n){i.setComponent?i.setComponent(e,t,n):(i.normalized&&(n=Ce.normalize(n,i.array)),i.array[e*i.itemSize+t]=n)}function _b(i){var e;let t=xb(i),n=new Set;for(let u of t)n.has(u.geometry)&&(u.geometry=bb(u.geometry)),n.add(u.geometry);let s=new Map;for(let u of n){let d=u.getAttribute("skinIndex"),f=(e=s.get(d))!=null?e:new Map;s.set(d,f);let m=u.getAttribute("skinWeight"),_=vb(d,m);f.set(m,_)}let r=new Map;for(let u of t){let d=yb(u,s);r.set(u,d)}let o=[];for(let[u,d]of r){let f=!1;for(let m of o)if(Mb(d,m.boneInverseMap)){f=!0,m.meshes.add(u);for(let[g,p]of d)m.boneInverseMap.set(g,p);break}f||o.push({boneInverseMap:d,meshes:new Set([u])})}let a=new Map,l=new kd,c=new kd,h=new kd;for(let u of o){let{boneInverseMap:d,meshes:f}=u,m=Array.from(d.keys()),_=Array.from(d.values()),g=new yn(m,_),p=c.getOrCreate(g);for(let v of f){let T=v.geometry.getAttribute("skinIndex"),E=l.getOrCreate(T),S=v.skeleton.bones,M=S.map(I=>h.getOrCreate(I)).join(","),x=`${E};${p};${M}`,y=a.get(x);y==null&&(y=T.clone(),Eb(y,S,m),a.set(x,y)),v.geometry.setAttribute("skinIndex",y)}for(let v of f)v.bind(g,new Me)}}function xb(i){let e=new Set;return i.traverse(t=>{if(!t.isSkinnedMesh)return;let n=t;e.add(n)}),e}function vb(i,e){let t=new Set;for(let n=0;n<i.count;n++)for(let s=0;s<i.itemSize;s++){let r=zc(i,n,s);zc(e,n,s)!==0&&t.add(r)}return t}function yb(i,e){let t=new Map,n=i.skeleton,s=i.geometry,r=s.getAttribute("skinIndex"),o=s.getAttribute("skinWeight"),a=e.get(r),l=a?.get(o);if(!l)throw new Error("Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.");for(let c of l)t.set(n.bones[c],n.boneInverses[c]);return t}function Mb(i,e){for(let[t,n]of i.entries()){let s=e.get(t);if(s!=null&&!Sb(n,s))return!1}return!0}function Eb(i,e,t){let n=new Map;for(let r of e)n.set(r,n.size);let s=new Map;for(let[r,o]of t.entries()){let a=n.get(o);s.set(a,r)}for(let r=0;r<i.count;r++)for(let o=0;o<i.itemSize;o++){let a=zc(i,r,o),l=s.get(a);og(i,r,o,l)}i.needsUpdate=!0}function Sb(i,e,t){if(t=t||1e-4,i.elements.length!=e.elements.length)return!1;for(let n=0,s=i.elements.length;n<s;n++)if(Math.abs(i.elements[n]-e.elements[n])>t)return!1;return!0}var kd=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(i){return this._objectIndexMap.get(i)}getOrCreate(i){let e=this._objectIndexMap.get(i);return e==null&&(e=this._index,this._objectIndexMap.set(i,e),this._index++),e}};function bb(i){var e,t,n,s;let r=new Be;r.name=i.name,r.setIndex(i.index);for(let[o,a]of Object.entries(i.attributes))r.setAttribute(o,a);for(let[o,a]of Object.entries(i.morphAttributes)){let l=o;r.morphAttributes[l]=a.concat()}r.morphTargetsRelative=i.morphTargetsRelative,r.groups=[];for(let o of i.groups)r.addGroup(o.start,o.count,o.materialIndex);return r.boundingSphere=(t=(e=i.boundingSphere)==null?void 0:e.clone())!=null?t:null,r.boundingBox=(s=(n=i.boundingBox)==null?void 0:n.clone())!=null?s:null,r.drawRange.start=i.drawRange.start,r.drawRange.count=i.drawRange.count,r.userData=i.userData,r}function D0(i){if(Object.values(i).forEach(e=>{e?.isTexture&&e.dispose()}),i.isShaderMaterial){let e=i.uniforms;e&&Object.values(e).forEach(t=>{let n=t.value;n?.isTexture&&n.dispose()})}i.dispose()}function wb(i){let e=i.geometry;e&&e.dispose();let t=i.skeleton;t&&t.dispose();let n=i.material;n&&(Array.isArray(n)?n.forEach(s=>D0(s)):n&&D0(n))}function Tb(i){i.traverse(wb)}function Ab(i,e){var t,n;console.warn("VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.");let s=(t=e?.experimentalSameBoneCounts)!=null?t:!1,r=[];i.traverse(l=>{l.type==="SkinnedMesh"&&r.push(l)});let o=new Map,a=0;for(let l of r){let h=l.geometry.getAttribute("skinIndex");if(o.has(h))continue;let u=new Map,d=new Map;for(let f=0;f<h.count;f++)for(let m=0;m<h.itemSize;m++){let _=zc(h,f,m),g=u.get(_);g==null&&(g=u.size,u.set(_,g),d.set(g,_)),og(h,f,m,g)}h.needsUpdate=!0,o.set(h,d),a=Math.max(a,u.size)}for(let l of r){let h=l.geometry.getAttribute("skinIndex"),u=o.get(h),d=[],f=[],m=s?a:u.size;for(let g=0;g<m;g++){let p=(n=u.get(g))!=null?n:0;d.push(l.skeleton.bones[p]),f.push(l.skeleton.boneInverses[p])}let _=new yn(d,f);l.bind(_,new Me)}}function Rb(i,e){let t=i.position.count,n=new Array(t),s=0,r=e.array;for(let o=0;o<r.length;o++){let a=r[o];n[a]||(n[a]=!0,s++)}return{isVertexUsed:n,vertexCount:t,verticesUsed:s}}function Cb(i){let e=[],t=[],n=0;for(let s=0;s<i.length;s++)if(i[s]){let r=n++;e[s]=r,t[r]=s}return{originalIndexNewIndexMap:e,newIndexOriginalIndexMap:t}}function Pb(i,e){var t,n,s,r;e.name=i.name,e.morphTargetsRelative=i.morphTargetsRelative,i.groups.forEach(o=>{e.addGroup(o.start,o.count,o.materialIndex)}),e.boundingBox=(n=(t=i.boundingBox)==null?void 0:t.clone())!=null?n:null,e.boundingSphere=(r=(s=i.boundingSphere)==null?void 0:s.clone())!=null?r:null,e.setDrawRange(i.drawRange.start,i.drawRange.count),e.userData=i.userData}function Ib(i,e,t){let n=e.array,s=new n.constructor(n.length);for(let r=0;r<n.length;r++){let o=n[r];s[r]=t[o]}i.setIndex(new Ue(s,e.itemSize,e.normalized))}function Gc(i,e,t){let n=i.constructor,s=new n(e.length*t),r=!0;for(let o=0;o<e.length;o++){let l=e[o]*t,c=o*t;for(let h=0;h<t;h++){let u=i[l+h];s[c+h]=u,r=r&&u===0}}return[s,r]}function Lb(i){var e;let t=new Map,n=[];for(let[s,r]of Object.entries(i))if(r.isInterleavedBufferAttribute){let o=r,a=o.data,l=(e=t.get(a))!=null?e:[];t.set(a,l),l.push([s,o])}else{let o=r;n.push([s,o])}return[t,n]}function Nb(i,e,t){let[n,s]=Lb(e);for(let[r,o]of n){let a=r.array,{stride:l}=r,[c,h]=Gc(a,t,l),u=new xi(c,l);u.setUsage(r.usage);for(let[d,f]of o){let{itemSize:m,offset:_,normalized:g}=f,p=new ti(u,m,_,g);i.setAttribute(d,p)}}for(let[r,o]of s){let a=o.array,{itemSize:l,normalized:c}=o,[h,u]=Gc(a,t,l);i.setAttribute(r,new Ue(h,l,c))}}function Ub(i){var e;let t=new Map,n=[];for(let[s,r]of Object.entries(i)){let o=s;for(let a=0;a<r.length;a++){let l=r[a];if(l.isInterleavedBufferAttribute){let c=l,h=c.data,u=(e=t.get(h))!=null?e:[];t.set(h,u),u.push([o,a,c])}else{let c=l;n.push([o,a,c])}}}return[t,n]}function Db(i,e,t){var n,s;let r=!0,[o,a]=Ub(e),l={};for(let[h,u]of o){let d=h.array,{stride:f}=h,[m,_]=Gc(d,t,f);r=r&&_;let g=new xi(m,f);g.setUsage(h.usage);for(let[p,v,T]of u){let{itemSize:E,offset:S,normalized:M}=T,x=new ti(g,E,S,M);(n=l[p])!=null||(l[p]=[]),l[p][v]=x}}for(let[h,u,d]of a){let f=d,m=f.array,{itemSize:_,normalized:g}=f,[p,v]=Gc(m,t,_);r=r&&v,(s=l[h])!=null||(l[h]=[]),l[h][u]=new Ue(p,_,g)}let c=i.morphTargetsRelative&&r;i.morphAttributes=c?{}:l}function Ob(i){let e=new Map;i.traverse(t=>{if(!t.isMesh)return;let n=t,s=n.geometry,r=s.index;if(r==null)return;let o=e.get(s);if(o!=null){n.geometry=o;return}let{isVertexUsed:a,vertexCount:l,verticesUsed:c}=Rb(s.attributes,r);if(c===l)return;let{originalIndexNewIndexMap:h,newIndexOriginalIndexMap:u}=Cb(a),d=new Be;Pb(s,d),e.set(s,d),Ib(d,r,h),Nb(d,s.attributes,u),Db(d,s.morphAttributes,u),n.geometry=d}),Array.from(e.keys()).forEach(t=>{t.dispose()})}function Fb(i){var e;((e=i.meta)==null?void 0:e.metaVersion)==="0"&&(i.scene.rotation.y=Math.PI)}var ai=class{constructor(){}};ai.combineMorphs=gb;ai.combineSkeletons=_b;ai.deepDispose=Tb;ai.removeUnnecessaryJoints=Ab;ai.removeUnnecessaryVertices=Ob;ai.rotateVRM0=Fb;var ag=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),jn=(i,e,t)=>new Promise((n,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?n(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(i,e)).next())}),lg=class extends ht{constructor(i){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${i}`,this.expressionName=i,this.type="VRMExpression",this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.outputWeight?1:0:this.overrideBlink==="blend"?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.outputWeight?1:0:this.overrideLookAt==="blend"?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.outputWeight?1:0:this.overrideMouth==="blend"?this.outputWeight:0}get outputWeight(){return this.isBinary?this.weight>.5?1:0:this.weight}addBind(i){this._binds.push(i)}deleteBind(i){let e=this._binds.indexOf(i);e>=0&&this._binds.splice(e,1)}applyWeight(i){var e;let t=this.outputWeight;t*=(e=i?.multiplier)!=null?e:1,this.isBinary&&t<1&&(t=0),this._binds.forEach(n=>n.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(i=>i.clearAppliedWeight())}};function Bb(i,e,t){var n,s;let r=i.parser.json,o=(n=r.nodes)==null?void 0:n[e];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;let a=o.mesh;if(a==null)return null;let l=(s=r.meshes)==null?void 0:s[a];if(l==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;let c=l.primitives.length,h=[];return t.traverse(u=>{h.length<c&&u.isMesh&&h.push(u)}),h}function cg(i,e){return jn(this,null,function*(){let t=yield i.parser.getDependency("node",e);return Bb(i,e,t)})}var Xc={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};function kb(i){return Math.max(Math.min(i,1),0)}var hg=class Eg{constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(Xc));return Object.entries(this._expressionMap).forEach(([n,s])=>{t.has(n)&&(e[n]=s)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(Xc));return Object.entries(this._expressionMap).forEach(([n,s])=>{t.has(n)||(e[n]=s)}),e}copy(e){return this._expressions.concat().forEach(n=>{this.unregisterExpression(n)}),e._expressions.forEach(n=>{this.registerExpression(n)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new Eg().copy(this)}getExpression(e){var t;return(t=this._expressionMap[e])!=null?t:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);if(t===-1){console.warn("VRMExpressionManager: The specified expressions is not registered");return}this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){var t;let n=this.getExpression(e);return(t=n?.weight)!=null?t:null}setValue(e,t){let n=this.getExpression(e);n&&(n.weight=kb(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(t=>{t.clearAppliedWeight()}),this._expressions.forEach(t=>{let n=1,s=t.expressionName;this.blinkExpressionNames.indexOf(s)!==-1&&(n*=e.blink),this.lookAtExpressionNames.indexOf(s)!==-1&&(n*=e.lookAt),this.mouthExpressionNames.indexOf(s)!==-1&&(n*=e.mouth),t.applyWeight({multiplier:n})})}_calculateWeightMultipliers(){let e=1,t=1,n=1;return this._expressions.forEach(s=>{e-=s.overrideBlinkAmount,t-=s.overrideLookAtAmount,n-=s.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),n=Math.max(0,n),{blink:e,lookAt:t,mouth:n}}},ma={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},Hb={_Color:ma.Color,_EmissionColor:ma.EmissionColor,_ShadeColor:ma.ShadeColor,_RimColor:ma.RimColor,_OutlineColor:ma.OutlineColor},Vb=new ee,Sg=class bg{constructor({material:e,type:t,targetValue:n,targetAlpha:s}){this.material=e,this.type=t,this.targetValue=n,this.targetAlpha=s??1;let r=this._initColorBindState(),o=this._initAlphaBindState();this._state={color:r,alpha:o}}applyWeight(e){let{color:t,alpha:n}=this._state;if(t!=null){let{propertyName:s,deltaValue:r}=t,o=this.material[s];o?.add(Vb.copy(r).multiplyScalar(e))}if(n!=null){let{propertyName:s,deltaValue:r}=n;this.material[s]!=null&&(this.material[s]+=r*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:n,initialValue:s}=e,r=this.material[n];r?.copy(s)}if(t!=null){let{propertyName:n,initialValue:s}=t;this.material[n]!=null&&(this.material[n]=s)}}_initColorBindState(){var e,t,n;let{material:s,type:r,targetValue:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[0])!=null?t:null;if(l==null)return console.warn(`Tried to add a material color bind to the material ${(n=s.name)!=null?n:"(no name)"}, the type ${r} but the material or the type is not supported.`),null;let h=s[l].clone(),u=new ee(o.r-h.r,o.g-h.g,o.b-h.b);return{propertyName:l,initialValue:h,deltaValue:u}}_initAlphaBindState(){var e,t,n;let{material:s,type:r,targetAlpha:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a?.[r])==null?void 0:e[1])!=null?t:null;if(l==null&&o!==1)return console.warn(`Tried to add a material alpha bind to the material ${(n=s.name)!=null?n:"(no name)"}, the type ${r} but the material or the type does not support alpha.`),null;if(l==null)return null;let c=s[l],h=o-c;return{propertyName:l,initialValue:c,deltaValue:h}}_getPropertyNameMap(){var e,t;return(t=(e=Object.entries(bg._propertyNameMapMap).find(([n])=>this.material[n]===!0))==null?void 0:e[1])!=null?t:null}};Sg._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};var ug=Sg,dg=class{constructor({primitives:i,index:e,weight:t}){this.primitives=i,this.index=e,this.weight=t}applyWeight(i){this.primitives.forEach(e=>{var t;((t=e.morphTargetInfluences)==null?void 0:t[this.index])!=null&&(e.morphTargetInfluences[this.index]+=this.weight*i)})}clearAppliedWeight(){this.primitives.forEach(i=>{var e;((e=i.morphTargetInfluences)==null?void 0:e[this.index])!=null&&(i.morphTargetInfluences[this.index]=0)})}},fg=new ve,wg=class Tg{constructor({material:e,scale:t,offset:n}){var s,r;this.material=e,this.scale=t,this.offset=n;let o=(s=Object.entries(Tg._propertyNamesMap).find(([a])=>e[a]===!0))==null?void 0:s[1];o==null?(console.warn(`Tried to add a texture transform bind to the material ${(r=e.name)!=null?r:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],o.forEach(a=>{var l;let c=(l=e[a])==null?void 0:l.clone();if(!c)return null;e[a]=c;let h=c.offset.clone(),u=c.repeat.clone(),d=n.clone().sub(h),f=t.clone().sub(u);this._properties.push({name:a,initialOffset:h,deltaOffset:d,initialScale:u,deltaScale:f})}))}applyWeight(e){this._properties.forEach(t=>{let n=this.material[t.name];n!==void 0&&(n.offset.add(fg.copy(t.deltaOffset).multiplyScalar(e)),n.repeat.add(fg.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};wg._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};var pg=wg,zb=new Set(["1.0","1.0-beta"]),Gb=class Ag{get name(){return"VRMExpressionLoaderPlugin"}constructor(e,t){var n;this.parser=e,this.migrateV0Surprised=(n=t?.migrateV0Surprised)!=null?n:!1}afterRoot(e){return jn(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return jn(this,null,function*(){let t=yield this._v1Import(e);if(t)return t;let n=yield this._v0Import(e);return n||null})}_v1Import(e){return jn(this,null,function*(){var t,n;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(n=s.extensions)==null?void 0:n.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!zb.has(a))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.expressions;if(!l)return null;let c=new Set(Object.values(Xc)),h=new Map;l.preset!=null&&Object.entries(l.preset).forEach(([d,f])=>{if(f!=null){if(!c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${d}" detected. Ignoring the expression`);return}h.set(d,f)}}),l.custom!=null&&Object.entries(l.custom).forEach(([d,f])=>{if(c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${d}". Ignoring the expression`);return}h.set(d,f)});let u=new hg;return yield Promise.all(Array.from(h.entries()).map(d=>jn(this,[d],function*([f,m]){var _,g,p,v,T,E,S;let M=new lg(f);if(e.scene.add(M),M.isBinary=(_=m.isBinary)!=null?_:!1,M.overrideBlink=(g=m.overrideBlink)!=null?g:"none",M.overrideLookAt=(p=m.overrideLookAt)!=null?p:"none",M.overrideMouth=(v=m.overrideMouth)!=null?v:"none",(T=m.morphTargetBinds)==null||T.forEach(x=>jn(this,null,function*(){var y;if(x.node===void 0||x.index===void 0)return;let I=yield cg(e,x.node),C=x.index;if(!I.every(L=>Array.isArray(L.morphTargetInfluences)&&C<L.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${m.name} attempts to index morph #${C} but not found.`);return}M.addBind(new dg({primitives:I,index:C,weight:(y=x.weight)!=null?y:1}))})),m.materialColorBinds||m.textureTransformBinds){let x=[];e.scene.traverse(y=>{let I=y.material;I&&(Array.isArray(I)?x.push(...I):x.push(I))}),(E=m.materialColorBinds)==null||E.forEach(y=>jn(this,null,function*(){x.filter(C=>{var L;let F=(L=this.parser.associations.get(C))==null?void 0:L.materials;return y.material===F}).forEach(C=>{M.addBind(new ug({material:C,type:y.type,targetValue:new ee().fromArray(y.targetValue),targetAlpha:y.targetValue[3]}))})})),(S=m.textureTransformBinds)==null||S.forEach(y=>jn(this,null,function*(){x.filter(C=>{var L;let F=(L=this.parser.associations.get(C))==null?void 0:L.materials;return y.material===F}).forEach(C=>{var L,F;M.addBind(new pg({material:C,offset:new ve().fromArray((L=y.offset)!=null?L:[0,0]),scale:new ve().fromArray((F=y.scale)!=null?F:[1,1])}))})}))}u.registerExpression(M)}))),u})}_v0Import(e){return jn(this,null,function*(){var t;let n=this.parser.json,s=(t=n.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.blendShapeMaster;if(!r)return null;let o=new hg,a=r.blendShapeGroups;if(!a)return o;let l=new Set;return yield Promise.all(a.map(c=>jn(this,null,function*(){var h,u;let d=c.presetName,f=d!=null&&Ag.v0v1PresetNameMap[d]||null;this.migrateV0Surprised&&d==="unknown"&&((h=c.name)==null?void 0:h.toLowerCase())==="surprised"&&(f="surprised");let m=f??c.name;if(m==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(l.has(m)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${d} has duplicated entries. Ignoring the expression`);return}l.add(m);let _=new lg(m);e.scene.add(_),_.isBinary=(u=c.isBinary)!=null?u:!1,c.binds&&c.binds.forEach(p=>jn(this,null,function*(){var v;if(p.mesh===void 0||p.index===void 0)return;let T=[];if((v=n.nodes)==null||v.forEach((S,M)=>{S.mesh===p.mesh&&T.push(M)}),T.length===0){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to bind a morph target to the mesh #${p.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}let E=p.index;yield Promise.all(T.map(S=>jn(this,null,function*(){var M;let x=yield cg(e,S);if(!x.every(y=>Array.isArray(y.morphTargetInfluences)&&E<y.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to index ${E}th morph but not found.`);return}_.addBind(new dg({primitives:x,index:E,weight:.01*((M=p.weight)!=null?M:100)}))})))}));let g=c.materialValues;g&&g.length!==0&&g.forEach(p=>{if(p.materialName===void 0||p.propertyName===void 0||p.targetValue===void 0)return;let v=[];e.scene.traverse(E=>{if(E.material){let S=E.material;Array.isArray(S)?v.push(...S.filter(M=>(M.name===p.materialName||M.name===p.materialName+" (Outline)")&&v.indexOf(M)===-1)):S.name===p.materialName&&v.indexOf(S)===-1&&v.push(S)}});let T=p.propertyName;v.forEach(E=>{if(T==="_MainTex_ST"){let M=new ve(p.targetValue[0],p.targetValue[1]),x=new ve(p.targetValue[2],p.targetValue[3]);x.y=1-x.y-M.y,_.addBind(new pg({material:E,scale:M,offset:x}));return}let S=Hb[T];if(S){_.addBind(new ug({material:E,type:S,targetValue:new ee().fromArray(p.targetValue),targetAlpha:p.targetValue[3]}));return}console.warn(T+" is not supported")})}),o.registerExpression(_)}))),o})}};Gb.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};var Rg=class ao{constructor(e,t){this._firstPersonOnlyLayer=ao.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=ao.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=t}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(t=>({meshes:t.meshes.concat(),type:t.type})),this}clone(){return new ao(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=ao.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:t=ao.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=t,this.meshAnnotations.forEach(n=>{n.meshes.forEach(s=>{n.type==="firstPersonOnly"?(s.layers.set(this._firstPersonOnlyLayer),s.traverse(r=>r.layers.set(this._firstPersonOnlyLayer))):n.type==="thirdPersonOnly"?(s.layers.set(this._thirdPersonOnlyLayer),s.traverse(r=>r.layers.set(this._thirdPersonOnlyLayer))):n.type==="auto"&&this._createHeadlessModel(s)})}),this._initializedLayers=!0)}_excludeTriangles(e,t,n,s){let r=0;if(t!=null&&t.length>0)for(let o=0;o<e.length;o+=3){let a=e[o],l=e[o+1],c=e[o+2],h=t[a],u=n[a];if(h[0]>0&&s.includes(u[0])||h[1]>0&&s.includes(u[1])||h[2]>0&&s.includes(u[2])||h[3]>0&&s.includes(u[3]))continue;let d=t[l],f=n[l];if(d[0]>0&&s.includes(f[0])||d[1]>0&&s.includes(f[1])||d[2]>0&&s.includes(f[2])||d[3]>0&&s.includes(f[3]))continue;let m=t[c],_=n[c];m[0]>0&&s.includes(_[0])||m[1]>0&&s.includes(_[1])||m[2]>0&&s.includes(_[2])||m[3]>0&&s.includes(_[3])||(e[r++]=a,e[r++]=l,e[r++]=c)}return r}_createErasedMesh(e,t){let n=new qi(e.geometry.clone(),e.material);n.name=`${e.name}(erase)`,n.frustumCulled=e.frustumCulled,n.morphTargetInfluences=e.morphTargetInfluences,n.layers.set(this._firstPersonOnlyLayer);let s=n.geometry,r=s.getAttribute("skinIndex"),o=r instanceof ts?[]:r.array,a=[];for(let _=0;_<o.length;_+=4)a.push([o[_],o[_+1],o[_+2],o[_+3]]);let l=s.getAttribute("skinWeight"),c=l instanceof ts?[]:l.array,h=[];for(let _=0;_<c.length;_+=4)h.push([c[_],c[_+1],c[_+2],c[_+3]]);let u=s.getIndex();if(!u)throw new Error("The geometry doesn't have an index buffer");let d=Array.from(u.array),f=this._excludeTriangles(d,h,a,t),m=[];for(let _=0;_<f;_++)m[_]=d[_];return s.setIndex(m),e.onBeforeRender&&(n.onBeforeRender=e.onBeforeRender),n.bind(new yn(e.skeleton.bones,e.skeleton.boneInverses),new Me),n}_createHeadlessModelForSkinnedMesh(e,t){let n=[];if(t.skeleton.bones.forEach((r,o)=>{this._isEraseTarget(r)&&n.push(o)}),!n.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let s=this._createErasedMesh(t,n);e.add(s)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer));else{let t=new ot;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(n=>n.type==="SkinnedMesh").forEach(n=>{let s=n;this._createHeadlessModelForSkinnedMesh(t,s)})}else if(e.type==="SkinnedMesh"){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}};Rg.DEFAULT_FIRSTPERSON_ONLY_LAYER=9;Rg.DEFAULT_THIRDPERSON_ONLY_LAYER=10;var U2=new A,D2=new A,O2=new K,mg={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck",leftEye:"head",rightEye:"head",jaw:"head",leftUpperLeg:"hips",leftLowerLeg:"leftUpperLeg",leftFoot:"leftLowerLeg",leftToes:"leftFoot",rightUpperLeg:"hips",rightLowerLeg:"rightUpperLeg",rightFoot:"rightLowerLeg",rightToes:"rightFoot",leftShoulder:"upperChest",leftUpperArm:"leftShoulder",leftLowerArm:"leftUpperArm",leftHand:"leftLowerArm",rightShoulder:"upperChest",rightUpperArm:"rightShoulder",rightLowerArm:"rightUpperArm",rightHand:"rightLowerArm",leftThumbMetacarpal:"leftHand",leftThumbProximal:"leftThumbMetacarpal",leftThumbDistal:"leftThumbProximal",leftIndexProximal:"leftHand",leftIndexIntermediate:"leftIndexProximal",leftIndexDistal:"leftIndexIntermediate",leftMiddleProximal:"leftHand",leftMiddleIntermediate:"leftMiddleProximal",leftMiddleDistal:"leftMiddleIntermediate",leftRingProximal:"leftHand",leftRingIntermediate:"leftRingProximal",leftRingDistal:"leftRingIntermediate",leftLittleProximal:"leftHand",leftLittleIntermediate:"leftLittleProximal",leftLittleDistal:"leftLittleIntermediate",rightThumbMetacarpal:"rightHand",rightThumbProximal:"rightThumbMetacarpal",rightThumbDistal:"rightThumbProximal",rightIndexProximal:"rightHand",rightIndexIntermediate:"rightIndexProximal",rightIndexDistal:"rightIndexIntermediate",rightMiddleProximal:"rightHand",rightMiddleIntermediate:"rightMiddleProximal",rightMiddleDistal:"rightMiddleIntermediate",rightRingProximal:"rightHand",rightRingIntermediate:"rightRingProximal",rightRingDistal:"rightRingIntermediate",rightLittleProximal:"rightHand",rightLittleIntermediate:"rightLittleProximal",rightLittleDistal:"rightLittleIntermediate"},F2=new A,B2=new K,k2=new A,H2=new K,V2=new Me,z2=new A,G2=new K,W2=new K,X2=new A,q2=new A,gg=Math.sqrt(2)/2,Y2=new K(0,0,-gg,gg),j2=new A(0,1,0),Wb=new A,Xb=new A;function Qd(i,e){return i.matrixWorld.decompose(Wb,e,Xb),e}function Wc(i){return[Math.atan2(-i.z,i.x),Math.atan2(i.y,Math.sqrt(i.x*i.x+i.z*i.z))]}function _g(i){let e=Math.round(i/2/Math.PI);return i-2*Math.PI*e}var xg=new A(0,0,1),qb=new A,Yb=new A,jb=new A,$b=new K,Zd=new K,vg=new K,Zb=new K,Jd=new mt,Jb=class Cg{constructor(e,t){this.offsetFromHeadBone=new A,this.autoUpdate=!0,this.faceFront=new A(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new K)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new mt)}getEuler(e){return e.set(Ce.DEG2RAD*this._pitch,Ce.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new Cg(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){let t=this.humanoid.getRawBoneNode("head");return Qd(t,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(xg)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,n]=Wc(this.faceFront);return Jd.set(0,.5*Math.PI+t,n,"YZX"),e.setFromEuler(Jd).premultiply(Zb.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(Zd),this.getFaceFrontQuaternion(vg),e.copy(xg).applyQuaternion(Zd).applyQuaternion(vg).applyEuler(this.getEuler(Jd))}lookAt(e){let t=$b.copy(this._restHeadWorldQuaternion).multiply(this.getLookAtWorldQuaternion(Zd).invert()),n=this.getLookAtWorldPosition(Yb),s=jb.copy(e).sub(n).applyQuaternion(t).normalize(),[r,o]=Wc(this.faceFront),[a,l]=Wc(s),c=_g(a-r),h=_g(o-l);this._yaw=Ce.RAD2DEG*c,this._pitch=Ce.RAD2DEG*h,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(qb)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};Jb.EULER_ORDER="YXZ";var Kb=new A(0,0,1),Ni=new K,oo=new K,Yn=new mt(0,0,0,"YXZ"),Qb=class{constructor(i,e,t,n,s){this.humanoid=i,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=n,this.rangeMapVerticalUp=s,this.faceFront=new A(0,0,1),this._restQuatLeftEye=new K,this._restQuatRightEye=new K,this._restLeftEyeParentWorldQuat=new K,this._restRightEyeParentWorldQuat=new K;let r=this.humanoid.getRawBoneNode("leftEye"),o=this.humanoid.getRawBoneNode("rightEye");r&&(this._restQuatLeftEye.copy(r.quaternion),Qd(r.parent,this._restLeftEyeParentWorldQuat)),o&&(this._restQuatRightEye.copy(o.quaternion),Qd(o.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(i,e){let t=this.humanoid.getRawBoneNode("leftEye"),n=this.humanoid.getRawBoneNode("rightEye"),s=this.humanoid.getNormalizedBoneNode("leftEye"),r=this.humanoid.getNormalizedBoneNode("rightEye");t&&(e<0?Yn.x=-Ce.DEG2RAD*this.rangeMapVerticalDown.map(-e):Yn.x=Ce.DEG2RAD*this.rangeMapVerticalUp.map(e),i<0?Yn.y=-Ce.DEG2RAD*this.rangeMapHorizontalInner.map(-i):Yn.y=Ce.DEG2RAD*this.rangeMapHorizontalOuter.map(i),Ni.setFromEuler(Yn),this._getWorldFaceFrontQuat(oo),s.quaternion.copy(oo).multiply(Ni).multiply(oo.invert()),Ni.copy(this._restLeftEyeParentWorldQuat),t.quaternion.copy(s.quaternion).multiply(Ni).premultiply(Ni.invert()).multiply(this._restQuatLeftEye)),n&&(e<0?Yn.x=-Ce.DEG2RAD*this.rangeMapVerticalDown.map(-e):Yn.x=Ce.DEG2RAD*this.rangeMapVerticalUp.map(e),i<0?Yn.y=-Ce.DEG2RAD*this.rangeMapHorizontalOuter.map(-i):Yn.y=Ce.DEG2RAD*this.rangeMapHorizontalInner.map(i),Ni.setFromEuler(Yn),this._getWorldFaceFrontQuat(oo),r.quaternion.copy(oo).multiply(Ni).multiply(oo.invert()),Ni.copy(this._restRightEyeParentWorldQuat),n.quaternion.copy(r.quaternion).multiply(Ni).premultiply(Ni.invert()).multiply(this._restQuatRightEye))}lookAt(i){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=Ce.RAD2DEG*i.y,t=Ce.RAD2DEG*i.x;this.applyYawPitch(e,t)}_getWorldFaceFrontQuat(i){if(this.faceFront.distanceToSquared(Kb)<.01)return i.identity();let[e,t]=Wc(this.faceFront);return Yn.set(0,.5*Math.PI+e,t,"YZX"),i.setFromEuler(Yn)}};Qb.type="bone";var ew=class{constructor(i,e,t,n,s){this.expressions=i,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=n,this.rangeMapVerticalUp=s}applyYawPitch(i,e){e<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-e))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(e))),i<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-i))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(i)))}lookAt(i){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=Ce.RAD2DEG*i.y,t=Ce.RAD2DEG*i.x;this.applyYawPitch(e,t)}};ew.type="expression";var $2=180/Math.PI;var tw=class{constructor(){this.duration=0,this.restHipsPosition=new A,this.humanoidTracks={translation:new Map,rotation:new Map},this.expressionTracks={preset:new Map,custom:new Map},this.lookAtTrack=null}};function yg(i,e){let t=i.length,n=[],s=[],r=0;for(let o=0;o<t;o++){let a=i[o];r<=0&&(r=e,s=[],n.push(s)),s.push(a),r--}return n}var nw=new Me,ga=new A,Kd=new K,Mg=new K,iw=new K,sw=new Set(["1.0","1.0-draft"]),rw=new Set(Object.values(Xc)),Pg=class{constructor(i){this.parser=i}get name(){return"VRMC_vrm_animation"}afterRoot(i){return ag(this,null,function*(){var e,t,n;let s=i.parser.json,r=s.extensionsUsed;if(r==null||r.indexOf(this.name)==-1)return;let o=(e=s.extensions)==null?void 0:e[this.name];if(o==null)return;let a=o.specVersion;if(a==null)console.warn("VRMAnimationLoaderPlugin: specVersion of the VRMA is not defined. Consider updating the animation file. Assuming the spec version is 1.0.");else{if(!sw.has(a)){console.warn(`VRMAnimationLoaderPlugin: Unknown VRMC_vrm_animation spec version: ${a}`);return}a==="1.0-draft"&&console.warn("VRMAnimationLoaderPlugin: Using a draft spec version: 1.0-draft. Some behaviors may be different. Consider updating the animation file.")}let l=this._createNodeMap(o),c=yield this._createBoneWorldMatrixMap(i,o),h=(n=(t=o.humanoid)==null?void 0:t.humanBones.hips)==null?void 0:n.node,u=h!=null?yield i.parser.getDependency("node",h):null,d=new A;u?.getWorldPosition(d),d.y<.001&&console.warn("VRMAnimationLoaderPlugin: The loaded VRM Animation might violate the VRM T-pose (The y component of the rest hips position is approximately zero or below.)");let m=i.animations.map((_,g)=>{let p=s.animations[g],v=this._parseAnimation(_,p,l,c);return v.restHipsPosition=d,v});i.userData.vrmAnimations=m})}_createNodeMap(i){var e,t,n,s,r;let o=new Map,a=new Map,l=(e=i.humanoid)==null?void 0:e.humanBones;l&&Object.entries(l).forEach(([d,f])=>{let m=f?.node;m!=null&&o.set(m,d)});let c=(t=i.expressions)==null?void 0:t.preset;c&&Object.entries(c).forEach(([d,f])=>{let m=f?.node;m!=null&&a.set(m,d)});let h=(n=i.expressions)==null?void 0:n.custom;h&&Object.entries(h).forEach(([d,f])=>{let{node:m}=f;a.set(m,d)});let u=(r=(s=i.lookAt)==null?void 0:s.node)!=null?r:null;return{humanoidIndexToName:o,expressionsIndexToName:a,lookAtIndex:u}}_createBoneWorldMatrixMap(i,e){return ag(this,null,function*(){var t,n;i.scene.updateWorldMatrix(!1,!0);let s=yield i.parser.getDependencies("node"),r=new Map;if(e.humanoid==null)return r;for(let[o,a]of Object.entries(e.humanoid.humanBones)){let l=a?.node;if(l!=null){let c=s[l];r.set(o,c.matrixWorld),o==="hips"&&r.set("hipsParent",(n=(t=c.parent)==null?void 0:t.matrixWorld)!=null?n:nw)}}return r})}_parseAnimation(i,e,t,n){let s=i.tracks,r=e.channels,o=new tw;return o.duration=i.duration,r.forEach((a,l)=>{let{node:c,path:h}=a.target,u=s[l];if(c==null)return;let d=t.humanoidIndexToName.get(c);if(d!=null){let m=mg[d];for(;m!=null&&n.get(m)==null;)m=mg[m];if(m==null&&(m="hipsParent"),h==="translation")if(d!=="hips")console.warn(`The loading animation contains a translation track for ${d}, which is not permitted in the VRMC_vrm_animation spec. ignoring the track`);else{let _=n.get("hipsParent"),g=yg(u.values,3).flatMap(v=>ga.fromArray(v).applyMatrix4(_).toArray()),p=u.clone();p.values=new Float32Array(g),o.humanoidTracks.translation.set(d,p)}else if(h==="rotation"){let _=n.get(d),g=n.get(m);_.decompose(ga,Kd,ga),Kd.invert(),g.decompose(ga,Mg,ga);let p=yg(u.values,4).flatMap(T=>iw.fromArray(T).premultiply(Mg).multiply(Kd).toArray()),v=u.clone();v.values=new Float32Array(p),o.humanoidTracks.rotation.set(d,v)}else throw new Error(`Invalid path "${h}"`);return}let f=t.expressionsIndexToName.get(c);if(f!=null){if(h==="translation"){let m=u.times,_=new Float32Array(u.values.length/3);for(let p=0;p<_.length;p++)_[p]=u.values[3*p];let g=new ii(`${f}.weight`,m,_);g.createInterpolant=u.createInterpolant,rw.has(f)?o.expressionTracks.preset.set(f,g):o.expressionTracks.custom.set(f,g)}else throw new Error(`Invalid path "${h}"`);return}if(c===t.lookAtIndex)if(h==="rotation")o.lookAtTrack=u;else throw new Error(`Invalid path "${h}"`)}),o}};var st=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ot=(i,e,t)=>i+(e-i)*t,Xe=(i,e,t)=>{let n=st((t-i)/(e-i));return n*n*(3-2*n)};var an=(i,e,t,n)=>Ot(i,e,1-Math.exp(-t*n)),te=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},at=i=>{let e=Math.floor(i),t=i-e,n=t*t*(3-2*t);return Ot(te(e),te(e+1),n)*2-1},Ze=(i=0,e=0,t=0)=>new A(i,e,t),ow=new mt,ir=([i,e,t])=>new K().setFromEuler(ow.set(i,e,t,"YXZ")),ef=(Date.now()^1540483477)>>>0;var Xt=()=>{ef=ef+1831565813>>>0;let i=ef;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296},qt=(i,e)=>Ot(i,e,Xt()),lo=(i,e)=>{let t=i.filter(s=>s!==e),n=t.length?t:i;return n[Math.floor(Xt()*n.length)]},nr=class{constructor(e=0,{stiffness:t=60,damping:n=1}={}){Object.assign(this,{value:e,target:e,velocity:0,stiffness:t,damping:n})}step(e){for(let t=Math.min(e,.1);t>0;t-=1/120){let n=Math.min(t,.008333333333333333),s=(this.target-this.value)*this.stiffness-this.velocity*2*this.damping*Math.sqrt(this.stiffness);this.velocity+=s*n,this.value+=this.velocity*n}return this.value}};var Ng=["Index","Middle","Ring","Little"],Ug=["Proximal","Intermediate","Distal"],qc={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){let e=(n,...s)=>s.reduce((r,o)=>(qc[i+o]=r,i+o),n);e("hips","UpperLeg","LowerLeg","Foot","Toes");let t=e("upperChest","Shoulder","UpperArm","LowerArm","Hand");e(t,"ThumbMetacarpal","ThumbProximal","ThumbDistal");for(let n of Ng)e(t,...Ug.map(s=>n+s))}var Yc=Object.keys(qc),Cn=i=>[`${i}Shoulder`,`${i}UpperArm`,`${i}LowerArm`,`${i}Hand`],xa=i=>Yc.filter(e=>e.startsWith(i)&&/Thumb|Index|Middle|Ring|Little/.test(e));function Ig(i,e){let t=e.w<0?-1:1,n=2*Math.atan2(e.x*t,e.w*t),s=new K(-Math.sin(n/2),0,0,Math.cos(n/2)),r=i.endsWith("Hand")?s.multiply(e):e.clone().multiply(s);r.w<0&&r.set(-r.x,-r.y,-r.z,-r.w);let o=Math.hypot(r.y,r.z),a=o>1e-7?2*Math.atan2(o,r.w)/o:2;return[n,r.y*a,r.z*a]}function va(i,[e,t,n]){let s=Math.hypot(t,n),r=s>1e-7?Math.sin(s/2)/s:.5,o=new K(Math.sin(e/2),0,0,Math.cos(e/2)),a=new K(0,t*r,n*r,Math.cos(s/2));return i.endsWith("Hand")?o.multiply(a):a.multiply(o)}var nf=i=>i*Math.PI/180,li={palm:[40,68],back:[36,60],little:[18,32],thumb:[10,20],roll:[80,105]},tf=(i,[e,t])=>{let n=Math.abs(i),s=nf(e),r=nf(t)-s;return n<=s?i:Math.sign(i)*(s+r*(1-Math.exp((s-n)/r)))};function Lg(i,e,t,n){let s=(r,o)=>{let a=r.clone().cross(o).normalize();return new K().setFromRotationMatrix(new Me().makeBasis(r,a.clone().cross(r),a))};return s(t,n).multiply(s(i,e).invert())}var co=class{constructor(e){this.rest=e,this.names=Yc.filter(t=>e[t]),this.parent={};for(let t of this.names){let n=qc[t];for(;n&&!e[n];)n=qc[n];this.parent[t]=n}this.offset={},this.turns={},this.facing={},this.at={};for(let t of this.names){let n=this.parent[t];this.offset[t]=n?e[t].clone().sub(e[n]):Ze(),this.turns[t]=new K,this.facing[t]=new K,this.at[t]=e[t].clone()}this.shift=Ze(),this.length=Object.fromEntries(this.names.map(t=>[t,this.offset[t].length()]))}reset(){for(let e of this.names)this.turns[e].identity();this.shift.set(0,0,0)}add(e,t){!this.turns[e]||!t||this.turns[e].multiply(t.isQuaternion?t:ir(t))}update(e=this.names){for(let t of e)this.place(t)}place(e){let t=this.parent[e];if(!t){this.facing[e].copy(this.turns[e]),this.at[e].copy(this.rest[e]).add(this.shift);return}this.facing[e].copy(this.facing[t]).multiply(this.turns[e]),this.at[e].copy(this.offset[e]).applyQuaternion(this.facing[t]).add(this.at[t])}follow(e,t){return t.clone().sub(this.rest[e]).applyQuaternion(this.facing[e]).add(this.at[e])}face(e,t){this.turns[e].copy(this.facing[this.parent[e]]).invert().multiply(t),this.place(e)}reach([e,t,n],s,r,{along:o,bends:a}){let l=this.at[e],c=this.length[t],h=this.length[n],u=s.clone().sub(l),d=st(u.length(),Math.abs(c-h)+.01,(c+h)*.9995);u.normalize();let f=r.clone().addScaledVector(u,-r.dot(u)).normalize(),m=st((c*c+d*d-h*h)/(2*c*d),-1,1),_=Math.sqrt(1-m*m),g=u.clone().multiplyScalar(m).addScaledVector(f,_),p=u.clone().multiplyScalar(_).addScaledVector(f,-m),v=l.clone().addScaledVector(g,c),T=l.clone().addScaledVector(u,d).sub(v).normalize();this.face(e,Lg(o,a,g,p));let E=o.clone().applyQuaternion(this.facing[e]);this.face(t,new K().setFromUnitVectors(E,T).multiply(this.facing[e])),this.place(n)}arm(e,t,{pole:n,fingers:s,palm:r}){let o=e==="left"?1:-1,a=Ze(o,0,0),[,l,c,h]=Cn(e);this.reach([l,c,h],t,n,{along:a,bends:Ze(0,0,1)}),s?this.turns[h].copy(this.wrist(o,this.facing[c].clone().invert().multiply(Lg(a,Ze(0,-1,0),s.clone().normalize(),r.clone().normalize())))):this.turns[h].identity(),this.place(h)}wrist(e,t){let[n,s,r]=Ig("Hand",t),o=-e*r,a=-e*s;return va("Hand",[tf(n,li.roll),-e*tf(a,a>0?li.thumb:li.little),-e*tf(o,o>0?li.palm:li.back)])}static within(e,t,[n,s,r]){let o=([,a])=>nf(a);return e.endsWith("LowerArm")?[n,-t*st(-t*s,.03,2.7),r]:e.endsWith("Hand")?[st(n,-o(li.roll),o(li.roll)),-t*st(-t*s,-o(li.little),o(li.thumb)),-t*st(-t*r,-o(li.back),o(li.palm))]:[n,s,r]}shove(e,t,n,s=1){let r=e==="left"?1:-1,[,o,a,l]=Cn(e),c={along:Ze(r,0,0),bends:Ze(0,0,1)},h=[o,a].map(v=>this.facing[v].clone()),u=this.at[l].clone(),d=u.clone().sub(this.at[o]).normalize(),f=this.at[a].clone().sub(this.at[o]);f.addScaledVector(d,-f.dot(d)),f.lengthSq()<1e-6&&f.set(r*.3,0,-1),f.normalize(),this.reach([o,a,l],u,f,c);let m=[o,a].map(v=>this.facing[v].clone().invert()),_=u.distanceTo(this.at[o]),g=t.dot(d);u.add(t).addScaledVector(d,-g).sub(this.at[o]).setLength(_+g*s).add(this.at[o]),this.reach([o,a,l],u,n?f.add(n):f,c);let p=[o,a].map((v,T)=>this.facing[v].clone().multiply(m[T]).multiply(h[T]));this.face(o,p[0]),this.face(a,p[1]),this.place(l)}leg(e,t,{out:n=0,knee:s=.1}={}){let r=e==="left"?1:-1,o=["UpperLeg","LowerLeg","Foot"].map(a=>e+a);this.reach(o,t,Ze(r*(s+n*.6),0,1),{along:Ze(0,-1,0),bends:Ze(0,0,-1)}),this.face(o[2],ir([0,r*n,0])),this.turns[`${e}Toes`]&&this.place(`${e}Toes`)}hand(e,{fingers:t,spread:n=.04,thumb:s=[.2,.15,.2]}){let r=e==="left"?1:-1;Ng.forEach((h,u)=>{let d=Array.isArray(t)?t[u]:t,f=Array.isArray(n)?n[u]:n*[1.4,.3,-.8,-1.8][u];Ug.forEach((m,_)=>{let g=`${e}${h}${m}`;this.turns[g]&&this.turns[g].copy(ir([0,_?0:-r*f,-r*d*[1,1.1,.75][_]]))})});let[o,a,l]=s,c={ThumbMetacarpal:[0,r*o,-r*a],ThumbProximal:[0,r*l,-r*l*.25],ThumbDistal:[0,r*l*1.1,0]};for(let[h,u]of Object.entries(c))this.turns[e+h]&&this.turns[e+h].copy(ir(u))}read(e){return Object.fromEntries(e.map(t=>[t,Ig(t,this.turns[t])]))}},_a=class{static landmarks(e,t){let n=(e.leftEye??e.head).y,s=e.leftUpperArm.y;return{heights:[0,e.leftLowerLeg.y,e.hips.y,e.spine.y,(e.chest??e.spine).y,s,e.head.y,n,t],width:e.leftUpperArm.x,size:n}}constructor(e,t){Object.assign(this,{from:e,to:t,wide:t.width/e.width,scale:t.size/e.size})}point([e,t,n]){let{from:{heights:s},to:{heights:r}}=this,o=1;for(;o<s.length-1&&t>s[o];)o+=1;return new A(e*this.wide,Ot(r[o-1],r[o],(t-s[o-1])/(s[o]-s[o-1])),n*this.scale)}};var jc=.02,Pn=48,Dg=["hips","spine","chest","upperChest"],$c=class{constructor(e,t,n){Object.assign(this,{low:e,z:n,rows:Math.ceil((t-e)/jc)+1}),this.reach=new Float32Array(this.rows*Pn)}add({x:e,y:t,z:n}){let s=Math.round((t-this.low)/jc);if(s<0||s>=this.rows)return;let r=Math.round((Math.atan2(e,n-this.z)/(Math.PI*2)+1)*Pn)%Pn,o=s*Pn+r;this.reach[o]=Math.max(this.reach[o],Math.hypot(e,n-this.z))}finish(){let{reach:e,rows:t}=this,n=(r,o)=>e[st(r,0,t-1)*Pn+(o+Pn)%Pn];for(let r=0;r<6;r++){let o=e.slice();for(let a=0;a<t;a++)for(let l=0;l<Pn;l++){if(n(a,l))continue;let c=[n(a,l-1),n(a,l+1),n(a-1,l),n(a+1,l)].filter(Boolean);c.length&&(o[a*Pn+l]=c.reduce((h,u)=>h+u,0)/c.length)}e.set(o)}let s=e.slice();for(let r=0;r<t;r++)for(let o=0;o<Pn;o++)s[r*Pn+o]=n(r,o)*.4+(n(r,o-1)+n(r,o+1)+n(r-1,o)+n(r+1,o))*.15;return e.set(s),this}at(e,t,n){let{reach:s,rows:r}=this,o=st((t-this.low)/jc,0,r-1),a=Math.min(Math.floor(o),r-2),l=(Math.atan2(e,n-this.z)/(Math.PI*2)+1)*Pn,c=Math.floor(l),h=(u,d)=>s[u*Pn+d%Pn];return Ot(Ot(h(a,c),h(a,c+1),l-c),Ot(h(a+1,c),h(a+1,c+1),l-c),o-a)}outside(e,t,n){return Math.hypot(e,n-this.z)-this.at(e,t,n)}probe({x:e,y:t,z:n}){let r=this.outside(e,t,n),o=Ze(this.outside(e+.012,t,n)-this.outside(e-.012,t,n),(this.outside(e,t+.012,n)-this.outside(e,t-.012,n))*.5,this.outside(e,t,n+.012)-this.outside(e,t,n-.012)).divideScalar(2*.012),a=Math.max(.35,o.length());return{far:r/a,out:o.normalize()}}},Zc=class{constructor(e,t){this.rest=t;let n=e.humanoid,s=new Map;for(let d of Object.keys(n.humanBones))s.set(n.getRawBoneNode(d),d);let r=d=>{for(;d&&!s.has(d);)d=d.parent;return s.get(d)??"hips"},o=new Set([...Dg,"leftShoulder","rightShoulder","leftUpperLeg","rightUpperLeg"]);this.trunk=new $c(t.leftLowerLeg.y,t.neck.y,t.spine.z),this.head=new $c(t.head.y-.05,t.head.y+.26,t.head.z+.02);let a={UpperArm:[],LowerArm:[],Hand:[]},l=[Ze(),Ze(),Ze()],c=Ze();e.scene.traverse(d=>{if(!d.isSkinnedMesh)return;let{position:f,skinIndex:m,skinWeight:_}=d.geometry.attributes,{bones:g}=d.skeleton,{index:p}=d.geometry,v=g.map(r),T=new Map,E=M=>{if(T.has(M))return T.get(M);let x=0;for(let C=1;C<4;C++)_.getComponent(M,C)>_.getComponent(M,x)&&(x=C);let y=d.applyBoneTransform(M,Ze().fromBufferAttribute(f,M)).applyMatrix4(d.matrixWorld),I=[v[m.getComponent(M,x)],y];return T.set(M,I),I},S=d.morphTargetInfluences?.length>0;for(let{start:M,count:x,materialIndex:y=0}of d.geometry.groups.length?d.geometry.groups:[{start:0,count:p.count}]){let I=[].concat(d.material)[y];if(!(!I||I.isOutline))for(let C=M;C<M+x;C+=3){let L=[0,1,2].map(k=>E(p.getX(C+k))),F=S?this.head:L.every(([k])=>o.has(k))?this.trunk:null;if(!F){for(let[k,R]of L){let O=/^left(UpperArm|LowerArm|Hand)$/.exec(k)?.[1];O&&a[O].push(R)}continue}L.forEach(([,k],R)=>l[R].copy(k));let D=Math.ceil(Math.max(l[0].distanceTo(l[1]),l[1].distanceTo(l[2]),l[2].distanceTo(l[0]))/(jc*.5));for(let k=0;k<=D;k++)for(let R=0;R<=D-k;R++)F.add(c.copy(l[0]).multiplyScalar(k/D).addScaledVector(l[1],R/D).addScaledVector(l[2],(D-k-R)/D))}}}),this.trunk.finish(),this.head.finish();let h=(d,f,m)=>{let _=m.clone().sub(f),g=_.length(),p=[];_.normalize();for(let v of d){let T=v.clone().sub(f),E=T.dot(_);E>g*.15&&E<g*1.02&&p.push(Math.sqrt(Math.max(0,T.lengthSq()-E*E)))}return p.sort((v,T)=>v-T),p[Math.floor(p.length*.8)]??.03},u=d=>Math.min(d,.028+(d-.028)*.4);this.sleeve={upper:u(h(a.UpperArm,t.leftUpperArm,t.leftLowerArm)),lower:u(h(a.LowerArm,t.leftLowerArm,t.leftHand))}}unbend(e,t){let{rest:n}=this,s=Dg.filter(o=>e.turns[o]),r=o=>t.clone().sub(e.at[o]).applyQuaternion(e.facing[o].clone().invert()).add(n[o]);for(let o=s.length-1;o>0;o--){let a=r(s[o]),l=n[s[o]].y,c=Xe(l-.05,l+.05,a.y);if(c<=0)continue;let h=e.facing[s[o]];return c>=1?[a,h]:[r(s[o-1]).lerp(a,c),e.facing[s[o-1]].clone().slerp(h,c)]}return[r(s[0]),e.facing[s[0]]]}probe(e,t){let{rest:n}=this,{head:s}=e.at;if(t.y>s.y-.02&&t.distanceTo(s)<.35){let l=e.facing.head.clone().invert(),c=t.clone().sub(s).applyQuaternion(l).add(n.head),h=this.head.probe(c);return h.out.applyQuaternion(e.facing.head),h}let[r,o]=this.unbend(e,t);if(r.y>n.neck.y-.01||r.y<n.leftLowerLeg.y)return{far:1,out:Ze(0,0,1)};let a=this.trunk.probe(r);return a.out.applyQuaternion(o),a}};function Og(i,e){let t=i.x*e.x+i.y*e.y+i.z*e.z,n=new K(e.x*t,e.y*t,e.z*t,i.w);return n.lengthSq()<1e-8?n.identity():(n.w<0&&n.set(-n.x,-n.y,-n.z,-n.w),n.normalize())}var Jc=class{constructor(e,t,n){Object.assign(this,{bone:e,follows:n,along:t.position.clone().normalize(),length:t.position.length()}),this.rest=n.quaternion.clone().invert(),this.helpers=[new Yi,new Yi],this.helpers.forEach((s,r)=>{s.name=`${e.name}_twist${r+1}`}),e.add(...this.helpers)}spread(e,t){let{position:n,skinIndex:s,skinWeight:r}=e.geometry.attributes,o=t.bones.indexOf(this.bone),a=this.links.map(h=>t.bones.indexOf(h)),l=new Me().multiplyMatrices(t.boneInverses[o],e.bindMatrix),c=new A;for(let h=0;h<n.count;h++){let u=[0,1,2,3].map(p=>[s.getComponent(h,p),r.getComponent(h,p)]).filter(([,p])=>p>0),d=u.findIndex(([p])=>p===o);if(d<0)continue;let[[,f]]=u.splice(d,1),m=st(c.fromBufferAttribute(n,h).applyMatrix4(l).dot(this.along)/this.length)*2,_=m<1?0:1;u.push([a[_],f*(_+1-m)],[a[_+1],f*(m-_)]),u.sort((p,v)=>v[1]-p[1]).splice(4);let g=u.reduce((p,[,v])=>p+v,0);for(let p=0;p<4;p++){let[v,T]=u[p]??[0,0];s.setComponent(h,p,v),r.setComponent(h,p,T/g)}}s.needsUpdate=r.needsUpdate=!0}},sf=class extends Jc{constructor(e,t){super(e,t,e)}get links(){return[...this.helpers,this.bone]}step(){let e=Og(this.rest.clone().multiply(this.bone.quaternion),this.along).invert();this.helpers[0].quaternion.copy(e),this.helpers[1].quaternion.identity().slerp(e,.5)}},rf=class extends Jc{constructor(e,t){super(e,t,t)}get links(){return[this.bone,...this.helpers]}step(){let e=Og(this.follows.quaternion.clone().multiply(this.rest),this.along);this.helpers[0].quaternion.identity().slerp(e,.5),this.helpers[1].quaternion.copy(e)}},Kc=class{constructor(e){this.links=["left","right"].flatMap(s=>{let[r,o,a]=["UpperArm","LowerArm","Hand"].map(l=>e.humanoid.getRawBoneNode(s+l));return r&&o&&a?[new sf(r,o),new rf(o,a)]:[]});let t=new Map,n=new Set;e.scene.traverse(s=>{if(!s.isSkinnedMesh)return;let{skeleton:r}=s,o=this.links.filter(({bone:l})=>r.bones.includes(l));if(!o.length)return;if(!t.has(r)){let l=[...r.bones],c=[...r.boneInverses];for(let{bone:h,helpers:u}of o)for(let d of u)l.push(d),c.push(r.boneInverses[r.bones.indexOf(h)].clone());t.set(r,new yn(l,c))}s.bind(t.get(r),s.bindMatrix);let{skinIndex:a}=s.geometry.attributes;if(!n.has(a))for(let l of o)l.spread(s,s.skeleton);n.add(a)});for(let s of t.keys())s.dispose()}step(){for(let e of this.links)e.step()}};var aw=896,lw="varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,1.,1.);}",af=`
  vec3 finish(vec3 c,float rich){
    c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,rich),0.);
    float top=max(c.r,max(c.g,c.b));
    if(top>.74){float kept=.74+.26*(1.-exp((.74-top)/.26));c=mix(c*kept/top,vec3(kept),smoothstep(1.2,5.,top)*.8);}
    return c;
  }
`,of=(i,e)=>{let t=Object.fromEntries(Object.entries(i).map(([r,o])=>[r,{value:o}])),n=new Ut({uniforms:t,vertexShader:lw,fragmentShader:`varying vec2 at;${e}`,depthTest:!1,depthWrite:!1}),s=new it(new Wt(2,2),n);return s.frustumCulled=!1,{mesh:s,scene:new Xi().add(s),set:t}},Qc=class{constructor(e){this.renderer=e,this.blur=1.6,this.camera=new Qi;let t=n=>new rn(1,1,{type:Bn,depthBuffer:n,generateMipmaps:!1});this.sharp=t(!0),this.down=[0,1,2].map(()=>t(!1)),this.up=[0,1].map(()=>t(!1)),this.shrink=of({from:null,step:new ve},`uniform sampler2D from;uniform vec2 step;
      void main(){gl_FragColor=(texture2D(from,at)*4.+texture2D(from,at+step)+texture2D(from,at-step)+texture2D(from,at+vec2(step.x,-step.y))+texture2D(from,at+vec2(-step.x,step.y)))/8.;}`),this.grow=of({from:null,under:null,share:1,step:new ve},`uniform sampler2D from,under;uniform float share;uniform vec2 step;
      void main(){vec4 c=texture2D(from,at+vec2(-2.*step.x,0.))+texture2D(from,at+vec2(2.*step.x,0.))+texture2D(from,at+vec2(0.,2.*step.y))+texture2D(from,at-vec2(0.,2.*step.y));
      c+=2.*(texture2D(from,at+step)+texture2D(from,at-step)+texture2D(from,at+vec2(step.x,-step.y))+texture2D(from,at+vec2(-step.x,step.y)));gl_FragColor=mix(texture2D(under,at),c/12.,share);}`),this.picture=of({sharp:this.sharp.texture,soft:this.up[0].texture,share:1},`uniform sampler2D sharp,soft;uniform float share;${af}
      void main(){vec3 blurred=texture2D(soft,at).rgb,c=mix(texture2D(sharp,at).rgb,blurred,share);c+=max(blurred-.85,0.)*.55;
      vec2 out1=(at-vec2(.5,.56))*vec2(1.05,.92);c*=1.-smoothstep(.16,.62,dot(out1,out1))*.42;gl_FragColor=vec4(finish(c,1.03),1.);
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;}`),this.picture.mesh.renderOrder=-1e3}get colors(){return this.up[0].texture}size(e){let t=aw,n=Math.min(2048,Math.round(t*e));this.sharp.width!==n&&(this.sharp.setSize(n,t),this.down.forEach((s,r)=>s.setSize(Math.ceil(n/2**(r+1)),Math.ceil(t/2**(r+1)))),this.up.forEach((s,r)=>s.setSize(Math.ceil(n/2**(r+1)),Math.ceil(t/2**(r+1)))))}run({scene:e,set:t},n,s){for(let[r,o]of Object.entries(s))t[r].value=o;t.step.value.set(.5/n.width,.5/n.height),this.renderer.setRenderTarget(n),this.renderer.render(e,this.camera)}compile(e,t,n){let{renderer:s,sharp:r,up:o,shrink:a,grow:l}=this;s.setRenderTarget(r);let c=[s.compileAsync(e,t,n)];s.setRenderTarget(o[0]);for(let{scene:h}of[a,l])c.push(s.compileAsync(h,this.camera));return s.setRenderTarget(null),c}draw(e,t){let{renderer:n,sharp:s,down:r,up:o,shrink:a,grow:l,blur:c}=this;n.setRenderTarget(s),n.render(e,t),r.forEach((h,u)=>this.run(a,h,{from:(r[u-1]??s).texture})),this.run(l,o[1],{from:r[2].texture,under:r[1].texture,share:st(c-1.4)}),this.run(l,o[0],{from:o[1].texture,under:r[0].texture,share:st(c-.6)}),this.picture.set.share.value=st(c),n.setRenderTarget(null)}dispose(){for(let e of[this.sharp,...this.down,...this.up])e.dispose()}};var eh=new Cc;eh.register(i=>new rg(i));eh.register(i=>new Pg(i));var cw={heights:[0,.4976,.8961,.9541,1.0682,1.247,1.3517,1.4127,1.558],width:.0822,size:1.4127},lf=class{constructor(e,t){let{translation:n,rotation:s}=e.humanoidTracks;this.length=e.duration,this.turns=[...s].filter(([r])=>t[r]).map(([r,o])=>[r,o.createInterpolant(new Float32Array(4))]),this.hips=n.get("hips").createInterpolant(new Float32Array(3)),this.start=t.hips,this.scale=t.hips.y/e.restHipsPosition.y}pose(e,t){let n=(t%this.length+this.length)%this.length;e.reset();for(let[s,r]of this.turns)e.turns[s]?.fromArray(r.evaluate(n));e.shift.fromArray(this.hips.evaluate(n)).multiplyScalar(this.scale).sub(this.start)}},th=class i{static async load(e,t){let[n,s]=await Promise.all([eh.loadAsync(e),eh.loadAsync(t)]),r=n.userData.vrm;return ai.removeUnnecessaryVertices(n.scene),ai.combineSkeletons(n.scene),ai.rotateVRM0(r),new i(r,s.userData.vrmAnimations[0])}constructor(e,t){this.vrm=e,this.old=e.meta.metaVersion==="0",this.root=new ot,this.root.add(e.scene),this.root.updateMatrixWorld(!0),e.scene.traverse(r=>{r.frustumCulled=!1});let n=e.humanoid,s={};this.nodes={};for(let r of[...Yc,"leftEye","rightEye"]){let o=n.getNormalizedBoneNode(r);o&&(this.nodes[r]=o,s[r]=o.getWorldPosition(Ze()))}this.rest=s,this.rig=new co(s),this.hips=this.nodes.hips.position.clone(),this.measure(),this.fit=new _a(cw,_a.landmarks(s,this.crown)),this.idle=new lf(t,s),this.shell=new Zc(e,s),this.twist=new Kc(e),this.gaze=new ht,this.root.add(this.gaze),e.lookAt&&(e.lookAt.target=this.gaze),this.findFace(),this.findMaterials(),this.findHair()}measure(){let e=this.rest.head,t=Ze(),n=0,s=1/0,r=0;this.vrm.scene.traverse(o=>{if(!o.isMesh)return;let a=o.geometry.attributes.position,l=o.morphTargetInfluences?.length>0;for(let c=0;c<a.count;c+=3)t.fromBufferAttribute(a,c),o.isSkinnedMesh&&o.applyBoneTransform(c,t),t.applyMatrix4(o.matrixWorld),!(Math.abs(t.x)>.12)&&(t.y>n&&t.y<e.y+.36&&(n=t.y),l&&Math.abs(t.x)<.012&&(r=Math.max(r,t.z),t.z>e.z+.03&&(s=Math.min(s,t.y))))}),Object.assign(this,{crown:n,chin:s,front:r})}begin(e){this.idle.pose(this.rig,e)}finish(e){let{rig:t}=this,n=this.old?-1:1;for(let r of t.names){let{x:o,y:a,z:l,w:c}=t.turns[r];this.nodes[r].quaternion.set(o*n,a,l*n,c)}this.nodes.hips.position.set(this.hips.x+t.shift.x*n,this.hips.y+t.shift.y,this.hips.z+t.shift.z*n),this.root.updateMatrixWorld(!0);let s=Math.max(1,Math.min(4,Math.round(e*60)));for(let r=0;r<s;r++)this.vrm.update(e/s);this.twist.step()}settle(){this.vrm.update(0),this.vrm.springBoneManager?.reset();for(let e=0;e<45;e++)this.vrm.update(1/60)}findFace(){this.shapes={},this.weights={},this.vrm.scene.traverse(e=>{for(let[t,n]of Object.entries(e.morphTargetDictionary??{})){let s=/Fcl_((?:ALL|BRW|EYE|MTH|HA)_.+)$/i.exec(t)?.[1].toUpperCase();s&&(this.shapes[s]??=[]).push([e,n])}}),this.vrm.expressionManager?.resetValues()}face(e){for(let[t,n]of Object.entries(this.shapes)){let s=st(e[t]??0);if(this.weights[t]!==s){this.weights[t]=s;for(let[r,o]of n)r.morphTargetInfluences[o]=s}}}findMaterials(){this.materials=new Set,this.vrm.scene.traverse(t=>{for(let n of[].concat(t.material??[]))this.materials.add(n)}),this.cheeks={value:0},this.light={backdrop:{value:null},screen:{value:new ve(1,1)},rimColor:{value:new ee(0)},rimFrom:{value:Ze(0,1,0)},wrap:{value:0}};let e=this.findCheeks();for(let t of this.materials)t.isMToonMaterial&&(t.parametricRimColorFactor.set(0),t.isOutline?(t.outlineLightingMixFactor=.35,t.outlineColorFactor.multiplyScalar(/CLOTH/.test(t.name)?.4:.8)):/CLOTH/.test(t.name)?(t.shadeColorFactor.multiply(new ee(.62,.47,.56)),Object.assign(t,{shadingShiftFactor:.02,shadingToonyFactor:.62}),t.side=_t):/Body\S*SKIN/.test(t.name)?(t.shadeColorFactor.multiply(new ee(.94,.76,.76)),Object.assign(t,{shadingShiftFactor:.06,shadingToonyFactor:.6})):/SKIN/.test(t.name)&&t.shadeColorFactor.multiply(new ee(.95,.8,.8)));for(let t of this.materials){let n=e&&/Face_00_SKIN/.test(t.name)&&!t.isOutline,s=/HAIR/.test(t.name),r=t.onBeforeCompile;t.onBeforeCompile=(a,l)=>{r?.call(t,a,l);let c=a.fragmentShader.lastIndexOf("gl_FragColor"),h=a.fragmentShader.indexOf(";",c)+1,u=af,d="gl_FragColor.rgb=finish(gl_FragColor.rgb,1.1);";t.isOutline||(Object.assign(a.uniforms,this.light),u+=`uniform sampler2D backdrop;uniform vec2 screen;uniform vec3 rimColor,rimFrom;uniform float wrap;
`,d=`{float edge=1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.);
            gl_FragColor.rgb+=rimColor*pow(edge,3.)*smoothstep(-.1,.75,dot(normal,rimFrom))*(.35+gl_FragColor.rgb*.55);
            gl_FragColor.rgb=mix(gl_FragColor.rgb,texture2D(backdrop,gl_FragCoord.xy/screen).rgb,pow(edge,5.)*wrap*${s?".45":"1."}*smoothstep(-.6,.1,normal.y));}`+d),n&&(Object.assign(a.uniforms,{cheeks:this.cheeks,cheekLeft:{value:e[0]},cheekRight:{value:e[1]},cheekSize:{value:e[2]}}),u+=`uniform float cheeks,cheekSize;uniform vec2 cheekLeft,cheekRight;varying vec2 cheekUv;
`,d=`{vec2 a=(cheekUv-cheekLeft)/cheekSize,b=(cheekUv-cheekRight)/cheekSize;a.y*=1.7;b.y*=1.7;
            float soft=max(exp(-dot(a,a)*1.6),exp(-dot(b,b)*1.6));
            vec2 near=dot(a,a)<dot(b,b)?a:b;float lines=smoothstep(.35,.1,abs(fract((near.x+near.y*.32)*2.2)-.5))*smoothstep(.75,.45,length(near));
            gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*vec3(1.,.5,.5),clamp(soft*cheeks*.75,0.,1.));
            gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.85,.16,.2),lines*smoothstep(.55,1.,cheeks)*.55);}`+d,a.vertexShader=`varying vec2 cheekUv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cheekUv=uv;`)),a.fragmentShader=u+a.fragmentShader.slice(0,h)+d+a.fragmentShader.slice(h)};let o=t.customProgramCacheKey?.bind(t);t.customProgramCacheKey=()=>`${o?.()??""}|scowld${n?"-skin":s?"-hair":""}`,t.needsUpdate=!0}}findCheeks(){let{leftEye:e,rightEye:t}=this.rest;if(!e||!t)return null;let n;if(this.vrm.scene.traverse(f=>{[].concat(f.material??[]).some(m=>/Face_00_SKIN/.test(m.name))&&(n=f)}),!n)return null;let{position:s,uv:r}=n.geometry.attributes,o=Ze(),a=f=>{let m=1/0,_;for(let g=0;g<s.count;g++){o.fromBufferAttribute(s,g),n.isSkinnedMesh&&n.applyBoneTransform(g,o),o.applyMatrix4(n.matrixWorld);let p=o.distanceTo(f);p<m&&(m=p,_=new ve().fromBufferAttribute(r,g))}return _},l=(e.y-this.chin)*.42,c=e.x*2.1,h=this.front-.02,u=a(Ze(c,e.y-l,h)),d=a(Ze(-c,e.y-l,h));return[u,d,u.distanceTo(d)*.24]}rim(e,t,n=.55){this.light.rimColor.value.set(e).multiplyScalar(t),this.light.wrap.value=n}aimRim(e,t){this.light.rimFrom.value.copy(e).transformDirection(t.matrixWorldInverse)}findHair(){this.strands=[...this.vrm.springBoneManager?.joints??[]].map(e=>{let{x:t,y:n,z:s}=e.bone.getWorldPosition(Ze()),{settings:r}=e;return{settings:r,weight:r.gravityPower,direction:r.gravityDir.clone(),fringe:s>this.rest.head.z+.02&&n>this.chin-.02&&Math.abs(t)<.14}})}wind(e,t,n){let s=Math.hypot(e,t,n);for(let{settings:r,weight:o,direction:a,fringe:l}of this.strands){let c=l?.12:1;r.gravityDir.copy(a).multiplyScalar(o).add(Ze(e*c,t*c,n*c)),r.gravityPower=r.gravityDir.length(),r.gravityPower>1e-5?r.gravityDir.normalize():r.gravityDir.copy(a)}this.breeze=an(this.breeze??0,s,2,1/60)}dispose(){ai.deepDispose(this.root)}};var It=(i,e,t=0)=>Math.sin((i*e+t)*Math.PI*2),xt=(i,e,t=.35,n=.35)=>Xe(0,t,i)*Xe(0,n,e),nh={relaxed:{fingers:[.22,.32,.4,.46],spread:.05,thumb:[.25,.2,.2]},soft:{fingers:[.35,.5,.6,.65],spread:.03,thumb:[.4,.25,.3]},open:{fingers:[.04,.03,.06,.1],spread:.13,thumb:[-.15,0,0]},flat:{fingers:[.1,.12,.15,.2],spread:.02,thumb:[.35,.1,.1]},cup:{fingers:[.4,.42,.45,.5],spread:.02,thumb:[.45,.2,.2]},fist:{fingers:[1.45,1.5,1.5,1.5],spread:0,thumb:[.75,.75,.9]},loose:{fingers:[.95,1.05,1.15,1.2],spread:0,thumb:[.6,.5,.6]},point:{fingers:[.03,1.4,1.5,1.5],spread:0,thumb:[.7,.7,.8]},peace:{fingers:[.02,.02,1.5,1.5],spread:[.2,-.2,0,0],thumb:[.95,.75,1]},pinch:{fingers:[.72,.55,.5,.45],spread:.08,thumb:[.55,.35,.35]},heart:{fingers:[.62,.66,.7,.75],spread:0,thumb:[.05,.75,0]},thumbsUp:{fingers:[1.4,1.45,1.5,1.5],spread:0,thumb:[-.35,-.5,-.1]}},cf={at:[.25,.93,0],on:"spine",pole:[.55,.1,-1],fingers:[.05,-1,.05],palm:[-1,0,0],hand:"relaxed"},Ss={sides:{move:i=>({shift:[.02,-.003,0],hips:[0,.04,.035],chest:[0,-.02,-.04+at(i*.21)*.015],head:[.015,.03,.05+at(i*.17+4)*.03]})},front:{pair:!0,move:i=>({right:{at:[-.055,.905,.15],pole:[-.75,-.2,-.6],fingers:[.72,-.68,.05],palm:[0,0,-1],hand:"cup",rests:!0,over:!0},left:{at:[.065,.905,.14],pole:[.75,-.2,-.6],fingers:[-.72,-.68,.05],palm:[0,0,-1],hand:"cup",rests:!0},chest:[.02,0,at(i*.2)*.02]})},back:{move:i=>({right:{at:[-.07,.87,-.15],on:"spine",pole:[-.8,0,-.75],fingers:[.85,-.5,-.1],palm:[.1,0,-1],hand:"cup",behind:!0},left:{at:[.06,.88,-.17],on:"spine",pole:[.8,0,-.75],fingers:[-.85,-.5,-.1],palm:[-.1,0,-1],hand:"cup",behind:!0},chest:[-.05,0,at(i*.25)*.03]})},crossed:{pair:!0,move:()=>({right:{at:[.055,1.085,.165],pole:[-1,-.75,.15],fingers:[.95,.3,-.35],palm:[-.1,-.2,-1],hand:"cup"},left:{at:[-.02,1.05,.195],pole:[1,-.75,.15],fingers:[-.95,.12,-.35],palm:[.1,.1,-1],hand:"cup",over:!0,rests:!0},chest:[-.03,0,0],shift:[.02,0,0],hips:[0,0,.03]})},hips:{move:()=>({right:{at:[-.165,.965,.035],on:"spine",pole:[-1,.05,-.35],fingers:[.3,-.6,.7],palm:[1,.2,-.1],hand:"flat"},left:{at:[.165,.965,.035],on:"spine",pole:[1,.05,-.35],fingers:[-.3,-.6,.7],palm:[-1,.2,-.1],hand:"flat"},chest:[-.05,0,0],shift:[-.02,0,0],hips:[0,0,-.04]})},hip:{move:()=>({left:{at:[.165,.965,.03],on:"spine",pole:[1,.05,-.35],fingers:[-.3,-.6,.7],palm:[-1,.2,-.1],hand:"flat"},shift:[.035,-.006,0],hips:[0,-.08,.07],chest:[0,.05,-.07],head:[0,0,.05]})},holdArm:{pair:!0,move:()=>({right:{at:[.1,1.045,.14],pole:[-.8,-1,.1],fingers:[.85,.2,-.45],palm:[.1,-.1,-1],hand:"cup",over:!0,rests:!0},left:{at:[.165,.86,.085],pole:[.7,-.3,-.8],fingers:[-.1,-1,.15],palm:[-1,0,.1],hand:"relaxed"},shift:[-.015,0,0],hips:[0,.05,-.03],chest:[.02,.04,.03]})},pockets:{move:()=>({right:{at:[-.175,.975,.09],on:"spine",pole:[-.7,0,-1],fingers:[.18,-.95,.08],palm:[.6,.1,-.8],hand:"flat",inside:!0},left:{at:[.175,.975,.09],on:"spine",pole:[.7,0,-1],fingers:[-.18,-.95,.08],palm:[-.6,.1,-.8],hand:"flat",inside:!0},up:[.06,.06],shift:[.015,0,0],hips:[0,0,.03]})}},ho={wave:{lasts:2.5,room:.93,move(i,{left:e,size:t}){let n=It(i,2.1)*Xe(.25,.5,i)*Xe(0,.4,e);return{right:{at:[-.205-n*.018,1.32,.13],pole:[-.7,-1,-.2],fingers:[-.06-n*.38,1,.08],palm:[.05,0,1],hand:"open",lift:.06},head:[-.02,.03,-.12],chest:[0,-.03,-.05*t],hips:[0,0,.04],shift:[.035,0,0],up:[0,.05]}}},hi:{lasts:2.1,move(i,{left:e}){let t=It(i,2.5)*Xe(.25,.5,i)*Xe(0,.4,e);return{right:{at:[-.135,1.2,.2],pole:[-.5,-1,-.1],fingers:[-.05-t*.2,1,.1],palm:[.1,0,1],hand:{fingers:[.1,.12,.14,.18].map(n=>n+(t+1)*.3),spread:.06,thumb:[0,0,0]}},head:[.03,.02,-.12],chest:[.02,0,-.03],up:[.06,.08]}}},bow:{lasts:2.2,move(i,{left:e}){let t=xt(i,e,.5,.75);return{spine:[.15*t,0,0],chest:[.1*t,0,0],hips:[.17*t,0,0],neck:[.05*t,0,0],head:[.1*t,0,.03*t],shift:[0,-.01*t,-.045*t]}}},giggle:{lasts:2.4,move(i,{left:e}){let t=Math.abs(It(i,2.6))*xt(i,e,.3,.5);return{right:{at:[-.066,1.262,.158],on:"head",pole:[-.55,-1,.05],fingers:[.42,.9,-.1],palm:[.12,.1,-1],hand:"flat"},head:[.1+t*.03,.06,.1],chest:[.05+t*.025,0,0],spine:[.03,0,0],up:[.08+t*.07,.1+t*.07],shift:[0,-t*.004,-.01]}}},laugh:{lasts:2.8,move(i,{left:e}){let t=xt(i,e,.3,.6),n=Math.abs(It(i,2.7))*t;return{right:{at:[-.045,1.015,.168],pole:[-.7,-1,-.45],fingers:[.93,.2,.05],palm:[0,0,-1],hand:"flat"},spine:[.07-n*.03,0,0],chest:[-.06+n*.05,0,.03],head:[-.16+n*.05,0,-.08],up:[.08+n*.1,.08+n*.1],shift:[0,-n*.007,-.015]}}},cheer:{lasts:2.4,room:.84,move(i,{left:e,bounce:t}){let n=xt(i,e,.3,.4),s=Math.abs(It(i,1.25))*n*t,r=It(i,1.25)*.02;return{right:{at:[-.225,1.55+r,.07],pole:[-1,-.25,.1],fingers:[-.1,1,.05],palm:[.35,0,1],hand:"open",lift:.3},left:{at:[.225,1.55+r,.07],pole:[1,-.25,.1],fingers:[.1,1,.05],palm:[-.35,0,1],hand:"open",lift:.3},shift:[0,s*.035-.012*n,0],chest:[-.09,0,0],head:[-.1,0,It(i,.62)*.07]}}},yes:{lasts:1.7,move(i,{left:e}){let t=Xe(.32,.5,i)*Xe(0,.35,e);return{right:{at:[-.15-t*.025,1.25-t*.11,.2-t*.05],pole:[-.6,-1,-.35],fingers:[.15,1,.75],palm:[.75,.25,-.55],hand:"fist",time:.4},head:[.05+t*.08,0,.05],chest:[.03+t*.05,.05,0],shift:[0,-.012*t,0],up:[.02,.08-t*.05]}}},clap:{lasts:2.3,move(i,{left:e}){let t=xt(i,e,.35,.4),n=.028+(.5+.5*It(i,3.1))*.05;return{right:{at:[-n,1.135,.205],pole:[-.8,-1,-.15],fingers:[.02,.88,.45],palm:[1,0,.12],hand:"flat"},left:{at:[n,1.12,.205],pole:[.8,-1,-.15],fingers:[-.02,.88,.45],palm:[-1,0,.12],hand:"flat"},head:[.02,0,.08],chest:[.02,0,0],shift:[0,Math.abs(It(i,1.55))*.006*t,0]}}},peace:{lasts:2.6,move(i,{left:e}){let t=xt(i,e,.4,.4);return{right:{at:[-.15,1.325,.135],on:"head",pole:[-.8,-1,.15],fingers:[.18,1,.12],palm:[.15,0,1],hand:"peace",lift:.05},head:[0,.05,-.17*t],chest:[0,-.04,-.06],hips:[0,.05,.06],shift:[.03,0,0],up:[0,.06]}}},thumbsUp:{lasts:2,move(i,{left:e}){let t=Xe(.25,.5,i)*Xe(0,.35,e);return{right:{at:[-.13,1.14,.2+t*.055],pole:[-.7,-1,-.2],fingers:[.75,.1,.65],palm:[.65,0,-.75],hand:"thumbsUp"},head:[.06*t,0,-.08],chest:[0,.05,0]}}},sway:{lasts:5.5,move(i,{left:e,bounce:t}){let n=xt(i,e,.8,.8),s=It(i,.5)*n,r=Math.abs(It(i,.5,.25))*n;return{right:{at:[-.115+s*.03,1.08+r*.02,.185],pole:[-.6,-1,-.35],fingers:[.3,.55,.65],palm:[.6,-.5,-.3],hand:"loose"},left:{at:[.115+s*.03,1.08+r*.02,.185],pole:[.6,-1,-.35],fingers:[-.3,.55,.65],palm:[-.6,-.5,-.3],hand:"loose"},shift:[s*.035,-r*.01*t,0],hips:[0,s*.05,-s*.06],chest:[0,0,s*.06],head:[.03,0,s*.13],up:[-s*.05,s*.05]}}},heart:{lasts:2.8,move(i,{left:e}){let t=Xe(.35,.7,i)*Xe(0,.4,e);return{right:{at:[-.068,1.125,.2+t*.03],pole:[-.75,-1,0],fingers:[.32,.93,.12],palm:[.9,-.3,.1],hand:"heart"},left:{at:[.068,1.125,.2+t*.03],pole:[.75,-1,0],fingers:[-.32,.93,.12],palm:[-.9,-.3,.1],hand:"heart"},head:[.03,0,.13],chest:[.02,0,.03],up:[.05,.05],hips:[0,0,-.03]}}},shy:{lasts:4,move(i,{left:e}){let t=xt(i,e,.6,.6),n=It(i,.42)*t,s=at(i*3.4)*.008;return{right:{at:[-.05,1.05+s,.19],pole:[-.45,-1,-.35],fingers:[.5,.62,.35],palm:[.65,0,-.75],hand:"soft"},left:{at:[.054,1.04-s,.2],pole:[.45,-1,-.35],fingers:[-.5,.62,.3],palm:[-.65,0,-.75],hand:"soft"},head:[.13,.16+n*.05,.08],chest:[.05,n*.09,0],hips:[0,n*.09,0],up:[.13,.13],shift:[n*.01,0,-.015],glance:[.35,-.12]}}},blush:{lasts:3,move(i,{left:e}){let t=xt(i,e,.4,.5),n=It(i,.7)*t;return{right:{at:[-.078,1.262,.112],on:"head",pole:[-.7,-1,.15],fingers:[-.02,1,.02],palm:[.85,.05,-.55],hand:"flat"},left:{at:[.078,1.262,.112],on:"head",pole:[.7,-1,.15],fingers:[.02,1,.02],palm:[-.85,.05,-.55],hand:"flat"},head:[.07,0,n*.11],chest:[.03,0,n*.03],up:[.1,.1],glance:[0,-.1]}}},neck:{lasts:2.9,room:.92,move(i,{left:e}){return{right:{at:[-.13,1.395+It(i,1.7)*xt(i,e,.5,.5)*.006,-.005],on:"head",pole:[-1,.15,.15],fingers:[.6,-.2,-.75],palm:[.55,0,.8],hand:"cup",lift:.18},head:[.1,.12,-.1],chest:[0,-.04,.04],up:[0,.05],glance:[.3,-.05]}}},comfort:{lasts:3.2,move(i,{left:e}){let t=xt(i,e,.6,.6);return{right:{at:[-.045,1.13,.142],pole:[-.6,-1,-.15],fingers:[.78,.6,.02],palm:[.05,0,-1],hand:"flat"},head:[.08*t,0,.12*t],chest:[.05*t,0,0],spine:[.05*t,0,0],shift:[0,0,.02*t]}}},sigh:{lasts:2.6,move(i,{left:e}){let t=Xe(0,.8,i)-Xe(.85,1.6,i)*1.5,n=Xe(0,.7,e);return{up:[t*.14*n,t*.14*n],chest:[-t*.07*n,0,0],head:[(.06-t*.1)*n,0,.05],spine:[(.03-t*.03)*n,0,0]}}},facepalm:{lasts:2.6,move(i,{left:e}){let t=xt(i,e,.45,.45);return{right:{at:[-.062,1.345,.142],on:"head",pole:[-.65,-1,.15],fingers:[.3,.92,-.12],palm:[.15,.1,-1],hand:"flat"},head:[.24*t+It(i,.8)*.02,It(i,.8)*.07*t,0],chest:[.07*t,0,0]}}},pout:{lasts:3.6,move(i,{left:e}){let t=xt(i,e,.45,.6);return{...Ss.crossed.move(i),chest:[-.04,-.12*t,0],hips:[0,-.08*t,.03],head:[-.07*t,-.3*t,-.07*t],up:[.07,.07],glance:[-.45,.08]}}},stop:{lasts:1.9,move:()=>({right:{at:[-.115,1.17,.335],pole:[-.8,-1,0],fingers:[.05,1,-.05],palm:[.05,0,1],hand:"flat",time:.42},head:[.03,.03,0],chest:[-.02,.07,0],shift:[0,0,-.01]})},scold:{lasts:2.2,move(i,{left:e}){let t=It(i,2.2)*xt(i,e,.4,.4);return{right:{at:[-.145-t*.012,1.215,.215],pole:[-.6,-1,-.1],fingers:[-t*.34,1,.14],palm:[.15,0,1],hand:"point"},head:[.03,0,t*.035+.05],chest:[.05,0,0],shift:[0,0,.015]}}},think:{lasts:3.6,move(i,{left:e}){let t=xt(i,e,.5,.5);return{right:{at:[-.05,1.225+Math.max(0,It(i,1.6))*Xe(1,1.3,i)*.01,.152],on:"head",pole:[-.3,-1,.15],fingers:[.36,.92,-.12],palm:[.35,.1,-.95],hand:{fingers:[.35,1.15,1.3,1.35],spread:0,thumb:[.3,.3,.2]}},left:{at:[-.055,1.03,.15],pole:[1,-.6,0],fingers:[-.92,.25,.1],palm:[0,.2,-1],hand:"cup"},head:[-.06*t,.12*t,.1*t],chest:[0,.04,0],glance:[.4,.24]}}},idea:{lasts:2,move(i,{left:e}){let t=Xe(.2,.4,i)*Xe(0,.35,e);return{right:{at:[-.165,1.205+t*.025,.19],pole:[-.6,-1,-.15],fingers:[-.05,1,.08],palm:[.35,0,1],hand:"point",time:.42},head:[-.04*t,0,-.08],chest:[-.02,0,0],up:[0,.05],shift:[0,.004*t,0]}}},shrug:{lasts:1.9,room:.95,move(i,{left:e}){let t=Xe(.1,.4,i)*Xe(0,.45,e),n=s=>({at:[s*.215,1.045+t*.03,.165],pole:[s*.35,-1,-.35],fingers:[s*.8,.12,.55],palm:[s*.1,1,.25],hand:"open"});return{right:n(-1),left:n(1),up:[.27*t,.27*t],head:[.02,0,.16*t],chest:[.02,0,0]}}},gasp:{lasts:2.2,move(i,{left:e}){let t=Math.exp(-i*5)*Xe(0,.08,i),n=xt(i,e,.15,.5);return{right:{at:[-.082,1.215,.16],pole:[-.7,-1,0],fingers:[.12,1,.02],palm:[.4,.05,-.9],hand:"cup",time:.32},left:{at:[.082,1.21,.16],pole:[.7,-1,0],fingers:[-.12,1,.02],palm:[-.4,.05,-.9],hand:"cup",time:.32},shift:[0,t*.02,-.03*n],chest:[-.05*n,0,0],head:[-.05*n,0,0],up:[.13*n,.13*n]}}},listen:{lasts:2.6,move(i,{left:e}){let t=xt(i,e,.45,.45);return{right:{at:[-.165,1.335,.045],on:"head",pole:[-.9,-1,0],fingers:[.1,.95,.12],palm:[.55,0,.85],hand:"cup"},head:[.03,.17*t,.1*t],spine:[.07*t,0,0],chest:[.05*t,.05,0],shift:[0,0,.02*t]}}},lean:{lasts:3.4,move(i,{left:e}){let t=xt(i,e,.6,.6);return{...Ss.back.move(i),hips:[.16*t,0,.03],spine:[.16*t,0,0],chest:[.05*t,0,0],neck:[-.14*t,0,0],head:[-.17*t,0,.13*t],shift:[0,-.01*t,-.045*t]}}},nod:{lasts:1.1,move:(i,{left:e})=>({head:[(.07+Math.max(0,It(i,1.9))*.15)*xt(i,e,.1,.3),0,0]})},shake:{lasts:1.4,move:(i,{left:e})=>({head:[.05,It(i,1.65)*.2*xt(i,e,.15,.4),0]})},tilt:{lasts:1.9,move:(i,{left:e})=>({head:[.02,.05,.2*xt(i,e,.4,.5)],chest:[0,0,.03]})},offer:{lasts:2,move:(i,{talk:e})=>({right:{at:[-.175,1.075+e.beat*.022,.2+e.beat*.012],pole:[-.45,-1,-.3],fingers:[-.28,.28,.9],palm:[.42,.85,.1],hand:"relaxed"},chest:[0,.03,0]})},open:{lasts:2.2,move:(i,{talk:e})=>{let t=n=>({at:[n*.185,1.065+e.beat*.024,.195],pole:[n*.45,-1,-.3],fingers:[n*.34,.3,.88],palm:[-n*.45,.85,.1],hand:"relaxed"});return{right:t(-1),left:t(1),chest:[-.01,0,0]}}},precise:{lasts:1.8,move:(i,{talk:e})=>({right:{at:[-.13,1.135+e.beat*.03,.21],pole:[-.5,-1,-.2],fingers:[.18,.72,.68],palm:[.5,-.45,.72],hand:"pinch"},chest:[.02,.02,0]})},me:{lasts:1.9,move:()=>({right:{at:[-.052,1.12,.144],pole:[-.6,-1,-.15],fingers:[.8,.58,.02],palm:[.05,0,-1],hand:"flat"},head:[.03,0,.06]})},you:{lasts:1.6,move:()=>({right:{at:[-.105,1.15,.335],pole:[-.55,-1,0],fingers:[.1,.14,1],palm:[.7,-.7,0],hand:"point",time:.45},chest:[.02,.08,0],head:[.03,-.03,-.06],shift:[0,0,.012]})},roll:{lasts:2,move(i){let e=It(i,1.1),t=It(i,1.1,.25);return{right:{at:[-.09,1.11+e*.03,.205+t*.025],pole:[-.6,-1,-.15],fingers:[.68,.45,.55],palm:[.35,-.2,-.85],hand:"soft"},left:{at:[.09,1.11-e*.03,.205-t*.025],pole:[.6,-1,-.15],fingers:[-.68,.45,.55],palm:[-.35,-.2,-.85],hand:"soft"}}}},hair:{lasts:2.7,move(i,{left:e}){let t=Xe(.55,1.25,i),n=xt(i,e,.4,.5);return{right:{at:[-.125-t*.03,1.355,.115-t*.075],on:"head",pole:[-1,-.55,.1],fingers:[.25,.75,-.55-t*.3],palm:[.85,-.1,-.2],hand:"soft",lift:.08},head:[.04,.09*n,.12*n],glance:[-.25*n,-.12*n]}}},stretch:{lasts:4.2,room:.84,move(i,{left:e}){let t=xt(i,e,.9,.8),n=Xe(.7,1.7,i)*Xe(0,.8,e);return{right:{at:[-.045,1.615+n*.05,.03],pole:[-1,.1,.25],fingers:[.95,.1,.05],palm:[0,1,0],hand:"cup",lift:.4,time:.95,wide:!0},left:{at:[.045,1.62+n*.05,.035],pole:[1,.1,.25],fingers:[-.95,.1,.05],palm:[0,1,0],hand:"cup",lift:.4,time:.95,wide:!0},chest:[-.13*t,0,.06*n],spine:[-.06*t,0,.05*n],head:[-.1*t,0,.09*n],shift:[0,n*.012,.01]}}},yawn:{lasts:3.4,move(i,{left:e}){let t=xt(i,e,.6,.7);return{right:{at:[-.062,1.258,.162],on:"head",pole:[-.6,-1,.05],fingers:[.4,.92,-.05],palm:[.12,.1,-1],hand:"cup"},head:[-.13*t,0,.05],chest:[-.07*t,0,0],up:[.13*t,.13*t]}}},look:{lasts:3.2,move(i,{left:e}){let t=xt(i,e,.5,.5),n=Xe(0,.6,i)-2*Xe(1.5,2.1,i);return{head:[-.05*t,n*.26*t,n*.05*t],chest:[0,n*.07*t,0],glance:[n*.6*t,.1*t]}}},rock:{lasts:4.4,move(i,{left:e}){let t=xt(i,e,.7,.7),n=It(i,.55)*t;return{...Ss.back.move(i),shift:[0,Math.max(0,n)*.012,n*.02],hips:[n*.04,0,0],chest:[-.05-n*.03,0,0],head:[-.03,0,.05*t],glance:[.2*t,.15*t]}}},collar:{lasts:2.6,move(i,{left:e}){let t=It(i,1.3)*xt(i,e,.5,.5);return{right:{at:[-.055,1.165+t*.008,.155],pole:[-.55,-1,0],fingers:[.55,.78,-.15],palm:[.3,.1,-.95],hand:"pinch"},head:[-.06,.07,.03+t*.02],chest:[-.05,0,0]}}},flex:{lasts:2.4,room:.9,move(i,{left:e}){let t=xt(i,e,.4,.4);return{right:{at:[-.245+Math.max(0,It(i,1.4))*t*.02,1.43,.02],pole:[-1,-.25,0],fingers:[.35,.95,0],palm:[.95,-.3,0],hand:"fist",lift:.12},left:Ss.hips.move().left,head:[.02,-.16*t,-.06],chest:[-.04,-.05,.03]}}},salute:{lasts:1.9,room:.94,move(i,{left:e}){let t=Xe(.35,.05,e);return{right:{at:[-.165-t*.03,1.375+t*.02,.125+t*.05],on:"head",pole:[-1,-.35,.1],fingers:[.72,.62,.02],palm:[.35,-.75,.55],hand:"flat",time:.42},head:[.02,0,-.06],chest:[-.05,0,0]}}}};var hw={Shoulder:.82,UpperArm:.88,LowerArm:1,Hand:1.14},uw=i=>hw[/Shoulder|UpperArm|LowerArm|Hand$/.exec(i)?.[0]]??1.22,dw=7,fw=i=>Math.atan2(Math.sin(i),Math.cos(i)),hf=["hips","spine","chest","neck","head"],uf=class{constructor(e,t,n){this.sign=e<0?-1:1,this.offset=Math.abs(e),this.speed=st(t*this.sign,-12,5),this.time=this.speed<0?Math.min(n,Math.max(.12,-5*this.offset/this.speed)):n,this.now=0}step(e){this.now+=e;let{offset:t,speed:n,time:s,now:r}=this;if(r>=s)return 0;let o=Math.max(0,(-8*n*s-20*t)/(s*s)),a=-(o*s*s+6*n*s+12*t)/(2*s**5),l=(3*o*s*s+16*n*s+30*t)/(2*s**4),c=-(3*o*s*s+12*n*s+20*t)/(2*s**3);return this.sign*(a*r**5+l*r**4+c*r**3+o/2*r*r+n*r+t)}},ya=([i,e,t])=>[-i,e,t],pw=([i,e,t])=>[i,-e,-t];function Fg(i){let e=n=>n&&{...n,at:ya(n.at),pole:n.pole&&ya(n.pole),fingers:n.fingers&&ya(n.fingers),palm:n.palm&&ya(n.palm)},t={...i,left:e(i.right),right:e(i.left)};for(let n of hf)i[n]&&(t[n]=pw(i[n]));return i.shift&&(t.shift=ya(i.shift)),i.up&&(t.up=[i.up[1],i.up[0]]),i.glance&&(t.glance=[-i.glance[0],i.glance[1]]),t}var ih=class{constructor(e,t={}){Object.assign(this,{actor:e,rig:e.rig,fit:e.fit}),this.manner={pace:1,size:1,bounce:1,feet:.05,turnout:.2,...t},this.stance={name:"sides",since:0},this.gesture=null,this.clock=0,this.sides={left:{},right:{}},this.springs={};for(let n of[...hf,"shift"])this.springs[n]=[0,1,2].map(()=>new nr(0,{stiffness:42*this.manner.pace,damping:.86}));this.springs.up=[0,1].map(()=>new nr(0,{stiffness:60*this.manner.pace,damping:.8})),this.center()}center(){let{actor:e,rig:t}=this,{length:n}=e.idle,s=Ze(),r=Ze(),o=24;this.aside=[0,0];for(let a=0;a<o;a++){e.begin(a/o*n),t.update(),s.add(t.shift),r.add(t.at.leftFoot).add(t.at.rightFoot);let l=Ze(0,0,1).applyQuaternion(t.facing.head);this.aside[0]+=Math.atan2(l.x,l.z)/o,this.aside[1]-=Math.asin(l.y)/o}this.middle=s.divideScalar(o),this.lean=r.divideScalar(o*2).sub(this.middle).setY(0)}stand(e){this.stance.name!==e&&Ss[e]&&(this.stance={name:e,since:this.clock,mirrored:Xt()<.4})}towards(e){let t=this.rig.at.head,n=e.x-t.x,s=e.y-t.y-.06*this.fit.scale,r=e.z-t.z;return[st(Math.atan2(n,r),-.95,.95),st(-Math.atan2(s,Math.hypot(n,r)),-.4,.4)]}play(e,{size:t=1,mirrored:n=!1,lasts:s}={}){let r=ho[e];return r?(this.gesture={name:e,plan:r,size:t,mirrored:n,since:this.clock,lasts:s??r.lasts},this.gesture.lasts):0}rest(){this.gesture=null}get busy(){return this.gesture!==null}step(e,{time:t,talk:n={level:0,beat:0},look:s=[0,0],calm:r=1}={}){let{rig:o,manner:a}=this;this.clock+=e,this.dt=e,this.gesture&&this.clock-this.gesture.since>=this.gesture.lasts&&(this.gesture=null);let l=this.pose(Ss[this.stance.name],this.stance,n),c=this.gesture&&this.pose(this.gesture.plan,this.gesture,n);this.now={stance:l,gesture:c},this.actor.begin(t),o.shift.sub(this.middle).multiplyScalar(.8),this.trunk(e,l,c,n,s,r),o.update(),this.legs(l,c);let h=Ss[this.stance.name].pair&&c&&(c.left||c.right),u=["left","right"].map(d=>{let f=c?.[d],m=f??(h?null:l[d]);return{side:d,pose:m,from:f?this.gesture:m?this.stance:null}});u.sort((d,f)=>!!d.pose?.over-!!f.pose?.over);for(let d of u)this.aim(d);for(let d of u)this.move(d,e);this.actor.finish(e)}pose(e,t,n){let s=this.clock-t.since,r=e.move(s,{size:(t.size??1)*this.manner.size,left:(t.lasts??1/0)-s,talk:n,bounce:this.manner.bounce});return t.mirrored?Fg(r):r}trunk(e,t,n,s,r,o){let{rig:a,springs:l,manner:c}=this,h=this.clock,u=r[0]-this.aside[0],d=r[1]-this.aside[1],f={head:[d*.5,u*.5,0],neck:[d*.2,u*.2,0],chest:[0,u*.12,0],spine:[0,u*.06,0],hips:[0,0,0]},m=.35+s.level*1.1;f.head[0]+=(s.beat*.075+at(h*1.3+5)*.03*m)*c.bounce*o,f.head[1]+=at(h*.62+30)*.06*m*o,f.head[2]+=at(h*.51+70)*.075*m*o,f.chest[1]+=at(h*.4+11)*.03*m*o,f.spine[2]+=at(h*.33+23)*.018*m*o,f.spine[0]+=(c.slouch??0)*.5,f.neck[0]+=(c.slouch??0)*.35;for(let p of hf)l[p].forEach((v,T)=>{let E=n?.[p]?n[p][T]:(t[p]?.[T]??0)*(n?.6:1);v.target=f[p][T]+E}),a.add(p,ir(l[p].map(v=>v.step(e))));let _=n?.shift??t.shift??[0,0,0];l.shift.forEach((p,v)=>{p.target=_[v]*this.fit.scale,a.shift.setComponent(v,a.shift.getComponent(v)+p.step(e))});let g=n?.up??t.up??[0,0];l.up.forEach((p,v)=>{p.target=g[v]+s.beat*.03,this.shrug??=[0,0],this.shrug[v]=p.step(e)}),a.turns.upperChest&&a.add("upperChest",[0,0,0])}legs(e,t){let{rig:n,manner:s}=this,r=t?.feet??e.feet??s.feet;for(let o of["left","right"]){let a=o==="left"?1:-1,l=n.rest[`${o}Foot`],c=Math.max(0,n.shift.y),h=Ze(a*r*this.fit.scale+this.lean.x*.6,l.y+c,l.z+(o==="left"?.015:-.02));n.leg(o,h,{out:s.turnout,knee:.12}),c>.004&&(n.add(`${o}Foot`,[st(c*6,0,.7),0,0]),n.place(`${o}Foot`))}}wrist(e){let{at:t}=this.rig,n=t[`${e}Hand`].clone().sub(t[`${e}UpperArm`]);return[(e==="left"?n.x:-n.x)/this.fit.scale,n.y/this.fit.scale]}inward(e,t){let n=this.wrist(e),[s]=n[1]>t[1]?n:t;return 1.05*Xe(.15,.4,Math.abs(n[1]-t[1]))*Xe(-.03,.1,s)}feelers(e,t){let{at:n}=this.rig,{sleeve:s}=this.actor.shell,r=this.fit.scale,[,o,a,l]=Cn(e),c=n[`${e}MiddleProximal`]??n[l],h=[[n[l],s.lower*.8-t,1],[n[a].clone().lerp(n[l],.55),s.lower*.9-t,.55],[n[l].clone().lerp(c,.6),.017*r,1,!0],[c,.014*r,1,!0]];for(let d of["Index","Middle","Little","Thumb"])for(let f of["Intermediate","Distal"]){let m=n[`${e}${d}${f}`];m&&h.push([m,.011*r,1,d!=="Thumb"])}let u=1-this.crook(e);return u>.05&&h.push([n[a],s.upper-t,.5/u]),h}crook(e){let{at:t}=this.rig,[,n,s,r]=Cn(e),o=t[r].clone().sub(t[n]).normalize(),a=t[s].clone().sub(t[n]);return Xe(.02,.08,a.addScaledVector(o,-a.dot(o)).length()/this.fit.scale)}room(e,{rests:t,over:n,inside:s}={},{up:r,give:o=0}={}){let{rig:a}=this,{shell:l}=this.actor,c=Ze(),h=n&&this.rods(e==="left"?"right":"left"),u=0,d=1/0;for(let[f,m,_,g]of this.feelers(e,o)){let{far:p,out:v}=l.probe(a,f),T=r&&v.dot(r)>.3?r:v;if(s){let S=p+m;g!==void 0&&S>u&&(u=S,c.copy(v).multiplyScalar(-S));continue}let E=(p-m)/Math.max(.3,v.dot(T));for(let[S,M,x]of h||[])E=Math.min(E,mw(f,T,S,M,x+m));-E/_>u&&(u=-E/_,c.copy(T).multiplyScalar(u)),g&&(d=Math.min(d,E))}return t&&r&&u<=0&&d>.002&&c.copy(r).multiplyScalar(-Math.min(d,.03)),c}rods(e){let{at:t}=this.rig,{sleeve:n}=this.actor.shell,s=this.fit.scale,[,r,o,a]=Cn(e);return[[t[r],t[o],n.upper],[t[o],t[a],n.lower],[t[a],t[`${e}MiddleIntermediate`]??t[a],.018*s]]}turnOut(e,t=0){let{rig:n}=this,{shell:s}=this.actor,r=this.crook(e),{far:o,out:a}=s.probe(n,n.at[`${e}LowerArm`]),l=(s.sleeve.upper-t-o)*r;return l>.002?a.multiplyScalar(l/(.12*this.fit.scale)):null}hold(e,t,n){let{rig:s}=this,r=Cn(e).slice(1),o=e==="left"?1:-1,a=t.on??"chest",l=s.facing[a],c=v=>v&&new A(...v).applyQuaternion(l),h=a==="root"?this.fit.point(t.at):s.follow(a,this.fit.point(t.at)),u=c(t.pole??[o*.5,-1,-.15]).normalize(),d=c(t.fingers),f=c(t.palm),m=t.rests&&f.clone().normalize().negate(),_=s.at[`${e}UpperArm`],g=Math.max(h.distanceTo(_),(s.length[`${e}LowerArm`]+s.length[`${e}Hand`])*.92);s.hand(e,typeof t.hand=="string"?nh[t.hand]:t.hand??nh.relaxed);let p;for(let v=0;s.arm(e,h,{pole:u,fingers:d,palm:f}),s.update(xa(e)),p??=s.read(r),v!==4;v++){let T=this.room(e,t,{up:m}),E=this.turnOut(e);if(!E&&T.lengthSq()<1e-6)break;h.add(T).sub(_).clampLength(0,g).add(_),E&&u.add(E)}n[e]=this.ease(e,r,p,n[e])}ease(e,t,n,s){let{rig:r}=this,o=r.read(t),a={};for(let l of t){let c=s?.[l],h=o[l].map((d,f)=>l.endsWith("LowerArm")&&f!==1?0:fw(d-n[l][f])-(c?.[f]??0)),u=c?Math.min(1,dw*this.dt/Math.max(1e-6,Math.hypot(...h))):1;a[l]=h.map((d,f)=>(c?.[f]??0)+d*u),r.turns[l].copy(va(l,n[l].map((d,f)=>d+a[l][f])))}return r.update(Cn(e)),r.update(xa(e)),a}free(e,t){let{rig:n}=this,s=(t?.012:.045-(this.manner.arms??0))*this.fit.scale;for(let r=0;r<3;r++){n.update(xa(e));let o=this.room(e,{inside:t?.inside},{give:s}),a=this.turnOut(e,s);if(!a&&o.lengthSq()<1e-6)return;n.shove(e,o,a,this.crook(e))}}steer(e,t){let{rig:n}=this,s=this.sides[e],r=Cn(e).slice(1,3),o=n.read(r),a=Math.exp(-this.dt*9);if(s.detour){for(let l of r)n.turns[l].copy(va(l,o[l].map((c,h)=>c+s.detour[l][h]*a)));n.update(Cn(e))}this.free(e,t),s.detour=this.ease(e,r,o,s.detour??Object.fromEntries(r.map(l=>[l,[0,0,0]])))}aim(e){let{rig:t}=this,{side:n,pose:s}=e,r=n==="left"?1:-1,[o]=Cn(n);e.bones=[...Cn(n),...xa(n)].filter(a=>t.turns[a]),t.add(o,[0,0,r*(this.shrug[n==="left"?0:1]+(s?.lift??0))]),t.update(Cn(n)),s?this.hold(n,s,e.from.fixes??={}):(t.add(`${n}LowerArm`,[0,-r*.22,0]),t.hand(n,nh.relaxed),t.update(Cn(n))),e.goal=t.read(e.bones)}move({side:e,pose:t,from:n,bones:s,goal:r},o){let{rig:a}=this,l=this.sides[e],c=e==="left"?1:-1,h=l.last&&l.from!==n;if(h){let m=!!t?.behind!=!!l.behind,_=(t?.time??.62)/this.manner.pace*(m?1.5:1);Object.assign(l,{time:_,now:0,around:m,aside:{},inward:m||t?.wide?0:this.inward(e,l.wrist)})}if(l.around&&l.now<l.time){this.hold(e,e==="left"?cf:Fg({left:cf}).right,l.aside);let m=a.read(s),_=Xe(.2,.9,l.now/l.time);for(let g of s)r[g]=r[g].map((p,v)=>Ot(m[g][v],p,_))}h&&(l.glides=Object.fromEntries(s.map(m=>[m,r[m].map((_,g)=>new uf(l.last[m][g]-_,(l.last[m][g]-l.before[m][g])/o,l.time*uw(m)))]))),Object.assign(l,{from:n,behind:t?.behind,now:(l.now??0)+o});let u=l.now<l.time*1.3,d=l.inward&&l.now<l.time?l.inward*Math.sin(Math.PI*l.now/l.time)**2:0;for(let m of s){let _=r[m];u&&l.glides&&(_=_.map((g,p)=>g+l.glides[m][p].step(o)),m===`${e}UpperArm`&&(_[0]+=d),_=co.within(m,c,_)),a.turns[m].copy(va(m,_)),a.place(m)}this.steer(e,t),l.wrist=this.wrist(e);let f=a.read(s);l.before=l.last??f,l.last=f}};function mw(i,e,t,n,s){let r=n.clone().sub(t),o=i.clone().sub(t),a=u=>u.clone().addScaledVector(e,-u.dot(e)),l=a(r),c=st(a(o).dot(l)/Math.max(1e-8,l.lengthSq()));o.addScaledVector(r,-c);let h=a(o).length();return h>=s?1/0:o.dot(e)-Math.sqrt(s*s-h*h)}var Bg={pace:1,size:1,bounce:1,chatty:.6,slouch:0,feet:.05,turnout:.2,rest:"calm",stands:{idle:["sides","front","back"],listen:["front","sides","back"],talk:["sides","front"]},idles:["look","sway","hair","tilt","stretch","hi"],talks:["offer","open","precise","me","roll"],swaps:{},place:"room"},kg={bella:{pace:.95,size:.9,chatty:.55,feet:.042,stands:{idle:["sides","back","front","holdArm"],listen:["front","back","holdArm"],talk:["sides","front"]},idles:["hair","sway","look","lean","rock","tilt","hi","stretch"],talks:["offer","precise","open","me","roll"],swaps:{wave:["hi","wave"],laugh:["giggle"],cheer:["clap","yes","cheer"],angry:["pout"],salute:["bow"]},place:"room"},ciel:{pace:1.12,size:1.1,bounce:1.25,chatty:.7,feet:.07,turnout:.3,arms:.015,rest:"smug",stands:{idle:["hip","crossed","pockets","sides"],listen:["crossed","hip","hips"],talk:["hip","sides","hips"]},idles:["look","hair","peace","sway","stretch","yawn","tilt"],talks:["you","open","offer","precise","roll","scold"],swaps:{hi:["wave","peace"],bow:["peace","yes"],heart:["peace","me"],shy:["neck","pout"],giggle:["laugh","giggle"],clap:["cheer","yes"],thumbsUp:["peace","yes"]},place:"rooftop"}};function Hg(i){let e=kg[i]??{};return{id:i,...Bg,...e,stands:{...Bg.stands,...e.stands}}}var L3=Object.keys(kg);var St=(i,e,t,n=!1)=>{let s=`(?<![\\p{L}\\p{M}])(?:${e})(?![\\p{L}\\p{M}])`,r=t?`(?:${s}|${t})`:s;return{name:i,pattern:new RegExp(n?`^[\\s"'\u201C\u201D\u201E\xAB\xBB\xA1\xBF(]*${r}`:r,"iu")}},gw=[St("laugh","h?(?:ha|he){2,}h?|lo+l|lmao|(?:ja|je){2,}|k{4,}|(?:rs){2,}|(?:\u0445\u0430|\u0445\u0435|\u0445\u0438|\u0445\u0456){2,}|\u0647{3,}","\u54C8\u54C8|\u563F\u563F|\u5475\u5475|\u3042\u306F\u306F|\u3048\u3078\u3078|\u3075\u3075|\u30CF\u30CF|\u314B\u314B|\u314E\u314E|\uD558\uD558|\uD5E4\uD5E4|\uD638\uD638|5{3,}|\u0E2E\u0E48\u0E32|\u0939\u093E\u0939\u093E|\u0939\u093E \u0939\u093E"),St("night","good ?night|sweet dreams|sleep (?:well|tight)|buenas noches|dulces sue\xF1os|bonne nuit|gute nacht|schlaf gut|buonanotte|sogni d'oro|boa noite|\u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u043D\u043E\u0447\u0438|\u043D\u0430 \u0434\u043E\u0431\u0440\u0430\u043D\u0456\u0447|\u0441\u043E\u043B\u043E\u0434\u043A\u0438\u0445 \u0441\u043D\u0456\u0432|iyi geceler|tatl\u0131 r\xFCyalar|dobranoc|selamat tidur|ch\xFAc ng\u1EE7 ngon|ng\u1EE7 ngon|welterusten|slaap lekker|god natt|sov gott|\u062A\u0635\u0628\u062D(?:\u064A\u0646)? \u0639\u0644\u0649 \u062E\u064A\u0631","\u304A\u3084\u3059\u307F|\uC798 \uC790|\uAD7F\uB098\uC787|\u665A\u5B89|\u0E23\u0E32\u0E15\u0E23\u0E35\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E34\u0E4C|\u0E1D\u0E31\u0E19\u0E14\u0E35|\u0936\u0941\u092D \u0930\u093E\u0924\u094D\u0930\u093F"),St("bye","bye(?:-?bye)?|goodbye|see you(?: (?:later|soon|tomorrow|then|around))?|talk (?:to you )?soon|take care|adi[\xF3o]s|hasta (?:luego|pronto|ma\xF1ana)|nos vemos|cu\xEDdate|au revoir|\xE0 (?:bient\xF4t|plus|demain)|tsch\xFCss|bis (?:bald|sp\xE4ter|morgen|dann)|auf wiedersehen|arrivederci|a (?:presto|dopo|domani)|tchau|at\xE9 (?:logo|mais|amanh\xE3|breve)|\u043F\u043E\u043A\u0430-\u043F\u043E\u043A\u0430|\u0434\u043E (?:\u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F|\u0432\u0441\u0442\u0440\u0435\u0447\u0438|\u0437\u0430\u0432\u0442\u0440\u0430|\u043F\u043E\u0431\u0430\u0447\u0435\u043D\u043D\u044F|\u0437\u0443\u0441\u0442\u0440\u0456\u0447\u0456)|\u0431\u0443\u0432\u0430\u0439|g\xF6r\xFC\u015F\xFCr\xFCz|ho\u015F\xE7a ?kal|g\xFCle g\xFCle|do (?:widzenia|zobaczenia|jutra)|na razie|sampai (?:jumpa|nanti|besok)|dadah|paalam|ingat ka|t\u1EA1m bi\u1EC7t|h\u1EB9n g\u1EB7p l\u1EA1i|doei|tot (?:ziens|straks|morgen)|hej ?d\xE5|vi ses|\u0645\u0639 \u0627\u0644\u0633\u0644\u0627\u0645\u0629|\u0625\u0644\u0649 \u0627\u0644\u0644\u0642\u0627\u0621|\u0623\u0631\u0627\u0643","\u3055\u3088\u3046\u306A\u3089|\u3055\u3088\u306A\u3089|\u307E\u305F\u306D|\u307E\u305F\u660E\u65E5|\u30D0\u30A4\u30D0\u30A4|\uC798 \uAC00|\uB610 \uBD10|\uB2E4\uC74C\uC5D0 \uBD10|\u518D\u89C1|\u518D\u898B|\u62DC\u62DC|\u660E\u5929\u89C1|\u660E\u5929\u898B|\u56DE\u5934\u89C1|\u0E25\u0E32\u0E01\u0E48\u0E2D\u0E19|\u0E40\u0E08\u0E2D\u0E01\u0E31\u0E19|\u0E1A\u0E4A\u0E32\u0E22\u0E1A\u0E32\u0E22|\u0905\u0932\u0935\u093F\u0926\u093E|\u092B\u093F\u0930 \u092E\u093F\u0932\u0947\u0902\u0917\u0947"),St("hello","hi+(?: there)?|hello+|hey+(?: there| you)?|hiya|howdy|good (?:morning|afternoon|evening)|welcome back|hola|buen(?:os d\xEDas|as tardes)|bienvenid[oa]|salut|bonjour|bonsoir|coucou|hallo|hall\xF6chen|guten (?:morgen|tag|abend)|moin|willkommen zur\xFCck|ciao|buon(?:giorno|asera)|bentornat[oa]|ol\xE1|oi|bom dia|boa tarde|bem-vind[oa]|\u043F\u0440\u0438\u0432\u0435\u0442(?:\u0438\u043A)?|\u0437\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439(?:\u0442\u0435)?|\u0434\u043E\u0431\u0440(?:\u043E\u0435 \u0443\u0442\u0440\u043E|\u044B\u0439 (?:\u0434\u0435\u043D\u044C|\u0432\u0435\u0447\u0435\u0440|\u0440\u0430\u043D\u043E\u043A))|\u0441 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435\u043C|\u043F\u0440\u0438\u0432\u0456\u0442(?:\u0438\u043A)?|merhaba|selam|g\xFCnayd\u0131n|ho\u015F geldin|cze\u015B\u0107|hejka|hej|dzie\u0144 dobry|dobry wiecz\xF3r|witaj|halo|hai(?=\\s*[,!])|selamat (?:pagi|siang|sore|malam|datang)|kumusta|kamusta|magandang (?:umaga|hapon|gabi)|xin ch\xE0o|ch\xE0o(?: (?:b\u1EA1n|anh|em|c\u1EADu|bu\u1ED5i s\xE1ng))?|hoi|goede(?:morgen|middag|navond)|hejsan|tjena|god (?:morgon|kv\xE4ll)|v\xE4lkommen tillbaka|\u0645\u0631\u062D\u0628\u0627|\u0623\u0647\u0644\u0627|\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643\u0645|\u0635\u0628\u0627\u062D \u0627\u0644\u062E\u064A\u0631|\u0645\u0633\u0627\u0621 \u0627\u0644\u062E\u064A\u0631","\u3053\u3093\u306B\u3061\u306F|\u3053\u3093\u3070\u3093\u306F|\u304A\u306F\u3088\u3046|\u3084\u3063\u307B|\u304A\u304B\u3048\u308A|\uC548\uB155|\uC5B4\uC11C \uC640|\uBC18\uAC00\uC6CC|\u4F60\u597D|\u60A8\u597D|\u65E9\u4E0A\u597D|\u65E9\u5B89|\u665A\u4E0A\u597D|\u6B22\u8FCE\u56DE\u6765|\u6B61\u8FCE\u56DE\u4F86|\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35|\u0E2B\u0E27\u0E31\u0E14\u0E14\u0E35|\u0E2D\u0E23\u0E38\u0E13\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E34\u0E4C|\u0928\u092E\u0938\u094D\u0924\u0947|\u0928\u092E\u0938\u094D\u0915\u093E\u0930|\u0939\u0948\u0932\u094B|\u0939\u093E\u092F|\u0938\u0941\u092A\u094D\u0930\u092D\u093E\u0924",!0),St("kidding","(?:just |only )?(?:kidding|teasing|joking|messing with you)|es broma|bromeo|je (?:plaisante|rigole|blague)|nur spa\xDF|(?:kleiner|war ein) scherz|scherz(?:o|avo)|sto scherzando|brincadeir(?:a|inha)|brincando|\u0448\u0443\u0447\u0443|\u0448\u0443\u0442\u043A\u0430|\u0436\u0430\u0440\u0442\u0443\u044E|\u0436\u0430\u0440\u0442|\u015Faka(?: yap\u0131yorum)?|bercanda|biro lang|joke lang|\u0111\xF9a (?:th\xF4i|ch\xFAt|t\xED)|grapje|skojar bara|\u0623\u0645\u0632\u062D","\u017Cartuj|\u5197\u8AC7|\u306A\u3093\u3066\u306D|\u3046\u305D\u3046\u305D|\uB18D\uB2F4|\uC7A5\uB09C\uC774|\u5F00\u73A9\u7B11|\u958B\u73A9\u7B11|\u9017\u4F60|\u0E25\u0E49\u0E2D\u0E40\u0E25\u0E48\u0E19|\u092E\u091C\u093C\u093E\u0915"),St("jealous","hmph|humph|jealous|(?:not|un)fair|how dare you|meanie|celos[oa]?|no es justo|jalou(?:x|se)|(?:pas|c'est pas) juste|eifers\xFCchtig|unfair|gemein|gelos[oa]|non \xE8 giusto|ciument[oa]|ci\xFAmes?|n\xE3o \xE9 justo|\u0440\u0435\u0432\u043D\u0443\u044E|\u043D\u0435\u0447\u0435\u0441\u0442\u043D\u043E|\u0440\u0435\u0432\u043D\u0443\u0454?|\u043D\u0435\u0447\u0435\u0441\u043D\u043E|haks\u0131zl\u0131k|nie fair|cemburu|nggak adil|(?:nag)?seselos|hindi patas|ghen(?: t\u1ECB)?|kh\xF4ng c\xF4ng b\u1EB1ng|jaloers|niet eerlijk|svartsjuk|avundsjuk|or\xE4ttvist|\u0623\u063A\u0627\u0631|\u063A\u064A\u0648\u0631[\u0629]?","k\u0131skan|zazdrosn|\u3075\u3093\u3063|\u3075\u30FC\u3093\u3060|\u305A\u308B\u3044|\u3084\u304D\u3082\u3061|\u30E4\u30AD\u30E2\u30C1|\u5AC9\u59AC|\uC9C8\uD22C|\uB108\uBB34\uD574|\uD765!|\u54FC|\u5403\u918B|\u4E0D\u516C\u5E73|\u0E2B\u0E36\u0E07|\u0E44\u0E21\u0E48\u0E22\u0E38\u0E15\u0E34\u0E18\u0E23\u0E23\u0E21|\u091C\u0932\u0928"),St("love","love you|miss(?:ed)? you|te (?:quiero|amo|adoro|extra\xF1\xE9|extra\xF1o)|je t'(?:aime|adore)|tu m'as manqu\xE9|liebe dich|hab dich lieb|(?:hab'?e? )?dich vermisst|vermisse dich|ti (?:amo|adoro|voglio bene)|mi sei mancat[oa]|(?:eu )?te amo|(?:senti )?saudades?|\u043B\u044E\u0431\u043B\u044E \u0442\u0435\u0431[\u044F\u0435]|\u0442\u0435\u0431[\u044F\u0435] (?:\u043E\u0447\u0435\u043D\u044C |\u0434\u0443\u0436\u0435 )?\u043B\u044E\u0431\u043B\u044E|\u0441\u043A\u0443\u0447\u0430(?:\u043B|\u043B\u0430|\u044E)|\u043A\u043E\u0445\u0430\u044E|\u0441\u0443\u043C\u0443\u0432\u0430(?:\u0432|\u043B\u0430)|seni (?:seviyorum|\xF6zledim)|kocham ci(?:\u0119|ebie)|t\u0119skni(?:\u0142am|\u0142em|\u0119)|(?:aku )?(?:sayang|cinta|kangen|rindu)(?: kamu)?|mahal kita|(?:na-?)?miss kita|y\xEAu (?:b\u1EA1n|anh|em|c\u1EADu)|nh\u1EDB (?:b\u1EA1n|anh|em|c\u1EADu)|hou van je|heb je gemist|\xE4lskar dig|saknat dig|\u0623\u062D\u0628\u0643|\u0627\u0634\u062A\u0642\u062A (?:\u0644\u0643|\u0625\u0644\u064A\u0643)","\u5927\u597D\u304D|\u611B\u3057\u3066\u308B|\u4F1A\u3044\u305F\u304B\u3063\u305F|\u597D\u304D\u3060\u3088|\uC0AC\uB791\uD574|\uC88B\uC544\uD574|\uBCF4\uACE0 \uC2F6|\u7231\u4F60|\u611B\u4F60|\u60F3\u4F60|\u559C\u6B22\u4F60|\u559C\u6B61\u4F60|\u0E23\u0E31\u0E01\u0E40\u0E18\u0E2D|\u0E23\u0E31\u0E01\u0E04\u0E38\u0E13|\u0E23\u0E31\u0E01\u0E19\u0E30|\u0E04\u0E34\u0E14\u0E16\u0E36\u0E07|\u092A\u094D\u092F\u093E\u0930 \u0915\u0930\u0924|\u092F\u093E\u0926 \u0906"),St("shy","blush(?:ing)?|embarrass(?:ed|ing)|(?:so|a (?:bit|little)) shy|flatter(?:ed|ing|er)|you'?re (?:too|so|very) (?:sweet|kind|nice)|aw+|qu\xE9 verg\xFCenza|me (?:sonrojo|da verg\xFCenza)|(?:tu me fais )?rougir|g\xEAn\xE9e?|(?:wie )?peinlich|werde (?:ganz )?rot|imbarazz\\p{L}*|arross\\p{L}*|que vergonha|(?:fiquei )?corad[ao]|\u0441\u043C\u0443\u0449\u0430\\p{L}*|\u0441\u0442\u0435\u0441\u043D\u044F\\p{L}*|\u0441\u043E\u0440\u043E\u043C\u043D\u043E|utand\u0131m|utand\u0131rma|malu|nahihiya|ng\u1EA1i(?: qu\xE1)?|x\u1EA5u h\u1ED5|blozen|verlegen|rodna\\p{L}*|generad|\u0645\u062D\u0631\u062C[\u0629]?|\u0623\u062E\u062C\u0644","zawstydz|rumieni|\u7167\u308C|\u6065\u305A\u304B\u3057|\uBD80\uB044|\uC465\uC2A4|\u5BB3\u7F9E|\u4E0D\u597D\u610F\u601D|\u0E40\u0E02\u0E34\u0E19|\u0936\u0930\u094D\u092E"),St("sorry","(?:i'?m |so )?sorry|apologi[sz]e|my bad|forgive me|lo siento|perd[\xF3o]n(?:ame)?|disculpa(?:me)?|d\xE9sol\xE9e?|pardon(?:ne-moi)?|tut mir (?:so |sehr )?leid|entschuldig(?:e|ung)|verzeih|mi dispiace|scusa(?:mi)?|desculp(?:a|e)|me perdoa|sinto muito|\u043F\u0440\u043E\u0441\u0442\u0438(?:\u0442\u0435)?|\u0438\u0437\u0432\u0438\u043D\u0438(?:\u0442\u0435)?|\u043C\u043D\u0435 (?:\u043E\u0447\u0435\u043D\u044C )?\u0436\u0430\u043B\u044C|\u0432\u0438\u0431\u0430\u0447(?:\u0442\u0435)?|\u043C\u0435\u043D\u0456 (?:\u0434\u0443\u0436\u0435 )?\u0448\u043A\u043E\u0434\u0430|\xF6z\xFCr dilerim|\xFCzg\xFCn\xFCm|affet|przepraszam|przykro mi|maaf(?:kan)?|pasensya|paumanhin|sorry|xin l\u1ED7i|het spijt me|f\xF6rl\xE5t|(?:jag \xE4r )?ledsen|\u0622\u0633\u0641[\u0629]?|\u0639\u0630\u0631\u0627|\u0633\u0627\u0645\u062D\u0646\u064A","\u3054\u3081\u3093|\u3059\u307F\u307E\u305B\u3093|\u7533\u3057\u8A33|\uBBF8\uC548|\uC8C4\uC1A1|\u5BF9\u4E0D\u8D77|\u5C0D\u4E0D\u8D77|\u62B1\u6B49|\u0E02\u0E2D\u0E42\u0E17\u0E29|\u092E\u093E\u092B\u093C|\u092E\u093E\u092B"),St("sad","sad(?:ly)?|cry(?:ing)?|lonely|heart ?br(?:eak\\p{L}*|oken)|(?:that|this) (?:sounds|must be|is) (?:really |so )?(?:tough|hard|rough|awful|terrible|painful)|poor thing|passed away|grie(?:f|ving)|triste(?:za)?|llor(?:ar|es|ando)|qu\xE9 (?:pena|duro)|(?:me |te )?duele|pleur\\p{L}*|c'est (?:si |vraiment |trop )?(?:dur|dommage)|traurig|weinen|einsam|schlimm|triste|piang\\p{L}*|dolore|chor(?:ar|ando)|que pena|d\xF3i|\u0433\u0440\u0443\u0441\u0442\u043D\u043E|\u043F\u0435\u0447\u0430\u043B\u044C\u043D\u043E|\u0442\u044F\u0436\u0435\u043B\u043E|\u043F\u043B\u0430\u0447\u044C|\u043E\u0434\u0438\u043D\u043E\u043A\u043E|\u0431\u043E\u043B\u044C\u043D\u043E|\u0441\u0443\u043C\u043D\u043E|\u0432\u0430\u0436\u043A\u043E|\u0441\u0430\u043C\u043E\u0442\u043D\u044C\u043E|\u0431\u043E\u043B\u044F\u0447\u0435|\xFCz\xFCc\xFC|a\u011Fla\\p{L}*|yaln\u0131z|ac\u0131|smutno|p\u0142acz|ci\u0119\u017Cko|sedih|menangis|kesepian|berat|malungkot|umiyak|masakit|bu\u1ED3n(?! ng\u1EE7)|kh\xF3c|c\xF4 \u0111\u01A1n|\u0111au|verdrietig|huilen|eenzaam|ledsamt|gr\xE5ta|ensam|jobbigt|\u062D\u0632\u064A\u0646[\u0629]?|\u062A\u0628\u0643[\u064A\u0649]|\u0648\u062D\u064A\u062F[\u0629]?|\u0645\u0624\u0644\u0645","smutn|\u60B2\u3057|\u3064\u3089\u3044|\u8F9B\u3044|\u5BC2\u3057|\u6CE3|\uC2AC\uD504|\uC2AC\uD37C|\uD798\uB4E4|\uC678\uB85C|\uC6B8\uC9C0|\uC544\uD504|\u96BE\u8FC7|\u96E3\u904E|\u4F24\u5FC3|\u50B7\u5FC3|\u54ED|\u5B64\u5355|\u5B64\u55AE|\u0E40\u0E28\u0E23\u0E49\u0E32|\u0E40\u0E2A\u0E35\u0E22\u0E43\u0E08|\u0E23\u0E49\u0E2D\u0E07\u0E44\u0E2B\u0E49|\u0E40\u0E2B\u0E07\u0E32|\u0926\u0941\u0916|\u0909\u0926\u093E\u0938|\u0905\u0915\u0947\u0932|\u0926\u0930\u094D\u0926"),St("comfort","don'?t worry|it'?s (?:okay|ok|alright|all right)|i'?m (?:right )?here(?: for you)?|take your time|(?:deep )?breath(?:e|s)?|(?:big |a )?hugs?|you'?re not alone|no te preocupes|estoy aqu\xED|(?:un )?abrazo|tranquil[oa]|(?:ne )?t'inqui\xE8te(?: pas)?|je suis l\xE0|c\xE2lin|keine sorge|ich bin (?:f\xFCr dich )?da|umarmung|alles (?:gut|wird gut)|non (?:ti )?preoccupar(?:e|ti)|sono qui|abbraccio|n\xE3o se preocup[ea]|(?:eu )?estou aqui|(?:um )?abra\xE7o|\u043D\u0435 (?:\u0432\u043E\u043B\u043D\u0443\u0439\u0441\u044F|\u043F\u0435\u0440\u0435\u0436\u0438\u0432\u0430\u0439)|\u044F (?:\u0440\u044F\u0434\u043E\u043C|\u0437\u0434\u0435\u0441\u044C|\u043F\u043E\u0440\u0443\u0447|\u0442\u0443\u0442)|\u043E\u0431\u043D\u0438\u043C\u0430\u044E|\u0432\u0441\u0435 \u0431\u0443\u0434\u0435 \u0434\u043E\u0431\u0440\u0435|\u043D\u0435 \u0445\u0432\u0438\u043B\u044E\u0439\u0441\u044F|\u043E\u0431\u0456\u0439\u043C\u0430\u044E|merak etme|(?:ben )?buraday\u0131m|sar\u0131l\u0131yorum|nie martw si\u0119|jestem (?:tu|przy tobie)|przytul\\p{L}*|jangan (?:khawatir|cemas)|aku di sini|peluk|'?wag kang mag-?alala|nandito (?:lang )?ako|yakap|\u0111\u1EEBng lo(?: l\u1EAFng)?|(?:m\xECnh|em|anh|t\xF4i) (?:\u1EDF|lu\xF4n \u1EDF) \u0111\xE2y|\xF4m|maak je geen zorgen|ik ben er|knuffel|oroa dig inte|jag \xE4r h\xE4r|kram|\u0644\u0627 \u062A\u0642\u0644\u0642[\u064A]?|\u0623\u0646\u0627 \u0647\u0646\u0627|\u0639\u0646\u0627\u0642","\u5927\u4E08\u592B|\u5FC3\u914D\u3057\u306A\u3044\u3067|\u305D\u3070\u306B\u3044\u308B|\u304E\u3085|\uAD1C\uCC2E\uC544|\uAC71\uC815|\uC606\uC5D0 \uC788|\uC548\uC544|\u6CA1\u5173\u7CFB|\u6C92\u95DC\u4FC2|\u522B\u62C5\u5FC3|\u5225\u64D4\u5FC3|\u6211\u5728\u8FD9|\u6211\u5728\u9019|\u62B1\u62B1|\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E47\u0E19\u0E44\u0E23|\u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E07\u0E27\u0E25|\u0E01\u0E2D\u0E14|\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E23\u0E07\u0E19\u0E35\u0E49|\u091A\u093F\u0902\u0924\u093E \u092E\u0924|\u092E\u0948\u0902 \u092F\u0939\u093E\u0901|\u0917\u0932\u0947"),St("courage","you(?:'?ve| have)? got this|you can do (?:it|this|anything)|keep (?:it up|going)|(?:i )?believe in you|go for it|don'?t give up|t\xFA puedes|\xE1nimo|creo en ti|no te rindas|tu (?:peux|vas) (?:le faire|y arriver)|courage|je crois en toi|(?:du )?schaffst (?:du )?das|ich glaub'?e? an dich|ce la (?:puoi fare|fai|farai)|credo in te|forza|(?:voc\xEA )?consegue|acredito em (?:voc\xEA|ti)|for\xE7a|\u0443 \u0442\u0435\u0431\u044F (?:\u0432\u0441[\u0435\u0451] )?\u043F\u043E\u043B\u0443\u0447\u0438\u0442\u0441\u044F|\u0432\u0435\u0440\u044E \u0432 \u0442\u0435\u0431\u044F|\u0434\u0435\u0440\u0436\u0438\u0441\u044C|\u0442\u044B (?:\u0441)?\u043C\u043E\u0436\u0435\u0448\u044C|\u0443 \u0442\u0435\u0431\u0435 (?:\u0432\u0441\u0435 )?\u0432\u0438\u0439\u0434\u0435|\u0432\u0456\u0440\u044E \u0432 \u0442\u0435\u0431\u0435|\u0442\u0440\u0438\u043C\u0430\u0439\u0441\u044F|yapabilirsin|ba\u015Far\u0131rs\u0131n|sana inan\u0131yorum|dasz rad\u0119|wierz\u0119 w ciebie|(?:kamu )?pasti bisa|semangat|kaya mo(?: '?yan)?|laban|(?:b\u1EA1n|c\u1EADu|em|anh) l\xE0m \u0111\u01B0\u1EE3c|c\u1ED1 (?:l\xEAn|g\u1EAFng)|(?:je kan het|dat kun je)|zet '?m op|du (?:klarar|fixar) det|k\xE4mpa|\u062A\u0633\u062A\u0637\u064A\u0639|\u0623\u0624\u0645\u0646 \u0628\u0643|\u0644\u0627 \u062A\u0633\u062A\u0633\u0644\u0645","\u304C\u3093\u3070\u3063\u3066|\u9811\u5F35\u3063\u3066|\u9811\u5F35\u308C|\u5FDC\u63F4|\uD30C\uC774\uD305|\uD654\uC774\uD305|\uD798\uB0B4|\uD560 \uC218 \uC788|\u52A0\u6CB9|\u4F60\u53EF\u4EE5\u7684|\u4F60\u80FD\u884C|\u76F8\u4FE1\u4F60|\u0E2A\u0E39\u0E49 ?\u0E46|\u0E17\u0E33\u0E44\u0E14\u0E49|\u0E40\u0E18\u0E2D\u0E17\u0E33\u0E44\u0E14\u0E49|\u0915\u0930 \u0938\u0915\u0924|\u0939\u093E\u0930 \u092E\u0924"),St("great","yay+|i (?:really |just |absolutely )?(?:love|adore)|me encanta|j'adore|ich liebe|adoro|\u043E\u0431\u043E\u0436\u0430\u044E|uwielbiam|wo+ ?ho+o*|hoo?ray|congrat(?:s|ulations)|amazing|awesome|incredible|fantastic|(?:so |really )?proud of you|you did it|wonderful|brilliant|that'?s (?:so |really )?(?:great|cool|exciting)|incre\xEDble|genial|felic(?:idades|itaciones)|qu\xE9 (?:bien|guay|emoci\xF3n|ch\xE9vere)|estupendo|maravillos[oa]|lo lograste|g\xE9nial|bravo|f\xE9licitations|incroyable|formidable|trop (?:bien|cool)|toll|wunderbar|(?:herzlichen )?gl\xFCckwunsch|gro\xDFartig|fantastisch|wahnsinn|super|fantastic[oa]|complimenti|incredibile|che bello|evviva|incr\xEDvel|parab\xE9ns|maravilhos[oa]|que (?:legal|demais|bom)|\u0443\u0440\u0430|\u043F\u043E\u0437\u0434\u0440\u0430\u0432\u043B\u044F\u044E|\u043F\u043E\u0442\u0440\u044F\u0441\u0430\u044E\u0449\u0435|\u043A\u0440\u0443\u0442\u043E|\u043E\u0442\u043B\u0438\u0447\u043D\u043E|\u043C\u043E\u043B\u043E\u0434\u0435\u0446|\u0437\u0434\u043E\u0440\u043E\u0432\u043E|\u0447\u0443\u0434\u043E\u0432\u043E|\u043C\u043E\u043B\u043E\u0434\u0435\u0446\u044C|\u043D\u0435\u0439\u043C\u043E\u0432\u0456\u0440\u043D\u043E|harika|tebrikler|m\xFCthi\u015F|muhte\u015Fem|aferin|ya\u015Fas\u0131n|gratulacje|gratuluj\u0119|\u015Bwietnie|wspaniale|niesamowite|brawo|hurra|hebat|keren|luar biasa|selamat ya|mantap|(?:ang )?galing|binabati|ang saya|tuy\u1EC7t(?: v\u1EDDi| qu\xE1)?|ch\xFAc m\u1EEBng|gi\u1ECFi qu\xE1|geweldig|gefeliciteerd|wat (?:leuk|goed)|hoera|grattis|fantastiskt|j\xE4ttebra|h\xE4ftigt|underbart|hurra|\u0631\u0627\u0626\u0639[\u0629]?|\u0645\u0628\u0631\u0648\u0643|\u0645\u0630\u0647\u0644|\u0645\u0645\u062A\u0627\u0632|\u0623\u062D\u0633\u0646\u062A","\u3059\u3054\u3044|\u3059\u3054\u30FC\u3044|\u304A\u3081\u3067\u3068|\u3084\u3063\u305F\u30FC|\u3084\u3063\u305F|\u6700\u9AD8|\u7D20\u6674\u3089\u3057|\u3055\u3059\u304C|\uB300\uBC15|\uCD95\uD558|\uCD5C\uACE0|\uBA4B\uC9C0|\uBA4B\uC838|\uC798\uD588|\u592A\u68D2|\u606D\u559C|\u5389\u5BB3|\u53B2\u5BB3|\u771F\u68D2|\u597D\u68D2|\u0E2A\u0E38\u0E14\u0E22\u0E2D\u0E14|\u0E22\u0E34\u0E19\u0E14\u0E35\u0E14\u0E49\u0E27\u0E22|\u0E40\u0E22\u0E35\u0E48\u0E22\u0E21|\u0E40\u0E01\u0E48\u0E07\u0E21\u0E32\u0E01|\u092C\u0927\u093E\u0908|\u0936\u093E\u0928\u0926\u093E\u0930|\u0935\u093E\u0939|\u0915\u092E\u093E\u0932|\u092C\u0939\u0941\u0924 \u092C\u0922\u093C\u093F\u092F\u093E"),St("wow","wow+|whoa+|oh my(?: (?:god|gosh|goodness))?|omg|no way|(?:really|seriously|what|for real)(?=\\s*[?!])|en serio|de verdad|no puede ser|dios m\xEDo|madre m\xEDa|(?:ah bon|vraiment|s\xE9rieux)(?=\\s*[?!])|c'est pas vrai|oh l\xE0 l\xE0|(?:wirklich|echt|ernsthaft)(?=\\s*[?!])|unglaublich|(?:davvero|sul serio)(?=\\s*[?!])|non ci credo|mamma mia|(?:s\xE9rio|jura)(?=\\s*[?!])|nossa(?=\\s*[,!])|meu deus|caramba|\u043D\u0438\u0447\u0435\u0433\u043E \u0441\u0435\u0431\u0435|(?:\u043F\u0440\u0430\u0432\u0434\u0430|\u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E|\u0441\u043F\u0440\u0430\u0432\u0434\u0456|\u0441\u0435\u0440\u0439\u043E\u0437\u043D\u043E)(?=\\s*[?!])|\u043D\u0435\u0443\u0436\u0435\u043B\u0438|\u0434\u0430 \u043B\u0430\u0434\u043D\u043E|\u043E\u0433\u043E+|\u043D\u0456\u0447\u043E\u0433\u043E \u0441\u043E\u0431\u0456|(?:ger\xE7ekten|cidden)(?: mi)?(?=\\s*[?!])|inanm\u0131yorum|vay(?: can\u0131na| be)?|(?:naprawd\u0119|serio)(?=\\s*[?!])|nie wierz\u0119|o rany|(?:serius|masa|beneran)(?=\\s*[?!])|astaga|ya ampun|(?:talaga|totoo)(?=\\s*[?!])|grabe|(?:th\u1EADt|th\u1EBF)(?: (?:sao|h\u1EA3|\xE0|\u01B0))(?=\\s*[?!])|tr\u1EDDi \u01A1i|\xF4i|(?:echt waar|meen je dat)(?=\\s*[?!])|(?:verkligen|menar du allvar)(?=\\s*[?!])|oj+|\u062D\u0642\u0627(?=\\s*[\u061F?!])|\u064A\u0627 \u0625\u0644\u0647\u064A|\u0645\u0639\u0642\u0648\u0644|\u0648\u0627\u0648","\u3048\u3063|\u3048\u3048\u3063|\u3048\u30FC|\u307E\u3058|\u30DE\u30B8|\u3046\u305D[!\uFF01?\uFF1F]|\u672C\u5F53[?\uFF1F]|\u308F\u3042|\uC9C4\uC9DC[?\uFF1F!]|\uC815\uB9D0[?\uFF1F!]|\uD5D0|\uC138\uC0C1\uC5D0|\uC6B0\uC640|\uC640\uC544|\u771F\u7684[\u5417\u55CE]|\u5929\u554A|\u5929\u54EA|\u54C7|\u4E0D\u4F1A\u5427|\u4E0D\u6703\u5427|\u0E08\u0E23\u0E34\u0E07\u0E40\u0E2B\u0E23\u0E2D|\u0E42\u0E2D\u0E49\u0E42\u0E2B|\u0E27\u0E49\u0E32\u0E27|\u0938\u091A \u092E\u0947\u0902|\u0905\u0930\u0947 \u0935\u093E\u0939|\u0939\u0947 \u092D\u0917\u0935\u093E\u0928"),St("thanks","thank(?:s| you)(?: (?:so|very) much| a lot)?|gracias|(?:un grand )?merci(?: beaucoup)?|danke(?: sch\xF6n| dir)?|vielen dank|grazie(?: mille)?|obrigad[oa]|valeu|\u0441\u043F\u0430\u0441\u0438\u0431\u043E|\u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0440\u044E|\u0434\u044F\u043A\u0443\u044E|te\u015Fekk\xFCr(?:ler| ederim)|sa\u011F ?ol|dzi\u0119kuj\u0119|dzi\u0119ki|terima ?kasih|makasih|salamat|c\u1EA3m \u01A1n|c\xE1m \u01A1n|bedankt|dank je(?: wel)?|tack(?: s\xE5 mycket)?|\u0634\u0643\u0631\u0627|\u0623\u0634\u0643\u0631\u0643","\u3042\u308A\u304C\u3068|\uAC10\uC0AC|\uACE0\uB9C8\uC6CC|\uACE0\uB9D9|\u8C22\u8C22|\u8B1D\u8B1D|\u591A\u8C22|\u591A\u8B1D|\u0E02\u0E2D\u0E1A\u0E04\u0E38\u0E13|\u0E02\u0E2D\u0E1A\u0E43\u0E08|\u0927\u0928\u094D\u092F\u0935\u093E\u0926|\u0936\u0941\u0915\u094D\u0930\u093F\u092F\u093E"),St("angry","(?:so |really )?(?:angry|furious|mad at)|unacceptable|enojad[oa]|furios[oa]|en col\xE8re|furieu(?:x|se)|w\xFCtend|stinksauer|arrabbiat[oa]|com raiva|zangad[oa]|\u0437\u043B\u044E\u0441\u044C|\u0437\u043B\u0430\u044F|\u0431\u0435\u0441\u0438\u0442|\u0437\u043B\u044E\u0441\u044F|\u0434\u0440\u0430\u0442\u0443\u0454|k\u0131zg\u0131n\u0131m?|sinirl\\p{L}*|marah|kesal|galit|naiinis|t\u1EE9c(?: gi\u1EADn)?|boos|woedend|arg|f\xF6rbannad|\u063A\u0627\u0636\u0628[\u0629]?","w\u015Bciek|z\u0142a na|\u6012\u3063\u3066|\u6012\u308B|\u30E0\u30AB|\uD654\uB098|\uD654\uB0AC|\uC9DC\uC99D|\u751F\u6C14|\u751F\u6C23|\u6C14\u6B7B|\u6C23\u6B7B|\u0E42\u0E01\u0E23\u0E18|\u0E42\u0E21\u0E42\u0E2B|\u0917\u0941\u0938\u094D\u0938\u093E"),St("sleepy","yawn(?:s|ing)?|sleepy|(?:so |really )?(?:tired|exhausted)|bed ?time|cansad[oa]|(?:tengo )?sue\xF1o|agotad[oa]|fatigu\xE9e?|(?:j'ai )?sommeil|crev\xE9e?|m\xFCde|ersch\xF6pft|stanc[oa]|(?:ho )?sonno|com sono|exaust[oa]|\u0443\u0441\u0442\u0430\u043B[\u0430\u0438]?|\u0441\u043E\u043D\u043D\\p{L}*|\u0432\u0442\u043E\u043C\u0438\u043B\\p{L}*|\u0441\u043F\u0430\u0442\u0438|uykum|yorgun\\p{L}*|zm\u0119czon[aey]|\u015Bpi\u0105c[aey]|ngantuk|capek|lelah|(?:in)?aantok|pagod|bu\u1ED3n ng\u1EE7|m\u1EC7t(?: m\u1ECFi)?|slaperig|moe|uitgeput|tr\xF6tt|s\xF6mnig|\u0646\u0639\u0633\u0627\u0646[\u0629]?|\u0645\u062A\u0639\u0628[\u0629]?","\u7720\u3044|\u7720\u305F|\u306D\u3080|\u75B2\u308C\u305F|\uC878\uB824|\uC878\uB9AC|\uD53C\uACE4|\u56F0\u4E86|\u597D\u56F0|\u597D\u7D2F|\u7D2F\u4E86|\u0E07\u0E48\u0E27\u0E07|\u0E40\u0E2B\u0E19\u0E37\u0E48\u0E2D\u0E22|\u0928\u0940\u0902\u0926|\u0925\u0915"),St("unsure","i don'?t know|(?:no|not a) (?:idea|clue)|(?:i'?m )?not (?:so |really |quite )?sure|who knows|beats me|no (?:lo )?s\xE9|ni idea|qui\xE9n sabe|(?:je )?(?:ne )?sais pas|aucune id\xE9e|qui sait|wei\xDF (?:ich |es )?(?:auch )?nicht|keine ahnung|wer wei\xDF|non (?:lo )?so|boh|chiss\xE0|n\xE3o sei|sei l\xE1|quem sabe|\u043D\u0435 (?:\u0437\u043D\u0430\u044E|\u0443\u0432\u0435\u0440\u0435\u043D\u0430?|\u0432\u043F\u0435\u0432\u043D\u0435\u043D\\p{L}*)|(?:\u043A\u0442\u043E|\u0445\u0442\u043E) (?:\u0437\u043D\u0430\u0435\u0442|\u0437\u043D\u0430\u0454)|\u0431\u0435\u0437 \u043F\u043E\u043D\u044F\u0442\u0438\u044F|bilmiyorum|bilmem|emin de\u011Filim|kim bilir|nie (?:wiem|jestem pewn[ay])|kto wie|(?:ng?gak|tidak) (?:tahu|tau|yakin)|entah(?:lah)?|ewan(?: ko)?|hindi ko alam|(?:kh\xF4ng|ch\u1EB3ng) (?:bi\u1EBFt|ch\u1EAFc)|weet (?:ik )?(?:het )?niet|geen idee|wie weet|vet (?:jag )?inte|ingen aning|vem vet|\u0644\u0627 (?:\u0623\u0639\u0631\u0641|\u0623\u062F\u0631\u064A|\u0623\u0639\u0644\u0645)|\u0645\u0646 \u064A\u062F\u0631\u064A","\u308F\u304B\u3089\u306A\u3044|\u5206\u304B\u3089\u306A\u3044|\u3055\u3042\u306D|\u3069\u3046\u304B\u306A|\uBAB0\uB77C|\uBAA8\uB974\uACA0|\uAE00\uC384|\u4E0D\u77E5\u9053|\u4E0D\u6E05\u695A|\u4E0D\u786E\u5B9A|\u4E0D\u78BA\u5B9A|\u8C01\u77E5\u9053|\u8AB0\u77E5\u9053|\u0E44\u0E21\u0E48\u0E23\u0E39\u0E49|\u0E44\u0E21\u0E48\u0E41\u0E19\u0E48\u0E43\u0E08|\u092A\u0924\u093E \u0928\u0939\u0940\u0902|\u0936\u093E\u092F\u0926"),St("think","h+m+|m{3,}|let me (?:think|see)|i wonder|good question|well(?=,)|d\xE9jame (?:pensar|ver)|a ver|mmm+|buena pregunta|voyons(?: voir)?|laisse-moi r\xE9fl\xE9chir|bonne question|lass mich (?:mal )?(?:\xFCberlegen|nachdenken|sehen)|mal (?:sehen|\xFCberlegen)|gute frage|fammi (?:pensare|vedere)|vediamo|bella domanda|deixa eu (?:pensar|ver)|vejamos|boa pergunta|\u0434\u0430\u0439(?:\u0442\u0435)? (?:\u043C\u043D\u0435 )?\u043F\u043E\u0434\u0443\u043C\u0430\u0442\u044C|\u0445\u043C+|\u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u043E|\u0445\u043E\u0440\u043E\u0448\u0438\u0439 \u0432\u043E\u043F\u0440\u043E\u0441|\u0434\u0430\u0439 (?:\u043C\u0435\u043D\u0456 )?\u043F\u043E\u0434\u0443\u043C\u0430\u0442\u0438|\u0446\u0456\u043A\u0430\u0432\u043E|d\xFC\u015F\xFCneyim|bakal\u0131m|g\xFCzel soru|niech (?:pomy\u015Bl\u0119|si\u0119 zastanowi\u0119)|zobaczmy|dobre pytanie|(?:coba )?(?:aku |biar )?pikir(?: dulu)?|pertanyaan bagus|pag-?iisipan ko|tingnan (?:ko|natin)|\u0111\u1EC3 (?:m\xECnh|t\xF4i|em|anh) (?:ngh\u0129|xem)|(?:even|laat me) (?:denken|kijken)|goede vraag|l\xE5t mig (?:t\xE4nka|se)|f\xE5 se|bra fr\xE5ga|\u062F\u0639\u0646\u064A \u0623\u0641\u0643\u0631|\u0644\u0646\u0631\u0649|\u0633\u0624\u0627\u0644 \u062C\u064A\u062F","\u3046\u30FC\u3093|\u3093\u30FC|\u3048\u3048\u3068|\u3048\u30FC\u3068|\u305D\u3046\u3060\u306A|\u305D\u3046\u306D\u3048|\u8003\u3048|\uC74C[.\u2026~ ,]|\uC0DD\uAC01\uD574|\u8BA9\u6211\u60F3\u60F3|\u8B93\u6211\u60F3\u60F3|\u6211\u60F3\u60F3|\u55EF[\u2026\uFF0C,]|\u597D\u95EE\u9898|\u597D\u554F\u984C|\u0E2D\u0E37\u0E21|\u0E02\u0E2D\u0E04\u0E34\u0E14|\u0938\u094B\u091A\u0928\u0947 \u0926\u094B|\u0939\u092E\u094D\u092E"),St("idea","guess what|(?:how|what) about|what if|here'?s (?:an idea|a thought|the thing)|by the way|fun fact|did you know|i(?:'?ve| have)? (?:got )?an idea|oh,? (?:and|wait)|qu\xE9 tal si|(?:sabes|adivina) qu\xE9|sab\xEDas que|por cierto|(?:tengo )?una idea|et si|(?:tu )?(?:savais|sais) (?:que|quoi)|devine|au fait|(?:j'ai )?une id\xE9e|wie w\xE4r(?:e|'?s)|(?:wei\xDFt|wusstest) du|rate mal|\xFCbrigens|(?:hab )?(?:eine|'?ne) idee|che ne dici|(?:lo )?sa(?:i|pevi) (?:che|cosa)|indovina|a proposito|(?:ho )?un'idea|que tal|(?:sabe|sabia) (?:que|o qu\xEA)|adivinha|a prop\xF3sito|(?:tive )?uma ideia|\u0430 (?:\u0447\u0442\u043E,? \u0435\u0441\u043B\u0438|\u0434\u0430\u0432\u0430\u0439)|(?:\u0437\u043D\u0430\u0435\u0448\u044C|\u0443\u0433\u0430\u0434\u0430\u0439) \u0447\u0442\u043E|\u043A\u0441\u0442\u0430\u0442\u0438|(?:\u0435\u0441\u0442\u044C )?\u0438\u0434\u0435\u044F|(?:\u0430 )?\u0449\u043E,? \u044F\u043A\u0449\u043E|\u0434\u043E \u0440\u0435\u0447\u0456|(?:\u0454 )?\u0456\u0434\u0435\u044F|(?:ya )?peki ya|biliyor mu(?:sun|ydun)|bu arada|(?:bir )?fikrim var|a (?:mo\u017Ce|gdyby)|wiesz co|zgadnij|przy okazji|(?:mam )?pomys\u0142|(?:gimana|bagaimana) kalau|tahu ng?gak|ngomong-ngomong|(?:aku )?(?:punya|ada) ide|alam mo ba|paano kung|hulaan mo|(?:may )?ideya|hay l\xE0|(?:b\u1EA1n|c\u1EADu|em|anh) (?:c\xF3 )?bi\u1EBFt (?:kh\xF4ng|g\xEC)|\u0111o\xE1n xem|nh\xE2n ti\u1EC7n|wat als|(?:weet|wist) je|raad eens|trouwens|(?:ik heb )?een idee|(?:vad|hur) (?:s\xE4gs )?om|(?:vet|visste) du|gissa|f\xF6rresten|(?:en )?id\xE9|\u0645\u0627\u0630\u0627 \u0644\u0648|\u0647\u0644 \u062A\u0639\u0644\u0645|\u0628\u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629|(?:\u0644\u062F\u064A )?\u0641\u0643\u0631\u0629|\u062E\u0645\u0646","\u306D\u3048\u306D\u3048|\u77E5\u3063\u3066\u308B[?\uFF1F]|\u3068\u3053\u308D\u3067|\u305D\u3046\u3044\u3048\u3070|\u3044\u3044\u3053\u3068|\u601D\u3044\u3064|\uC5B4\uB54C[?\uFF1F]|\uADF8\uAC70 \uC54C\uC544|\uADF8\uB7F0\uB370 \uB9D0|\uB9DE\uB2E4|\uC788\uC796\uC544|\u8981\u4E0D|\u4F60\u77E5\u9053[\u5417\u55CE]|\u5BF9\u4E86|\u5C0D\u4E86|\u731C\u731C|\u8BDD\u8BF4|\u8A71\u8AAA|\u6709\u4E2A\u4E3B\u610F|\u6709\u500B\u4E3B\u610F|\u0E23\u0E39\u0E49\u0E44\u0E2B\u0E21|\u0E27\u0E48\u0E32\u0E41\u0E15\u0E48|\u0E17\u0E32\u0E22\u0E2A\u0E34|\u0E21\u0E35\u0E44\u0E2D\u0E40\u0E14\u0E35\u0E22|\u0915\u094D\u092F\u093E \u0939\u094B\u0917\u093E \u0905\u0917\u0930|\u092A\u0924\u093E \u0939\u0948|\u0935\u0948\u0938\u0947|\u0906\u0907\u0921\u093F\u092F\u093E"),St("secret","(?:a |our |little )?secret|between (?:you and me|us)|come closer|secreto|entre (?:t\xFA y yo|nosotros|nous|n\xF3s)|ac\xE9rcate|geheimnis|unter uns|komm n\xE4her|segreto|tra (?:noi|me e te)|avvicinati|segredo|chega mais perto|\u0441\u0435\u043A\u0440\u0435\u0442|\u043C\u0435\u0436\u0434\u0443 \u043D\u0430\u043C\u0438|\u043F\u043E \u0441\u0435\u043A\u0440\u0435\u0442\u0443|\u0442\u0430\u0454\u043C\u043D\u0438\u0446\\p{L}*|\u043C\u0456\u0436 \u043D\u0430\u043C\u0438|s\u0131r|aram\u0131zda|yakla\u015F|sekret|tajemnic\\p{L}*|mi\u0119dzy nami|rahasia|(?:antara )?kita berdua|sikreto|(?:sa )?ating dalawa|b\xED m\u1EADt|geheim(?:pje)?|onder ons|hemlig\\p{L}*|mellan oss|\u0633\u0631(?: \u0628\u064A\u0646\u0646\u0627)?|\u0628\u064A\u0646\u0646\u0627","\u5185\u7DD2|\u306A\u3044\u3057\u3087|\u79D8\u5BC6|\u3053\u3053\u3060\u3051|\uBE44\uBC00|\uC6B0\uB9AC\uB07C\uB9AC|\u79D8\u5BC6|\u6084\u6084|\u0E04\u0E27\u0E32\u0E21\u0E25\u0E31\u0E1A|\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E40\u0E23\u0E32|\u0930\u093E\u091C\u093C|\u0939\u092E\u093E\u0930\u0947 \u092C\u0940\u091A"),St("careful","promise me|don'?t you dare|you(?:'?d)? better|be (?:careful|good)|don'?t forget|remember to|no (?:te )?olvides|(?:ten )?cuidado|prom\xE9teme|n'oublie(?: pas)?|(?:fais )?attention|promets-moi|vergiss (?:das |es )?nicht|pass auf(?: dich auf)?|versprich mir|non dimenticar(?:e|ti)|(?:fai )?attenzione|promettimi|n\xE3o (?:se )?esque(?:\xE7|c)a|(?:tome )?cuidado|promete|\u043D\u0435 \u0437\u0430\u0431\u0443\u0434\u044C|\u043E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E|\u0431\u0435\u0440\u0435\u0433\u0438 \u0441\u0435\u0431\u044F|\u043E\u0431\u0435\u0449\u0430\u0439|\u043E\u0431\u0435\u0440\u0435\u0436\u043D\u043E|\u043F\u043E\u043E\u0431\u0456\u0446\u044F\u0439|unutma|dikkat(?: et| ol)?|s\xF6z ver|nie zapomnij|uwa\u017Caj|obiecaj|jangan lupa|hati-hati|janji ya|huwag (?:mong )?kalimutan|mag-?ingat|ipangako mo|\u0111\u1EEBng qu\xEAn|c\u1EA9n th\u1EADn|h\u1EE9a (?:\u0111i|nh\xE9)|vergeet (?:het )?niet|pas op|voorzichtig|beloof me|gl\xF6m inte|var f\xF6rsiktig|lova mig|\u0644\u0627 \u062A\u0646\u0633[\u0649\u064A]?|\u0643\u0646 \u062D\u0630\u0631\u0627|\u0627\u0646\u062A\u0628\u0647|\u0639\u062F\u0646\u064A","\u5FD8\u308C\u306A\u3044\u3067|\u6C17\u3092\u3064\u3051|\u7D04\u675F|\uC78A\uC9C0 \uB9C8|\uC870\uC2EC|\uC57D\uC18D|\u522B\u5FD8|\u5225\u5FD8|\u5C0F\u5FC3|\u7B54\u5E94\u6211|\u7B54\u61C9\u6211|\u0E2D\u0E22\u0E48\u0E32\u0E25\u0E37\u0E21|\u0E23\u0E30\u0E27\u0E31\u0E07|\u0E2A\u0E31\u0E0D\u0E0D\u0E32|\u092D\u0942\u0932\u0928\u093E \u092E\u0924|\u0927\u094D\u092F\u093E\u0928 \u0930\u0916|\u0935\u093E\u0926\u093E"),St("music","music|songs?|sing(?:ing)?|danc(?:e|ing)|canci[\xF3o]n(?:es)?|cantar|bail(?:ar|emos)|m\xFAsica|chansons?|chanter|dans(?:er|e)|musique|lieder|(?:ein|das|dieses|dein|mein) lied|singen|tanz(?:en)?|musik|canzon[ei]|canta(?:re)?|ball(?:are|o)|musica|dan\xE7ar|can\xE7\xE3o|\u043F\u0435\u0441\u043D\\p{L}*|\u043F\u0435(?:\u0442\u044C|\u043B\u0430)|\u0442\u0430\u043D\u0446\\p{L}*|\u043C\u0443\u0437\u044B\u043A\\p{L}*|\u043F\u0456\u0441\u043D\\p{L}*|\u0441\u043F\u0456\u0432\u0430\\p{L}*|\u043C\u0443\u0437\u0438\u043A\\p{L}*|\u015Fark\u0131\\p{L}*|dans et\\p{L}*|m\xFCzik|piosenk\\p{L}*|\u015Bpiewa\\p{L}*|muzyk\\p{L}*|lagu|(?:ber)?nyanyi|menari|joget|kanta(?:hin)?|(?:mag)?sayaw|tugtog|b\xE0i h\xE1t|h\xE1t|nh\u1EA3y|nh\u1EA1c|liedje|zingen|dansen|muziek|l\xE5t(?:en|ar)|sjunga|dansa|\u0623\u063A\u0646\u064A\u0629|\u0645\u0648\u0633\u064A\u0642\u0649|\u0646\u0631\u0642\u0635|\u0623\u063A\u0646\u064A","ta\u0144cz|\u6B4C|\u8E0A|\u97F3\u697D|\uB178\uB798|\uC74C\uC545|\uCDA4|\u97F3\u4E50|\u97F3\u6A02|\u5531|\u8DF3\u821E|\u0E40\u0E1E\u0E25\u0E07|\u0E23\u0E49\u0E2D\u0E07|\u0E40\u0E15\u0E49\u0E19|\u0E14\u0E19\u0E15\u0E23\u0E35|\u0917\u093E\u0928\u093E|\u0917\u093E\u0928\u0947|\u0928\u093E\u091A|\u0938\u0902\u0917\u0940\u0924"),St("salute","yes,? (?:sir|ma'?am|boss|captain)|aye,? aye|roger(?: that)?|at your service|you got it|a (?:la|sus) orden(?:es)?|\xE0 vos ordres|oui,? chef|zu befehl|jawohl|agli ordini|\xE0s ordens|sim,? senhor[a]?|\u0442\u0430\u043A \u0442\u043E\u0447\u043D\u043E|\u0435\u0441\u0442\u044C,? (?:\u0441\u044D\u0440|\u043A\u0430\u043F\u0438\u0442\u0430\u043D)|\u0441\u043B\u0443\u0445\u0430\u044E\u0441\u044C|emredersiniz|emrindeyim|tak jest|rozkaz|siap(?:,? (?:bos|pak|kak))?|opo,? (?:boss|sir|ma'am)|tu\xE2n l\u1EC7nh|(?:ja,? baas|komt voor elkaar)|ska bli|\u062D\u0627\u0636\u0631|\u062A\u062D\u062A \u0623\u0645\u0631\u0643","\u4E86\u89E3|\u304B\u3057\u3053\u307E\u308A|\uC54C\uACA0\uC2B5\uB2C8\uB2E4|\uB135|\u9075\u547D|\u0E23\u0E31\u0E1A\u0E17\u0E23\u0E32\u0E1A|\u091C\u0940 (?:\u0939\u0941\u091C\u093C\u0942\u0930|\u0938\u0930)|\u091C\u094B \u0939\u0941\u0915\u0941\u092E"),St("yes","yes|yeah+|yep|yup|sure(?: thing)?|of course|absolutely|exactly|definitely|totally|right|(?:oh )?okay|s\xED|claro(?: que s\xED)?|por supuesto|exact(?:o|amente)|vale|oui|ouais|bien s\xFBr|exactement|d'accord|ja(?:wohl)?|nat\xFCrlich|klar|genau|stimmt|s\xEC|certo|esatto|va bene|d'accordo|sim|com certeza|isso|exatamente|\u0434\u0430|\u0430\u0433\u0430|\u043A\u043E\u043D\u0435\u0447\u043D\u043E|\u0442\u043E\u0447\u043D\u043E|\u0438\u043C\u0435\u043D\u043D\u043E|\u0445\u043E\u0440\u043E\u0448\u043E|\u0442\u0430\u043A|\u0437\u0432\u0456\u0441\u043D\u043E|\u0437\u0432\u0438\u0447\u0430\u0439\u043D\u043E|\u0430\u0432\u0436\u0435\u0436|\u0434\u043E\u0431\u0440\u0435|evet|tabii(?: ki)?|kesinlikle|aynen|tamam|tak|oczywi\u015Bcie|jasne|dok\u0142adnie|pewnie|iya|ya|tentu(?: saja)?|pasti|betul|oke|oo|opo|siyempre|sige|v\xE2ng|d\u1EA1|\u0111\xFAng(?: r\u1ED3i| v\u1EADy)?|t\u1EA5t nhi\xEAn|\u0111\u01B0\u1EE3c|natuurlijk|zeker|precies|klopt|(?:ja )?visst|sj\xE4lvklart|s\xE5klart|precis|absolut|\u0646\u0639\u0645|\u0637\u0628\u0639\u0627|\u0628\u0627\u0644\u062A\u0623\u0643\u064A\u062F|\u0628\u0627\u0644\u0637\u0628\u0639|\u0623\u0643\u064A\u062F","\u306F\u3044|\u3046\u3093|\u3082\u3061\u308D\u3093|\u305D\u3046\u3060\u306D|\u305D\u3046\u3067\u3059|\u3044\u3044\u3088|\u3048\u3048\u3001|\uB124|\uC751|\uADF8\uB7FC|\uBB3C\uB860|\uB9DE\uC544|\uC88B\uC544|\u662F\u7684|\u5BF9[\uFF0C,\u3002!\uFF01\u554A\u5440]|\u5C0D[\uFF0C,\u3002!\uFF01\u554A\u5440]|\u5F53\u7136|\u7576\u7136|\u597D\u7684|\u597D\u554A|\u6CA1\u9519|\u6C92\u932F|\u0E43\u0E0A\u0E48|\u0E41\u0E19\u0E48\u0E19\u0E2D\u0E19|\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22|\u0E42\u0E2D\u0E40\u0E04|\u0939\u093E\u0901|\u0939\u093E\u0902|\u092C\u093F\u0932\u094D\u0915\u0941\u0932|\u091C\u093C\u0930\u0942\u0930|\u0920\u0940\u0915 \u0939\u0948",!0),St("no","no+|nope|nah|not (?:really|at all)|never|nunca|para nada|non|pas du tout|jamais|nein|n\xF6|niemals|no,|mai|per niente|n\xE3o|nada disso|\u043D\u0435\u0442|\u043D\u0435\u0430|\u043D\u0438\u043A\u043E\u0433\u0434\u0430|\u043D\u0456|\u043D\u0456\u043A\u043E\u043B\u0438|hay\u0131r|yok|asla|nie(?! wiem)|nigdy|(?:(?:n?g)?gak|tidak|enggak|bukan)|hindi(?! ko)|(?:kh\xF4ng|\u0111\xE2u c\xF3)|nee|nooit|nej|n\xE4|aldrig|\u0644\u0627|\u0643\u0644\u0627|\u0623\u0628\u062F\u0627","\u3044\u3044\u3048|\u3044\u3084|\u3060\u3081|\u30C0\u30E1|\u3046\u3046\u3093|\uC544\uB2C8|\uC548 \uB3FC|\uC2EB\uC5B4|\u4E0D\u662F|\u4E0D\u884C|\u4E0D\u8981|\u624D\u4E0D|\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48|\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49|\u0E44\u0E21\u0E48\u0E40\u0E2D\u0E32|\u0928\u0939\u0940\u0902|\u092C\u093F\u0932\u094D\u0915\u0941\u0932 \u0928\u0939\u0940\u0902",!0)],bs="(?:\\p{L}+ ){0,2}",zg=St("compliment",[`you(?:'re| are| look| sound) ${bs}(?:cute|pretty|beautiful|gorgeous|adorable|handsome|lovely|stunning|sweet|kind|nice|funny|smart|amazing|awesome|perfect|cool|the best|my favou?rite)`,"(?:so|really|very|how) (?:cute|pretty|beautiful|gorgeous|adorable|handsome|sweet|kind)|cutie|gorgeous|(?:i )?(?:really )?like you|(?:love|like) your (?:voice|smile|hair|eyes|outfit|laugh)",`(?:eres|est\xE1s|te ves|qu\xE9|tan|muy) ${bs}(?:lind[oa]|guap[oa]|hermos[oa]|bonit[oa]|precios[oa]|dulce|amable|divertid[oa]|incre\xEDble)|guap[oa]|me gustas|eres (?:la|el) mejor`,`(?:tu es|trop|tr\xE8s|si) ${bs}(?:mignonn?e?|jolie?|belle|beau|adorable|gentille?|dr\xF4le|g\xE9niale?)|tu es (?:la|le) meilleure?|tu me plais`,`(?:du bist|du siehst|so|wie) ${bs}(?:s\xFC\xDF|h\xFCbsch|sch\xF6n|lieb|nett|toll|lustig|wunderbar)|du bist (?:die|der) beste|ich mag dich`,`(?:sei|cos\xEC|troppo|molto) ${bs}(?:carin[oa]|bell[oa]|bellissim[oa]|dolce|gentile|simpatic[oa]|fantastic[oa])|sei (?:la|il) migliore|mi piaci`,`(?:voc\xEA \xE9|\xE9s|est\xE1|t\xE3o|muito|que) ${bs}(?:lind[oa]|bonit[oa]|fof[oa]|maravilhos[oa]|doce|gentil|engra\xE7ad[oa]|incr\xEDvel)|gosto de (?:voc\xEA|ti)`,`(?:\u0442\u044B|\u0432\u044B|\u0442\u0430\u043A\u0430\u044F|\u0442\u0430\u043A\u043E\u0439|\u043E\u0447\u0435\u043D\u044C|\u043A\u0430\u043A\u0430\u044F|\u043A\u0430\u043A\u043E\u0439) ${bs}(?:\u043A\u0440\u0430\u0441\u0438\u0432|\u043C\u0438\u043B|\u0441\u0438\u043C\u043F\u0430\u0442\u0438\u0447\u043D|\u043F\u0440\u0435\u043A\u0440\u0430\u0441\u043D|\u0434\u043E\u0431\u0440|\u043A\u043B\u0430\u0441\u0441\u043D|\u043B\u0443\u0447\u0448|\u0437\u0430\u0431\u0430\u0432\u043D)\\p{L}*|\u0442\u044B \u043C\u043D\u0435 \u043D\u0440\u0430\u0432\u0438\u0448\u044C\u0441\u044F`,`(?:\u0442\u0438|\u0442\u0430\u043A\u0430|\u0442\u0430\u043A\u0438\u0439|\u0434\u0443\u0436\u0435|\u044F\u043A\u0430) ${bs}(?:\u0433\u0430\u0440\u043D|\u043C\u0438\u043B|\u0447\u0443\u0434\u043E\u0432|\u0434\u043E\u0431\u0440|\u043D\u0430\u0439\u043A\u0440\u0430\u0449|\u043A\u0443\u043C\u0435\u0434\u043D)\\p{L}*|\u0442\u0438 \u043C\u0435\u043D\u0456 \u043F\u043E\u0434\u043E\u0431\u0430\u0454\u0448\u0441\u044F`,"g\xFCzelsin|\xE7ok (?:g\xFCzel|tatl\u0131|yak\u0131\u015F\u0131kl\u0131|ho\u015F|komik)(?:s\u0131n|sin)?|tatl\u0131s\u0131n|harikas\u0131n|senden ho\u015Flan\u0131yorum|\u0142adn[ay]|\u015Bliczn[ay]|pi\u0119kn[ay]|przystojn\\p{L}*|(?:jeste\u015B|taka|taki|bardzo) (?:\\p{L}+ )?(?:mi\u0142[ay]|urocz[ay]|kochan[ay]|zabawn[ay])|lubi\u0119 ci\u0119","(?:kamu |kau )?(?:cantik|manis|ganteng|imut|baik)(?: banget| sekali)|aku suka kamu|(?:ang )?(?:ganda|cute|pogi|bait)(?: mo)|maganda ka|gusto kita|d\u1EC5 th\u01B0\u01A1ng|xinh(?: \u0111\u1EB9p)?|\u0111\u1EB9p trai|(?:em|anh|b\u1EA1n) (?:t\u1ED1t|vui t\xEDnh) qu\xE1","(?:je bent|zo|heel) (?:\\p{L}+ )?(?:mooi|knap|schattig|lief|leuk|grappig)|(?:du \xE4r|s\xE5|j\xE4tte) ?(?:\\p{L}+ )?(?:s\xF6t|vacker|snygg|sn\xE4ll|rolig|fin)|(?:\u0623\u0646\u062A[\u0650]? )?(?:\u062C\u0645\u064A\u0644|\u0644\u0637\u064A\u0641|\u0631\u0627\u0626\u0639|\u0648\u0633\u064A\u0645)[\u0629]?"].join("|"),"\u304B\u308F\u3044\u3044|\u53EF\u611B\u3044|\u7DBA\u9E97|\u304D\u308C\u3044\u3060|\u304B\u3063\u3053\u3044\u3044|\u7F8E\u3057\u3044|\u512A\u3057\u3044\u306D|\u7D20\u6575|\uC608\uC058|\uC608\uBED0|\uADC0\uC5EC|\uADC0\uC5FD|\uC798\uC0DD|\uBA4B\uC788|\uBA4B\uC838|\uCC29\uD558|\uCC29\uD574|\u53EF\u7231|\u53EF\u611B|\u6F02\u4EAE|\u597D\u770B|\u597D\u5E05|\u597D\u5E25|\u6E29\u67D4|\u6EAB\u67D4|\u4F60\u771F\u597D|\u4F60\u771F\u68D2|\u4F60\u597D\u68D2|\u0E19\u0E48\u0E32\u0E23\u0E31\u0E01|\u0E2A\u0E27\u0E22|\u0E2B\u0E25\u0E48\u0E2D|\u0E43\u0E08\u0E14\u0E35|\u0938\u0941\u0902\u0926\u0930|\u0938\u0941\u0928\u094D\u0926\u0930|\u092A\u094D\u092F\u093E\u0930\u0940|\u092A\u094D\u092F\u093E\u0930\u0947|\u0916\u093C\u0942\u092C\u0938\u0942\u0930\u0924|\u0905\u091A\u094D\u091B\u0940 \u0939\u094B|\u0905\u091A\u094D\u091B\u0947 \u0939\u094B"),Vg=/[.!?。！？…؟।]+["'”’»)]*\s*|\n+/u,rh=i=>gw.find(({pattern:e})=>e.test(i))?.name,sh=class{constructor(){this.clear()}clear(){this.rest="",this.at=null}add(e,t,n=.062){let s=[];(this.at===null||!this.rest.trim())&&(this.at=t);let r=this.rest.length;this.rest+=e;for(let o=Vg.exec(this.rest);o;o=Vg.exec(this.rest)){let a=o.index+o[0].length,l=this.rest.slice(0,a).trim();/[\p{L}\p{N}]/u.test(l)&&s.push({text:l,at:this.at,question:/[?？؟]/u.test(o[0]),loud:/[!！]/u.test(o[0])}),this.rest=this.rest.slice(a),this.at=Math.max(this.at,t+Math.max(0,a-r)*n),r=0}return s}get open(){return this.rest.trim()?{text:this.rest.trim(),at:this.at}:null}};var _w={laugh:{feel:"joy",play:["giggle","laugh"]},night:{feel:"sleepy",play:["hi","wave"],strength:.6,zoom:1.08},bye:{feel:"happy",play:["wave","hi"]},hello:{feel:"happy",play:["wave","hi"]},kidding:{feel:"smug",play:["shrug","lean","giggle"],wink:!0},jealous:{feel:"jealous",play:["pout"],lasts:4},love:{feel:"love",play:["heart","blush","me"],zoom:1.16,lasts:5},shy:{feel:"shy",play:["shy","blush","neck"],zoom:1.12,lasts:4.5},sorry:{feel:"worried",play:["comfort","bow","shy"]},sad:{feel:"sad",play:["comfort","sigh"],zoom:1.12,lasts:5,strength:.85},comfort:{feel:"love",play:["comfort","offer","me"],zoom:1.1,strength:.6,lasts:4.5},courage:{feel:"happy",play:["yes","flex","cheer"]},great:{feel:"excited",play:["cheer","clap","yes","peace"]},wow:{feel:"surprised",play:["gasp","open"],lasts:2.2,zoom:1.06},thanks:{feel:"happy",play:["bow","me","comfort"]},angry:{feel:"angry",play:["angry"],lasts:3.5},sleepy:{feel:"sleepy",play:["yawn","stretch"],lasts:4.5},unsure:{feel:"thinking",play:["shrug"],strength:.7,lasts:2.4},think:{feel:"thinking",play:["think"],lasts:3},idea:{feel:"curious",play:["idea","lean","precise"]},secret:{feel:"smug",play:["lean","listen"],zoom:1.2,lasts:4},careful:{feel:"serious",play:["scold","precise"],strength:.6},music:{feel:"happy",play:["sway"],lasts:5},salute:{feel:"smug",play:["salute","thumbsUp"]},yes:{feel:"happy",play:["nod","nod","nod","thumbsUp"],strength:.7},no:{feel:"serious",play:["shake","stop"],strength:.45,lasts:1.8}},df=new Set(["nod","tilt","shake","look","sigh"]),xw={thumbsUp:"nod",cheer:"comfort",clap:"nod",peace:"nod",yes:"nod",flex:"offer",laugh:"giggle",sway:"tilt"},vw={hi:"wave",flex:"yes",me:"comfort",open:"offer"},yw={laugh:{feel:"joy",play:["giggle"]},hello:{feel:"happy",play:["wave","hi"]},bye:{feel:"worried",play:["wave","hi"],strength:.4},love:{feel:"shy",play:["blush","shy","heart"],zoom:1.1},sad:{feel:"worried",play:["tilt","comfort"],zoom:1.1,lasts:8},angry:{feel:"worried",play:["nod","tilt"],lasts:7},sorry:{feel:"calm",play:["shake","tilt"]},great:{feel:"excited",play:["clap","yes"]},wow:{feel:"happy",play:["giggle","nod"]},thanks:{feel:"happy",play:["bow","nod"]},sleepy:{feel:"worried",play:["tilt","nod"],strength:.6},jealous:{feel:"smug",play:["shrug","tilt"]},secret:{feel:"curious",play:["listen","lean"],zoom:1.14},music:{feel:"happy",play:["sway"]}},Mw={feel:"shy",play:["shy","blush","neck"],zoom:1.1,lasts:5},oh=class{constructor({body:e,face:t,voice:n,manner:s,stage:r}){Object.assign(this,{body:e,face:t,voice:n,manner:s,stage:r}),this.clock=0,this.phase="idle",this.speaking=!1,this.sentences=new sh,this.plan=[],this.last={gesture:null,stance:null,played:-9,heard:-9},this.done={},this.gentle=0,this.next={stance:4,idle:qt(3,6),nod:3,away:5},this.quiet=0,this.stand("idle")}greet(){this.act({feel:"happy",play:["wave","hi"],lasts:3.6,zoom:1.04})}setPhase(e){if(e===this.phase)return;let t=this.phase;this.phase=e,this.quiet=0,e==="connecting"?(this.face.feel("curious",.8,6),this.body.rest()):e==="live"?(this.act({feel:"happy",play:["wave","hi"],lasts:4}),this.stand("listen"),this.next.nod=this.clock+4):(this.hush(),t==="live"&&this.act({feel:"happy",play:["wave","hi"],lasts:4}),this.stand("idle"),this.next.idle=this.clock+qt(7,11))}setSpeaking(e){e!==this.speaking&&(this.speaking=e,this.quiet=0,e?(["think","listen",...df].includes(this.body.gesture?.name)&&this.body.rest(),this.face.mood.name==="thinking"&&this.face.feel("calm"),this.stand("talk"),this.next.away=this.clock+qt(2.5,5),this.stage?.zoom(1.05,3)):(this.voice.finish(),this.sentences.clear(),this.read=null,this.stand("listen"),this.next.nod=this.clock+qt(3,6),this.stage?.zoom(1.02,2)))}say(e){let t=this.voice.say(e);for(let s of this.sentences.add(e,this.clock+t,this.voice.pace))this.schedule(s);let{open:n}=this.sentences;if(n&&n.text.length>24&&this.read!==n.at){let s=rh(n.text);s&&(this.read=n.at,this.schedule({...n,means:s}))}}schedule({text:e,at:t,question:n,loud:s,means:r=rh(e)}){if(this.read===t&&!r||this.read===t&&this.plan.some(a=>a.about===t))return;let o=r?{..._w[r]}:n?{feel:"curious",play:Xt()<.45?["tilt","lean","offer"]:[],strength:.8}:s?{feel:"happy",play:Xt()<.4?["yes","open","offer"]:[]}:null;o&&(this.plan.push({...o,about:t,at:Math.max(this.clock,t-.25)}),this.plan.sort((a,l)=>a.at-l.at))}hear(e){this.quiet=0,this.last.heard=this.clock;let t=e.trim().split(/(?<=[.!?。！？…؟।])\s*/u).filter(Boolean).pop()??"";if(!t||this.speaking||t===this.last.said)return;this.last.said=t;let n=rh(t),s=zg.pattern.test(t)?Mw:yw[n];(["sad","angry","worried"].includes(s?.feel)||n==="sad")&&(this.gentle=this.clock+30),s&&this.clock-(this.last.reacted??-9)>2.5&&(this.last.reacted=this.clock,this.act(s))}hush(){this.plan.length=0,this.sentences.clear(),this.read=null,this.voice.clear(),this.body.rest(),this.speaking=!1}interrupted(){this.hush(),this.face.feel("curious",.9,2.5),this.stand("listen"),this.next.nod=this.clock+2.5}touched(e){this.quiet=0;let t=this.clock-(this.last.touched??-9)<6?(this.last.touches??0)+1:0;return Object.assign(this.last,{touched:this.clock,touches:t}),e==="head"?this.act({feel:"joy",play:["tilt","sway"],lasts:2.6,strength:.75,now:!0}):e==="hand"?this.act({feel:"happy",play:["hi","wave","peace","thumbsUp"],now:!0}):e==="face"?this.act(t>1?{feel:"jealous",play:["pout"],lasts:3.5,now:!0}:{feel:"shy",play:["blush","giggle","shy"],lasts:3,now:!0}):this.act(t>0?{feel:"jealous",play:["pout"],lasts:3.5,now:!0}:{feel:"surprised",play:["stop","gasp"],strength:.6,lasts:1.8,now:!0})}act({feel:e,play:t=[],strength:n=1,lasts:s=3.2,zoom:r,wink:o,now:a}){e&&this.face.feel(e,n,s),o&&this.face.winking(),r&&this.stage?.zoom(r,s+1.5),t.length&&(a||!this.body.busy||df.has(this.body.gesture.name)||this.clock-this.last.played>1.4)&&this.play(t,{now:a})}play(e,{now:t,...n}={}){let s=e.flatMap(c=>this.manner.swaps[c]??[c]);this.clock<this.gentle&&(s=s.map(c=>xw[c]??c));let r=c=>vw[c]??c,o=s.filter(c=>df.has(c)||!(this.clock-this.done[r(c)]<10)),a=lo([...new Set(o.length||!t?o:s)],this.last.gesture);if(!a)return 0;if(this.done[r(a)]=this.clock,a==="angry")return this.stand("angry"),this.next.stance=this.clock+4,0;if(!ho[a])return 0;let l=this.body.play(a,{mirrored:this.lefty(a),...n});return Object.assign(this.last,{gesture:a,played:this.clock}),ho[a].room&&this.stage?.zoom(ho[a].room,l),l}lefty(e){return!["wave","salute","me","comfort"].includes(e)&&Xt()<.3}stand(e){let t=e==="angry"?["crossed","hips"]:this.manner.stands[e],n=Xt()<.5?t[0]:lo(t);this.last.stance=n===this.last.stance?lo(t,n):n,this.body.stand(this.last.stance),this.next.stance=this.clock+qt(e==="idle"?11:8,e==="idle"?22:15)}step(e){for(this.clock+=e,this.quiet+=e;this.plan.length&&this.plan[0].at<=this.clock;)this.act(this.plan.shift());this.speaking||this.voice.talking?this.talk():this.phase==="live"?this.listen():this.phase==="connecting"?this.wait():this.idle()}talk(){let{clock:e,last:t,voice:n,manner:s}=this,r=e-t.played;!this.body.busy&&r>qt(1.8,3.4)/Math.max(.3,s.chatty)*.55&&n.coming(.45)&&Xt()<s.chatty&&this.play(s.talks,{size:.8+n.level*.4}),e>this.next.away&&(this.face.glanceAt(qt(.12,.4)*(Xt()<.5?-1:1),qt(-.12,.2),qt(.5,1.2)),this.next.away=e+qt(3,7)),e>this.next.stance&&this.stand("talk")}listen(){let{clock:e}=this,t=e-this.last.heard<2.5;e>this.next.nod&&(this.body.busy||this.play(t||Xt()<.4?["nod","nod","tilt"]:["tilt","look"]),this.next.nod=e+(t?qt(2.5,5):qt(5,10))),e>this.next.stance&&this.stand("listen");let n=e-this.last.heard;n>1.2&&n<6&&this.last.thought!==this.last.heard&&(this.last.thought=this.last.heard,this.face.feel("thinking",.8,2.6),this.face.glanceAt(.35,.3,1.4),!this.body.busy&&Xt()<.5&&this.play(["think"])),this.quiet>25&&!this.body.busy&&(this.act({feel:lo(["curious","bored"]),play:["lean","look","hi","tilt"],lasts:4}),this.quiet=8)}wait(){this.clock>this.next.stance&&this.stand("listen")}idle(){let{clock:e,manner:t}=this;if(e>this.next.idle&&!this.body.busy){let n=new Date().getHours()>=23||new Date().getHours()<5,s=t.idles.slice(0,Xt()<.65?4:t.idles.length),r=n&&Xt()<.25?"yawn":lo(s,this.last.gesture);r==="yawn"?this.face.feel("sleepy",1,4.5):r==="hi"||r==="peace"?this.face.feel("happy",1,3):r==="sway"?this.face.feel("happy",.6,6):r==="lean"&&this.face.feel("curious",1,3.5),this.play([r]),this.next.idle=e+qt(6,13)}e>this.next.stance&&!this.body.busy&&this.stand("idle")}};var Gg={calm:{MTH_UP:.35,MTH_FUN:.32,EYE_FUN:.16,BRW_JOY:.15,BRW_FUN:.12},happy:{BRW_JOY:.55,EYE_FUN:.5,MTH_FUN:.85,cheeks:.18},joy:{BRW_JOY:.9,EYE_JOY:1,MTH_FUN:.55,MTH_JOY:.45,cheeks:.3},excited:{BRW_SURPRISED:.45,BRW_JOY:.4,EYE_SPREAD:.55,MTH_JOY:.62,cheeks:.25},love:{BRW_JOY:.45,BRW_SORROW:.2,EYE_FUN:.35,MTH_FUN:.8,cheeks:.75},shy:{BRW_SORROW:.55,EYE_FUN:.2,MTH_UP:.55,MTH_SMALL:.3,cheeks:1,lids:.1,gaze:[.3,-.14]},smug:{BRW_FUN:.7,BRW_ANGRY:.2,EYE_FUN:.75,MTH_FUN:.55,MTH_UP:.3,lids:.12},curious:{BRW_SURPRISED:.5,EYE_SPREAD:.3,MTH_UP:.35},thinking:{BRW_SORROW:.25,BRW_ANGRY:.2,MTH_DOWN:.25,MTH_SMALL:.3},surprised:{BRW_SURPRISED:.95,EYE_SPREAD:.7,EYE_SURPRISED:.3,MTH_SURPRISED:.42},sad:{BRW_SORROW:.95,EYE_SORROW:.55,MTH_DOWN:.65,lids:.08,gaze:[.05,-.12]},worried:{BRW_SORROW:.8,EYE_SORROW:.18,MTH_DOWN:.32},angry:{BRW_ANGRY:.95,EYE_ANGRY:.75,MTH_ANGRY:.7},jealous:{BRW_ANGRY:.55,EYE_ANGRY:.3,MTH_ANGRY:.35,MTH_DOWN:.45,cheeks:.55,lids:.1},bored:{BRW_SORROW:.1,EYE_SORROW:.15,MTH_DOWN:.28,lids:.32,gaze:[.22,.05]},sleepy:{BRW_SORROW:.3,BRW_SURPRISED:.25,MTH_UP:.2,lids:.48,gaze:[0,-.1]},serious:{BRW_ANGRY:.42,EYE_ANGRY:.12,MTH_NEUTRAL:.3}},Ew={BRW:11,EYE:12,MTH:9},ah=class{constructor(e,t={}){Object.assign(this,{actor:e,manner:t,clock:0}),this.mood={name:t.rest??"calm",strength:1,until:1/0},this.parts={},this.cheeks=0,this.lids=0,this.blink={at:1.2,twice:!1},this.wink=null,this.glance={x:0,y:0,until:0},this.look={x:0,y:0},this.jitter={x:0,y:0,until:0},this.mouth={A:0,I:0,U:0,E:0,O:0}}feel(e,t=1,n=1/0){Gg[e]&&(e!==this.mood.name&&Xt()<.6&&this.shut(),this.mood={name:e,strength:t,until:this.clock+n})}shut(){this.blink.at=Math.min(this.blink.at,this.clock+qt(0,.12))}winking(e=.55){this.wink={since:this.clock,lasts:e}}glanceAt(e,t,n=1){Math.hypot(e-this.look.x,t-this.look.y)>.25&&Xt()<.5&&this.shut(),this.glance={x:e,y:t,until:this.clock+n}}step(e,{vowels:t={},aside:n,viewer:s}){this.clock+=e,this.clock>this.mood.until&&(this.mood={name:this.manner.rest??"calm",strength:1,until:1/0});let r=Gg[this.mood.name],o=this.mood.strength;this.eyes(e,r,n,s);let a=Math.min(1,Object.values(t).reduce((u,d)=>u+d,0)),l={};for(let[u,d]of Object.entries(r)){if(typeof d!="number"||!/^[A-Z]+_/.test(u))continue;let f=u.startsWith("MTH")?1-a*(/JOY|SURPRISED|SMALL|DOWN|ANGRY/.test(u)?.85:.45):1;l[u]=d*o*f}for(let u of new Set([...Object.keys(this.parts),...Object.keys(l)]))this.parts[u]=an(this.parts[u]??0,l[u]??0,Ew[u.slice(0,3)]??10,e),this.parts[u]<.002&&!l[u]&&delete this.parts[u];this.cheeks=an(this.cheeks,(r.cheeks??0)*o,1.8,e),this.lids=an(this.lids,(r.lids??0)*o,6,e),this.actor.cheeks.value=this.cheeks;let c={...this.parts},h=Math.max(this.blinking(),this.lids);for(let u of Object.keys(c))u.startsWith("EYE")&&(c[u]*=1-h*(u==="EYE_JOY"?0:1));if(c.EYE_CLOSE=h*(1-(this.parts.EYE_JOY??0)),this.wink){let u=this.clock-this.wink.since,d=Xe(0,.09,u)*Xe(this.wink.lasts,this.wink.lasts-.12,u);c.EYE_JOY_L=d*(1-(this.parts.EYE_JOY??0)),c.EYE_CLOSE*=1-d,u>this.wink.lasts&&(this.wink=null)}for(let u of"AIUEO")this.mouth[u]=t[u]??0,c[`MTH_${u}`]=this.mouth[u];this.actor.face(c)}blinking(){let e=this.clock-this.blink.at;if(e<0)return 0;if(e>.19){let t=!this.blink.twice&&Xt()<.14;return this.blink={at:this.clock+(t?.07:qt(1.9,5.6)),twice:t},0}return Xe(0,.065,e)*Xe(.19,.08,e)}eyes(e,t,n,s){this.clock>this.jitter.until&&(this.jitter={x:qt(-.045,.045),y:qt(-.05,.02),until:this.clock+qt(.5,2.1)});let[r,o]=t.gaze??[0,0];this.clock<this.glance.until?{x:r,y:o}=this.glance:n&&([r,o]=n);let a=26;this.look.x=an(this.look.x,r+this.jitter.x,a,e),this.look.y=an(this.look.y,o+this.jitter.y+at(this.clock*.7)*.008,a,e);let l=Math.max(.6,s.length()),c=new A(s.z,0,-s.x).normalize();this.actor.gaze.position.copy(s).addScaledVector(c,this.look.x*l*.5),this.actor.gaze.position.y+=this.look.y*l*.5}},Sw={A:"a\xE1\xE0\xE2\xE4\xE3\xE5\u0101\u0103\u0105\xE6\u1EA1\u1EA3\u1EA5\u1EA7\u1EA9\u1EAB\u1EAD\u1EAF\u1EB1\u1EB3\u1EB5\u1EB7\u03B1\u0430\u044F\u3042\u304B\u3055\u305F\u306A\u306F\u307E\u3084\u3089\u308F\u304C\u3056\u3060\u3070\u3071\u3083\u0E32\u0430\u0E31",I:"i\xED\xEC\xEE\xEF\u012B\u012F\u0131\u1ECB\u1EC9\u0129y\xFD\u1EF3\u1EF7\u1EF9\u1EF5\u03B9\u0438\u044B\u0456\u0457\u0439\u3044\u304D\u3057\u3061\u306B\u3072\u307F\u308A\u304E\u3058\u3062\u3073\u3074\u0E34\u0E35\u0E36\u0E37",U:"u\xFA\xF9\xFB\xFC\u016B\u016F\u0171\u0173\u01B0\u1EE5\u1EE7\u0169\u1EE9\u1EEB\u1EED\u1EEF\u1EF1\u03C5\u0443\u044E\u3046\u304F\u3059\u3064\u306C\u3075\u3080\u3086\u308B\u3050\u305A\u3065\u3076\u3077\u3085\u0E38\u0E39",E:"e\xE9\xE8\xEA\xEB\u0113\u0117\u0119\u011B\u1EB9\u1EBB\u1EBD\u1EBF\u1EC1\u1EC3\u1EC5\u1EC7\u03B5\u03B7\u0435\u044D\u0454\u0451\u3048\u3051\u305B\u3066\u306D\u3078\u3081\u308C\u3052\u305C\u3067\u3079\u307A\u0E40\u0E41",O:"o\xF3\xF2\xF4\xF6\xF5\xF8\u014D\u0151\u0153\u01A1\u1ECD\u1ECF\u1ED1\u1ED3\u1ED5\u1ED7\u1ED9\u1EDB\u1EDD\u1EDF\u1EE1\u1EE3\u03BF\u03C9\u043E\u304A\u3053\u305D\u3068\u306E\u307B\u3082\u3088\u308D\u3092\u3054\u305E\u3069\u307C\u307D\u3087\u0E42\u0E2D"},Wg=new Map(Object.entries(Sw).flatMap(([i,e])=>[...e].map(t=>[t,i]))),bw="AEAEOEOEOAEEOUOEIUUII";function ww(i){let e=[],t=[...i.toLowerCase()],n=!1;for(let[s,r]of t.entries()){if(/[yй]/.test(r)&&Wg.has(t[s+1]))continue;let o=r.codePointAt(0);if(o>=44032&&o<=55203){e.push(bw[Math.floor((o-44032)%588/28)]),n=!1;continue}let a=o>=12449&&o<=12534?String.fromCodePoint(o-96):r,l=Wg.get(a);l&&(!n||o>12288)&&e.push(l),n=!!l}return e}var Tw=i=>[...i].reduce((e,t)=>{let n=t.codePointAt(0);return n>=12352&&n<=12543?e+2:n>=13312&&n<=40959?e+3.4:n>=44032&&n<=55203?e+2.6:e+1},0),Aw=.064,Rw={A:{A:.95},I:{I:.6,A:.32},U:{U:.85,O:.15},E:{E:.65,A:.3},O:{O:.9,A:.08}},Cw=.18,lh=class{constructor(e=()=>performance.now()/1e3){Object.assign(this,{now:e,chunks:[],words:[],open:0,level:0,beat:0,average:0,peak:.25,before:0,vowel:"A",shape:{A:0,I:0,U:0,E:0,O:0}})}enqueue(e,t,n){let s=this.now()+e;this.reply??={letters:0,sound:0},this.reply.sound||(this.reply.start=s),this.reply.sound+=t*n.length,this.chunks.push({start:s,step:t,levels:n})}get pace(){let{letters:e=0,sound:t=0}=this.reply??{};return e>40&&t>2?st(t/e,.05,.085):Aw}say(e){let t=this.now();this.reply??={letters:0,sound:0,start:t+.25};let n=Math.max(t-.3,this.reply.start+this.reply.letters*this.pace);return this.reply.letters+=Tw(e),this.words.push({at:n,vowels:ww(e)}),n-t}finish(){this.reply=null,this.words.length=0}clear(){this.finish(),this.chunks.length=0}get talking(){return this.chunks.length>0}loudness(e){for(;this.chunks.length&&this.chunks[0].start+this.chunks[0].step*this.chunks[0].levels.length<this.now();)this.chunks.shift();let t=this.chunks.find(({start:r,step:o,levels:a})=>e>=r&&e<r+o*a.length);if(!t)return 0;let n=(e-t.start)/t.step,s=Math.floor(n);return Ot(t.levels[s]??0,t.levels[s+1]??t.levels[s]??0,n-s)}coming(e){let t=this.now()+e,n=this.loudness(t)/Math.max(.05,this.peak);return n>.5&&n>1.35*this.loudness(t-.12)/Math.max(.05,this.peak)}step(e){let t=this.loudness(this.now()+.035);this.peak=Math.max(t,an(this.peak,.12,.12,e));let n=Xe(.06,.72,t/Math.max(.05,this.peak));this.open=an(this.open,n,n>this.open?34:19,e),this.level=an(this.level,n,3.2,e),this.average=an(this.average,n,7,e);let s=n>this.average+.2&&n>.45&&this.before<=this.average+.2;this.beat=s?1:an(this.beat,0,6,e),this.held=(this.held??0)+e,(n>.25&&this.before<=.25||s&&this.held>.08||n>.25&&this.held>Cw)&&(this.vowel=this.nextVowel(),this.held=0),this.before=n;for(let r of"AIUEO"){let o=(Rw[this.vowel][r]??0)*this.open;this.shape[r]=an(this.shape[r],o,30,e)}return this.shape}nextVowel(){let e=this.now();for(;this.words.length>1&&(this.words[1].at<=e||!this.words[0].vowels.length);)this.words.shift();let t=this.words[0]?.at<=e+.15?this.words[0].vowels.shift():void 0;if(t)return t;let n=Xt();return n<.38?"A":n<.58?"E":n<.76?"O":n<.9?"I":"U"}};var ff=[[0,"night"],[5,"night"],[6.2,"dawn"],[8,"day"],[16.3,"day"],[18,"sunset"],[19.6,"night"],[24,"night"]];function Yg(i){let e=Math.max(1,ff.findIndex(([o])=>o>i)),[[t,n],[s,r]]=[ff[e-1],ff[e]];return[n,r,n===r?0:st((i-t)/(s-t))]}function jg(i,[e,t,n]){let s=i[e],r=i[t],o={};for(let a of Object.keys(i.day)){let l=s[a]??i.day[a],c=r[a]??i.day[a];o[a]=typeof l=="number"?Ot(l,c,n):new ee(l).lerp(new ee(c),n)}return o}var Pw=`
  float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
  float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}`,Xg=2.1,qg=.72,ch=.03,Ui=class{constructor(e,{cover:t=.5,soft:n=.2,scale:s=2.2,seed:r=0,sun:o=[-.5,.35,-1],drift:a=.0011,size:l=4096}={}){let c=Math.min(l,e.capabilities.maxTextureSize),h=c/4;this.target=new rn(c,h,{format:wi,depthBuffer:!1,wrapS:ps,generateMipmaps:!1});let u=new A(...o).normalize(),d=new Ut({uniforms:{cover:{value:t},soft:{value:n},size:{value:s},seed:{value:r},sun:{value:u}},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform float cover,soft,size,seed;uniform vec3 sun;varying vec2 at;${Pw}
        float den(vec3 r){vec3 p=r*size+seed;p.y*=1.9;float big=n(p*.7+3.);return fb(p+fb(p*1.7)*.55)*.72+big*.42;}
        void main(){float yaw=(at.x-.5)*${Xg.toFixed(3)},up=at.y*${(qg+ch).toFixed(3)}-${ch.toFixed(3)};vec3 r=vec3(sin(yaw)*cos(up),sin(up),-cos(yaw)*cos(up));
        float a=den(r),b=den(normalize(r+(sun-r)*.09+vec3(0,.05,0)));float m=smoothstep(1.-cover,1.-cover+soft,a)*smoothstep(-.01,.09,up)*smoothstep(1.,.86,at.y);
        float lit=clamp(.55+(a-b)*4.2,0.,1.);lit=mix(lit,smoothstep(.35,.62,lit),.65);gl_FragColor=vec4(lit,m,0.,1.);}`}),f=new it(new Wt(2,2),d),m=e.getRenderTarget();f.frustumCulled=!1,e.setRenderTarget(this.target),e.render(new Xi().add(f),new Qi),e.setRenderTarget(m),d.dispose(),f.geometry.dispose();let _=()=>({value:new ee});this.uniforms={clouds:{value:this.target.texture},top:_(),mid:_(),low:_(),cloud:_(),shade:_(),glow:_(),sun:{value:u},glare:{value:0},stars:{value:0},haze:{value:.2},shift:{value:0},time:{value:0}},this.mesh=new it(new Vr(150,48,32),new Ut({side:Kt,depthWrite:!1,fog:!1,uniforms:this.uniforms,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D clouds;uniform vec3 top,mid,low,cloud,shade,glow,sun;uniform float glare,stars,haze,shift,time;varying vec3 d;
        float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
        void main(){vec3 r=normalize(d);float y=r.y;vec3 c=mix(low,mid,smoothstep(-.05,.2,y));c=mix(c,top,smoothstep(.12,.7,y));
        if(stars>0.){vec3 g=r*190.,q=floor(g);float s=h(q),near=length(fract(g)-.5);c+=step(.9972,s)*smoothstep(.45,.05,near)*stars*(.45+.55*sin(time*(1.+3.*h(q+5.))+s*900.))*smoothstep(.02,.25,y)*1.4;}
        float sd=max(dot(r,sun),0.);c+=glow*glare*(pow(sd,900.)*3.+pow(sd,18.)*.35+pow(sd,4.)*.16);
        vec2 at=vec2(atan(r.x,-r.z)/${Xg.toFixed(3)}+.5,(asin(clamp(y,-1.,1.))+${ch.toFixed(3)})/${(qg+ch).toFixed(3)});
        if(at.y>0.&&at.y<1.&&r.z<.2){vec2 near=texture2D(clouds,vec2(at.x+shift,at.y)).rg;vec3 l=mix(shade,cloud,near.r)+glow*glare*pow(sd,6.)*.3;c=mix(c,l,near.g);}
        c=mix(c,low,haze*smoothstep(.16,-.02,y));gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        }`})),this.mesh.renderOrder=-10,this.mesh.frustumCulled=!1,this.drift=a}look({top:e,mid:t,low:n,cloud:s,shade:r,glow:o,glare:a=0,stars:l=0,haze:c=.2}){let h=this.uniforms;for(let[u,d]of Object.entries({top:e,mid:t,low:n,cloud:s,shade:r,glow:o}))h[u].value.set(d);Object.assign(h.glare,{value:a}),h.stars.value=l,h.haze.value=c}step(e){this.uniforms.time.value=e,this.uniforms.shift.value=e*this.drift}dispose(){this.target.dispose()}},Yt={dawn:{top:"#6d8fd6",mid:"#f3b9c6",low:"#ffe6c4",cloud:"#fff2ec",shade:"#bb9fc9",glow:"#ffd9b0",glare:.7,stars:0,haze:.3},day:{top:"#3c8ff0",mid:"#8fcdf8",low:"#e9f6fc",cloud:"#ffffff",shade:"#a5c0e6",glow:"#fff4d6",glare:.45,stars:0,haze:.25},sunset:{top:"#4b4aa6",mid:"#f28b7c",low:"#ffd28c",cloud:"#ffdcc4",shade:"#a5648f",glow:"#ffb56b",glare:.95,stars:.05,haze:.35},night:{top:"#070b26",mid:"#1c2456",low:"#4c4284",cloud:"#525e9c",shade:"#151b3e",glow:"#aebcff",glare:.12,stars:1,haze:.3}},ut=class{constructor(){this.parts=[]}add(e,t,n=[0,0,0],s=[0,0,0],r=[1,1,1]){let o=new Me().compose(new A(...n),new K().setFromEuler(new mt(...s)),new A(...r));e.applyMatrix4(o);let a=e.attributes.position.count,{r:l,g:c,b:h}=new ee(t),u=new Float32Array(a*3);for(let d=0;d<a;d++)u.set([l,c,h],d*3);return e.setAttribute("color",new Ue(u,3)),e.index||e.setIndex([...Array(a).keys()]),this.parts.push(e),this}box(e,t,n,s,r,o){return this.add(new Gn(e,t,n),s,r,o)}tube(e,t,n,s,r,o,a=20){return this.add(new Hr(e,t,n,a),s,r,o)}ball(e,t,n,s,r=16){return this.add(new Vr(e,r,Math.ceil(r*.75)),t,n,[0,0,0],s)}ring(e,t,n,s,r,o){return this.add(new ks(e,t,10,32,o),n,s,r)}sheet(e,t,n,s,r){return this.add(new Wt(e,t),n,s,r)}soft(e,t,n,s,r,o,a){let l=new Gn(e,t,n,6,6,6),{position:c,normal:h}=l.attributes,u=new A,d=new A,f=new A(e,t,n).multiplyScalar(.5).subScalar(s);for(let m=0;m<c.count;m++){u.fromBufferAttribute(c,m);for(let[_,g]of[["x",e],["y",t],["z",n]]){let p=u[_]/(g/2),v=Math.abs(p);u[_]=Math.sign(p)*(v>.34?g/2-s*(1-(v-.34)/.66):v/.34*(g/2-s))}d.copy(u).clamp(f.clone().negate(),f),u.sub(d).normalize(),h.setXYZ(m,u.x,u.y,u.z),u.multiplyScalar(s).add(d),c.setXYZ(m,u.x,u.y,u.z)}return this.add(l,r,o,a)}mesh(e=new _s({vertexColors:!0}),{cast:t=!1,receive:n=!0}={}){let s=new it(Vm(this.parts),e);return s.castShadow=t,s.receiveShadow=n,this.parts=[],s}},ss=(i={})=>new Rt({vertexColors:!0,...i});function sn(i,e,t,{repeat:n,srgb:s=!0}={}){let r=document.createElement("canvas");Object.assign(r,{width:i,height:e}),t(r.getContext("2d"),i,e);let o=new Do(r);return s&&(o.colorSpace=Ht),o.anisotropy=4,n&&(o.wrapS=o.wrapT=mi,o.repeat.set(...n)),o}var hh=(i=10,e=[2,2],t=1)=>sn(256,256,(n,s,r)=>{n.fillStyle="#fff",n.fillRect(0,0,s,r);for(let o=0;o<420;o++){let a=100-te(o+t)*i;n.fillStyle=`hsla(0,0%,${a}%,.3)`,n.save(),n.translate(te(o*5+t)*s,te(o*7+t)*r),n.rotate((te(o*11)-.5)*.5),n.fillRect(-34,-4,34+50*te(o*2),3+9*te(o*9)),n.restore()}},{repeat:e}),Iw,pf=()=>Iw??=sn(128,128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);for(let[n,s]of[[0,1],[.25,.45],[.6,.1],[1,0]])t.addColorStop(n,`rgba(255,255,255,${s})`);i.fillStyle=t,i.fillRect(0,0,e,e)});function $g(i,e,t=1){let n=new Io(new Fr({map:pf(),color:new ee(i).multiplyScalar(t),blending:si,depthWrite:!1,transparent:!0,fog:!1}));return n.scale.setScalar(e),n}function ws(i,e=1){let t=new Be,n=i.flatMap(o=>new ee(o[4]).toArray());t.setAttribute("position",new Qe(i.flatMap(o=>o.slice(0,3)),3)),t.setAttribute("size",new Qe(i.map(o=>o[3]),1)),t.setAttribute("color",new Qe(n,3));let s={time:{value:0},strength:{value:e},tall:{value:1e3},map:{value:pf()}},r=new Bs(t,new Ut({transparent:!0,depthWrite:!1,blending:si,uniforms:s,vertexColors:!0,vertexShader:`attribute float size;uniform float time,strength,tall;varying vec3 tone;
      void main(){float own=fract(sin(dot(position,vec3(12.9,78.2,37.7)))*43758.5);tone=color*strength*(.72+.28*sin(time*(1.2+own*2.)+own*40.));
      vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=size*tall*projectionMatrix[1][1]*.5/-p.z;}`,fragmentShader:`uniform sampler2D map;varying vec3 tone;void main(){gl_FragColor=vec4(tone*texture2D(map,gl_PointCoord).a,1.);
#include <colorspace_fragment>
}`}));return r.frustumCulled=!1,r.onBeforeRender=o=>{s.tall.value=o.domElement.height},r.step=o=>{s.time.value=o},r.uniforms=s,r}function rs(i,{area:e=[4,3,3],at:t=[0,1.4,0],size:n=.03,stretch:s=1,color:r="#fff",strength:o=1,fall:a=[0,.1,0],sway:l=.2,map:c,glow:h=!0,spin:u=0,opacity:d=1}={}){let f=new Wt(1,1),m=new Xo;m.index=f.index,m.setAttribute("position",f.attributes.position),m.setAttribute("uv",f.attributes.uv),m.setAttribute("seed",new ni(Float32Array.from({length:i*4},(p,v)=>te(v*7.13+3.7)),4)),m.instanceCount=i;let _={time:{value:0},area:{value:new A(...e)},middle:{value:new A(...t)},fall:{value:new A(...a)},sway:{value:l},size:{value:n},stretch:{value:s},spin:{value:u},color:{value:new ee(r).multiplyScalar(o)},opacity:{value:d},map:{value:c??pf()}},g=new it(m,new Ut({transparent:!0,depthWrite:!1,side:_t,blending:h?si:vs,uniforms:_,vertexShader:`attribute vec4 seed;uniform float time,sway,size,spin,stretch;uniform vec3 area,middle,fall;varying vec2 at;varying float shade;
      void main(){at=uv;vec3 p=mod(seed.xyz*area+fall*time*(.6+.8*seed.w),area)-area*.5+middle;
      p.x+=sin(time*(.6+seed.x)+seed.y*30.)*sway;p.z+=cos(time*.7+seed.z*30.)*sway*.5;
      float s=size*(.5+seed.w);vec3 q=vec3(position.x*s,position.y*s*stretch,0.);shade=1.;
      if(spin>0.){float a=time*spin*(.4+seed.x)+seed.y*6.3,b=time*spin*(.3+seed.z)+seed.w*6.3;q=vec3(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a),0.);q=vec3(q.x*cos(b),q.y,q.x*sin(b));shade=.82+.18*abs(cos(b));gl_Position=projectionMatrix*modelViewMatrix*vec4(p+q,1.);}
      else gl_Position=projectionMatrix*(modelViewMatrix*vec4(p,1.)+vec4(q,0.));}`,fragmentShader:`uniform sampler2D map;uniform vec3 color;uniform float opacity;varying vec2 at;varying float shade;void main(){vec4 t=texture2D(map,at);${h?"gl_FragColor=vec4(color*t.a*opacity,1.);":"gl_FragColor=vec4(color*t.rgb*shade,t.a*opacity);"}
      #include <colorspace_fragment>
      }`}));return g.frustumCulled=!1,g.step=p=>{_.time.value=p},g.uniforms=_,g}function mf(i,e,t,{folds:n=9,depth:s=.028,sway:r=.02,opacity:o=1}={}){let a={time:{value:0},sway:{value:r}},l=new _s({color:t,side:_t,transparent:o<1,opacity:o});l.onBeforeCompile=h=>{Object.assign(h.uniforms,a),h.vertexShader=`uniform float time,sway;
`+h.vertexShader.replace("#include <beginnormal_vertex>",`float x=uv.x*${(n*Math.PI*2).toFixed(2)},down=1.-uv.y;vec3 objectNormal=normalize(vec3(-cos(x)*${(s*n*6.28/i*.5).toFixed(3)},0.,1.));`).replace("#include <begin_vertex>",`vec3 transformed=position;transformed.z+=sin(x)*${s.toFixed(3)}*(.6+.4*down)+sin(time*.9+uv.x*3.)*sway*down*down;transformed.x+=sin(time*.7+uv.y*2.)*sway*.6*down*down;`)};let c=new it(new Wt(i,e,n*8,10),l);return c.step=h=>{a.time.value=h},c.receiveShadow=!0,c}function Zg(i){let e=new ut,t=[];for(let[r,o,a,l,c=0,h=-12]of i){let u=new Gn(a,l,a),{uv:d,normal:f}=u.attributes,m=te(r*3.1+o*7.7);for(let _=0;_<d.count;_++)d.setXY(_,d.getX(_)*Math.round(a*2.2),d.getY(_)*Math.round(l*1.5));for(let _=0;_<d.count;_++)t.push(m,Math.abs(f.getY(_))>.5?0:1);e.add(u,"#fff",[r,h+l/2,o],[0,c,0])}let n=e.mesh(new Ut);n.geometry.setAttribute("own",new Qe(t,2));let s={wall:{value:new ee},haze:{value:new ee},glass:{value:new ee},lit:{value:0},far:{value:60}};return n.material=new Ut({uniforms:s,vertexShader:"attribute vec2 own;varying vec2 at,o;varying float away,side;void main(){at=uv;o=own;side=.82+.18*normalize(mat3(modelMatrix)*normal).x;vec4 p=modelViewMatrix*vec4(position,1.);away=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 wall,haze,glass;uniform float lit,far;varying vec2 at,o;varying float away,side;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec3 c=wall*side*(.88+.24*o.x);vec2 cell=floor(at),in1=fract(at);float r=h(cell+o.x*91.);
      float pane=o.y*smoothstep(.16,.2,in1.x)*smoothstep(.84,.8,in1.x)*smoothstep(.2,.26,in1.y)*smoothstep(.8,.74,in1.y);
      c=mix(c,glass*side,pane*.55);vec3 lamp=mix(vec3(1.,.72,.36),mix(vec3(.55,.8,1.),vec3(1.,.55,.85),step(.5,h(cell+7.))),step(.74,h(cell+o.x*3.+2.)));
      c+=lamp*pane*step(.52,r)*(.35+.65*h(cell+4.))*lit;c=mix(c,haze,clamp((away-8.)/far,0.,.86));gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`}),n.uniforms=s,n.receiveShadow=!1,n}var In=(i,e,t=1)=>i.color.set(e).multiplyScalar(t);var Lt=(i={})=>new _s({vertexColors:!0,...i}),Jg=()=>sn(64,64,(i,e)=>{i.fillStyle="#fff",i.beginPath(),i.moveTo(e/2,4),i.bezierCurveTo(e*.98,e*.3,e*.8,e*.85,e/2,e*.96),i.bezierCurveTo(e*.2,e*.85,e*.02,e*.3,e/2,4),i.fill()});function ci(i,e,t,n,s,r,o=0){for(let a=0;a<s;a++){let l=.028+te(a+o)*.024,c=.19+te(a*3+o)*.09,h=a===s-1&&s>4;i.box(l,c,.15,r[Math.floor(te(a*7+o)*r.length)],[e+l/2+(h?.03:0),t+c/2,n],[0,0,h?.2:0]),e+=l+.003}return e}function Ts(i,e,t,n,{pot:s="#e9dccd",leaf:r="#5fa36b",size:o=1,leaves:a=11,seed:l=1}={}){i.tube(.075*o,.055*o,.12*o,s,[e,t+.06*o,n]);for(let c=0;c<a;c++){let h=c/a*6.28+te(c+l),u=.35+te(c*3+l)*.75,d=(.13+te(c*5+l)*.1)*o,f=new ee(r).offsetHSL((te(c+l)-.5)*.04,0,(te(c*9+l)-.5)*.12);i.ball(1,f,[e+Math.cos(h)*Math.sin(u)*d*.8,t+.12*o+Math.cos(u)*d*.8,n+Math.sin(h)*Math.sin(u)*d*.8],[.028*o,d*.62,.012*o],8);let m=i.parts.at(-1),_=new A(e+Math.cos(h)*Math.sin(u)*d*.8,t+.12*o+Math.cos(u)*d*.8,n+Math.sin(h)*Math.sin(u)*d*.8);m.translate(-_.x,-_.y,-_.z).applyQuaternion(new K().setFromUnitVectors(new A(0,1,0),new A(Math.cos(h)*Math.sin(u),Math.cos(u),Math.sin(h)*Math.sin(u)).normalize())).translate(_.x,_.y,_.z)}}function Kg(i,[e,t,n],s=.72){let r=new A,o=new A;for(let{attributes:{position:a,normal:l}}of i)for(let c=0;c<a.count;c++)r.fromBufferAttribute(a,c).sub(o.set(e,t,n)).normalize(),o.fromBufferAttribute(l,c).lerp(r,s).normalize(),l.setXYZ(c,o.x,o.y,o.z)}function sr(i,e,t,n,s,r,o=1,a=12){let l=i.parts.length;for(let c=0;c<a;c++){let h=te(c*3+o),u=te(c*7+o)*6.28,d=(.25+te(c*5+o)*.55)*(1.1-h*.6),f=new ee(r).offsetHSL((te(c*11+o)-.5)*.03+(h-.5)*-.02,0,(h-.55)*.2);i.ball(s*(.52-h*.18),f,[e+Math.cos(u)*d*s,t+(.2+h*.95)*s,n+Math.sin(u)*d*s*.6],[1,.92,1],8)}Kg(i.parts.slice(l),[e,t+s*.3,n])}function Qg(i,e,t,n,{height:s=2.4,crown:r=.9,color:o="#ffd3de",bark:a="#8d6a58",seed:l=1,puffs:c=58}={}){let h=(te(l)-.5)*.25,u=[e+h*s*.6,t+s*.62+r*.42,n];i.tube(r*.07,r*.13,s*.62,a,[e+h*s*.2,t+s*.3,n],[0,0,-h],9);for(let f of[-1,1])i.tube(r*.035,r*.06,s*.36,a,[e+h*s*.45+f*r*.2,t+s*.66,n],[0,0,-f*.55],7);let d=i.parts.length;for(let f=0;f<c;f++){let m=1-(f+.5)/c*1.8,_=f*2.4+l,g=Math.sqrt(1-Math.min(1,m*m)),p=.66+te(f*3+l)*.42,v=new ee(o).offsetHSL((te(f*11+l)-.5)*.03,0,m*.05+(te(f*5+l)-.5)*.1-.01);i.ball(r*(.15+te(f*7+l)*.13),v,[u[0]+Math.cos(_)*g*r*p,u[1]+m*r*.74*p,n+Math.sin(_)*g*r*p*.7],[1,.86,1],8)}i.ball(r*.62,new ee(o).offsetHSL(0,0,-.06),u,[1,.8,.7],14),Kg(i.parts.slice(d),[u[0],u[1]-r*.6,n],.8)}function e_(i,e,{y:t=0,near:n=-9,seed:s=1,wide:r=24,leaf:o="#5b9a78",hill:a="#8dbfae",roofs:l=["#d9826e","#7f97bf","#c97f93","#d8a56a"]}={}){for(let c=0;c<9;c++){let h=c%3,u=new ee(a).lerp(new ee("#bcd8e6"),h*.33);i.ball(1,u,[(te(c*3+s)-.5)*r*1.6,t-1.6,n-13-h*5],[6+te(c+s)*4,2.9+h*1.1+te(c*5+s),2],24)}for(let c=0;c<26;c++){let h=(c/25-.5)*r+te(c*3+s)*.6,u=c%3,d=n-2.2-u*1.8,f=.62+te(c*5+s)*.45,m=.55+te(c*7+s)*.5,_=t+u*.34-.2;i.box(f,m,f,["#fff3e4","#ffe6d8","#eef2f6","#f7ead0"][c%4],[h,_+m/2,d],[0,te(c)*.5-.25,0]),i.add(new Fn(f*.84,f*.62,4),l[Math.floor(te(c*9+s)*l.length)],[h,_+m+f*.31,d],[0,Math.PI/4+te(c)*.5-.25,0]);for(let g of[-.2,.2])e.box(f*.2,m*.28,.02,te(c*3+g)<.75?"#ffffff":"#7f7f7f",[h+f*g,_+m*.55,d+f*.53])}for(let c=0;c<46;c++){let h=c%4,u=(te(c*13+s)-.5)*r,d=n-1-h*1.9;sr(i,u,t-.35+h*.3,d,.34+te(c*17+s)*.3,o,c+s,7)}}function t_(i,e){let t=new Be;return t.setAttribute("position",new Qe(i.flat(),3)),t.setAttribute("uv",new Qe(new Float32Array(i.length*2),2)),t.setIndex(e.flat()),t.computeVertexNormals(),t}function n_([i,e,t],{around:n,up:s,length:r,droop:o,parts:a}){let l=[[i,e,t]];for(let c=1;c<=a;c++){let h=s-o*(c/a)**1.3,u=r/a;i+=Math.cos(n)*Math.cos(h)*u,e+=Math.sin(h)*u,t+=Math.sin(n)*Math.cos(h)*u,l.push([i,e,t])}return l}function uh(i,e,{around:t=0,up:n=1,length:s=.5,width:r=.07,droop:o=1.4,color:a="#5fa36b",parts:l=6}={}){let c=n_(e,{around:t,up:n,length:s,droop:o,parts:l}),h=[],u=[],d=[-Math.sin(t),Math.cos(t)];return c.forEach(([f,m,_],g)=>{let p=r*Math.sin(Math.PI*Math.min(1,.08+(g/l)**.8*.92))**.8,v=p*.35;if(h.push([f-d[0]*p,m+v,_-d[1]*p],[f,m,_],[f+d[0]*p,m+v,_+d[1]*p]),!g)return;let T=g*3,E=T-3;for(let S of[0,1])u.push([E+S,E+S+1,T+S],[E+S+1,T+S+1,T+S])}),i.add(t_(h,u),a)}function dh(i,e,t,n,{leaves:s=12,length:r=.45,width:o=.06,color:a="#5fa36b",seed:l=1,up:c=1.25,droop:h=1.7}={}){for(let u=0;u<s;u++){let d=te(u*3+l),f=new ee(a).offsetHSL((te(u+l)-.5)*.05,0,(te(u*7+l)-.5)*.14);uh(i,[e,t,n],{around:u*2.4+d,up:c-d*.5,length:r*(.7+te(u*5+l)*.5),width:o,droop:h*(.7+d*.6),color:f})}}function Ma(i,e,t,n,{height:s=4,lean:r=[.8,0],size:o=1.5,seed:a=1,leaf:l="#4f9a63",bark:c="#a9825f",fronds:h=12}={}){let u=[e,t,n];for(let d=0;d<10;d++){let f=(d+1)/10,m=[e+r[0]*f**1.8,t+s*f,n+r[1]*f**1.8],_=o*(.085-.035*f),g=new A(m[0]-u[0],m[1]-u[1],m[2]-u[2]),p=new mt().setFromQuaternion(new K().setFromUnitVectors(new A(0,1,0),g.clone().normalize()));i.tube(_*1.12,_*.92,g.length()*1.04,new ee(c).offsetHSL(0,0,d%2*.035),m.map((v,T)=>(v+u[T])/2),[p.x,p.y,p.z],9),u=m}for(let d=0;d<4;d++)i.ball(o*.06,"#7d5a3c",[u[0]+Math.cos(d*1.7)*o*.08,u[1]-o*.05,u[2]+Math.sin(d*1.7)*o*.08],[1,1.1,1],8);for(let d=0;d<h;d++){let f=te(d*3+a),m=d*2.4+f*.5,_=.95-d/h*1.05,g=26,p=n_(u,{around:m,up:_,length:o*(.95+f*.35),droop:1.5,parts:g}),v=[],T=[],E=new ee(l).offsetHSL((f-.5)*.04,0,.07-d/h*.16);for(let S=2;S<=g;S++)for(let M of[-1,1]){let[x,y,I]=p[S],C=o*.34*Math.sin(Math.PI*(S/g)**.75*.94+.06),L=.65,F=[-Math.sin(m)*M+Math.cos(m)*L,-.5,Math.cos(m)*M+Math.sin(m)*L],D=o*.032,k=v.length;v.push([x-Math.cos(m)*D,y,I-Math.sin(m)*D],[x+Math.cos(m)*D,y,I+Math.sin(m)*D],[x+F[0]*C,y+F[1]*C,I+F[2]*C]),T.push(M>0?[k,k+1,k+2]:[k+1,k,k+2])}i.add(t_(v,T),E)}return u}function i_(i){let e=new ut,t=sn(64,128,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);for(let[l,c]of[[0,62],[.3,100],[.62,96],[1,66]])a.addColorStop(l,`hsl(20,40%,${c}%)`);s.fillStyle=a,s.fillRect(0,0,r,o),s.fillStyle="rgba(120,58,30,.3)";for(let l=1;l<9;l++)s.fillRect(0,l/9*o,r,2.5)});for(let[s,r,o,a,l]of i)e.ball(a,l,[s,r,o],[1,.94,1],22);let n=e.mesh(new Rt({vertexColors:!0,map:t}),{receive:!1});for(let[s,r,o,a]of i)e.tube(a*.4,a*.4,a*.16,"#6a4a3a",[s,r+a*.93,o],[0,0,0],14).tube(a*.36,a*.36,a*.14,"#6a4a3a",[s,r-a*.93,o],[0,0,0],14).tube(.004,.004,1.2,"#6a4a3a",[s,r+a+.6,o],[0,0,0],5);return[n,e.mesh(Lt(),{receive:!1})]}function uo(i,e,t,n,s,r,{towards:o=[0,.35,1],petals:a=5,middle:l="#ffd766",seed:c=1}={}){let h=new K().setFromUnitVectors(new A(0,0,1),new A(...o).normalize());for(let u=0;u<a;u++){let d=u/a*Math.PI*2+c,f=new A(Math.cos(d)*s*.55,Math.sin(d)*s*.55,0).applyQuaternion(h);i.ball(s*.46,r,[e+f.x,t+f.y,n+f.z],[1,1,.62],7)}i.ball(s*.26,l,[e+o[0]*s*.2,t+o[1]*s*.2,n+o[2]*s*.2],[1,1,1],6)}function gf(i,e,t,n,{pot:s="#d98a66",leaf:r="#5fa36b",colors:o=["#ffffff"],size:a=1,count:l=7,seed:c=1,tall:h=.16}={}){i.tube(.07*a,.052*a,.11*a,s,[e,t+.055*a,n],[0,0,0],14).tube(.076*a,.076*a,.022*a,s,[e,t+.108*a,n],[0,0,0],14);for(let u=0;u<9;u++)uh(i,[e,t+.11*a,n],{around:u*2.4+c,up:1.2-te(u+c)*.7,length:(.12+te(u*3+c)*.08)*a,width:.026*a,droop:1.3,parts:3,color:new ee(r).offsetHSL(0,0,(te(u*5+c)-.5)*.12)});for(let u=0;u<l;u++){let d=u*2.4+c,f=Math.sqrt((u+.4)/l)*.105*a,m=t+(.13+h*(1-u/l*.55)+te(u*7+c)*.03)*a;uo(i,e+Math.cos(d)*f,m,n+Math.sin(d)*f,.034*a,o[u%o.length],{towards:[Math.cos(d)*.5,.5,Math.sin(d)*.4+.8],seed:u})}}function s_(i,e,t,n,{strands:s=7,long:r=.6,leaf:o="#6fae7c",wide:a=.12,flower:l,seed:c=1}={}){for(let h=0;h<s;h++){let u=h*2.4+c,d=a*(.5+te(h+c)*.6),f=r*(.45+te(h*3+c)*.6),m=Math.round(f/.045);for(let _=0;_<m;_++){let g=_/m,p=Math.sin(g*5+h)*.014,v=e+Math.cos(u)*d*Math.min(1,g*5+.3)+p,T=n+Math.sin(u)*d*Math.min(1,g*5+.3),E=t+.03-Math.max(0,g-.06)*f,S=new ee(o).offsetHSL(0,0,(te(_*3+h+c)-.5)*.14);i.ball(.024,S,[v+(_%2?.014:-.014),E,T],[1,.62,.42],6),l&&te(_*11+h*5+c)>.78&&uo(i,v,E,T+.02,.02,l,{seed:_})}}}var hi=-1.9;function Lw(i){let e=()=>({value:new ee}),t={time:{value:0},near:e(),far:e(),foam:e(),shine:e(),glint:{value:1},sun:{value:new ve(i[0],i[2]).normalize()}},n=new it(new Wt(420,200).rotateX(-Math.PI/2).translate(0,hi,-102),new Ut({uniforms:t,vertexShader:"varying vec3 at;void main(){vec4 p=modelMatrix*vec4(position,1.);at=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float time,glint;uniform vec3 near,far,foam,shine;uniform vec2 sun;varying vec3 at;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec2 away=at.xz-cameraPosition.xz;float d=length(away),calm=smoothstep(150.,12.,d);
      float big=n(vec2(at.x*.16+time*.05,at.z*.42+time*.28)),small=n(vec2(at.x*.9-time*.1,at.z*2.4+time*.7));
      float wave=big*.65+small*.35;vec3 c=mix(near,far,smoothstep(4.,95.,d));c*=mix(1.,.78+.44*wave,calm);
      float crest=smoothstep(.62,.72,wave)*smoothstep(.86,.74,wave);c=mix(c,foam,crest*.55*smoothstep(60.,8.,d));
      float path=pow(max(dot(normalize(away),sun),0.),160.)*.55+pow(max(dot(normalize(away),sun),0.),26.)*.3;
      float spark=smoothstep(.58,.8,n(vec2(at.x*(5./(1.+d*.05)),at.z*(9./(1.+d*.09))+time*1.4))+.12*sin(time*2.+at.x));
      c+=shine*glint*path*(.18+spark*1.5);gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`}));return n.step=s=>{t.time.value=s},n.uniforms=t,n}function _f([i,e,t],n){let s=l=>new Be().setAttribute("position",new Qe([0,0,-.12,0,0,.14,l*.62,.1,.03,l*.62,.1,.03,0,0,.14,l*1.25,0,.16],3)),r=new Rt({side:_t,transparent:!0}),o=new ot,a=[-1,1].map(l=>new it(s(l),r));return o.add(...a),o.step=l=>{let c=l*.09+n*2.1,h=Math.max(0,at(l*.3+n*5))*Math.sin(l*7+n)*.55;o.position.set(i+Math.cos(c)*5,e+Math.sin(l*.21+n)*.7,t+Math.sin(c)*4),o.rotation.set(0,-c,.22),a[0].rotation.z=-.12-h,a[1].rotation.z=.12+h},o.material=r,o}function Nw(i,e,t,n,s){let r=new Me().compose(new A(e,t,n),new K().setFromEuler(new mt(...s)),new A(1,1,1)),o=i.parts.length,a=[Math.PI/2,0,0];i.tube(.19,.19,.085,"#c9803f",[0,.2,0],a,28).tube(.145,.145,.085,"#c9803f",[0,.46,0],a,28).box(.2,.2,.085,"#c9803f",[0,.34,0]),i.tube(.182,.182,.092,"#eab06b",[0,.2,0],a,28).tube(.137,.137,.092,"#eab06b",[0,.46,0],a,28).box(.19,.2,.092,"#eab06b",[0,.34,0]),i.tube(.052,.052,.096,"#4a2c1c",[0,.38,0],a,20).box(.12,.022,.104,"#5b3521",[0,.17,0]).box(.046,.54,.06,"#5b3521",[0,.78,.022]).box(.075,.16,.035,"#4a2c1c",[0,1.12,.012],[-.16,0,0]);for(let l of i.parts.slice(o))l.applyMatrix4(r)}function r_({scene:i,renderer:e}){let t=[-.082,.1,-1],n=new Ui(e,{cover:.56,scale:2,seed:21.5,sun:t,soft:.24});i.add(n.mesh);let s=Lw(t);i.add(s);let r=new ut;for(let[y,I,C,L]of[[-13,-92,10,5.2],[-22,-100,13,8.5],[26,-110,15,6.4],[40,-118,16,10],[-52,-104,18,9]]){r.ball(1,new ee("#7fb79c").lerp(new ee("#a9cfe0"),.5),[y,hi-.6,I],[C,L,5],26);for(let F=0;F<7;F++)sr(r,y+(te(F+y)-.5)*C*1.3,hi+L*(.35+te(F*3)*.3),I+3.5,1.5+te(F*5)*1.3,"#7db391",F+I,5)}r.tube(.62,.85,5.6,"#fffdf6",[-13.5,6,-90],[0,0,0],12).tube(.7,.7,1,"#e8705f",[-13.5,9,-90],[0,0,0],12).add(new Fn(.95,1.1,12),"#e8705f",[-13.5,10.1,-90]);for(let[y,I,C,L]of[[7.6,-58,1,"#ffffff"],[-6.8,-74,1.1,"#ffe6d6"],[17,-80,1.2,"#ffffff"],[-24,-62,1,"#ffd9c9"]]){r.ball(1,"#b9694d",[y,hi+.28,I],[1.5*C,.42*C,.5],12).tube(.035,.035,4*C,"#f4e6d2",[y,hi+2.3*C,I],[0,0,0],6);for(let[F,D]of[[1,1.45],[-1,.95]])r.add(new Fn(D*C,3.4*C,3,1,!1,F>0?0:Math.PI,Math.PI),L,[y+F*.08,hi+2.35*C,I],[0,0,0],[1,1,.06])}let o=r.mesh(Lt({userData:{own:!0},side:_t}),{receive:!1});i.add(o);let a=new ut;Ma(a,-1.75,hi,-4.6,{height:4.85,lean:[.95,.4],size:1.5,seed:3}),Ma(a,2.3,hi,-5.6,{height:5.3,lean:[-.85,.3],size:1.55,seed:11,leaf:"#5aa56a"}),Ma(a,-3.7,hi,-3.6,{height:5.2,lean:[-.5,.6],size:1.6,seed:17}),Ma(a,4.3,hi,-3.2,{height:4.7,lean:[.5,.4],size:1.5,seed:23});for(let y=0;y<12;y++)sr(a,(y/11-.5)*9,hi-.1+te(y)*.4,-3.4-te(y*3),.75+te(y*5)*.4,["#5fae78","#74bb70"][y%2],y,9);i.add(a.mesh(Lt({side:_t}),{receive:!1}));let l=new ut;l.box(8,.12,7.2,"#dba878",[0,-.06,1.1]),i.add(l.mesh(Lt({map:sn(512,512,(y,I)=>{for(let C=0;C<8;C++){y.fillStyle=`hsl(28,${24+te(C*3)*14}%,${84+te(C*7)*12}%)`,y.fillRect(C*64,0,64,I);for(let L=0;L<9;L++)y.fillStyle=`rgba(120,76,44,${.05+te(C*5+L)*.08})`,y.fillRect(C*64+4+te(C+L*3)*54,te(L*7+C)*I,2,60+te(L)*180);y.fillStyle="rgba(92,56,34,.55)",y.fillRect(C*64,0,4,I),y.fillRect(C*64,te(C*11)*I,64,4)}},{repeat:[1.6,1.6]})})));let c=new ut,h="#c58d5e",u=-2.35;for(let y=-4;y<=4;y++)c.box(.085,1.02,.085,h,[y*.92+.46,.5,u]).box(.12,.03,.12,"#e9c69c",[y*.92+.46,1.025,u]);c.box(8,.055,.12,"#d9a273",[0,.96,u]);for(let y of[.3,.52,.74])for(let I=-9;I<9;I++){let C=((I+.5)*.46+.46)/.92,L=Math.abs(Math.sin(C*Math.PI))*.03;c.tube(.014,.014,.47,"#f3e3c8",[(I+.5)*.46,y-L,u],[0,0,Math.PI/2+Math.cos(C*Math.PI)*Math.sign(Math.sin(C*Math.PI))*.06],7)}let d=new Me().compose(new A(.74,1.02,-2.16),new K().setFromEuler(new mt(-.1,.12,-.1)),new A(1,1,1)),f=c.parts.length;c.ball(1,"#fff7e8",[0,0,0],[.245,1,.034],30).ball(1,"#ff8f6b",[0,.02,.007],[.15,.9,.032],26).ball(1,"#4fc0c0",[0,.02,.012],[.075,.84,.03],22).ball(1,"#fff7e8",[0,.02,.016],[.03,.8,.029],18);for(let y of c.parts.slice(f))y.applyMatrix4(d);c.soft(.5,.4,.4,.02,"#d19a66",[-.86,.2,-1.75],[0,.3,0]);for(let y of[.1,.2,.3])c.box(.51,.012,.41,"#a8713f",[-.86,y,-1.75],[0,.3,0]);Nw(c,-.72,.02,-1.42,[-.2,.32,.13]),c.box(.44,.58,.02,"#ffd98c",[-.62,.71,u+.075]).box(.44,.02,.2,"#ffd98c",[-.62,.995,u]);for(let[y,I]of[[.9,"#ff8f7a"],[.78,"#ffffff"],[.66,"#4fb9c4"],[.54,"#ffffff"]])c.box(.442,.05,.026,I,[-.62,y,u+.075]);c.tube(.3,.3,.035,"#e4b483",[1.5,.62,-1.35],[0,0,0],28).tube(.03,.045,.6,"#b98152",[1.5,.3,-1.35]).tube(.2,.22,.03,"#b98152",[1.5,.02,-1.35]),c.tube(.045,.034,.13,"#ffb35c",[1.44,.7,-1.3],[0,0,0],16).tube(.005,.005,.2,"#ff6f7d",[1.46,.78,-1.3],[0,0,-.25],6).ball(.024,"#fff0b8",[1.49,.77,-1.28],[1,1,.3],10);for(let[y,I,C]of[[1.12,-1.95,4],[-1.42,-2,9],[2.4,-1.6,13],[-2.4,-1.3,18]])c.tube(.17,.125,.3,["#4fa7ac","#f2d3b0"][C%2],[y,.15,I]),dh(c,y,.29,I,{leaves:15,length:.62,width:.045,color:"#4f9f70",seed:C,up:1.4,droop:1.35});for(let[y,I]of[[-2.1,u],[2.1,u],[-2.1,1.6],[2.1,1.6]])c.tube(.035,.042,2.75,h,[y,1.375,I],[0,0,0],10);i.add(c.mesh(Lt({side:_t})));let m=[],_=new ut,g=["#ffcf7a","#ff9f80","#fff0c4"];for(let y=0;y<2;y++)for(let I=0;I<=22;I++){let C=I/22,L=(C-.5)*4.2,F=Math.sin(C*Math.PI)*(.42+y*.1),D=2.62-F,k=u+y*.75;m.push([L,D,k,.15,g[(I+y)%3]]),_.ball(.02,"#fff0c8",[L,D,k],[1,1.25,1],8)}let p=[[-.43,2,-2,.095,"#ffcf7a"],[.45,2.05,-2.2,.08,"#ff9f80"],[1.25,1.96,-1.9,.11,"#fff0c4"],[-1.35,1.94,-2.1,.1,"#8fe0d8"]];for(let[y,I,C,,L]of p)m.push([y,I,C,.7,L]);let v=ws(m),T=_.mesh(ss(),{receive:!1}),[E,S]=i_(p);i.add(v,T,E,S);let M=rs(26,{area:[3.4,2.4,2.6],at:[0,1.3,-1.2],size:.018,color:"#ffffff",strength:.8,fall:[.09,.02,0],sway:.1});i.add(M);let x=[_f([-2,6.6,-30],1),_f([5,8,-38],2),_f([0,9.4,-46],3)];return i.add(...x),{looks:{dawn:{...Yt.dawn,near:"#5fb0bd",deep:"#a9c4dc",foam:"#ffeef0",shine:"#ffd9c0",glint:.9,land:"#e6d3e2",landPower:1.05,gulls:.9,lamps:.7,spray:.35,key:"#ffe6d6",keyPower:2.3,soft:"#ffe3e4",softPower:.82,rim:"#ffc9ae",rimPower:1.35,wrap:.6,tone:"#ffe6da",bright:1.16},day:{...Yt.day,top:"#2f86ec",mid:"#7cc8fa",near:"#1fa6b4",deep:"#2f83c9",foam:"#ffffff",shine:"#ffffff",glint:.7,land:"#ffffff",landPower:1.25,gulls:1,lamps:.25,spray:.3,key:"#fff6e6",keyPower:2.6,soft:"#e2f1fb",softPower:.88,rim:"#ffffff",rimPower:1.15,wrap:.55,tone:"#fffaf0",bright:1.32},sunset:{...Yt.sunset,top:"#54469c",mid:"#f3806f",low:"#ffcf7d",near:"#5d5f97",deep:"#e08a7c",foam:"#ffd9c0",shine:"#ffc070",glint:1.5,land:"#a46f94",landPower:1,gulls:.7,lamps:1.3,spray:.6,key:"#ffd8b4",keyPower:2.35,soft:"#f3c6cf",softPower:.74,rim:"#ff9250",rimPower:1.95,wrap:.7,tone:"#ffd0ac",bright:1.08},night:{...Yt.night,mid:"#1b2f6b",low:"#4b5fa6",near:"#16305c",deep:"#2f4b8c",foam:"#7f9fd6",shine:"#cfe0ff",glint:.75,land:"#2c3f70",landPower:.9,gulls:0,lamps:1.9,spray:.4,key:"#ffe9cc",keyPower:2.1,soft:"#bccbf0",softPower:.7,rim:"#ffbf7f",rimPower:1.7,wrap:.65,tone:"#b9aebf",bright:.78}},keyAt:[1.7,3.9,2.5],wind:1,look(y){n.look(y);for(let[I,C]of Object.entries({near:y.near,far:y.deep,foam:y.foam,shine:y.shine}))s.uniforms[I].value.set(C);s.uniforms.glint.value=y.glint,In(o.material,y.land,y.landPower),v.uniforms.strength.value=y.lamps,In(T.material,"#ffffff",.62+y.lamps*.35),In(E.material,"#ffffff",.86+y.lamps*.3),M.uniforms.opacity.value=y.spray;for(let{material:I}of x)I.opacity=y.gulls},step(y){n.step(y);for(let I of[s,v,M,...x])I.step(y)},dispose:()=>n.dispose()}}var o_=["#d98a66","#f3e7d8","#e7a98c","#9fc4bd","#f6cf9c","#c9d6ec"],xf=[["#ffffff","#fff2c9"],["#ff9fb6","#ffc9d6"],["#ffd36b","#fff0b5"],["#c7a6f2","#e6d5ff"],["#ff8d72","#ffc0a4"],["#8fb8f5","#d3e4ff"]];function vf(i,[e,t,n],s){let r=new Wt(.036,.05).translate(.018,0,0),o=new Rt({side:_t,transparent:!0,map:sn(64,64,(h,u)=>{h.fillStyle="#fff";for(let[d,f]of[[u*.3,u*.28],[u*.7,u*.22]])h.beginPath(),h.ellipse(f*1.05,d,f,f*.95,0,0,7),h.fill()})});o.color.set(i);let a=new ot,l=new it(r,o),c=new it(r,o);return c.scale.x=-1,a.add(l,c),a.step=h=>{let u=Math.sin(h*17+s*9)*.95;l.rotation.y=-u,c.rotation.y=u,a.position.set(e+at(h*.23+s*31)*.55,t+at(h*.31+s*17)*.4+Math.abs(Math.sin(h*8.5+s))*.012,n+at(h*.19+s*7)*.4),a.rotation.set(-.7,at(h*.4+s*3)*2.2,at(h*.7+s)*.4)},a.material=o,a}function a_({scene:i,renderer:e}){let t=new Ui(e,{cover:.6,scale:2.5,seed:5.3,sun:[.42,.34,-1],soft:.26});i.add(t.mesh);let n=-2.45,s=2.3,r=.52,o=2.08,a=3.15,l=new ut;l.sheet(70,60,"#9ccb7e",[0,-.04,-30],[-Math.PI/2,0,0]).sheet(.9,14,"#ecdcc0",[0,-.03,-9.4],[-Math.PI/2,0,0]);for(let R=0;R<10;R++)l.ball(1,new ee("#8cc0a0").lerp(new ee("#bfdde6"),R%3*.33),[(te(R*3+2)-.5)*46,-1.4,-24-R%3*7],[7+te(R)*5,3.4+R%3*1.3+te(R*5),2],22);for(let R=0;R<26;R++)sr(l,(R/25-.5)*30+te(R)*.8,-.2,-13.5-te(R*7)*3.5,1+te(R*3)*.7,["#6bab74","#5a9c78","#84ba6c"][R%3],R,8);for(let[R,O,U,V,z]of[[-1.75,-6.2,.95,"#ffcbd8",3],[2,-7.6,1.1,"#ffe6ea",11],[-4.6,-8.4,1.25,"#ffc2d2",19],[4.8,-6.8,1.1,"#ffd2de",27],[-.9,-11.5,1.2,"#ffdde5",35]])Qg(l,R,0,O,{height:1.9+U*.6,crown:U,color:V,seed:z});for(let R=0;R<34;R++){let O=R%2?1:-1,U=-3.4-(R>>1)*.55,V=O*(.62+te(R*3)*.5);sr(l,V,-.12,U,.2+te(R)*.1,"#6fae72",R,5),uo(l,V-O*.05,.16+te(R*5)*.12,U+.15,.055,xf[R%6][0],{petals:5,seed:R})}let c=l.mesh(Lt({userData:{own:!0}}),{receive:!1});i.add(c);let h=sn(256,256,(R,O)=>{R.translate(O/2,O/2),R.rotate(-.55);for(let U=0;U<7;U++)R.fillStyle=`rgba(255,255,255,${.12+te(U)*.3})`,R.fillRect(-O,(te(U*3)-.5)*O*1.7,O*2,5+te(U*7)*34)}),u=new Rt({map:h,transparent:!0,opacity:.2,depthWrite:!1,side:_t}),d=(R,O,U,V=[0,0,0])=>{let z=new it(new Wt(R,O),u);z.position.set(...U),z.rotation.set(...V),i.add(z)};d(1.75,1.6,[-1.42,1.3,n]),d(1.75,1.6,[1.42,1.3,n]),d(6,1.6,[-s,1.3,.4],[0,Math.PI/2,0]),d(6,1.6,[s,1.3,.4],[0,-Math.PI/2,0]);let f=new ut,m="#fdfaf2",_=(R,O,U=.03)=>{let V=new A(...R),z=new A(...O),q=new mt().setFromQuaternion(new K().setFromUnitVectors(new A(0,1,0),z.clone().sub(V).normalize()));f.add(new Gn(U,V.distanceTo(z),U),m,V.clone().add(z).multiplyScalar(.5).toArray(),[q.x,q.y,q.z])},g=R=>a-(a-o)*Math.abs(R)/s,p=.5,v=1.62;for(let R=-s;R<=s+.01;R+=s/5)Math.abs(R)>p+.05?_([R,r,n],[R,g(R),n]):_([R,v+p,n],[R,g(R),n]);for(let R of[r,1.3,o])for(let O of[-1,1])_([O*(p+(R>v?.35:0)),R,n],[O*s,R,n],R===o?.05:.026);for(let R of[-1,1]){_([R*p,0,n],[R*p,v,n],.05);for(let O=n;O<3.2;O+=.82)_([R*s,r,O],[R*s,o,O]),_([R*s,o,O],[0,a,O]);for(let O of[r,1.3,o])_([R*s,O,n],[R*s,O,3.2],O===o?.05:.026);_([R*s/2,g(s/2),n],[R*s/2,g(s/2),3.2])}_([0,a,n],[0,a,3.2],.05),f.ring(p,.028,m,[0,v,n],[0,0,0],Math.PI);for(let R=1;R<6;R++){let O=R/6*Math.PI;_([Math.cos(O)*p,v+Math.sin(O)*p,n],[Math.cos(O)*p*1.34,v+Math.sin(O)*p*1.34,n],.02)}f.ring(p*1.34,.02,m,[0,v,n],[0,0,0],Math.PI),i.add(f.mesh(Lt()));let T=new ut;for(let R of[-1,1])T.box(s-p,r,.12,"#f0cdb9",[R*(s+p)/2,r/2,n]).box(.12,r,6,"#f0cdb9",[R*s,r/2,.4]);i.add(T.mesh(Lt({map:sn(256,256,(R,O)=>{R.fillStyle="#fff3ea",R.fillRect(0,0,O,O);for(let U=0;U<8;U++)for(let V=-1;V<4;V++)R.fillStyle=`hsl(18,${20+te(V+U*3)*22}%,${84+te(V*5+U)*11}%)`,R.fillRect(V*64+U%2*32+2,U*32+2,60,28)},{repeat:[3,1]})})));let E=new ut;E.sheet(s*2,8,"#ead2b8",[0,0,.8],[-Math.PI/2,0,0]),i.add(E.mesh(Lt({map:sn(512,512,(R,O)=>{R.fillStyle="#d9c6b2",R.fillRect(0,0,O,O);for(let U=0;U<8;U++)for(let V=0;V<8;V++)R.fillStyle=`hsl(${24+te(V*3+U)*10},${26+te(V+U*7)*18}%,${84+te(V*11+U*5)*12}%)`,R.fillRect(V*64+2,U*64+2,60,60)},{repeat:[2.4,4]})})));let S=new ut,M="#d7a878";for(let R of[-1,1])for(let O=0;O<3;O++){let U=.3+O*.34,V=-1.5-O*.33;S.box(1.62,.035,.3,M,[R*1.4,U,V]).box(.045,U,.045,M,[R*.64,U/2,V]).box(.045,U,.045,M,[R*2.14,U/2,V]);for(let z=0;z<6;z++){let q=z+O*7+(R>0?40:0),ue=R*(.7+z*.265+te(q)*.04);q%5===3?(S.tube(.072,.054,.12,o_[q%6],[ue,U+.075,V],[0,0,0],14),dh(S,ue,U+.13,V,{leaves:11,length:.24,width:.022,color:["#6fb07a","#8cc07a","#5a9f86"][q%3],seed:q})):gf(S,ue,U+.018,V,{pot:o_[q*5%6],colors:xf[q*7%6],size:.95+te(q*3)*.3,seed:q,leaf:["#5fa36b","#77b36a","#4f9778"][q%3],tall:.13+te(q*9)*.08})}}for(let[R,O,U,V]of[[-.78,-2.1,.95,2],[.84,-2.12,.9,9],[-1.95,-1.05,1.15,5],[1.98,-.9,1.1,14]]){S.tube(.16,.12,.28,"#f3e7d8",[R,.14,O]);for(let z=0;z<9;z++)uh(S,[R,.28,O],{around:z*2.4+V,up:1.42-te(z+V)*.35,length:U*(.75+te(z*3+V)*.5),width:.1,droop:1.25,parts:8,color:new ee("#4f9d6c").offsetHSL(0,0,(te(z*7+V)-.5)*.12)})}for(let[R,O,U,V]of[[-.6,-1.5,"#ffb3c6",3],[.62,-1.72,"#fff4d6",8],[-1.5,-1.9,"#c9b1f5",13],[1.55,-1.45,"#ffb3c6",21]]){let z=1.93+te(V)*.1;S.ball(.115,"#b98a62",[R,z,O],[1,.62,1],14).tube(.004,.004,g(R)-z,"#f6efe0",[R,(g(R)+z)/2,O],[0,0,0],5),s_(S,R,z+.05,O,{strands:9,long:.52,flower:U,seed:V});for(let q=0;q<8;q++)uo(S,R+Math.cos(q*2.4)*.09,z+.08+te(q+V)*.05,O+Math.sin(q*2.4)*.09,.03,U,{seed:q,towards:[Math.cos(q*2.4)*.5,.5,1]})}for(let R=0;R<64;R++){let O=R/63*Math.PI*1.36-.18*Math.PI,U=Math.sin(R*1.3)*.035,V=p*1.17+U,z=Math.cos(O)*V,q=O<0||O>Math.PI?v-Math.abs(Math.sin(O))*1.6:v+Math.sin(O)*V;S.ball(.045,new ee("#6cab74").offsetHSL(0,0,(te(R)-.5)*.15),[z,q,n+.06],[1,.75,.5],7),R%3===0&&uo(S,z+te(R)*.03,q+.02,n+.1,.034,R%2?"#ffd9e2":"#ffffff",{seed:R})}S.box(.95,.04,.5,"#c99462",[-1.62,.78,-.35]).box(.05,.76,.05,"#b98152",[-1.2,.38,-.15]).box(.05,.76,.05,"#b98152",[-1.2,.38,-.55]),S.tube(.085,.095,.17,"#8fc3bb",[-1.4,.885,-.3]).tube(.012,.02,.24,"#8fc3bb",[-1.26,.93,-.3],[0,0,-.9]).ring(.07,.009,"#8fc3bb",[-1.5,.92,-.3],[0,0,0],Math.PI*1.9),gf(S,-1.78,.8,-.3,{pot:"#f3e7d8",colors:xf[1],size:1.2,seed:77}),i.add(S.mesh(Lt({side:_t}),{cast:!1}));let x=new Rt({transparent:!0,blending:si,depthWrite:!1,side:_t,map:sn(64,256,(R,O,U)=>{let V=R.createLinearGradient(0,0,O,0);for(let[q,ue]of[[0,0],[.5,1],[1,0]])V.addColorStop(q,`rgba(255,255,255,${ue})`);R.fillStyle=V,R.fillRect(0,0,O,U),R.globalCompositeOperation="destination-in";let z=R.createLinearGradient(0,0,0,U);z.addColorStop(0,"rgba(0,0,0,.9)"),z.addColorStop(1,"rgba(0,0,0,0)"),R.fillStyle=z,R.fillRect(0,0,O,U)})});for(let[R,O,U]of[[-.55,-1.9,.5],[.1,-2.2,.34],[.95,-1.7,.6],[-1.5,-1.6,.45]]){let V=new it(new Wt(U,3.2),x);V.position.set(R-.35,1.5,O),V.rotation.z=-.38,i.add(V)}let y=[],I=new ut;for(let R=0;R<2;R++)for(let O=0;O<=26;O++){let U=O/26,V=(U-.5)*s*2,z=-1.75-R*.55,q=2.14+R*.1-Math.sin(U*Math.PI*4+R*1.2)**2*.13;y.push([V,q,z,.12,O%2?"#ffd890":"#fff1c8"]),I.ball(.015,"#fff3d0",[V,q,z],[1,1.3,1],6)}for(let R=0;R<8;R++){let O=(R%2?1:-1)*.62,U=-3.9-(R>>1)*1.7;I.tube(.055,.045,.13,"#ffe2a8",[O,.42,U],[0,0,0],8),y.push([O,.42,U,.75,"#ffb763"],[O,.42,U,.2,"#fff0cc"])}let C=ws(y),L=I.mesh(ss(),{receive:!1});i.add(C,L);let F=rs(16,{area:[3,2.6,2.4],at:[0,1.3,-1.4],size:.032,color:"#ffd7e2",fall:[.05,-.12,.02],sway:.12,map:Jg(),glow:!1,spin:1.3,opacity:.95}),D=rs(26,{area:[3.4,1.8,2.6],at:[0,1.1,-1.5],size:.045,color:"#e9ff9c",strength:1.3,fall:[.02,.015,0],sway:.25});i.add(F,D);let k=[vf("#ffcf5c",[-.5,1.75,-1.35],1),vf("#8fd0ff",[.55,1.5,-1.6],2),vf("#ffffff",[1.2,1.6,-1.2],3)];return i.add(...k),{looks:{dawn:{...Yt.dawn,land:"#ffe3e2",landPower:1.12,glass:.24,beams:.16,beam:"#ffd9c2",lamps:.6,flies:.15,wings:.8,petals:.9,key:"#ffe9dc",keyPower:2.35,soft:"#ffe6ec",softPower:.8,rim:"#ffd6bd",rimPower:1.25,wrap:.6,tone:"#ffeae2",bright:1.16},day:{...Yt.day,land:"#ffffff",landPower:1.28,glass:.2,beams:.2,beam:"#fff6d8",lamps:.3,flies:0,wings:1,petals:.95,key:"#fff8ee",keyPower:2.6,soft:"#eef6ea",softPower:.86,rim:"#fbffe9",rimPower:1.15,wrap:.55,tone:"#fffdf4",bright:1.32},sunset:{...Yt.sunset,land:"#ffbf9e",landPower:1.05,glass:.24,beams:.26,beam:"#ffb56e",lamps:1.1,flies:.4,wings:.5,petals:.9,key:"#ffdec2",keyPower:2.4,soft:"#f7d3d3",softPower:.72,rim:"#ffa06a",rimPower:1.75,wrap:.7,tone:"#ffdcc2",bright:1.08},night:{...Yt.night,mid:"#24357a",low:"#6a5aa6",cloud:"#6f78bd",land:"#5570a0",landPower:1.05,glass:.12,beams:.05,beam:"#a9c0ff",lamps:1.7,flies:1.3,wings:0,petals:.6,key:"#ffeacf",keyPower:2.1,soft:"#c4cdea",softPower:.7,rim:"#ffd18a",rimPower:1.5,wrap:.6,tone:"#c2bfca",bright:.76}},keyAt:[-1.7,3.9,2.5],wind:.3,look(R){t.look(R),In(c.material,R.land,R.landPower),u.opacity=R.glass,In(x,R.beam,R.beams),C.uniforms.strength.value=R.lamps,In(L.material,"#ffffff",.5+R.lamps*.55),D.uniforms.opacity.value=R.flies,F.uniforms.opacity.value=R.petals;for(let{material:O}of k)O.opacity=R.wings},step(R){t.step(R);for(let O of[C,F,D,...k])O.step(R)},dispose:()=>t.dispose()}}function l_({scene:i,renderer:e}){let t=new Ui(e,{cover:.46,scale:1.9,seed:8.4,sun:[.28,.2,-1],soft:.3});i.add(t.mesh);let n=[];for(let p=0;p<74;p++){let v=-15-te(p*3)*40,T=(te(p*7)-.5)*(34-v*1.1);n.push([T,v,2.2+te(p)*2.6,13+te(p*11)*(6-v*.14),te(p*5)*.5,-12])}n.push([-4.6,-19,3.4,18.5,.2,-12],[6.4,-24,3.2,19.5,-.15,-12]);let s=Zg(n);i.add(s);let r=new it(new Bo(4.4,64),new Rt({fog:!1,transparent:!0,map:sn(512,512,(p,v)=>{p.fillStyle="#fff",p.beginPath(),p.arc(v/2,v/2,v/2,0,7),p.fill();for(let T=0;T<34;T++)p.fillStyle=`rgba(140,122,196,${.08+te(T)*.14})`,p.beginPath(),p.arc(v*(.12+te(T*3)*.76),v*(.12+te(T*7)*.76),6+52*te(T*11)**2,0,7),p.fill()})}));r.position.set(9.6,27.5,-118);let o=$g("#cdbcff",27,.55);o.position.copy(r.position).setZ(-119),i.add(r,o);let a=new ut;a.sheet(12,6,"#8c8ab0",[0,0,.6],[-Math.PI/2,0,0]).box(12,.34,.24,"#7a78a2",[0,.17,-2.35]);for(let p=0;p<5;p++)a.box(.012,.002,6,"#66648c",[-3+p*1.5,.002,.6]);i.add(a.mesh(Lt({map:hh(16,[5,3],6)})));let l=new ut,c="#a9a6d6";for(let p=-15;p<=15;p++)l.tube(.013,.013,.82,c,[p*.36,.75,-2.35],[0,0,0],8);l.box(12,.045,.06,c,[0,1.17,-2.35]).box(12,.024,.03,c,[0,.46,-2.35]),l.soft(.9,.72,.6,.05,"#b9b5dc",[-1.75,.36,-1.6],[0,.25,0]).tube(.23,.23,.03,"#7e7aa8",[-1.68,.4,-1.28],[Math.PI/2,0,.25]),l.tube(.62,.62,1.1,"#8f8bbb",[2.55,1.45,-1.95]).add(new Fn(.7,.36,24),"#7672a4",[2.55,2.18,-1.95]);for(let[p,v]of[[2.1,-1.55],[3,-1.55],[2.1,-2.3],[3,-2.3]])l.box(.06,.9,.06,"#6b6796",[p,.45,v]);l.soft(.5,.42,.42,.03,"#d98fb4",[1.35,.21,-1.75],[0,-.35,0]).soft(.42,.34,.38,.03,"#7fc4d6",[1.4,.59,-1.78],[0,.2,0]),Ts(l,-1.1,0,-2,{pot:"#efb0c8",leaf:"#5a9c93",size:2.3,seed:3,leaves:15}),Ts(l,.92,0,-2.05,{pot:"#c8c3f0",leaf:"#6aa58a",size:1.9,seed:12,leaves:14}),i.add(l.mesh(Lt()));for(let p of[-2.2,2.2]){let v=new ut;v.tube(.02,.025,2.7,"#8a86b8",[p,1.35,-2.2]),i.add(v.mesh(Lt()))}let h=[],u=new ut;for(let p=0;p<2;p++)for(let v=0;v<=18;v++){let T=v/18,E=Ot(-2.2,2.2,T),S=2.62-p*.12-Math.sin(T*Math.PI)*(.36+p*.12),M=-2.2+p*.7*Math.sin(T*Math.PI);h.push([E,S,M,.15,p?"#ff9ed8":"#ffd48f"]),u.ball(.022,p?"#ffd0ec":"#fff0c8",[E,S,M],[1,1.25,1],8)}let d=ws(h),f=u.mesh(ss(),{receive:!1});i.add(d,f);let m=new it(new Wt(1.1,.55),new Rt({transparent:!0,blending:si,depthWrite:!1,map:sn(512,256,(p,v,T)=>{p.lineWidth=15,p.lineCap=p.lineJoin="round";let E=()=>{p.beginPath(),p.arc(170,128,78,.7,5.6),p.arc(206,118,60,5.2,1.05,!0),p.closePath();for(let S=0;S<=10;S++)p[S?"lineTo":"moveTo"](345+Math.sin(S*Math.PI/5)*(S%2?26:62),124-Math.cos(S*Math.PI/5)*(S%2?26:62));p.stroke()};p.shadowColor="#ff4fc3",p.shadowBlur=36,p.strokeStyle="#ff5cc9",E(),E(),p.shadowBlur=0,p.strokeStyle="#ffe3f6",p.lineWidth=5,E()})}));m.position.set(-1.72,1.45,-2.1),m.rotation.y=.3,i.add(m);let _=new ut;_.soft(1.3,.75,.08,.03,"#4b4780",[-1.74,1.45,-2.16],[0,.3,0]).box(.05,1.2,.05,"#6b6796",[-1.35,.6,-2.28]).box(.05,1.2,.05,"#6b6796",[-2.1,.6,-2.05]),i.add(_.mesh(Lt()));let g=rs(38,{area:[3.4,2.6,2.4],at:[0,1.5,-.6],size:.026,color:"#c9a2ff",strength:1.1,fall:[.05,.07,0],sway:.18});return i.add(g),{looks:{dawn:{...Yt.dawn,wall:"#8c86b8",far:"#f6c3c4",glass:"#cfd8f5",lit:.4,moon:.25,lamps:.7,key:"#ffe0d2",keyPower:2.17,soft:"#d6c9ee",softPower:.85,rim:"#ffb7a8",rimPower:1.3,wrap:.6,tone:"#f3d9e6",bright:1.23,sparks:.3},day:{...Yt.day,wall:"#a7b6dc",far:"#d5e9f8",glass:"#7fb0e8",lit:0,moon:0,lamps:.3,key:"#fff3e2",keyPower:2.42,soft:"#dde4fb",softPower:.92,rim:"#ffffff",rimPower:1,wrap:.55,tone:"#ffffff",bright:1.39,sparks:.12},sunset:{...Yt.sunset,wall:"#7d5a94",far:"#f7a27e",glass:"#ffb98a",lit:1,moon:.2,lamps:1.2,key:"#ffd3b4",keyPower:2.23,soft:"#d3b0de",softPower:.78,rim:"#ff8a5c",rimPower:1.9,wrap:.7,tone:"#f2b9b0",bright:1.13,sparks:.6},night:{...Yt.night,mid:"#2b1d6a",low:"#a04a9c",cloud:"#7a63c8",shade:"#1a1142",wall:"#1d1a45",far:"#6b3f8e",glass:"#23205a",lit:1.7,moon:1.25,lamps:2,key:"#f0e8ff",keyPower:2.2,soft:"#b9adf7",softPower:.76,rim:"#d07aff",rimPower:2.2,wrap:.75,tone:"#8f7fd8",bright:.86,sparks:1}},keyAt:[-1.7,3.9,2.5],wind:1.25,look(p){t.look(p),s.uniforms.wall.value.set(p.wall),s.uniforms.haze.value.set(p.far),s.uniforms.glass.value.set(p.glass),s.uniforms.lit.value=p.lit,r.material.opacity=p.moon,o.material.opacity=p.moon,d.uniforms.strength.value=p.lamps,In(f.material,"#ffffff",.4+p.lamps*.6),this.neon=.25+p.lit,g.uniforms.opacity.value=p.sparks},step(p){t.step(p),d.step(p),g.step(p);let v=at(p*9)>.86?.55:1;m.material.opacity=Math.min(1,this.neon*v)},dispose:()=>t.dispose()}}function c_({scene:i,renderer:e}){let t=new Ui(e,{cover:.52,scale:2.1,seed:3.2,sun:[-.35,.22,-1]});i.add(t.mesh);let n=-1.75,s=-.52,r=.6,o=.84,a=2.44,l=new ut,c=new ut;e_(l,c,{y:.42,near:-8.5,seed:4});let h=c.mesh(ss(),{receive:!1});i.add(h);let u=l.mesh(Lt({userData:{own:!0}}),{receive:!1});i.add(u);let d=new ut,f="#efe3dd",m="#fff8f0",_=(R,O,U,V)=>d.sheet(R,O,f,[U,V,n]);_(s+2.4,2.9,(s-2.4)/2,1.45),_(2.4-r,2.9,(2.4+r)/2,1.45),_(r-s,o,(s+r)/2,o/2),_(r-s,2.9-a,(s+r)/2,(2.9+a)/2),d.sheet(10,2.9,f,[-2.4,1.45,3.2],[0,Math.PI/2,0]).sheet(10,2.9,f,[2.4,1.45,3.2],[0,-Math.PI/2,0]).sheet(4.8,10,"#fff6ee",[0,2.9,3.2],[Math.PI/2,0,0]),i.add(d.mesh(Lt({map:hh(9,[2,2],3)})));let g=new ut;g.sheet(4.8,10,"#d9a577",[0,0,3.2],[-Math.PI/2,0,0]),i.add(g.mesh(Lt({map:sn(512,512,(R,O,U)=>{for(let V=0;V<8;V++)for(let z=-1;z<3;z++)R.fillStyle=`hsl(28,${24+te(z*3+V)*14}%,${82+te(z+V*7)*14}%)`,R.fillRect(z*256+V%2*128,V*64,254,62)},{repeat:[2.5,6]})})));let p=new ut;for(let[R,O,U,V]of[[r-s+.12,.07,(s+r)/2,o],[r-s+.12,.07,(s+r)/2,a],[.07,a-o,s,(o+a)/2],[.07,a-o,r,(o+a)/2],[.034,a-o,Ot(s,r,1/3),(o+a)/2],[.034,a-o,Ot(s,r,2/3),(o+a)/2],[r-s,.034,(s+r)/2,2.02]])p.box(R,O,.09,m,[U,V,n+.02]);p.box(r-s+.3,.035,.24,m,[(s+r)/2,o+.02,n+.12]).box(4.8,.12,.03,m,[0,.06,n+.015]),Ts(p,s+.16,o+.035,n+.14,{pot:"#f7b7bd",leaf:"#6fb07a",size:1.15,seed:2}),Ts(p,r-.1,o+.035,n+.13,{pot:"#fff3df",leaf:"#84b96c",size:.95,seed:8});let v="#c98f63",T="#8f5f42",E=["#f28fa6","#8fcdbd","#ffd084","#a99bf0","#ee8376","#7fabe3","#fff0da","#5f86b8"];p.box(2.36,.74,.02,T,[.04,.41,n+.03]).box(2.4,.04,.36,v,[.04,.8,n+.18]).box(2.4,.06,.34,v,[.04,.05,n+.17]);for(let R=0;R<=4;R++)p.box(.035,.74,.33,v,[-1.14+R*.59,.42,n+.17]);p.box(2.36,.03,.32,v,[.04,.43,n+.17]),ci(p,-1.1,.445,n+.2,12,E,3),ci(p,-.51,.445,n+.2,8,E,21),Ts(p,-.1,.445,n+.2,{pot:"#fff3df",leaf:"#7cb58a",size:.8,seed:6}),ci(p,.09,.445,n+.2,11,E,34),ci(p,.78,.445,n+.2,6,E,41),ci(p,-1.1,.08,n+.2,7,E,52),p.soft(.5,.26,.28,.05,"#e8c79c",[-.25,.22,n+.19]).soft(.5,.26,.28,.05,"#f3b7b9",[.92,.22,n+.19]),ci(p,.09,.08,n+.2,12,E,63),p.box(.95,2.05,.03,T,[1.82,1.025,n+.02]);for(let R of[1.34,2.3])p.box(.04,2.05,.3,v,[R,1.025,n+.15]);for(let R=0;R<6;R++)p.box(.95,.035,.3,v,[1.82,.04+R*.4,n+.15]);ci(p,1.38,1.66,n+.15,9,E,1),ci(p,1.4,1.26,n+.15,14,E,5),ci(p,1.7,.86,n+.15,12,E,9),ci(p,1.38,.46,n+.15,11,E,14),Ts(p,2.12,1.66,n+.15,{pot:"#ffffff",size:1,seed:5}),p.ball(.075,"#c98f62",[1.47,.94,n+.17]).ball(.062,"#c98f62",[1.47,1.06,n+.18]).ball(.024,"#c98f62",[1.425,1.115,n+.18]).ball(.024,"#c98f62",[1.515,1.115,n+.18]).ball(.026,"#f5dcc0",[1.47,1.045,n+.235]).ball(.008,"#3a2a22",[1.47,1.055,n+.26]),p.soft(1.35,.3,2,.09,"#fff4ee",[-1.85,.42,-.6]).box(1.3,.26,1.95,"#e9c09a",[-1.85,.15,-.6]).soft(1.38,.13,1.35,.06,"#f7bfca",[-1.84,.56,-.2]).soft(.6,.18,.38,.085,"#ffffff",[-1.7,.63,-1.32],[-.35,0,0]).soft(.36,.14,.34,.065,"#ffd792",[-1.45,.7,-1.12],[-.7,.2,0]),p.tube(1.05,1.05,.016,"#fbe4dd",[0,.008,.05],[0,0,0],48).tube(.86,.86,.02,"#f7c4cb",[0,.01,.05],[0,0,0],48).tube(.8,.8,.024,"#fff1ea",[0,.012,.05],[0,0,0],48);for(let[R,O,U,V,z]of[[-1.02,1.72,.3,.38,"#bfe0ea"],[-1.42,1.86,.24,.24,"#ffd9a8"],[-1.4,1.52,.22,.28,"#e6c7f2"]])p.box(U+.05,V+.05,.022,m,[R,O,n+.012]).box(U,V,.026,z,[R,O,n+.013]).ball(U*.26,"#fff6ea",[R-U*.12,O-V*.08,n+.026],[1,1,.08]);let S="#f3e3d3",M=new ut;M.ball(.1,S,[0,.062,0],[1.35,.72,.85]).ball(.055,S,[-.115,.07,.035],[1,.9,.95]).add(new Fn(.02,.036,8),"#e2b9a6",[-.14,.125,.03],[0,0,.25]).add(new Fn(.02,.036,8),"#e2b9a6",[-.095,.127,.03],[0,0,-.2]).add(new ks(.075,.017,8,20,2.6),"#e2b9a6",[.07,.02,.05],[Math.PI/2,0,-.9]);let x=M.mesh(Lt());x.position.set(r-.36,o+.036,n+.14),i.add(x),i.add(p.mesh(Lt(),{cast:!1}));let y=[mf(.46,1.78,"#ffe3df",{folds:5}),mf(.46,1.78,"#ffe3df",{folds:5})];y[0].position.set(s-.14,1.65,n+.4),y[1].position.set(r+.14,1.65,n+.4),i.add(...y);let I=new ut;I.tube(.012,.012,1.9,"#d9b48c",[.04,2.545,n+.4],[0,0,Math.PI/2]).ball(.026,"#d9b48c",[-.92,2.545,n+.4]).ball(.026,"#d9b48c",[1,2.545,n+.4]),i.add(I.mesh(Lt()));let C=[],L=new ut;for(let R=0;R<=26;R++){let O=-1.3+R*.1,U=2.17-Math.abs(Math.sin(R/26*Math.PI*3))*.13;C.push([O,U,n+.2,.085,["#ffd48a","#ffb7a8","#fff0c2"][R%3]]),L.ball(.011,"#fff3d0",[O,U,n+.19],[1,1.3,1],6)}let F=ws(C),D=L.mesh(ss(),{receive:!1});i.add(F,D);let k=rs(26,{area:[2,1.9,1.6],at:[0,1.3,-.5],size:.016,color:"#fff1cf",strength:.55,fall:[.012,-.012,0],sway:.08});return i.add(k),{looks:{dawn:{...Yt.dawn,land:"#ffdfe6",landPower:1.2,homes:"#ffd9a0",homesPower:1.1,key:"#ffe6da",keyPower:2.36,soft:"#ffe3ea",softPower:.78,rim:"#ffd0b4",rimPower:1.2,wrap:.6,lamps:.9,tone:"#ffeae6",bright:1.18,dust:.6},day:{...Yt.day,land:"#ffffff",landPower:1.3,homes:"#8fb3cf",homesPower:.9,key:"#fff5ee",keyPower:2.6,soft:"#fdeaf0",softPower:.82,rim:"#fffaf0",rimPower:1.1,wrap:.55,lamps:.6,tone:"#fffaf6",bright:1.34,dust:.5},sunset:{...Yt.sunset,land:"#ffb7a6",landPower:1.05,homes:"#ffc56e",homesPower:1.7,key:"#ffdcc2",keyPower:2.42,soft:"#f8d0d8",softPower:.71,rim:"#ff9d6b",rimPower:1.7,wrap:.7,lamps:1.3,tone:"#ffdccb",bright:1.08,dust:.8},night:{...Yt.night,land:"#3a4378",landPower:1,homes:"#ffb95e",homesPower:2.4,key:"#ffe6cf",keyPower:2.11,soft:"#cdbde6",softPower:.68,rim:"#ffb98a",rimPower:1.6,wrap:.6,lamps:2,tone:"#cfb0c4",bright:.77,dust:.35}},keyAt:[1.7,3.9,2.5],wind:.45,look(R){t.look(R),In(u.material,R.land,R.landPower),In(h.material,R.homes,R.homesPower),F.uniforms.strength.value=R.lamps,In(D.material,"#ffffff",.45+R.lamps*.6),k.uniforms.opacity.value=R.dust},step(R){t.step(R);for(let O of[...y,F,k])O.step(R);x.scale.set(1,1+Math.sin(R*1.5)*.025,1)},dispose:()=>t.dispose()}}var yf={room:c_,rooftop:l_,greenhouse:a_,deck:r_};var h_=28,As={place:1,people:2},Di={yaw:.85,up:.42,down:-.1,near:3,far:.47},fh=class{constructor(e,{calm:t=!1}={}){this.canvas=e,this.calm=t,this.renderer=new Tc({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ws,this.renderer.shadowMap.autoUpdate=!1,this.scene=new Xi,this.backdrop=new Qc(this.renderer),this.backdrop.picture.mesh.layers.set(As.people),this.scene.add(this.backdrop.picture.mesh),this.camera=new $t(h_,1,.05,220),this.clock=0,this.auto={zoom:new nr(1,{stiffness:5,damping:1}),until:0},this.user={yaw:0,up:0,zoom:1,yawSpeed:0},this.shown={yaw:0,up:0,zoom:1},this.quality={ratio:Math.min(2,window.devicePixelRatio||1),frames:0,time:0,settled:!1},this.size(),new ResizeObserver(()=>{this.stale=!0}).observe(e),this.listen()}frame(e){this.actor=e,this.crown=e.crown,this.tall=1.1*e.rest.leftEye.y/1.4127,e.light.backdrop.value=this.backdrop.colors,this.size()}size(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;!e||!t||(this.renderer.setPixelRatio(this.quality.ratio),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.backdrop.size(e/t),this.actor?.light.screen.value.copy(this.renderer.getDrawingBufferSize(new ve)))}zoom(e,t=3){this.auto.zoom.target=this.calm?1:e,this.auto.until=this.clock+t}step(e){this.clock+=e;let{auto:t,user:n,shown:s,camera:r,clock:o}=this;o>t.until&&(t.zoom.target=1),t.zoom.step(e),this.touching||(n.yaw=st(n.yaw+n.yawSpeed*e,-Di.yaw,Di.yaw),n.yawSpeed=an(n.yawSpeed,0,4,e));for(let _ of["yaw","up","zoom"])s[_]=an(s[_],n[_],12,e);let a=this.calm?0:1,l=s.yaw+a*(Math.sin(o*.19)*.05+at(o*.11)*.03),c=s.up+a*(Math.sin(o*.13+1)*.012+.005),h=s.zoom*Ot(1,t.zoom.value,Xe(2.2,1.2,s.zoom))*(1+a*at(o*.09+7)*.015),u=this.tall/h,d=u/2/Math.tan(Ce.degToRad(h_/2)),f=this.crown+u*.16-u/2,m=this.target??=Ze();m.set(a*at(o*.17+3)*.012,f+a*at(o*.23+9)*.006,0),r.position.set(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)).multiplyScalar(d).add(m),r.position.y=Math.max(.12,r.position.y),r.lookAt(m),this.backdrop.blur=st(1.75+Math.log2(h)*1.3,.5,3)}render(e){let{renderer:t,scene:n,camera:s,backdrop:r}=this;(this.adapt(e)||this.stale)&&this.size(),this.stale=!1,s.layers.set(As.place),r.draw(n,s),s.layers.set(As.people),t.shadowMap.needsUpdate=!0,t.render(n,s)}async prepare(e){let{renderer:t,scene:n,camera:s,backdrop:r}=this;s.layers.set(As.place);let o=r.compile(e,s,n);s.layers.set(As.people);for(let a of[this.actor.root,r.picture.mesh])o.push(t.compileAsync(a,s,n));await Promise.all(o)}adapt(e){let{quality:t}=this;if(t.settled||e>.2||(t.frames+=1,t.time+=e,t.frames<90))return!1;let n=t.frames/t.time;return Object.assign(t,{frames:0,time:0}),t.before&&n<t.before*1.12?(t.ratio=t.was,t.settled=!0,!0):n>50||t.ratio<=1?(t.settled=t.checks>4,t.checks=(t.checks??0)+1,t.before=0,!1):(Object.assign(t,{before:n,was:t.ratio,ratio:Math.max(1,t.ratio*.8)}),!0)}dispose(){this.backdrop.dispose(),this.renderer.dispose()}listen(){let e=new Map,{canvas:t,user:n}=this,s=null,r=0,o={time:0},a=()=>{let[c,h]=[...e.values()];return Math.hypot(c.x-h.x,c.y-h.y)};t.addEventListener("pointerdown",c=>{e.set(c.pointerId,{x:c.clientX,y:c.clientY}),t.setPointerCapture?.(c.pointerId),this.touching=!0,n.yawSpeed=0,s=e.size===1?{x:c.clientX,y:c.clientY,time:c.timeStamp,moved:!1}:null,e.size===2&&(r=a())}),t.addEventListener("pointermove",c=>{let h=e.get(c.pointerId);if(!h)return;let u=c.clientX-h.x,d=c.clientY-h.y,f=t.clientWidth||1;if(Object.assign(h,{x:c.clientX,y:c.clientY}),e.size===1){if(s&&Math.hypot(c.clientX-s.x,c.clientY-s.y)>10&&(s.moved=!0),!s?.moved)return;n.yaw=st(n.yaw-u/f*2.4,-Di.yaw,Di.yaw),n.up=st(n.up+d/f*.9,Di.down,Di.up),n.yawSpeed=Ot(n.yawSpeed,-u/f*2.4*60,.3)}else if(e.size===2){let m=a();r&&(n.zoom=st(n.zoom*m/r,Di.far,Di.near)),r=m}});let l=c=>{if(e.delete(c.pointerId)){if(this.touching=e.size>0,r=0,c.type==="pointerup"&&s&&!s.moved&&c.timeStamp-s.time<350){let h=c.timeStamp-o.time<320&&Math.hypot(c.clientX-o.x,c.clientY-o.y)<40;o={time:h?0:c.timeStamp,x:c.clientX,y:c.clientY},h?Object.assign(n,{yaw:0,up:0,zoom:1,yawSpeed:0}):this.tap(c.clientX,c.clientY)}s=null}};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),t.addEventListener("wheel",c=>{c.preventDefault(),n.zoom=st(n.zoom*Math.exp(-c.deltaY*.002),Di.far,Di.near)},{passive:!1})}tap(e,t){let n=this.partAt(e,t);n&&this.onTap?.(n)}partAt(e,t){if(!this.actor)return null;let n=this.canvas.getBoundingClientRect(),{at:s}=this.actor.rig,r=this.actor.fit.scale,o=new Yo;o.setFromCamera(new ve((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.camera);let a=(u,d)=>o.ray.distanceToPoint(u)<d*r,l=s.head.clone().add(Ze(0,.085*r,.02*r));if(a(l,.135))return o.ray.closestPointToPoint(l,Ze()).y>l.y+.03*r?"head":"face";if(a(s.leftHand,.085)||a(s.rightHand,.085))return"hand";let{hips:c}=s,h=s.upperChest??s.chest??s.spine;for(let u=0;u<=6;u++)if(a(c.clone().lerp(h,u/6),.17))return"body";return a(s.leftLowerLeg,.2)||a(s.rightLowerLeg,.2)?"body":null}};var ph=class i{static async create(e,{who:t,model:n,idle:s,place:r,calm:o=!1,hour:a,now:l}){let c=new fh(e,{calm:o}),h=Hg(t),u=new i(c,h,{calm:o,hour:a,now:l});return u.goTo(yf[r]?r:h.place),u.meet(await th.load(n,s)),await c.prepare(u.ground),u}constructor(e,t,{calm:n,hour:s,now:r=()=>performance.now()/1e3}){Object.assign(this,{stage:e,manner:t,calm:n,hour:s,now:r,clock:0});let{scene:o}=e;this.key=new Gs("#fff",1.4),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),Object.assign(this.key.shadow,{bias:-8e-4,normalBias:.012,radius:2.2,intensity:1}),Object.assign(this.key.shadow.camera,{left:-1,right:1,top:1,bottom:-1,near:.5,far:9}),this.soft=new Wo("#fff",1);for(let a of[this.key,this.soft])a.layers.enableAll();o.add(this.key,this.key.target,this.soft)}goTo(e){let{scene:t,renderer:n}=this.stage;this.place&&(this.place.dispose?.(),t.remove(this.ground),this.ground.traverse(s=>{s.geometry?.dispose();for(let r of[].concat(s.material??[]))r.map?.dispose(),r.dispose()})),this.ground=new ot,t.add(this.ground),this.place=yf[e]({scene:this.ground,renderer:n}),this.ground.traverse(s=>{s.layers.mask===1&&s.layers.set(As.place)}),this.solid=[],this.ground.traverse(({material:s})=>{s?.isMeshLambertMaterial&&!s.userData.own&&this.solid.push([s,s.color.clone()])}),this.back=Ze(...this.place.rimFrom??[-.75,.5,-.45]).normalize(),this.placeName=e,this.key.position.set(...this.place.keyAt),this.key.target.position.set(0,.9,0),this.light()}light(){let e=new Date,t=this.hour??e.getHours()+e.getMinutes()/60,n=jg(this.place.looks,Yg(t));this.place.look(n);for(let[s,r]of this.solid)s.color.set(n.tone).multiply(r).multiplyScalar(n.bright);this.key.color.set(n.key),this.key.intensity=n.keyPower,this.soft.color.set(n.soft),this.soft.intensity=n.softPower,this.rim=n,this.actor?.rim(n.rim,n.rimPower,n.wrap),this.lit=this.clock}meet(e){let{stage:t,manner:n}=this;this.actor=e,e.root.traverse(s=>{s.layers.set(As.people),s.isMesh&&(s.castShadow=!0,s.receiveShadow=[].concat(s.material).some(({name:r})=>/CLOTH|Body/i.test(r))&&![].concat(s.material).some(({name:r})=>/Face|Hair/i.test(r)))}),t.scene.add(e.root),t.frame(e),this.voice=new lh(this.now),this.body=new ih(e,n),this.face=new ah(e,n),this.director=new oh({body:this.body,face:this.face,voice:this.voice,manner:n,stage:t}),t.onTap=s=>this.director.touched(s),e.rim(this.rim.rim,this.rim.rimPower,this.rim.wrap),this.body.step(1/60,{time:0}),e.settle()}tell({phase:e,speaking:t,says:n,hears:s,lips:r,delay:o=0,step:a=.02,interrupted:l}){let{director:c,voice:h}=this;e&&c.setPhase(e),t!==void 0&&c.setSpeaking(t),s&&c.hear(s),n&&c.say(n),r&&h.enqueue(o,a,r),l&&c.interrupted()}step(e){this.clock+=e;let{stage:t,place:n,body:s,face:r,voice:o,director:a,actor:l,clock:c}=this;c-this.lit>60&&this.light(),n.step(c),t.step(e),l.aimRim(this.back,t.camera);let h=o.step(e),u=t.camera.position;a.step(e);let[d,f]=s.towards(u);s.step(e,{time:c*(.85+.15*this.manner.pace),talk:o,look:[d+r.look.x*.35,f-r.look.y*.3],calm:this.calm?.4:1});let{gesture:m,stance:_}=s.now;r.step(e,{vowels:h,aside:m?.glance??_.glance,viewer:u}),this.calm||this.blow(n.wind??.5)}relax(e){this.calm=this.stage.calm=e,e&&this.actor.wind(0,0,0)}blow(e){let t=this.clock,n=Xe(.25,.9,at(t*.16+40))*2.4+1,s=1+at(t*2.1)*.45,r=e*n*s*.022;this.actor.wind(r*(.8+at(t*.21)*.6),r*.15,r*(at(t*.33+9)*.6-.35))}render(e){this.stage.render(e)}dispose(){this.place.dispose?.(),this.actor.dispose(),this.stage.dispose()}};var Ea={character:"bella",name:"Bella",...window.scowldConfig},Sa=document.querySelector("canvas");Sa.setAttribute("aria-label",Ea.name);var Sf=i=>window.webkit?.messageHandlers?.companion?.postMessage(i);window.addEventListener("error",({message:i,filename:e,lineno:t})=>Sf({problem:`${i} (${e}:${t})`}));window.addEventListener("unhandledrejection",({reason:i})=>Sf({problem:String(i?.stack??i)}));var os,d_=[];window.scowld={tell:i=>{os?os.tell(i):d_.push(i)}};var Ef=matchMedia("(prefers-reduced-motion: reduce)");os=await ph.create(Sa,{who:Ea.character,model:`vrm/${Ea.character}.vrm`,idle:"idle.vrma",place:Ea.place,hour:Ea.hour,calm:Ef.matches});Ef.addEventListener("change",()=>os.relax(Ef.matches));for(let{lips:i,...e}of d_.splice(0))os.tell(e);var u_=performance.now(),Mf=0,f_=i=>{let e=(i-u_)/1e3;u_=i,e>0&&(os.step(Math.min(e,.1)),os.render(e),Mf+=1,Mf===2&&(Sa.classList.add("ready"),Sf({ready:!0,after:Math.round(performance.now())})),Mf===24&&os.director.phase==="idle"&&os.director.greet()),requestAnimationFrame(f_)};requestAnimationFrame(f_);Sa.addEventListener("webglcontextlost",i=>i.preventDefault());Sa.addEventListener("webglcontextrestored",()=>location.reload());
