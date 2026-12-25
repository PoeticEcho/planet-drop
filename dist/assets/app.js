(()=>{var zf=Object.defineProperty;var Of=(s,t)=>{for(var e in t)zf(s,e,{get:t[e],enumerable:!0})};var Al="170";var kf=0,Ph=1,Vf=2;var Ou=1,Hf=2,kn=3,xi=0,Xe=1,Ee=2,pi=0,ys=1,He=2,Lh=3,Nh=4,Gf=5,Ni=100,Wf=101,qf=102,Xf=103,Yf=104,$f=200,Zf=201,jf=202,Jf=203,lc=204,hc=205,Kf=206,Qf=207,tp=208,ep=209,np=210,ip=211,sp=212,rp=213,op=214,uc=0,dc=1,fc=2,ws=3,pc=4,mc=5,gc=6,xc=7,ku=0,ap=1,cp=2,mi=0,lp=1,hp=2,up=3,pr=4,dp=5,fp=6,pp=7;var Vu=300,Ss=301,Es=302,vc=303,yc=304,Zo=306,wn=1e3,Gn=1001,_c=1002,rn=1003,mp=1004;var kr=1005;var Mn=1006,Ia=1007;var Fi=1008;var Yn=1009,Hu=1010,Gu=1011,cr=1012,Cl=1013,Bi=1014,Wn=1015,mr=1016,Rl=1017,Il=1018,Ts=1020,Wu=35902,qu=1021,Xu=1022,dn=1023,Yu=1024,$u=1025,_s=1026,As=1027,Zu=1028,Pl=1029,ju=1030,Ll=1031;var Nl=1033,yo=33776,_o=33777,bo=33778,Mo=33779,bc=35840,Mc=35841,wc=35842,Sc=35843,Ec=36196,Tc=37492,Ac=37496,Cc=37808,Rc=37809,Ic=37810,Pc=37811,Lc=37812,Nc=37813,Dc=37814,Fc=37815,Bc=37816,Uc=37817,zc=37818,Oc=37819,kc=37820,Vc=37821,wo=36492,Hc=36494,Gc=36495,Ju=36283,Wc=36284,qc=36285,Xc=36286;var Eo=2300,Yc=2301,Pa=2302,Dh=2400,Fh=2401,Bh=2402;var gp=3200,xp=3201;var Ku=0,vp=1,fi="",ce="srgb",Fs="srgb-linear",jo="linear",oe="srgb";var ts=7680;var Uh=519,yp=512,_p=513,bp=514,Qu=515,Mp=516,wp=517,Sp=518,Ep=519,$c=35044;var zh="300 es",qn=2e3,To=2001,vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var So=Math.PI/180,Zc=180/Math.PI;function gi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ve(s,t,e){return Math.max(t,Math.min(e,s))}function Tp(s,t){return(s%t+t)%t}function La(s,t,e){return(1-e)*s+e*t}function bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ae(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ft=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],v=i[1],w=i[4],_=i[7],A=i[2],M=i[5],C=i[8];return r[0]=o*x+a*v+c*A,r[3]=o*g+a*w+c*M,r[6]=o*p+a*_+c*C,r[1]=l*x+h*v+u*A,r[4]=l*g+h*w+u*M,r[7]=l*p+h*_+u*C,r[2]=d*x+f*v+m*A,r[5]=d*g+f*w+m*M,r[8]=d*p+f*_+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Na.makeScale(t,e)),this}rotate(t){return this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Na=new Gt;function td(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ao(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ap(){let s=Ao("canvas");return s.style.display="block",s}var Oh={};function rr(s){s in Oh||(Oh[s]=!0,console.warn(s))}function Cp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Rp(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ip(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?jo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var kh=[.64,.33,.3,.6,.15,.06],Vh=[.2126,.7152,.0722],Hh=[.3127,.329],Gh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Fs]:{primaries:kh,whitePoint:Hh,transfer:jo,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:Vh,workingColorSpaceConfig:{unpackColorSpace:ce},outputColorSpaceConfig:{drawingBufferColorSpace:ce}},[ce]:{primaries:kh,whitePoint:Hh,transfer:oe,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:Vh,outputColorSpaceConfig:{drawingBufferColorSpace:ce}}});var es,jc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=Ao("canvas")),es.width=t.width,es.height=t.height;let n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pp=0,Co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Da(i[o].image)):r.push(Da(i[o]))}else r=Da(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Da(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lp=0,Qe=class s extends vi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Gn,i=Gn,r=Mn,o=Fi,a=dn,c=Yn,l=s.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=gi(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Vu;Qe.DEFAULT_ANISOTROPY=1;var be=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,_=(f+1)/2,A=(p+1)/2,M=(h+d)/4,C=(u+x)/4,N=(m+g)/4;return w>_&&w>A?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=M/n,r=C/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=N/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=C/r,i=N/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Jc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ro=class extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends Qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,v=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let A=Math.sqrt(w),M=Math.atan2(A,p*v);g=Math.sin(g*M)/A,a=Math.sin(a*M)/A}let _=a*v;if(c=c*g+d*_,l=l*g+f*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fa=new O,qh=new Sn,Ui=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),Hr.subVectors(this.max,Js),ns.subVectors(t.a,Js),is.subVectors(t.b,Js),ss.subVectors(t.c,Js),ai.subVectors(is,ns),ci.subVectors(ss,is),Ti.subVectors(ns,ss);let e=[0,-ai.z,ai.y,0,-ci.z,ci.y,0,-Ti.z,Ti.y,ai.z,0,-ai.x,ci.z,0,-ci.x,Ti.z,0,-Ti.x,-ai.y,ai.x,0,-ci.y,ci.x,0,-Ti.y,Ti.x,0];return!Ba(e,ns,is,ss,Hr)||(e=[1,0,0,0,1,0,0,0,1],!Ba(e,ns,is,ss,Hr))?!1:(Gr.crossVectors(ai,ci),e=[Gr.x,Gr.y,Gr.z],Ba(e,ns,is,ss,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fn=[new O,new O,new O,new O,new O,new O,new O,new O],ln=new O,Vr=new Ui,ns=new O,is=new O,ss=new O,ai=new O,ci=new O,Ti=new O,Js=new O,Hr=new O,Gr=new O,Ai=new O;function Ba(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ai.fromArray(s,r);let a=i.x*Math.abs(Ai.x)+i.y*Math.abs(Ai.y)+i.z*Math.abs(Ai.z),c=t.dot(Ai),l=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Np=new Ui,Ks=new O,Ua=new O,zi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(Ua)),this.expandByPoint(Ks.copy(t.center).sub(Ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new O,za=new O,Wr=new O,li=new O,Oa=new O,qr=new O,ka=new O,lr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){za.copy(t).add(e).multiplyScalar(.5),Wr.copy(e).sub(t).normalize(),li.copy(this.origin).sub(za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wr),a=li.dot(this.direction),c=-li.dot(Wr),l=li.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(za).addScaledVector(Wr,d),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,r){Oa.subVectors(e,t),qr.subVectors(n,t),ka.crossVectors(Oa,qr);let o=this.direction.dot(ka),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,t);let c=a*this.direction.dot(qr.crossVectors(li,qr));if(c<0)return null;let l=a*this.direction.dot(Oa.cross(li));if(l<0||c+l>o)return null;let h=-a*li.dot(ka);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,g)}set(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dp,t,Fp)}lookAt(t,e,n){let i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),hi.crossVectors(n,Je),hi.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),hi.crossVectors(n,Je)),hi.normalize(),Xr.crossVectors(Je,hi),i[0]=hi.x,i[4]=Xr.x,i[8]=Je.x,i[1]=hi.y,i[5]=Xr.y,i[9]=Je.y,i[2]=hi.z,i[6]=Xr.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],w=n[7],_=n[11],A=n[15],M=i[0],C=i[4],N=i[8],S=i[12],y=i[1],I=i[5],L=i[9],T=i[13],P=i[2],B=i[6],F=i[10],X=i[14],U=i[3],Y=i[7],tt=i[11],st=i[15];return r[0]=o*M+a*y+c*P+l*U,r[4]=o*C+a*I+c*B+l*Y,r[8]=o*N+a*L+c*F+l*tt,r[12]=o*S+a*T+c*X+l*st,r[1]=h*M+u*y+d*P+f*U,r[5]=h*C+u*I+d*B+f*Y,r[9]=h*N+u*L+d*F+f*tt,r[13]=h*S+u*T+d*X+f*st,r[2]=m*M+x*y+g*P+p*U,r[6]=m*C+x*I+g*B+p*Y,r[10]=m*N+x*L+g*F+p*tt,r[14]=m*S+x*T+g*X+p*st,r[3]=v*M+w*y+_*P+A*U,r[7]=v*C+w*I+_*B+A*Y,r[11]=v*N+w*L+_*F+A*tt,r[15]=v*S+w*T+_*X+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,w=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,_=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,A=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,M=e*v+n*w+i*_+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return t[0]=v*C,t[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*p-n*d*p)*C,t[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*C,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*C,t[4]=w*C,t[5]=(h*g*r-m*d*r+m*i*f-e*g*f-h*i*p+e*d*p)*C,t[6]=(m*c*r-o*g*r-m*i*l+e*g*l+o*i*p-e*c*p)*C,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*f+e*c*f)*C,t[8]=_*C,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*C,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*C,t[12]=A*C,t[13]=(h*x*i-m*u*i+m*n*d-e*x*d-h*n*g+e*u*g)*C,t[14]=(m*a*i-o*x*i-m*n*c+e*x*c+o*n*g-e*a*g)*C,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,v=c*l,w=c*h,_=c*u,A=n.x,M=n.y,C=n.z;return i[0]=(1-(x+p))*A,i[1]=(f+_)*A,i[2]=(m-w)*A,i[3]=0,i[4]=(f-_)*M,i[5]=(1-(d+p))*M,i[6]=(g+v)*M,i[7]=0,i[8]=(m+w)*C,i[9]=(g-v)*C,i[10]=(1-(d+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=rs.set(i[0],i[1],i[2]).length(),o=rs.set(i[4],i[5],i[6]).length(),a=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],hn.copy(this);let l=1/r,h=1/o,u=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=qn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,m;if(a===qn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===To)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=qn){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*l,f=(n+i)*h,m,x;if(a===qn)m=(o+r)*u,x=-2*u;else if(a===To)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new O,hn=new xe,Dp=new O(0,0,0),Fp=new O(1,1,1),hi=new O,Xr=new O,Je=new O,Xh=new xe,Yh=new Sn,on=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bp=0,$h=new O,os=new Sn,Un=new xe,Yr=new O,Qs=new O,Up=new O,zp=new Sn,Zh=new O(1,0,0),jh=new O(0,1,0),Jh=new O(0,0,1),Kh={type:"added"},Op={type:"removed"},as={type:"childadded",child:null},Va={type:"childremoved",child:null},Pe=class s extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new on,n=new Sn,i=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new Gt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(jh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(jh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Qs,Yr,this.up):Un.lookAt(Yr,Qs,this.up),this.quaternion.setFromRotationMatrix(Un),i&&(Un.extractRotation(i.matrixWorld),os.setFromRotationMatrix(Un),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Op),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Pe.DEFAULT_UP=new O(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new O,zn=new O,Ha=new O,On=new O,cs=new O,ls=new O,Qh=new O,Ga=new O,Wa=new O,qa=new O,Xa=new be,Ya=new be,$a=new be,Hn=class s{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){un.subVectors(i,e),zn.subVectors(n,e),Ha.subVectors(t,e);let o=un.dot(un),a=un.dot(zn),c=un.dot(Ha),l=zn.dot(zn),h=zn.dot(Ha),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(o,On.y),c.addScaledVector(a,On.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Xa.setScalar(0),Ya.setScalar(0),$a.setScalar(0),Xa.fromBufferAttribute(t,e),Ya.fromBufferAttribute(t,n),$a.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(Ya,r.y),o.addScaledVector($a,r.z),o}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),zn.subVectors(t,e),un.cross(zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),un.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;cs.subVectors(i,n),ls.subVectors(r,n),Ga.subVectors(t,n);let c=cs.dot(Ga),l=ls.dot(Ga);if(c<=0&&l<=0)return e.copy(n);Wa.subVectors(t,i);let h=cs.dot(Wa),u=ls.dot(Wa);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(cs,o);qa.subVectors(t,r);let f=cs.dot(qa),m=ls.dot(qa);if(m>=0&&f<=m)return e.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(ls,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Qh.subVectors(r,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(Qh,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(cs,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},$r={h:0,s:0,l:0};function Za(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=Tp(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Za(o,r,t+1/3),this.g=Za(o,r,t),this.b=Za(o,r,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ce){let n=ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ce){return Jt.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Ve(Ue.r*255,0,255))*65536+Math.round(Ve(Ue.g*255,0,255))*256+Math.round(Ve(Ue.b*255,0,255))}getHexString(t=ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Ue.copy(this),e);let n=Ue.r,i=Ue.g,r=Ue.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=ce){Jt.fromWorkingColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,i=Ue.b;return t!==ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL($r);let n=La(ui.h,$r.h,e),i=La(ui.s,$r.s,e),r=La(ui.l,$r.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new Dt;Dt.NAMES=ed;var kp=0,En=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=gi(),this.name="",this.blending=ys,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=hc,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lc&&(n.blendSrc=this.blendSrc),this.blendDst!==hc&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ge=class extends En{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new O,Zr=new Ft,Te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$c&&(t.usage=this.usage),t}};var Po=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lo=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vp=0,sn=new xe,ja=new Pe,hs=new O,Ke=new Ui,tr=new Ui,Ie=new O,Me=class s extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?Lo:Po)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(Ke.min,tr.min),Ke.expandByPoint(Ie),Ie.addVectors(Ke.max,tr.max),Ke.expandByPoint(Ie)):(Ke.expandByPoint(tr.min),Ke.expandByPoint(tr.max))}Ke.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ie.fromBufferAttribute(a,l),c&&(hs.fromBufferAttribute(t,l),Ie.add(hs)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new O,c[N]=new O;let l=new O,h=new O,u=new O,d=new Ft,f=new Ft,m=new Ft,x=new O,g=new O;function p(N,S,y){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),a[N].add(x),a[S].add(x),a[y].add(x),c[N].add(g),c[S].add(g),c[y].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let N=0,S=v.length;N<S;++N){let y=v[N],I=y.start,L=y.count;for(let T=I,P=I+L;T<P;T+=3)p(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let w=new O,_=new O,A=new O,M=new O;function C(N){A.fromBufferAttribute(i,N),M.copy(A);let S=a[N];w.copy(S),w.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(M,S);let I=_.dot(c[N])<0?-1:1;o.setXYZW(N,w.x,w.y,w.z,I)}for(let N=0,S=v.length;N<S;++N){let y=v[N],I=y.start,L=y.count;for(let T=I,P=I+L;T<P;T+=3)C(t.getX(T+0)),C(t.getX(T+1)),C(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Te(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=new xe,Ci=new lr,jr=new zi,eu=new O,Jr=new O,Kr=new O,Qr=new O,Ja=new O,to=new O,nu=new O,eo=new O,$t=class extends Pe{constructor(t=new Me,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){to.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ja.fromBufferAttribute(u,t),o?to.addScaledVector(Ja,h):to.addScaledVector(Ja.sub(e),h))}e.add(to)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(jr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(jr,eu)===null||Ci.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,A=w;_<A;_+=3){let M=a.getX(_),C=a.getX(_+1),N=a.getX(_+2);i=no(this,p,t,n,l,h,u,M,C,N),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),w=a.getX(g+1),_=a.getX(g+2);i=no(this,o,t,n,l,h,u,v,w,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),w=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,A=w;_<A;_+=3){let M=_,C=_+1,N=_+2;i=no(this,p,t,n,l,h,u,M,C,N),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=g,w=g+1,_=g+2;i=no(this,o,t,n,l,h,u,v,w,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Hp(s,t,e,n,i,r,o,a){let c;if(t.side===Xe?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===xi,a),c===null)return null;eo.copy(a),eo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(eo);return l<e.near||l>e.far?null:{distance:l,point:eo.clone(),object:s}}function no(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Jr),s.getVertexPosition(c,Kr),s.getVertexPosition(l,Qr);let h=Hp(s,t,e,n,Jr,Kr,Qr,nu);if(h){let u=new O;Hn.getBarycoord(nu,Jr,Kr,Qr,u),i&&(h.uv=Hn.getInterpolatedAttribute(i,a,c,l,u,new Ft)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,a,c,l,u,new Ft)),o&&(h.normal=Hn.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};Hn.getNormal(Jr,Kr,Qr,d.normal),h.face=d,h.barycoord=u}return h}var Ye=class s extends Me{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(x,g,p,v,w,_,A,M,C,N,S){let y=_/C,I=A/N,L=_/2,T=A/2,P=M/2,B=C+1,F=N+1,X=0,U=0,Y=new O;for(let tt=0;tt<F;tt++){let st=tt*I-T;for(let V=0;V<B;V++){let nt=V*y-L;Y[x]=nt*v,Y[g]=st*w,Y[p]=P,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[p]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(V/C),u.push(1-tt/N),X+=1}}for(let tt=0;tt<N;tt++)for(let st=0;st<C;st++){let V=d+st+B*tt,nt=d+st+B*(tt+1),H=d+(st+1)+B*(tt+1),q=d+(st+1)+B*tt;c.push(V,nt,q),c.push(nt,H,q),U+=6}a.addGroup(f,U,S),f+=U,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Cs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ke(s){let t={};for(let e=0;e<s.length;e++){let n=Cs(s[e]);for(let i in n)t[i]=n[i]}return t}function Gp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Wp={clone:Cs,merge:ke},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends En{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},No=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new O,iu=new Ft,su=new Ft,De=class extends No{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zc*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(So*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,ds=1,Qc=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new De(us,ds,t,e);i.layers=this.layers,this.add(i);let r=new De(us,ds,t,e);r.layers=this.layers,this.add(r);let o=new De(us,ds,t,e);o.layers=this.layers,this.add(o);let a=new De(us,ds,t,e);a.layers=this.layers,this.add(a);let c=new De(us,ds,t,e);c.layers=this.layers,this.add(c);let l=new De(us,ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===To)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Do=class extends Qe{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tl=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Do(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ye(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:pi});r.uniforms.tEquirect.value=e;let o=new $t(i,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Mn),new Qc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Ka=new O,Yp=new O,$p=new Gt,Vn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ka.subVectors(n,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ka),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),i=this.coplanarPoint(Ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new zi,io=new O,hr=class{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],g=i[11],p=i[12],v=i[13],w=i[14],_=i[15];if(n[0].setComponents(c-r,d-l,g-f,_-p).normalize(),n[1].setComponents(c+r,d+l,g+f,_+p).normalize(),n[2].setComponents(c+o,d+h,g+m,_+v).normalize(),n[3].setComponents(c-o,d-h,g-m,_-v).normalize(),n[4].setComponents(c-a,d-u,g-x,_-w).normalize(),e===qn)n[5].setComponents(c+a,d+u,g+x,_+w).normalize();else if(e===To)n[5].setComponents(a,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(io.x=i.normal.x>0?t.max.x:t.min.x,io.y=i.normal.y>0?t.max.y:t.min.y,io.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function id(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Zp(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var yi=class s extends Me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*d-o;for(let w=0;w<l;w++){let _=w*u-r;m.push(_,-v,0),x.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let w=v+l*p,_=v+l*(p+1),A=v+1+l*(p+1),M=v+1+l*p;f.push(w,_,M),f.push(_,A,M)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,_m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,$m=`struct PhysicalMaterial {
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
}`,Zm=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Mg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:jp,alphahash_pars_fragment:Jp,alphamap_fragment:Kp,alphamap_pars_fragment:Qp,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:am,bsdfs:cm,iridescence_fragment:lm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:fm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:vm,common:ym,cube_uv_reflection_fragment:_m,defaultnormal_vertex:bm,displacementmap_pars_vertex:Mm,displacementmap_vertex:wm,emissivemap_fragment:Sm,emissivemap_pars_fragment:Em,colorspace_fragment:Tm,colorspace_pars_fragment:Am,envmap_fragment:Cm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Im,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Hm,envmap_vertex:Lm,fog_vertex:Nm,fog_pars_vertex:Dm,fog_fragment:Fm,fog_pars_fragment:Bm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:zm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:km,lights_pars_begin:Vm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Wm,lights_phong_fragment:qm,lights_phong_pars_fragment:Xm,lights_physical_fragment:Ym,lights_physical_pars_fragment:$m,lights_fragment_begin:Zm,lights_fragment_maps:jm,lights_fragment_end:Jm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:c0,morphcolor_vertex:l0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:f0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:x0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:M0,opaque_fragment:w0,packing:S0,premultiplied_alpha_fragment:E0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:C0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:L0,shadowmap_vertex:N0,shadowmask_pars_fragment:D0,skinbase_vertex:F0,skinning_pars_vertex:B0,skinning_vertex:U0,skinnormal_vertex:z0,specularmap_fragment:O0,specularmap_pars_fragment:k0,tonemapping_fragment:V0,tonemapping_pars_fragment:H0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:q0,uv_pars_vertex:X0,uv_vertex:Y0,worldpos_vertex:$0,background_vert:Z0,background_frag:j0,backgroundCube_vert:J0,backgroundCube_frag:K0,cube_vert:Q0,cube_frag:tg,depth_vert:eg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:cg,meshbasic_vert:lg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:dg,meshmatcap_vert:fg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:vg,meshphysical_vert:yg,meshphysical_frag:_g,meshtoon_vert:bg,meshtoon_frag:Mg,points_vert:wg,points_frag:Sg,shadow_vert:Eg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Cg},ft={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},_n={basic:{uniforms:ke([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ke([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ke([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ke([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ke([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ke([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ke([ft.points,ft.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ke([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ke([ft.common,ft.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ke([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ke([ft.sprite,ft.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:ke([ft.common,ft.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:ke([ft.lights,ft.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};_n.physical={uniforms:ke([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var so={r:0,b:0,g:0},Ii=new on,Rg=new xe;function Ig(s,t,e,n,i,r,o){let a=new Dt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let w=v.isScene===!0?v.background:null;return w&&w.isTexture&&(w=(v.backgroundBlurriness>0?e:t).get(w)),w}function x(v){let w=!1,_=m(v);_===null?p(a,c):_&&_.isColor&&(p(_,1),w=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,w){let _=m(w);_&&(_.isCubeTexture||_.mapping===Zo)?(h===void 0&&(h=new $t(new Ye(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Cs(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ii.copy(w.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Ii)),h.material.toneMapped=Jt.getTransfer(_.colorSpace)!==oe,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $t(new yi(2,2),new Tn({name:"BackgroundMaterial",uniforms:Cs(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,w){v.getRGB(so,nd(s)),n.buffers.color.setClear(so.r,so.g,so.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g}}function Pg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(y,I,L,T,P){let B=!1,F=u(T,L,I);r!==F&&(r=F,l(r.object)),B=f(y,T,L,P),B&&m(y,T,L,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(y,I,L,T),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,I,L){let T=L.wireframe===!0,P=n[y.id];P===void 0&&(P={},n[y.id]=P);let B=P[I.id];B===void 0&&(B={},P[I.id]=B);let F=B[T];return F===void 0&&(F=d(c()),B[T]=F),F}function d(y){let I=[],L=[],T=[];for(let P=0;P<e;P++)I[P]=0,L[P]=0,T[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:T,object:y,attributes:{},index:null}}function f(y,I,L,T){let P=r.attributes,B=I.attributes,F=0,X=L.getAttributes();for(let U in X)if(X[U].location>=0){let tt=P[U],st=B[U];if(st===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),tt===void 0||tt.attribute!==st||st&&tt.data!==st.data)return!0;F++}return r.attributesNum!==F||r.index!==T}function m(y,I,L,T){let P={},B=I.attributes,F=0,X=L.getAttributes();for(let U in X)if(X[U].location>=0){let tt=B[U];tt===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor));let st={};st.attribute=tt,tt&&tt.data&&(st.data=tt.data),P[U]=st,F++}r.attributes=P,r.attributesNum=F,r.index=T}function x(){let y=r.newAttributes;for(let I=0,L=y.length;I<L;I++)y[I]=0}function g(y){p(y,0)}function p(y,I){let L=r.newAttributes,T=r.enabledAttributes,P=r.attributeDivisors;L[y]=1,T[y]===0&&(s.enableVertexAttribArray(y),T[y]=1),P[y]!==I&&(s.vertexAttribDivisor(y,I),P[y]=I)}function v(){let y=r.newAttributes,I=r.enabledAttributes;for(let L=0,T=I.length;L<T;L++)I[L]!==y[L]&&(s.disableVertexAttribArray(L),I[L]=0)}function w(y,I,L,T,P,B,F){F===!0?s.vertexAttribIPointer(y,I,L,P,B):s.vertexAttribPointer(y,I,L,T,P,B)}function _(y,I,L,T){x();let P=T.attributes,B=L.getAttributes(),F=I.defaultAttributeValues;for(let X in B){let U=B[X];if(U.location>=0){let Y=P[X];if(Y===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){let tt=Y.normalized,st=Y.itemSize,V=t.get(Y);if(V===void 0)continue;let nt=V.buffer,H=V.type,q=V.bytesPerElement,J=H===s.INT||H===s.UNSIGNED_INT||Y.gpuType===Cl;if(Y.isInterleavedBufferAttribute){let K=Y.data,ct=K.stride,ut=Y.offset;if(K.isInstancedInterleavedBuffer){for(let _t=0;_t<U.locationSize;_t++)p(U.location+_t,K.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _t=0;_t<U.locationSize;_t++)g(U.location+_t);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let _t=0;_t<U.locationSize;_t++)w(U.location+_t,st/U.locationSize,H,tt,ct*q,(ut+st/U.locationSize*_t)*q,J)}else{if(Y.isInstancedBufferAttribute){for(let K=0;K<U.locationSize;K++)p(U.location+K,Y.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let K=0;K<U.locationSize;K++)g(U.location+K);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let K=0;K<U.locationSize;K++)w(U.location+K,st/U.locationSize,H,tt,st*q,st/U.locationSize*K*q,J)}}else if(F!==void 0){let tt=F[X];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(U.location,tt);break;case 3:s.vertexAttrib3fv(U.location,tt);break;case 4:s.vertexAttrib4fv(U.location,tt);break;default:s.vertexAttrib1fv(U.location,tt)}}}}v()}function A(){N();for(let y in n){let I=n[y];for(let L in I){let T=I[L];for(let P in T)h(T[P].object),delete T[P];delete I[L]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let L in I){let T=I[L];for(let P in T)h(T[P].object),delete T[P];delete I[L]}delete n[y.id]}function C(y){for(let I in n){let L=n[I];if(L[y.id]===void 0)continue;let T=L[y.id];for(let P in T)h(T[P].object),delete T[P];delete L[y.id]}}function N(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:N,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Lg(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ng(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==dn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let N=C===mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Yn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!N)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:A,maxSamples:M}}function Dg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Vn,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,w=v*4,_=p.clippingState||null;c.value=_,_=h(m,d,w,f);for(let A=0;A!==w;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,_=f;w!==x;++w,_+=4)o.copy(u[w]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Fg(s){let t=new WeakMap;function e(o,a){return a===vc?o.mapping=Ss:a===yc&&(o.mapping=Es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vc||a===yc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new tl(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fo=class extends No{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vs=4,ru=[.125,.215,.35,.446,.526,.582],Di=20,Qa=new Fo,ou=new Dt,tc=null,ec=0,nc=0,ic=!1,Li=(1+Math.sqrt(5))/2,fs=1/Li,au=[new O(-Li,fs,0),new O(Li,fs,0),new O(-fs,0,Li),new O(fs,0,Li),new O(0,Li,-fs),new O(0,Li,fs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Bo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:mr,format:dn,colorSpace:Fs,depthBuffer:!1},i=cu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bg(r)),this._blurMaterial=Ug(r,t,e)}return i}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Qa)}_sceneToCubeUV(t,e,n,i){let a=new De(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ou),h.toneMapping=mi,h.autoClear=!1;let f=new Ge({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new $t(new Ye,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(ou),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let w=this._cubeSize;ro(i,v*w,p>2?w:0,w,w),h.setRenderTarget(i),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ss||t.mapping===Es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ro(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Qa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=au[(i-r-1)%au.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Di-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Di;g>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Di}`);let p=[],v=0;for(let C=0;C<Di;++C){let N=C/x,S=Math.exp(-N*N/2);p.push(S),C===0?v+=S:C<g&&(v+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=m,d.mipInt.value=w-n;let _=this._sizeLods[i],A=3*_*(i>w-vs?i-w+vs:0),M=4*(this._cubeSize-_);ro(e,A,M,3*_,2*_),c.setRenderTarget(e),c.render(u,Qa)}};function Bg(s){let t=[],e=[],n=[],i=s,r=s-vs+1+ru.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-vs?c=ru[o-s+vs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),w=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let M=0;M<f;M++){let C=M%3*2/3-1,N=M>2?0:-1,S=[C,N,0,C+2/3,N,0,C+2/3,N+1,0,C,N,0,C+2/3,N+1,0,C,N+1,0];v.set(S,x*m*M),w.set(d,g*m*M);let y=[M,M,M,M,M,M];_.set(y,p*m*M)}let A=new Me;A.setAttribute("position",new Te(v,x)),A.setAttribute("uv",new Te(w,g)),A.setAttribute("faceIndex",new Te(_,p)),t.push(A),i>vs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cu(s,t,e){let n=new $n(s,t,e);return n.texture.mapping=Zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ro(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ug(s,t,e){let n=new Float32Array(Di),i=new O(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function lu(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function hu(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function zg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===vc||c===yc,h=c===Ss||c===Es;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Bo(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Bo(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Og(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function kg(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)t.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let w=0,_=v.length;w<_;w+=3){let A=v[w+0],M=v[w+1],C=v[w+2];d.push(A,M,M,C,C,A)}}else if(m!==void 0){let v=m.array;x=m.version;for(let w=0,_=v.length/3-1;w<_;w+=3){let A=w+0,M=w+1,C=w+2;d.push(A,M,M,C,C,A)}}else return;let g=new(td(d)?Lo:Po)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Vg(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*x[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Gg(s,t,e){let n=new WeakMap,i=new be;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let _=a.attributes.position.count*w,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*A*4*u),C=new Ro(M,_,A,u);C.type=Wn,C.needsUpdate=!0;let N=w*4;for(let y=0;y<u;y++){let I=g[y],L=p[y],T=v[y],P=_*A*4*y;for(let B=0;B<I.count;B++){let F=B*N;f===!0&&(i.fromBufferAttribute(I,B),M[P+F+0]=i.x,M[P+F+1]=i.y,M[P+F+2]=i.z,M[P+F+3]=0),m===!0&&(i.fromBufferAttribute(L,B),M[P+F+4]=i.x,M[P+F+5]=i.y,M[P+F+6]=i.z,M[P+F+7]=0),x===!0&&(i.fromBufferAttribute(T,B),M[P+F+8]=i.x,M[P+F+9]=i.y,M[P+F+10]=i.z,M[P+F+11]=T.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new Ft(_,A)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Wg(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Uo=class extends Qe{constructor(t,e,n,i,r,o,a,c,l,h=_s){if(h!==_s&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_s&&(n=Bi),n===void 0&&h===As&&(n=Ts),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sd=new Qe,uu=new Uo(1,1),rd=new Ro,od=new Kc,ad=new Do,du=[],fu=[],pu=new Float32Array(16),mu=new Float32Array(9),gu=new Float32Array(4);function Bs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=du[i];if(r===void 0&&(r=new Float32Array(i),du[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ce(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Jo(s,t){let e=fu[t];e===void 0&&(e=new Int32Array(t),fu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function qg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),Ce(e,t)}}function Yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),Ce(e,t)}}function $g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),Ce(e,t)}}function Zg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;gu.set(n),s.uniformMatrix2fv(this.addr,!1,gu),Ce(e,n)}}function jg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;mu.set(n),s.uniformMatrix3fv(this.addr,!1,mu),Ce(e,n)}}function Jg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;pu.set(n),s.uniformMatrix4fv(this.addr,!1,pu),Ce(e,n)}}function Kg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),Ce(e,t)}}function tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),Ce(e,t)}}function ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),Ce(e,t)}}function nx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),Ce(e,t)}}function sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),Ce(e,t)}}function rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),Ce(e,t)}}function ox(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(uu.compareFunction=Qu,r=uu):r=sd,e.setTexture2D(t||r,i)}function ax(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||od,i)}function cx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ad,i)}function lx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||rd,i)}function hx(s){switch(s){case 5126:return qg;case 35664:return Xg;case 35665:return Yg;case 35666:return $g;case 35674:return Zg;case 35675:return jg;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return Qg;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return lx}}function ux(s,t){s.uniform1fv(this.addr,t)}function dx(s,t){let e=Bs(t,this.size,2);s.uniform2fv(this.addr,e)}function fx(s,t){let e=Bs(t,this.size,3);s.uniform3fv(this.addr,e)}function px(s,t){let e=Bs(t,this.size,4);s.uniform4fv(this.addr,e)}function mx(s,t){let e=Bs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function gx(s,t){let e=Bs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function xx(s,t){let e=Bs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function vx(s,t){s.uniform1iv(this.addr,t)}function yx(s,t){s.uniform2iv(this.addr,t)}function _x(s,t){s.uniform3iv(this.addr,t)}function bx(s,t){s.uniform4iv(this.addr,t)}function Mx(s,t){s.uniform1uiv(this.addr,t)}function wx(s,t){s.uniform2uiv(this.addr,t)}function Sx(s,t){s.uniform3uiv(this.addr,t)}function Ex(s,t){s.uniform4uiv(this.addr,t)}function Tx(s,t,e){let n=this.cache,i=t.length,r=Jo(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||sd,r[o])}function Ax(s,t,e){let n=this.cache,i=t.length,r=Jo(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||od,r[o])}function Cx(s,t,e){let n=this.cache,i=t.length,r=Jo(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ad,r[o])}function Rx(s,t,e){let n=this.cache,i=t.length,r=Jo(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||rd,r[o])}function Ix(s){switch(s){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return vx;case 35667:case 35671:return yx;case 35668:case 35672:return _x;case 35669:case 35673:return bx;case 5125:return Mx;case 36294:return wx;case 36295:return Sx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Rx}}var el=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hx(e.type)}},nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ix(e.type)}},il=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function xu(s,t){s.seq.push(t),s.map[t.id]=t}function Px(s,t,e){let n=s.name,i=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),o=sc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){xu(e,l===void 0?new el(a,s,t):new nl(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new il(a),xu(e,u)),e=u}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Px(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function vu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Lx=37297,Nx=0;function Dx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var yu=new Gt;function Fx(s){Jt._getMatrix(yu,Jt.workingColorSpace,s);let t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case jo:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _u(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Dx(s.getShaderSource(t),o)}else return i}function Bx(s,t){let e=Fx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ux(s,t){let e;switch(t){case lp:e="Linear";break;case hp:e="Reinhard";break;case up:e="Cineon";break;case pr:e="ACESFilmic";break;case fp:e="AgX";break;case pp:e="Neutral";break;case dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oo=new O;function zx(){Jt.getLuminanceCoefficients(oo);let s=oo.x.toFixed(4),t=oo.y.toFixed(4),e=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ox(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function kx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function or(s){return s!==""}function bu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(s){return s.replace(Hx,Wx)}var Gx=new Map;function Wx(s,t){let e=qt[t];if(e===void 0){let n=Gx.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sl(e)}var qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(s){return s.replace(qx,Xx)}function Xx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Su(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Yx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ou?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function $x(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ss:case Es:t="ENVMAP_TYPE_CUBE";break;case Zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Es:t="ENVMAP_MODE_REFRACTION";break}return t}function jx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ku:t="ENVMAP_BLENDING_MULTIPLY";break;case ap:t="ENVMAP_BLENDING_MIX";break;case cp:t="ENVMAP_BLENDING_ADD";break}return t}function Jx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Kx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Yx(e),l=$x(e),h=Zx(e),u=jx(e),d=Jx(e),f=Ox(e),m=kx(r),x=i.createProgram(),g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(or).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(or).join(`
`),p.length>0&&(p+=`
`)):(g=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?qt.tonemapping_pars_fragment:"",e.toneMapping!==mi?Ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Bx("linearToOutputTexel",e.outputColorSpace),zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),o=sl(o),o=bu(o,e),o=Mu(o,e),a=sl(a),a=bu(a,e),a=Mu(a,e),o=wu(o),a=wu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=v+g+o,_=v+p+a,A=vu(i,i.VERTEX_SHADER,w),M=vu(i,i.FRAGMENT_SHADER,_);i.attachShader(x,A),i.attachShader(x,M),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(I){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(x).trim(),T=i.getShaderInfoLog(A).trim(),P=i.getShaderInfoLog(M).trim(),B=!0,F=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,M);else{let X=_u(i,A,"vertex"),U=_u(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+X+`
`+U)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(T===""||P==="")&&(F=!1);F&&(I.diagnostics={runnable:B,programLog:L,vertexShader:{log:T,prefix:g},fragmentShader:{log:P,prefix:p}})}i.deleteShader(A),i.deleteShader(M),N=new Ms(i,x),S=Vx(i,x)}let N;this.getUniforms=function(){return N===void 0&&C(this),N};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,Lx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=M,this}var Qx=0,rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ol(t),e.set(t,n)),n}},ol=class{constructor(t){this.id=Qx++,this.code=t,this.usedTimes=0}};function tv(s,t,e,n,i,r,o){let a=new Io,c=new rl,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,y,I,L,T){let P=L.fog,B=T.geometry,F=S.isMeshStandardMaterial?L.environment:null,X=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),U=X&&X.mapping===Zo?X.image.height:null,Y=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,st=tt!==void 0?tt.length:0,V=0;B.morphAttributes.position!==void 0&&(V=1),B.morphAttributes.normal!==void 0&&(V=2),B.morphAttributes.color!==void 0&&(V=3);let nt,H,q,J;if(Y){let ie=_n[Y];nt=ie.vertexShader,H=ie.fragmentShader}else nt=S.vertexShader,H=S.fragmentShader,c.update(S),q=c.getVertexShaderID(S),J=c.getFragmentShaderID(S);let K=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),ut=T.isInstancedMesh===!0,_t=T.isBatchedMesh===!0,Bt=!!S.map,Rt=!!S.matcap,Ot=!!X,z=!!S.aoMap,le=!!S.lightMap,Lt=!!S.bumpMap,Ut=!!S.normalMap,Et=!!S.displacementMap,Yt=!!S.emissiveMap,Mt=!!S.metalnessMap,D=!!S.roughnessMap,E=S.anisotropy>0,$=S.clearcoat>0,rt=S.dispersion>0,at=S.iridescence>0,it=S.sheen>0,It=S.transmission>0,gt=E&&!!S.anisotropyMap,bt=$&&!!S.clearcoatMap,jt=$&&!!S.clearcoatNormalMap,lt=$&&!!S.clearcoatRoughnessMap,wt=at&&!!S.iridescenceMap,Nt=at&&!!S.iridescenceThicknessMap,zt=it&&!!S.sheenColorMap,St=it&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,Wt=!!S.specularColorMap,he=!!S.specularIntensityMap,k=It&&!!S.transmissionMap,mt=It&&!!S.thicknessMap,Q=!!S.gradientMap,ot=!!S.alphaMap,yt=S.alphaTest>0,xt=!!S.alphaHash,Vt=!!S.extensions,_e=mi;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(_e=s.toneMapping);let Fe={shaderID:Y,shaderType:S.type,shaderName:S.name,vertexShader:nt,fragmentShader:H,defines:S.defines,customVertexShaderID:q,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:_t,batchingColor:_t&&T._colorsTexture!==null,instancing:ut,instancingColor:ut&&T.instanceColor!==null,instancingMorph:ut&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Fs,alphaToCoverage:!!S.alphaToCoverage,map:Bt,matcap:Rt,envMap:Ot,envMapMode:Ot&&X.mapping,envMapCubeUVHeight:U,aoMap:z,lightMap:le,bumpMap:Lt,normalMap:Ut,displacementMap:d&&Et,emissiveMap:Yt,normalMapObjectSpace:Ut&&S.normalMapType===vp,normalMapTangentSpace:Ut&&S.normalMapType===Ku,metalnessMap:Mt,roughnessMap:D,anisotropy:E,anisotropyMap:gt,clearcoat:$,clearcoatMap:bt,clearcoatNormalMap:jt,clearcoatRoughnessMap:lt,dispersion:rt,iridescence:at,iridescenceMap:wt,iridescenceThicknessMap:Nt,sheen:it,sheenColorMap:zt,sheenRoughnessMap:St,specularMap:Zt,specularColorMap:Wt,specularIntensityMap:he,transmission:It,transmissionMap:k,thicknessMap:mt,gradientMap:Q,opaque:S.transparent===!1&&S.blending===ys&&S.alphaToCoverage===!1,alphaMap:ot,alphaTest:yt,alphaHash:xt,combine:S.combine,mapUv:Bt&&x(S.map.channel),aoMapUv:z&&x(S.aoMap.channel),lightMapUv:le&&x(S.lightMap.channel),bumpMapUv:Lt&&x(S.bumpMap.channel),normalMapUv:Ut&&x(S.normalMap.channel),displacementMapUv:Et&&x(S.displacementMap.channel),emissiveMapUv:Yt&&x(S.emissiveMap.channel),metalnessMapUv:Mt&&x(S.metalnessMap.channel),roughnessMapUv:D&&x(S.roughnessMap.channel),anisotropyMapUv:gt&&x(S.anisotropyMap.channel),clearcoatMapUv:bt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:St&&x(S.sheenRoughnessMap.channel),specularMapUv:Zt&&x(S.specularMap.channel),specularColorMapUv:Wt&&x(S.specularColorMap.channel),specularIntensityMapUv:he&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:mt&&x(S.thicknessMap.channel),alphaMapUv:ot&&x(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ut||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!B.attributes.uv&&(Bt||ot),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ct,skinning:T.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:V,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:Bt&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===oe,decodeVideoTextureEmissive:Yt&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===oe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ee,flipSided:S.side===Xe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)y.push(I),y.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(y,S),w(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function w(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let y=m[S.type],I;if(y){let L=_n[y];I=Wp.clone(L.uniforms)}else I=S.uniforms;return I}function A(S,y){let I;for(let L=0,T=h.length;L<T;L++){let P=h[L];if(P.cacheKey===y){I=P,++I.usedTimes;break}}return I===void 0&&(I=new Kx(s,y,S,r),h.push(I)),I}function M(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function N(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:M,releaseShaderCache:C,programs:h,dispose:N}}function ev(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function nv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Eu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||nv),n.length>1&&n.sort(d||Eu),i.length>1&&i.sort(d||Eu)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function iv(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Tu,s.set(n,[o])):i>=r.length?(o=new Tu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function sv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Dt};break;case"SpotLight":e={position:new O,direction:new O,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function rv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ov=0;function av(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function cv(s){let t=new sv,e=rv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let i=new O,r=new xe,o=new xe;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,w=0,_=0,A=0,M=0,C=0;l.sort(av);for(let S=0,y=l.length;S<y;S++){let I=l[S],L=I.color,T=I.intensity,P=I.distance,B=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*T,u+=L.g*T,d+=L.b*T;else if(I.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(I.sh.coefficients[F],T);C++}else if(I.isDirectionalLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,U=e.get(I);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=F,f++}else if(I.isSpotLight){let F=t.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(L).multiplyScalar(T),F.distance=P,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[x]=F;let X=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,X.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[x]=X.matrix,I.castShadow){let U=e.get(I);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=B,_++}x++}else if(I.isRectAreaLight){let F=t.get(I);F.color.copy(L).multiplyScalar(T),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=F,g++}else if(I.isPointLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let X=I.shadow,U=e.get(I);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,U.shadowCameraNear=X.camera.near,U.shadowCameraFar=X.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=I.shadow.matrix,w++}n.point[m]=F,m++}else if(I.isHemisphereLight){let F=t.get(I);F.skyColor.copy(I.color).multiplyScalar(T),F.groundColor.copy(I.groundColor).multiplyScalar(T),n.hemi[p]=F,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==f||N.pointLength!==m||N.spotLength!==x||N.rectAreaLength!==g||N.hemiLength!==p||N.numDirectionalShadows!==v||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==A||N.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=C,N.directionalLength=f,N.pointLength=m,N.spotLength=x,N.rectAreaLength=g,N.hemiLength=p,N.numDirectionalShadows=v,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=A,N.numLightProbes=C,n.version=ov++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let w=l[p];if(w.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(w.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(w.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Au(s){let t=new cv(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function lv(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Au(s),t.set(i,[a])):r>=o.length?(a=new Au(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var al=class extends En{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends En{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`;function dv(s,t,e){let n=new hr,i=new Ft,r=new Ft,o=new be,a=new al({depthPacking:xp}),c=new cl,l={},h=e.maxTextureSize,u={[xi]:Xe,[Xe]:xi,[Ee]:Ee},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:hv,fragmentShader:uv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let p=this.type;this.render=function(M,C,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let S=s.getRenderTarget(),y=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),L=s.state;L.setBlending(pi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let T=p!==kn&&this.type===kn,P=p===kn&&this.type!==kn;for(let B=0,F=M.length;B<F;B++){let X=M[B],U=X.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let Y=U.getFrameExtents();if(i.multiply(Y),r.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,U.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,U.mapSize.y=r.y)),U.map===null||T===!0||P===!0){let st=this.type!==kn?{minFilter:rn,magFilter:rn}:{};U.map!==null&&U.map.dispose(),U.map=new $n(i.x,i.y,st),U.map.texture.name=X.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();let tt=U.getViewportCount();for(let st=0;st<tt;st++){let V=U.getViewport(st);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),L.viewport(o),U.updateMatrices(X,st),n=U.getFrustum(),_(C,N,U.camera,X,this.type)}U.isPointLightShadow!==!0&&this.type===kn&&v(U,N),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(S,y,I)};function v(M,C){let N=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new $n(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(C,null,N,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(C,null,N,f,x,null)}function w(M,C,N,S){let y=null,I=N.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)y=I;else if(y=N.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let L=y.uuid,T=C.uuid,P=l[L];P===void 0&&(P={},l[L]=P);let B=P[T];B===void 0&&(B=y.clone(),P[T]=B,C.addEventListener("dispose",A)),y=B}if(y.visible=C.visible,y.wireframe=C.wireframe,S===kn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=s.properties.get(y);L.light=N}return y}function _(M,C,N,S,y){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===kn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,M.matrixWorld);let T=t.update(M),P=M.material;if(Array.isArray(P)){let B=T.groups;for(let F=0,X=B.length;F<X;F++){let U=B[F],Y=P[U.materialIndex];if(Y&&Y.visible){let tt=w(M,Y,S,y);M.onBeforeShadow(s,M,C,N,T,tt,U),s.renderBufferDirect(N,null,T,tt,M,U),M.onAfterShadow(s,M,C,N,T,tt,U)}}}else if(P.visible){let B=w(M,P,S,y);M.onBeforeShadow(s,M,C,N,T,B,null),s.renderBufferDirect(N,null,T,B,M,null),M.onAfterShadow(s,M,C,N,T,B,null)}}let L=M.children;for(let T=0,P=L.length;T<P;T++)_(L[T],C,N,S,y)}function A(M){M.target.removeEventListener("dispose",A);for(let N in l){let S=l[N],y=M.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var fv={[uc]:dc,[fc]:gc,[pc]:xc,[ws]:mc,[dc]:uc,[gc]:fc,[xc]:pc,[mc]:ws};function pv(s,t){function e(){let k=!1,mt=new be,Q=null,ot=new be(0,0,0,0);return{setMask:function(yt){Q!==yt&&!k&&(s.colorMask(yt,yt,yt,yt),Q=yt)},setLocked:function(yt){k=yt},setClear:function(yt,xt,Vt,_e,Fe){Fe===!0&&(yt*=_e,xt*=_e,Vt*=_e),mt.set(yt,xt,Vt,_e),ot.equals(mt)===!1&&(s.clearColor(yt,xt,Vt,_e),ot.copy(mt))},reset:function(){k=!1,Q=null,ot.set(-1,0,0,0)}}}function n(){let k=!1,mt=!1,Q=null,ot=null,yt=null;return{setReversed:function(xt){if(mt!==xt){let Vt=t.get("EXT_clip_control");mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let _e=yt;yt=null,this.setClear(_e)}mt=xt},getReversed:function(){return mt},setTest:function(xt){xt?K(s.DEPTH_TEST):ct(s.DEPTH_TEST)},setMask:function(xt){Q!==xt&&!k&&(s.depthMask(xt),Q=xt)},setFunc:function(xt){if(mt&&(xt=fv[xt]),ot!==xt){switch(xt){case uc:s.depthFunc(s.NEVER);break;case dc:s.depthFunc(s.ALWAYS);break;case fc:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case pc:s.depthFunc(s.EQUAL);break;case mc:s.depthFunc(s.GEQUAL);break;case gc:s.depthFunc(s.GREATER);break;case xc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=xt}},setLocked:function(xt){k=xt},setClear:function(xt){yt!==xt&&(mt&&(xt=1-xt),s.clearDepth(xt),yt=xt)},reset:function(){k=!1,Q=null,ot=null,yt=null,mt=!1}}}function i(){let k=!1,mt=null,Q=null,ot=null,yt=null,xt=null,Vt=null,_e=null,Fe=null;return{setTest:function(ie){k||(ie?K(s.STENCIL_TEST):ct(s.STENCIL_TEST))},setMask:function(ie){mt!==ie&&!k&&(s.stencilMask(ie),mt=ie)},setFunc:function(ie,an,Nn){(Q!==ie||ot!==an||yt!==Nn)&&(s.stencilFunc(ie,an,Nn),Q=ie,ot=an,yt=Nn)},setOp:function(ie,an,Nn){(xt!==ie||Vt!==an||_e!==Nn)&&(s.stencilOp(ie,an,Nn),xt=ie,Vt=an,_e=Nn)},setLocked:function(ie){k=ie},setClear:function(ie){Fe!==ie&&(s.clearStencil(ie),Fe=ie)},reset:function(){k=!1,mt=null,Q=null,ot=null,yt=null,xt=null,Vt=null,_e=null,Fe=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,w=null,_=null,A=null,M=null,C=new Dt(0,0,0),N=0,S=!1,y=null,I=null,L=null,T=null,P=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=X>=2);let Y=null,tt={},st=s.getParameter(s.SCISSOR_BOX),V=s.getParameter(s.VIEWPORT),nt=new be().fromArray(st),H=new be().fromArray(V);function q(k,mt,Q,ot){let yt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(k,xt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<Q;Vt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(mt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return xt}let J={};J[s.TEXTURE_2D]=q(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(s.DEPTH_TEST),o.setFunc(ws),Lt(!1),Ut(Ph),K(s.CULL_FACE),z(pi);function K(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function ct(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function ut(k,mt){return u[k]!==mt?(s.bindFramebuffer(k,mt),u[k]=mt,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=mt),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function _t(k,mt){let Q=f,ot=!1;if(k){Q=d.get(mt),Q===void 0&&(Q=[],d.set(mt,Q));let yt=k.textures;if(Q.length!==yt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Vt=yt.length;xt<Vt;xt++)Q[xt]=s.COLOR_ATTACHMENT0+xt;Q.length=yt.length,ot=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,ot=!0);ot&&s.drawBuffers(Q)}function Bt(k){return m!==k?(s.useProgram(k),m=k,!0):!1}let Rt={[Ni]:s.FUNC_ADD,[Wf]:s.FUNC_SUBTRACT,[qf]:s.FUNC_REVERSE_SUBTRACT};Rt[Xf]=s.MIN,Rt[Yf]=s.MAX;let Ot={[$f]:s.ZERO,[Zf]:s.ONE,[jf]:s.SRC_COLOR,[lc]:s.SRC_ALPHA,[np]:s.SRC_ALPHA_SATURATE,[tp]:s.DST_COLOR,[Kf]:s.DST_ALPHA,[Jf]:s.ONE_MINUS_SRC_COLOR,[hc]:s.ONE_MINUS_SRC_ALPHA,[ep]:s.ONE_MINUS_DST_COLOR,[Qf]:s.ONE_MINUS_DST_ALPHA,[ip]:s.CONSTANT_COLOR,[sp]:s.ONE_MINUS_CONSTANT_COLOR,[rp]:s.CONSTANT_ALPHA,[op]:s.ONE_MINUS_CONSTANT_ALPHA};function z(k,mt,Q,ot,yt,xt,Vt,_e,Fe,ie){if(k===pi){x===!0&&(ct(s.BLEND),x=!1);return}if(x===!1&&(K(s.BLEND),x=!0),k!==Gf){if(k!==g||ie!==S){if((p!==Ni||_!==Ni)&&(s.blendEquation(s.FUNC_ADD),p=Ni,_=Ni),ie)switch(k){case ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case He:s.blendFunc(s.ONE,s.ONE);break;case Lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case He:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,w=null,A=null,M=null,C.set(0,0,0),N=0,g=k,S=ie}return}yt=yt||mt,xt=xt||Q,Vt=Vt||ot,(mt!==p||yt!==_)&&(s.blendEquationSeparate(Rt[mt],Rt[yt]),p=mt,_=yt),(Q!==v||ot!==w||xt!==A||Vt!==M)&&(s.blendFuncSeparate(Ot[Q],Ot[ot],Ot[xt],Ot[Vt]),v=Q,w=ot,A=xt,M=Vt),(_e.equals(C)===!1||Fe!==N)&&(s.blendColor(_e.r,_e.g,_e.b,Fe),C.copy(_e),N=Fe),g=k,S=!1}function le(k,mt){k.side===Ee?ct(s.CULL_FACE):K(s.CULL_FACE);let Q=k.side===Xe;mt&&(Q=!Q),Lt(Q),k.blending===ys&&k.transparent===!1?z(pi):z(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ot=k.stencilWrite;a.setTest(ot),ot&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Yt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(k){y!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),y=k)}function Ut(k){k!==kf?(K(s.CULL_FACE),k!==I&&(k===Ph?s.cullFace(s.BACK):k===Vf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ct(s.CULL_FACE),I=k}function Et(k){k!==L&&(F&&s.lineWidth(k),L=k)}function Yt(k,mt,Q){k?(K(s.POLYGON_OFFSET_FILL),(T!==mt||P!==Q)&&(s.polygonOffset(mt,Q),T=mt,P=Q)):ct(s.POLYGON_OFFSET_FILL)}function Mt(k){k?K(s.SCISSOR_TEST):ct(s.SCISSOR_TEST)}function D(k){k===void 0&&(k=s.TEXTURE0+B-1),Y!==k&&(s.activeTexture(k),Y=k)}function E(k,mt,Q){Q===void 0&&(Y===null?Q=s.TEXTURE0+B-1:Q=Y);let ot=tt[Q];ot===void 0&&(ot={type:void 0,texture:void 0},tt[Q]=ot),(ot.type!==k||ot.texture!==mt)&&(Y!==Q&&(s.activeTexture(Q),Y=Q),s.bindTexture(k,mt||J[k]),ot.type=k,ot.texture=mt)}function $(){let k=tt[Y];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function rt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(k){nt.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),nt.copy(k))}function St(k){H.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),H.copy(k))}function Zt(k,mt){let Q=l.get(mt);Q===void 0&&(Q=new WeakMap,l.set(mt,Q));let ot=Q.get(k);ot===void 0&&(ot=s.getUniformBlockIndex(mt,k.name),Q.set(k,ot))}function Wt(k,mt){let ot=l.get(mt).get(k);c.get(mt)!==ot&&(s.uniformBlockBinding(mt,ot,k.__bindingPointIndex),c.set(mt,ot))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Y=null,tt={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,w=null,_=null,A=null,M=null,C=new Dt(0,0,0),N=0,S=!1,y=null,I=null,L=null,T=null,P=null,nt.set(0,0,s.canvas.width,s.canvas.height),H.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ct,bindFramebuffer:ut,drawBuffers:_t,useProgram:Bt,setBlending:z,setMaterial:le,setFlipSided:Lt,setCullFace:Ut,setLineWidth:Et,setPolygonOffset:Yt,setScissorTest:Mt,activeTexture:D,bindTexture:E,unbindTexture:$,compressedTexImage2D:rt,compressedTexImage3D:at,texImage2D:wt,texImage3D:Nt,updateUBOMapping:Zt,uniformBlockBinding:Wt,texStorage2D:jt,texStorage3D:lt,texSubImage2D:it,texSubImage3D:It,compressedTexSubImage2D:gt,compressedTexSubImage3D:bt,scissor:zt,viewport:St,reset:he}}function Cu(s,t,e,n){let i=mv(n);switch(e){case qu:return s*t;case Yu:return s*t;case $u:return s*t*2;case Zu:return s*t/i.components*i.byteLength;case Pl:return s*t/i.components*i.byteLength;case ju:return s*t*2/i.components*i.byteLength;case Ll:return s*t*2/i.components*i.byteLength;case Xu:return s*t*3/i.components*i.byteLength;case dn:return s*t*4/i.components*i.byteLength;case Nl:return s*t*4/i.components*i.byteLength;case yo:case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bo:case Mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mc:case Sc:return Math.max(s,16)*Math.max(t,8)/4;case bc:case wc:return Math.max(s,8)*Math.max(t,8)/2;case Ec:case Tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ac:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case kc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case wo:case Hc:case Gc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ju:case Wc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case qc:case Xc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mv(s){switch(s){case Yn:case Hu:return{byteLength:1,components:1};case cr:case Gu:case mr:return{byteLength:2,components:1};case Rl:case Il:return{byteLength:2,components:4};case Bi:case Cl:case Wn:return{byteLength:4,components:1};case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function gv(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return f?new OffscreenCanvas(D,E):Ao("canvas")}function x(D,E,$){let rt=1,at=Mt(D);if((at.width>$||at.height>$)&&(rt=$/Math.max(at.width,at.height)),rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let it=Math.floor(rt*at.width),It=Math.floor(rt*at.height);u===void 0&&(u=m(it,It));let gt=E?m(it,It):u;return gt.width=it,gt.height=It,gt.getContext("2d").drawImage(D,0,0,it,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+it+"x"+It+")."),gt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){s.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(D,E,$,rt,at=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let it=E;if(E===s.RED&&($===s.FLOAT&&(it=s.R32F),$===s.HALF_FLOAT&&(it=s.R16F),$===s.UNSIGNED_BYTE&&(it=s.R8)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.R8UI),$===s.UNSIGNED_SHORT&&(it=s.R16UI),$===s.UNSIGNED_INT&&(it=s.R32UI),$===s.BYTE&&(it=s.R8I),$===s.SHORT&&(it=s.R16I),$===s.INT&&(it=s.R32I)),E===s.RG&&($===s.FLOAT&&(it=s.RG32F),$===s.HALF_FLOAT&&(it=s.RG16F),$===s.UNSIGNED_BYTE&&(it=s.RG8)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.RG8UI),$===s.UNSIGNED_SHORT&&(it=s.RG16UI),$===s.UNSIGNED_INT&&(it=s.RG32UI),$===s.BYTE&&(it=s.RG8I),$===s.SHORT&&(it=s.RG16I),$===s.INT&&(it=s.RG32I)),E===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.RGB8UI),$===s.UNSIGNED_SHORT&&(it=s.RGB16UI),$===s.UNSIGNED_INT&&(it=s.RGB32UI),$===s.BYTE&&(it=s.RGB8I),$===s.SHORT&&(it=s.RGB16I),$===s.INT&&(it=s.RGB32I)),E===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),$===s.UNSIGNED_INT&&(it=s.RGBA32UI),$===s.BYTE&&(it=s.RGBA8I),$===s.SHORT&&(it=s.RGBA16I),$===s.INT&&(it=s.RGBA32I)),E===s.RGB&&$===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),E===s.RGBA){let It=at?jo:Jt.getTransfer(rt);$===s.FLOAT&&(it=s.RGBA32F),$===s.HALF_FLOAT&&(it=s.RGBA16F),$===s.UNSIGNED_BYTE&&(it=It===oe?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(D,E){let $;return D?E===null||E===Bi||E===Ts?$=s.DEPTH24_STENCIL8:E===Wn?$=s.DEPTH32F_STENCIL8:E===cr&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Bi||E===Ts?$=s.DEPTH_COMPONENT24:E===Wn?$=s.DEPTH_COMPONENT32F:E===cr&&($=s.DEPTH_COMPONENT16),$}function A(D,E){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==rn&&D.minFilter!==Mn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function M(D){let E=D.target;E.removeEventListener("dispose",M),N(E),E.isVideoTexture&&h.delete(E)}function C(D){let E=D.target;E.removeEventListener("dispose",C),y(E)}function N(D){let E=n.get(D);if(E.__webglInit===void 0)return;let $=D.source,rt=d.get($);if(rt){let at=rt[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(D),Object.keys(rt).length===0&&d.delete($)}n.remove(D)}function S(D){let E=n.get(D);s.deleteTexture(E.__webglTexture);let $=D.source,rt=d.get($);delete rt[E.__cacheKey],o.memory.textures--}function y(D){let E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let at=0;at<E.__webglFramebuffer[rt].length;at++)s.deleteFramebuffer(E.__webglFramebuffer[rt][at]);else s.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)s.deleteFramebuffer(E.__webglFramebuffer[rt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let $=D.textures;for(let rt=0,at=$.length;rt<at;rt++){let it=n.get($[rt]);it.__webglTexture&&(s.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove($[rt])}n.remove(D)}let I=0;function L(){I=0}function T(){let D=I;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),I+=1,D}function P(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function B(D,E){let $=n.get(D);if(D.isVideoTexture&&Et(D),D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){let rt=D.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H($,D,E);return}}e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function F(D,E){let $=n.get(D);if(D.version>0&&$.__version!==D.version){H($,D,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function X(D,E){let $=n.get(D);if(D.version>0&&$.__version!==D.version){H($,D,E);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function U(D,E){let $=n.get(D);if(D.version>0&&$.__version!==D.version){q($,D,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}let Y={[wn]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[_c]:s.MIRRORED_REPEAT},tt={[rn]:s.NEAREST,[mp]:s.NEAREST_MIPMAP_NEAREST,[kr]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[Ia]:s.LINEAR_MIPMAP_NEAREST,[Fi]:s.LINEAR_MIPMAP_LINEAR},st={[yp]:s.NEVER,[Ep]:s.ALWAYS,[_p]:s.LESS,[Qu]:s.LEQUAL,[bp]:s.EQUAL,[Sp]:s.GEQUAL,[Mp]:s.GREATER,[wp]:s.NOTEQUAL};function V(D,E){if(E.type===Wn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Mn||E.magFilter===Ia||E.magFilter===kr||E.magFilter===Fi||E.minFilter===Mn||E.minFilter===Ia||E.minFilter===kr||E.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Y[E.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Y[E.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Y[E.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,tt[E.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,tt[E.minFilter]),E.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,st[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===rn||E.minFilter!==kr&&E.minFilter!==Fi||E.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function nt(D,E){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",M));let rt=E.source,at=d.get(rt);at===void 0&&(at={},d.set(rt,at));let it=P(E);if(it!==D.__cacheKey){at[it]===void 0&&(at[it]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),at[it].usedTimes++;let It=at[D.__cacheKey];It!==void 0&&(at[D.__cacheKey].usedTimes--,It.usedTimes===0&&S(E)),D.__cacheKey=it,D.__webglTexture=at[it].texture}return $}function H(D,E,$){let rt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=s.TEXTURE_3D);let at=nt(D,E),it=E.source;e.bindTexture(rt,D.__webglTexture,s.TEXTURE0+$);let It=n.get(it);if(it.version!==It.__version||at===!0){e.activeTexture(s.TEXTURE0+$);let gt=Jt.getPrimaries(Jt.workingColorSpace),bt=E.colorSpace===fi?null:Jt.getPrimaries(E.colorSpace),jt=E.colorSpace===fi||gt===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let lt=x(E.image,!1,i.maxTextureSize);lt=Yt(E,lt);let wt=r.convert(E.format,E.colorSpace),Nt=r.convert(E.type),zt=w(E.internalFormat,wt,Nt,E.colorSpace,E.isVideoTexture);V(rt,E);let St,Zt=E.mipmaps,Wt=E.isVideoTexture!==!0,he=It.__version===void 0||at===!0,k=it.dataReady,mt=A(E,lt);if(E.isDepthTexture)zt=_(E.format===As,E.type),he&&(Wt?e.texStorage2D(s.TEXTURE_2D,1,zt,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,zt,lt.width,lt.height,0,wt,Nt,null));else if(E.isDataTexture)if(Zt.length>0){Wt&&he&&e.texStorage2D(s.TEXTURE_2D,mt,zt,Zt[0].width,Zt[0].height);for(let Q=0,ot=Zt.length;Q<ot;Q++)St=Zt[Q],Wt?k&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,St.width,St.height,wt,Nt,St.data):e.texImage2D(s.TEXTURE_2D,Q,zt,St.width,St.height,0,wt,Nt,St.data);E.generateMipmaps=!1}else Wt?(he&&e.texStorage2D(s.TEXTURE_2D,mt,zt,lt.width,lt.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt.width,lt.height,wt,Nt,lt.data)):e.texImage2D(s.TEXTURE_2D,0,zt,lt.width,lt.height,0,wt,Nt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Wt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,zt,Zt[0].width,Zt[0].height,lt.depth);for(let Q=0,ot=Zt.length;Q<ot;Q++)if(St=Zt[Q],E.format!==dn)if(wt!==null)if(Wt){if(k)if(E.layerUpdates.size>0){let yt=Cu(St.width,St.height,E.format,E.type);for(let xt of E.layerUpdates){let Vt=St.data.subarray(xt*yt/St.data.BYTES_PER_ELEMENT,(xt+1)*yt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,xt,St.width,St.height,1,wt,Vt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,St.width,St.height,lt.depth,wt,St.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,zt,St.width,St.height,lt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,St.width,St.height,lt.depth,wt,Nt,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,zt,St.width,St.height,lt.depth,0,wt,Nt,St.data)}else{Wt&&he&&e.texStorage2D(s.TEXTURE_2D,mt,zt,Zt[0].width,Zt[0].height);for(let Q=0,ot=Zt.length;Q<ot;Q++)St=Zt[Q],E.format!==dn?wt!==null?Wt?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,St.width,St.height,wt,St.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,zt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?k&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,St.width,St.height,wt,Nt,St.data):e.texImage2D(s.TEXTURE_2D,Q,zt,St.width,St.height,0,wt,Nt,St.data)}else if(E.isDataArrayTexture)if(Wt){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,zt,lt.width,lt.height,lt.depth),k)if(E.layerUpdates.size>0){let Q=Cu(lt.width,lt.height,E.format,E.type);for(let ot of E.layerUpdates){let yt=lt.data.subarray(ot*Q/lt.data.BYTES_PER_ELEMENT,(ot+1)*Q/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,lt.width,lt.height,1,wt,Nt,yt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,wt,Nt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,zt,lt.width,lt.height,lt.depth,0,wt,Nt,lt.data);else if(E.isData3DTexture)Wt?(he&&e.texStorage3D(s.TEXTURE_3D,mt,zt,lt.width,lt.height,lt.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,wt,Nt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,zt,lt.width,lt.height,lt.depth,0,wt,Nt,lt.data);else if(E.isFramebufferTexture){if(he)if(Wt)e.texStorage2D(s.TEXTURE_2D,mt,zt,lt.width,lt.height);else{let Q=lt.width,ot=lt.height;for(let yt=0;yt<mt;yt++)e.texImage2D(s.TEXTURE_2D,yt,zt,Q,ot,0,wt,Nt,null),Q>>=1,ot>>=1}}else if(Zt.length>0){if(Wt&&he){let Q=Mt(Zt[0]);e.texStorage2D(s.TEXTURE_2D,mt,zt,Q.width,Q.height)}for(let Q=0,ot=Zt.length;Q<ot;Q++)St=Zt[Q],Wt?k&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,wt,Nt,St):e.texImage2D(s.TEXTURE_2D,Q,zt,wt,Nt,St);E.generateMipmaps=!1}else if(Wt){if(he){let Q=Mt(lt);e.texStorage2D(s.TEXTURE_2D,mt,zt,Q.width,Q.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,Nt,lt)}else e.texImage2D(s.TEXTURE_2D,0,zt,wt,Nt,lt);g(E)&&p(rt),It.__version=it.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function q(D,E,$){if(E.image.length!==6)return;let rt=nt(D,E),at=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+$);let it=n.get(at);if(at.version!==it.__version||rt===!0){e.activeTexture(s.TEXTURE0+$);let It=Jt.getPrimaries(Jt.workingColorSpace),gt=E.colorSpace===fi?null:Jt.getPrimaries(E.colorSpace),bt=E.colorSpace===fi||It===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let jt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,wt=[];for(let ot=0;ot<6;ot++)!jt&&!lt?wt[ot]=x(E.image[ot],!0,i.maxCubemapSize):wt[ot]=lt?E.image[ot].image:E.image[ot],wt[ot]=Yt(E,wt[ot]);let Nt=wt[0],zt=r.convert(E.format,E.colorSpace),St=r.convert(E.type),Zt=w(E.internalFormat,zt,St,E.colorSpace),Wt=E.isVideoTexture!==!0,he=it.__version===void 0||rt===!0,k=at.dataReady,mt=A(E,Nt);V(s.TEXTURE_CUBE_MAP,E);let Q;if(jt){Wt&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,Zt,Nt.width,Nt.height);for(let ot=0;ot<6;ot++){Q=wt[ot].mipmaps;for(let yt=0;yt<Q.length;yt++){let xt=Q[yt];E.format!==dn?zt!==null?Wt?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt,0,0,xt.width,xt.height,zt,xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt,Zt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt,0,0,xt.width,xt.height,zt,St,xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt,Zt,xt.width,xt.height,0,zt,St,xt.data)}}}else{if(Q=E.mipmaps,Wt&&he){Q.length>0&&mt++;let ot=Mt(wt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,Zt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(lt){Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,wt[ot].width,wt[ot].height,zt,St,wt[ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Zt,wt[ot].width,wt[ot].height,0,zt,St,wt[ot].data);for(let yt=0;yt<Q.length;yt++){let Vt=Q[yt].image[ot].image;Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt+1,0,0,Vt.width,Vt.height,zt,St,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt+1,Zt,Vt.width,Vt.height,0,zt,St,Vt.data)}}else{Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,zt,St,wt[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Zt,zt,St,wt[ot]);for(let yt=0;yt<Q.length;yt++){let xt=Q[yt];Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt+1,0,0,zt,St,xt.image[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt+1,Zt,zt,St,xt.image[ot])}}}g(E)&&p(s.TEXTURE_CUBE_MAP),it.__version=at.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function J(D,E,$,rt,at,it){let It=r.convert($.format,$.colorSpace),gt=r.convert($.type),bt=w($.internalFormat,It,gt,$.colorSpace),jt=n.get(E),lt=n.get($);if(lt.__renderTarget=E,!jt.__hasExternalTextures){let wt=Math.max(1,E.width>>it),Nt=Math.max(1,E.height>>it);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,it,bt,wt,Nt,E.depth,0,It,gt,null):e.texImage2D(at,it,bt,wt,Nt,0,It,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),Ut(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,at,lt.__webglTexture,0,Lt(E)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,at,lt.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function K(D,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,D),E.depthBuffer){let rt=E.depthTexture,at=rt&&rt.isDepthTexture?rt.type:null,it=_(E.stencilBuffer,at),It=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=Lt(E);Ut(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,it,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,it,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,it,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,It,s.RENDERBUFFER,D)}else{let rt=E.textures;for(let at=0;at<rt.length;at++){let it=rt[at],It=r.convert(it.format,it.colorSpace),gt=r.convert(it.type),bt=w(it.internalFormat,It,gt,it.colorSpace),jt=Lt(E);$&&Ut(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,jt,bt,E.width,E.height):Ut(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,jt,bt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,bt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ct(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(E.depthTexture);rt.__renderTarget=E,(!rt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);let at=rt.__webglTexture,it=Lt(E);if(E.depthTexture.format===_s)Ut(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0);else if(E.depthTexture.format===As)Ut(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function ut(D){let E=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let rt=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let at=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",at)};rt.addEventListener("dispose",at),E.__depthDisposeCallback=at}E.__boundDepthTexture=rt}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ct(E.__webglFramebuffer,D)}else if($){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=s.createRenderbuffer(),K(E.__webglDepthbuffer[rt],D,!1);else{let at=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,it)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),K(E.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(D,E,$){let rt=n.get(D);E!==void 0&&J(rt.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&ut(D)}function Bt(D){let E=D.texture,$=n.get(D),rt=n.get(E);D.addEventListener("dispose",C);let at=D.textures,it=D.isWebGLCubeRenderTarget===!0,It=at.length>1;if(It||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=E.version,o.memory.textures++),it){$.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[gt]=[];for(let bt=0;bt<E.mipmaps.length;bt++)$.__webglFramebuffer[gt][bt]=s.createFramebuffer()}else $.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let gt=0;gt<E.mipmaps.length;gt++)$.__webglFramebuffer[gt]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(It)for(let gt=0,bt=at.length;gt<bt;gt++){let jt=n.get(at[gt]);jt.__webglTexture===void 0&&(jt.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&Ut(D)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){let bt=at[gt];$.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[gt]);let jt=r.convert(bt.format,bt.colorSpace),lt=r.convert(bt.type),wt=w(bt.internalFormat,jt,lt,bt.colorSpace,D.isXRRenderTarget===!0),Nt=Lt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,wt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,$.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),K($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),V(s.TEXTURE_CUBE_MAP,E);for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)J($.__webglFramebuffer[gt][bt],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,bt);else J($.__webglFramebuffer[gt],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(E)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let gt=0,bt=at.length;gt<bt;gt++){let jt=at[gt],lt=n.get(jt);e.bindTexture(s.TEXTURE_2D,lt.__webglTexture),V(s.TEXTURE_2D,jt),J($.__webglFramebuffer,D,jt,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),g(jt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(gt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,rt.__webglTexture),V(gt,E),E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)J($.__webglFramebuffer[bt],D,E,s.COLOR_ATTACHMENT0,gt,bt);else J($.__webglFramebuffer,D,E,s.COLOR_ATTACHMENT0,gt,0);g(E)&&p(gt),e.unbindTexture()}D.depthBuffer&&ut(D)}function Rt(D){let E=D.textures;for(let $=0,rt=E.length;$<rt;$++){let at=E[$];if(g(at)){let it=v(D),It=n.get(at).__webglTexture;e.bindTexture(it,It),p(it),e.unbindTexture()}}}let Ot=[],z=[];function le(D){if(D.samples>0){if(Ut(D)===!1){let E=D.textures,$=D.width,rt=D.height,at=s.COLOR_BUFFER_BIT,it=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=n.get(D),gt=E.length>1;if(gt)for(let bt=0;bt<E.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let bt=0;bt<E.length;bt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);let jt=n.get(E[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,jt,0)}s.blitFramebuffer(0,0,$,rt,0,0,$,rt,at,s.NEAREST),c===!0&&(Ot.length=0,z.length=0,Ot.push(s.COLOR_ATTACHMENT0+bt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ot.push(it),z.push(it),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let bt=0;bt<E.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);let jt=n.get(E[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let E=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Lt(D){return Math.min(i.maxSamples,D.samples)}function Ut(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Et(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Yt(D,E){let $=D.colorSpace,rt=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Fs&&$!==fi&&(Jt.getTransfer($)===oe?(rt!==dn||at!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function Mt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=U,this.rebindTextures=_t,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Ut}function xv(s,t){function e(n,i=fi){let r,o=Jt.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===Rl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return s.BYTE;if(n===Gu)return s.SHORT;if(n===cr)return s.UNSIGNED_SHORT;if(n===Cl)return s.INT;if(n===Bi)return s.UNSIGNED_INT;if(n===Wn)return s.FLOAT;if(n===mr)return s.HALF_FLOAT;if(n===qu)return s.ALPHA;if(n===Xu)return s.RGB;if(n===dn)return s.RGBA;if(n===Yu)return s.LUMINANCE;if(n===$u)return s.LUMINANCE_ALPHA;if(n===_s)return s.DEPTH_COMPONENT;if(n===As)return s.DEPTH_STENCIL;if(n===Zu)return s.RED;if(n===Pl)return s.RED_INTEGER;if(n===ju)return s.RG;if(n===Ll)return s.RG_INTEGER;if(n===Nl)return s.RGBA_INTEGER;if(n===yo||n===_o||n===bo||n===Mo)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===Mc||n===wc||n===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Tc||n===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Tc)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===Nc||n===Dc||n===Fc||n===Bc||n===Uc||n===zc||n===Oc||n===kc||n===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Hc||n===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===Wc||n===qc||n===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var ll=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ze=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},vv={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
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

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Qe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:yv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ul=class extends vi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new hl,g=e.getContextAttributes(),p=null,v=null,w=[],_=[],A=new Ft,M=null,C=new De;C.viewport=new be;let N=new De;N.viewport=new be;let S=[C,N],y=new ll,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let q=w[H];return q===void 0&&(q=new ar,w[H]=q),q.getTargetRaySpace()},this.getControllerGrip=function(H){let q=w[H];return q===void 0&&(q=new ar,w[H]=q),q.getGripSpace()},this.getHand=function(H){let q=w[H];return q===void 0&&(q=new ar,w[H]=q),q.getHandSpace()};function T(H){let q=_.indexOf(H.inputSource);if(q===-1)return;let J=w[q];J!==void 0&&(J.update(H.inputSource,H.frame,l||o),J.dispatchEvent({type:H.type,data:H.inputSource}))}function P(){i.removeEventListener("select",T),i.removeEventListener("selectstart",T),i.removeEventListener("selectend",T),i.removeEventListener("squeeze",T),i.removeEventListener("squeezestart",T),i.removeEventListener("squeezeend",T),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",B);for(let H=0;H<w.length;H++){let q=_[H];q!==null&&(_[H]=null,w[H].disconnect(q))}I=null,L=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",T),i.addEventListener("selectstart",T),i.addEventListener("selectend",T),i.addEventListener("squeeze",T),i.addEventListener("squeezestart",T),i.addEventListener("squeezeend",T),i.addEventListener("end",P),i.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0){let q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,q),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new $n(f.framebufferWidth,f.framebufferHeight,{format:dn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let q=null,J=null,K=null;g.depth&&(K=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=g.stencil?As:_s,J=g.stencil?Ts:Bi);let ct={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(ct),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new $n(d.textureWidth,d.textureHeight,{format:dn,type:Yn,depthTexture:new Uo(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),nt.setContext(i),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(H){for(let q=0;q<H.removed.length;q++){let J=H.removed[q],K=_.indexOf(J);K>=0&&(_[K]=null,w[K].disconnect(J))}for(let q=0;q<H.added.length;q++){let J=H.added[q],K=_.indexOf(J);if(K===-1){for(let ut=0;ut<w.length;ut++)if(ut>=_.length){_.push(J),K=ut;break}else if(_[ut]===null){_[ut]=J,K=ut;break}if(K===-1)break}let ct=w[K];ct&&ct.connect(J)}}let F=new O,X=new O;function U(H,q,J){F.setFromMatrixPosition(q.matrixWorld),X.setFromMatrixPosition(J.matrixWorld);let K=F.distanceTo(X),ct=q.projectionMatrix.elements,ut=J.projectionMatrix.elements,_t=ct[14]/(ct[10]-1),Bt=ct[14]/(ct[10]+1),Rt=(ct[9]+1)/ct[5],Ot=(ct[9]-1)/ct[5],z=(ct[8]-1)/ct[0],le=(ut[8]+1)/ut[0],Lt=_t*z,Ut=_t*le,Et=K/(-z+le),Yt=Et*-z;if(q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Yt),H.translateZ(Et),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ct[10]===-1)H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Mt=_t+Et,D=Bt+Et,E=Lt-Yt,$=Ut+(K-Yt),rt=Rt*Bt/D*Mt,at=Ot*Bt/D*Mt;H.projectionMatrix.makePerspective(E,$,rt,at,Mt,D),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function Y(H,q){q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let q=H.near,J=H.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(J=x.depthFar)),y.near=N.near=C.near=q,y.far=N.far=C.far=J,(I!==y.near||L!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,L=y.far),C.layers.mask=H.layers.mask|2,N.layers.mask=H.layers.mask|4,y.layers.mask=C.layers.mask|N.layers.mask;let K=H.parent,ct=y.cameras;Y(y,K);for(let ut=0;ut<ct.length;ut++)Y(ct[ut],K);ct.length===2?U(y,C,N):y.projectionMatrix.copy(C.projectionMatrix),tt(H,y,K)};function tt(H,q,J){J===null?H.matrix.copy(q.matrixWorld):(H.matrix.copy(J.matrixWorld),H.matrix.invert(),H.matrix.multiply(q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Zc*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let st=null;function V(H,q){if(h=q.getViewerPose(l||o),m=q,h!==null){let J=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let K=!1;J.length!==y.cameras.length&&(y.cameras.length=0,K=!0);for(let ut=0;ut<J.length;ut++){let _t=J[ut],Bt=null;if(f!==null)Bt=f.getViewport(_t);else{let Ot=u.getViewSubImage(d,_t);Bt=Ot.viewport,ut===0&&(t.setRenderTargetTextures(v,Ot.colorTexture,d.ignoreDepthValues?void 0:Ot.depthStencilTexture),t.setRenderTarget(v))}let Rt=S[ut];Rt===void 0&&(Rt=new De,Rt.layers.enable(ut),Rt.viewport=new be,S[ut]=Rt),Rt.matrix.fromArray(_t.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(_t.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),ut===0&&(y.matrix.copy(Rt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),K===!0&&y.cameras.push(Rt)}let ct=i.enabledFeatures;if(ct&&ct.includes("depth-sensing")){let ut=u.getDepthInformation(J[0]);ut&&ut.isValid&&ut.texture&&x.init(t,ut,i.renderState)}}for(let J=0;J<w.length;J++){let K=_[J],ct=w[J];K!==null&&ct!==void 0&&ct.update(K,q,l||o)}st&&st(H,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}let nt=new id;nt.setAnimationLoop(V),this.setAnimationLoop=function(H){st=H},this.dispose=function(){}}},Pi=new on,bv=new xe;function Mv(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,nd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,v,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),w=v.envMap,_=v.envMapRotation;w&&(g.envMap.value=w,Pi.copy(_),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(Pi)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wv(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let _=w.program;n.uniformBlockBinding(v,_)}function l(v,w){let _=i[v.id];_===void 0&&(m(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",g));let A=w.program;n.updateUBOMapping(v,A);let M=t.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function h(v){let w=u();v.__bindingPointIndex=w;let _=s.createBuffer(),A=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=i[v.id],_=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let M=0,C=_.length;M<C;M++){let N=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,y=N.length;S<y;S++){let I=N[S];if(f(I,M,S,A)===!0){let L=I.__offset,T=Array.isArray(I.value)?I.value:[I.value],P=0;for(let B=0;B<T.length;B++){let F=T[B],X=x(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,L+P,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):(F.toArray(I.__data,P),P+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,w,_,A){let M=v.value,C=w+"_"+_;if(A[C]===void 0)return typeof M=="number"||typeof M=="boolean"?A[C]=M:A[C]=M.clone(),!0;{let N=A[C];if(typeof M=="number"||typeof M=="boolean"){if(N!==M)return A[C]=M,!0}else if(N.equals(M)===!1)return N.copy(M),!0}return!1}function m(v){let w=v.uniforms,_=0,A=16;for(let C=0,N=w.length;C<N;C++){let S=Array.isArray(w[C])?w[C]:[w[C]];for(let y=0,I=S.length;y<I;y++){let L=S[y],T=Array.isArray(L.value)?L.value:[L.value];for(let P=0,B=T.length;P<B;P++){let F=T[P],X=x(F),U=_%A,Y=U%X.boundary,tt=U+Y;_+=Y,tt!==0&&A-tt<X.storage&&(_+=A-tt),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=X.storage}}}let M=_%A;return M>0&&(_+=A-M),v.__size=_,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function g(v){let w=v.target;w.removeEventListener("dispose",g);let _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Rs=class{constructor(t={}){let{canvas:e=Ap(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ce,this.toneMapping=mi,this.toneMappingExposure=1;let _=this,A=!1,M=0,C=0,N=null,S=-1,y=null,I=new be,L=new be,T=null,P=new Dt(0),B=0,F=e.width,X=e.height,U=1,Y=null,tt=null,st=new be(0,0,F,X),V=new be(0,0,F,X),nt=!1,H=new hr,q=!1,J=!1,K=new xe,ct=new xe,ut=new O,_t=new be,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Ot(){return N===null?U:1}let z=n;function le(R,G){return e.getContext(R,G)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Al}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),z===null){let G="webgl2";if(z=le(G,R),z===null)throw le(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Lt,Ut,Et,Yt,Mt,D,E,$,rt,at,it,It,gt,bt,jt,lt,wt,Nt,zt,St,Zt,Wt,he,k;function mt(){Lt=new Og(z),Lt.init(),Wt=new xv(z,Lt),Ut=new Ng(z,Lt,t,Wt),Et=new pv(z,Lt),Ut.reverseDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),Yt=new Hg(z),Mt=new ev,D=new gv(z,Lt,Et,Mt,Ut,Wt,Yt),E=new Fg(_),$=new zg(_),rt=new Zp(z),he=new Pg(z,rt),at=new kg(z,rt,Yt,he),it=new Wg(z,at,rt,Yt),zt=new Gg(z,Ut,D),lt=new Dg(Mt),It=new tv(_,E,$,Lt,Ut,he,lt),gt=new Mv(_,Mt),bt=new iv,jt=new lv(Lt),Nt=new Ig(_,E,$,Et,it,f,c),wt=new dv(_,it,Ut),k=new wv(z,Yt,Ut,Et),St=new Lg(z,Lt,Yt),Zt=new Vg(z,Lt,Yt),Yt.programs=It.programs,_.capabilities=Ut,_.extensions=Lt,_.properties=Mt,_.renderLists=bt,_.shadowMap=wt,_.state=Et,_.info=Yt}mt();let Q=new ul(_,z);this.xr=Q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=Lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(F,X,!1))},this.getSize=function(R){return R.set(F,X)},this.setSize=function(R,G,Z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,X=G,e.width=Math.floor(R*U),e.height=Math.floor(G*U),Z===!0&&(e.style.width=R+"px",e.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(F*U,X*U).floor()},this.setDrawingBufferSize=function(R,G,Z){F=R,X=G,U=Z,e.width=Math.floor(R*Z),e.height=Math.floor(G*Z),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(st)},this.setViewport=function(R,G,Z,j){R.isVector4?st.set(R.x,R.y,R.z,R.w):st.set(R,G,Z,j),Et.viewport(I.copy(st).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(V)},this.setScissor=function(R,G,Z,j){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,G,Z,j),Et.scissor(L.copy(V).multiplyScalar(U).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(R){Et.setScissorTest(nt=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){tt=R},this.getClearColor=function(R){return R.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(R=!0,G=!0,Z=!0){let j=0;if(R){let W=!1;if(N!==null){let ht=N.texture.format;W=ht===Nl||ht===Ll||ht===Pl}if(W){let ht=N.texture.type,vt=ht===Yn||ht===Bi||ht===cr||ht===Ts||ht===Rl||ht===Il,Tt=Nt.getClearColor(),At=Nt.getClearAlpha(),kt=Tt.r,Ht=Tt.g,Ct=Tt.b;vt?(m[0]=kt,m[1]=Ht,m[2]=Ct,m[3]=At,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=kt,x[1]=Ht,x[2]=Ct,x[3]=At,z.clearBufferiv(z.COLOR,0,x))}else j|=z.COLOR_BUFFER_BIT}G&&(j|=z.DEPTH_BUFFER_BIT),Z&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),bt.dispose(),jt.dispose(),Mt.dispose(),E.dispose(),$.dispose(),it.dispose(),he.dispose(),k.dispose(),It.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",wh),Q.removeEventListener("sessionend",Sh),Ei.stop()};function ot(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=Yt.autoReset,G=wt.enabled,Z=wt.autoUpdate,j=wt.needsUpdate,W=wt.type;mt(),Yt.autoReset=R,wt.enabled=G,wt.autoUpdate=Z,wt.needsUpdate=j,wt.type=W}function xt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Vt(R){let G=R.target;G.removeEventListener("dispose",Vt),_e(G)}function _e(R){Fe(R),Mt.remove(R)}function Fe(R){let G=Mt.get(R).programs;G!==void 0&&(G.forEach(function(Z){It.releaseProgram(Z)}),R.isShaderMaterial&&It.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,Z,j,W,ht){G===null&&(G=Bt);let vt=W.isMesh&&W.matrixWorld.determinant()<0,Tt=Ff(R,G,Z,j,W);Et.setMaterial(j,vt);let At=Z.index,kt=1;if(j.wireframe===!0){if(At=at.getWireframeAttribute(Z),At===void 0)return;kt=2}let Ht=Z.drawRange,Ct=Z.attributes.position,Qt=Ht.start*kt,ue=(Ht.start+Ht.count)*kt;ht!==null&&(Qt=Math.max(Qt,ht.start*kt),ue=Math.min(ue,(ht.start+ht.count)*kt)),At!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,At.count)):Ct!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,Ct.count));let fe=ue-Qt;if(fe<0||fe===1/0)return;he.setup(W,j,Tt,Z,At);let qe,te=St;if(At!==null&&(qe=rt.get(At),te=Zt,te.setIndex(qe)),W.isMesh)j.wireframe===!0?(Et.setLineWidth(j.wireframeLinewidth*Ot()),te.setMode(z.LINES)):te.setMode(z.TRIANGLES);else if(W.isLine){let Pt=j.linewidth;Pt===void 0&&(Pt=1),Et.setLineWidth(Pt*Ot()),W.isLineSegments?te.setMode(z.LINES):W.isLineLoop?te.setMode(z.LINE_LOOP):te.setMode(z.LINE_STRIP)}else W.isPoints?te.setMode(z.POINTS):W.isSprite&&te.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)te.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))te.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Pt=W._multiDrawStarts,Dn=W._multiDrawCounts,ee=W._multiDrawCount,cn=At?rt.get(At).bytesPerElement:1,Qi=Mt.get(j).currentProgram.getUniforms();for(let je=0;je<ee;je++)Qi.setValue(z,"_gl_DrawID",je),te.render(Pt[je]/cn,Dn[je])}else if(W.isInstancedMesh)te.renderInstances(Qt,fe,W.count);else if(Z.isInstancedBufferGeometry){let Pt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Dn=Math.min(Z.instanceCount,Pt);te.renderInstances(Qt,fe,Dn)}else te.render(Qt,fe)};function ie(R,G,Z){R.transparent===!0&&R.side===Ee&&R.forceSinglePass===!1?(R.side=Xe,R.needsUpdate=!0,Or(R,G,Z),R.side=xi,R.needsUpdate=!0,Or(R,G,Z),R.side=Ee):Or(R,G,Z)}this.compile=function(R,G,Z=null){Z===null&&(Z=R),p=jt.get(Z),p.init(G),w.push(p),Z.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==Z&&R.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let j=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ht=W.material;if(ht)if(Array.isArray(ht))for(let vt=0;vt<ht.length;vt++){let Tt=ht[vt];ie(Tt,Z,W),j.add(Tt)}else ie(ht,Z,W),j.add(ht)}),w.pop(),p=null,j},this.compileAsync=function(R,G,Z=null){let j=this.compile(R,G,Z);return new Promise(W=>{function ht(){if(j.forEach(function(vt){Mt.get(vt).currentProgram.isReady()&&j.delete(vt)}),j.size===0){W(R);return}setTimeout(ht,10)}Lt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let an=null;function Nn(R){an&&an(R)}function wh(){Ei.stop()}function Sh(){Ei.start()}let Ei=new id;Ei.setAnimationLoop(Nn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(R){an=R,Q.setAnimationLoop(R),R===null?Ei.stop():Ei.start()},Q.addEventListener("sessionstart",wh),Q.addEventListener("sessionend",Sh),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,G,N),p=jt.get(R,w.length),p.init(G),w.push(p),ct.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),H.setFromProjectionMatrix(ct),J=this.localClippingEnabled,q=lt.init(this.clippingPlanes,J),g=bt.get(R,v.length),g.init(),v.push(g),Q.enabled===!0&&Q.isPresenting===!0){let ht=_.xr.getDepthSensingMesh();ht!==null&&Ra(ht,G,-1/0,_.sortObjects)}Ra(R,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Y,tt),Rt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Rt&&Nt.addToRenderList(g,R),this.info.render.frame++,q===!0&&lt.beginShadows();let Z=p.state.shadowsArray;wt.render(Z,R,G),q===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,W=g.transmissive;if(p.setupLights(),G.isArrayCamera){let ht=G.cameras;if(W.length>0)for(let vt=0,Tt=ht.length;vt<Tt;vt++){let At=ht[vt];Th(j,W,R,At)}Rt&&Nt.render(R);for(let vt=0,Tt=ht.length;vt<Tt;vt++){let At=ht[vt];Eh(g,R,At,At.viewport)}}else W.length>0&&Th(j,W,R,G),Rt&&Nt.render(R),Eh(g,R,G);N!==null&&(D.updateMultisampleRenderTarget(N),D.updateRenderTargetMipmap(N)),R.isScene===!0&&R.onAfterRender(_,R,G),he.resetDefaultState(),S=-1,y=null,w.pop(),w.length>0?(p=w[w.length-1],q===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ra(R,G,Z,j){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||H.intersectsSprite(R)){j&&_t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ct);let vt=it.update(R),Tt=R.material;Tt.visible&&g.push(R,vt,Tt,Z,_t.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||H.intersectsObject(R))){let vt=it.update(R),Tt=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_t.copy(R.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),_t.copy(vt.boundingSphere.center)),_t.applyMatrix4(R.matrixWorld).applyMatrix4(ct)),Array.isArray(Tt)){let At=vt.groups;for(let kt=0,Ht=At.length;kt<Ht;kt++){let Ct=At[kt],Qt=Tt[Ct.materialIndex];Qt&&Qt.visible&&g.push(R,vt,Qt,Z,_t.z,Ct)}}else Tt.visible&&g.push(R,vt,Tt,Z,_t.z,null)}}let ht=R.children;for(let vt=0,Tt=ht.length;vt<Tt;vt++)Ra(ht[vt],G,Z,j)}function Eh(R,G,Z,j){let W=R.opaque,ht=R.transmissive,vt=R.transparent;p.setupLightsView(Z),q===!0&&lt.setGlobalState(_.clippingPlanes,Z),j&&Et.viewport(I.copy(j)),W.length>0&&zr(W,G,Z),ht.length>0&&zr(ht,G,Z),vt.length>0&&zr(vt,G,Z),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Th(R,G,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new $n(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?mr:Yn,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let ht=p.state.transmissionRenderTarget[j.id],vt=j.viewport||I;ht.setSize(vt.z,vt.w);let Tt=_.getRenderTarget();_.setRenderTarget(ht),_.getClearColor(P),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Rt&&Nt.render(Z);let At=_.toneMapping;_.toneMapping=mi;let kt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),q===!0&&lt.setGlobalState(_.clippingPlanes,j),zr(R,Z,j),D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Ct=0,Qt=G.length;Ct<Qt;Ct++){let ue=G[Ct],fe=ue.object,qe=ue.geometry,te=ue.material,Pt=ue.group;if(te.side===Ee&&fe.layers.test(j.layers)){let Dn=te.side;te.side=Xe,te.needsUpdate=!0,Ah(fe,Z,j,qe,te,Pt),te.side=Dn,te.needsUpdate=!0,Ht=!0}}Ht===!0&&(D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht))}_.setRenderTarget(Tt),_.setClearColor(P,B),kt!==void 0&&(j.viewport=kt),_.toneMapping=At}function zr(R,G,Z){let j=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ht=R.length;W<ht;W++){let vt=R[W],Tt=vt.object,At=vt.geometry,kt=j===null?vt.material:j,Ht=vt.group;Tt.layers.test(Z.layers)&&Ah(Tt,G,Z,At,kt,Ht)}}function Ah(R,G,Z,j,W,ht){R.onBeforeRender(_,G,Z,j,W,ht),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(_,G,Z,j,R,ht),W.transparent===!0&&W.side===Ee&&W.forceSinglePass===!1?(W.side=Xe,W.needsUpdate=!0,_.renderBufferDirect(Z,G,j,W,R,ht),W.side=xi,W.needsUpdate=!0,_.renderBufferDirect(Z,G,j,W,R,ht),W.side=Ee):_.renderBufferDirect(Z,G,j,W,R,ht),R.onAfterRender(_,G,Z,j,W,ht)}function Or(R,G,Z){G.isScene!==!0&&(G=Bt);let j=Mt.get(R),W=p.state.lights,ht=p.state.shadowsArray,vt=W.state.version,Tt=It.getParameters(R,W.state,ht,G,Z),At=It.getProgramCacheKey(Tt),kt=j.programs;j.environment=R.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(R.isMeshStandardMaterial?$:E).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,kt===void 0&&(R.addEventListener("dispose",Vt),kt=new Map,j.programs=kt);let Ht=kt.get(At);if(Ht!==void 0){if(j.currentProgram===Ht&&j.lightsStateVersion===vt)return Rh(R,Tt),Ht}else Tt.uniforms=It.getUniforms(R),R.onBeforeCompile(Tt,_),Ht=It.acquireProgram(Tt,At),kt.set(At,Ht),j.uniforms=Tt.uniforms;let Ct=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ct.clippingPlanes=lt.uniform),Rh(R,Tt),j.needsLights=Uf(R),j.lightsStateVersion=vt,j.needsLights&&(Ct.ambientLightColor.value=W.state.ambient,Ct.lightProbe.value=W.state.probe,Ct.directionalLights.value=W.state.directional,Ct.directionalLightShadows.value=W.state.directionalShadow,Ct.spotLights.value=W.state.spot,Ct.spotLightShadows.value=W.state.spotShadow,Ct.rectAreaLights.value=W.state.rectArea,Ct.ltc_1.value=W.state.rectAreaLTC1,Ct.ltc_2.value=W.state.rectAreaLTC2,Ct.pointLights.value=W.state.point,Ct.pointLightShadows.value=W.state.pointShadow,Ct.hemisphereLights.value=W.state.hemi,Ct.directionalShadowMap.value=W.state.directionalShadowMap,Ct.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ct.spotShadowMap.value=W.state.spotShadowMap,Ct.spotLightMatrix.value=W.state.spotLightMatrix,Ct.spotLightMap.value=W.state.spotLightMap,Ct.pointShadowMap.value=W.state.pointShadowMap,Ct.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Ht,j.uniformsList=null,Ht}function Ch(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Ms.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Rh(R,G){let Z=Mt.get(R);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function Ff(R,G,Z,j,W){G.isScene!==!0&&(G=Bt),D.resetTextureUnits();let ht=G.fog,vt=j.isMeshStandardMaterial?G.environment:null,Tt=N===null?_.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Fs,At=(j.isMeshStandardMaterial?$:E).get(j.envMap||vt),kt=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ht=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ct=!!Z.morphAttributes.position,Qt=!!Z.morphAttributes.normal,ue=!!Z.morphAttributes.color,fe=mi;j.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(fe=_.toneMapping);let qe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,te=qe!==void 0?qe.length:0,Pt=Mt.get(j),Dn=p.state.lights;if(q===!0&&(J===!0||R!==y)){let nn=R===y&&j.id===S;lt.setState(j,R,nn)}let ee=!1;j.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Dn.state.version||Pt.outputColorSpace!==Tt||W.isBatchedMesh&&Pt.batching===!1||!W.isBatchedMesh&&Pt.batching===!0||W.isBatchedMesh&&Pt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Pt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Pt.instancing===!1||!W.isInstancedMesh&&Pt.instancing===!0||W.isSkinnedMesh&&Pt.skinning===!1||!W.isSkinnedMesh&&Pt.skinning===!0||W.isInstancedMesh&&Pt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pt.instancingMorph===!1&&W.morphTexture!==null||Pt.envMap!==At||j.fog===!0&&Pt.fog!==ht||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==lt.numPlanes||Pt.numIntersection!==lt.numIntersection)||Pt.vertexAlphas!==kt||Pt.vertexTangents!==Ht||Pt.morphTargets!==Ct||Pt.morphNormals!==Qt||Pt.morphColors!==ue||Pt.toneMapping!==fe||Pt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Pt.__version=j.version);let cn=Pt.currentProgram;ee===!0&&(cn=Or(j,G,W));let Qi=!1,je=!1,Zs=!1,pe=cn.getUniforms(),yn=Pt.uniforms;if(Et.useProgram(cn.program)&&(Qi=!0,je=!0,Zs=!0),j.id!==S&&(S=j.id,je=!0),Qi||y!==R){Et.buffers.depth.getReversed()?(K.copy(R.projectionMatrix),Rp(K),Ip(K),pe.setValue(z,"projectionMatrix",K)):pe.setValue(z,"projectionMatrix",R.projectionMatrix),pe.setValue(z,"viewMatrix",R.matrixWorldInverse);let ri=pe.map.cameraPosition;ri!==void 0&&ri.setValue(z,ut.setFromMatrixPosition(R.matrixWorld)),Ut.logarithmicDepthBuffer&&pe.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&pe.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,je=!0,Zs=!0)}if(W.isSkinnedMesh){pe.setOptional(z,W,"bindMatrix"),pe.setOptional(z,W,"bindMatrixInverse");let nn=W.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),pe.setValue(z,"boneTexture",nn.boneTexture,D))}W.isBatchedMesh&&(pe.setOptional(z,W,"batchingTexture"),pe.setValue(z,"batchingTexture",W._matricesTexture,D),pe.setOptional(z,W,"batchingIdTexture"),pe.setValue(z,"batchingIdTexture",W._indirectTexture,D),pe.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&pe.setValue(z,"batchingColorTexture",W._colorsTexture,D));let js=Z.morphAttributes;if((js.position!==void 0||js.normal!==void 0||js.color!==void 0)&&zt.update(W,Z,cn),(je||Pt.receiveShadow!==W.receiveShadow)&&(Pt.receiveShadow=W.receiveShadow,pe.setValue(z,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(yn.envMap.value=At,yn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(yn.envMapIntensity.value=G.environmentIntensity),je&&(pe.setValue(z,"toneMappingExposure",_.toneMappingExposure),Pt.needsLights&&Bf(yn,Zs),ht&&j.fog===!0&&gt.refreshFogUniforms(yn,ht),gt.refreshMaterialUniforms(yn,j,U,X,p.state.transmissionRenderTarget[R.id]),Ms.upload(z,Ch(Pt),yn,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ms.upload(z,Ch(Pt),yn,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&pe.setValue(z,"center",W.center),pe.setValue(z,"modelViewMatrix",W.modelViewMatrix),pe.setValue(z,"normalMatrix",W.normalMatrix),pe.setValue(z,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let nn=j.uniformsGroups;for(let ri=0,oi=nn.length;ri<oi;ri++){let Ih=nn[ri];k.update(Ih,cn),k.bind(Ih,cn)}}return cn}function Bf(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Uf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(R,G,Z){Mt.get(R.texture).__webglTexture=G,Mt.get(R.depthTexture).__webglTexture=Z;let j=Mt.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||Lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){let Z=Mt.get(R);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,Z=0){N=R,M=G,C=Z;let j=!0,W=null,ht=!1,vt=!1;if(R){let At=Mt.get(R);if(At.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(z.FRAMEBUFFER,null),j=!1;else if(At.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(At.__hasExternalTextures)D.rebindTextures(R,Mt.get(R.texture).__webglTexture,Mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ct=R.depthTexture;if(At.__boundDepthTexture!==Ct){if(Ct!==null&&Mt.has(Ct)&&(R.width!==Ct.image.width||R.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}let kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(vt=!0);let Ht=Mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[G])?W=Ht[G][Z]:W=Ht[G],ht=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?W=Mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[Z]:W=Ht,I.copy(R.viewport),L.copy(R.scissor),T=R.scissorTest}else I.copy(st).multiplyScalar(U).floor(),L.copy(V).multiplyScalar(U).floor(),T=nt;if(Et.bindFramebuffer(z.FRAMEBUFFER,W)&&j&&Et.drawBuffers(R,W),Et.viewport(I),Et.scissor(L),Et.setScissorTest(T),ht){let At=Mt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,At.__webglTexture,Z)}else if(vt){let At=Mt.get(R.texture),kt=G||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.__webglTexture,Z||0,kt)}S=-1},this.readRenderTargetPixels=function(R,G,Z,j,W,ht,vt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(Tt=Tt[vt]),Tt){Et.bindFramebuffer(z.FRAMEBUFFER,Tt);try{let At=R.texture,kt=At.format,Ht=At.type;if(!Ut.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-j&&Z>=0&&Z<=R.height-W&&z.readPixels(G,Z,j,W,Wt.convert(kt),Wt.convert(Ht),ht)}finally{let At=N!==null?Mt.get(N).__webglFramebuffer:null;Et.bindFramebuffer(z.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(R,G,Z,j,W,ht,vt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(Tt=Tt[vt]),Tt){let At=R.texture,kt=At.format,Ht=At.type;if(!Ut.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-j&&Z>=0&&Z<=R.height-W){Et.bindFramebuffer(z.FRAMEBUFFER,Tt);let Ct=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ct),z.bufferData(z.PIXEL_PACK_BUFFER,ht.byteLength,z.STREAM_READ),z.readPixels(G,Z,j,W,Wt.convert(kt),Wt.convert(Ht),0);let Qt=N!==null?Mt.get(N).__webglFramebuffer:null;Et.bindFramebuffer(z.FRAMEBUFFER,Qt);let ue=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Cp(z,ue,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ct),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ht),z.deleteBuffer(Ct),z.deleteSync(ue),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,Z=0){R.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);let j=Math.pow(2,-Z),W=Math.floor(R.image.width*j),ht=Math.floor(R.image.height*j),vt=G!==null?G.x:0,Tt=G!==null?G.y:0;D.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,vt,Tt,W,ht),Et.unbindTexture()},this.copyTextureToTexture=function(R,G,Z=null,j=null,W=0){R.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],G=arguments[2],W=arguments[3]||0,Z=null);let ht,vt,Tt,At,kt,Ht,Ct,Qt,ue,fe=R.isCompressedTexture?R.mipmaps[W]:R.image;Z!==null?(ht=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,Tt=Z.isBox3?Z.max.z-Z.min.z:1,At=Z.min.x,kt=Z.min.y,Ht=Z.isBox3?Z.min.z:0):(ht=fe.width,vt=fe.height,Tt=fe.depth||1,At=0,kt=0,Ht=0),j!==null?(Ct=j.x,Qt=j.y,ue=j.z):(Ct=0,Qt=0,ue=0);let qe=Wt.convert(G.format),te=Wt.convert(G.type),Pt;G.isData3DTexture?(D.setTexture3D(G,0),Pt=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),Pt=z.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),Pt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let Dn=z.getParameter(z.UNPACK_ROW_LENGTH),ee=z.getParameter(z.UNPACK_IMAGE_HEIGHT),cn=z.getParameter(z.UNPACK_SKIP_PIXELS),Qi=z.getParameter(z.UNPACK_SKIP_ROWS),je=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,fe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,At),z.pixelStorei(z.UNPACK_SKIP_ROWS,kt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ht);let Zs=R.isDataArrayTexture||R.isData3DTexture,pe=G.isDataArrayTexture||G.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let yn=Mt.get(R),js=Mt.get(G),nn=Mt.get(yn.__renderTarget),ri=Mt.get(js.__renderTarget);Et.bindFramebuffer(z.READ_FRAMEBUFFER,nn.__webglFramebuffer),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let oi=0;oi<Tt;oi++)Zs&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.get(R).__webglTexture,W,Ht+oi),R.isDepthTexture?(pe&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.get(G).__webglTexture,W,ue+oi),z.blitFramebuffer(At,kt,ht,vt,Ct,Qt,ht,vt,z.DEPTH_BUFFER_BIT,z.NEAREST)):pe?z.copyTexSubImage3D(Pt,W,Ct,Qt,ue+oi,At,kt,ht,vt):z.copyTexSubImage2D(Pt,W,Ct,Qt,ue+oi,At,kt,ht,vt);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else pe?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Pt,W,Ct,Qt,ue,ht,vt,Tt,qe,te,fe.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Pt,W,Ct,Qt,ue,ht,vt,Tt,qe,fe.data):z.texSubImage3D(Pt,W,Ct,Qt,ue,ht,vt,Tt,qe,te,fe):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,W,Ct,Qt,ht,vt,qe,te,fe.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,W,Ct,Qt,fe.width,fe.height,qe,fe.data):z.texSubImage2D(z.TEXTURE_2D,W,Ct,Qt,ht,vt,qe,te,fe);z.pixelStorei(z.UNPACK_ROW_LENGTH,Dn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ee),z.pixelStorei(z.UNPACK_SKIP_PIXELS,cn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Qi),z.pixelStorei(z.UNPACK_SKIP_IMAGES,je),W===0&&G.generateMipmaps&&z.generateMipmap(Pt),Et.unbindTexture()},this.copyTextureToTexture3D=function(R,G,Z=null,j=null,W=0){return R.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,R=arguments[2],G=arguments[3],W=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,G,Z,j,W)},this.initRenderTarget=function(R){Mt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Et.unbindTexture()},this.resetState=function(){M=0,C=0,N=null,Et.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}},zo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Is=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},dl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Oe=new O,Oo=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},An=class extends En{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ps,er=new O,ms=new O,gs=new O,xs=new Ft,nr=new Ft,cd=new xe,ao=new O,ir=new O,co=new O,Ru=new Ft,rc=new Ft,Iu=new Ft,Zn=class extends Pe{constructor(t=new An){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dl(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Oo(n,3,0,!1)),ps.setAttribute("uv",new Oo(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new Ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),cd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;lo(ao.set(-.5,-.5,0),gs,o,ms,i,r),lo(ir.set(.5,-.5,0),gs,o,ms,i,r),lo(co.set(.5,.5,0),gs,o,ms,i,r),Ru.set(0,0),rc.set(1,0),Iu.set(1,1);let a=t.ray.intersectTriangle(ao,ir,co,!1,er);if(a===null&&(lo(ir.set(-.5,.5,0),gs,o,ms,i,r),rc.set(0,1),a=t.ray.intersectTriangle(ao,co,ir,!1,er),a===null))return;let c=t.ray.origin.distanceTo(er);c<t.near||c>t.far||e.push({distance:c,point:er.clone(),uv:Hn.getInterpolation(er,ao,ir,co,Ru,rc,Iu,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function lo(s,t,e,n,i,r){xs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(nr.x=r*xs.x-i*xs.y,nr.y=i*xs.x+r*xs.y):nr.copy(xs),s.copy(t),s.x+=nr.x,s.y+=nr.y,s.applyMatrix4(cd)}var ur=class extends En{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ko=new O,Vo=new O,Pu=new xe,sr=new lr,ho=new zi,oc=new O,Lu=new O,fl=class extends Pe{constructor(t=new Me,e=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ko.fromBufferAttribute(e,i-1),Vo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ko.distanceTo(Vo);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(i),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;Pu.copy(i).invert(),sr.copy(t.ray).applyMatrix4(Pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),v=h.getX(x+1),w=uo(this,t,sr,c,p,v);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=uo(this,t,sr,c,x,g);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=uo(this,t,sr,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=uo(this,t,sr,c,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uo(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(ko.fromBufferAttribute(o,i),Vo.fromBufferAttribute(o,r),e.distanceSqToSegment(ko,Vo,oc,Lu)>n)return;oc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(oc);if(!(c<t.near||c>t.far))return{distance:c,point:Lu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Nu=new O,Du=new O,Ho=class extends fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Nu.fromBufferAttribute(e,i),Du.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nu.distanceTo(Du);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Oi=class extends En{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fu=new xe,pl=new lr,fo=new zi,po=new O,Ps=class extends Pe{constructor(t=new Me,e=new Oi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(i),fo.radius+=r,t.ray.intersectsSphere(fo)===!1)return;Fu.copy(i).invert(),pl.copy(t.ray).applyMatrix4(Fu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);po.fromBufferAttribute(u,g),Bu(po,g,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)po.fromBufferAttribute(u,m),Bu(po,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bu(s,t,e,n,i,r,o){let a=pl.distanceSqToPoint(s);if(a<e){let c=new O;pl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Le=class extends Qe{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Go=class s extends Me{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ve(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new O,d=new Ft,f=new O,m=new O,x=new O,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let v=0;v<=e;v++){let w=n+v*h*i,_=Math.sin(w),A=Math.cos(w);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*_,u.y=t[M].y,u.z=t[M].x*A,o.push(u.x,u.y,u.z),d.x=v/e,d.y=M/(t.length-1),a.push(d.x,d.y);let C=c[3*M+0]*_,N=c[3*M+1],S=c[3*M+0]*A;l.push(C,N,S)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let _=w+v*t.length,A=_,M=_+t.length,C=_+t.length+1,N=_+1;r.push(A,M,N),r.push(C,N,M)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Wo=class s extends Me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,h=new Ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},dr=class s extends Me{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function v(){let _=new O,A=new O,M=0,C=(e-t)/n;for(let N=0;N<=r;N++){let S=[],y=N/r,I=y*(e-t)+t;for(let L=0;L<=i;L++){let T=L/i,P=T*c+a,B=Math.sin(P),F=Math.cos(P);A.x=I*B,A.y=-y*n+g,A.z=I*F,u.push(A.x,A.y,A.z),_.set(B,C,F).normalize(),d.push(_.x,_.y,_.z),f.push(T,1-y),S.push(m++)}x.push(S)}for(let N=0;N<i;N++)for(let S=0;S<r;S++){let y=x[S][N],I=x[S+1][N],L=x[S+1][N+1],T=x[S][N+1];(t>0||S!==0)&&(h.push(y,I,T),M+=3),(e>0||S!==r-1)&&(h.push(I,L,T),M+=3)}l.addGroup(p,M,0),p+=M}function w(_){let A=m,M=new Ft,C=new O,N=0,S=_===!0?t:e,y=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;let I=m;for(let L=0;L<=i;L++){let P=L/i*c+a,B=Math.cos(P),F=Math.sin(P);C.x=S*F,C.y=g*y,C.z=S*B,u.push(C.x,C.y,C.z),d.push(0,y,0),M.x=B*.5+.5,M.y=F*.5*y+.5,f.push(M.x,M.y),m++}for(let L=0;L<i;L++){let T=A+L,P=I+L;_===!0?h.push(P,P+1,T):h.push(P+1,P,T),N+=3}l.addGroup(p,N,_===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mo=new O,go=new O,ac=new O,xo=new Hn,qo=class extends Me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(So*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:p}=xo;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),xo.getNormal(ac),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let w=(v+1)%3,_=u[v],A=u[w],M=xo[h[v]],C=xo[h[w]],N=`${_}_${A}`,S=`${A}_${_}`;S in d&&d[S]?(ac.dot(d[S].normal)<=r&&(f.push(M.x,M.y,M.z),f.push(C.x,C.y,C.z)),d[S]=null):N in d||(d[N]={index0:l[v],index1:l[w],normal:ac.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:g}=d[m];mo.fromBufferAttribute(a,x),go.fromBufferAttribute(a,g),f.push(mo.x,mo.y,mo.z),f.push(go.x,go.y,go.z)}this.setAttribute("position",new ne(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Xo=class s extends Me{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/i,f=new O,m=new Ft;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let v=p+g,w=v,_=v+n+1,A=v+n+2,M=v+1;a.push(w,_,M),a.push(_,A,M)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var jn=class s extends Me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,d=new O,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],w=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let M=A/e;u.x=-t*Math.cos(i+M*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(i+M*r)*Math.sin(o+w*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(M+_,1-w),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let w=h[p][v+1],_=h[p][v],A=h[p+1][v],M=h[p+1][v+1];(p!==0||o>0)&&f.push(w,_,M),(p!==n-1||c<Math.PI)&&f.push(_,A,M)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ls=class s extends Me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new O,u=new O,d=new O;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,v=(i+1)*f+m;o.push(x,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var We=class extends En{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ku,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function vo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Sv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ns=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ml=class extends Ns{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:r=t,a=2*e-n;break;case Bh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fh:o=t,c=2*n-e;break;case Bh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,w=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+v*o[l+A]+w*o[c+A]+_*o[u+A];return r}},gl=class extends Ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},xl=class extends Ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},fn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vo(e,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vo(t.times,Array),values:vo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case Yc:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Sv(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Yc;var ki=class extends fn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Eo;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends fn{};vl.prototype.ValueTypeName="color";var yl=class extends fn{};yl.prototype.ValueTypeName="number";var _l=class extends Ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Sn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yo=class extends fn{InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends fn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Eo;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends fn{};bl.prototype.ValueTypeName="vector";var Ml=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Ev=new Ml,wl=class{constructor(t){this.manager=t!==void 0?t:Ev,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$o=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cc=new xe,Uu=new O,zu=new O,Sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var El=class extends Sl{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_i=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new El}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ds=class extends fr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Fl="\\[\\]\\.:\\/",Tv=new RegExp("["+Fl+"]","g"),Bl="[^"+Fl+"]",Av="[^"+Fl.replace("\\.","")+"]",Cv=/((?:WC+[\/:])*)/.source.replace("WC",Bl),Rv=/(WCOD+)?/.source.replace("WCOD",Av),Iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),Pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),Lv=new RegExp("^"+Cv+Rv+Iv+Pv+"$"),Nv=["material","materials","bones","map"],Tl=class{constructor(t,e,n){let i=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tv,"")}static parseTrackName(t){let e=Lv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Nv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Tl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Al);var hh={};Of(hh,{AABB:()=>me,ArrayCollisionMatrix:()=>_r,BODY_SLEEP_STATES:()=>va,BODY_TYPES:()=>xa,Body:()=>Xt,Box:()=>Mr,Broadphase:()=>ks,COLLISION_TYPES:()=>de,ConeTwistConstraint:()=>Yl,Constraint:()=>Hs,ContactEquation:()=>Mi,ContactMaterial:()=>Er,ConvexPolyhedron:()=>Xi,Cylinder:()=>th,DistanceConstraint:()=>$l,Equation:()=>si,EventTarget:()=>br,FrictionEquation:()=>Sr,GSSolver:()=>da,GridBroadphase:()=>Wl,Heightfield:()=>ih,HingeConstraint:()=>la,JacobianElement:()=>wr,LockConstraint:()=>Zl,Mat3:()=>ii,Material:()=>Tr,NaiveBroadphase:()=>aa,Narrowphase:()=>ma,ObjectCollisionMatrix:()=>Gl,Particle:()=>eh,Plane:()=>nh,PointToPointConstraint:()=>Gs,Pool:()=>fa,Quaternion:()=>Ne,RAY_MODES:()=>ya,Ray:()=>tn,RaycastResult:()=>wi,RaycastVehicle:()=>Jl,RigidVehicle:()=>Kl,RotationalEquation:()=>ni,RotationalMotorEquation:()=>ca,SAPBroadphase:()=>ql,SHAPE_TYPES:()=>Fd,SPHSystem:()=>Ql,Shape:()=>pt,Solver:()=>Ar,Sphere:()=>ua,SplitSolver:()=>ah,Spring:()=>jl,Transform:()=>Kt,Trimesh:()=>oh,Vec3:()=>b,Vec3Pool:()=>pa,WheelInfo:()=>ha,World:()=>lh});var Gl=class{constructor(){this.matrix={}}get(t,e){let{id:n}=t,{id:i}=e;if(i>n){let r=i;i=n,n=r}return`${n}-${i}`in this.matrix}set(t,e,n){let{id:i}=t,{id:r}=e;if(r>i){let o=r;r=i,i=o}n?this.matrix[`${i}-${r}`]=!0:delete this.matrix[`${i}-${r}`]}reset(){this.matrix={}}setNumObjects(t){}},ii=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new b);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new b);let n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],u=n[5],d=n[6],f=n[7],m=n[8],x=i[0],g=i[1],p=i[2],v=i[3],w=i[4],_=i[5],A=i[6],M=i[7],C=i[8];return r[0]=o*x+a*v+c*A,r[1]=o*g+a*w+c*M,r[2]=o*p+a*_+c*C,r[3]=l*x+h*v+u*A,r[4]=l*g+h*w+u*M,r[5]=l*p+h*_+u*C,r[6]=d*x+f*v+m*A,r[7]=d*g+f*w+m*M,r[8]=d*p+f*_+m*C,e}scale(t,e){e===void 0&&(e=new s);let n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new b);let n=3,i=4,r=[],o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3+4*0]=t.x,r[3+4*1]=t.y,r[3+4*2]=t.z;let c=3,l=c,h,u=4,d;do{if(o=l-c,r[o+i*o]===0){for(a=o+1;a<l;a++)if(r[o+i*a]!==0){h=u;do d=u-h,r[d+i*o]+=r[d+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<l;a++){let f=r[o+i*a]/r[o+i*o];h=u;do d=u-h,r[d+i*a]=d<=o?0:r[d+i*a]-r[d+i*o]*f;while(--h)}}while(--c);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="",e=",";for(let n=0;n<9;n++)t+=this.elements[n]+e;return t}reverse(t){t===void 0&&(t=new s);let e=3,n=6,i=Dv,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3+6*0]=1,i[3+6*1]=0,i[3+6*2]=0,i[4+6*0]=0,i[4+6*1]=1,i[4+6*2]=0,i[5+6*0]=0,i[5+6*1]=0,i[5+6*2]=1;let a=3,c=a,l,h=n,u;do{if(r=c-a,i[r+n*r]===0){for(o=r+1;o<c;o++)if(i[r+n*o]!==0){l=h;do u=h-l,i[u+n*r]+=i[u+n*o];while(--l);break}}if(i[r+n*r]!==0)for(o=r+1;o<c;o++){let d=i[r+n*o]/i[r+n*r];l=h;do u=h-l,i[u+n*o]=u<=r?0:i[u+n*o]-i[u+n*r]*d;while(--l)}}while(--a);r=2;do{o=r-1;do{let d=i[r+n*o]/i[r+n*r];l=n;do u=n-l,i[u+n*o]=i[u+n*o]-i[u+n*r]*d;while(--l)}while(o--)}while(--r);r=2;do{let d=1/i[r+n*r];l=n;do u=n-l,i[u+n*r]=i[u+n*r]*d;while(--l)}while(r--);r=2;do{o=2;do{if(u=i[e+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,u)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,c=i+i,l=e*o,h=e*a,u=e*c,d=n*a,f=n*c,m=i*c,x=r*o,g=r*a,p=r*c,v=this.elements;return v[3*0+0]=1-(d+m),v[3*0+1]=h-p,v[3*0+2]=u+g,v[3*1+0]=h+p,v[3*1+1]=1-(l+m),v[3*1+2]=f-x,v[3*2+0]=u-g,v[3*2+1]=f+x,v[3*2+2]=1-(l+d),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},Dv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],b=class s{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new s);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z;return e.x=a*r-c*i,e.y=c*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new ii([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new s),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=Fv,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let o=Bv;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(ld),ld.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};b.ZERO=new b(0,0,0);b.UNIT_X=new b(1,0,0);b.UNIT_Y=new b(0,1,0);b.UNIT_Z=new b(0,0,1);var Fv=new b,Bv=new b,ld=new b,me=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new b,this.upperBound=new b,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let c=1;c<t.length;c++){let l=t[c];a&&(a.vmult(l,hd),l=hd),l.x>o.x&&(o.x=l.x),l.x<r.x&&(r.x=l.x),l.y>o.y&&(o.y=l.y),l.y<r.y&&(r.y=l.y),l.z>o.z&&(o.z=l.z),l.z<r.z&&(r.z=l.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,c=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&c}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,c){let l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),r.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){let n=ud,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=ud,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,d=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(u,d)),m=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(u,d));return!(m<0||f>m)}},hd=new b,ud=[new b,new b,new b,new b,new b,new b,new b,new b],_r=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){let o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},br=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}},Ne=class s{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new b),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=Uv,i=zv;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+o*a+i*l-r*c,e.y=i*h+o*c+r*a-n*l,e.z=r*h+o*l+n*c-i*a,e.w=o*h-n*a-i*c-r*l,e}inverse(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new b);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*r-c*i,u=l*i+c*n-o*r,d=l*r+o*i-a*n,f=-o*n-a*i-c*r;return e.x=h*l+f*-o+u*-c-d*-a,e.y=u*l+f*-a+d*-o-h*-c,e.z=d*l+f*-c+h*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r,o=this.x,a=this.y,c=this.z,l=this.w;switch(e){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,r=0),n===void 0){let u=o*o,d=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*d-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*l-2*a*c,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="YXZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="ZXY"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="ZYX"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="YZX"?(this.x=c*o*a+r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a-c*l*h):i==="XZY"&&(this.x=c*o*a-r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a+c*l*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new s);let i=this.x,r=this.y,o=this.z,a=this.w,c=t.x,l=t.y,h=t.z,u=t.w,d,f,m,x,g;return f=i*c+r*l+o*h+a*u,f<0&&(f=-f,c=-c,l=-l,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),m=Math.sin(d),x=Math.sin((1-e)*d)/m,g=Math.sin(e*d)/m):(x=1-e,g=e),n.x=x*i+g*c,n.y=x*r+g*l,n.z=x*o+g*h,n.w=x*a+g*u,n}integrate(t,e,n,i){i===void 0&&(i=new s);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,c=this.x,l=this.y,h=this.z,u=this.w,d=e*.5;return i.x+=d*(r*u+o*h-a*l),i.y+=d*(o*u+a*c-r*h),i.z+=d*(a*u+r*l-o*c),i.w+=d*(-r*c-o*l-a*h),i}},Uv=new b,zv=new b,Fd={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},pt=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};pt.idCounter=0;pt.types=Fd;var Kt=class s{constructor(t){t===void 0&&(t={}),this.position=new b,this.quaternion=new Ne,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new b),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new b),n.vsub(t,i),e.conjugate(dd),dd.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new b),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new b),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new b),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},dd=new Ne,Xi=class s extends pt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:pt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new b;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;e[o[c]].vsub(e[o[l]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new b;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];s.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){let r=new b,o=new b;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,c,l){let h=new b,u=-1,d=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){h.copy(n.faceNormals[m]),r.vmult(h,h);let x=h.dot(o);x>d&&(d=x,u=m)}let f=[];for(let m=0;m<n.faces[u].length;m++){let x=n.vertices[n.faces[u][m]],g=new b;g.copy(x),r.vmult(g,g),i.vadd(g,g),f.push(g)}u>=0&&this.clipFaceAgainstHull(o,t,e,f,a,c,l)}findSeparatingAxis(t,e,n,i,r,o,a,c){let l=new b,h=new b,u=new b,d=new b,f=new b,m=new b,x=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let p=0;p!==g.uniqueAxes.length;p++){n.vmult(g.uniqueAxes[p],l);let v=g.testSepAxis(l,t,e,n,i,r);if(v===!1)return!1;v<x&&(x=v,o.copy(l))}else{let p=a?a.length:g.faces.length;for(let v=0;v<p;v++){let w=a?a[v]:v;l.copy(g.faceNormals[w]),n.vmult(l,l);let _=g.testSepAxis(l,t,e,n,i,r);if(_===!1)return!1;_<x&&(x=_,o.copy(l))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){r.vmult(t.uniqueAxes[p],h);let v=g.testSepAxis(h,t,e,n,i,r);if(v===!1)return!1;v<x&&(x=v,o.copy(h))}else{let p=c?c.length:t.faces.length;for(let v=0;v<p;v++){let w=c?c[v]:v;h.copy(t.faceNormals[w]),r.vmult(h,h);let _=g.testSepAxis(h,t,e,n,i,r);if(_===!1)return!1;_<x&&(x=_,o.copy(h))}}for(let p=0;p!==g.uniqueEdges.length;p++){n.vmult(g.uniqueEdges[p],d);for(let v=0;v!==t.uniqueEdges.length;v++)if(r.vmult(t.uniqueEdges[v],f),d.cross(f,m),!m.almostZero()){m.normalize();let w=g.testSepAxis(m,t,e,n,i,r);if(w===!1)return!1;w<x&&(x=w,o.copy(m))}}return i.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){let a=this;s.project(a,t,n,i,Ul),s.project(e,t,r,o,zl);let c=Ul[0],l=Ul[1],h=zl[0],u=zl[1];if(c<u||h<l)return!1;let d=c-u,f=h-l;return d<f?d:f}calculateLocalInertia(t,e){let n=new b,i=new b;this.computeLocalAABB(i,n);let r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){let c=new b,l=new b,h=new b,u=new b,d=new b,f=new b,m=new b,x=new b,g=this,p=[],v=i,w=p,_=-1,A=Number.MAX_VALUE;for(let y=0;y<g.faces.length;y++){c.copy(g.faceNormals[y]),n.vmult(c,c);let I=c.dot(t);I<A&&(A=I,_=y)}if(_<0)return;let M=g.faces[_];M.connectedFaces=[];for(let y=0;y<g.faces.length;y++)for(let I=0;I<g.faces[y].length;I++)M.indexOf(g.faces[y][I])!==-1&&y!==_&&M.connectedFaces.indexOf(y)===-1&&M.connectedFaces.push(y);let C=M.length;for(let y=0;y<C;y++){let I=g.vertices[M[y]],L=g.vertices[M[(y+1)%C]];I.vsub(L,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[_]),n.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(I),n.vmult(f,f),e.vadd(f,f);let T=M.connectedFaces[y];m.copy(this.faceNormals[T]);let P=this.getPlaneConstantOfFace(T);x.copy(m),n.vmult(x,x);let B=P-x.dot(e);for(this.clipFaceAgainstPlane(v,w,x,B);v.length;)v.shift();for(;w.length;)v.push(w.shift())}m.copy(this.faceNormals[_]);let N=this.getPlaneConstantOfFace(_);x.copy(m),n.vmult(x,x);let S=N-x.dot(e);for(let y=0;y<v.length;y++){let I=x.dot(v[y])+S;if(I<=r&&(console.log(`clamped: depth=${I} to minDist=${r}`),I=r),I<=o){let L=v[y];if(I<=1e-6){let T={point:L,normal:x,depth:I};a.push(T)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o,a=t.length;if(a<2)return e;let c=t[t.length-1],l=t[0];r=n.dot(c)+i;for(let h=0;h<a;h++){if(l=t[h],o=n.dot(l)+i,r<0)if(o<0){let u=new b;u.copy(l),e.push(u)}else{let u=new b;c.lerp(l,r/(r-o),u),e.push(u)}else if(o<0){let u=new b;c.lerp(l,r/(r-o),u),e.push(u),e.push(l)}c=l,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new b);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new b);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=this.vertices,o,a,c,l,h,u,d=new b;for(let f=0;f<r.length;f++){d.copy(r[f]),e.vmult(d,d),t.vadd(d,d);let m=d;(o===void 0||m.x<o)&&(o=m.x),(l===void 0||m.x>l)&&(l=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(c===void 0||m.z<c)&&(c=m.z),(u===void 0||m.z>u)&&(u=m.z)}n.set(o,a,c),i.set(l,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new b);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){let o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=i[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,r=null,o=new b;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=i[a],l=e[n[a][0]],h=new b;t.vsub(l,h);let u=c.dot(h),d=new b;o.vsub(l,d);let f=c.dot(d);if(u<0&&f>0||u>0&&f<0)return!1}return r?1:-1}static project(t,e,n,i,r){let o=t.vertices.length,a=kv,c=0,l=0,h=Vv,u=t.vertices;h.setZero(),Kt.vectorToLocalFrame(n,i,e,a),Kt.pointToLocalFrame(n,i,h,h);let d=h.dot(a);l=c=u[0].dot(a);for(let f=1;f<o;f++){let m=u[f].dot(a);m>c&&(c=m),m<l&&(l=m)}if(l-=d,c-=d,l>c){let f=l;l=c,c=f}r[0]=c,r[1]=l}},Ul=[],zl=[],Ov=new b,kv=new b,Vv=new b,Mr=class s extends pt{constructor(t){super({type:pt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=b,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new Xi({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new b),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)bi.set(r[o][0],r[o][1],r[o][2]),e.vmult(bi,bi),t.vadd(bi,bi),n(bi.x,bi.y,bi.z)}calculateWorldAABB(t,e,n,i){let r=this.halfExtents;Cn[0].set(r.x,r.y,r.z),Cn[1].set(-r.x,r.y,r.z),Cn[2].set(-r.x,-r.y,r.z),Cn[3].set(-r.x,-r.y,-r.z),Cn[4].set(r.x,-r.y,-r.z),Cn[5].set(r.x,r.y,-r.z),Cn[6].set(-r.x,r.y,-r.z),Cn[7].set(r.x,-r.y,r.z);let o=Cn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=Cn[a];e.vmult(c,c),t.vadd(c,c);let l=c.x,h=c.y,u=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),u>i.z&&(i.z=u),l<n.x&&(n.x=l),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},bi=new b,Cn=[new b,new b,new b,new b,new b,new b,new b,new b],xa={DYNAMIC:1,STATIC:2,KINEMATIC:4},va={AWAKE:0,SLEEPY:1,SLEEPING:2},Xt=class s extends br{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new b,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new b,this.previousPosition=new b,this.interpolatedPosition=new b,this.initPosition=new b,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new b,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new b,this.force=new b;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new b,this.quaternion=new Ne,this.initQuaternion=new Ne,this.previousQuaternion=new Ne,this.interpolatedQuaternion=new Ne,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new b,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new b,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new b,this.invInertia=new b,this.invInertiaWorld=new ii,this.invMassSolve=0,this.invInertiaSolve=new b,this.invInertiaWorldSolve=new ii,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new b(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new b(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new me,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new b,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&n>i?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new b),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new b),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new b),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new b),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new b,r=new Ne;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=Hv,o=Gv,a=this.quaternion,c=this.aabb,l=Wv;for(let h=0;h!==i;h++){let u=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=qv,i=Xv;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new b),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=$v;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new b),this.type!==s.DYNAMIC)return;let n=Zv,i=jv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new b),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=e,i=Jv;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=Kv;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new b),this.type!==s.DYNAMIC)return;let n=Qv,i=ty;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=ey;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Mr.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new b;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;i.x+=a.x*f*d.x,i.y+=a.y*f*d.y,i.z+=a.z*f*d.z;let m=u.elements,x=this.angularFactor,g=c.x*x.x,p=c.y*x.y,v=c.z*x.z;r.x+=t*(m[0]*g+m[1]*p+m[2]*v),r.y+=t*(m[3]*g+m[4]*p+m[5]*v),r.z+=t*(m[6]*g+m[7]*p+m[8]*v),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Xt.idCounter=0;Xt.COLLIDE_EVENT_NAME="collide";Xt.DYNAMIC=xa.DYNAMIC;Xt.STATIC=xa.STATIC;Xt.KINEMATIC=xa.KINEMATIC;Xt.AWAKE=va.AWAKE;Xt.SLEEPY=va.SLEEPY;Xt.SLEEPING=va.SLEEPING;Xt.wakeupEvent={type:"wakeup"};Xt.sleepyEvent={type:"sleepy"};Xt.sleepEvent={type:"sleep"};var Hv=new b,Gv=new Ne,Wv=new me,qv=new ii,Xv=new ii,Yv=new ii,$v=new b,Zv=new b,jv=new b,Jv=new b,Kv=new b,Qv=new b,ty=new b,ey=new b,ks=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!(!(t.collisionFilterGroup&e.collisionFilterMask)||!(e.collisionFilterGroup&t.collisionFilterMask)||(t.type&Xt.STATIC||t.sleepState===Xt.SLEEPING)&&(e.type&Xt.STATIC||e.sleepState===Xt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let r=ny;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=iy,i=sy,r=ry,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let c=i[a].id,l=r[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];t.push(i[l]),e.push(r[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new b;t.position.vsub(e.position,n);let i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},ny=new b;new b;new Ne;new b;var iy={keys:[]},sy=[],ry=[];new b;var Wl=class extends ks{constructor(t,e,n,i,r){t===void 0&&(t=new b(100,100,100)),e===void 0&&(e=new b(-100,-100,-100)),n===void 0&&(n=10),i===void 0&&(i=10),r===void 0&&(r=10),super(),this.nx=n,this.ny=i,this.nz=r,this.aabbMin=t,this.aabbMax=e;let o=this.nx*this.ny*this.nz;if(o<=0)throw"GridBroadphase: Each dimension's n must be >0";this.bins=[],this.binLengths=[],this.bins.length=o,this.binLengths.length=o;for(let a=0;a<o;a++)this.bins[a]=[],this.binLengths[a]=0}collisionPairs(t,e,n){let i=t.bodies.length,r=t.bodies,o=this.aabbMax,a=this.aabbMin,c=this.nx,l=this.ny,h=this.nz,u=l*h,d=h,f=1,m=o.x,x=o.y,g=o.z,p=a.x,v=a.y,w=a.z,_=c/(m-p),A=l/(x-v),M=h/(g-w),C=(m-p)/c,N=(x-v)/l,S=(g-w)/h,y=Math.sqrt(C*C+N*N+S*S)*.5,I=pt.types,L=I.SPHERE,T=I.PLANE;I.BOX,I.COMPOUND,I.CONVEXPOLYHEDRON;let P=this.bins,B=this.binLengths,F=this.bins.length;for(let Y=0;Y!==F;Y++)B[Y]=0;let X=Math.ceil;function U(Y,tt,st,V,nt,H,q){let J=(Y-p)*_|0,K=(tt-v)*A|0,ct=(st-w)*M|0,ut=X((V-p)*_),_t=X((nt-v)*A),Bt=X((H-w)*M);J<0?J=0:J>=c&&(J=c-1),K<0?K=0:K>=l&&(K=l-1),ct<0?ct=0:ct>=h&&(ct=h-1),ut<0?ut=0:ut>=c&&(ut=c-1),_t<0?_t=0:_t>=l&&(_t=l-1),Bt<0?Bt=0:Bt>=h&&(Bt=h-1),J*=u,K*=d,ct*=f,ut*=u,_t*=d,Bt*=f;for(let Rt=J;Rt<=ut;Rt+=u)for(let Ot=K;Ot<=_t;Ot+=d)for(let z=ct;z<=Bt;z+=f){let le=Rt+Ot+z;P[le][B[le]++]=q}}for(let Y=0;Y!==i;Y++){let tt=r[Y],st=tt.shapes[0];switch(st.type){case L:{let V=st,nt=tt.position.x,H=tt.position.y,q=tt.position.z,J=V.radius;U(nt-J,H-J,q-J,nt+J,H+J,q+J,tt);break}case T:{let V=st;V.worldNormalNeedsUpdate&&V.computeWorldNormal(tt.quaternion);let nt=V.worldNormal,H=p+C*.5-tt.position.x,q=v+N*.5-tt.position.y,J=w+S*.5-tt.position.z,K=oy;K.set(H,q,J);for(let ct=0,ut=0;ct!==c;ct++,ut+=u,K.y=q,K.x+=C)for(let _t=0,Bt=0;_t!==l;_t++,Bt+=d,K.z=J,K.y+=N)for(let Rt=0,Ot=0;Rt!==h;Rt++,Ot+=f,K.z+=S)if(K.dot(nt)<y){let z=ut+Bt+Ot;P[z][B[z]++]=tt}break}default:{tt.aabbNeedsUpdate&&tt.updateAABB(),U(tt.aabb.lowerBound.x,tt.aabb.lowerBound.y,tt.aabb.lowerBound.z,tt.aabb.upperBound.x,tt.aabb.upperBound.y,tt.aabb.upperBound.z,tt);break}}}for(let Y=0;Y!==F;Y++){let tt=B[Y];if(tt>1){let st=P[Y];for(let V=0;V!==tt;V++){let nt=st[V];for(let H=0;H!==V;H++){let q=st[H];this.needBroadphaseCollision(nt,q)&&this.intersectionTest(nt,q,e,n)}}}}this.makePairsUnique(e,n)}},oy=new b;new b;var aa=class extends ks{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,r=i.length,o,a;for(let c=0;c!==r;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},wi=class{constructor(){this.rayFromWorld=new b,this.rayToWorld=new b,this.hitNormalWorld=new b,this.hitPointWorld=new b,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}},Bd,Ud,zd,Od,kd,Vd,Hd,ya={CLOSEST:1,ANY:2,ALL:4};Bd=pt.types.SPHERE;Ud=pt.types.PLANE;zd=pt.types.BOX;Od=pt.types.CYLINDER;kd=pt.types.CONVEXPOLYHEDRON;Vd=pt.types.HEIGHTFIELD;Hd=pt.types.TRIMESH;var tn=class s{get[Bd](){return this._intersectSphere}get[Ud](){return this._intersectPlane}get[zd](){return this._intersectBox}get[Od](){return this._intersectConvex}get[kd](){return this._intersectConvex}get[Vd](){return this._intersectHeightfield}get[Hd](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new b),e===void 0&&(e=new b),this.from=t.clone(),this.to=e.clone(),this.direction=new b,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new wi,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new wi,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(fd),Ol.length=0,t.broadphase.aabbQuery(t,fd,Ol),this.intersectBodies(Ol),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||!(this.collisionFilterGroup&t.collisionFilterMask)||!(t.collisionFilterGroup&this.collisionFilterMask))return;let i=ay,r=cy;for(let o=0,a=t.shapes.length;o<a;o++){let c=t.shapes[o];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(c,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let r=this.from;if(Sy(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){let o=this.from,a=this.to,c=this.direction,l=new b(0,0,1);e.vmult(l,l);let h=new b;o.vsub(n,h);let u=h.dot(l);a.vsub(n,h);let d=h.dot(l);if(u*d>0||o.distanceTo(a)<u)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let m=new b,x=new b,g=new b;o.vsub(n,m);let p=-l.dot(m)/f;c.scale(p,x),o.vadd(x,g),this.reportIntersection(l,g,r,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;let o=ly;o.from.copy(this.from),o.to.copy(this.to),Kt.pointToLocalFrame(n,e,o.from,o.from),Kt.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=hy,c,l,h,u;c=l=0,h=u=t.data.length-1;let d=new me;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=c;f<h;f++)for(let m=l;m<u;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(f,m,!1),Kt.pointToWorldFrame(n,e,t.pillarOffset,Ko),this._intersectConvex(t.pillarConvex,e,Ko,i,r,pd),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),Kt.pointToWorldFrame(n,e,t.pillarOffset,Ko),this._intersectConvex(t.pillarConvex,e,Ko,i,r,pd)}}}_intersectSphere(t,e,n,i,r){let o=this.from,a=this.to,c=t.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,d=h**2-4*l*u,f=uy,m=dy;if(!(d<0))if(d===0)o.lerp(a,d,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1);else{let x=(-h-Math.sqrt(d))/(2*l),g=(-h+Math.sqrt(d))/(2*l);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){let a=fy,c=md,l=o&&o.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,m=this.from,x=this.to,g=m.distanceTo(x),p=l?l.length:h.length,v=this.result;for(let w=0;!v.shouldStop&&w<p;w++){let _=l?l[w]:w,A=h[_],M=d[_],C=e,N=n;c.copy(u[A[0]]),C.vmult(c,c),c.vadd(N,c),c.vsub(m,c),C.vmult(M,a);let S=f.dot(a);if(Math.abs(S)<this.precision)continue;let y=a.dot(c)/S;if(!(y<0)){f.scale(y,$e),$e.vadd(m,$e),pn.copy(u[A[0]]),C.vmult(pn,pn),N.vadd(pn,pn);for(let I=1;!v.shouldStop&&I<A.length-1;I++){Rn.copy(u[A[I]]),In.copy(u[A[I+1]]),C.vmult(Rn,Rn),C.vmult(In,In),N.vadd(Rn,Rn),N.vadd(In,In);let L=$e.distanceTo(m);!(s.pointInTriangle($e,pn,Rn,In)||s.pointInTriangle($e,Rn,pn,In))||L>g||this.reportIntersection(a,$e,r,i,_)}}}}_intersectTrimesh(t,e,n,i,r,o){let a=gy,c=My,l=wy,h=md,u=xy,d=vy,f=yy,m=by,x=_y,g=t.indices;t.vertices;let p=this.from,v=this.to,w=this.direction;l.position.copy(n),l.quaternion.copy(e),Kt.vectorToLocalFrame(n,e,w,u),Kt.pointToLocalFrame(n,e,p,d),Kt.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();let _=d.distanceSquared(f);t.tree.rayQuery(this,l,c);for(let A=0,M=c.length;!this.result.shouldStop&&A!==M;A++){let C=c[A];t.getNormal(C,a),t.getVertex(g[C*3],pn),pn.vsub(d,h);let N=u.dot(a),S=a.dot(h)/N;if(S<0)continue;u.scale(S,$e),$e.vadd(d,$e),t.getVertex(g[C*3+1],Rn),t.getVertex(g[C*3+2],In);let y=$e.distanceSquared(d);!(s.pointInTriangle($e,Rn,pn,In)||s.pointInTriangle($e,pn,Rn,In))||y>_||(Kt.vectorToWorldFrame(e,a,x),Kt.pointToWorldFrame(n,e,$e,m),this.reportIntersection(x,m,r,i,C))}c.length=0}reportIntersection(t,e,n,i,r){let o=this.from,a=this.to,c=o.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,l.set(o,a,t,e,n,i,c),l.hasHit=!0,this.callback(l);break;case s.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c));break;case s.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,qi),n.vsub(e,gr),t.vsub(e,kl);let r=qi.dot(qi),o=qi.dot(gr),a=qi.dot(kl),c=gr.dot(gr),l=gr.dot(kl),h,u;return(h=c*a-o*l)>=0&&(u=r*l-o*a)>=0&&h+u<r*c-o*o}};tn.CLOSEST=ya.CLOSEST;tn.ANY=ya.ANY;tn.ALL=ya.ALL;var fd=new me,Ol=[],gr=new b,kl=new b,ay=new b,cy=new Ne,$e=new b,pn=new b,Rn=new b,In=new b;new b;new wi;var pd={faceList:[0]},Ko=new b,ly=new tn,hy=[],uy=new b,dy=new b,fy=new b,py=new b,my=new b,md=new b,gy=new b,xy=new b,vy=new b,yy=new b,_y=new b,by=new b;new me;var My=[],wy=new Kt,qi=new b,Qo=new b;function Sy(s,t,e){e.vsub(s,qi);let n=qi.dot(t);return t.scale(n,Qo),Qo.vadd(s,Qo),e.distanceTo(Qo)}var ql=class s extends ks{static checkBounds(t,e,n){let i,r;n===0?(i=t.position.x,r=e.position.x):n===1?(i=t.position.y,r=e.position.y):n===2&&(i=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,c=i+o;return r-a<c}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,r=i.length,o=this.axisIndex,a,c;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let l=i[a];for(c=a+1;c<r;c++){let h=i[c];if(this.needBroadphaseCollision(l,h)){if(!s.checkBounds(l,h,o))break;this.intersectionTest(l,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let r=t[i];r.aabbNeedsUpdate&&r.updateAABB()}e===0?s.insertionSortX(t):e===1?s.insertionSortY(t):e===2&&s.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,r=0,o=0,a=this.axisList,c=a.length,l=1/c;for(let f=0;f!==c;f++){let m=a[f],x=m.position.x;t+=x,e+=x*x;let g=m.position.y;n+=g,i+=g*g;let p=m.position.z;r+=p,o+=p*p}let h=e-t*t*l,u=i-n*n*l,d=o-r*r*l;h>u?h>d?this.axisIndex=0:this.axisIndex=2:u>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,r="x";i===1&&(r="y"),i===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let c=o[a];c.aabbNeedsUpdate&&c.updateAABB(),c.aabb.overlaps(e)&&n.push(c)}return n}},Vs=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},Hs=class s{constructor(t,e,n){n===void 0&&(n={}),n=Vs.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Hs.idCounter=0;var wr=class{constructor(){this.spatial=new b,this.rotational=new b}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},si=class s{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new wr,this.jacobianElementB=new wr,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return r.scale(l,gd),a.scale(h,xd),n.invInertiaWorldSolve.vmult(o,vd),i.invInertiaWorldSolve.vmult(c,yd),t.multiplyVectors(gd,vd)+e.multiplyVectors(xd,yd)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=r+o;return a.vmult(t.rotational,ta),l+=ta.dot(t.rotational),c.vmult(e.rotational,ta),l+=ta.dot(e.rotational),l}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=Ey;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};si.idCounter=0;var gd=new b,xd=new b,vd=new b,yd=new b,ta=new b,Ey=new b,Mi=class extends si{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new b,this.rj=new b,this.ni=new b}computeB(t){let e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,c=Ty,l=Ay,h=i.velocity,u=i.angularVelocity;i.force,i.torque;let d=r.velocity,f=r.angularVelocity;r.force,r.torque;let m=Cy,x=this.jacobianElementA,g=this.jacobianElementB,p=this.ni;o.cross(p,c),a.cross(p,l),p.negate(x.spatial),c.negate(x.rotational),g.spatial.copy(p),g.rotational.copy(l),m.copy(r.position),m.vadd(a,m),m.vsub(i.position,m),m.vsub(o,m);let v=p.dot(m),w=this.restitution+1,_=w*d.dot(p)-w*h.dot(p)+f.dot(l)-u.dot(c),A=this.computeGiMf();return-v*e-_*n-t*A}getImpactVelocityAlongNormal(){let t=Ry,e=Iy,n=Py,i=Ly,r=Ny;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}},Ty=new b,Ay=new b,Cy=new b,Ry=new b,Iy=new b,Py=new b,Ly=new b,Ny=new b,Gs=class extends Hs{constructor(t,e,n,i,r){e===void 0&&(e=new b),i===void 0&&(i=new b),r===void 0&&(r=1e6),super(t,n),this.pivotA=e.clone(),this.pivotB=i.clone();let o=this.equationX=new Mi(t,n),a=this.equationY=new Mi(t,n),c=this.equationZ=new Mi(t,n);this.equations.push(o,a,c),o.minForce=a.minForce=c.minForce=-r,o.maxForce=a.maxForce=c.maxForce=r,o.ni.set(1,0,0),a.ni.set(0,1,0),c.ni.set(0,0,1)}update(){let t=this.bodyA,e=this.bodyB,n=this.equationX,i=this.equationY,r=this.equationZ;t.quaternion.vmult(this.pivotA,n.ri),e.quaternion.vmult(this.pivotB,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}},Xl=class extends si{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6;super(t,e,-i,i),this.axisA=n.axisA?n.axisA.clone():new b(1,0,0),this.axisB=n.axisB?n.axisB.clone():new b(0,1,0),this.angle=typeof n.angle<"u"?n.angle:0}computeB(t){let e=this.a,n=this.b,i=this.axisA,r=this.axisB,o=Dy,a=Fy,c=this.jacobianElementA,l=this.jacobianElementB;i.cross(r,o),r.cross(i,a),c.rotational.copy(a),l.rotational.copy(o);let h=Math.cos(this.angle)-i.dot(r),u=this.computeGW(),d=this.computeGiMf();return-h*e-u*n-t*d}},Dy=new b,Fy=new b,ni=class extends si{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6;super(t,e,-i,i),this.axisA=n.axisA?n.axisA.clone():new b(1,0,0),this.axisB=n.axisB?n.axisB.clone():new b(0,1,0),this.maxAngle=Math.PI/2}computeB(t){let e=this.a,n=this.b,i=this.axisA,r=this.axisB,o=By,a=Uy,c=this.jacobianElementA,l=this.jacobianElementB;i.cross(r,o),r.cross(i,a),c.rotational.copy(a),l.rotational.copy(o);let h=Math.cos(this.maxAngle)-i.dot(r),u=this.computeGW(),d=this.computeGiMf();return-h*e-u*n-t*d}},By=new b,Uy=new b,Yl=class extends Gs{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6,r=n.pivotA?n.pivotA.clone():new b,o=n.pivotB?n.pivotB.clone():new b;super(t,r,e,o,i),this.axisA=n.axisA?n.axisA.clone():new b,this.axisB=n.axisB?n.axisB.clone():new b,this.collideConnected=!!n.collideConnected,this.angle=typeof n.angle<"u"?n.angle:0;let a=this.coneEquation=new Xl(t,e,n),c=this.twistEquation=new ni(t,e,n);this.twistAngle=typeof n.twistAngle<"u"?n.twistAngle:0,a.maxForce=0,a.minForce=-i,c.maxForce=0,c.minForce=-i,this.equations.push(a,c)}update(){let t=this.bodyA,e=this.bodyB,n=this.coneEquation,i=this.twistEquation;super.update(),t.vectorToWorldFrame(this.axisA,n.axisA),e.vectorToWorldFrame(this.axisB,n.axisB),this.axisA.tangents(i.axisA,i.axisA),t.vectorToWorldFrame(i.axisA,i.axisA),this.axisB.tangents(i.axisB,i.axisB),e.vectorToWorldFrame(i.axisB,i.axisB),n.angle=this.angle,i.maxAngle=this.twistAngle}};new b;new b;var $l=class extends Hs{constructor(t,e,n,i){i===void 0&&(i=1e6),super(t,e),typeof n>"u"&&(n=t.position.distanceTo(e.position)),this.distance=n;let r=this.distanceEquation=new Mi(t,e);this.equations.push(r),r.minForce=-i,r.maxForce=i}update(){let t=this.bodyA,e=this.bodyB,n=this.distanceEquation,i=this.distance*.5,r=n.ni;e.position.vsub(t.position,r),r.normalize(),r.scale(i,n.ri),r.scale(-i,n.rj)}},Zl=class extends Gs{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6,r=new b,o=new b,a=new b;t.position.vadd(e.position,a),a.scale(.5,a),e.pointToLocalFrame(a,o),t.pointToLocalFrame(a,r),super(t,r,e,o,i),this.xA=t.vectorToLocalFrame(b.UNIT_X),this.xB=e.vectorToLocalFrame(b.UNIT_X),this.yA=t.vectorToLocalFrame(b.UNIT_Y),this.yB=e.vectorToLocalFrame(b.UNIT_Y),this.zA=t.vectorToLocalFrame(b.UNIT_Z),this.zB=e.vectorToLocalFrame(b.UNIT_Z);let c=this.rotationalEquation1=new ni(t,e,n),l=this.rotationalEquation2=new ni(t,e,n),h=this.rotationalEquation3=new ni(t,e,n);this.equations.push(c,l,h)}update(){let t=this.bodyA,e=this.bodyB;this.motorEquation;let n=this.rotationalEquation1,i=this.rotationalEquation2,r=this.rotationalEquation3;super.update(),t.vectorToWorldFrame(this.xA,n.axisA),e.vectorToWorldFrame(this.yB,n.axisB),t.vectorToWorldFrame(this.yA,i.axisA),e.vectorToWorldFrame(this.zB,i.axisB),t.vectorToWorldFrame(this.zA,r.axisA),e.vectorToWorldFrame(this.xB,r.axisB)}},zy=new b,Oy=new b,ca=class extends si{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,-n,n),this.axisA=new b,this.axisB=new b,this.targetVelocity=0}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.axisA,i=this.axisB,r=this.jacobianElementA,o=this.jacobianElementB;r.rotational.copy(n),i.negate(o.rotational);let a=this.computeGW()-this.targetVelocity,c=this.computeGiMf();return-a*e-t*c}},la=class extends Gs{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6,r=n.pivotA?n.pivotA.clone():new b,o=n.pivotB?n.pivotB.clone():new b;super(t,r,e,o,i),(this.axisA=n.axisA?n.axisA.clone():new b(1,0,0)).normalize(),(this.axisB=n.axisB?n.axisB.clone():new b(1,0,0)).normalize(),this.collideConnected=!!n.collideConnected;let l=this.rotationalEquation1=new ni(t,e,n),h=this.rotationalEquation2=new ni(t,e,n),u=this.motorEquation=new ca(t,e,i);u.enabled=!1,this.equations.push(l,h,u)}enableMotor(){this.motorEquation.enabled=!0}disableMotor(){this.motorEquation.enabled=!1}setMotorSpeed(t){this.motorEquation.targetVelocity=t}setMotorMaxForce(t){this.motorEquation.maxForce=t,this.motorEquation.minForce=-t}update(){let t=this.bodyA,e=this.bodyB,n=this.motorEquation,i=this.rotationalEquation1,r=this.rotationalEquation2,o=ky,a=Vy,c=this.axisA,l=this.axisB;super.update(),t.quaternion.vmult(c,o),e.quaternion.vmult(l,a),o.tangents(i.axisA,r.axisA),i.axisB.copy(a),r.axisB.copy(a),this.motorEquation.enabled&&(t.quaternion.vmult(this.axisA,n.axisA),e.quaternion.vmult(this.axisB,n.axisB))}},ky=new b,Vy=new b,Sr=class extends si{constructor(t,e,n){super(t,e,-n,n),this.ri=new b,this.rj=new b,this.t=new b}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=Hy,o=Gy,a=this.t;n.cross(a,r),i.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),r.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}},Hy=new b,Gy=new b,Er=class s{constructor(t,e,n){n=Vs.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Er.idCounter=0;var Tr=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Tr.idCounter=0;var jl=class{constructor(t,e,n){n===void 0&&(n={}),this.restLength=typeof n.restLength=="number"?n.restLength:1,this.stiffness=n.stiffness||100,this.damping=n.damping||1,this.bodyA=t,this.bodyB=e,this.localAnchorA=new b,this.localAnchorB=new b,n.localAnchorA&&this.localAnchorA.copy(n.localAnchorA),n.localAnchorB&&this.localAnchorB.copy(n.localAnchorB),n.worldAnchorA&&this.setWorldAnchorA(n.worldAnchorA),n.worldAnchorB&&this.setWorldAnchorB(n.worldAnchorB)}setWorldAnchorA(t){this.bodyA.pointToLocalFrame(t,this.localAnchorA)}setWorldAnchorB(t){this.bodyB.pointToLocalFrame(t,this.localAnchorB)}getWorldAnchorA(t){this.bodyA.pointToWorldFrame(this.localAnchorA,t)}getWorldAnchorB(t){this.bodyB.pointToWorldFrame(this.localAnchorB,t)}applyForce(){let t=this.stiffness,e=this.damping,n=this.restLength,i=this.bodyA,r=this.bodyB,o=Wy,a=qy,c=Xy,l=Yy,h=t_,u=$y,d=Zy,f=jy,m=Jy,x=Ky,g=Qy;this.getWorldAnchorA(u),this.getWorldAnchorB(d),u.vsub(i.position,f),d.vsub(r.position,m),d.vsub(u,o);let p=o.length();a.copy(o),a.normalize(),r.velocity.vsub(i.velocity,c),r.angularVelocity.cross(m,h),c.vadd(h,c),i.angularVelocity.cross(f,h),c.vsub(h,c),a.scale(-t*(p-n)-e*c.dot(a),l),i.force.vsub(l,i.force),r.force.vadd(l,r.force),f.cross(l,x),m.cross(l,g),i.torque.vsub(x,i.torque),r.torque.vadd(g,r.torque)}},Wy=new b,qy=new b,Xy=new b,Yy=new b,$y=new b,Zy=new b,jy=new b,Jy=new b,Ky=new b,Qy=new b,t_=new b,ha=class{constructor(t){t===void 0&&(t={}),t=Vs.defaults(t,{chassisConnectionPointLocal:new b,chassisConnectionPointWorld:new b,directionLocal:new b,directionWorld:new b,axleLocal:new b,axleWorld:new b,suspensionRestLength:1,suspensionMaxLength:2,radius:1,suspensionStiffness:100,dampingCompression:10,dampingRelaxation:10,frictionSlip:10.5,forwardAcceleration:1,sideAcceleration:1,steering:0,rotation:0,deltaRotation:0,rollInfluence:.01,maxSuspensionForce:Number.MAX_VALUE,isFrontWheel:!0,clippedInvContactDotSuspension:1,suspensionRelativeVelocity:0,suspensionForce:0,slipInfo:0,skidInfo:0,suspensionLength:0,maxSuspensionTravel:1,useCustomSlidingRotationalSpeed:!1,customSlidingRotationalSpeed:-.1}),this.maxSuspensionTravel=t.maxSuspensionTravel,this.customSlidingRotationalSpeed=t.customSlidingRotationalSpeed,this.useCustomSlidingRotationalSpeed=t.useCustomSlidingRotationalSpeed,this.sliding=!1,this.chassisConnectionPointLocal=t.chassisConnectionPointLocal.clone(),this.chassisConnectionPointWorld=t.chassisConnectionPointWorld.clone(),this.directionLocal=t.directionLocal.clone(),this.directionWorld=t.directionWorld.clone(),this.axleLocal=t.axleLocal.clone(),this.axleWorld=t.axleWorld.clone(),this.suspensionRestLength=t.suspensionRestLength,this.suspensionMaxLength=t.suspensionMaxLength,this.radius=t.radius,this.suspensionStiffness=t.suspensionStiffness,this.dampingCompression=t.dampingCompression,this.dampingRelaxation=t.dampingRelaxation,this.frictionSlip=t.frictionSlip,this.forwardAcceleration=t.forwardAcceleration,this.sideAcceleration=t.sideAcceleration,this.steering=0,this.rotation=0,this.deltaRotation=0,this.rollInfluence=t.rollInfluence,this.maxSuspensionForce=t.maxSuspensionForce,this.engineForce=0,this.brake=0,this.isFrontWheel=t.isFrontWheel,this.clippedInvContactDotSuspension=1,this.suspensionRelativeVelocity=0,this.suspensionForce=0,this.slipInfo=0,this.skidInfo=0,this.suspensionLength=0,this.sideImpulse=0,this.forwardImpulse=0,this.raycastResult=new wi,this.worldTransform=new Kt,this.isInContact=!1}updateWheel(t){let e=this.raycastResult;if(this.isInContact){let n=e.hitNormalWorld.dot(e.directionWorld);e.hitPointWorld.vsub(t.position,bd),t.getVelocityAtWorldPoint(bd,_d);let i=e.hitNormalWorld.dot(_d);if(n>=-.1)this.suspensionRelativeVelocity=0,this.clippedInvContactDotSuspension=1/.1;else{let r=-1/n;this.suspensionRelativeVelocity=i*r,this.clippedInvContactDotSuspension=r}}else e.suspensionLength=this.suspensionRestLength,this.suspensionRelativeVelocity=0,e.directionWorld.scale(-1,e.hitNormalWorld),this.clippedInvContactDotSuspension=1}},_d=new b,bd=new b,Jl=class{constructor(t){this.chassisBody=t.chassisBody,this.wheelInfos=[],this.sliding=!1,this.world=null,this.indexRightAxis=typeof t.indexRightAxis<"u"?t.indexRightAxis:2,this.indexForwardAxis=typeof t.indexForwardAxis<"u"?t.indexForwardAxis:0,this.indexUpAxis=typeof t.indexUpAxis<"u"?t.indexUpAxis:1,this.constraints=[],this.preStepCallback=()=>{},this.currentVehicleSpeedKmHour=0,this.numWheelsOnGround=0}addWheel(t){t===void 0&&(t={});let e=new ha(t),n=this.wheelInfos.length;return this.wheelInfos.push(e),n}setSteeringValue(t,e){let n=this.wheelInfos[e];n.steering=t}applyEngineForce(t,e){this.wheelInfos[e].engineForce=t}setBrake(t,e){this.wheelInfos[e].brake=t}addToWorld(t){t.addBody(this.chassisBody);let e=this;this.preStepCallback=()=>{e.updateVehicle(t.dt)},t.addEventListener("preStep",this.preStepCallback),this.world=t}getVehicleAxisWorld(t,e){e.set(t===0?1:0,t===1?1:0,t===2?1:0),this.chassisBody.vectorToWorldFrame(e,e)}updateVehicle(t){let e=this.wheelInfos,n=e.length,i=this.chassisBody;for(let u=0;u<n;u++)this.updateWheelTransform(u);this.currentVehicleSpeedKmHour=3.6*i.velocity.length();let r=new b;this.getVehicleAxisWorld(this.indexForwardAxis,r),r.dot(i.velocity)<0&&(this.currentVehicleSpeedKmHour*=-1);for(let u=0;u<n;u++)this.castRay(e[u]);this.updateSuspension(t);let o=new b,a=new b;for(let u=0;u<n;u++){let d=e[u],f=d.suspensionForce;f>d.maxSuspensionForce&&(f=d.maxSuspensionForce),d.raycastResult.hitNormalWorld.scale(f*t,o),d.raycastResult.hitPointWorld.vsub(i.position,a),i.applyImpulse(o,a)}this.updateFriction(t);let c=new b,l=new b,h=new b;for(let u=0;u<n;u++){let d=e[u];i.getVelocityAtWorldPoint(d.chassisConnectionPointWorld,h);let f=1;switch(this.indexUpAxis){case 1:f=-1;break}if(d.isInContact){this.getVehicleAxisWorld(this.indexForwardAxis,l);let m=l.dot(d.raycastResult.hitNormalWorld);d.raycastResult.hitNormalWorld.scale(m,c),l.vsub(c,l);let x=l.dot(h);d.deltaRotation=f*x*t/d.radius}(d.sliding||!d.isInContact)&&d.engineForce!==0&&d.useCustomSlidingRotationalSpeed&&(d.deltaRotation=(d.engineForce>0?1:-1)*d.customSlidingRotationalSpeed*t),Math.abs(d.brake)>Math.abs(d.engineForce)&&(d.deltaRotation=0),d.rotation+=d.deltaRotation,d.deltaRotation*=.99}}updateSuspension(t){let n=this.chassisBody.mass,i=this.wheelInfos,r=i.length;for(let o=0;o<r;o++){let a=i[o];if(a.isInContact){let c,l=a.suspensionRestLength,h=a.suspensionLength,u=l-h;c=a.suspensionStiffness*u*a.clippedInvContactDotSuspension;let d=a.suspensionRelativeVelocity,f;d<0?f=a.dampingCompression:f=a.dampingRelaxation,c-=f*d,a.suspensionForce=c*n,a.suspensionForce<0&&(a.suspensionForce=0)}else a.suspensionForce=0}}removeFromWorld(t){this.constraints,t.removeBody(this.chassisBody),t.removeEventListener("preStep",this.preStepCallback),this.world=null}castRay(t){let e=s_,n=r_;this.updateWheelTransformWorld(t);let i=this.chassisBody,r=-1,o=t.suspensionRestLength+t.radius;t.directionWorld.scale(o,e);let a=t.chassisConnectionPointWorld;a.vadd(e,n);let c=t.raycastResult;c.reset();let l=i.collisionResponse;i.collisionResponse=!1,this.world.rayTest(a,n,c),i.collisionResponse=l;let h=c.body;if(t.raycastResult.groundObject=0,h){r=c.distance,t.raycastResult.hitNormalWorld=c.hitNormalWorld,t.isInContact=!0;let u=c.distance;t.suspensionLength=u-t.radius;let d=t.suspensionRestLength-t.maxSuspensionTravel,f=t.suspensionRestLength+t.maxSuspensionTravel;t.suspensionLength<d&&(t.suspensionLength=d),t.suspensionLength>f&&(t.suspensionLength=f,t.raycastResult.reset());let m=t.raycastResult.hitNormalWorld.dot(t.directionWorld),x=new b;i.getVelocityAtWorldPoint(t.raycastResult.hitPointWorld,x);let g=t.raycastResult.hitNormalWorld.dot(x);if(m>=-.1)t.suspensionRelativeVelocity=0,t.clippedInvContactDotSuspension=1/.1;else{let p=-1/m;t.suspensionRelativeVelocity=g*p,t.clippedInvContactDotSuspension=p}}else t.suspensionLength=t.suspensionRestLength+0*t.maxSuspensionTravel,t.suspensionRelativeVelocity=0,t.directionWorld.scale(-1,t.raycastResult.hitNormalWorld),t.clippedInvContactDotSuspension=1;return r}updateWheelTransformWorld(t){t.isInContact=!1;let e=this.chassisBody;e.pointToWorldFrame(t.chassisConnectionPointLocal,t.chassisConnectionPointWorld),e.vectorToWorldFrame(t.directionLocal,t.directionWorld),e.vectorToWorldFrame(t.axleLocal,t.axleWorld)}updateWheelTransform(t){let e=e_,n=n_,i=i_,r=this.wheelInfos[t];this.updateWheelTransformWorld(r),r.directionLocal.scale(-1,e),n.copy(r.axleLocal),e.cross(n,i),i.normalize(),n.normalize();let o=r.steering,a=new Ne;a.setFromAxisAngle(e,o);let c=new Ne;c.setFromAxisAngle(n,r.rotation);let l=r.worldTransform.quaternion;this.chassisBody.quaternion.mult(a,l),l.mult(c,l),l.normalize();let h=r.worldTransform.position;h.copy(r.directionWorld),h.scale(r.suspensionLength,h),h.vadd(r.chassisConnectionPointWorld,h)}getWheelTransformWorld(t){return this.wheelInfos[t].worldTransform}updateFriction(t){let e=a_,n=this.wheelInfos,i=n.length,r=this.chassisBody,o=l_,a=c_;this.numWheelsOnGround=0;for(let h=0;h<i;h++){let u=n[h];u.raycastResult.body&&this.numWheelsOnGround++,u.sideImpulse=0,u.forwardImpulse=0,o[h]||(o[h]=new b),a[h]||(a[h]=new b)}for(let h=0;h<i;h++){let u=n[h],d=u.raycastResult.body;if(d){let f=a[h];this.getWheelTransformWorld(h).vectorToWorldFrame(o_[this.indexRightAxis],f);let x=u.raycastResult.hitNormalWorld,g=f.dot(x);x.scale(g,e),f.vsub(e,f),f.normalize(),x.cross(f,o[h]),o[h].normalize(),u.sideImpulse=M_(r,u.raycastResult.hitPointWorld,d,u.raycastResult.hitPointWorld,f),u.sideImpulse*=h_}}let c=1,l=.5;this.sliding=!1;for(let h=0;h<i;h++){let u=n[h],d=u.raycastResult.body,f=0;if(u.slipInfo=1,d){let x=u.brake?u.brake:0;f=p_(r,d,u.raycastResult.hitPointWorld,o[h],x),f+=u.engineForce*t;let g=x/f;u.slipInfo*=g}if(u.forwardImpulse=0,u.skidInfo=1,d){u.skidInfo=1;let m=u.suspensionForce*t*u.frictionSlip,g=m*m;u.forwardImpulse=f;let p=u.forwardImpulse*l/u.forwardAcceleration,v=u.sideImpulse*c/u.sideAcceleration,w=p*p+v*v;if(u.sliding=!1,w>g){this.sliding=!0,u.sliding=!0;let _=m/Math.sqrt(w);u.skidInfo*=_}}}if(this.sliding)for(let h=0;h<i;h++){let u=n[h];u.sideImpulse!==0&&u.skidInfo<1&&(u.forwardImpulse*=u.skidInfo,u.sideImpulse*=u.skidInfo)}for(let h=0;h<i;h++){let u=n[h],d=new b;if(u.raycastResult.hitPointWorld.vsub(r.position,d),u.forwardImpulse!==0){let f=new b;o[h].scale(u.forwardImpulse,f),r.applyImpulse(f,d)}if(u.sideImpulse!==0){let f=u.raycastResult.body,m=new b;u.raycastResult.hitPointWorld.vsub(f.position,m);let x=new b;a[h].scale(u.sideImpulse,x),r.vectorToLocalFrame(d,d),d["xyz"[this.indexUpAxis]]*=u.rollInfluence,r.vectorToWorldFrame(d,d),r.applyImpulse(x,d),x.scale(-1,x),f.applyImpulse(x,m)}}}};new b;new b;new b;var e_=new b,n_=new b,i_=new b;new tn;new b;var s_=new b,r_=new b,o_=[new b(1,0,0),new b(0,1,0),new b(0,0,1)],a_=new b,c_=[],l_=[],h_=1,u_=new b,d_=new b,f_=new b;function p_(s,t,e,n,i){let r=0,o=e,a=u_,c=d_,l=f_;s.getVelocityAtWorldPoint(o,a),t.getVelocityAtWorldPoint(o,c),a.vsub(c,l);let h=n.dot(l),u=Md(s,e,n),d=Md(t,e,n),m=1/(u+d);return r=-h*m,i<r&&(r=i),r<-i&&(r=-i),r}var m_=new b,g_=new b,x_=new b,v_=new b;function Md(s,t,e){let n=m_,i=g_,r=x_,o=v_;return t.vsub(s.position,n),n.cross(e,i),s.invInertiaWorld.vmult(i,o),o.cross(n,r),s.invMass+e.dot(r)}var y_=new b,__=new b,b_=new b;function M_(s,t,e,n,i){if(i.lengthSquared()>1.1)return 0;let o=y_,a=__,c=b_;s.getVelocityAtWorldPoint(t,o),e.getVelocityAtWorldPoint(n,a),o.vsub(a,c);let l=i.dot(c),h=.2,u=1/(s.invMass+e.invMass);return-h*l*u}var ua=class extends pt{constructor(t){if(super({type:pt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new b);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let c=o[a];n[c]=t[c]-r,i[c]=t[c]+r}}},Kl=class{constructor(t){t===void 0&&(t={}),this.wheelBodies=[],this.coordinateSystem=typeof t.coordinateSystem<"u"?t.coordinateSystem.clone():new b(1,2,3),t.chassisBody?this.chassisBody=t.chassisBody:this.chassisBody=new Xt({mass:1,shape:new Mr(new b(5,.5,2))}),this.constraints=[],this.wheelAxes=[],this.wheelForces=[]}addWheel(t){t===void 0&&(t={});let e;t.body?e=t.body:e=new Xt({mass:1,shape:new ua(1.2)}),this.wheelBodies.push(e),this.wheelForces.push(0);let n=typeof t.position<"u"?t.position.clone():new b,i=new b;this.chassisBody.pointToWorldFrame(n,i),e.position.set(i.x,i.y,i.z);let r=typeof t.axis<"u"?t.axis.clone():new b(0,0,1);this.wheelAxes.push(r);let o=new la(this.chassisBody,e,{pivotA:n,axisA:r,pivotB:b.ZERO,axisB:r,collideConnected:!1});return this.constraints.push(o),this.wheelBodies.length-1}setSteeringValue(t,e){let n=this.wheelAxes[e],i=Math.cos(t),r=Math.sin(t),o=n.x,a=n.z;this.constraints[e].axisA.set(-i*o+r*a,0,r*o+i*a)}setMotorSpeed(t,e){let n=this.constraints[e];n.enableMotor(),n.motorTargetVelocity=t}disableMotor(t){this.constraints[t].disableMotor()}setWheelForce(t,e){this.wheelForces[e]=t}applyWheelForce(t,e){let n=this.wheelAxes[e],i=this.wheelBodies[e],r=i.torque;n.scale(t,ea),i.vectorToWorldFrame(ea,ea),r.vadd(ea,r)}addToWorld(t){let e=this.constraints,n=this.wheelBodies.concat([this.chassisBody]);for(let i=0;i<n.length;i++)t.addBody(n[i]);for(let i=0;i<e.length;i++)t.addConstraint(e[i]);t.addEventListener("preStep",this._update.bind(this))}_update(){let t=this.wheelForces;for(let e=0;e<t.length;e++)this.applyWheelForce(t[e],e)}removeFromWorld(t){let e=this.constraints,n=this.wheelBodies.concat([this.chassisBody]);for(let i=0;i<n.length;i++)t.removeBody(n[i]);for(let i=0;i<e.length;i++)t.removeConstraint(e[i])}getWheelSpeed(t){let e=this.wheelAxes[t],i=this.wheelBodies[t].angularVelocity;return this.chassisBody.vectorToWorldFrame(e,wd),i.dot(wd)}},ea=new b,wd=new b,Ql=class{constructor(){this.particles=[],this.density=1,this.smoothingRadius=1,this.speedOfSound=1,this.viscosity=.01,this.eps=1e-6,this.pressures=[],this.densities=[],this.neighbors=[]}add(t){this.particles.push(t),this.neighbors.length<this.particles.length&&this.neighbors.push([])}remove(t){let e=this.particles.indexOf(t);e!==-1&&(this.particles.splice(e,1),this.neighbors.length>this.particles.length&&this.neighbors.pop())}getNeighbors(t,e){let n=this.particles.length,i=t.id,r=this.smoothingRadius*this.smoothingRadius,o=w_;for(let a=0;a!==n;a++){let c=this.particles[a];c.position.vsub(t.position,o),i!==c.id&&o.lengthSquared()<r&&e.push(c)}}update(){let t=this.particles.length,e=S_,n=this.speedOfSound,i=this.eps;for(let h=0;h!==t;h++){let u=this.particles[h],d=this.neighbors[h];d.length=0,this.getNeighbors(u,d),d.push(this.particles[h]);let f=d.length,m=0;for(let x=0;x!==f;x++){u.position.vsub(d[x].position,e);let g=e.length(),p=this.w(g);m+=d[x].mass*p}this.densities[h]=m,this.pressures[h]=n*n*(this.densities[h]-this.density)}let r=E_,o=T_,a=A_,c=C_,l=R_;for(let h=0;h!==t;h++){let u=this.particles[h];r.set(0,0,0),o.set(0,0,0);let d,f,m=this.neighbors[h],x=m.length;for(let g=0;g!==x;g++){let p=m[g];u.position.vsub(p.position,c);let v=c.length();d=-p.mass*(this.pressures[h]/(this.densities[h]*this.densities[h]+i)+this.pressures[g]/(this.densities[g]*this.densities[g]+i)),this.gradw(c,a),a.scale(d,a),r.vadd(a,r),p.velocity.vsub(u.velocity,l),l.scale(1/(1e-4+this.densities[h]*this.densities[g])*this.viscosity*p.mass,l),f=this.nablaw(v),l.scale(f,l),o.vadd(l,o)}o.scale(u.mass,o),r.scale(u.mass,r),u.force.vadd(o,u.force),u.force.vadd(r,u.force)}}w(t){let e=this.smoothingRadius;return 315/(64*Math.PI*e**9)*(e*e-t*t)**3}gradw(t,e){let n=t.length(),i=this.smoothingRadius;t.scale(945/(32*Math.PI*i**9)*(i*i-n*n)**2,e)}nablaw(t){let e=this.smoothingRadius;return 945/(32*Math.PI*e**9)*(e*e-t*t)*(7*t*t-3*e*e)}},w_=new b,S_=new b,E_=new b,T_=new b,A_=new b,C_=new b,R_=new b,th=class extends Xi{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=i,o=[],a=[],c=[],l=[],h=[],u=Math.cos,d=Math.sin;o.push(new b(-e*d(0),-n*.5,e*u(0))),l.push(0),o.push(new b(-t*d(0),n*.5,t*u(0))),h.push(1);for(let m=0;m<r;m++){let x=2*Math.PI/r*(m+1),g=2*Math.PI/r*(m+.5);m<r-1?(o.push(new b(-e*d(x),-n*.5,e*u(x))),l.push(2*m+2),o.push(new b(-t*d(x),n*.5,t*u(x))),h.push(2*m+3),c.push([2*m,2*m+1,2*m+3,2*m+2])):c.push([2*m,2*m+1,1,0]),(r%2===1||m<r/2)&&a.push(new b(-d(g),0,u(g)))}c.push(l),a.push(new b(0,1,0));let f=[];for(let m=0;m<h.length;m++)f.push(h[h.length-m-1]);c.push(f),super({vertices:o,faces:c,axes:a}),this.type=pt.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}},eh=class extends pt{constructor(){super({type:pt.types.PARTICLE})}calculateLocalInertia(t,e){return e===void 0&&(e=new b),e.set(0,0,0),e}volume(){return 0}updateBoundingSphereRadius(){this.boundingSphereRadius=0}calculateWorldAABB(t,e,n,i){n.copy(t),i.copy(t)}},nh=class extends pt{constructor(){super({type:pt.types.PLANE}),this.worldNormal=new b,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new b),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){Jn.set(0,0,1),e.vmult(Jn,Jn);let r=Number.MAX_VALUE;n.set(-r,-r,-r),i.set(r,r,r),Jn.x===1?i.x=t.x:Jn.x===-1&&(n.x=t.x),Jn.y===1?i.y=t.y:Jn.y===-1&&(n.y=t.y),Jn.z===1?i.z=t.z:Jn.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Jn=new b,ih=class extends pt{constructor(t,e){e===void 0&&(e={}),e=Vs.defaults(e,{maxValue:null,minValue:null,elementSize:1}),super({type:pt.types.HEIGHTFIELD}),this.data=t,this.maxValue=e.maxValue,this.minValue=e.minValue,this.elementSize=e.elementSize,e.minValue===null&&this.updateMinValue(),e.maxValue===null&&this.updateMaxValue(),this.cacheEnabled=!0,this.pillarConvex=new Xi,this.pillarOffset=new b,this.updateBoundingSphereRadius(),this._cachedPillars={}}update(){this._cachedPillars={}}updateMinValue(){let t=this.data,e=t[0][0];for(let n=0;n!==t.length;n++)for(let i=0;i!==t[n].length;i++){let r=t[n][i];r<e&&(e=r)}this.minValue=e}updateMaxValue(){let t=this.data,e=t[0][0];for(let n=0;n!==t.length;n++)for(let i=0;i!==t[n].length;i++){let r=t[n][i];r>e&&(e=r)}this.maxValue=e}setHeightValueAtIndex(t,e,n){let i=this.data;i[t][e]=n,this.clearCachedConvexTrianglePillar(t,e,!1),t>0&&(this.clearCachedConvexTrianglePillar(t-1,e,!0),this.clearCachedConvexTrianglePillar(t-1,e,!1)),e>0&&(this.clearCachedConvexTrianglePillar(t,e-1,!0),this.clearCachedConvexTrianglePillar(t,e-1,!1)),e>0&&t>0&&this.clearCachedConvexTrianglePillar(t-1,e-1,!0)}getRectMinMax(t,e,n,i,r){r===void 0&&(r=[]);let o=this.data,a=this.minValue;for(let c=t;c<=n;c++)for(let l=e;l<=i;l++){let h=o[c][l];h>a&&(a=h)}r[0]=this.minValue,r[1]=a}getIndexOfPosition(t,e,n,i){let r=this.elementSize,o=this.data,a=Math.floor(t/r),c=Math.floor(e/r);return n[0]=a,n[1]=c,i&&(a<0&&(a=0),c<0&&(c=0),a>=o.length-1&&(a=o.length-1),c>=o[0].length-1&&(c=o[0].length-1)),!(a<0||c<0||a>=o.length-1||c>=o[0].length-1)}getTriangleAt(t,e,n,i,r,o){let a=Sd;this.getIndexOfPosition(t,e,a,n);let c=a[0],l=a[1],h=this.data;n&&(c=Math.min(h.length-2,Math.max(0,c)),l=Math.min(h[0].length-2,Math.max(0,l)));let u=this.elementSize,d=(t/u-c)**2+(e/u-l)**2,f=(t/u-(c+1))**2+(e/u-(l+1))**2,m=d>f;return this.getTriangle(c,l,m,i,r,o),m}getNormalAt(t,e,n,i){let r=N_,o=D_,a=F_,c=B_,l=U_;this.getTriangleAt(t,e,n,r,o,a),o.vsub(r,c),a.vsub(r,l),c.cross(l,i),i.normalize()}getAabbAtIndex(t,e,n){let{lowerBound:i,upperBound:r}=n,o=this.data,a=this.elementSize;i.set(t*a,e*a,o[t][e]),r.set((t+1)*a,(e+1)*a,o[t+1][e+1])}getHeightAt(t,e,n){let i=this.data,r=I_,o=P_,a=L_,c=Sd;this.getIndexOfPosition(t,e,c,n);let l=c[0],h=c[1];n&&(l=Math.min(i.length-2,Math.max(0,l)),h=Math.min(i[0].length-2,Math.max(0,h)));let u=this.getTriangleAt(t,e,n,r,o,a);z_(t,e,r.x,r.y,o.x,o.y,a.x,a.y,Ed);let d=Ed;return u?i[l+1][h+1]*d.x+i[l][h+1]*d.y+i[l+1][h]*d.z:i[l][h]*d.x+i[l+1][h]*d.y+i[l][h+1]*d.z}getCacheConvexTrianglePillarKey(t,e,n){return`${t}_${e}_${n?1:0}`}getCachedConvexTrianglePillar(t,e,n){return this._cachedPillars[this.getCacheConvexTrianglePillarKey(t,e,n)]}setCachedConvexTrianglePillar(t,e,n,i,r){this._cachedPillars[this.getCacheConvexTrianglePillarKey(t,e,n)]={convex:i,offset:r}}clearCachedConvexTrianglePillar(t,e,n){delete this._cachedPillars[this.getCacheConvexTrianglePillarKey(t,e,n)]}getTriangle(t,e,n,i,r,o){let a=this.data,c=this.elementSize;n?(i.set((t+1)*c,(e+1)*c,a[t+1][e+1]),r.set(t*c,(e+1)*c,a[t][e+1]),o.set((t+1)*c,e*c,a[t+1][e])):(i.set(t*c,e*c,a[t][e]),r.set((t+1)*c,e*c,a[t+1][e]),o.set(t*c,(e+1)*c,a[t][e+1]))}getConvexTrianglePillar(t,e,n){let i=this.pillarConvex,r=this.pillarOffset;if(this.cacheEnabled){let u=this.getCachedConvexTrianglePillar(t,e,n);if(u){this.pillarConvex=u.convex,this.pillarOffset=u.offset;return}i=new Xi,r=new b,this.pillarConvex=i,this.pillarOffset=r}let o=this.data,a=this.elementSize,c=i.faces;i.vertices.length=6;for(let u=0;u<6;u++)i.vertices[u]||(i.vertices[u]=new b);c.length=5;for(let u=0;u<5;u++)c[u]||(c[u]=[]);let l=i.vertices,h=(Math.min(o[t][e],o[t+1][e],o[t][e+1],o[t+1][e+1])-this.minValue)/2+this.minValue;n?(r.set((t+.75)*a,(e+.75)*a,h),l[0].set(.25*a,.25*a,o[t+1][e+1]-h),l[1].set(-.75*a,.25*a,o[t][e+1]-h),l[2].set(.25*a,-.75*a,o[t+1][e]-h),l[3].set(.25*a,.25*a,-Math.abs(h)-1),l[4].set(-.75*a,.25*a,-Math.abs(h)-1),l[5].set(.25*a,-.75*a,-Math.abs(h)-1),c[0][0]=0,c[0][1]=1,c[0][2]=2,c[1][0]=5,c[1][1]=4,c[1][2]=3,c[2][0]=2,c[2][1]=5,c[2][2]=3,c[2][3]=0,c[3][0]=3,c[3][1]=4,c[3][2]=1,c[3][3]=0,c[4][0]=1,c[4][1]=4,c[4][2]=5,c[4][3]=2):(r.set((t+.25)*a,(e+.25)*a,h),l[0].set(-.25*a,-.25*a,o[t][e]-h),l[1].set(.75*a,-.25*a,o[t+1][e]-h),l[2].set(-.25*a,.75*a,o[t][e+1]-h),l[3].set(-.25*a,-.25*a,-Math.abs(h)-1),l[4].set(.75*a,-.25*a,-Math.abs(h)-1),l[5].set(-.25*a,.75*a,-Math.abs(h)-1),c[0][0]=0,c[0][1]=1,c[0][2]=2,c[1][0]=5,c[1][1]=4,c[1][2]=3,c[2][0]=0,c[2][1]=2,c[2][2]=5,c[2][3]=3,c[3][0]=1,c[3][1]=0,c[3][2]=3,c[3][3]=4,c[4][0]=4,c[4][1]=5,c[4][2]=2,c[4][3]=1),i.computeNormals(),i.computeEdges(),i.updateBoundingSphereRadius(),this.setCachedConvexTrianglePillar(t,e,n,i,r)}calculateLocalInertia(t,e){return e===void 0&&(e=new b),e.set(0,0,0),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){n.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE),i.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE)}updateBoundingSphereRadius(){let t=this.data,e=this.elementSize;this.boundingSphereRadius=new b(t.length*e,t[0].length*e,Math.max(Math.abs(this.maxValue),Math.abs(this.minValue))).length()}setHeightsFromImage(t,e){let{x:n,z:i,y:r}=e,o=document.createElement("canvas");o.width=t.width,o.height=t.height;let a=o.getContext("2d");a.drawImage(t,0,0);let c=a.getImageData(0,0,t.width,t.height),l=this.data;l.length=0,this.elementSize=Math.abs(n)/c.width;for(let h=0;h<c.height;h++){let u=[];for(let d=0;d<c.width;d++){let f=c.data[(h*c.height+d)*4],m=c.data[(h*c.height+d)*4+1],x=c.data[(h*c.height+d)*4+2],g=(f+m+x)/4/255*i;n<0?u.push(g):u.unshift(g)}r<0?l.unshift(u):l.push(u)}this.updateMaxValue(),this.updateMinValue(),this.update()}},Sd=[],Ed=new b,I_=new b,P_=new b,L_=new b,N_=new b,D_=new b,F_=new b,B_=new b,U_=new b;function z_(s,t,e,n,i,r,o,a,c){c.x=((r-a)*(s-o)+(o-i)*(t-a))/((r-a)*(e-o)+(o-i)*(n-a)),c.y=((a-n)*(s-o)+(e-o)*(t-a))/((r-a)*(e-o)+(o-i)*(n-a)),c.z=1-c.x-c.y}var sh=class s{constructor(t){t===void 0&&(t={}),this.root=t.root||null,this.aabb=t.aabb?t.aabb.clone():new me,this.data=[],this.children=[]}reset(){this.children.length=this.data.length=0}insert(t,e,n){n===void 0&&(n=0);let i=this.data;if(!this.aabb.contains(t))return!1;let r=this.children,o=this.maxDepth||this.root.maxDepth;if(n<o){let a=!1;r.length||(this.subdivide(),a=!0);for(let c=0;c!==8;c++)if(r[c].insert(t,e,n+1))return!0;a&&(r.length=0)}return i.push(e),!0}subdivide(){let t=this.aabb,e=t.lowerBound,n=t.upperBound,i=this.children;i.push(new s({aabb:new me({lowerBound:new b(0,0,0)})}),new s({aabb:new me({lowerBound:new b(1,0,0)})}),new s({aabb:new me({lowerBound:new b(1,1,0)})}),new s({aabb:new me({lowerBound:new b(1,1,1)})}),new s({aabb:new me({lowerBound:new b(0,1,1)})}),new s({aabb:new me({lowerBound:new b(0,0,1)})}),new s({aabb:new me({lowerBound:new b(1,0,1)})}),new s({aabb:new me({lowerBound:new b(0,1,0)})})),n.vsub(e,Hi),Hi.scale(.5,Hi);let r=this.root||this;for(let o=0;o!==8;o++){let a=i[o];a.root=r;let c=a.aabb.lowerBound;c.x*=Hi.x,c.y*=Hi.y,c.z*=Hi.z,c.vadd(e,c),c.vadd(Hi,a.aabb.upperBound)}}aabbQuery(t,e){this.data,this.children;let n=[this];for(;n.length;){let i=n.pop();i.aabb.overlaps(t)&&Array.prototype.push.apply(e,i.data),Array.prototype.push.apply(n,i.children)}return e}rayQuery(t,e,n){return t.getAABB(na),na.toLocalFrame(e,na),this.aabbQuery(na,n),n}removeEmptyNodes(){for(let t=this.children.length-1;t>=0;t--)this.children[t].removeEmptyNodes(),!this.children[t].children.length&&!this.children[t].data.length&&this.children.splice(t,1)}},rh=class extends sh{constructor(t,e){e===void 0&&(e={}),super({root:null,aabb:t}),this.maxDepth=typeof e.maxDepth<"u"?e.maxDepth:8}},Hi=new b,na=new me,oh=class s extends pt{constructor(t,e){super({type:pt.types.TRIMESH}),this.vertices=new Float32Array(t),this.indices=new Int16Array(e),this.normals=new Float32Array(e.length),this.aabb=new me,this.edges=null,this.scale=new b(1,1,1),this.tree=new rh,this.updateEdges(),this.updateNormals(),this.updateAABB(),this.updateBoundingSphereRadius(),this.updateTree()}updateTree(){let t=this.tree;t.reset(),t.aabb.copy(this.aabb);let e=this.scale;t.aabb.lowerBound.x*=1/e.x,t.aabb.lowerBound.y*=1/e.y,t.aabb.lowerBound.z*=1/e.z,t.aabb.upperBound.x*=1/e.x,t.aabb.upperBound.y*=1/e.y,t.aabb.upperBound.z*=1/e.z;let n=new me,i=new b,r=new b,o=new b,a=[i,r,o];for(let c=0;c<this.indices.length/3;c++){let l=c*3;this._getUnscaledVertex(this.indices[l],i),this._getUnscaledVertex(this.indices[l+1],r),this._getUnscaledVertex(this.indices[l+2],o),n.setFromPoints(a),t.insert(n,c)}t.removeEmptyNodes()}getTrianglesInAABB(t,e){ia.copy(t);let n=this.scale,i=n.x,r=n.y,o=n.z,a=ia.lowerBound,c=ia.upperBound;return a.x/=i,a.y/=r,a.z/=o,c.x/=i,c.y/=r,c.z/=o,this.tree.aabbQuery(ia,e)}setScale(t){let e=this.scale.x===this.scale.y&&this.scale.y===this.scale.z,n=t.x===t.y&&t.y===t.z;e&&n||this.updateNormals(),this.scale.copy(t),this.updateAABB(),this.updateBoundingSphereRadius()}updateNormals(){let t=O_,e=this.normals;for(let n=0;n<this.indices.length/3;n++){let i=n*3,r=this.indices[i],o=this.indices[i+1],a=this.indices[i+2];this.getVertex(r,Cd),this.getVertex(o,Rd),this.getVertex(a,Id),s.computeNormal(Rd,Cd,Id,t),e[i]=t.x,e[i+1]=t.y,e[i+2]=t.z}}updateEdges(){let t={},e=(i,r)=>{let o=i<r?`${i}_${r}`:`${r}_${i}`;t[o]=!0};for(let i=0;i<this.indices.length/3;i++){let r=i*3,o=this.indices[r],a=this.indices[r+1],c=this.indices[r+2];e(o,a),e(a,c),e(c,o)}let n=Object.keys(t);this.edges=new Int16Array(n.length*2);for(let i=0;i<n.length;i++){let r=n[i].split("_");this.edges[2*i]=parseInt(r[0],10),this.edges[2*i+1]=parseInt(r[1],10)}}getEdgeVertex(t,e,n){let i=this.edges[t*2+(e?1:0)];this.getVertex(i,n)}getEdgeVector(t,e){let n=k_,i=V_;this.getEdgeVertex(t,0,n),this.getEdgeVertex(t,1,i),i.vsub(n,e)}static computeNormal(t,e,n,i){e.vsub(t,Ad),n.vsub(e,Td),Td.cross(Ad,i),i.isZero()||i.normalize()}getVertex(t,e){let n=this.scale;return this._getUnscaledVertex(t,e),e.x*=n.x,e.y*=n.y,e.z*=n.z,e}_getUnscaledVertex(t,e){let n=t*3,i=this.vertices;return e.set(i[n],i[n+1],i[n+2])}getWorldVertex(t,e,n,i){return this.getVertex(t,i),Kt.pointToWorldFrame(e,n,i,i),i}getTriangleVertices(t,e,n,i){let r=t*3;this.getVertex(this.indices[r],e),this.getVertex(this.indices[r+1],n),this.getVertex(this.indices[r+2],i)}getNormal(t,e){let n=t*3;return e.set(this.normals[n],this.normals[n+1],this.normals[n+2])}calculateLocalInertia(t,e){this.computeLocalAABB(Gi);let n=Gi.upperBound.x-Gi.lowerBound.x,i=Gi.upperBound.y-Gi.lowerBound.y,r=Gi.upperBound.z-Gi.lowerBound.z;return e.set(1/12*t*(2*i*2*i+2*r*2*r),1/12*t*(2*n*2*n+2*r*2*r),1/12*t*(2*i*2*i+2*n*2*n))}computeLocalAABB(t){let e=t.lowerBound,n=t.upperBound,i=this.vertices.length;this.vertices;let r=H_;this.getVertex(0,r),e.copy(r),n.copy(r);for(let o=0;o!==i;o++)this.getVertex(o,r),r.x<e.x?e.x=r.x:r.x>n.x&&(n.x=r.x),r.y<e.y?e.y=r.y:r.y>n.y&&(n.y=r.y),r.z<e.z?e.z=r.z:r.z>n.z&&(n.z=r.z)}updateAABB(){this.computeLocalAABB(this.aabb)}updateBoundingSphereRadius(){let t=0,e=this.vertices,n=new b;for(let i=0,r=e.length/3;i!==r;i++){this.getVertex(i,n);let o=n.lengthSquared();o>t&&(t=o)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=G_,o=W_;r.position=t,r.quaternion=e,this.aabb.toWorldFrame(r,o),n.copy(o.lowerBound),i.copy(o.upperBound)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}static createTorus(t,e,n,i,r){t===void 0&&(t=1),e===void 0&&(e=.5),n===void 0&&(n=8),i===void 0&&(i=6),r===void 0&&(r=Math.PI*2);let o=[],a=[];for(let c=0;c<=n;c++)for(let l=0;l<=i;l++){let h=l/i*r,u=c/n*Math.PI*2,d=(t+e*Math.cos(u))*Math.cos(h),f=(t+e*Math.cos(u))*Math.sin(h),m=e*Math.sin(u);o.push(d,f,m)}for(let c=1;c<=n;c++)for(let l=1;l<=i;l++){let h=(i+1)*c+l-1,u=(i+1)*(c-1)+l-1,d=(i+1)*(c-1)+l,f=(i+1)*c+l;a.push(h,u,f),a.push(u,d,f)}return new s(o,a)}},O_=new b,ia=new me,k_=new b,V_=new b,Td=new b,Ad=new b,Cd=new b,Rd=new b,Id=new b,Gi=new me,H_=new b,G_=new Kt,W_=new me,Ar=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},da=class extends Ar{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=e.bodies,l=c.length,h=t,u,d,f,m,x,g;if(a!==0)for(let _=0;_!==l;_++)c[_].updateSolveMassProperties();let p=X_,v=Y_,w=q_;p.length=a,v.length=a,w.length=a;for(let _=0;_!==a;_++){let A=o[_];w[_]=0,v[_]=A.computeB(h),p[_]=1/A.computeC()}if(a!==0){for(let M=0;M!==l;M++){let C=c[M],N=C.vlambda,S=C.wlambda;N.set(0,0,0),S.set(0,0,0)}for(n=0;n!==i;n++){m=0;for(let M=0;M!==a;M++){let C=o[M];u=v[M],d=p[M],g=w[M],x=C.computeGWlambda(),f=d*(u-x-C.eps*g),g+f<C.minForce?f=C.minForce-g:g+f>C.maxForce&&(f=C.maxForce-g),w[M]+=f,m+=f>0?f:-f,C.addToWlambda(f)}if(m*m<r)break}for(let M=0;M!==l;M++){let C=c[M],N=C.velocity,S=C.angularVelocity;C.vlambda.vmul(C.linearFactor,C.vlambda),N.vadd(C.vlambda,N),C.wlambda.vmul(C.angularFactor,C.wlambda),S.vadd(C.wlambda,S)}let _=o.length,A=1/h;for(;_--;)o[_].multiplier=w[_]*A}return n}},q_=[],X_=[],Y_=[],ah=class extends Ar{constructor(t){for(super(),this.iterations=10,this.tolerance=1e-7,this.subsolver=t,this.nodes=[],this.nodePool=[];this.nodePool.length<128;)this.nodePool.push(this.createNode())}createNode(){return{body:null,children:[],eqs:[],visited:!1}}solve(t,e){let n=$_,i=this.nodePool,r=e.bodies,o=this.equations,a=o.length,c=r.length,l=this.subsolver;for(;i.length<c;)i.push(this.createNode());n.length=c;for(let m=0;m<c;m++)n[m]=i[m];for(let m=0;m!==c;m++){let x=n[m];x.body=r[m],x.children.length=0,x.eqs.length=0,x.visited=!1}for(let m=0;m!==a;m++){let x=o[m],g=r.indexOf(x.bi),p=r.indexOf(x.bj),v=n[g],w=n[p];v.children.push(w),v.eqs.push(x),w.children.push(v),w.eqs.push(x)}let h,u=0,d=Z_;l.tolerance=this.tolerance,l.iterations=this.iterations;let f=j_;for(;h=Gd(n);){d.length=0,f.bodies.length=0,K_(h,Q_,f.bodies,d);let m=d.length;d=d.sort(tb);for(let x=0;x!==m;x++)l.addEquation(d[x]);l.solve(t,f),l.removeAllEquations(),u++}return u}},$_=[],Z_=[],j_={bodies:[]},J_=Xt.STATIC;function Gd(s){let t=s.length;for(let e=0;e!==t;e++){let n=s[e];if(!n.visited&&!(n.body.type&J_))return n}return!1}var sa=[];function K_(s,t,e,n){for(sa.push(s),s.visited=!0,t(s,e,n);sa.length;){let i=sa.pop(),r;for(;r=Gd(i.children);)r.visited=!0,t(r,e,n),sa.push(r)}}function Q_(s,t,e){t.push(s.body);let n=s.eqs.length;for(let i=0;i!==n;i++){let r=s.eqs[i];e.includes(r)||e.push(r)}}function tb(s,t){return t.id-s.id}var fa=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},pa=class extends fa{constructor(){super(...arguments),this.type=b}constructObject(){return new b}},de={sphereSphere:pt.types.SPHERE,spherePlane:pt.types.SPHERE|pt.types.PLANE,boxBox:pt.types.BOX|pt.types.BOX,sphereBox:pt.types.SPHERE|pt.types.BOX,planeBox:pt.types.PLANE|pt.types.BOX,convexConvex:pt.types.CONVEXPOLYHEDRON,sphereConvex:pt.types.SPHERE|pt.types.CONVEXPOLYHEDRON,planeConvex:pt.types.PLANE|pt.types.CONVEXPOLYHEDRON,boxConvex:pt.types.BOX|pt.types.CONVEXPOLYHEDRON,sphereHeightfield:pt.types.SPHERE|pt.types.HEIGHTFIELD,boxHeightfield:pt.types.BOX|pt.types.HEIGHTFIELD,convexHeightfield:pt.types.CONVEXPOLYHEDRON|pt.types.HEIGHTFIELD,sphereParticle:pt.types.PARTICLE|pt.types.SPHERE,planeParticle:pt.types.PLANE|pt.types.PARTICLE,boxParticle:pt.types.BOX|pt.types.PARTICLE,convexParticle:pt.types.PARTICLE|pt.types.CONVEXPOLYHEDRON,cylinderCylinder:pt.types.CYLINDER,sphereCylinder:pt.types.SPHERE|pt.types.CYLINDER,planeCylinder:pt.types.PLANE|pt.types.CYLINDER,boxCylinder:pt.types.BOX|pt.types.CYLINDER,convexCylinder:pt.types.CONVEXPOLYHEDRON|pt.types.CYLINDER,heightfieldCylinder:pt.types.HEIGHTFIELD|pt.types.CYLINDER,particleCylinder:pt.types.PARTICLE|pt.types.CYLINDER,sphereTrimesh:pt.types.SPHERE|pt.types.TRIMESH,planeTrimesh:pt.types.PLANE|pt.types.TRIMESH},ma=class{get[de.sphereSphere](){return this.sphereSphere}get[de.spherePlane](){return this.spherePlane}get[de.boxBox](){return this.boxBox}get[de.sphereBox](){return this.sphereBox}get[de.planeBox](){return this.planeBox}get[de.convexConvex](){return this.convexConvex}get[de.sphereConvex](){return this.sphereConvex}get[de.planeConvex](){return this.planeConvex}get[de.boxConvex](){return this.boxConvex}get[de.sphereHeightfield](){return this.sphereHeightfield}get[de.boxHeightfield](){return this.boxHeightfield}get[de.convexHeightfield](){return this.convexHeightfield}get[de.sphereParticle](){return this.sphereParticle}get[de.planeParticle](){return this.planeParticle}get[de.boxParticle](){return this.boxParticle}get[de.convexParticle](){return this.convexParticle}get[de.cylinderCylinder](){return this.convexConvex}get[de.sphereCylinder](){return this.sphereConvex}get[de.planeCylinder](){return this.planeConvex}get[de.boxCylinder](){return this.boxConvex}get[de.convexCylinder](){return this.convexConvex}get[de.heightfieldCylinder](){return this.heightfieldCylinder}get[de.particleCylinder](){return this.particleCylinder}get[de.sphereTrimesh](){return this.sphereTrimesh}get[de.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new pa,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Mi(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||t.material,h=i.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=r.material||n.material,u=o.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(l=h.friction*u.friction),l>0){let d=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let m=this.frictionEquationPool,x=m.length?m.pop():new Sr(n,i,d*f),g=m.length?m.pop():new Sr(n,i,d*f);return x.bi=g.bi=n,x.bj=g.bj=i,x.minForce=g.minForce=-d*f,x.maxForce=g.maxForce=d*f,x.ri.copy(t.ri),x.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(x.t,g.t),x.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),g.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),x.enabled=g.enabled=t.enabled,e.push(x,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Wi.setZero(),zs.setZero(),Os.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Wi.vadd(e.ni,Wi),zs.vadd(e.ri,zs),Os.vadd(e.rj,Os)):(Wi.vsub(e.ni,Wi),zs.vadd(e.rj,zs),Os.vadd(e.ri,Os));let o=1/t;zs.scale(o,n.ri),Os.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Wi.normalize(),Wi.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let c=ib,l=sb,h=eb,u=nb;for(let d=0,f=t.length;d!==f;d++){let m=t[d],x=e[d],g=null;m.material&&x.material&&(g=n.getContactMaterial(m.material,x.material)||null);let p=m.type&Xt.KINEMATIC&&x.type&Xt.STATIC||m.type&Xt.STATIC&&x.type&Xt.KINEMATIC||m.type&Xt.KINEMATIC&&x.type&Xt.KINEMATIC;for(let v=0;v<m.shapes.length;v++){m.quaternion.mult(m.shapeOrientations[v],c),m.quaternion.vmult(m.shapeOffsets[v],h),h.vadd(m.position,h);let w=m.shapes[v];for(let _=0;_<x.shapes.length;_++){x.quaternion.mult(x.shapeOrientations[_],l),x.quaternion.vmult(x.shapeOffsets[_],u),u.vadd(x.position,u);let A=x.shapes[_];if(!(w.collisionFilterMask&A.collisionFilterGroup&&A.collisionFilterMask&w.collisionFilterGroup)||h.distanceTo(u)>w.boundingSphereRadius+A.boundingSphereRadius)continue;let M=null;w.material&&A.material&&(M=n.getContactMaterial(w.material,A.material)||null),this.currentContactMaterial=M||g||n.defaultContactMaterial;let C=w.type|A.type,N=this[C];if(N){let S=!1;w.type<A.type?S=N.call(this,w,A,h,u,c,l,m,x,w,A,p):S=N.call(this,A,w,u,h,l,c,x,m,w,A,p),S&&p&&(n.shapeOverlapKeeper.set(w.id,A.id),n.bodyOverlapKeeper.set(m.id,x.id))}}}}}sphereSphere(t,e,n,i,r,o,a,c,l,h,u){if(u)return n.distanceSquared(i)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,c,t,e,l,h);i.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(i,d.rj),d.rj.vsub(c.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,c,l,h,u){let d=this.createContactEquation(a,c,t,e,l,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(i,ra),d.ni.scale(d.ni.dot(ra),Pd),ra.vsub(Pd,d.rj),-ra.dot(d.ni)<=t.radius){if(u)return!0;let f=d.ri,m=d.rj;f.vadd(n,f),f.vsub(a.position,f),m.vadd(i,m),m.vsub(c.position,m),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,u)}sphereBox(t,e,n,i,r,o,a,c,l,h,u){let d=this.v3pool,f=Ib;n.vsub(i,oa),e.getSideNormals(f,o);let m=t.radius,x=!1,g=Lb,p=Nb,v=Db,w=null,_=0,A=0,M=0,C=null;for(let F=0,X=f.length;F!==X&&x===!1;F++){let U=Ab;U.copy(f[F]);let Y=U.length();U.normalize();let tt=oa.dot(U);if(tt<Y+m&&tt>0){let st=Cb,V=Rb;st.copy(f[(F+1)%3]),V.copy(f[(F+2)%3]);let nt=st.length(),H=V.length();st.normalize(),V.normalize();let q=oa.dot(st),J=oa.dot(V);if(q<nt&&q>-nt&&J<H&&J>-H){let K=Math.abs(tt-Y-m);if((C===null||K<C)&&(C=K,A=q,M=J,w=Y,g.copy(U),p.copy(st),v.copy(V),_++,u))return!0}}}if(_){x=!0;let F=this.createContactEquation(a,c,t,e,l,h);g.scale(-m,F.ri),F.ni.copy(g),F.ni.negate(F.ni),g.scale(w,g),p.scale(A,p),g.vadd(p,g),v.scale(M,v),g.vadd(v,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),F.rj.vadd(i,F.rj),F.rj.vsub(c.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}let N=d.get(),S=Pb;for(let F=0;F!==2&&!x;F++)for(let X=0;X!==2&&!x;X++)for(let U=0;U!==2&&!x;U++)if(N.set(0,0,0),F?N.vadd(f[0],N):N.vsub(f[0],N),X?N.vadd(f[1],N):N.vsub(f[1],N),U?N.vadd(f[2],N):N.vsub(f[2],N),i.vadd(N,S),S.vsub(n,S),S.lengthSquared()<m*m){if(u)return!0;x=!0;let Y=this.createContactEquation(a,c,t,e,l,h);Y.ri.copy(S),Y.ri.normalize(),Y.ni.copy(Y.ri),Y.ri.scale(m,Y.ri),Y.rj.copy(N),Y.ri.vadd(n,Y.ri),Y.ri.vsub(a.position,Y.ri),Y.rj.vadd(i,Y.rj),Y.rj.vsub(c.position,Y.rj),this.result.push(Y),this.createFrictionEquationsFromContact(Y,this.frictionResult)}d.release(N),N=null;let y=d.get(),I=d.get(),L=d.get(),T=d.get(),P=d.get(),B=f.length;for(let F=0;F!==B&&!x;F++)for(let X=0;X!==B&&!x;X++)if(F%3!==X%3){f[X].cross(f[F],y),y.normalize(),f[F].vadd(f[X],I),L.copy(n),L.vsub(I,L),L.vsub(i,L);let U=L.dot(y);y.scale(U,T);let Y=0;for(;Y===F%3||Y===X%3;)Y++;P.copy(n),P.vsub(T,P),P.vsub(I,P),P.vsub(i,P);let tt=Math.abs(U),st=P.length();if(tt<f[Y].length()&&st<m){if(u)return!0;x=!0;let V=this.createContactEquation(a,c,t,e,l,h);I.vadd(T,V.rj),V.rj.copy(V.rj),P.negate(V.ni),V.ni.normalize(),V.ri.copy(V.rj),V.ri.vadd(i,V.ri),V.ri.vsub(n,V.ri),V.ri.normalize(),V.ri.scale(m,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),V.rj.vadd(i,V.rj),V.rj.vsub(c.position,V.rj),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}}d.release(y,I,L,T,P)}planeBox(t,e,n,i,r,o,a,c,l,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,u)}convexConvex(t,e,n,i,r,o,a,c,l,h,u,d,f){let m=Zb;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,m,d,f)){let x=[],g=jb;t.clipAgainstHull(n,r,e,i,o,m,-100,100,x);let p=0;for(let v=0;v!==x.length;v++){if(u)return!0;let w=this.createContactEquation(a,c,t,e,l,h),_=w.ri,A=w.rj;m.negate(w.ni),x[v].normal.negate(g),g.scale(x[v].depth,g),x[v].point.vadd(g,_),A.copy(x[v].point),_.vsub(n,_),A.vsub(i,A),_.vadd(n,_),_.vsub(a.position,_),A.vadd(i,A),A.vsub(c.position,A),this.result.push(w),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(w,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,i,r,o,a,c,l,h,u){let d=this.v3pool;n.vsub(i,Fb);let f=e.faceNormals,m=e.faces,x=e.vertices,g=t.radius,p=!1;for(let v=0;v!==x.length;v++){let w=x[v],_=Ob;o.vmult(w,_),i.vadd(_,_);let A=zb;if(_.vsub(n,A),A.lengthSquared()<g*g){if(u)return!0;p=!0;let M=this.createContactEquation(a,c,t,e,l,h);M.ri.copy(A),M.ri.normalize(),M.ni.copy(M.ri),M.ri.scale(g,M.ri),_.vsub(i,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),M.rj.vadd(i,M.rj),M.rj.vsub(c.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult);return}}for(let v=0,w=m.length;v!==w&&p===!1;v++){let _=f[v],A=m[v],M=kb;o.vmult(_,M);let C=Vb;o.vmult(x[A[0]],C),C.vadd(i,C);let N=Hb;M.scale(-g,N),n.vadd(N,N);let S=Gb;N.vsub(C,S);let y=S.dot(M),I=Wb;if(n.vsub(C,I),y<0&&I.dot(M)>0){let L=[];for(let T=0,P=A.length;T!==P;T++){let B=d.get();o.vmult(x[A[T]],B),i.vadd(B,B),L.push(B)}if(Tb(L,M,n)){if(u)return!0;p=!0;let T=this.createContactEquation(a,c,t,e,l,h);M.scale(-g,T.ri),M.negate(T.ni);let P=d.get();M.scale(-y,P);let B=d.get();M.scale(-g,B),n.vsub(i,T.rj),T.rj.vadd(B,T.rj),T.rj.vadd(P,T.rj),T.rj.vadd(i,T.rj),T.rj.vsub(c.position,T.rj),T.ri.vadd(n,T.ri),T.ri.vsub(a.position,T.ri),d.release(P),d.release(B),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult);for(let F=0,X=L.length;F!==X;F++)d.release(L[F]);return}else for(let T=0;T!==A.length;T++){let P=d.get(),B=d.get();o.vmult(x[A[(T+1)%A.length]],P),o.vmult(x[A[(T+2)%A.length]],B),i.vadd(P,P),i.vadd(B,B);let F=Bb;B.vsub(P,F);let X=Ub;F.unit(X);let U=d.get(),Y=d.get();n.vsub(P,Y);let tt=Y.dot(X);X.scale(tt,U),U.vadd(P,U);let st=d.get();if(U.vsub(n,st),tt>0&&tt*tt<F.lengthSquared()&&st.lengthSquared()<g*g){if(u)return!0;let V=this.createContactEquation(a,c,t,e,l,h);U.vsub(i,V.rj),U.vsub(n,V.ni),V.ni.normalize(),V.ni.scale(g,V.ri),V.rj.vadd(i,V.rj),V.rj.vsub(c.position,V.rj),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult);for(let nt=0,H=L.length;nt!==H;nt++)d.release(L[nt]);d.release(P),d.release(B),d.release(U),d.release(st),d.release(Y);return}d.release(P),d.release(B),d.release(U),d.release(st),d.release(Y)}for(let T=0,P=L.length;T!==P;T++)d.release(L[T])}}}planeConvex(t,e,n,i,r,o,a,c,l,h,u){let d=qb,f=Xb;f.set(0,0,1),r.vmult(f,f);let m=0,x=Yb;for(let g=0;g!==e.vertices.length;g++)if(d.copy(e.vertices[g]),o.vmult(d,d),i.vadd(d,d),d.vsub(n,x),f.dot(x)<=0){if(u)return!0;let v=this.createContactEquation(a,c,t,e,l,h),w=$b;f.scale(f.dot(x),w),d.vsub(w,w),w.vsub(n,v.ri),v.ni.copy(f),d.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(c.position,v.rj),this.result.push(v),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}sphereHeightfield(t,e,n,i,r,o,a,c,l,h,u){let d=e.data,f=t.radius,m=e.elementSize,x=c1,g=a1;Kt.pointToLocalFrame(i,o,n,g);let p=Math.floor((g.x-f)/m)-1,v=Math.ceil((g.x+f)/m)+1,w=Math.floor((g.y-f)/m)-1,_=Math.ceil((g.y+f)/m)+1;if(v<0||_<0||p>d.length||w>d[0].length)return;p<0&&(p=0),v<0&&(v=0),w<0&&(w=0),_<0&&(_=0),p>=d.length&&(p=d.length-1),v>=d.length&&(v=d.length-1),_>=d[0].length&&(_=d[0].length-1),w>=d[0].length&&(w=d[0].length-1);let A=[];e.getRectMinMax(p,w,v,_,A);let M=A[0],C=A[1];if(g.z-f>C||g.z+f<M)return;let N=this.result;for(let S=p;S<v;S++)for(let y=w;y<_;y++){let I=N.length,L=!1;if(e.getConvexTrianglePillar(S,y,!1),Kt.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,u)),u&&L||(e.getConvexTrianglePillar(S,y,!0),Kt.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,u)),u&&L))return!0;if(N.length-I>2)return}}boxHeightfield(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}convexHeightfield(t,e,n,i,r,o,a,c,l,h,u){let d=e.data,f=e.elementSize,m=t.boundingSphereRadius,x=r1,g=o1,p=s1;Kt.pointToLocalFrame(i,o,n,p);let v=Math.floor((p.x-m)/f)-1,w=Math.ceil((p.x+m)/f)+1,_=Math.floor((p.y-m)/f)-1,A=Math.ceil((p.y+m)/f)+1;if(w<0||A<0||v>d.length||_>d[0].length)return;v<0&&(v=0),w<0&&(w=0),_<0&&(_=0),A<0&&(A=0),v>=d.length&&(v=d.length-1),w>=d.length&&(w=d.length-1),A>=d[0].length&&(A=d[0].length-1),_>=d[0].length&&(_=d[0].length-1);let M=[];e.getRectMinMax(v,_,w,A,M);let C=M[0],N=M[1];if(!(p.z-m>N||p.z+m<C))for(let S=v;S<w;S++)for(let y=_;y<A;y++){let I=!1;if(e.getConvexTrianglePillar(S,y,!1),Kt.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,u,g,null)),u&&I||(e.getConvexTrianglePillar(S,y,!0),Kt.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,u,g,null)),u&&I))return!0}}sphereParticle(t,e,n,i,r,o,a,c,l,h,u){let d=t1;if(d.set(0,0,1),i.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;let m=this.createContactEquation(c,a,e,t,l,h);d.normalize(),m.rj.copy(d),m.rj.scale(t.radius,m.rj),m.ni.copy(d),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,c,l,h,u){let d=Jb;d.set(0,0,1),a.quaternion.vmult(d,d);let f=Kb;if(i.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;let x=this.createContactEquation(c,a,e,t,l,h);x.ni.copy(d),x.ni.negate(x.ni),x.ri.set(0,0,0);let g=Qb;d.scale(d.dot(i),g),i.vsub(g,g),x.rj.copy(g),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}convexParticle(t,e,n,i,r,o,a,c,l,h,u){let d=-1,f=n1,m=i1,x=null,g=e1;if(g.copy(i),g.vsub(n,g),r.conjugate(Ld),Ld.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let p=0,v=t.faces.length;p!==v;p++){let w=[t.worldVertices[t.faces[p][0]]],_=t.worldFaceNormals[p];i.vsub(w[0],Nd);let A=-_.dot(Nd);if(x===null||Math.abs(A)<Math.abs(x)){if(u)return!0;x=A,d=p,f.copy(_)}}if(d!==-1){let p=this.createContactEquation(c,a,e,t,l,h);f.scale(x,m),m.vadd(i,m),m.vsub(n,m),p.rj.copy(m),f.negate(p.ni),p.ri.set(0,0,0);let v=p.ri,w=p.rj;v.vadd(i,v),v.vsub(c.position,v),w.vadd(n,w),w.vsub(a.position,w),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,c,l,h,u){return this.convexHeightfield(e,t,i,n,o,r,c,a,l,h,u)}particleCylinder(t,e,n,i,r,o,a,c,l,h,u){return this.convexParticle(e,t,i,n,o,r,c,a,l,h,u)}sphereTrimesh(t,e,n,i,r,o,a,c,l,h,u){let d=db,f=fb,m=pb,x=mb,g=gb,p=xb,v=bb,w=ub,_=lb,A=Mb;Kt.pointToLocalFrame(i,o,n,g);let M=t.radius;v.lowerBound.set(g.x-M,g.y-M,g.z-M),v.upperBound.set(g.x+M,g.y+M,g.z+M),e.getTrianglesInAABB(v,A);let C=hb,N=t.radius*t.radius;for(let T=0;T<A.length;T++)for(let P=0;P<3;P++)if(e.getVertex(e.indices[A[T]*3+P],C),C.vsub(g,_),_.lengthSquared()<=N){if(w.copy(C),Kt.pointToWorldFrame(i,o,w,C),C.vsub(n,_),u)return!0;let B=this.createContactEquation(a,c,t,e,l,h);B.ni.copy(_),B.ni.normalize(),B.ri.copy(B.ni),B.ri.scale(t.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),B.rj.copy(C),B.rj.vsub(c.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}for(let T=0;T<A.length;T++)for(let P=0;P<3;P++){e.getVertex(e.indices[A[T]*3+P],d),e.getVertex(e.indices[A[T]*3+(P+1)%3],f),f.vsub(d,m),g.vsub(f,p);let B=p.dot(m);g.vsub(d,p);let F=p.dot(m);if(F>0&&B<0&&(g.vsub(d,p),x.copy(m),x.normalize(),F=p.dot(x),x.scale(F,p),p.vadd(d,p),p.distanceTo(g)<t.radius)){if(u)return!0;let U=this.createContactEquation(a,c,t,e,l,h);p.vsub(g,U.ni),U.ni.normalize(),U.ni.scale(t.radius,U.ri),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),Kt.pointToWorldFrame(i,o,p,p),p.vsub(c.position,U.rj),Kt.vectorToWorldFrame(o,U.ni,U.ni),Kt.vectorToWorldFrame(o,U.ri,U.ri),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}}let S=vb,y=yb,I=_b,L=cb;for(let T=0,P=A.length;T!==P;T++){e.getTriangleVertices(A[T],S,y,I),e.getNormal(A[T],L),g.vsub(S,p);let B=p.dot(L);if(L.scale(B,p),g.vsub(p,p),B=p.distanceTo(g),tn.pointInTriangle(p,S,y,I)&&B<t.radius){if(u)return!0;let F=this.createContactEquation(a,c,t,e,l,h);p.vsub(g,F.ni),F.ni.normalize(),F.ni.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),Kt.pointToWorldFrame(i,o,p,p),p.vsub(c.position,F.rj),Kt.vectorToWorldFrame(o,F.ni,F.ni),Kt.vectorToWorldFrame(o,F.ri,F.ri),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}}A.length=0}planeTrimesh(t,e,n,i,r,o,a,c,l,h,u){let d=new b,f=rb;f.set(0,0,1),r.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,d);let x=new b;x.copy(d),Kt.pointToWorldFrame(i,o,x,d);let g=ob;if(d.vsub(n,g),f.dot(g)<=0){if(u)return!0;let v=this.createContactEquation(a,c,t,e,l,h);v.ni.copy(f);let w=ab;f.scale(g.dot(f),w),d.vsub(w,w),v.ri.copy(w),v.ri.vsub(a.position,v.ri),v.rj.copy(d),v.rj.vsub(c.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},Wi=new b,zs=new b,Os=new b,eb=new b,nb=new b,ib=new Ne,sb=new Ne,rb=new b,ob=new b,ab=new b,cb=new b,lb=new b;new b;var hb=new b,ub=new b,db=new b,fb=new b,pb=new b,mb=new b,gb=new b,xb=new b,vb=new b,yb=new b,_b=new b,bb=new me,Mb=[],ra=new b,Pd=new b,wb=new b,Sb=new b,Eb=new b;function Tb(s,t,e){let n=null,i=s.length;for(let r=0;r!==i;r++){let o=s[r],a=wb;s[(r+1)%i].vsub(o,a);let c=Sb;a.cross(t,c);let l=Eb;e.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var oa=new b,Ab=new b,Cb=new b,Rb=new b,Ib=[new b,new b,new b,new b,new b,new b],Pb=new b,Lb=new b,Nb=new b,Db=new b,Fb=new b,Bb=new b,Ub=new b,zb=new b,Ob=new b,kb=new b,Vb=new b,Hb=new b,Gb=new b,Wb=new b;new b;new b;var qb=new b,Xb=new b,Yb=new b,$b=new b,Zb=new b,jb=new b,Jb=new b,Kb=new b,Qb=new b,t1=new b,Ld=new Ne,e1=new b;new b;var n1=new b,Nd=new b,i1=new b,s1=new b,r1=new b,o1=[0],a1=new b,c1=new b,ga=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,r=n.length,o=i.length,a=0;for(let c=0;c<r;c++){let l=!1,h=n[c];for(;h>i[a];)a++;l=h===i[a],l||Dd(t,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||Dd(e,h)}}};function Dd(s,t){s.push((t&4294901760)>>16,t&65535)}var Vl=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,ch=class{constructor(){this.data={keys:[]}}get(t,e){let n=Vl(t,e);return this.data[n]}set(t,e,n){let i=Vl(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=Vl(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},lh=class extends br{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new b,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new b,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new aa,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new da,this.constraints=[],this.narrowphase=new ma(this),this.collisionMatrix=new _r,this.collisionMatrixPrevious=new _r,this.bodyOverlapKeeper=new ga,this.shapeOverlapKeeper=new ga,this.contactmaterials=[],this.contactMaterialTable=new ch,this.defaultMaterial=new Tr("default"),this.defaultContactMaterial=new Er(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof wi?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=tn.ALL,n.from=t,n.to=e,n.callback=i,Hl.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=tn.ANY,n.from=t,n.to=e,n.result=i,Hl.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=tn.CLOSEST,n.from=t,n.to=e,n.result=i,Hl.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Xt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let r=0;r<i.length;r++){let o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Re.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Re.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Re.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=f1,i=p1,r=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,u=Xt.DYNAMIC,d=-1/0,f=this.constraints,m=d1;c.length();let x=c.x,g=c.y,p=c.z,v=0;for(l&&(d=Re.now()),v=0;v!==r;v++){let T=o[v];if(T.type===u){let P=T.force,B=T.mass;P.x+=B*x,P.y+=B*g,P.z+=B*p}}for(let T=0,P=this.subsystems.length;T!==P;T++)this.subsystems[T].update();l&&(d=Re.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=Re.now()-d);let w=f.length;for(v=0;v!==w;v++){let T=f[v];if(!T.collideConnected)for(let P=n.length-1;P>=0;P-=1)(T.bodyA===n[P]&&T.bodyB===i[P]||T.bodyB===n[P]&&T.bodyA===i[P])&&(n.splice(P,1),i.splice(P,1))}this.collisionMatrixTick(),l&&(d=Re.now());let _=u1,A=e.length;for(v=0;v!==A;v++)_.push(e[v]);e.length=0;let M=this.frictionEquations.length;for(v=0;v!==M;v++)m.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,_,this.frictionEquations,m),l&&(h.narrowphase=Re.now()-d),l&&(d=Re.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let C=e.length;for(let T=0;T!==C;T++){let P=e[T],B=P.bi,F=P.bj,X=P.si,U=P.sj,Y;if(B.material&&F.material?Y=this.getContactMaterial(B.material,F.material)||this.defaultContactMaterial:Y=this.defaultContactMaterial,Y.friction,B.material&&F.material&&(B.material.friction>=0&&F.material.friction>=0&&B.material.friction*F.material.friction,B.material.restitution>=0&&F.material.restitution>=0&&(P.restitution=B.material.restitution*F.material.restitution)),a.addEquation(P),B.allowSleep&&B.type===Xt.DYNAMIC&&B.sleepState===Xt.SLEEPING&&F.sleepState===Xt.AWAKE&&F.type!==Xt.STATIC){let tt=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),st=F.sleepSpeedLimit**2;tt>=st*2&&(B.wakeUpAfterNarrowphase=!0)}if(F.allowSleep&&F.type===Xt.DYNAMIC&&F.sleepState===Xt.SLEEPING&&B.sleepState===Xt.AWAKE&&B.type!==Xt.STATIC){let tt=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),st=B.sleepSpeedLimit**2;tt>=st*2&&(F.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(B,F,!0),this.collisionMatrixPrevious.get(B,F)||(xr.body=F,xr.contact=P,B.dispatchEvent(xr),xr.body=B,F.dispatchEvent(xr)),this.bodyOverlapKeeper.set(B.id,F.id),this.shapeOverlapKeeper.set(X.id,U.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=Re.now()-d,d=Re.now()),v=0;v!==r;v++){let T=o[v];T.wakeUpAfterNarrowphase&&(T.wakeUp(),T.wakeUpAfterNarrowphase=!1)}for(w=f.length,v=0;v!==w;v++){let T=f[v];T.update();for(let P=0,B=T.equations.length;P!==B;P++){let F=T.equations[P];a.addEquation(F)}}a.solve(t,this),l&&(h.solve=Re.now()-d),a.removeAllEquations();let N=Math.pow;for(v=0;v!==r;v++){let T=o[v];if(T.type&u){let P=N(1-T.linearDamping,t),B=T.velocity;B.scale(P,B);let F=T.angularVelocity;if(F){let X=N(1-T.angularDamping,t);F.scale(X,F)}}}this.dispatchEvent(h1),l&&(d=Re.now());let y=this.stepnumber%(this.quatNormalizeSkip+1)===0,I=this.quatNormalizeFast;for(v=0;v!==r;v++)o[v].integrate(t,y,I);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=Re.now()-d),this.stepnumber+=1,this.dispatchEvent(l1);let L=!0;if(this.allowSleep)for(L=!1,v=0;v!==r;v++){let T=o[v];T.sleepTick(this.time),T.sleepState!==Xt.SLEEPING&&(L=!0)}this.hasActiveBodies=L}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Kn,Qn),t){for(let r=0,o=Kn.length;r<o;r+=2)vr.bodyA=this.getBodyById(Kn[r]),vr.bodyB=this.getBodyById(Kn[r+1]),this.dispatchEvent(vr);vr.bodyA=vr.bodyB=null}if(e){for(let r=0,o=Qn.length;r<o;r+=2)yr.bodyA=this.getBodyById(Qn[r]),yr.bodyB=this.getBodyById(Qn[r+1]),this.dispatchEvent(yr);yr.bodyA=yr.bodyB=null}Kn.length=Qn.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Kn,Qn),n){for(let r=0,o=Kn.length;r<o;r+=2){let a=this.getShapeById(Kn[r]),c=this.getShapeById(Kn[r+1]);ti.shapeA=a,ti.shapeB=c,a&&(ti.bodyA=a.body),c&&(ti.bodyB=c.body),this.dispatchEvent(ti)}ti.bodyA=ti.bodyB=ti.shapeA=ti.shapeB=null}if(i){for(let r=0,o=Qn.length;r<o;r+=2){let a=this.getShapeById(Qn[r]),c=this.getShapeById(Qn[r+1]);ei.shapeA=a,ei.shapeB=c,a&&(ei.bodyA=a.body),c&&(ei.bodyB=c.body),this.dispatchEvent(ei)}ei.bodyA=ei.bodyB=ei.shapeA=ei.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new me;var Hl=new tn,Re=globalThis.performance||{};if(!Re.now){let s=Date.now();Re.timing&&Re.timing.navigationStart&&(s=Re.timing.navigationStart),Re.now=()=>Date.now()-s}new b;var l1={type:"postStep"},h1={type:"preStep"},xr={type:Xt.COLLIDE_EVENT_NAME,body:null,contact:null},u1=[],d1=[],f1=[],p1=[],Kn=[],Qn=[],vr={type:"beginContact",bodyA:null,bodyB:null},yr={type:"endContact",bodyA:null,bodyB:null},ti={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ei={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};function en(s,t,e,n){let i=Math.hypot(s,t,e)||1,r=Math.sin(n/2);return[s/i*r,t/i*r,e/i*r,Math.cos(n/2)]}function Cr(s,t){let[e,n,i,r]=s,[o,a,c,l]=t;return[r*o+e*l+n*c-i*a,r*a-e*c+n*l+i*o,r*c+e*a-n*o+i*l,r*l-e*o-n*a-i*c]}function Ws(s,t,e){let n=s[0],i=t[0],r=e[0],o=s[1],a=t[1],c=e[1],l=s[2],h=t[2],u=e[2],d=n+a+u,f,m,x,g;if(d>0){let p=Math.sqrt(d+1)*2;g=.25*p,f=(h-c)/p,m=(r-l)/p,x=(o-i)/p}else if(n>a&&n>u){let p=Math.sqrt(1+n-a-u)*2;g=(h-c)/p,f=.25*p,m=(i+o)/p,x=(r+l)/p}else if(a>u){let p=Math.sqrt(1+a-n-u)*2;g=(r-l)/p,f=(i+o)/p,m=.25*p,x=(c+h)/p}else{let p=Math.sqrt(1+u-n-a)*2;g=(o-i)/p,f=(r+l)/p,m=(c+h)/p,x=.25*p}return[f,m,x,g]}function se(s,t,e){return s<t?t:s>e?e:s}function uh(s,t,e){let n=se((e-s)/(t-s),0,1);return n*n*(3-2*n)}function Pn(s){let t=s>>>0||2654435769,e=function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,i)=>n+(i-n)*e(),e.int=(n,i)=>Math.floor(e.range(n,i+1)),e.pick=n=>n[Math.floor(e()*n.length)%n.length],e}function Yi(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var m1=.3,_a=1/120,ve=hh;function Wd(s,t){return t.set(s[0],s[1],s[2],s[3]),t}var ba=class{constructor(){this.listeners={},this.state="idle",this.course=null,this.courseId=null,this.world=null,this.balls=[],this.participants=[],this.finishOrder=[],this.time=0,this.accum=0,this.pickMode="first",this.pickN=3,this.result=null,this.kinematics=[],this.maxSpeed=16,this.stuckTimer=0,this.runSeed=1,this.stats={impacts:0,boosts:0,stuck:0,rescues:0,maxSpeed:0,oob:0},this.bodyTags=new Map}on(t,e){return this.listeners[t]=e,this}_emit(t,...e){let n=this.listeners[t];n&&n(...e)}loadCourse(t,e,n={}){this.course=t,this.courseId=t.id,this.participants=e.map(u=>({name:u.name,weight:u.weight??1})),this.maxSpeed=t.maxSpeed??16,this.stats={impacts:0,boosts:0,stuck:0,rescues:0,maxSpeed:0,oob:0},this.result=null,this.finishOrder=[],this.time=0,this.accum=0,this.state="idle",this.kinematics=[],this.bodyTags=new Map,this.ballByBodyId=new Map;let i=new ve.World({gravity:new ve.Vec3(0,-(t.gravity??14),0),allowSleep:!0});this.world=i,i.broadphase=new ve.SAPBroadphase(i),i.solver.iterations=t.solverIterations??8,i.solver.tolerance=.002,i.defaultContactMaterial.friction=.1,i.defaultContactMaterial.restitution=.3;let r={ball:new ve.Material("ball"),surface:new ve.Material("surface"),rail:new ve.Material("rail"),bumper:new ve.Material("bumper"),spinner:new ve.Material("spinner"),soft:new ve.Material("soft")};this.mats=r;let o=(u,d,f,m)=>i.addContactMaterial(new ve.ContactMaterial(u,d,{friction:f,restitution:m,contactEquationStiffness:1e7,contactEquationRelaxation:3}));o(r.ball,r.surface,.12,.25),o(r.ball,r.rail,.04,.3),o(r.ball,r.bumper,.04,.7),o(r.ball,r.spinner,.08,.3),o(r.ball,r.soft,.02,.05),o(r.ball,r.ball,.03,.36);for(let u of t.solids){if(u.collide===!1)continue;let d=new ve.Body({mass:0,type:u.motion?ve.Body.KINEMATIC:ve.Body.STATIC,material:r[u.phys?.mat??"surface"]}),f=this._makeShape(u),m=u.shapePos?new ve.Vec3(...u.shapePos):new ve.Vec3(0,0,0),x=u.shapeQuat?Wd(u.shapeQuat,new ve.Quaternion):new ve.Quaternion;if(d.addShape(f,m,x),d.position.set(u.pos[0],u.pos[1],u.pos[2]),u.quat&&Wd(u.quat,d.quaternion),d.userData={kind:u.style?.kind??"solid",tag:u.phys?.tag??u.style?.kind??"solid",kick:u.phys?.kick??0,solid:u},u.style?.kind&&this.bodyTags.set(d.id,u.style.kind),u.motion){let g=u.motion;if(g.type==="spin"){let p=g.axis||[0,1,0],v=Math.hypot(p[0],p[1],p[2])||1;d.angularVelocity.set(p[0]/v*g.speed,p[1]/v*g.speed,p[2]/v*g.speed),d.linearDamping=0,d.angularDamping=0,this.kinematics.push({body:d,axis:[p[0]/v,p[1]/v,p[2]/v],speed:g.speed})}}u.motion||d.updateMassProperties(),i.addBody(d)}let a=this.participants.length,c=Pn((Yi(t.id)^a*2654435761)>>>0),l=new ve.Sphere(m1);this.balls=[];for(let u=0;u<a;u++){let d=this.participants[u],f=new ve.Body({mass:1,shape:l,material:r.ball,linearDamping:.01,angularDamping:.25,allowSleep:!1});f.userData={kind:"ball",index:u};let m={idx:u,num:u+1,name:d.name,weight:d.weight??1,body:f,active:!1,finished:!1,finishTime:0,rank:0,spawn:null,lastCheck:new ve.Vec3,lastProgress:0,stall:0,stuck:0,kickCooldown:0,lastPos:[0,0,0],impactSpeed:0};f.addEventListener("collide",x=>this._onBallCollide(m,x)),this.balls.push(m),this.ballByBodyId.set(f.id,m),i.addBody(f)}let h=Pn((Yi(t.id)^a*2654435761)>>>0);for(let u=0;u<a;u++){let d=t.spawn(u,a,this.balls[u].weight,h,!0),f=this.balls[u];f.spawn=d,f.body.position.set(d.pos[0],d.pos[1],d.pos[2]),f.body.previousPosition.set(d.pos[0],d.pos[1],d.pos[2]),f.body.interpolatedPosition.set(d.pos[0],d.pos[1],d.pos[2]),f.body.velocity.set(0,0,0),f.body.angularVelocity.set(0,0,0),f.body.sleep()}return this.state="idle",this}_makeShape(t){if(t.t==="box")return new ve.Box(new ve.Vec3(t.half[0],t.half[1],t.half[2]));if(t.t==="sphere")return new ve.Sphere(t.r);if(t.t==="cyl")return new ve.Cylinder(t.rTop??t.r,t.rBot??t.r,t.h,t.seg??12);throw new Error("unknown shape "+t.t)}setPick(t,e){this.pickMode=t,e!=null&&(this.pickN=Math.max(1,Math.min(100,Math.floor(e)))),t==="topN"&&(this.pickN=Math.max(1,Math.min(this.balls.length,this.pickN)))}reset(){this.loadCourse(this.course,this.participants,{})}start(t){if(!this.course||this.state==="racing")return;this.runSeed=(t??Math.floor(Math.random()*4294967295))>>>0;let e=Pn((this.runSeed^Yi(this.course.id)^this.balls.length*7919)>>>0);this.rng=e,this.time=0,this.accum=0,this.finishOrder=[],this.result=null,this.stuckTimer=0,this.stats={impacts:0,boosts:0,stuck:0,rescues:0,maxSpeed:0,oob:0},this.speedFactor=1;for(let n of this.balls){let i=this.course.spawn(n.idx,this.balls.length,n.weight,e,!1);n.spawn=i,n.active=!0,n.finished=!1,n.rank=0,n.finishTime=0,n.stuck=0,n.stall=0,n.kickCooldown=0,n.lastProgress=0,n.lastImpactTime=-1,n.bumperHits=0;let r=n.body;this.world.bodies.includes(r)||this.world.addBody(r),r.position.set(i.pos[0],i.pos[1],i.pos[2]),r.previousPosition.set(i.pos[0],i.pos[1],i.pos[2]),r.interpolatedPosition.set(i.pos[0],i.pos[1],i.pos[2]),r.quaternion.set(0,0,0,1),r.previousQuaternion.set(0,0,0,1),r.interpolatedQuaternion.set(0,0,0,1),r.angularVelocity.set(0,0,0),r.velocity.set(i.vel[0],i.vel[1],i.vel[2]),r.force.set(0,0,0),r.torque.set(0,0,0),r.wakeUp(),n.lastCheck.set(i.pos[0],i.pos[1],i.pos[2])}this.state="racing"}advanceIdle(t){if(!this.kinematics.length)return;let e=Math.min(t,.05);for(let n of this.kinematics){let i=en(n.axis[0],n.axis[1],n.axis[2],n.speed*e),r=n.body.quaternion,o=[r.x,r.y,r.z,r.w],a=Cr(i,o);r.set(a[0],a[1],a[2],a[3])}}advance(t,e=1){if(this.state==="racing"){this.accum+=Math.min(t,.1)*e;let n=0,i=12+Math.ceil(e*10);for(;this.accum>=_a&&n<i&&this.state==="racing";)this._step(_a),this.accum-=_a,n++;return this.accum>_a*i&&(this.accum=0),n}return this.state==="idle"&&this.advanceIdle(t),0}_step(t){let e=this.course;this.time+=t;let n=this.balls;for(let r=0;r<n.length;r++){let o=n[r];if(!o.active)continue;let a=o.body;o.kickCooldown>0&&(o.kickCooldown-=t),e.forces(o,t,this);let c=a.velocity,l=c.x*c.x+c.y*c.y+c.z*c.z,h=this.maxSpeed;if(l>h*h){let u=h/Math.sqrt(l);c.x*=u,c.y*=u,c.z*=u,l=h*h}l>this.stats.maxSpeed*this.stats.maxSpeed&&(this.stats.maxSpeed=Math.sqrt(l))}this.world.step(t);let i=this.time>(e.maxTime??80);for(let r=0;r<n.length;r++){let o=n[r];if(!o.active)continue;let a=o.body.position;if(e.finish(a,o)){if(this._finishBall(o),this.state!=="racing")return;continue}let c=e.bounds;(a.y<c.min[1]-2.5||a.y>c.max[1]+4||a.x<c.min[0]-2.5||a.x>c.max[0]+2.5||a.z<c.min[2]-2.5||a.z>c.max[2]+2.5)&&(this.stats.oob++,this.stats.rescues++,this.stats.stuck++,e.rescue(o,this))}if(this.stuckTimer+=t,this.stuckTimer>=.45){let r=this.stuckTimer;this.stuckTimer=0;for(let o=0;o<n.length;o++){let a=n[o];if(!a.active)continue;let c=a.body.position,l=a.body.velocity,h=c.x-a.lastCheck.x,u=c.y-a.lastCheck.y,d=c.z-a.lastCheck.z,f=Math.hypot(h,u,d),m=Math.hypot(l.x,l.y,l.z),x=e.progress(c);f<.08&&m<.5?(a.stuck++,this.stats.stuck++,a.stuck>=3&&this.stats.rescues++,e.nudge(a,a.stuck,this)):x<=a.lastProgress+.004?(a.stall+=r,a.stall>5&&(a.stall=0,a.stuck=Math.max(a.stuck+1,2),this.stats.stuck++,e.nudge(a,a.stuck,this))):(a.stall=0,f>.2&&(a.stuck=0)),x>a.lastProgress&&(a.lastProgress=x),a.lastCheck.set(c.x,c.y,c.z)}}if(i&&this.state==="racing"){let r=n.filter(o=>o.active).sort((o,a)=>e.progress(a.body.position)-e.progress(o.body.position));for(let o of r)o.forced=!0,this._finishBall(o)}}_onBallCollide(t,e){if(!t.active)return;let n=e.body,i=n.userData||{},r=e.contact,o=0;try{o=Math.abs(r.getImpactVelocityAlongNormal())}catch{o=0}if(o<.6)return;this.stats.impacts++;let a=i.tag||"solid",c=i.kick||0;if(c>0&&t.kickCooldown<=0){let l=t.body.position,h=n.position,u,d,f;if(i.solid&&i.solid.motion){let g=l.x-h.x,p=l.y-h.y,v=l.z-h.z,w=n.angularVelocity;u=w.y*v-w.z*p,d=w.z*g-w.x*v,f=w.x*p-w.y*g,u+=n.velocity.x,d+=n.velocity.y,f+=n.velocity.z}else if(i.solid&&i.solid.phys&&i.solid.phys.kickAxis){let g=i.solid.phys.kickAxis,p=(l.x-h.x)*g[0]+(l.y-h.y)*g[1]+(l.z-h.z)*g[2],v=Math.abs(p)>.02?Math.sign(p):Math.random()<.5?-1:1;u=g[0]*v,d=g[1]*v,f=g[2]*v}else u=l.x-h.x,d=l.y-h.y,f=l.z-h.z;let m=Math.hypot(u,d,f)||1,x=c*se(o/4,.35,1.25);t.body.velocity.x+=u/m*x,t.body.velocity.y+=d/m*x,t.body.velocity.z+=f/m*x,t.kickCooldown=.09,t.bumperHits=(t.bumperHits||0)+1}o>.9&&this.time-(t.lastImpactTime??-1)>.05&&(t.lastImpactTime=this.time,this._emit("impact",t,a,o,c>0))}_finishBall(t){if(t.finished)return;t.finished=!0,t.active=!1,t.finishTime=this.time,t.rank=this.finishOrder.length+1;let e=t.body.position,n=t.body.velocity;t.lastPos=[e.x,e.y,e.z],t.lastVel=[n.x,n.y,n.z],this.finishOrder.push(t);try{this.world.removeBody(t.body)}catch{}this._emit("finish",t);let i=this.pickMode==="topN"?this.pickN:this.pickMode==="last"?this.balls.length:1;this.finishOrder.length>=i&&this._end(!1)}_end(t){if(this.state==="done")return;this.state="done";let e,n=this.finishOrder;this.pickMode==="last"?e=[n[n.length-1]]:this.pickMode==="topN"?e=n.slice(0,this.pickN):e=n.slice(0,1),this.result={mode:this.pickMode,pickN:this.pickN,winners:e,order:n.slice(),time:this.time,timeout:!!t},this._emit("done",this.result)}standings(){let t=this.course,e=this.finishOrder,n=[];for(let r=0;r<e.length;r++)n.push({ball:e[r],rank:r+1,progress:1,finished:!0});let i=this.balls.filter(r=>!r.finished).map(r=>({ball:r,progress:se(t.progress(r.body.position),0,.999)}));i.sort((r,o)=>o.progress-r.progress||r.ball.idx-o.ball.idx);for(let r=0;r<i.length;r++)n.push({ball:i[r].ball,rank:n.length+1,progress:i[r].progress,finished:!1});return n}activeCount(){return this.balls.reduce((t,e)=>t+(e.active?1:0),0)}};function qs(s,t,e,n,i){if(i)return t;if(s._permRng!==n||s._permN!==e){let r=new Array(e);for(let o=0;o<e;o++)r[o]=o;for(let o=e-1;o>0;o--){let a=Math.floor(n()*(o+1)),c=r[o];r[o]=r[a],r[a]=c}s._perm=r,s._permRng=n,s._permN=e}return s._perm[t]}function qd(){let i=3.3999999999999995,r=5.55-1.55,o=.5,a=V=>{let nt=se((V-.95)/i,0,1);return 1.55+r*Math.pow(nt,o)},c=V=>{let nt=se((V-.95)/i,.02,1);return r*o*Math.pow(nt,o-1)/i},l=(V,nt,H)=>{let q=c(V),J=Math.sqrt(1+q*q);return[-q*nt/J,1/J,-q*H/J]},h=[],u=28,d=[0,.085,.23,.46,.72,1];for(let V=0;V<d.length-1;V++){let nt=.95+i*d[V],H=.95+i*d[V+1],q=a(nt),J=a(H),K=Math.hypot(H-nt,J-q),ct=(H-nt)/K,ut=(J-q)/K,_t=-ut,Bt=ct,Rt=(nt+H)/2,Ot=2*Math.PI*Rt/u*1.14;for(let z=0;z<u;z++){let le=(z+.5)*2*Math.PI/u,Lt=Math.cos(le),Ut=Math.sin(le),Et=[ct*Lt,ut,ct*Ut],Yt=[_t*Lt,Bt,_t*Ut],Mt=[-Ut,0,Lt],D=Rt,E=(q+J)/2;h.push({t:"box",half:[K/2+.04,.15,Ot/2],pos:[D*Lt+Yt[0]*-.15,E+Yt[1]*-.15,D*Ut+Yt[2]*-.15],quat:Ws(Et,Yt,Mt),style:{kind:"hidden"},phys:{mat:"surface"}})}}h.push({t:"shell",collide:!1,style:{kind:"funnelShell",rimR:4.35,throatR:.95,rimY:5.55,throatY:1.55,exp:o}});let f=4.35+.12,m=28,x=2*Math.PI*f/m*1.1;for(let V=0;V<m;V++){let nt=V*2*Math.PI/m,H=Math.cos(nt),q=Math.sin(nt),J=[-q,0,H];h.push({t:"box",half:[x/2,.7,.14],pos:[f*H,5.55+.58,f*q],quat:Ws(J,[0,1,0],[-H,0,-q]),style:{kind:"rimWall"},phys:{mat:"rail"}})}h.push({t:"torus",collide:!1,pos:[0,5.55+1.28,0],style:{kind:"rimRing",radius:f,tube:.07,color:"#5ee7ff"}}),h.push({t:"torus",collide:!1,pos:[0,5.55+.02,0],style:{kind:"rimRing",radius:4.35+.02,tube:.06,color:"#ffd166"}}),h.push({t:"torus",collide:!1,pos:[0,1.55+.03,0],style:{kind:"throatRing",radius:.95+.04,tube:.08,color:"#ff5fd2"}}),h.push({t:"disc",collide:!1,pos:[0,1.55-.05,0],style:{kind:"throatGlow",radius:.95*.97}});let g=[[3.55,25],[3.45,115],[3.6,205],[3.5,295],[2.7,68],[2.72,158],[2.75,248],[2.68,338],[1.9,40],[1.86,130],[1.95,220],[1.88,310]],p=.4,v=[];g.forEach(([V,nt],H)=>{let q=nt*Math.PI/180,J=Math.cos(q),K=Math.sin(q),ct=l(V,J,K),ut=[V*J+ct[0]*.16,a(V)+ct[1]*.16,V*K+ct[2]*.16];v.push(ut),h.push({t:"sphere",r:p,pos:ut,style:{kind:"bumper",r:p,color:H%2?"#ff5fd2":"#ffb347"},phys:{mat:"bumper",kick:2.6,tag:"bumper"}})});let w=[{r0:2.95,r1:4.2,h:.5,speed:.85,color:"#5ee7ff"},{r0:1.95,r1:3.15,h:.5,speed:1.15,color:"#ff7ad9"},{r0:1.08,r1:2.05,h:.5,speed:1.5,color:"#ffd166"}];for(let V of w){let nt=a(V.r0),H=a(V.r1),q=Math.hypot(V.r1-V.r0,H-nt),J=(V.r1-V.r0)/q,K=(H-nt)/q,ct=-K,ut=J,_t=(V.r0+V.r1)/2,Bt=(nt+H)/2,Rt=[J,K,0],Ot=[ct,ut,0],z=[0,0,1];h.push({t:"box",half:[q/2,.14,.2],pos:[0,0,0],shapePos:[_t+Ot[0]*V.h,Bt+Ot[1]*V.h,0],shapeQuat:Ws(Rt,Ot,z),motion:{type:"spin",axis:[0,1,0],speed:V.speed},style:{kind:"spinner",color:V.color,length:q},phys:{mat:"spinner",kick:.45,tag:"spinner"}})}let _=1.2,A=1.2,M=1.95,C=1.15,N=4.2,S=4,y=A-(S-1)*M-C-.85,I=y-.6,L=2.1,T=I-.35,P=(L+T)/2,B=(L-T)/2;h.push({t:"box",half:[.15,B,_+.15],pos:[-2.62,P,0],style:{kind:"rail",axis:"y"},phys:{mat:"rail"}}),h.push({t:"box",half:[.15,B,_+.15],pos:[2.62,P,0],style:{kind:"rail",axis:"y"},phys:{mat:"rail"}}),h.push({t:"box",half:[2.8,B,.15],pos:[0,P,-_-.15],style:{kind:"rail",axis:"z"},phys:{mat:"rail"}}),h.push({t:"box",half:[2.8,B,.15],pos:[0,P,_+.15],style:{kind:"glassWall",axis:"z"},phys:{mat:"rail"}});for(let V=0;V<S;V++){let nt=V%2===0?1:-1,H=A-V*M,q=H-C,J=(H+q)/2,K=Math.hypot(N,C),ct=Math.atan2(C,N),ut=-nt*.4;h.push({t:"box",half:[K/2,.12,_-.02],pos:[ut,J,0],quat:en(0,0,1,nt>0?-ct:ct),style:{kind:"ramp",dir:nt,color:V%2?"#45c9ff":"#3ee6a8"},phys:{mat:"surface"}}),h.push({t:"cyl",r:.2,h:.85,pos:[ut,J+.36,0],style:{kind:"peg",r:.2,h:.85,color:"#ffd166"},phys:{mat:"soft",kick:2.4,tag:"peg",kickAxis:[0,0,1]}})}let F=.62;{let V=2.47-F,nt=y-I,H=Math.hypot(V,nt),q=Math.atan2(nt,V),J=(2.47+F)/2,K=(y+I)/2;h.push({t:"box",half:[H/2,.12,_-.02],pos:[J,K,0],quat:en(0,0,1,q),style:{kind:"ramp",dir:-1,color:"#ff7ad9"},phys:{mat:"surface"}}),h.push({t:"box",half:[H/2,.12,_-.02],pos:[-J,K,0],quat:en(0,0,1,-q),style:{kind:"ramp",dir:1,color:"#ff7ad9"},phys:{mat:"surface"}})}h.push({t:"portal",collide:!1,pos:[0,I-.05,0],style:{kind:"portal",radius:.78,color:"#5ee7ff"}});let X=[3.9,3.28,2.66,2.04],U=X.map(V=>Math.floor(2*Math.PI*V/.68));function Y(V,nt){let H=Math.cos(nt),q=Math.sin(nt),J=l(V,H,q);return[V*H+J[0]*.32,a(V)+J[1]*.32,V*q+J[2]*.32]}function tt(V){let nt=[],H=V;for(let K=0;K<X.length&&H>0;K++){let ct=Math.min(U[K],H);nt.push(ct),H-=ct}let q=[],J=[];for(let K=0;K<nt.length;K++){let ct=nt[K],ut=X[K],_t=2*Math.PI/ct,Bt=(K*.5+.5)*_t;for(let Rt=0;Rt<ct;Rt++){let Ot=Bt+Rt*_t,z=Ot;for(let Lt=0;Lt<40;Lt++){let Ut=Ot+(Lt===0?0:(Lt%2?1:-1)*Math.ceil(Lt/2)*.045*_t),Et=Y(ut,Ut),Yt=!1;for(let Mt of v){let D=Et[0]-Mt[0],E=Et[1]-Mt[1],$=Et[2]-Mt[2];if(D*D+E*E+$*$<.8*.8){Yt=!0;break}}if(!Yt)for(let Mt of J){let D=Et[0]-Mt[0],E=Et[1]-Mt[1],$=Et[2]-Mt[2];if(D*D+E*E+$*$<.635*.635){Yt=!0;break}}if(!Yt){z=Ut;break}}let le=Y(ut,z);J.push(le),q.push({pos:le,th:z,r:ut})}}return q}let st={id:"funnel",name:"\uC740\uD558 \uAE54\uB54C\uAE30",nameEn:"Galaxy Funnel",emoji:"\u{1F300}",gravity:16,maxTime:80,maxSpeed:15,bounds:{min:[-4.8,-7,-4.8],max:[4.8,7.2,4.8]},center:[0,0,0],view:{fitW:9.8,fitH:14.4,center:[0,0,0],tilt:.55},camera:{follow:{offset:[0,.5,8.4],look:[0,-1,0]},orbit:{target:[0,0,0],azimuth:.45,elevation:.28},top:{pos:[0,0,24],target:[0,0,0]}},solids:h,bumpers:g,bumperCenters:v,spawn(V,nt,H,q,J){(!st._layout||st._layoutN!==nt)&&(st._layout=tt(nt),st._layoutN=nt);let K=qs(st,V,nt,q,J),ct=st._layout[K%st._layout.length],ut=ct.th,_t=Math.cos(ut),Bt=Math.sin(ut),Rt=ct.pos.slice();if(!J){let z=(q()-.5)*.04;Rt=Y(ct.r,ut+z)}let Ot=[0,0,0];if(!J){let z=se(1+.09*(H-1),.8,1.5),le=(2+q()*.7+(ct.r-2.5)*.1)*z;Ot=[-Bt*le,0,_t*le]}return{pos:Rt,vel:Ot}},forces(V,nt,H){let q=V.body.position,J=Math.hypot(q.x,q.z),K=V.body.velocity;if(q.y>1.55-.4&&q.y<5.55+1.5&&J<4.75&&J>.05){let ct=uh(.95,1.75,J),ut=1-uh(4.1,4.6,J)*.6,_t=-q.z/J,Bt=q.x/J,Rt=K.x*_t+K.z*Bt,Ot=c(J),z=1/Math.sqrt(1+Ot*Ot),le=Math.sqrt(16*J*Ot*z*z);if(Rt<.86*le){let Mt=9*ct*ut*nt;K.x+=_t*Mt,K.z+=Bt*Mt}let Lt=1-.55*ct*nt;K.x-=_t*Rt*(1-Lt),K.z-=Bt*Rt*(1-Lt);let Ut=H.rng||Math.random,Et=Ut()-.5,Yt=Ut()-.5;K.x+=Et*1.6*nt,K.z+=Yt*1.6*nt}else if(q.y<=1.55-.4){let ct=H.rng||Math.random;K.x+=(ct()-.5)*.7*nt}},nudge(V,nt,H){let q=V.body.position,J=V.body.velocity,K=H.rng||Math.random;if(q.y>1.55-.1){let ct=Math.hypot(q.x,q.z)||1,ut=-q.z/ct,_t=q.x/ct;J.x+=ut*1-q.x/ct*(2.6+nt*.8),J.z+=_t*1-q.z/ct*(2.6+nt*.8),J.y-=1.4,nt>=3&&(q.x*=.8,q.z*=.8,J.y-=1.5)}else{let ct=q.x>0?-1:1;J.x+=ct*(1.8+nt*.8),J.y-=1.4+nt*.4,J.z+=(K()>.5?1:-1)*(.9+K()*.9),nt>=3&&(q.x=ct*.9,q.y+=.32,q.z=se(q.z,-.9,.9))}},rescue(V){let nt=V.body.position,H=V.body.velocity;nt.y>1.55?(nt.set(3,a(3)+.3,0),H.set(0,0,2.6)):nt.y<I-.1?(nt.set((Math.random()-.5)*.3,I-.3,(Math.random()-.5)*.3),H.set(0,-2,0)):(nt.set(se(nt.x,-1.2,1.2),se(nt.y,y+.4,1.3)+.4,0),H.set(0,-1.2,0)),V.body.angularVelocity.set(0,0,0)},finish(V){return V.y<I-.25&&Math.abs(V.x)<1.6&&Math.abs(V.z)<2.2},progress(V){return se((6.1-V.y)/(6.1-I+.25),0,1)}};return st}function Xd(){let s=24*Math.PI/180,t=Math.cos(s),e=Math.sin(s),n=[1,0,0],i=[0,-t,e],r=[0,e,t],o=[0,7*t,-7*e],a=(M,C,N)=>[o[0]+M,o[1]+i[1]*C+r[1]*N,o[2]+i[2]*C+r[2]*N],c=Ws(n,[0,t,-e],r),l=M=>Cr(c,en(0,0,1,M)),h=Cr(c,en(1,0,0,Math.PI/2)),u=16.2,d=3.8,f=[];f.push({t:"box",half:[4.32,u/2+.1,.25],pos:a(0,u/2,-.25),quat:c,style:{kind:"board",w:8.64,len:u},phys:{mat:"surface"}}),f.push({t:"box",half:[4.3,.16,.42],pos:a(0,.18,.3),quat:c,style:{kind:"rail",axis:"u"},phys:{mat:"rail"}});for(let M of[-1,1])f.push({t:"box",half:[.24,u/2+.1,.42],pos:a(M*4.04,u/2,.3),quat:c,style:{kind:"rail",axis:"v",side:M},phys:{mat:"rail"}});{let S=d-.95,y=16.15-13.3,I=Math.hypot(S,y);for(let L of[-1,1]){let T=L*(d+.95)/2,P=(13.3+16.15)/2,B=L<0?Math.atan2(-y,S):Math.atan2(-y,-S);f.push({t:"box",half:[I/2+.05,.18,.56],pos:a(T,P,.42),quat:l(B),style:{kind:"funnelWall",side:L},phys:{mat:"rail"}})}}f.push({t:"portal",collide:!1,pos:a(0,u+.35,.15),quat:c,style:{kind:"portal",radius:.9,color:"#ff7ad9"}});let m=.42,x=1,g=[],p=(M,C,N=m)=>{g.push([M,C,N]),f.push({t:"cyl",r:N,rTop:N*.82,h:x,pos:a(M,C,.28),quat:h,style:{kind:"peg",r:N,h:x,color:"#5ee7ff"},phys:{mat:"bumper",kick:3.4,tag:"peg"}})};for(let M of[-2.75,-1.45,1.45,2.75])p(M,7.85);for(let M of[-1.9,1.9])p(M,10.25);for(let M of[-2.7,0,2.7])p(M,11.55);for(let M of[-1,1])f.push({t:"sphere",r:.78,pos:a(M*3.25,10.25,.55),style:{kind:"asteroid",r:.78,seed:M>0?7:3},phys:{mat:"bumper",kick:4.2,tag:"asteroid"}});let v=[{u:0,v:9.05,half:1.1,speed:3,color:"#ffd166"},{u:-1.95,v:12.9,half:.85,speed:-3.4,color:"#ff7ad9"},{u:1.95,v:12.9,half:.85,speed:3.4,color:"#5ee7ff"}];for(let M of v)f.push({t:"box",half:[M.half,.16,.3],pos:a(M.u,M.v,.42),quat:c,motion:{type:"spin",axis:r,speed:M.speed},style:{kind:"spinner",color:M.color,length:M.half*2},phys:{mat:"spinner",kick:1.3,tag:"spinner"}});let w=[{u0:-1.25,u1:1.25,v0:7.05,v1:7.72,accel:13,cap:12.5,color:"#5ee7ff"},{u0:-1.3,u1:-.5,v0:10.66,v1:11.3,accel:13,cap:12.5,color:"#8affc1"},{u0:.5,u1:1.3,v0:10.66,v1:11.3,accel:13,cap:12.5,color:"#8affc1"}];for(let M of w)f.push({t:"rect",collide:!1,pos:a((M.u0+M.u1)/2,(M.v0+M.v1)/2,.035),quat:c,style:{kind:"boostPad",w:M.u1-M.u0,len:M.v1-M.v0,color:M.color}});let _=M=>{let C=M.y-o[1],N=M.z-o[2];return[M.x-o[0],C*i[1]+N*i[2]]},A={id:"pinball",name:"\uC18C\uD589\uC131 \uD540\uBCFC",nameEn:"Asteroid Pinball",emoji:"\u2604\uFE0F",gravity:10,maxTime:80,maxSpeed:16,bounds:{min:[-4.6,-9.2,-3.6],max:[4.6,7,4.6]},center:[0,-1,.4],view:{fitW:9.4,fitH:15.8,center:[0,-1,.45]},camera:{follow(M){return{pos:[M.x+r[0]*8.6+i[0]*-1.4,M.y+r[1]*8.6+i[1]*-1.4,M.z+r[2]*8.6+i[2]*-1.4],target:[M.x+i[0]*1.5,M.y+i[1]*1.5,M.z+i[2]*1.5]}},orbit:{target:[0,-1,.4],azimuth:.32,elevation:.18},top:{pos:[0,-1,26],target:[0,-1,.45]}},solids:f,pads:w,pegs:g,spinners:v,spawn(M,C,N,S,y){let P=Math.min(11,C),B=qs(A,M,C,S,y),F=Math.floor(B/P),X=B%P,tt=-((Math.min(P,C-F*P)-1)*.68)/2+X*.68,st=.95+F*.68;y||(tt+=(S()-.5)*.03,st+=(S()-.5)*.03),tt=se(tt,-(d-.35),d-.35);let V=a(tt,st,.305),nt=[0,0,0];if(!y){let H=se(1+.09*(N-1),.8,1.5),q=(.55+S()*1.5)*H,J=(S()-.5)*1.1;nt=[n[0]*J+i[0]*q,n[1]*J+i[1]*q,n[2]*J+i[2]*q]}return{pos:V,vel:nt}},forces(M,C){let N=M.body.position,[S,y]=_(N),I=M.body.velocity,L=I.x*r[0]+I.y*r[1]+I.z*r[2];if(L>1.5){let T=L-1.5;I.x-=r[0]*T,I.y-=r[1]*T,I.z-=r[2]*T}if(!(y<6.5||y>14.2))for(let T=0;T<w.length;T++){let P=w[T];if(S>=P.u0&&S<=P.u1&&y>=P.v0&&y<=P.v1){let B=M.body.velocity;if(B.x*i[0]+B.y*i[1]+B.z*i[2]<P.cap){let X=P.accel*C;B.x+=i[0]*X,B.y+=i[1]*X,B.z+=i[2]*X,M.boostFlag=!0}}}},nudge(M,C,N){let S=M.body.position,y=M.body.velocity,I=N.rng||Math.random,[L,T]=_(S),P=2.8+C*.9,B=(I()-.5)*(1.8+C*.5);if(y.x+=i[0]*P+n[0]*B,y.y+=i[1]*P,y.z+=i[2]*P,C>=3){let F=se(L*.6,-(d-.5),d-.5),X=se(T+.55,.8,u-.4),U=a(F,X,.45);S.set(U[0],U[1],U[2]),y.set(i[0]*1.5,i[1]*1.5,i[2]*1.5)}},rescue(M){let C=M.body.position,N=M.body.velocity,[S,y]=_(C);if(y>15.6){let I=a(0,15.95,.32);C.set(I[0],I[1],I[2])}else{let I=a(se(S,-2.5,2.5),se(y-.5,.8,15.2),.5);C.set(I[0],I[1],I[2])}N.set(i[0]*1.6,i[1]*1.6,i[2]*1.6),M.body.angularVelocity.set(0,0,0)},finish(M){let[C,N]=_(M);return N>15.92&&Math.abs(C)<1.4||N>16.75},progress(M){let[,C]=_(M);return se(C/15.9,0,1)}};return A}function Yd(){let n={bTop:-6.8,bBot:-7.4},i=6.2,r=1.55,o=2.15,a=6.4,c=Math.atan2(r,i),l=Math.cos(c),h=Math.sin(c),u=Math.hypot(i,r),d=r/i,f=[],m=[];for(let y=0;y<6;y++){let I=y%2===0?1:-1,L=-I*3.72,T=a-y*o,P=L+I*i,B=T-r,F=I>0?-c:c,X=en(0,0,1,F),U=[I>0?l:-l,-h,0],Y=[-Math.sin(F),Math.cos(F),0],tt=(L+P)/2,st=(T+B)/2,V={k:y,dir:I,xHi:L,yHi:T,xLo:P,yLo:B,theta:F,quat:X,lx:U,nv:Y,cx:tt,cy:st};m.push(V),f.push({t:"box",half:[u/2,.12,1.55-.01],pos:[tt,st,0],quat:X,style:{kind:"ramp",dir:I,color:y%2?"#5ee7ff":"#8affc1"},phys:{mat:"surface"}});for(let nt of[-1,1])f.push({t:"box",collide:!1,half:[u/2,.06,.07],pos:[tt+Y[0]*.19,st+Y[1]*.19,nt*(1.55-.02)],quat:X,style:{kind:"railEdge",color:y%2?"#5ee7ff":"#8affc1"}});{let q=1.2000000000000002,J=L+U[0]*q+Y[0]*.035,K=T+U[1]*q+Y[1]*.035;f.push({t:"rect",collide:!1,pos:[J,K,0],quat:X,style:{kind:"boostStrip",w:1.55*2-.06,len:1.85-.55,color:"#ffd166"}})}if(y%2===0){let H=L+U[0]*3.15+Y[0]*.46,q=T+U[1]*3.15+Y[1]*.46;f.push({t:"box",half:[.78,.28,.14],pos:[H,q,0],quat:X,motion:{type:"spin",axis:[Y[0],Y[1],0],speed:y%4===0?2.5:-2.9},style:{kind:"spinner",color:"#ff7ad9",length:1.56},phys:{mat:"spinner",kick:1.1,tag:"spinner"}})}else{let J=L+U[0]*3.2+Y[0]*.32,K=T+U[1]*3.2+Y[1]*.32;f.push({t:"box",half:[(4.4-2)/2,.5,.28],pos:[J,K,0],quat:X,style:{kind:"island",color:"#a78bfa"},phys:{mat:"bumper",kick:1.2,tag:"island"}})}}let x=7.05,g=-8.05,p=(x+g)/2,v=(x-g)/2;for(let y of[-1,1])f.push({t:"box",half:[.15,v,1.55+.2],pos:[y*(3.72+.15),p,0],style:{kind:"glassWall",axis:"x"},phys:{mat:"rail"}}),f.push({t:"box",half:[3.72+.3,v,.15],pos:[0,p,y*(1.55+.15)],style:{kind:"glassWall",axis:"z"},phys:{mat:"rail"}}),f.push({t:"box",collide:!1,half:[.045,v,.045],pos:[y*(3.72+.08),p,y*(1.55+.08)],style:{kind:"railEdge",color:"#5ee7ff"}}),f.push({t:"box",collide:!1,half:[.045,v,.045],pos:[y*(3.72+.08),p,-y*(1.55+.08)],style:{kind:"railEdge",color:"#5ee7ff"}});{let I=m[5].yLo-.9,L=I-.6,T=.62;n={bTop:I,bBot:L};let P=3.72-T,B=I-L,F=Math.hypot(P,B),X=Math.atan2(B,P),U=(3.72+T)/2,Y=(I+L)/2;f.push({t:"box",half:[F/2,.12,1.55-.01],pos:[U,Y,0],quat:en(0,0,1,X),style:{kind:"ramp",dir:-1,color:"#ff7ad9"},phys:{mat:"surface"}}),f.push({t:"box",half:[F/2,.12,1.55-.01],pos:[-U,Y,0],quat:en(0,0,1,-X),style:{kind:"ramp",dir:1,color:"#ff7ad9"},phys:{mat:"surface"}}),f.push({t:"portal",collide:!1,pos:[0,L-.09,0],style:{kind:"portal",radius:.8,color:"#a78bfa"}})}let w=(y,I)=>{let L=m[y],T=L.dir>0?I-L.xHi:L.xHi-I;return L.yHi-T*d},_=y=>{for(let I=0;I<6;I++){let L=m[I];if((L.dir>0?y.x>=L.xHi-.2&&y.x<=L.xLo+.6:y.x<=L.xHi+.2&&y.x>=L.xLo-.6)&&Math.abs(y.y-w(I,se(y.x,Math.min(L.xHi,L.xLo),Math.max(L.xHi,L.xLo))))<1.5)return I}return se(Math.floor((a-y.y)/o),0,5)},A=[.45,1.12,1.79,4.51,5.18],M=[.45,1.12,4.72,5.39],C=[-1.05,-.35,.35,1.05],N=[0];for(let y=0;y<6;y++)N.push(N[y]+(y%2===0?A.length:M.length)*C.length);let S={id:"slalom",name:"\uADA4\uB3C4 \uC2AC\uB77C\uB86C",nameEn:"Orbit Slalom",emoji:"\u{1F6F8}",gravity:18,maxTime:85,maxSpeed:15,bounds:{min:[-4.2,-8.2,-2],max:[4.2,7.2,2]},center:[0,-.35,0],view:{fitW:8.6,fitH:15.4,center:[0,-.35,0]},camera:{follow(y){return{pos:[y.x*.85,y.y+.9,y.z+11.2],target:[y.x*.85,y.y-.7,y.z]}},orbit:{target:[0,-.35,0],azimuth:.5,elevation:.2},top:{pos:[0,-.35,26],target:[0,-.35,0]}},solids:f,rampInfo:m,spawn(y,I,L,T,P){let B=qs(S,y,I,T,P),F=0;for(;F<5&&B>=N[F+1];)F++;let X=B-N[F],U=C.length,Y=F%2===0?A:M,tt=Math.min(Y.length-1,Math.floor(X/U)),st=X%U,V=m[F],nt=Y[tt],H=C[st];P||(H+=(T()-.5)*.06);let q=V.xHi+V.lx[0]*nt+V.nv[0]*.305,J=V.yHi+V.lx[1]*nt+V.nv[1]*.305,K=[0,0,0];if(!P){let ct=se(1+.09*(L-1),.8,1.5),ut=(.5+T()*.9)*ct,_t=(T()-.5)*.5;K=[V.lx[0]*ut,V.lx[1]*ut,_t]}return{pos:[q,J,H],vel:K}},forces(y,I){let L=y.body.position,T=_(L),P=m[T],B=L.x-P.xHi,F=L.y-P.yHi,X=B*P.lx[0]+F*P.lx[1],U=B*P.nv[0]+F*P.nv[1];if(X>=.55&&X<=1.85&&U>0&&U<.8&&Math.abs(L.z)<1.55){let Y=y.body.velocity;if(Y.x*P.lx[0]+Y.y*P.lx[1]<10.5){let st=18*I;Y.x+=P.lx[0]*st,Y.y+=P.lx[1]*st}}},nudge(y,I,L){let T=y.body.position,P=y.body.velocity,B=L.rng||Math.random,F=_(T),X=m[F],U=2.4+I*.8,Y=T.z>.05?1:T.z<-.05||B()<.5?-1:1;if(P.x+=X.lx[0]*U,P.y+=X.lx[1]*U-.6,P.z+=Y*(2.2+I*.6),I>=2&&Math.abs(T.z)<.6&&(T.z=Y*.95),I>=3){let tt=se(T.x+X.lx[0]*.5,Math.min(X.xHi,X.xLo),Math.max(X.xHi,X.xLo)),st=w(F,tt)+.45;T.set(tt,st,Y*.95),P.set(X.lx[0]*1.6,X.lx[1]*1.6,0)}},rescue(y){let I=y.body.position,L=y.body.velocity;if(I.y<n.bBot-.2)I.set((Math.random()-.5)*.3,n.bBot-.3,(Math.random()-.5)*.3),L.set(0,-2.5,0);else{let T=se(_(I),0,5),P=m[T],B=se(I.x,Math.min(P.xHi,P.xLo),Math.max(P.xHi,P.xLo));I.set(B,w(T,B)+.42,se(I.z,-1,1)),L.set(P.lx[0]*1.5,P.lx[1]*1.5-.3,0)}y.body.angularVelocity.set(0,0,0)},finish(y){return y.y<n.bBot-.3&&Math.abs(y.x)<1.8},progress(y){return se((6.75-y.y)/(6.75-n.bBot+.3),0,1)}};return S}var $d=[{id:"funnel",name:"\uC740\uD558 \uAE54\uB54C\uAE30",short:"\uAE54\uB54C\uAE30",nameEn:"Galaxy Funnel",emoji:"\u{1F300}"},{id:"pinball",name:"\uC18C\uD589\uC131 \uD540\uBCFC",short:"\uD540\uBCFC",nameEn:"Asteroid Pinball",emoji:"\u2604\uFE0F"},{id:"slalom",name:"\uADA4\uB3C4 \uC2AC\uB77C\uB86C",short:"\uC2AC\uB77C\uB86C",nameEn:"Orbit Slalom",emoji:"\u{1F6F8}"}],g1={funnel:qd,pinball:Xd,slalom:Yd};function Zd(s){let t=g1[s];if(!t)throw new Error("unknown course: "+s);return t()}var jd=["\uC218\uC131","\uAE08\uC131","\uC9C0\uAD6C","\uD654\uC131","\uBAA9\uC131","\uD1A0\uC131","\uCC9C\uC655\uC131","\uD574\uC655\uC131","\uBA85\uC655\uC131"];function Rr(s){let t=String(s??"").split(/[\n,，]+/).map(i=>i.replace(/\s+/g," ").trim()).filter(Boolean),e=[],n=0;for(let i of t){let r=i,o=1,a=i.match(/^(.+?)\s*[*×xX]\s*([0-9]+(?:\.[0-9]+)?)$/);if(a&&a[1].trim()&&(r=a[1].trim(),o=Math.min(5,Math.max(.25,parseFloat(a[2])))),e.length>=100){n++;continue}e.push({name:r.slice(0,14),weight:o})}return{list:e,truncated:n}}function dh(s){return`\uB9C8\uBE14 ${s}`}function x1(s){let t=[];for(let e=1;e<=s;e++)t.push(e<=jd.length?jd[e-1]:dh(e));return t}function Ir(s){return x1(s).join(`
`)}function Ze(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}var Ln=(s,t,e,n=1)=>`hsla(${(s%360+360)%360},${t}%,${e}%,${n})`;function ye(s,t,e,n,i,r=1,o=1){s.save(),s.translate(t,e),s.scale(1,o);let a=s.createRadialGradient(0,0,0,0,0,n);a.addColorStop(0,i),a.addColorStop(.55,i),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalAlpha*=r,s.fillStyle=a,s.beginPath(),s.arc(0,0,n,0,Math.PI*2),s.fill(),s.restore()}function $i(s,t,e,n,i,r=!0,o=.12){for(let a=0;a<i;a++){let c=n()*t,l=n()*e,h=.4+n()*1.3;s.fillStyle=r?`rgba(255,255,255,${o*(.4+n())})`:`rgba(0,0,10,${o*(.4+n())})`,s.beginPath(),s.arc(c,l,h,0,Math.PI*2),s.fill()}}function gn(s,t,e,n="rgba(0,0,0,0.35)",i="rgba(0,0,0,0)",r="rgba(0,0,0,0.42)"){let o=s.createLinearGradient(0,0,0,e);o.addColorStop(0,n),o.addColorStop(.42,i),o.addColorStop(1,r),s.fillStyle=o,s.fillRect(0,0,t,e)}function Pr(s,t,e,n,i,r="rgba(30,28,26,0.45)",o="rgba(255,255,255,0.16)"){for(let a=0;a<i;a++){let c=n()*t,l=18+n()*(e-36),h=3+n()*n()*20,u=s.createRadialGradient(c-h*.2,l-h*.2,h*.1,c,l,h);u.addColorStop(0,r),u.addColorStop(.72,r.replace(/[\d.]+\)$/,"0.22)")),u.addColorStop(.86,o),u.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=u,s.beginPath(),s.ellipse(c,l,h,h*(.75+n()*.35),n()*3,0,Math.PI*2),s.fill()}}function Lr(s,t,e,n,i,r,o,a=3){let c=o()*6.28,l=a*2*Math.PI/t;s.fillStyle=r,s.beginPath();for(let h=0;h<=t;h+=8){let u=e+Math.sin(h*l+c)*n+Math.sin(h*l*2.3+c*1.7)*n*.35;h===0?s.moveTo(h,u):s.lineTo(h,u)}for(let h=t;h>=0;h-=8){let u=e+i+Math.sin(h*l+c)*n+Math.sin(h*l*2.3+c*1.7)*n*.35;s.lineTo(h,u)}s.closePath(),s.fill()}var fh=[{num:1,kr:"\uC218\uC131",en:"Mercury",hue:30,accent:"#b9b4ac",type:"mercury"},{num:2,kr:"\uAE08\uC131",en:"Venus",hue:44,accent:"#f0c56a",type:"venus"},{num:3,kr:"\uC9C0\uAD6C",en:"Earth",hue:205,accent:"#4ea8ff",type:"earth"},{num:4,kr:"\uD654\uC131",en:"Mars",hue:16,accent:"#ff6a3d",type:"mars"},{num:5,kr:"\uBAA9\uC131",en:"Jupiter",hue:28,accent:"#ffb066",type:"jupiter"},{num:6,kr:"\uD1A0\uC131",en:"Saturn",hue:45,accent:"#ffd98a",type:"saturn"},{num:7,kr:"\uCC9C\uC655\uC131",en:"Uranus",hue:184,accent:"#7fe3ee",type:"uranus"},{num:8,kr:"\uD574\uC655\uC131",en:"Neptune",hue:224,accent:"#5a7cff",type:"neptune"},{num:9,kr:"\uBA85\uC655\uC131",en:"Pluto",hue:34,accent:"#e2c7a2",type:"pluto"}];function v1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#6f6b66"),i.addColorStop(.5,"#9b968f"),i.addColorStop(1,"#605c58"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let r=0;r<26;r++)ye(s,n()*t,n()*e,20+n()*50,n()>.5?"rgba(60,57,54,0.35)":"rgba(190,185,176,0.28)",1,.7);Pr(s,t,e,n,90,"rgba(46,43,40,0.5)","rgba(230,225,215,0.2)"),$i(s,t,e,n,260,!0,.1),gn(s,t,e)}function y1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#c99a4c"),i.addColorStop(.5,"#f4dfae"),i.addColorStop(1,"#b8883f"),s.fillStyle=i,s.fillRect(0,0,t,e);let r=["rgba(255,244,214,0.85)","rgba(224,176,92,0.75)","rgba(250,226,170,0.7)","rgba(196,140,58,0.55)"];for(let o=0;o<18;o++)Lr(s,t,o/18*e+(n()-.5)*10,9+n()*12,6+n()*16,r[o%r.length],n,2+o%3);for(let o=0;o<8;o++)ye(s,n()*t,n()*e,30+n()*60,"rgba(255,248,225,0.42)",1,.55);gn(s,t,e,"rgba(90,60,10,0.35)","rgba(0,0,0,0)","rgba(80,50,10,0.4)")}function _1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#1a4fb8"),i.addColorStop(.5,"#1f6fde"),i.addColorStop(1,"#173f9c"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let a=0;a<20;a++)ye(s,n()*t,n()*e,30+n()*50,"rgba(70,150,255,0.30)",1,.7);let r=["#3e8f43","#5aa64b","#2f7440","#8f9150","#a58b5a"],o=11;for(let a=0;a<o;a++){let c=n()*t,l=30+n()*(e-60),h=5+Math.floor(n()*7);for(let u=0;u<h;u++){let d=n()*6.28,f=n()*44;ye(s,c+Math.cos(d)*f*1.4,l+Math.sin(d)*f*.65,10+n()*22,r[Math.floor(n()*r.length)],.92,.8)}}for(let a of[0,1]){let c=a?e:0;ye(s,t*.3,c,60,"rgba(240,250,255,0.95)",1,.42),ye(s,t*.8,c,52,"rgba(240,250,255,0.9)",1,.42)}for(let a=0;a<34;a++){let c=n()*t,l=16+n()*(e-32);for(let h=0;h<4;h++)ye(s,c+(n()-.5)*46,l+(n()-.5)*10,9+n()*16,"rgba(255,255,255,0.5)",.8,.5)}gn(s,t,e,"rgba(0,0,30,0.3)","rgba(0,0,0,0)","rgba(0,0,40,0.4)")}function b1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#a83a1c"),i.addColorStop(.5,"#d06134"),i.addColorStop(1,"#93301a"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let o=0;o<26;o++)ye(s,n()*t,n()*e,20+n()*56,n()>.45?"rgba(96,34,18,0.5)":"rgba(232,130,84,0.35)",1,.7);s.strokeStyle="rgba(70,22,12,0.75)",s.lineWidth=7,s.lineCap="round",s.beginPath();let r=e*.56;s.moveTo(t*.12,r);for(let o=t*.12;o<t*.62;o+=12)r+=(n()-.5)*7,s.lineTo(o,r);s.stroke(),s.strokeStyle="rgba(250,170,120,0.25)",s.lineWidth=2,s.stroke(),ye(s,t*.5,0,70,"rgba(255,248,240,0.95)",1,.36),ye(s,t*.5,e,46,"rgba(255,248,240,0.85)",1,.34),Pr(s,t,e,n,26,"rgba(70,22,10,0.4)","rgba(255,190,150,0.18)"),$i(s,t,e,n,200,!0,.08),gn(s,t,e,"rgba(40,10,0,0.3)","rgba(0,0,0,0)","rgba(40,10,0,0.4)")}function M1(s,t,e,n){let i=["#d8b48a","#b7794a","#f0dcc0","#c98d55","#e8c9a0","#9c6238","#e2bf94","#f4e7d2","#c08652","#a86b40"];s.fillStyle="#d9b58c",s.fillRect(0,0,t,e);let r=0,o=0;for(;r<e;){let d=8+n()*20;Lr(s,t,r,5+n()*5,d,i[o%i.length],n,2+o%3),s.globalAlpha=.25;for(let f=0;f<12;f++){s.strokeStyle=n()>.5?"#fff3e0":"#7a4a28",s.lineWidth=1+n()*2;let m=n()*t,x=r+n()*d;s.beginPath(),s.moveTo(m,x),s.bezierCurveTo(m+14,x+(n()-.5)*8,m+26,x+(n()-.5)*8,m+40,x+(n()-.5)*5),s.stroke()}s.globalAlpha=1,r+=d,o++}let a=t*.62,c=e*.64,l=46,h=25,u=s.createRadialGradient(a,c,2,a,c,l);u.addColorStop(0,"#e0674a"),u.addColorStop(.45,"#c4472c"),u.addColorStop(.8,"#9d3320"),u.addColorStop(1,"rgba(160,80,50,0)"),s.save(),s.translate(a,c),s.scale(1,h/l),s.translate(-a,-c),s.fillStyle=u,s.beginPath(),s.arc(a,c,l,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255,220,200,0.45)",s.lineWidth=3,s.beginPath(),s.arc(a,c,l*.78,0,Math.PI*2),s.stroke(),s.restore(),gn(s,t,e,"rgba(60,30,0,0.35)","rgba(0,0,0,0)","rgba(50,25,0,0.4)")}function w1(s,t,e,n){let i=["#e9cf96","#d8b46e","#f4e3ba","#cfa65f","#efe0bd","#dcbf84"];s.fillStyle="#e2c489",s.fillRect(0,0,t,e);let r=0,o=0;for(;r<e;){let a=10+n()*18;Lr(s,t,r,3+n()*3,a,i[o%i.length],n,2+o%2),r+=a,o++}gn(s,t,e,"rgba(80,50,0,0.32)","rgba(0,0,0,0)","rgba(70,40,0,0.42)")}function S1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#5cc3d6"),i.addColorStop(.5,"#93e2ea"),i.addColorStop(1,"#49a9c0"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let r=0;r<9;r++)Lr(s,t,r/9*e+n()*10,3,5+n()*6,r%2?"rgba(255,255,255,0.16)":"rgba(40,140,170,0.18)",n,2);for(let r=0;r<10;r++)ye(s,n()*t,n()*e,26+n()*40,"rgba(220,255,255,0.16)",1,.6);gn(s,t,e,"rgba(0,50,70,0.32)","rgba(0,0,0,0)","rgba(0,40,60,0.4)")}function E1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#162f8f"),i.addColorStop(.5,"#2a55d6"),i.addColorStop(1,"#122a80"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let c=0;c<12;c++)ye(s,n()*t,n()*e,24+n()*44,"rgba(90,130,255,0.22)",1,.65);s.lineCap="round";for(let c=0;c<12;c++){let l=26+n()*(e-52),h=n()*t,u=30+n()*70;s.strokeStyle=`rgba(210,230,255,${.2+n()*.3})`,s.lineWidth=2+n()*3,s.beginPath(),s.moveTo(h,l),s.quadraticCurveTo(h+u*.5,l-5,h+u,l+2),s.stroke()}let r=t*.34,o=e*.58,a=s.createRadialGradient(r,o,2,r,o,30);a.addColorStop(0,"rgba(8,16,70,0.9)"),a.addColorStop(.7,"rgba(10,20,90,0.5)"),a.addColorStop(1,"rgba(10,20,90,0)"),s.save(),s.translate(r,o),s.scale(1,.6),s.translate(-r,-o),s.fillStyle=a,s.beginPath(),s.arc(r,o,30,0,Math.PI*2),s.fill(),s.restore(),gn(s,t,e,"rgba(0,0,40,0.32)","rgba(0,0,0,0)","rgba(0,0,40,0.42)")}function T1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#b49a78"),i.addColorStop(.5,"#e0cba6"),i.addColorStop(1,"#a58a68"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let c=0;c<20;c++)ye(s,n()*t,n()*e,18+n()*40,n()>.5?"rgba(120,92,64,0.42)":"rgba(245,232,210,0.4)",1,.7);let r=t*.56,o=e*.6,a=34;s.fillStyle="rgba(248,238,220,0.92)",s.beginPath(),s.moveTo(r,o+a*1.15),s.bezierCurveTo(r-a*1.5,o+a*.1,r-a*.95,o-a*.85,r,o-a*.3),s.bezierCurveTo(r+a*.95,o-a*.85,r+a*1.5,o+a*.1,r,o+a*1.15),s.fill(),Pr(s,t,e,n,14,"rgba(90,66,44,0.35)","rgba(255,245,225,0.18)"),gn(s,t,e,"rgba(60,40,10,0.3)","rgba(0,0,0,0)","rgba(60,40,10,0.4)")}var A1={mercury:v1,venus:y1,earth:_1,mars:b1,jupiter:M1,saturn:w1,uranus:S1,neptune:E1,pluto:T1};function Qd(s){let n=Ze(512,256),i=n.getContext("2d"),r=Pn(Yi("planet-"+s.en));return A1[s.type](i,512,256,r),n}function C1(s){let t=(s*137.508+205)%360,e=(t+140+s*53%70)%360,n=(t+42)%360;return{h0:t,h1:e,h2:n,c0:Ln(t,82,56),c1:Ln(e,78,60),c2:Ln(n,92,70),dark:Ln(t,48,11),deep:Ln(e,55,14),accent:Ln(e,92,68)}}var Jd=["nebula","comet","exoplanet","asteroid","cryo","lava"];function Kd(s){return Jd[(s-10)%Jd.length]}function tf(s){return(s*7+3)%11<3}function R1(s,t,e,n,i){let r=s.createLinearGradient(0,0,t,e);r.addColorStop(0,i.dark),r.addColorStop(.5,i.deep),r.addColorStop(1,i.dark),s.fillStyle=r,s.fillRect(0,0,t,e);for(let o=0;o<9;o++){let a=[i.c0,i.c1,i.c2,"rgba(255,255,255,0.85)"][o%4];ye(s,n()*t,n()*e,18+n()*46,a,.55+n()*.3,.7+n()*.5)}s.strokeStyle=i.c2,s.globalAlpha=.5,s.lineWidth=3;for(let o=0;o<4;o++){s.beginPath();let a=n()*t,c=n()*e;s.moveTo(a,c),s.bezierCurveTo(a+30,c+(n()-.5)*40,a+50,c+(n()-.5)*40,a+80,c+(n()-.5)*30),s.stroke()}s.globalAlpha=1,$i(s,t,e,n,70,!0,.55)}function I1(s,t,e,n,i){let r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,i.deep),r.addColorStop(.5,i.dark),r.addColorStop(1,i.deep),s.fillStyle=r,s.fillRect(0,0,t,e),$i(s,t,e,n,50,!0,.4);let o=-.5+n()*1,a=t*(.25+n()*.5),c=e*(.3+n()*.4);s.save(),s.translate(a,c),s.rotate(o);let l=s.createLinearGradient(-90,0,90,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.35,i.c0),l.addColorStop(.5,"#ffffff"),l.addColorStop(.62,i.c2),l.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=l,s.beginPath(),s.moveTo(-90,0),s.quadraticCurveTo(0,-16,90,0),s.quadraticCurveTo(0,16,-90,0),s.fill(),s.globalAlpha=.8,s.fillStyle="#ffffff",s.beginPath(),s.arc(8,0,7,0,Math.PI*2),s.fill(),s.restore(),ye(s,a,c,30,i.c2,.6,1)}function P1(s,t,e,n,i){s.fillStyle=i.dark,s.fillRect(0,0,t,e);let r=0,o=0;for(;r<e;){let a=8+n()*18,c=[i.c0,i.c1,i.c2,i.dark,i.deep][o%5];Lr(s,t,r,4+n()*5,a,c,n,2+o%3),r+=a,o++}ye(s,n()*t,e*(.35+n()*.3),28+n()*16,i.c2,.7,.6),ye(s,n()*t,e*(.3+n()*.4),22,i.c1,.5,.5),gn(s,t,e,"rgba(0,0,10,0.35)","rgba(0,0,0,0)","rgba(0,0,10,0.42)")}function L1(s,t,e,n,i){let r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,"#5a5348"),r.addColorStop(.5,"#8b8172"),r.addColorStop(1,"#4d463c"),s.fillStyle=r,s.fillRect(0,0,t,e);for(let o=0;o<18;o++)ye(s,n()*t,n()*e,14+n()*34,n()>.5?"rgba(40,36,30,0.45)":"rgba(190,180,165,0.28)",1,.75);Pr(s,t,e,n,40,"rgba(30,26,22,0.55)","rgba(230,220,205,0.2)"),s.strokeStyle=i.c0,s.lineWidth=2.4,s.globalAlpha=.85,s.lineCap="round";for(let o=0;o<3;o++){let a=n()*t,c=n()*e;s.beginPath(),s.moveTo(a,c);for(let l=0;l<6;l++)a+=(n()-.5)*46,c+=(n()-.4)*30,s.lineTo(a,c);s.stroke()}s.globalAlpha=1,$i(s,t,e,n,90,!0,.16)}function N1(s,t,e,n,i){let r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,Ln(i.h0,45,72)),r.addColorStop(.5,Ln(i.h0,30,90)),r.addColorStop(1,Ln(i.h1,40,62)),s.fillStyle=r,s.fillRect(0,0,t,e);for(let o=0;o<8;o++)ye(s,n()*t,n()*e,22+n()*40,"rgba(255,255,255,0.4)",1,.7);s.lineCap="round";for(let o=0;o<14;o++){s.strokeStyle=n()>.5?Ln(i.h1,70,45,.55):"rgba(255,255,255,0.75)",s.lineWidth=1.2+n()*2;let a=n()*t,c=n()*e;s.beginPath(),s.moveTo(a,c);for(let l=0;l<4;l++)a+=(n()-.5)*50,c+=(n()-.5)*26,s.lineTo(a,c);s.stroke()}gn(s,t,e,"rgba(0,20,40,0.25)","rgba(0,0,0,0)","rgba(0,20,40,0.3)")}function D1(s,t,e,n,i){s.fillStyle="#141018",s.fillRect(0,0,t,e);for(let r=0;r<14;r++)ye(s,n()*t,n()*e,14+n()*30,i.deep,.8,.8);for(let r=0;r<12;r++){let o=i.c2;s.strokeStyle=o,s.lineWidth=4.5,s.globalAlpha=.25,s.lineCap="round";let a=n()*t,c=n()*e,l=[[a,c]];for(let h=0;h<5;h++)a+=(n()-.5)*44,c+=(n()-.35)*24,l.push([a,c]);for(let h of[5,2.2]){s.lineWidth=h,s.globalAlpha=h===5?.3:.95,s.strokeStyle=h===5?i.c0:o,s.beginPath(),s.moveTo(l[0][0],l[0][1]);for(let u=1;u<l.length;u++)s.lineTo(l[u][0],l[u][1]);s.stroke()}}s.globalAlpha=1,ye(s,n()*t,n()*e,30,i.c0,.45,.7)}var F1={nebula:R1,comet:I1,exoplanet:P1,asteroid:L1,cryo:N1,lava:D1};function ef(s){let n=Ze(256,128),i=n.getContext("2d"),r=Pn(Yi("marble-"+s)),o=C1(s);return F1[Kd(s)](i,256,128,r,o),{canvas:n,palette:o,style:Kd(s)}}function nf(s,{gap:t=!0,opacity:e=.9}={}){let r=Ze(128,4),o=r.getContext("2d");o.clearRect(0,0,128,4);let a=o.createLinearGradient(0,0,128,0);a.addColorStop(0,mn(s,0)),a.addColorStop(.08,mn(s,.75*e)),a.addColorStop(.42,mn(s,e)),t&&(a.addColorStop(.58,mn(s,.15)),a.addColorStop(.64,mn(s,.04)),a.addColorStop(.7,mn(s,.9*e))),a.addColorStop(.9,mn(s,.55*e)),a.addColorStop(1,mn(s,0)),o.fillStyle=a,o.fillRect(0,0,128,4);let c=new Le(r);return c.colorSpace=ce,c}function mn(s,t){let e=new Dt(s);return`rgba(${Math.round(e.r*255)},${Math.round(e.g*255)},${Math.round(e.b*255)},${t})`}function Ma(s="rgba(255,255,255,1)",t="rgba(120,200,255,0.45)"){let n=Ze(128,128),i=n.getContext("2d"),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,s),r.addColorStop(.25,t),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128),new Le(n)}function sf(){let t=Ze(64,64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.2,"rgba(255,255,255,0.85)"),n.addColorStop(.5,"rgba(160,200,255,0.25)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new Le(t)}function rf(s,t){let n=Ze(256,256),i=n.getContext("2d");for(let o=0;o<6;o++){let a=256*(.25+Math.random()*.5),c=256*(.25+Math.random()*.5);ye(i,a,c,256*(.25+Math.random()*.25),o%2?s:t,.5,.7+Math.random()*.4)}let r=i.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.6,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,0.9)"),i.globalCompositeOperation="destination-out",i.fillStyle=r,i.fillRect(0,0,256,256),i.globalCompositeOperation="source-over",new Le(n)}function of(s,t){let n=Ze(128,128),i=n.getContext("2d");i.clearRect(0,0,128,128),i.beginPath(),i.arc(128/2,128/2,52,0,Math.PI*2),i.fillStyle="rgba(4,8,24,0.86)",i.fill(),i.lineWidth=7,i.strokeStyle=t,i.stroke(),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font=`800 ${s>99?46:s>9?56:66}px Pretendard, system-ui, -apple-system, "Segoe UI", sans-serif`,i.fillText(String(s),128/2,128/2+4);let r=new Le(n);return r.colorSpace=ce,r}function af(){let e=Ze(1024,512),n=e.getContext("2d"),i=Pn(424242),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,"#4b3cb0"),r.addColorStop(.3,"#3a34a0"),r.addColorStop(.7,"#1d2a6e"),r.addColorStop(1,"#0b1038"),n.fillStyle=r,n.fillRect(0,0,1024,512);let o=["rgba(94,231,255,0.85)","rgba(255,95,210,0.75)","rgba(255,209,102,0.7)","rgba(167,139,250,0.8)","rgba(255,255,255,0.9)"];for(let c=0;c<9;c++){let l=o[c%o.length],h=c/9*1024;for(let u=-1;u<=1;u++){let d=h+u*1024,f=-20;for(n.strokeStyle=l,n.lineCap="round";f<532;){let m=70+i()*90,x=34+i()*26,g=(i()-.5)*26;n.globalAlpha=.1+i()*.3,n.lineWidth=1.2+i()*5,n.beginPath(),n.moveTo(d,f),n.bezierCurveTo(d+m*.45,f+g,d+m*.6,f+x-g,d+m,f+x),n.stroke(),d+=m,f+=x}}}n.globalAlpha=1,n.globalAlpha=1;for(let c=0;c<520;c++){let l=i()*1024,h=i()*512,u=.6+i()*1.8;n.fillStyle=i()>.7?"rgba(255,225,170,0.9)":"rgba(210,240,255,0.85)",n.beginPath(),n.arc(l,h,u,0,Math.PI*2),n.fill()}for(let c=0;c<6;c++){let l=c/6*512+20,h=n.createLinearGradient(0,l-14,0,l+14);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,"rgba(140,200,255,0.16)"),h.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=h,n.fillRect(0,l-14,1024,28)}let a=new Le(e);return a.colorSpace=ce,a.wrapS=wn,a.wrapT=Gn,a.anisotropy=4,a}function cf(s){let n=Ze(512,1024),i=n.getContext("2d"),r=Pn(9911),o=i.createLinearGradient(0,0,0,1024);o.addColorStop(0,"#060a22"),o.addColorStop(.5,"#0a1233"),o.addColorStop(1,"#070b26"),i.fillStyle=o,i.fillRect(0,0,512,1024);for(let c=0;c<16;c++)ye(i,r()*512,r()*1024,60+r()*120,c%2?"rgba(70,60,190,0.22)":"rgba(30,120,170,0.18)",1,.8);i.strokeStyle="rgba(94,231,255,0.10)",i.lineWidth=2;for(let c=0;c<=512;c+=64)i.beginPath(),i.moveTo(c,0),i.lineTo(c,1024),i.stroke();for(let c=0;c<=1024;c+=64)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();i.strokeStyle="rgba(255,209,102,0.12)",i.lineWidth=3;for(let c of[150,260,380])i.beginPath(),i.arc(512/2,1024*.62,c,0,Math.PI*2),i.stroke();$i(i,512,1024,r,380,!0,.5);let a=new Le(n);return a.colorSpace=ce,a.anisotropy=4,a}function lf(s){let n=Ze(128,128),i=n.getContext("2d");i.clearRect(0,0,128,128),i.lineWidth=16,i.lineCap="round",i.lineJoin="round";for(let o=0;o<2;o++){let a=24+o*64;i.strokeStyle=s,i.globalAlpha=o===0?.95:.55,i.beginPath(),i.moveTo(18,a),i.lineTo(128/2,a+34),i.lineTo(110,a),i.stroke()}i.globalAlpha=1;let r=new Le(n);return r.colorSpace=ce,r.wrapS=wn,r.wrapT=wn,r}function hf(s){let e=Ze(256,256),n=e.getContext("2d"),i=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.18,mn(s,.95)),i.addColorStop(.5,mn(s,.45)),i.addColorStop(.85,mn(s,.08)),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,256,256),n.strokeStyle="rgba(255,255,255,0.75)",n.lineWidth=5,n.lineCap="round";for(let o=0;o<3;o++){n.beginPath();for(let a=0;a<=40;a++){let c=a/40,l=10+c*112,h=o*2.094+c*3.6,u=256/2+Math.cos(h)*l,d=256/2+Math.sin(h)*l;a===0?n.moveTo(u,d):n.lineTo(u,d)}n.stroke()}let r=new Le(e);return r.colorSpace=ce,r}function uf(s){let n=Ze(256,128),i=n.getContext("2d"),r=Pn(s*7919+17),o=i.createLinearGradient(0,0,0,128);o.addColorStop(0,"#6a6157"),o.addColorStop(.5,"#9a8f80"),o.addColorStop(1,"#584f46"),i.fillStyle=o,i.fillRect(0,0,256,128);for(let c=0;c<22;c++)ye(i,r()*256,r()*128,12+r()*36,r()>.5?"rgba(40,34,28,0.5)":"rgba(210,196,176,0.3)",1,.8);Pr(i,256,128,r,46,"rgba(28,24,20,0.6)","rgba(230,220,200,0.22)"),$i(i,256,128,r,120,!0,.15);let a=new Le(n);return a.colorSpace=ce,a}function df(){let t=Ze(128,128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,120,220,0.75)"),n.addColorStop(.75,"rgba(150,80,255,0.25)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new Le(t);return i.colorSpace=ce,i}function ff(){let t=Ze(32,32),e=t.getContext("2d"),n=e.createRadialGradient(32/2,32/2,0,32/2,32/2,32/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.45,"rgba(255,255,255,0.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,32,32),new Le(t)}var Sa=.3,ph=new Map;function Ea(s){if(ph.has(s))return ph.get(s);let t;if(s<=9&&fh[s-1]){let e=fh[s-1];t={num:s,name:e.kr,en:e.en,canvas:Qd(e),style:e.type,glow:e.accent,isPlanet:!0,palette:{c0:e.accent,c1:e.accent,c2:"#ffffff",dark:"#0a1030",deep:"#101840",accent:e.accent,h0:e.hue,h1:e.hue,h2:e.hue},swatch:e.accent}}else{let{canvas:e,palette:n,style:i}=ef(s);t={num:s,name:dh(s),en:"Space Marble "+s,canvas:e,palette:n,style:i,glow:n.c1,isPlanet:!1,swatch:n.c1}}return t.ring=U1(s,t),ph.set(s,t),t}function U1(s,t){return s===6?{inner:1.4,outer:2.38,tilt:26.7,opacity:.95,gap:!0,color:"#f6dc9a"}:s===7?{inner:1.62,outer:1.88,tilt:80,opacity:.85,gap:!1,color:"#9feef5"}:s>=10&&tf(s)?{inner:1.5,outer:2.05,tilt:12+s*37%52,opacity:.88,gap:!1,color:t.palette.accent}:null}var wa=null;function Nr(){return wa||(wa={geoHi:new jn(Sa,28,20),geoLo:new jn(Sa,18,12),glowTex:Ma("rgba(255,255,255,0.95)","rgba(140,190,255,0.35)"),ringTexCache:new Map,ringGeoCache:new Map},wa)}function z1(s,t){let e=s.toFixed(3)+":"+t.toFixed(3),n=Nr();if(n.ringGeoCache.has(e))return n.ringGeoCache.get(e);let i=new Xo(s,t,56,1),r=i.attributes.position,o=i.attributes.uv;for(let a=0;a<r.count;a++){let c=Math.hypot(r.getX(a),r.getY(a));o.setXY(a,(c-s)/(t-s),.5)}return n.ringGeoCache.set(e,i),i}function pf(s,t){let e=Nr(),n=s.color+":"+s.gap+":"+s.opacity,i=e.ringTexCache.get(n);i||(i=nf(s.color,{gap:s.gap,opacity:s.opacity}),e.ringTexCache.set(n,i));let r=new Ge({map:i,transparent:!0,side:Ee,depthWrite:!1,toneMapped:!1}),o=new $t(z1(s.inner,s.outer),r);o.rotation.x=Math.PI/2;let a=new ze;return a.add(o),a.rotation.z=s.tilt*Math.PI/180,a.scale.setScalar(t),a}function mf(s,{low:t=!1}={}){let e=Nr(),n=new Le(s.canvas);n.colorSpace=ce,n.anisotropy=4,n.needsUpdate=!0;let i=new We({map:n,roughness:.46,metalness:.05,emissive:16777215,emissiveMap:n,emissiveIntensity:.52}),r=new ze,o=new $t(t?e.geoLo:e.geoHi,i);r.add(o),s.ring&&r.add(pf(s.ring,Sa));let a=new An({map:e.glowTex,color:s.glow,transparent:!0,opacity:.32,blending:He,depthWrite:!1,depthTest:!0}),c=new Zn(a);c.scale.setScalar(Sa*3.6),r.add(c);let l=of(s.num,s.glow),h=new An({map:l,transparent:!0,depthTest:!1,depthWrite:!1}),u=new Zn(h);return u.scale.set(.42,.42,1),u.renderOrder=20,{body:r,badge:u,mat:i,halo:c,badgeMat:h,tex:n}}var Xs=null;function gf(s){if(!Xs){let a=new Rs({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});a.setSize(220,220,!1),a.setPixelRatio(1),a.outputColorSpace=ce,a.toneMapping=pr,a.toneMappingExposure=1.15;let c=new Is,l=new De(26,1,.1,20);l.position.set(0,.15,4.4),l.lookAt(0,0,0);let h=new _i(16777215,2.6);h.position.set(2.5,2.2,4);let u=new _i(6737151,1.4);u.position.set(-3,-1,-2),c.add(new Ds(8952268,.9),h,u),Xs={renderer:a,scene:c,camera:l,holder:new ze},Xs.scene.add(Xs.holder)}let{renderer:t,scene:e,holder:n}=Xs;n.clear();let i=new Le(s.canvas);i.colorSpace=ce;let r=new We({map:i,roughness:.42,metalness:.05,emissive:16777215,emissiveMap:i,emissiveIntensity:.3}),o=new $t(new jn(1,48,32),r);return o.rotation.y=-.55,o.rotation.x=.12,n.add(o),s.ring&&n.add(pf(s.ring,1)),t.render(e,Xs.camera),t.domElement.toDataURL("image/png")}var xf=s=>new Sn(s[0],s[1],s[2],s[3]);function vf(s,t,e){let n=new ze;s.add(n);let i=[],r=[],o={},a=Ma("rgba(255,255,255,0.95)","rgba(255,255,255,0.4)"),c=(_,A,M=.55)=>{let C=_+M;o[C]||(o[C]=new An({map:a,color:_,transparent:!0,opacity:M,blending:He,depthWrite:!1}));let N=new Zn(o[C]);return N.scale.setScalar(A),N},l=(_,A=.75)=>new ur({color:_,transparent:!0,opacity:A,toneMapped:!1}),h=(_,A=.7,M=.25)=>new We({color:new Dt("#060d24").lerp(new Dt(_),.1),emissive:new Dt(_),emissiveIntensity:M,roughness:.42,metalness:.35,transparent:A<1,opacity:A}),u=_=>e&&e.bodies.find(A=>A.userData&&A.userData.solid===_)||null,d=(_,A,M,C)=>{let N=new Ho(new qo(A),l(M,C));_.add(N)},f={rimWall:null},m=af(),x=cf(),g=df(),p={},v={},w={};for(let _ of t.solids){let A=_.style||{},M=A.kind||"panel";if(M==="hidden")continue;let C=new ze,N=_.pos||[0,0,0];C.position.set(N[0],N[1],N[2]),_.quat&&C.quaternion.copy(xf(_.quat)),n.add(C);let y=(A.kind==="spinner"||A.kind==="bumper"||A.kind==="peg",C);(_.shapePos||_.shapeQuat)&&(y=new ze,_.shapePos&&y.position.set(_.shapePos[0],_.shapePos[1],_.shapePos[2]),_.shapeQuat&&y.quaternion.copy(xf(_.shapeQuat)),C.add(y));let I=_.motion?u(_):null;switch(_.motion&&I&&i.push({holder:C,body:I}),M){case"funnelShell":{let L=[];for(let X=0;X<=44;X++){let U=X/44,Y=A.throatR+(A.rimR-A.throatR)*U,tt=A.throatY+(A.rimY-A.throatY)*Math.pow(U,A.exp);L.push(new Ft(Y,tt))}let P=new Go(L,96),B=new We({map:m,emissiveMap:m,emissive:16777215,emissiveIntensity:.6,roughness:.5,metalness:.25,side:Ee}),F=new $t(P,B);y.add(F);for(let X of[.34,.58,.82]){let U=A.throatR+(A.rimR-A.throatR)*X,Y=A.throatY+(A.rimY-A.throatY)*Math.pow(X,A.exp)+.05,tt=new Ls(U,.035,8,96),st=new $t(tt,new Ge({color:X>.7?"#5ee7ff":"#ff7ad9",transparent:!0,opacity:.55,toneMapped:!1}));st.rotation.x=Math.PI/2,st.position.y=Y,n.add(st)}r.push({tex:m,ax:.03,ay:0});break}case"rimWall":{if(!f.rimWall){let L=Math.hypot(_.pos[0],_.pos[2])+_.half[2],T=new dr(L,L,_.half[1]*2,72,1,!0),P=new We({color:"#3fc9ff",emissive:"#1a7fa8",emissiveIntensity:.55,transparent:!0,opacity:.075,roughness:.15,metalness:.1,side:Ee,depthWrite:!1}),B=new $t(T,P);B.position.set(0,_.pos[1],0),n.add(B),f.rimWall=B}break}case"rimRing":case"throatRing":{let L=new Ls(A.radius,A.tube,10,120),T=new Ge({color:A.color,toneMapped:!1}),P=new $t(L,T);P.rotation.x=Math.PI/2,y.add(P);let B=c(A.color,A.radius*2.6,.18);y.add(B);break}case"throatGlow":case"disc":{let L=new Wo(A.radius||1,48),T=new Ge({map:g,transparent:!0,opacity:.9,blending:He,depthWrite:!1,toneMapped:!1,side:Ee}),P=new $t(L,T);P.rotation.x=-Math.PI/2,y.add(P),r.push({tex:g,rotate:.8,mesh:P});break}case"portal":{let L=A.radius||.8,T=A.color||"#5ee7ff",P=new $t(new Ls(L,L*.12,12,64),new Ge({color:T,toneMapped:!1}));y.add(P),_.quat||(C.rotation.x=-Math.PI/2),v[T]||(v[T]=hf(T));let B=new $t(new yi(L*2.7,L*2.7),new Ge({map:v[T],transparent:!0,blending:He,depthWrite:!1,toneMapped:!1,side:Ee}));B.position.z-=.02,y.add(B),r.push({rotate:1.6,mesh:B});let F=c(T,L*7,.5);F.position.z+=.1,y.add(F);let X=c(T,L*9,.22);X.scale.set(L*3.2,L*12,1),X.position.z+=.05,y.add(X);break}case"board":{let L=new Ye(_.half[0]*2,_.half[1]*2,_.half[2]*2),T=new We({map:x,emissiveMap:x,emissive:16777215,emissiveIntensity:.35,roughness:.55,metalness:.3,color:10466534});y.add(new $t(L,T)),d(y,L,"#5ee7ff",.6);break}case"rail":case"funnelWall":{let L=new Ye(_.half[0]*2,_.half[1]*2,_.half[2]*2),T=A.color||"#5ee7ff";y.add(new $t(L,h(T,.2,.3))),d(y,L,T,.62);break}case"ramp":{let L=new Ye(_.half[0]*2,_.half[1]*2,_.half[2]*2),T=A.color||"#5ee7ff";y.add(new $t(L,h(T,.9,.16))),d(y,L,T,.95);break}case"glassWall":{let L=new Ye(_.half[0]*2,_.half[1]*2,_.half[2]*2),T=new We({color:"#3fc9ff",emissive:"#175e86",emissiveIntensity:.5,transparent:!0,opacity:.055,roughness:.1,metalness:0,side:Ee,depthWrite:!1});y.add(new $t(L,T));break}case"island":{let L=new Ye(_.half[0]*2,_.half[1]*2,_.half[2]*2),T=A.color||"#a78bfa";y.add(new $t(L,h(T,.85,.4))),d(y,L,T,.95);break}case"peg":{let L=new dr(_.half?.1:(A.r||.3)*.8,A.r||.3,A.h||1,18),T=A.color||"#5ee7ff",P=new We({color:T,emissive:T,emissiveIntensity:1,roughness:.3,metalness:.2,toneMapped:!1}),B=new $t(L,P);B.rotation.z=0,y.add(B);let F=c(T,(A.r||.3)*5,.3);F.position.y=.2,y.add(F);break}case"bumper":{let L=new jn(A.r||.4,22,16),T=A.color||"#ff5fd2",P=new We({color:T,emissive:T,emissiveIntensity:.72,roughness:.3,metalness:.2});y.add(new $t(L,P)),y.add(c(T,(A.r||.4)*4.6,.6)),r.push({pulse:!0,sprite:y.children[y.children.length-1],base:(A.r||.4)*4.6,phase:(N[0]||0)+(N[2]||0)});break}case"asteroid":{let L=A.seed||1;w[L]||(w[L]=uf(L));let T=new jn(A.r||.7,26,18),P=new We({map:w[L],roughness:.85,metalness:.1,emissive:3351108,emissiveIntensity:.35});y.add(new $t(T,P));let B=c("#a78bfa",(A.r||.7)*3,.22);y.add(B);break}case"spinner":{let L=new Ye(_.half[0]*2,_.half[1]*2,_.half[2]*2),T=A.color||"#ffd166",P=new We({color:T,emissive:T,emissiveIntensity:1.15,roughness:.3,metalness:.25,toneMapped:!1});y.add(new $t(L,P)),d(y,L,"#ffffff",.85);let B=c(T,Math.max(.9,(A.length||1.6)*.9),.32);y.add(B);break}case"boostPad":case"boostStrip":{let L=A.color||"#5ee7ff";p[L]||(p[L]=lf(L));let T=p[L].clone();T.needsUpdate=!0,T.wrapS=wn,T.wrapT=wn,T.repeat.set(Math.max(1,Math.round((A.w||2)/.9)),Math.max(1,Math.round((A.len||1)/.9)));let P=new yi(A.w||1,A.len||1),B=new Ge({map:T,transparent:!0,opacity:.85,blending:He,depthWrite:!1,toneMapped:!1,side:Ee}),F=new $t(P,B);y.add(F),r.push({tex:T,ay:-1.6});let X=new $t(new yi((A.w||1)*1.05,(A.len||1)*1.05),new Ge({color:L,transparent:!0,opacity:.16,blending:He,depthWrite:!1,toneMapped:!1,side:Ee}));X.position.z-=.012,y.add(X);break}case"railEdge":{let L=new Ye(_.half[0]*2,_.half[1]*2,_.half[2]*2),T=new Ge({color:A.color||"#5ee7ff",toneMapped:!1,transparent:!0,opacity:.95});y.add(new $t(L,T));break}default:if(_.half){let L=new Ye(_.half[0]*2,_.half[1]*2,_.half[2]*2);y.add(new $t(L,h("#5ee7ff",.6,.3))),d(y,L,"#5ee7ff",.6)}}}return{root:n,update(_,A){for(let M of i)M.holder.position.set(M.body.position.x,M.body.position.y,M.body.position.z),M.holder.quaternion.set(M.body.quaternion.x,M.body.quaternion.y,M.body.quaternion.z,M.body.quaternion.w);for(let M of r)if(M.tex&&(M.ax&&(M.tex.offset.x=(M.tex.offset.x+M.ax*_)%1),M.ay&&(M.tex.offset.y=(M.tex.offset.y+M.ay*_)%1)),M.rotate&&M.mesh&&(M.mesh.rotation.z-=M.rotate*_),M.pulse&&M.sprite){let C=M.base*(1+.16*Math.sin(A*4.2+M.phase));M.sprite.scale.setScalar(C)}},dispose(){s.remove(n),n.traverse(_=>{_.geometry&&_.geometry.dispose()})}}}function yf(s){let t=new Rs({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setClearColor(0,0),t.outputColorSpace=ce,t.toneMapping=pr,t.toneMappingExposure=1.12;let e=!1;try{let p=t.getContext(),v=p.getExtension("WEBGL_debug_renderer_info"),w=v?String(p.getParameter(v.UNMASKED_RENDERER_WEBGL)):"";e=/swiftshader|llvmpipe|software|basic render/i.test(w)}catch{e=!1}let n=new Is;n.fog=new zo(329752,.0085);let i=new De(42,1,.1,400);i.position.set(0,0,24),n.add(new Ds(5599408,.55));let r=new $o(10475775,1773888,.85);n.add(r);let o=new _i(16777215,2.1);o.position.set(6,10,14),n.add(o);let a=new _i(8023039,.7);a.position.set(-7,-4,-6),n.add(a);let c=sf(),l=[],h=["#ffffff","#d6ecff","#ffe2b0","#ffc2ee","#a9d4ff","#b8ffe6"],u=1234567,d=()=>(u=u*1103515245+12345&2147483647,u/2147483647);[{n:950,size:.55,r0:85,op:.95},{n:420,size:1.05,r0:95,op:.85},{n:120,size:2.1,r0:105,op:.9}].forEach((p,v)=>{let w=new Float32Array(p.n*3),_=new Float32Array(p.n*3),A=new Dt;for(let S=0;S<p.n;S++){let y=d()*2-1,I=d()*Math.PI*2,L=Math.sqrt(1-y*y),T=p.r0+d()*30;w[S*3]=Math.cos(I)*L*T,w[S*3+1]=y*T*.85,w[S*3+2]=Math.sin(I)*L*T-30,A.set(h[Math.floor(d()*h.length)]);let P=.55+d()*.45;_[S*3]=A.r*P,_[S*3+1]=A.g*P,_[S*3+2]=A.b*P}let M=new Me;M.setAttribute("position",new Te(w,3)),M.setAttribute("color",new Te(_,3));let C=new Oi({size:p.size,map:c,vertexColors:!0,transparent:!0,opacity:p.op,depthWrite:!1,blending:He,sizeAttenuation:!0,toneMapped:!1,fog:!1}),N=new Ps(M,C);N.frustumCulled=!1,n.add(N),l.push({pts:N,mat:C,base:p.op,speed:.006+v*.005,phase:v*1.7})});let m=new ze,x=[{c1:"rgba(120,80,255,0.55)",c2:"rgba(40,140,255,0.45)",pos:[-48,26,-70],scale:120,op:.55},{c1:"rgba(255,80,190,0.5)",c2:"rgba(90,60,255,0.4)",pos:[55,-18,-75],scale:110,op:.45},{c1:"rgba(60,220,255,0.45)",c2:"rgba(40,90,255,0.4)",pos:[10,40,-90],scale:130,op:.4},{c1:"rgba(255,170,80,0.4)",c2:"rgba(255,90,180,0.35)",pos:[-30,-35,-80],scale:95,op:.35}];for(let p of x){let v=new An({map:rf(p.c1,p.c2),transparent:!0,opacity:p.op,depthWrite:!1,blending:He,toneMapped:!1,fog:!1}),w=new Zn(v);w.position.set(...p.pos),w.scale.setScalar(p.scale),m.add(w)}n.add(m);let g=new mh(i,s);return{renderer:t,scene:n,camera:i,rig:g,starLayers:l,nebula:m,soft:e,key:o}}var mh=class{constructor(t,e){this.camera=t,this.dom=e,this.mode="top",this.course=null,this.fitDist=22,this.zoom=1,this.userAz=0,this.userEl=0,this.baseAz=.4,this.baseEl=.22,this.insets={top:0,bottom:0},this.width=1,this.height=1,this.drag=null,this.lastDragAt=-10,this.time=0,this.curPos=new O(0,0,24),this.curTarget=new O(0,0,0),this.followCur=new O,this.followTargetCur=new O,this.followInit=!1,this.leader=null,this._bind()}_bind(){let t=this.dom;t.addEventListener("pointerdown",n=>{if(this.mode==="orbit"){this.drag={id:n.pointerId,x:n.clientX,y:n.clientY};try{t.setPointerCapture(n.pointerId)}catch{}}}),t.addEventListener("pointermove",n=>{if(!this.drag||n.pointerId!==this.drag.id)return;let i=n.clientX-this.drag.x,r=n.clientY-this.drag.y;this.drag.x=n.clientX,this.drag.y=n.clientY,this.userAz-=i*.006,this.userEl=Math.max(-.35-this.baseEl,Math.min(1.25-this.baseEl,this.userEl+r*.004)),this.lastDragAt=this.time});let e=n=>{this.drag&&n.pointerId===this.drag.id&&(this.drag=null,this.lastDragAt=this.time)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",n=>{this.mode!=="follow"&&(n.preventDefault(),this.zoom=Math.max(.62,Math.min(1.45,this.zoom*(1+Math.sign(n.deltaY)*.07))))},{passive:!1})}setViewport(t,e,n){this.width=t,this.height=e,n&&(this.insets=n),this.camera.aspect=t/e,this.camera.fov=t/e<.7?52:42,this.camera.updateProjectionMatrix(),this.updateFit()}setCourse(t){this.course=t;let e=t.camera?.orbit||{};this.baseAz=e.azimuth??.4,this.baseEl=e.elevation??.2,this.userAz=0,this.userEl=0,this.zoom=1,this.followInit=!1,this.updateFit()}setMode(t){this.mode=t,this.followInit=!1,this.drag=null}updateFit(){if(!this.course)return;let t=this.course.view,e=this.camera.fov*Math.PI/180,n=this.camera.aspect,i=Math.max(.35,(this.height-this.insets.top-this.insets.bottom)/this.height),r=t.fitH/2/(Math.tan(e/2)*i),o=t.fitW/2/(Math.tan(e/2)*n);this.fitDist=Math.max(r,o)*1.05}setLeader(t){this.leader=t}update(t){if(this.time+=t,!this.course)return;let e=this.camera,n=new O(...this.course.view.center),i=e.fov*Math.PI/180,r=2*Math.tan(i/2)*this.fitDist,o=(this.insets.bottom-this.insets.top)/2/this.height*r;if(this.mode==="follow"&&this.leader&&this.follow){let h=this.follow;if(!this.followInit)this.followCur.copy(h.pos),this.followTargetCur.copy(h.target),this.followInit=!0;else{let u=1-Math.exp(-4.2*t);this.followCur.lerp(h.pos,u),this.followTargetCur.lerp(h.target,u)}e.position.copy(this.followCur),e.lookAt(this.followTargetCur),this.curPos.copy(this.followCur),this.curTarget.copy(this.followTargetCur);return}let a=new O,c=new O;if(this.mode==="orbit"){!this.drag&&this.time-this.lastDragAt>2.5&&(this.userAz+=t*.06);let h=this.baseAz+this.userAz,u=Math.max(-.35,Math.min(1.35,this.baseEl+this.userEl));a.copy(n),a.y+=o*.6;let d=this.fitDist*this.zoom*.98;c.set(a.x+Math.sin(h)*Math.cos(u)*d,a.y+Math.sin(u)*d,a.z+Math.cos(h)*Math.cos(u)*d)}else{a.copy(n),a.y+=o;let h=this.fitDist*this.zoom,u=this.course.view.tilt??.3;c.set(a.x,a.y+Math.sin(u)*h,a.z+Math.cos(u)*h)}let l=this.followInit===!1&&this._snapNeeded?1:1-Math.exp(-9*t);this.curPos.lerp(c,l),this.curTarget.lerp(a,l),this._snapNeeded&&(this.curPos.copy(c),this.curTarget.copy(a),this._snapNeeded=!1),e.position.copy(this.curPos),e.lookAt(this.curTarget)}snap(){this._snapNeeded=!0,this.followInit=!1}};var xn=520,O1=new Dt,Ta=class{constructor(t){this.pos=new Float32Array(xn*3),this.col=new Float32Array(xn*3),this.vel=new Float32Array(xn*3),this.life=new Float32Array(xn),this.maxLife=new Float32Array(xn),this.grav=new Float32Array(xn),this.drag=new Float32Array(xn),this.cursor=0,this.alive=0;let e=new Me;e.setAttribute("position",new Te(this.pos,3)),e.setAttribute("color",new Te(this.col,3)),this.geo=e;let n=new Oi({size:.26,map:ff(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:He,sizeAttenuation:!0,opacity:.95,toneMapped:!1});this.points=new Ps(e,n),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points);for(let i=0;i<xn;i++)this.pos[i*3+1]=-999}spawn(t,e,n,i,r,o,a,c,l=9,h=.6){let u=this.cursor;this.cursor=(this.cursor+1)%xn,this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=n,this.vel[u*3]=i,this.vel[u*3+1]=r,this.vel[u*3+2]=o;let d=O1.set(a);this.col[u*3]=d.r,this.col[u*3+1]=d.g,this.col[u*3+2]=d.b,this.life[u]=c,this.maxLife[u]=c,this.grav[u]=l,this.drag[u]=h}burst(t,{count:e=160,colors:n=["#5ee7ff","#ffd166","#ff5fd2","#a78bfa","#8affc1","#ffffff"],speed:i=9,up:r=1,life:o=1.7,depth:a=.6}={}){for(let c=0;c<e;c++){let l=Math.random()*Math.PI*2,h=(Math.random()-.25)*1.6,u=i*(.35+Math.random()*.85),d=Math.cos(l)*Math.cos(h)*u,f=Math.sin(l)*Math.cos(h)*u*a,m=Math.abs(Math.sin(h))*u*r+Math.random()*2.5,x=n[Math.floor(Math.random()*n.length)];this.spawn(t[0]+(Math.random()-.5)*.5,t[1]+Math.random()*.4,t[2]+(Math.random()-.5)*.5,d,m,f,x,o*(.6+Math.random()*.7),7.5,.9)}}spark(t,e,n=5,i=3.4){for(let r=0;r<n;r++){let o=Math.random()*Math.PI*2,a=Math.random()*Math.PI-Math.PI/2,c=i*(.4+Math.random()*.8);this.spawn(t[0],t[1],t[2],Math.cos(o)*Math.cos(a)*c,Math.sin(a)*c+.8,Math.sin(o)*Math.cos(a)*c,e,.38+Math.random()*.3,3.5,1.6)}}update(t){let{pos:e,vel:n,life:i,grav:r,drag:o}=this,a=0;for(let c=0;c<xn;c++){if(i[c]<=0)continue;if(i[c]-=t,i[c]<=0){e[c*3+1]=-999;continue}a++;let l=Math.max(0,1-o[c]*t);n[c*3]*=l,n[c*3+2]*=l,n[c*3+1]=(n[c*3+1]-r[c]*t)*l,e[c*3]+=n[c*3]*t,e[c*3+1]+=n[c*3+1]*t,e[c*3+2]+=n[c*3+2]*t}this.alive=a,this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.points.visible=a>0}clear(){for(let t=0;t<xn;t++)this.life[t]=0,this.pos[t*3+1]=-999;this.geo.attributes.position.needsUpdate=!0,this.points.visible=!1}};var Aa=class{constructor(){this.ctx=null,this.enabled=!0,this.master=null,this.lastBlip=0,this.blipsInWindow=0,this.windowStart=0}ensure(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return null;try{this.ctx=new t}catch{return null}this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setEnabled(t){this.enabled=t,this.master&&(this.master.gain.value=t?.5:0)}_tone({freq:t=440,type:e="sine",dur:n=.12,gain:i=.08,slideTo:r=null,delay:o=0,attack:a=.005}){if(!this.enabled)return;let c=this.ensure();if(!c)return;let l=c.currentTime+o,h=c.createOscillator(),u=c.createGain();h.type=e,h.frequency.setValueAtTime(t,l),r&&h.frequency.exponentialRampToValueAtTime(Math.max(30,r),l+n),u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(i,l+a),u.gain.exponentialRampToValueAtTime(1e-4,l+n),h.connect(u),u.connect(this.master),h.start(l),h.stop(l+n+.03)}_noise({dur:t=.25,gain:e=.05,from:n=800,to:i=2600}){if(!this.enabled)return;let r=this.ensure();if(!r)return;let o=Math.floor(r.sampleRate*t),a=r.createBuffer(1,o,r.sampleRate),c=a.getChannelData(0);for(let d=0;d<o;d++)c[d]=(Math.random()*2-1)*(1-d/o);let l=r.createBufferSource();l.buffer=a;let h=r.createBiquadFilter();h.type="bandpass",h.Q.value=1.2,h.frequency.setValueAtTime(n,r.currentTime),h.frequency.exponentialRampToValueAtTime(i,r.currentTime+t);let u=r.createGain();u.gain.value=e,l.connect(h),h.connect(u),u.connect(this.master),l.start()}blip(t,e=2,n=0){if(!this.enabled)return;let i=performance.now();if(i-this.lastBlip<38||(i-this.windowStart>500&&(this.windowStart=i,this.blipsInWindow=0),this.blipsInWindow>9))return;this.lastBlip=i,this.blipsInWindow++;let r=1+(n*37%11-5)*.035,o=Math.min(1,e/7),c=({bumper:620,peg:760,spinner:520,asteroid:300,surface:240,ramp:250,board:230,rail:340,funnelWall:380,island:480,rimWall:320,solid:260,hidden:240}[t]||260)*r;t==="bumper"||t==="peg"||t==="spinner"||t==="asteroid"||t==="island"?this._tone({freq:c,slideTo:c*1.45,type:"triangle",dur:.11,gain:.05+o*.07}):this._tone({freq:c,slideTo:c*.82,type:"sine",dur:.07,gain:.025+o*.04})}boost(){this.enabled&&this._noise({dur:.22,gain:.035,from:600,to:3200})}count(t){this._tone({freq:t<=0?880:440+(3-t)*60,type:"triangle",dur:.16,gain:.09}),t<=0&&this._tone({freq:1320,type:"sine",dur:.3,gain:.06,delay:.02})}finish(t){this.enabled&&(t<=3?(t===1?[784,988,1175,1568]:[660,880,1100]).forEach((n,i)=>this._tone({freq:n,type:"triangle",dur:.22,gain:.075,delay:i*.07})):this._tone({freq:520,slideTo:660,type:"sine",dur:.14,gain:.05}))}fanfare(){if(!this.enabled)return;[523.25,659.25,783.99,1046.5,1318.5,1568].forEach((e,n)=>{this._tone({freq:e,type:"triangle",dur:.5,gain:.085,delay:n*.1}),this._tone({freq:e*2,type:"sine",dur:.4,gain:.03,delay:n*.1+.01})});for(let e=0;e<6;e++)this._tone({freq:2093+e*260,type:"sine",dur:.3,gain:.03,delay:.62+e*.045})}click(){this._tone({freq:700,slideTo:980,type:"triangle",dur:.06,gain:.045})}};var dt=s=>document.getElementById(s),Mf=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),_f=new on,vh=dt("stage"),Ys=yf(vh),{renderer:Br,scene:Zi,camera:wf,rig:vn}=Ys;Nr();var re=new ba,Se=new Aa,Ji=new Ta(Zi),et={courseId:"funnel",course:null,courseView:null,marbles:[],state:"idle",speed:1,cameraMode:"top",pickMode:"first",pickN:3,nameText:Ir(9),countdownTimer:null,boardTimer:0,t:0,lastWinner:null,modalTimer:null,toastTimer:null};function Sf(s){return Ea(s.num).swatch}function Ef(s,t=1800){let e=dt("toast");e.textContent=s,e.classList.add("show"),clearTimeout(et.toastTimer),et.toastTimer=setTimeout(()=>e.classList.remove("show"),t)}function Mh(s){let t=s.solids.find(e=>e.style&&e.style.kind==="portal");return t?t.pos:s.view.center}function k1(s){Zi.remove(s.obj.body),Zi.remove(s.obj.badge),s.obj.mat.dispose(),s.obj.tex.dispose(),s.obj.badgeMat.map.dispose(),s.obj.badgeMat.dispose(),s.obj.halo.material.dispose()}function $s(){Rf(),clearTimeout(et.modalTimer),Si(!0),et.courseView&&(et.courseView.dispose(),et.courseView=null);for(let i of et.marbles)k1(i);et.marbles=[],et.course=Zd(et.courseId);let t=Rr(et.nameText).list;t.length>100&&(t=t.slice(0,100)),t.length<2&&(et.nameText=Ir(9),t=Rr(et.nameText).list),re.loadCourse(et.course,t),re.setPick(et.pickMode,Math.min(et.pickN,t.length)),et.courseView=vf(Zi,et.course,re.world);let e=Ys.soft&&t.length>45;for(let i=0;i<t.length;i++){let r=Ea(i+1),o=mf(r,{low:e});Zi.add(o.body),Zi.add(o.badge),et.marbles.push({obj:o,spec:r,fade:1})}let n=t.length>60?.3:t.length>30?.36:.42;for(let i of et.marbles)i.obj.badge.scale.set(n,n,1);et.state="idle",et.speed=1,dt("btnSpeed").classList.remove("is-on"),dt("btnSpeed").setAttribute("aria-pressed","false"),vn.setCourse(et.course),vn.snap(),Ca(0,!0),vn.update(.016),V1(),Ki()}function Tf(s){if($d.some(t=>t.id===s)&&!(s===et.courseId&&et.course)){et.courseId=s;for(let t of document.querySelectorAll("#courseTabs .ctab"))t.classList.toggle("is-active",t.dataset.course===s);$s()}}function Ca(s,t=!1){let e=et.state==="idle"||et.state==="countdown"||t;for(let n=0;n<et.marbles.length;n++){let i=et.marbles[n],r=re.balls[n];if(!r)continue;let o=r.body;if(r.finished){i.fade=Math.max(0,i.fade-s*3.4);let l=r.lastPos;i.obj.body.visible=i.fade>.02,i.obj.body.position.set(l[0],l[1],l[2]),i.obj.body.scale.setScalar(Math.max(.02,i.fade)),i.obj.badge.visible=i.fade>.25,i.obj.badge.position.set(l[0],l[1]+.8,l[2]);continue}let a=o.position;if(i.obj.body.visible=!0,i.obj.body.scale.setScalar(1),i.obj.body.position.set(a.x,a.y,a.z),e)_f.set(.32,et.t*.55+n*.61,.14),i.obj.body.quaternion.setFromEuler(_f);else{let l=o.quaternion;i.obj.body.quaternion.set(l.x,l.y,l.z,l.w)}i.obj.badge.visible=!0;let c=i.spec.ring&&i.spec.ring.tilt<45?.96:.8;i.obj.badge.position.set(a.x,a.y+c,a.z)}}function bf(s){let t=Sf(s.ball),e=s.finished?"\uC644\uC8FC":Math.round(s.progress*100)+"%";return`<li class="brow${s.finished?" is-win":""}"><span class="rk">${s.rank}</span><span class="sw" style="background:${t};color:${t}"></span><span class="nm">${Mf(s.ball.name)}</span><span class="pc">${e}</span></li>`}function Ur(){let s=dt("boardTop"),t=dt("boardBottom"),e=dt("boardSep"),n=dt("board"),i=re.balls.length,r;et.state==="idle"||et.state==="countdown"?r=re.balls.map((h,u)=>({ball:h,rank:u+1,progress:0,finished:!1})):r=re.standings();let o,a;r.length<=4?(o=r,a=[]):r.length<=6?(o=r.slice(0,3),a=r.slice(3)):(o=r.slice(0,3),a=r.slice(-3)),s.innerHTML=o.map(bf).join(""),t.innerHTML=a.map(bf).join(""),e.hidden=a.length===0,n.classList.toggle("is-idle",et.state==="idle"||et.state==="countdown"),n.classList.toggle("is-racing",et.state==="racing");let c=dt("boardTitle"),l=dt("boardMeta");et.state==="idle"||et.state==="countdown"?(c.textContent="\uCD9C\uC804 \uBA85\uB2E8",l.textContent=`${i}\uBA85`):et.state==="racing"?(c.textContent="\uC2E4\uC2DC\uAC04 \uC21C\uC704",l.textContent=`\uB0A8\uC740 ${re.activeCount()}`):(c.textContent="\uCD5C\uC885 \uACB0\uACFC",l.textContent=`\uC644\uC8FC ${re.finishOrder.length}`)}function Af(){return et.pickMode==="last"?"\u{1F422} \uAF34\uCC0C \uBF51\uAE30":et.pickMode==="topN"?`\u{1F3C1} \uC120\uCC29\uC21C ${Math.min(et.pickN,re.balls.length||et.pickN)}\uBA85`:"\u{1F3AF} 1\uB4F1 \uBF51\uAE30"}function V1(){dt("setupCount").textContent=String(re.balls.length),dt("modeChip").textContent=Af(),Ur(),Ki()}function Ki(){let s=dt("btnStart"),t=dt("startIco"),e=dt("startTxt"),n=dt("raceClock"),i=et.state;i==="idle"?(s.classList.remove("is-racing"),s.disabled=!1,t.textContent="\u25B6",e.textContent="\uCD9C\uBC1C!",n.textContent=""):i==="countdown"?(s.classList.add("is-racing"),s.disabled=!0,t.textContent="\u2726",e.textContent="\uC900\uBE44\u2026",n.textContent=""):i==="racing"?(s.classList.add("is-racing"),s.disabled=!0,t.textContent="\u23F1",e.textContent=et.speed===2?"2\uBC30\uC18D \uC9C8\uC8FC":"\uC9C8\uC8FC \uC911",n.textContent=re.time.toFixed(1)+"s"):(s.classList.remove("is-racing"),s.disabled=!1,t.textContent="\u21BB",e.textContent="\uB2E4\uC2DC \uB3CC\uB9AC\uAE30",n.textContent=re.time.toFixed(1)+"s")}function gh(s){let t=dt("countdown"),e=dt("countdownText");e.textContent=s,t.hidden=!1,e.style.animation="none",e.offsetWidth,e.style.animation=""}function Cf(){dt("countdown").hidden=!0}function Rf(){et.countdownTimer&&(clearInterval(et.countdownTimer),et.countdownTimer=null),Cf()}function Dr(){if(et.state==="countdown"||et.state==="racing")return;Si(),Fr(),Se.ensure(),Se.click(),Ji.clear();for(let t of et.marbles)t.fade=1;et.state="countdown",Ki(),Ur();let s=3;gh(String(s)),Se.count(s),et.countdownTimer=setInterval(()=>{s--,s>0?(gh(String(s)),Se.count(s)):s===0?(gh("\uCD9C\uBC1C!"),Se.count(0)):(clearInterval(et.countdownTimer),et.countdownTimer=null,Cf(),H1())},380)}function H1(){let s=Math.floor(Math.random()*4294967295)>>>0;re.start(s),et.state="racing",et.boardTimer=0,et.fadeDone=!1,Ca(0),Ki(),Ur()}function If(){Rf(),clearTimeout(et.modalTimer),et.state="idle",$s()}re.on("impact",(s,t,e,n)=>{if(Se.blip(t,e,s.idx),n&&et.state==="racing"&&Math.random()<.35){let i=s.body.position;Ji.spark([i.x,i.y,i.z],t==="bumper"||t==="asteroid"?"#ff8fe0":"#7fe9ff",3,2.6)}});re.on("finish",s=>{Se.finish(s.rank);let t=Mh(et.course);Ji.burst([s.lastPos[0],s.lastPos[1],s.lastPos[2]],{count:26,speed:5.5,up:1,life:.9,depth:.5}),s.rank===1&&Ji.burst(t,{count:90,speed:8.5,up:1.1,life:1.5})});re.on("done",s=>G1(s));function G1(s){if(et.state!=="racing")return;et.state="done",et.lastWinner=s,Se.fanfare();let t=Mh(et.course);Ji.burst(t,{count:240,speed:11,up:1.2,life:2.3,depth:.8}),Ki(),Ur(),clearTimeout(et.modalTimer),et.modalTimer=setTimeout(()=>W1(s),520)}function W1(s){let e=s.winners[0],n=re.balls.length;dt("wKicker").textContent=s.mode==="last"?"\u{1F422} \uAF34\uCC0C \uB2F9\uCCA8":s.mode==="topN"?`\u{1F3C1} \uC120\uCC29\uC21C ${s.pickN}\uBA85`:"\u{1F3C6} 1\uB4F1 \uB2F9\uCCA8";let i=dt("wPortrait");try{i.src=gf(Ea(e.num))}catch{i.removeAttribute("src")}i.alt=e.name,dt("wName").textContent=e.name;let r=s.time.toFixed(1);dt("wSub").textContent=s.mode==="last"?`\uAF34\uCC0C \uC644\uC8FC ${r}\uCD08 \xB7 ${n}\uBA85 \uC911 ${n}\uC704`:s.mode==="topN"?`\uC120\uCC29\uC21C ${s.pickN}\uBA85 \xB7 ${r}\uCD08`:`\uC644\uC8FC ${r}\uCD08 \xB7 ${n}\uBA85 \uC911 1\uC704`;let o=s.order,a;s.mode==="topN"?a=o.slice(0,s.pickN):s.mode==="last"?a=o.slice(-3):a=o.slice(0,3),dt("wList").innerHTML=a.map(l=>{let h=Sf(l);return`<li><span class="r">${l.rank}\uC704</span><span class="sw" style="background:${h}"></span><span class="n">${Mf(l.name)}</span><span class="t">${l.finishTime.toFixed(1)}\uCD08</span></li>`}).join(""),dt("wList").hidden=a.length<=1&&s.mode!=="topN",dt("winnerBackdrop").hidden=!1;let c=Mh(et.course);setTimeout(()=>Ji.burst(c,{count:120,speed:10,up:1,life:1.8}),120)}function Si(s=!1){dt("winnerBackdrop").hidden=!0,!s&&et.state}function q1(){let s=dt("namesInput");s.value=et.nameText,dt("pickN").value=String(et.pickN),dt("pickNField").hidden=et.pickMode!=="topN";for(let t of document.querySelectorAll("#pickSeg button"))t.classList.toggle("is-active",t.dataset.mode===et.pickMode);dt("sheetError").hidden=!0,yh(),dt("setupBackdrop").hidden=!1}function Fr(){dt("setupBackdrop").hidden=!0}function yh(){let{list:s,truncated:t}=Rr(dt("namesInput").value),e=dt("namesInfo"),n=s.length,i=`${n}\uBA85 \xB7 1~9\uBC88\uC740 \uD0DC\uC591\uACC4 \uD589\uC131, 10\uBC88\uBD80\uD130 \uC790\uB3D9 \uC0DD\uC131 \uC6B0\uC8FC \uB9C8\uBE14`;n>9&&(i=`${n}\uBA85 \xB7 1~9\uBC88 \uD0DC\uC591\uACC4 \uD589\uC131 + ${n-9}\uAC1C \uC790\uB3D9 \uC0DD\uC131 \uC6B0\uC8FC \uB9C8\uBE14`),t>0&&(i+=` (\uCD5C\uB300 ${100}\uBA85 \u2014 ${t}\uBA85 \uC81C\uC678)`),e.textContent=i;for(let r of document.querySelectorAll("#quickPresets button"))r.classList.toggle("is-active",Ir(+r.dataset.n)===dt("namesInput").value.replace(/\r/g,"").trim())}function X1(){let s=dt("sheetError"),t=Rr(dt("namesInput").value);if(t.list.length<2){s.textContent=`\uCC38\uAC00\uC790\uB97C \uCD5C\uC18C ${2}\uBA85 \uC785\uB825\uD574 \uC8FC\uC138\uC694.`,s.hidden=!1;return}let e=t.list.slice(0,100);et.nameText=e.map(n=>n.weight!==1?`${n.name}*${n.weight}`:n.name).join(`
`),et.pickN=Math.max(1,Math.min(e.length,Math.max(1,parseInt(dt("pickN").value,10)||1))),s.hidden=!0,Fr(),$s(),Ef(t.truncated?`${100}\uBA85\uC73C\uB85C \uB9DE\uCDC4\uC5B4\uC694 \xB7 ${et.pickMode==="last"?"\uAF34\uCC0C":et.pickMode==="topN"?"\uC120\uCC29\uC21C "+et.pickN+"\uBA85":"1\uB4F1"} \uBF51\uAE30`:`${e.length}\uBA85 \uC900\uBE44 \uC644\uB8CC!`)}function Pf(s){et.pickMode=s;for(let t of document.querySelectorAll("#pickSeg button"))t.classList.toggle("is-active",t.dataset.mode===s);dt("pickNField").hidden=s!=="topN",re.setPick(s,et.pickN),dt("modeChip").textContent=Af()}function Y1(s){let t=et.course.camera;if(typeof t.follow=="function")return t.follow(s);let e=t.follow.offset,n=t.follow.look;return{pos:[s[0]+e[0],s[1]+e[1],s[2]+e[2]],target:[s[0]+n[0],s[1]+n[1],s[2]+n[2]]}}function Lf(){if(et.state!=="racing"&&et.state!=="done")return null;let t=re.standings().find(e=>!e.finished);if(t){let e=t.ball.body.position;return[e.x,e.y,e.z]}return re.finishOrder.length?re.finishOrder[re.finishOrder.length-1].lastPos:null}function Nf(s){et.cameraMode=s,vn.setMode(s);for(let t of document.querySelectorAll("#camSeg button"))t.classList.toggle("is-active",t.dataset.cam===s);s==="follow"&&(Lf()||Ef("\uCD9C\uBC1C\uD558\uBA74 \uC120\uB450 \uAD6C\uC2AC\uC744 \uCD94\uACA9\uD569\uB2C8\uB2E4"))}function _h(){let s=window.innerWidth,t=window.innerHeight,e=Math.min(window.devicePixelRatio||1,Ys.soft?1:2);Br.setPixelRatio(e),Br.setSize(s,t,!1),vh.style.width=s+"px",vh.style.height=t+"px";let n=document.querySelector(".topbar").offsetHeight,i=document.querySelector(".dock").offsetHeight;vn.setViewport(s,t,{top:n,bottom:i-6}),vn.snap()}var bh=performance.now();function Df(s){let t=Math.min(.05,Math.max(.001,(s-bh)/1e3));bh=s,et.t+=t,!et.paused&&(et.state==="racing"||et.state==="idle"||et.state==="countdown")&&re.advance(t,et.state==="racing"?et.speed:1),et.courseView&&et.courseView.update(t,et.t),Ca(t),Ji.update(t);for(let e of Ys.starLayers)e.mat.opacity=e.base*(.8+.2*Math.sin(et.t*1.25+e.phase)),e.pts.rotation.y+=e.speed*t*.25;if(Ys.nebula.rotation.z+=t*.004,et.cameraMode==="follow"){let e=Lf();if(e){let n=Y1(e);vn.follow={pos:new O(n.pos[0],n.pos[1],n.pos[2]),target:new O(n.target[0],n.target[1],n.target[2])}}else vn.follow=null}else vn.follow=null;vn.update(t),et.state==="racing"&&(et.boardTimer+=t,et.boardTimer>=.2&&(et.boardTimer=0,Ur(),Ki())),Br.render(Zi,wf),requestAnimationFrame(Df)}function $1(){dt("courseTabs").addEventListener("click",s=>{let t=s.target.closest(".ctab");t&&(Se.click(),Tf(t.dataset.course))}),dt("btnSetup").addEventListener("click",()=>{Se.click(),q1()}),dt("sheetClose").addEventListener("click",Fr),dt("setupBackdrop").addEventListener("click",s=>{s.target.id==="setupBackdrop"&&Fr()}),dt("namesInput").addEventListener("input",yh),dt("quickPresets").addEventListener("click",s=>{let t=s.target.closest("button");t&&(dt("namesInput").value=Ir(+t.dataset.n),yh())}),dt("pickSeg").addEventListener("click",s=>{let t=s.target.closest("button");t&&Pf(t.dataset.mode)}),dt("pickNDec").addEventListener("click",()=>{let s=dt("pickN");s.value=String(Math.max(1,(+s.value||1)-1))}),dt("pickNInc").addEventListener("click",()=>{let s=dt("pickN");s.value=String(Math.min(100,(+s.value||1)+1))}),dt("pickN").addEventListener("change",()=>{let s=dt("pickN");s.value=String(Math.max(1,Math.min(100,parseInt(s.value,10)||1)))}),dt("btnApply").addEventListener("click",()=>{Se.click(),X1()}),dt("camSeg").addEventListener("click",s=>{let t=s.target.closest("button");t&&(Se.click(),Nf(t.dataset.cam))}),dt("btnSpeed").addEventListener("click",()=>{et.speed=et.speed===1?2:1;let s=et.speed===2;dt("btnSpeed").classList.toggle("is-on",s),dt("btnSpeed").setAttribute("aria-pressed",String(s)),Se.click(),Ki()}),dt("btnSound").addEventListener("click",()=>{let s=!Se.enabled;Se.enabled=s,Se.setEnabled(s),dt("btnSound").classList.toggle("is-on",s),dt("btnSound").classList.toggle("is-off",!s),dt("btnSound").textContent=s?"\u{1F50A}":"\u{1F507}",dt("btnSound").setAttribute("aria-pressed",String(s));try{localStorage.setItem("planet-drop-sound",s?"1":"0")}catch{}s&&Se.click()}),dt("btnReset").addEventListener("click",()=>{Se.click(),If()}),dt("btnStart").addEventListener("click",()=>{et.state==="idle"?Dr():et.state==="done"&&(Si(),Dr())}),dt("btnAgain").addEventListener("click",()=>{Se.click(),Si(),Dr()}),dt("btnCloseWinner").addEventListener("click",Si),dt("winnerBackdrop").addEventListener("click",s=>{s.target.id==="winnerBackdrop"&&Si()}),window.addEventListener("keydown",s=>{s.key==="Escape"&&(dt("setupBackdrop").hidden?dt("winnerBackdrop").hidden||Si():Fr()),s.code==="Space"&&dt("setupBackdrop").hidden&&dt("winnerBackdrop").hidden&&(s.preventDefault(),(et.state==="idle"||et.state==="done")&&(Si(),Dr()))}),window.addEventListener("resize",_h),window.addEventListener("orientationchange",()=>setTimeout(_h,120))}try{localStorage.getItem("planet-drop-sound")==="0"&&(Se.enabled=!1,dt("btnSound").classList.remove("is-on"),dt("btnSound").classList.add("is-off"),dt("btnSound").textContent="\u{1F507}",dt("btnSound").setAttribute("aria-pressed","false"))}catch{}$1();$s();_h();requestAnimationFrame(s=>{bh=s,requestAnimationFrame(Df)});window.__planetDrop={get state(){return et.state},get race(){return re},get app(){return et},get rig(){return vn},get camera(){return wf},setCourse:Tf,beginRace:Dr,resetRace:If,setCamera:Nf,setPickMode:Pf,loadRace:$s,pause(s){et.paused=!!s},applyNames(s){et.nameText=s,$s()},snapshot(){let s=re;return{state:et.state,course:et.courseId,n:s.balls.length,pickMode:s.pickMode,pickN:s.pickN,time:+s.time.toFixed(2),finished:s.finishOrder.map(t=>({num:t.num,name:t.name,rank:t.rank,t:+t.finishTime.toFixed(2)})),active:s.activeCount(),stats:s.stats,cameraMode:et.cameraMode,speed:et.speed,viewport:{w:innerWidth,h:innerHeight},scroll:{doc:document.documentElement.scrollHeight,body:document.body.scrollHeight,ih:window.innerHeight},renderer:{soft:Ys.soft,calls:Br.info.render.calls,tris:Br.info.render.triangles}}},stepTo(s){let t=0;for(;re.state==="racing"&&re.time<s&&t++<5e3;)re.advance(.05,1);Ca(0)}};})();
